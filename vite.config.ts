/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Stable vendor chunks: a content change in the app does not invalidate them in the cache.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[/](react|react-dom|scheduler|react-router)[/]/,
            },
            {
              name: 'animation',
              test: /node_modules[/](gsap|@gsap|lenis)[/]/,
            },
            {
              name: 'i18n',
              test: /node_modules[/](i18next|react-i18next|i18next-browser-languagedetector)[/]/,
            },
          ],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
