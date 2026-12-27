import type { Metadata } from "next"
import { ArrowUpRightIcon } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Estado } from "@/components/conteudo/estado"
import { JsonLd, jsonLdBreadcrumbs, jsonLdPublicacoes } from "@/lib/seo"
import { publicacoes } from "@/server/conteudo"

export const metadata: Metadata = {
  title: "Publicações",
  description: "Artigos científicos do Cognita Labs, com link para o DOI.",
  alternates: { canonical: "/publicacoes/" },
  openGraph: {
    url: "/publicacoes/",
    title: "Publicações | Cognita Labs",
    description: "Artigos científicos do Cognita Labs, com link para o DOI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Publicações | Cognita Labs",
    description: "Artigos científicos do Cognita Labs, com link para o DOI.",
  },
}

export default async function Publicacoes() {
  const lista = await publicacoes().catch(() => undefined)

  return (
    <>
      <JsonLd
        dados={[
          jsonLdPublicacoes(lista ?? []),
          jsonLdBreadcrumbs([
            { nome: "Início", caminho: "/" },
            { nome: "Publicações", caminho: "/publicacoes/" },
          ]),
        ]}
      />
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <h1 className="text-5xl font-semibold md:text-7xl">Publicações</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">Artigos do laboratório, com acesso pelo DOI.</p>
        <div className="mt-14">
          {lista === undefined ? (
            <Estado tipo="erro">
              Não foi possível carregar as publicações. Recarregue a página em alguns instantes.
            </Estado>
          ) : !lista || lista.length === 0 ? (
            <Estado tipo="vazio">Ainda não há publicações registradas.</Estado>
          ) : (
            <ol className="divide-y border-y">
              {lista.map((p) => (
                <li key={p.id} className="grid gap-2 py-8 md:grid-cols-[6rem_1fr] md:gap-8">
                  <span className="font-mono text-sm text-muted-foreground">{p.ano ?? ""}</span>
                  <div>
                    <h2 className="text-xl font-semibold md:text-2xl">{p.titulo}</h2>
                    {p.autores.length > 0 && <p className="mt-2 text-muted-foreground">{p.autores.join(", ")}</p>}
                    {p.veiculo && <p className="mt-1 font-acento text-lg text-papel/80 italic">{p.veiculo}</p>}
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-igarape hover:underline"
                    >
                      doi:{p.doi}
                      <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">(abre em nova aba)</span>
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
