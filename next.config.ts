import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Mocks remotos: fotos da galeria (picsum redireciona para fastly.picsum.photos) e miniaturas do YouTube.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos", pathname: "/seed/**" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
};

export default nextConfig;
