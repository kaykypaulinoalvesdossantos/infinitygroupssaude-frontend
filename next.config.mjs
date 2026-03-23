/** @type {import('next').NextConfig} */
const nextConfig = {
  // 'export' para builds do Capacitor (mobile)
  // Em produção web: remover output ou usar 'standalone'
  ...(process.env.BUILD_TARGET === 'mobile' ? { output: 'export' } : {}),
  images: {
    // unoptimized necessário para export estático
    ...(process.env.BUILD_TARGET === 'mobile' ? { unoptimized: true } : {}),
  },
  trailingSlash: process.env.BUILD_TARGET === 'mobile',
}

export default nextConfig
