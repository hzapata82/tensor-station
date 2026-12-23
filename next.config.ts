import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [{ source: "/dashboard/catalogo/:path*", destination: "/dashboard/productos", permanent: false }],
};

export default nextConfig;
