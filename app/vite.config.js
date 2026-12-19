import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // forwards /api requests to the Express server; adjust the port to yours
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
