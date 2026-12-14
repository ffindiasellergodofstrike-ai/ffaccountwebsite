import { createServer } from 'vite';

const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false },
});
try {
  const { buildStorefront } = await server.ssrLoadModule('/server/build-storefront.tsx');
  await buildStorefront();
} finally {
  await server.close();
}
