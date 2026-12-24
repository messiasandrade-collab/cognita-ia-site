import { Foto } from "@/components/foto"
import type { Evento } from "@/content/site"

/** Cartão de evento da galeria. A home e a prévia do painel usam o mesmo componente. */
export function CartaoEvento({ evento: e, prioridade = false }: { evento: Evento; prioridade?: boolean }) {
  return (
    <figure
      data-tween
      className="overflow-hidden rounded-3xl border bg-card transition-[box-shadow] will-change-transform"
    >
      <div className="relative aspect-[16/10] bg-noite/60">
        {e.foto.src && (
          <Foto
            src={e.foto.src}
            alt={e.foto.alt}
            fill
            priority={prioridade}
            sizes="(min-width: 768px) 58vw, 84vw"
            className="object-cover"
            draggable={false}
          />
        )}
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 p-5">
        <span className="font-medium">{e.titulo}</span>
        <span className="font-mono text-xs text-muted-foreground">{[e.quando, e.onde].filter(Boolean).join(", ")}</span>
      </figcaption>
    </figure>
  )
}
