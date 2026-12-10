import tls from 'node:tls';
import dns from 'node:dns';
import {
  UNAVAILABLE_REPLY,
  analyzeUserQuery,
  buildGeminiSystemInstruction,
} from '../src/utils/kamadhenuAiLogic.js';

let networkInitialized = false;
function ensureNodeNetworkSetup() {
  if (networkInitialized) return;
  networkInitialized = true;
  try {
    dns.setDefaultResultOrder('ipv4first');
  } catch {
    // ignore
  }
  try {
    if (
      typeof tls.getCACertificates === 'function' &&
      typeof tls.setDefaultCACertificates === 'function'
    ) {
      tls.setDefaultCACertificates([
        ...tls.getCACertificates('default'),
        ...tls.getCACertificates('system'),
      ]);
    }
  } catch (err) {
    console.warn('Could not load system CA certificates:', err.message);
  }
}

export async function handleKamadhenuChat({
  message,
  history = [],
  cart = {},
  apiKey = process.env.GEMINI_API_KEY,
  model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
}) {
  ensureNodeNetworkSetup();

  const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 1000) : '';
  if (!cleanMessage) {
    return {
      status: 400,
      body: { error: 'Please enter a message for Kamadhenu AI.' },
    };
  }

  if (!apiKey) {
    return {
      status: 500,
      body: {
        error: 'GEMINI_API_KEY is not configured on the server.',
        source: 'missing_api_key',
      },
    };
  }

  const analysis = analyzeUserQuery(cleanMessage, cart);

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

  const payload = JSON.stringify({
    systemInstruction: {
      parts: [{ text: buildGeminiSystemInstruction(analysis) }],
    },
    contents,
    generationConfig: {
      temperature: 0.1,
      topP: 0.8,
      maxOutputTokens: 500,
    },
  });

  const retryableStatuses = new Set([429, 500, 502, 503, 504]);
  const maxAttempts = 3;

  try {
    let response = null;
    let lastErrText = '';

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);

      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: payload,
        });
      } catch (fetchErr) {
        clearTimeout(timeout);
        if (attempt === maxAttempts) throw fetchErr;
        await new Promise((r) => setTimeout(r, attempt * 500));
        continue;
      }

      clearTimeout(timeout);

      if (response.ok) break;

      lastErrText = await response.text().catch(() => '');
      if (!retryableStatuses.has(response.status) || attempt === maxAttempts) {
        console.error('Gemini API error:', response.status, lastErrText.slice(0, 300));
        return {
          status: 502,
          body: {
            error: `Gemini API returned ${response.status}. Please try again in a moment.`,
            source: 'gemini_api_error',
          },
        };
      }

      await new Promise((r) => setTimeout(r, attempt * 500));
    }

    const data = await response.json();
    const rawReply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim() || '';

    if (!rawReply) {
      return {
        status: 502,
        body: {
          error: 'Gemini returned an empty response.',
          source: 'gemini_empty',
        },
      };
    }

    // Strict Rule 4 guard if Gemini responded about an out-of-stock item with extra text
    const hasOnlyUnavailableMatches =
      analysis.quotes.length > 0 && analysis.quotes.every((q) => !q.available);
    const finalReply = hasOnlyUnavailableMatches ? UNAVAILABLE_REPLY : rawReply;

    // Suppress Add-to-Cart pills if Gemini rejected an off-topic question or said unavailable
    const isRejectionOrUnavailable =
      /not available in kamadhenu|only (?:assist|help|answer) with kamadhenu|unrelated|only kamadhenu/i.test(
        finalReply
      );

    return {
      status: 200,
      body: {
        reply: finalReply,
        suggestedActions: isRejectionOrUnavailable ? [] : analysis.suggestedActions,
        source: 'gemini',
        model: data?.modelVersion || model,
      },
    };
  } catch (err) {
    console.error('Gemini request failed:', err.message);
    return {
      status: 502,
      body: {
        error: `Could not reach Gemini AI (${err.message}).`,
        source: 'gemini_network_error',
      },
    };
  }
}
