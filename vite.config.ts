import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/', // Set base for GitHub user site
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  appType: 'spa', // Ensures SPA fallback for React Router
});
