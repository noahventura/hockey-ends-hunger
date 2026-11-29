import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools()],
  build: {
    // the folder that is copied to the server, as is
    outDir: 'hockeyendshunger.com',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // React and the router in one long-cached file, apart from the site's own code
        manualChunks: (id) => (id.includes('node_modules') ? 'vendor' : undefined),
      },
    },
  },
})
