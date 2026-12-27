import type { NextConfig } from "next"

// Servidor Next (standalone) rodando em Docker no Dokploy, ao lado da API (ADR 0001 do site).
// Necessário para Server Actions, sessão em cookie HttpOnly e páginas renderizadas no servidor.
const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  // Fotos do site (public/img) e do painel (/imagens) saem em AVIF/WebP no tamanho da tela. URL externa passa direto (ver Foto).
  images: {
    formats: ["image/avif", "image/webp"],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 448],
    localPatterns: [{ pathname: "/img/**" }, { pathname: "/imagens/**" }],
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
  poweredByHeader: false,
  // Quem comprime é o Caddy (zstd): comprimir aqui também só gastaria CPU.
  compress: false,
  experimental: {
    // Telas do menu do painel são pré-carregadas por inteiro (Link prefetch): por 3 min o clique abre sem ir ao servidor.
    // Salvar algo descarta tudo na hora (revalidatePath/updateTag nas actions).
    staleTimes: { static: 180, dynamic: 30 },
    // Upload de imagem do painel passa por Server Action: 5 MB do arquivo (limite da API) + folga do multipart.
    serverActions: { bodySizeLimit: "5.2mb" },
  },
  async headers() {
    return [
      {
        source: "/img/:arquivo*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ]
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
