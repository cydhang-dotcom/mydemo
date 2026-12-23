import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      base: '/mybanbu/',
      server: {
        port: 3000,
        host: '0.0.0.0',
        allowedHosts: true,
      },
      plugins: [
        react(),
        tailwindcss(),
        {
          name: 'redirect-root-to-base',
          configureServer(server) {
            server.middlewares.use((req, res, next) => {
              const [pathname, search] = (req.url || '').split('?');
              if (pathname === '/' || pathname === '/mybanbu') {
                res.statusCode = 302;
                res.setHeader('Location', `/mybanbu/${search ? `?${search}` : ''}`);
                res.end();
                return;
              }
              next();
            });
          },
          configurePreviewServer(server) {
            server.middlewares.use((req, res, next) => {
              const [pathname, search] = (req.url || '').split('?');
              if (pathname === '/' || pathname === '/mybanbu') {
                res.statusCode = 302;
                res.setHeader('Location', `/mybanbu/${search ? `?${search}` : ''}`);
                res.end();
                return;
              }
              next();
            });
          },
        },
      ],
      define: {

        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
