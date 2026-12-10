import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handleKamadhenuChat } from './server/chatHandler.js';

function kamadhenuAiMiddleware(env) {
  const middleware = async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/chat') {
      return next();
    }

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
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks).toString('utf8');
      const body = raw ? JSON.parse(raw) : {};

      const result = await handleKamadhenuChat({
        message: body.message,
        history: body.history,
        cart: body.cart,
        apiKey: env.GEMINI_API_KEY || process.env.GEMINI_API_KEY,
        model: env.GEMINI_MODEL || process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      });

      res.statusCode = result.status;
      res.end(JSON.stringify(result.body));
    } catch (err) {
      console.error('Local /api/chat middleware error:', err);
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Unable to process chat request.' }));
    }
  };

  return {
    name: 'kamadhenu-ai-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), kamadhenuAiMiddleware(env)],
    server: {
      port: 5173,
      open: true,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});
