import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Former PWA',
    short_name: 'Former',
    description: 'A Progressive FORM Web App built with Next.js',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/fog_technologies_logo.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
      },
      {
        src: '/fog_technologies_logo.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  }
}