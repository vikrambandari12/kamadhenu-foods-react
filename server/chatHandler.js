import {
  UNAVAILABLE_REPLY,
  analyzeUserQuery,
  buildGeminiSystemInstruction,
  buildDeterministicFallbackReply,
} from '../src/utils/kamadhenuAiLogic.js';

export async function handleKamadhenuChat({
  message,
  history = [],
  cart = {},
  apiKey = process.env.GEMINI_API_KEY,
  model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
}) {
  const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 1000) : '';
  if (!cleanMessage) {
    return {
      status: 400,
      body: { error: 'Please enter a message for Kamadhenu AI.' },
    };
  }

  const analysis = analyzeUserQuery(cleanMessage, cart);

  // Strict Rule 4 enforcement: unavailable items never receive alternative suggestions
  if (analysis.shortCircuitReply) {
    return {
      status: 200,
      body: {
        reply: analysis.shortCircuitReply,
        suggestedActions: [],
        source: 'catalog_guard',
      },
    };
  }

  if (!apiKey) {
    return {
      status: 200,
      body: {
        reply: buildDeterministicFallbackReply(cleanMessage, analysis),
        suggestedActions: analysis.suggestedActions,
        source: 'local_fallback',
      },
    };
  }

  const sanitizedHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text.trim().slice(0, 1000) }],
        }))
    : [];

  const contents = [
    ...sanitizedHistory,
    { role: 'user', parts: [{ text: cleanMessage }] },
  ];

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildGeminiSystemInstruction(analysis) }],
        },
        contents,
        generationConfig: {
          temperature: 0.1,
          topP: 0.8,
          maxOutputTokens: 450,
        },
      }),
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      console.error('Gemini API error:', response.status, errText.slice(0, 300));
      return {
        status: 200,
        body: {
          reply: buildDeterministicFallbackReply(cleanMessage, analysis),
          suggestedActions: analysis.suggestedActions,
          source: 'fallback_on_api_error',
        },
      };
    }

    const data = await response.json();
    const rawReply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim() || '';

    if (!rawReply) {
      return {
        status: 200,
        body: {
          reply: buildDeterministicFallbackReply(cleanMessage, analysis),
          suggestedActions: analysis.suggestedActions,
          source: 'fallback_empty',
        },
      };
    }

    // Extra safety check: if reply mentions unavailable item, never leak alternatives
    const hasOnlyUnavailableMatches =
      analysis.quotes.length > 0 && analysis.quotes.every((q) => !q.available);
    const finalReply = hasOnlyUnavailableMatches ? UNAVAILABLE_REPLY : rawReply;

    // Suppress suggestedActions if Gemini rejected an off-topic question
    const isRejection =
      /only (?:assist|help|answer) with kamadhenu|unrelated|only kamadhenu/i.test(finalReply);

    return {
      status: 200,
      body: {
        reply: finalReply,
        suggestedActions: isRejection ? [] : analysis.suggestedActions,
        source: 'gemini',
        model,
      },
    };
  } catch (err) {
    console.error('Gemini request failed:', err.message);
    return {
      status: 200,
      body: {
        reply: buildDeterministicFallbackReply(cleanMessage, analysis),
        suggestedActions: analysis.suggestedActions,
        source: 'fallback_on_network_error',
      },
    };
  }
}
