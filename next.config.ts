import type { NextConfig } from "next"

// Export estático para o GitHub Pages. Sem trailingSlash, /tupa-anhanga vira tupa-anhanga.html,
// o mesmo endereço do site antigo.
const nextConfig: NextConfig = {
  output: "export",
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
