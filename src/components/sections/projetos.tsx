import Link from "next/link"
import Image from "next/image"
import { ArrowUpRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projetos, site, statusLabel, type Projeto } from "@/content/site"
import { cn } from "@/lib/utils"

function CardProjeto({ projeto, invertido }: { projeto: Projeto; invertido: boolean }) {
  return (
    <article className="group grid overflow-hidden rounded-3xl border bg-card md:grid-cols-[1.15fr_1fr]">
      <div className={cn("relative aspect-[4/3] overflow-hidden md:aspect-auto", invertido && "md:order-2")}>
        <Image
          src={projeto.imagem.src}
          alt={projeto.imagem.alt}
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-(--ease-cinema) group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-noite/60 to-transparent"
        />
      </div>
      <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn(
              "h-6 rounded-full px-2.5 font-mono text-[11px]",
              projeto.status === "comunidade-ativa" ? "border-rio/40 text-rio" : "border-urucum/40 text-urucum"
            )}
          >
            {statusLabel[projeto.status]}
          </Badge>
          <span className="font-mono text-[11px] text-muted-foreground">{projeto.area}</span>
        </div>
        <h3 className="text-3xl font-semibold md:text-4xl">{projeto.nome}</h3>
        <p className="text-muted-foreground">{projeto.resumo}</p>
        {projeto.destaque && <p className="text-sm text-papel">{projeto.destaque}</p>}
        <Button asChild variant="outline" className="mt-2 h-11 self-start rounded-full bg-transparent px-5">
          {projeto.externo ? (
            <a href={projeto.href} target="_blank" rel="noreferrer">
              {projeto.acao}
              <ArrowUpRightIcon aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          ) : (
            <Link href={projeto.href}>{projeto.acao}</Link>
          )}
        </Button>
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

        <div className="flex flex-col gap-6">
          {projetos.map((p, i) => (
            <CardProjeto key={p.slug} projeto={p} invertido={i % 2 === 1} />
          ))}

          <a
            href={site.enviarIdeia}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-start justify-between gap-6 rounded-3xl border border-dashed border-papel/25 p-8 transition-colors hover:border-urucum hover:bg-urucum/5 md:flex-row md:items-center md:p-12"
          >
            <div>
              <h3 className="text-3xl font-semibold md:text-4xl">O próximo pode ser o seu.</h3>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Ideias fora da curva são bem-vindas, mesmo que ainda sejam só um rascunho.
              </p>
            </div>
            <span className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
              Enviar minha ideia
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
