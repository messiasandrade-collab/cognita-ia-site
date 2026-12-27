import { describe, expect, it } from "vitest"
import { jsonLdArtigo, jsonLdOrganizacao, jsonLdProjeto, jsonLdPublicacoes, jsonLdSite, urlAbsoluta } from "@/lib/seo"

describe("seo / JSON-LD", () => {
  it("resolve URLs relativas e preserva absolutas", () => {
    expect(urlAbsoluta("/novidades/")).toBe("https://cognita-ia.com/novidades/")
    expect(urlAbsoluta("og.png")).toBe("https://cognita-ia.com/og.png")
    expect(urlAbsoluta("https://doi.org/10.1000/abc")).toBe("https://doi.org/10.1000/abc")
  })

  it("gera Organization e WebSite válidos", () => {
    const org = jsonLdOrganizacao()
    const site = jsonLdSite()
    expect(org["@type"]).toBe("Organization")
    expect(org.url).toBe("https://cognita-ia.com/")
    expect(site["@type"]).toBe("WebSite")
    expect(site.inLanguage).toBe("pt-BR")
  })

  it("gera BlogPosting com datas, URL canônica e imagem absoluta", () => {
    const artigo = jsonLdArtigo({
      id: "1",
      titulo: "Nova parceria",
      slug: "nova-parceria",
      resumo: "Resumo curto",
      corpo: "Texto",
      capaUrl: "/imagens/capa.webp",
      tags: ["IA", "Manaus"],
      status: "PUBLICADO",
      autorId: 1,
      criadoEm: "2026-12-01T10:00:00Z",
      atualizadoEm: "2026-12-02T10:00:00Z",
      publicadoEm: "2026-12-01T12:00:00Z",
    })
    expect(artigo["@type"]).toBe("BlogPosting")
    expect(artigo.url).toBe("https://cognita-ia.com/novidades/nova-parceria/")
    expect(artigo.image).toEqual(["https://cognita-ia.com/imagens/capa.webp"])
    expect(artigo.keywords).toBe("IA, Manaus")
  })

  it("gera CreativeWork e CollectionPage de ScholarlyArticle", () => {
    const proj = jsonLdProjeto({
      slug: "tupa-anhanga",
      nome: "Tupã Anhangá",
      subtitulo: "Monitoramento",
      resumo: "Resumo",
      status: "em-desenvolvimento",
      area: "IA",
      tags: ["Amazônia"],
      cor: "musgo",
      imagem: { src: "/img/tupa.jpg", alt: "Tupã" },
      sobre: ["Texto"],
      frentes: [],
      links: [{ rotulo: "Site", href: "https://tupa.example" }],
    })
    expect(proj["@type"]).toBe("CreativeWork")
    expect(proj.url).toBe("https://cognita-ia.com/projetos/tupa-anhanga/")

    const pubs = jsonLdPublicacoes([
      {
        id: "1",
        doi: "10.1234/xyz",
        url: "https://doi.org/10.1234/xyz",
        titulo: "Artigo",
        autores: ["Autor A"],
        veiculo: "Revista",
        ano: 2026,
        resumo: null,
        criadoEm: "2026-12-01T00:00:00Z",
      },
    ])
    expect(pubs["@type"]).toBe("CollectionPage")
    expect(pubs.mainEntity.numberOfItems).toBe(1)
  })
})
