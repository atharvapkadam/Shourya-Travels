import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
  },

  build: {
    // Target modern browsers for smaller bundles
    target: 'es2020',

    // Enable minification
    minify: 'terser',

    // Split vendor chunks for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate React from app code — improves cache hit rate
          vendor:    ['react', 'react-dom', 'react-router-dom'],
          // Animation library in its own chunk
          animation: ['framer-motion'],
          // PDF generation only needed on booking success page
          pdf:       ['jspdf'],
        },
        // Content-hash filenames for long-term caching
        chunkFileNames:  'assets/[name]-[hash].js',
        entryFileNames:  'assets/[name]-[hash].js',
        assetFileNames:  'assets/[name]-[hash].[ext]',
      },
    },

    // Warn for large chunks (Core Web Vitals: LCP impact)
    chunkSizeWarningLimit: 500,

    // Generate sourcemaps for production debugging (optional)
    sourcemap: false,
  },

  // Optimize dependencies pre-bundling
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'axios', 'lucide-react'],
  },
});