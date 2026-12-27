import type { MetadataRoute } from "next"
import { site } from "@/content/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.nome,
    short_name: site.nome,
    description: site.descricao,
    start_url: "/",
    display: "browser",
    lang: "pt-BR",
    background_color: "#14170f",
    theme_color: "#14170f",
    icons: [
      {
        src: "/marca/cognita-simbolo-compacto-escuro.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/marca/cognita-simbolo-escuro.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
