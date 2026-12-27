import { site, type Projeto } from "@/content/site"
import type { Post, Publicacao } from "@/server/esquemas"

export function urlAbsoluta(caminho: string): string {
  if (/^https?:\/\//i.test(caminho)) return caminho
  const base = site.url.replace(/\/$/, "")
  const relativo = caminho.startsWith("/") ? caminho : `/${caminho}`
  return `${base}${relativo}`
}

/** Bloco JSON-LD seguro (escapa "<" para nunca fechar a tag script). */
export function JsonLd({ dados }: { dados: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(dados).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

const ID_ORGANIZACAO = `${site.url}/#organizacao`

export function jsonLdOrganizacao() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ID_ORGANIZACAO,
    name: site.nome,
    url: `${site.url}/`,
    logo: urlAbsoluta("/marca/cognita-simbolo-escuro.svg"),
    image: urlAbsoluta("/og.png"),
    description: site.descricao,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Manaus",
      addressRegion: "AM",
      addressCountry: "BR",
    },
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Centro Universitário Fametro",
    },
  }
}

export function jsonLdSite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#site`,
    name: site.nome,
    url: `${site.url}/`,
    description: site.descricao,
    inLanguage: "pt-BR",
    publisher: { "@id": ID_ORGANIZACAO },
  }
}

export function jsonLdBreadcrumbs(itens: { nome: string; caminho: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: item.nome,
      item: urlAbsoluta(item.caminho),
    })),
  }
}

export function jsonLdArtigo(post: Post) {
  const url = urlAbsoluta(`/novidades/${post.slug}/`)
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titulo,
    ...(post.resumo ? { description: post.resumo } : {}),
    ...(post.capaUrl ? { image: [urlAbsoluta(post.capaUrl)] } : {}),
    datePublished: post.publicadoEm ?? post.criadoEm,
    dateModified: post.atualizadoEm,
    inLanguage: "pt-BR",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
    author: { "@type": "Organization", name: site.nome, url: `${site.url}/` },
    publisher: {
      "@type": "Organization",
      name: site.nome,
      logo: { "@type": "ImageObject", url: urlAbsoluta("/marca/cognita-simbolo-escuro.svg") },
    },
  }
}

export function jsonLdProjeto(projeto: Projeto) {
  const url = urlAbsoluta(`/projetos/${projeto.slug}/`)
  const imagem = projeto.capa ?? projeto.imagem.src
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: projeto.nome,
    ...(projeto.subtitulo ? { alternativeHeadline: projeto.subtitulo } : {}),
    description: projeto.resumo,
    url,
    inLanguage: "pt-BR",
    ...(imagem ? { image: urlAbsoluta(imagem) } : {}),
    ...(projeto.tags.length > 0 ? { keywords: projeto.tags.join(", ") } : {}),
    ...(projeto.links.length > 0 ? { sameAs: projeto.links.map((l) => l.href) } : {}),
    creator: { "@type": "Organization", name: site.nome, url: `${site.url}/` },
  }
}

export function jsonLdPublicacoes(lista: Publicacao[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Publicações | ${site.nome}`,
    description: "Artigos científicos do Cognita Labs, com link para o DOI.",
    url: urlAbsoluta("/publicacoes/"),
    inLanguage: "pt-BR",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: lista.length,
      itemListElement: lista.map((p, indice) => ({
        "@type": "ListItem",
        position: indice + 1,
        item: {
          "@type": "ScholarlyArticle",
          headline: p.titulo,
          url: p.url,
          sameAs: p.url,
          identifier: `https://doi.org/${p.doi}`,
          ...(p.ano ? { datePublished: String(p.ano) } : {}),
          ...(p.resumo ? { description: p.resumo } : {}),
          ...(p.autores.length > 0 ? { author: p.autores.map((nome) => ({ "@type": "Person", name: nome })) } : {}),
          ...(p.veiculo ? { isPartOf: { "@type": "Periodical", name: p.veiculo } } : {}),
        },
      })),
    },
  }
}
