/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // TODO: adicione aqui os domínios reais de onde as fotos do salão virão
    // (ex: Cloudinary, Instagram, CDN próprio) quando substituir os placeholders.
    remotePatterns: [],
  },
};

module.exports = nextConfig;
