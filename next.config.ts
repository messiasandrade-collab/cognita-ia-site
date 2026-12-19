import type { NextConfig } from "next"

// Export estático para o GitHub Pages. Com trailingSlash, cada página vira pasta/index.html:
// /admin e /admin/ funcionam em qualquer servidor estático. O endereço antigo /tupa-anhanga.html
// é um redirecionamento em public/.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
