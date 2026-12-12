import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, command }) => {
    const localKey = command === 'serve' ? loadEnv(mode, '.', 'GEMINI_API_KEY').GEMINI_API_KEY : undefined;
    return {
      server: {
        port: 3000,
        host: localKey ? '127.0.0.1' : '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(localKey || '')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
