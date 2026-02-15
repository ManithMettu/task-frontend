import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: {
    port: 3000,
    // Proxy is only needed if VITE_API_URL is not set or uses relative path
    proxy: { 
      '/api': { 
        target: process.env.VITE_BACKEND_URL || 'http://localhost:5001', 
        changeOrigin: true 
      } 
    },
  },
});
