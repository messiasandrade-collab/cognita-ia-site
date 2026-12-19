import type { NextConfig } from "next"

// Servidor Next (standalone) rodando em Docker no Dokploy, ao lado da API (ADR 0001 do site).
// Necessário para Server Actions, sessão em cookie HttpOnly e páginas renderizadas no servidor.
const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  // As imagens do site são arquivos próprios; capas de posts vêm do ImgBB (URL externa, sem otimização).
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: {
    // Upload de imagem do painel passa por Server Action: 5 MB do arquivo (limite da API) + folga do multipart.
    serverActions: { bodySizeLimit: "5.2mb" },
  },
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
