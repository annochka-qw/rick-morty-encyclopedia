import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Repository name: the site is served at https://<username>.github.io/rick-morty-encyclopedia/
  base: '/rick-morty-encyclopedia/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: false,
  },
})
