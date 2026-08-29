import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Optimize chunk splitting for large vendor libraries
    rollupOptions: {
      output: {
        manualChunks: {
          // GSAP and ScrollTrigger - heavy animation library
          'vendor-gsap': ['gsap'],
          // Lenis smooth scroll
          'vendor-lenis': ['@studio-freight/lenis'],
          // Lottie animations
          'vendor-lottie': ['lottie-react'],
          // React core - separate chunk for better caching
          'vendor-react': ['react', 'react-dom', 'react-dom/client'],
          // Router/Utils
          'vendor-utils': ['clsx'],
        },
        // Better chunk naming for caching
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    // Optimize chunk size warnings
    chunkSizeWarningLimit: 1000,
    // CSS code splitting
    cssCodeSplit: true,
    // Minify with esbuild (faster) - can switch to 'terser' for smaller builds
    minify: 'esbuild',
    // Sourcemaps for production debugging (disable for smaller builds)
    sourcemap: false,
  },
  // Optimize dev server
  server: {
    port: 3000,
    open: true,
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['gsap', '@studio-freight/lenis', 'lottie-react', 'clsx'],
  },
})