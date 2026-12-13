/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statik dışa aktarım — Cloudflare Pages'te yayınlanır; API'ler functions/ altındadır.
  output: "export",
  reactStrictMode: true,
  // Arena önizleme origin'i — hostname formatı (scheme yok), yoksa /_next/* 403'lenir
  allowedDevOrigins: ["3000-i9wuh8d3bzxx7zua5rmhb.e2b.app", "*.e2b.app"],
};

export default nextConfig;
