import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

// Plugin ligero de desarrollo para:
// 1) `/api/observations`: persistir y filtrar `db.json` (GET, POST, DELETE)
// 2) `/api/subscribers`: guardar suscripciones privadas en `subscribers.json` (solo POST)
function localObservationsApiPlugin(): Plugin {
  const dbPath = path.resolve(process.cwd(), 'db.json');
  const subscribersPath = path.resolve(process.cwd(), 'subscribers.json');

  const readJsonArray = (filePath: string): Record<string, unknown>[] => {
    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw) as Record<string, unknown>[];
    } catch {
      return [];
    }
  };

  const writeJsonArray = (filePath: string, data: Record<string, unknown>[]) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  };

  return {
    name: 'local-observations-api',
    configureServer(server) {
      server.middlewares.use('/api/observations', (req, res, next) => {
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'GET') {
          const parsedUrl = new URL(req.url ?? '', 'http://localhost');
          const category = parsedUrl.searchParams.get('category');
          const items = readJsonArray(dbPath);

          const filtered =
            category && category !== 'all'
              ? items.filter((item) => item.category === category)
              : items;

          res.statusCode = 200;
          res.end(JSON.stringify(filtered));
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += String(chunk);
          });
          req.on('end', () => {
            try {
              const payload = JSON.parse(body) as Record<string, unknown>;
              const items = readJsonArray(dbPath);
              const newItem: Record<string, unknown> = {
                ...payload,
                id: `obs-${Date.now()}`,
              };
              writeJsonArray(dbPath, [newItem, ...items]);
              res.statusCode = 201;
              res.end(JSON.stringify(newItem));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ message: 'JSON inválido en la petición POST' }));
            }
          });
          return;
        }

        if (req.method === 'DELETE') {
          const cleanPath = (req.url ?? '').split('?')[0];
          const urlParts = cleanPath.split('/').filter(Boolean);
          const targetId = decodeURIComponent(urlParts[0] ?? '');
          const items = readJsonArray(dbPath);
          const filtered = items.filter((item) => item.id !== targetId);
          writeJsonArray(dbPath, filtered);
          res.statusCode = 200;
          res.end(JSON.stringify({ deletedId: targetId }));
          return;
        }

        next();
      });

      // Endpoint privado de suscripciones: solo acepta POST y nunca expone la lista de usuarios
      server.middlewares.use('/api/subscribers', (req, res, next) => {
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += String(chunk);
          });
          req.on('end', () => {
            try {
              const payload = JSON.parse(body) as Record<string, unknown>;
              const current = readJsonArray(subscribersPath);
              const newSubscriber: Record<string, unknown> = {
                ...payload,
                id: `sub-${Date.now()}`,
                subscribedAt: new Date().toISOString(),
              };
              writeJsonArray(subscribersPath, [newSubscriber, ...current]);
              res.statusCode = 201;
              res.end(JSON.stringify({ ok: true, id: newSubscriber.id }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ message: 'JSON inválido en la suscripción' }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localObservationsApiPlugin()],
  server: {
    proxy: {
      '/api/nasa': {
        target: 'https://exoplanetarchive.ipac.caltech.edu',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/nasa/, ''),
      },
    },
  },
});