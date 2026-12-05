import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "::" escuta em todos os endereços (localhost, 127.0.0.1 e a rede local), como no projeto antigo.
  server: { host: '::', port: 8080 },
  resolve: {
    // "@/..." aponta para src/, para evitar caminhos como "../../../"
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
});
