import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/MaiYenVy_Portfolio/',
  server: {
    port: 3000,
    open: '/MaiYenVy_Portfolio/',
    watch: {
      ignored: ['**/components_corrupted_ignore', '**/components_corrupted', '**/src/depth']
    }
  }
})
