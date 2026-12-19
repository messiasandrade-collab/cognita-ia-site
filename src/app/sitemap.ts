import type { MetadataRoute } from "next"
import { projetos, site } from "@/content/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/novidades", "/publicacoes", "/enviar", "/marca", ...projetos.map((p) => `/projetos/${p.slug}`)].map(
    (path) => ({
      url: `${site.url}${path}/`,
      lastModified: new Date(),
    }),
  )
}
