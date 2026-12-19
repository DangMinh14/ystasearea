import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { configDefaults } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'jsdom',
    passWithNoTests: true,
    exclude: [...configDefaults.exclude, '.worktrees/**'],
  },
})
