import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CardPost } from "@/components/conteudo/card-post"
import { Estado } from "@/components/conteudo/estado"
import { JsonLd, jsonLdBreadcrumbs } from "@/lib/seo"
import { novidades } from "@/server/conteudo"

export const metadata: Metadata = {
  title: "Novidades",
  description: "O que o Cognita Labs está fazendo: eventos, conquistas e chamadas para equipes.",
  alternates: { canonical: "/novidades/" },
  openGraph: {
    url: "/novidades/",
    title: "Novidades | Cognita Labs",
    description: "O que o Cognita Labs está fazendo: eventos, conquistas e chamadas para equipes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Novidades | Cognita Labs",
    description: "O que o Cognita Labs está fazendo: eventos, conquistas e chamadas para equipes.",
  },
}

const TAMANHO = 9

export default async function Novidades({ searchParams }: PageProps<"/novidades">) {
  const numero = Math.max(0, Number((await searchParams).pagina ?? 0) || 0)
  const pagina = await novidades(numero, TAMANHO).catch(() => undefined)
  const temMais = pagina ? (numero + 1) * TAMANHO < pagina.total : false

  return (
    <>
      <JsonLd
        dados={jsonLdBreadcrumbs([
          { nome: "Início", caminho: "/" },
          { nome: "Novidades", caminho: "/novidades/" },
        ])}
      />
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <h1 className="text-5xl font-semibold md:text-7xl">Novidades</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Eventos, conquistas e chamadas para quem quer construir junto.
        </p>
        <div className="mt-14 flex flex-col gap-10">
          {pagina === undefined ? (
            <Estado tipo="erro">
              Não foi possível carregar as novidades. Recarregue a página em alguns instantes.
            </Estado>
          ) : !pagina || pagina.itens.length === 0 ? (
            <Estado tipo="vazio">Ainda não há novidades publicadas.</Estado>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              {pagina.itens.map((p) => (
                <CardPost key={p.id} post={p} nivel="h2" />
              ))}
            </div>
          )}
          {(numero > 0 || temMais) && (
            <nav aria-label="Páginas" className="flex justify-center gap-3">
              {numero > 0 && (
                <Link
                  href={`/novidades/?pagina=${numero - 1}`}
                  className="rounded-full border px-5 py-2.5 text-sm hover:bg-secondary"
                >
                  Mais recentes
                </Link>
              )}
              {temMais && (
                <Link
                  href={`/novidades/?pagina=${numero + 1}`}
                  className="rounded-full border px-5 py-2.5 text-sm hover:bg-secondary"
                >
                  Mais antigas
                </Link>
              )}
            </nav>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
