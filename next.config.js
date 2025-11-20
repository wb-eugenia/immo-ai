/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Configuration pour Cloudflare Pages
  output: 'standalone',
  env: {
    // En développement, utilise localhost:8787, sinon la variable d'environnement
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:8787' : 'https://your-worker.your-subdomain.workers.dev'),
  },
}

// Configuration pour Cloudflare Pages avec @cloudflare/next-on-pages
if (process.env.CF_PAGES === '1') {
  nextConfig.output = undefined
}

module.exports = nextConfig

