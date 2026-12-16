import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import fs from 'node:fs'
import path from 'node:path'

const SKIP_PUBLIC_DIRS = new Set([
  'node_modules',
  '.claude',
  '.agents',
  '.git',
  'src',
  'docs',
  'context_toon',
])

function copyWebAssetsOnly(): Plugin {
  return {
    name: 'copy-web-assets-only',
    apply: 'build',
    closeBundle() {
      const publicDir = path.resolve(__dirname, 'public')
      const outDir = path.resolve(__dirname, 'dist')
      if (!fs.existsSync(publicDir)) return

      const walkAndCopy = (srcDir: string, destDir: string) => {
        for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
          if (entry.isSymbolicLink()) continue
          if (SKIP_PUBLIC_DIRS.has(entry.name)) continue

          const srcPath = path.join(srcDir, entry.name)
          const destPath = path.join(destDir, entry.name)

          if (entry.isDirectory()) {
            walkAndCopy(srcPath, destPath)
          } else if (
            /\.(png|jpe?g|webp|svg|ico|mp4|webm|wav|mp3)$/i.test(entry.name)
          ) {
            fs.mkdirSync(path.dirname(destPath), { recursive: true })
            fs.copyFileSync(srcPath, destPath)
          }
        }
      }

      walkAndCopy(publicDir, outDir)
    },
  }
}

export default defineConfig({
  plugins: [
    TanStackRouterVite({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
    copyWebAssetsOnly(),
  ],
  build: {
    copyPublicDir: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('framer-motion') || id.includes('motion-')) {
            return 'vendor-motion'
          }
          if (id.includes('@tanstack')) {
            return 'vendor-router'
          }
          if (id.includes('lucide-react')) {
            return 'vendor-icons'
          }
          if (id.includes('lenis')) {
            return 'vendor-lenis'
          }
          if (
            id.includes('/react/') ||
            id.includes('/react-dom/') ||
            id.includes('scheduler')
          ) {
            return 'vendor-react'
          }
        },
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
