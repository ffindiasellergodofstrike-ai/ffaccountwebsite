import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { accountVideos } from './accountVideos.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), accountVideos()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
