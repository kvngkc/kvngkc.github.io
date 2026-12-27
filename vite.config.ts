import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The home page is plain HTML. The scorecard is a small React app at /scorecard/.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'scorecard/index.html'] } },
})
