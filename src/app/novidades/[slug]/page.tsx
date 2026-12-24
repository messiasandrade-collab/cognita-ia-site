import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Foto } from "@/components/foto"
import { Markdown } from "@/components/conteudo/markdown"
import { dataCurta } from "@/lib/formato"
import { novidade } from "@/server/conteudo"

export async function generateMetadata({ params }: PageProps<"/novidades/[slug]">): Promise<Metadata> {
  const post = await novidade((await params).slug).catch(() => null)
  if (!post) return { title: "Novidade" }
  return {
    title: post.titulo,
    description: post.resumo ?? undefined,
    openGraph: {
      type: "article",
      title: post.titulo,
      description: post.resumo ?? undefined,
      images: post.capaUrl ? [post.capaUrl] : undefined,
    },
  }
}

export default async function LerNovidade({ params }: PageProps<"/novidades/[slug]">) {
  const post = await novidade((await params).slug)
  if (!post) notFound()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24 md:px-10">
        <article>
          <Link href="/novidades/" className="text-sm text-muted-foreground hover:text-papel">
            Todas as novidades
          </Link>
          <p className="mt-8 font-mono text-sm text-muted-foreground">{dataCurta(post.publicadoEm)}</p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold md:text-6xl">{post.titulo}</h1>
          {post.resumo && <p className="mt-6 text-xl text-muted-foreground">{post.resumo}</p>}
          {post.capaUrl && (
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border bg-noite/60">
              <Foto
                src={post.capaUrl}
                alt=""
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="mt-10">
            <Markdown texto={post.corpo ?? ""} />
          </div>
          {post.tags.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-2" aria-label="Temas">
              {post.tags.map((t) => (
                <li key={t} className="rounded-full border bg-secondary/60 px-3 py-1 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
