import { Foto } from "@/components/foto"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/sections/projetos"
import { site, type Evento, type Projeto } from "@/content/site"

export function PaginaProjeto({ projeto, fotos }: { projeto: Projeto; fotos: Evento[] }) {
  const capa = projeto.capa ?? projeto.imagem.src

  return (
    <>
      <SiteHeader />
      <main>
        <section className="escuro relative isolate flex min-h-[85svh] items-end overflow-hidden bg-noite">
          <Foto src={capa} alt="" fill priority fetchPriority="high" sizes="100vw" className="-z-20 object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-noite/70 via-noite/30 to-noite"
          />
          <div className="mx-auto w-full max-w-6xl px-6 pt-32 pb-16 md:px-10">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge projeto={projeto} />
              {projeto.destaque && (
                <Badge className="h-6 rounded-full border-0 bg-tucuma px-2.5 text-[11px] text-tinta">
                  {projeto.destaque}
                </Badge>
              )}
            </div>
            <h1 className="mt-6 text-5xl leading-[0.92] font-semibold md:text-8xl">{projeto.nome}</h1>
            <p className="mt-4 font-acento text-3xl text-papel/85 italic md:text-4xl">{projeto.subtitulo}</p>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1.3fr_1fr] md:px-10">
            <div className="flex flex-col gap-5 text-lg text-papel/90">
              {projeto.sobre.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <aside className="flex flex-col gap-6">
              <ul className="flex flex-wrap gap-2" aria-label="Temas">
                {projeto.tags.map((t) => (
                  <li key={t} className="rounded-full border bg-secondary/60 px-3 py-1 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
              {projeto.links.length > 0 && (
                <div className="flex flex-col items-start gap-3">
                  {projeto.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors hover:bg-secondary"
                    >
                      {l.rotulo}
                      <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                      <span className="sr-only">(abre em nova aba)</span>
                    </a>
                  ))}
                </div>
              )}
            </aside>
          </div>
        </section>

        <section className="secao-adiada border-t py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-semibold md:text-5xl">O que o projeto faz</h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2">
              {projeto.frentes.map((f, i) => (
                <div
                  key={f.titulo}
                  className={`bg-noite p-8 md:p-10 ${i === projeto.frentes.length - 1 && i % 2 === 0 ? "sm:col-span-2" : ""}`}
                >
                  <h3 className="text-xl font-semibold">{f.titulo}</h3>
                  <p className="mt-3 text-muted-foreground">{f.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {fotos.length > 0 && (
          <section className="secao-adiada border-t py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <h2 className="text-3xl font-semibold md:text-5xl">Momentos</h2>
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {fotos.map((e) => (
                  <figure key={e.foto.src} className="overflow-hidden rounded-3xl border bg-card">
                    <div className="relative aspect-[16/10]">
                      <Foto
                        src={e.foto.src}
                        alt={e.foto.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-5">
                      <p className="font-medium">{e.titulo}</p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">
                        {e.quando}, {e.onde}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="secao-adiada border-t py-20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 md:px-10">
            <h2 className="text-3xl font-semibold">Quer ajudar ou propor algo parecido?</h2>
            <Link
              href={`${site.enviarIdeia}?tipo=projeto`}
              className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground"
            >
              Falar com o laboratório
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
