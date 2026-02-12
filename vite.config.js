import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { copyFileSync, existsSync, mkdirSync } from 'fs'

function copyDemoPlugin() {
  return {
    name: 'copy-demo',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      if (!existsSync(distDir)) mkdirSync(distDir, { recursive: true })
      const src = resolve(__dirname, 'public/demo.html')
      if (existsSync(src)) {
        copyFileSync(src, resolve(distDir, 'index.html'))
      }
    }
  }
}

export default defineConfig(({ command }) => {
  if (command === 'build') {
    return {
      plugins: [react(), copyDemoPlugin()],
      build: {
        lib: {
          entry: 'src/widget.jsx',
          name: 'DaikinArchitecture',
          formats: ['iife'],
          fileName: () => 'daikin-architecture.js',
        },
        rollupOptions: {},
        cssCodeSplit: false,
        outDir: 'dist',
      },
      define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
      },
    }
  }

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 5000,
      allowedHosts: true,
    },
  }
})
