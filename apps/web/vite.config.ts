import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5175,
    strictPort: true,
  },
  plugins: [react()],
  resolve: {
    alias: {
      '~': '/src',
    },
  },
});
