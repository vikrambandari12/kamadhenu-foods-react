import { handleKamadhenuChat } from '../server/chatHandler.js';

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    return;
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      body = JSON.parse(body || '{}');
    } else if (!body) {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks).toString('utf8');
      body = raw ? JSON.parse(raw) : {};
    }

    const result = await handleKamadhenuChat({
      message: body.message,
      history: body.history,
      cart: body.cart,
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    });

    res.statusCode = result.status;
    res.end(JSON.stringify(result.body));
  } catch (err) {
    console.error('API /api/chat error:', err);
    res.statusCode = 500;
    res.end(JSON.stringify({ error: 'Unable to process chat request.' }));
  }
}
