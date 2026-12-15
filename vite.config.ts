import { accountVideos } from './accountVideos.ts';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  return {
    plugins: [
      accountVideos(),
      react(),
      tailwindcss(),
      {
        name: 'store-api-development',
        configureServer(server) {
          const localEnv = loadEnv(mode, process.cwd(), '');
          for (const key of ['SHOP_SESSION_SECRET', 'SHOP_MERCHANT_API_KEY', 'UPI_GATEWAY_ORIGIN', 'UID_PROFILE_URL', 'PRIVATE_GATEWAY_URL', 'GATEWAY_SHARED_SECRET']) {
            if (!process.env[key] && localEnv[key]) process.env[key] = localEnv[key];
          }
          server.middlewares.use(async (req, res, next) => {
            const route = req.url?.split('?')[0];
            if (route === '/accounts.json') {
              try {
                const { ACCOUNT_ITEMS } = await server.ssrLoadModule('/src/data/accountItems.ts');
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify(ACCOUNT_ITEMS));
              } catch (error) {
                next(error);
              }
              return;
            }
            if (route !== '/api/player' && route !== '/api/player-image' && route !== '/api/checkout') return next();
            try {
              const { default: handler } = await server.ssrLoadModule(route + '.ts');
              await handler(req, res);
            } catch (error) {
              next(error);
            }
          });
        },
      },
    ],
  };
});
