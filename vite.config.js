import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'DigiQuest — Be Smart, Be Safe!',
        short_name: 'DigiQuest',
        description: 'Game edukasi keamanan digital, cyberbullying, dan anti-hoaks untuk siswa kelas 6 SD.',
        theme_color: '#2F6BEA',
        background_color: '#F7FAFF',
        display: 'standalone',
        lang: 'id',
        icons: [
          {
            src: '/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
  },
})
