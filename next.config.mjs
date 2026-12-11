const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    cpus: 2,
    inlineCss: false,
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
