// Configuration spécifique pour Cloudflare Pages
// Ce fichier est utilisé lors du build pour Cloudflare Pages

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pas de output: 'standalone' pour Cloudflare Pages
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || process.env.CF_PAGES_URL || 'https://your-worker.your-subdomain.workers.dev',
  },
}

module.exports = nextConfig

