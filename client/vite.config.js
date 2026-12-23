import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: true,
    // The browser calls /api on this port and Vite forwards it to Express.
    proxy: { '/api': 'http://127.0.0.1:5000' },
  },
});
