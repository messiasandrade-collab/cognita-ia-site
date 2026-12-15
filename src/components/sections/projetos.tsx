import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { projetos, site, statusLabel, type Projeto } from "@/content/site"
import { cn } from "@/lib/utils"

// Classes estáticas por cor para o Tailwind encontrar no build.
export const acento = {
  acai: { texto: "text-acai", borda: "border-acai/40", fundo: "bg-acai", hover: "hover:border-acai/60" },
  rio: { texto: "text-rio", borda: "border-rio/40", fundo: "bg-rio", hover: "hover:border-rio/60" },
  tucuma: { texto: "text-tucuma", borda: "border-tucuma/40", fundo: "bg-tucuma", hover: "hover:border-tucuma/60" },
}

export function StatusBadge({ projeto }: { projeto: Projeto }) {
  const cor = acento[projeto.cor]
  return (
    <Badge variant="outline" className={cn("h-6 gap-1.5 rounded-full bg-noite/50 px-2.5 font-mono text-[11px]", cor.borda, cor.texto)}>
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", cor.fundo)} />
      {statusLabel[projeto.status]}
    </Badge>
  )
}

function CardProjeto({ projeto, grande }: { projeto: Projeto; grande: boolean }) {
  const cor = acento[projeto.cor]
  const externo = projeto.links[0]
  return (
    <article
      className={cn(
        "group relative flex overflow-hidden rounded-3xl border bg-card transition-colors duration-300",
        cor.hover,
        grande ? "flex-col md:col-span-6 md:grid md:grid-cols-[1.2fr_1fr]" : "flex-col md:col-span-4"
      )}
    >
      <div className={cn("relative overflow-hidden", grande ? "aspect-[4/3] md:aspect-auto md:min-h-[460px]" : "aspect-[16/9]")}>
        <Image
          src={projeto.imagem.src}
          alt={projeto.imagem.alt}
          fill
          sizes={grande ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 66vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-(--ease-cinema) group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent md:via-transparent" />
        {projeto.destaque && (
          <Badge className="absolute top-4 left-4 h-7 rounded-full border-0 bg-tucuma px-3 text-[12px] text-tinta">
            {projeto.destaque}
          </Badge>
        )}
      </div>

      <div className="relative flex flex-1 flex-col gap-4 p-7 md:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge projeto={projeto} />
          <span className="font-mono text-[11px] text-muted-foreground">{projeto.area}</span>
        </div>
        <h3 className={cn("font-semibold", grande ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl")}>{projeto.nome}</h3>
        <p className="text-muted-foreground">{projeto.resumo}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Temas">
          {projeto.tags.map((t) => (
            <li key={t} className="rounded-full border bg-secondary/60 px-3 py-1 text-xs text-papel/85">
              {t}
            </li>
          ))}
        </ul>
        <div className={cn("mt-auto flex flex-wrap gap-2", grande && "md:mt-4")}>
          <Link
            href={`/projetos/${projeto.slug}`}
            className="inline-flex h-11 items-center rounded-full bg-papel px-5 text-sm font-medium text-noite transition-opacity hover:opacity-90"
          >
            Ver projeto
          </Link>
          {externo && (
            <a
              href={externo.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Visitar site
              <ArrowUpRightIcon aria-hidden="true" className="size-4" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projetos() {
  return (
    <section id="projetos" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl font-semibold md:text-6xl">Projetos</h2>
          <p className="max-w-sm text-muted-foreground">
            O que já saiu do laboratório e das comunidades parceiras.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-6">
          {projetos.map((p, i) => (
            <CardProjeto key={p.slug} projeto={p} grande={i === 0} />
          ))}

          <Link
            href={site.enviarIdeia}
            className="group relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-dashed border-papel/25 p-7 transition-colors hover:border-acai hover:bg-acai/5 md:col-span-2 md:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute -right-16 -bottom-16 size-48 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--rio),var(--acai)_45%,var(--igapo))] opacity-80 transition-transform duration-700 ease-(--ease-cinema) group-hover:scale-110"
            />
            <div className="relative">
              <h3 className="text-2xl font-semibold md:text-3xl">O próximo pode ser o seu.</h3>
              <p className="mt-3 text-muted-foreground">
                Ideias fora da curva são bem-vindas, mesmo que ainda sejam só um rascunho.
              </p>
            </div>
            <span className="relative inline-flex h-11 items-center self-start rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
              Enviar minha ideia
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
