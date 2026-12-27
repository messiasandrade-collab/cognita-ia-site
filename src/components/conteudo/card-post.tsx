import Link from "next/link"
import { Foto } from "@/components/foto"
import { dataCurta } from "@/lib/formato"
import type { Post } from "@/server/esquemas"

export function CardPost({ post, nivel = "h3" }: { post: Post; nivel?: "h2" | "h3" }) {
  const Titulo = nivel
  return (
    <article className="relative flex flex-col overflow-hidden rounded-3xl border bg-card transition-colors duration-150 ease-out hover:border-musgo/60">
      {post.capaUrl && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-noite/60">
          <Foto
            src={post.capaUrl}
            alt=""
            fill
            sizes="(min-width: 1152px) 340px, (min-width: 768px) 31vw, 92vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="font-mono text-xs text-muted-foreground">{dataCurta(post.publicadoEm)}</span>
        <Titulo className="text-xl font-semibold">
          <Link prefetch href={`/novidades/${post.slug}/`} className="after:absolute after:inset-0 hover:underline">
            {post.titulo}
          </Link>
        </Titulo>
        {post.resumo && <p className="text-muted-foreground">{post.resumo}</p>}
        {post.tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2" aria-label="Temas">
            {post.tags.map((t) => (
              <li key={t} className="rounded-full border bg-secondary/60 px-3 py-1 text-xs">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
