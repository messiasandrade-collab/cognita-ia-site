import Link from "next/link"
import { CardPost } from "@/components/conteudo/card-post"
import { novidades } from "@/server/conteudo"
import type { Pagina, Post } from "@/server/esquemas"

/** Três últimas novidades na página inicial (Server Component). Sem API ou sem posts, a seção não aparece. */
export async function UltimasNovidades({ pagina: recebida }: { pagina?: Pagina<Post> | null } = {}) {
  const pagina = recebida !== undefined ? recebida : await novidades(0, 3).catch(() => null)
  if (!pagina || pagina.itens.length === 0) return null

  return (
    <section id="novidades" className="scroll-mt-20 border-t py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl font-semibold md:text-6xl">Novidades</h2>
          <Link
            href="/novidades/"
            prefetch
            className="text-muted-foreground underline-offset-4 hover:text-papel hover:underline"
          >
            Todas as novidades
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {pagina.itens.map((p) => (
            <div key={p.id} className="relative">
              <CardPost post={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
