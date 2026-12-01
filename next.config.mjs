/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // poročila ForexAI (public/forexai) naj ne pridejo v iskalnike
  async headers() {
    return [{ source: "/forexai/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;