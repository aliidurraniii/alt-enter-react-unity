import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DRIVE_ZIP_URL =
  'https://drive.google.com/uc?export=download&id=1QUzef6yThidMHigd9Fb_ezaBYyzIXMEG';

/** Dev-only: proxy zip downloads and mock game zip-url API. */
function proxyDownloadPlugin() {
  return {
    name: 'proxy-download',
    configureServer(server: { middlewares: { use: (fn: (req: any, res: any, next: () => void) => void) => void } }) {
      server.middlewares.use((req: any, res: any, next: () => void) => {
        const url = new URL(req.url ?? '', 'http://localhost');

        // Mock: GET /api/games/:gameId/zip-url returns { zipUrl }. For now same Drive link (dev: proxy).
        const zipUrlMatch = url.pathname.match(/^\/api\/games\/([^/]+)\/zip-url$/);
        if (zipUrlMatch) {
          const gameId = zipUrlMatch[1];
          const proxyZipUrl = `/api/proxy-download?url=${encodeURIComponent(DRIVE_ZIP_URL)}`;
          const zipUrl = process.env.NODE_ENV !== 'production' ? proxyZipUrl : DRIVE_ZIP_URL;
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ gameId, zipUrl }));
          return;
        }

        if (url.pathname !== '/api/proxy-download' || !url.searchParams.has('url')) {
          next();
          return;
        }
        const target = url.searchParams.get('url');
        if (!target || !target.startsWith('http')) {
          res.statusCode = 400;
          res.end('Bad request: missing or invalid url');
          return;
        }
        fetch(target, {
          headers: { 'User-Agent': 'Vite-Proxy/1.0' },
          redirect: 'follow',
        })
          .then((r) => {
            if (!r.ok) {
              res.statusCode = r.status;
              res.end(r.statusText);
              return;
            }
            const ct = r.headers.get('content-type') ?? '';
            if (ct.includes('text/html')) {
              res.statusCode = 502;
              res.setHeader('Content-Type', 'text/plain');
              res.end(
                'Proxy got HTML instead of a zip (e.g. Google Drive confirm page). Use a direct file URL, a CORS-enabled bucket, or run: npm run game:unzip -- <url> <id> to pre-extract.',
              );
              return;
            }
            return r.arrayBuffer().then((buf) => {
              const bytes = new Uint8Array(buf);
              if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
                res.statusCode = 502;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Proxy response is not a zip file (missing PK header). Host may have returned a page.');
                return;
              }
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/zip');
              res.end(Buffer.from(buf));
            });
          })
          .catch((err) => {
            res.statusCode = 502;
            res.end(String(err?.message ?? 'Proxy error'));
          });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tsconfigPaths(), proxyDownloadPlugin()],
  resolve: {
    alias: {
      '@libs': resolve(__dirname, 'src/libs'),
    },
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      input: './index.html',
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'react-vendor';
            }
            return 'vendor';
          }
        },
      },
    },
    chunkSizeWarningLimit: 2000,
    emptyOutDir: true,
  },
});
