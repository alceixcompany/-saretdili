import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Eski adresler kalıcı (308) yönlendirilir.
  async redirects() {
    return [
      {
        source: "/dillerimiz/:path*",
        destination: "/hizmetlerimiz",
        permanent: true,
      },
      {
        source: "/hizmet-bolgelerimiz/:path*",
        destination: "/hizmetlerimiz",
        permanent: true,
      },
      {
        source: "/galeri/:path*",
        destination: "/hakkimizda",
        permanent: true,
      },
    ];
  },
  images: {
    qualities: [75, 92],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  // iframe'ler için güvenlik ayarları
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-src 'self' https://www.google.com https://maps.google.com https://*.google.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
