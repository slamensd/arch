import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => {
  if (command === 'build') {
    return {
      plugins: [react()],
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
