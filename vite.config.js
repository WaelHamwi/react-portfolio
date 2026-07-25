import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Split out only the libraries that are genuinely eager and shared, so
        // editing site code does not invalidate them in visitors' caches.
        //
        // Everything else deliberately returns undefined and is left to
        // Rollup, which colocates a library with the dynamic chunk that needs
        // it — lottie-web ends up inside the lazy LottiePlayer chunk and
        // Formspree inside the lazy Contact chunk, which is exactly right.
        // Naming them here instead would hoist them next to the entry and put
        // ~400 kB back on the critical path.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          // prop-types belongs here rather than being left unassigned: it is
          // imported by both eager (Header) and lazy (Reveal) code, so Rollup
          // hoists it into a shared chunk — and it picked `icons`, which put
          // all 78 kB of FontAwesome on the critical path for the sake of one
          // 1 kB helper.
          if (
            /node_modules[\\/](react|react-dom|scheduler|prop-types|react-is|object-assign)[\\/]/.test(
              id
            )
          ) {
            return 'react'
          }
          if (/node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) {
            return 'motion'
          }
          // Only reachable from the lazy Skills chunk.
          if (id.includes('@fortawesome')) return 'icons'
          return undefined
        },
      },
    },
    // Keep the warning meaningful rather than raising the limit to silence it.
    chunkSizeWarningLimit: 400,
  },
})
