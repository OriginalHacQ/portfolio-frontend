/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // Set NEXT_PUBLIC_API_URL in your environment or .env.local to enable backend
    // Example: NEXT_PUBLIC_API_URL="http://localhost:4000/api"
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
