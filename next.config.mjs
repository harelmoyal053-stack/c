/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/c",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
