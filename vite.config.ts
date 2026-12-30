import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Ganti 'nama-repo-kamu' dengan nama repositori GitHub milikmu nanti
  base: '/fiela-project/', 
  build: {
    outDir: 'docs', // Mengarahkan hasil build ke folder docs
    emptyOutDir: true, // Membersihkan folder docs lama setiap kali build baru
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](@?react|react-dom|scheduler)[\\/]/ },
            { name: 'firebase-vendor', test: /node_modules[\\/](firebase|@firebase)[\\/]/ },
            { name: 'motion-vendor', test: /node_modules[\\/]motion[\\/]/ },
          ],
        },
      },
    },
  }
})
