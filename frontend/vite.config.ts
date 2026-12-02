import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const root = path.dirname(fileURLToPath(import.meta.url));
// SSE realtime mati otomatis saat build di Vercel (serverless); bisa dipaksa lewat VITE_REALTIME=on/off.
const realtime = process.env.VITE_REALTIME ?? (process.env.VERCEL ? 'off' : 'on');

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'import.meta.env.VITE_REALTIME': JSON.stringify(realtime) },
  resolve: { alias: { '@': path.resolve(root, 'src') } },
  server: { port: 5173, strictPort: true, proxy: { '/api': { target: 'http://localhost:4000', changeOrigin: true } } }
});
