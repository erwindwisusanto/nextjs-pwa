/*
 * Configuration files to make Apps PWAs  
 */
export default function manifest() {
  return {
    name: 'Money Manager',
    short_name: 'Money Manager',
    description: 'Money Manager PWA',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icons/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}