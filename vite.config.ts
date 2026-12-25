import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Относительные пути к ассетам: сборка работает и в корне (server.mjs), и в подпапке GitHub Pages.
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // В dev-режиме WebSocket-комнаты обслуживает тот же server.mjs (порт 3000).
      '/ws': {
        target: 'ws://127.0.0.1:3000',
        ws: true,
      },
    },
  },
  build: {
    // Большие SVG-фолбэки и данные всех вселенных лежат в одном бандле — это осознанно.
    chunkSizeWarningLimit: 900,
  },
});
