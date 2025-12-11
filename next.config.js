/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  distDir: "out",
  images: {
    unoptimized: true
  },
  basePath: "/SRI-GAYATHRI-HOSPITAL",
  assetPrefix: "/SRI-GAYATHRI-HOSPITAL/"
};

module.exports = nextConfig;