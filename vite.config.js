import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'InvenSys - Sistem Inventori',
        short_name: 'InvenSys',
        description: 'Aplikasi manajemen inventori dan pembelian barang',
        theme_color: '#6366f1',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        orientation: 'portrait',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        // Naikkan batas karena bundle aplikasi lebih dari 2 MB
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024
        // Data API sengaja tidak di-cache: aplikasi dipakai banyak toko dan akun
      }
    })
  ],
})