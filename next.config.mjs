/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/pages/faq", destination: "/support", permanent: false }];
  },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: "http://localhost:4100/api/:path*" },
      { source: "/uploads/:path*", destination: "http://localhost:4100/uploads/:path*" },
    ];
  },
};

export default nextConfig;
