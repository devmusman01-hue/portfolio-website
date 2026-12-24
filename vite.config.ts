import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
// Link previews (WhatsApp, LinkedIn, X) need the full address of the share
// image. Netlify sets URL to the site's main address during the build;
// set VITE_SITE_URL to override it (for example a custom domain).
const siteUrl = (process.env.VITE_SITE_URL || process.env.URL || '').replace(/\/$/, '');

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replace(/__SITE_URL__/g, siteUrl),
    },
  ],
  build: {
    rollupOptions: {
      output: {
        // Split big libraries into their own files: they download in
        // parallel and stay cached between site updates.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          supabase: ['@supabase/supabase-js'],
        },
      },
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
