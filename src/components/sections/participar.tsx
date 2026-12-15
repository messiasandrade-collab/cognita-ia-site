import Link from "next/link"
import { Button } from "@/components/ui/button"
import { parceiros, publicos, site } from "@/content/site"

export function Participar() {
  return (
    <section id="participar" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className="max-w-3xl text-4xl font-semibold md:text-6xl">Quem faz o hub acontecer</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-3">
          {publicos.map((p) => (
            <div key={p.titulo} className="bg-noite p-8 md:p-10">
              <h3 className="text-2xl font-semibold">{p.titulo}</h3>
              <p className="mt-4 text-muted-foreground">{p.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Parceiros() {
  return (
    <section id="parceiros" className="scroll-mt-20 border-t py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-baseline md:justify-between md:px-10">
        <h2 className="text-2xl font-semibold">Parceiros</h2>
        <ul className="flex flex-col gap-4 md:flex-row md:gap-10">
          {parceiros.map((p) => (
            <li key={p.nome} className="font-heading text-xl text-papel/80">
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 transition-colors hover:text-papel hover:underline"
                >
                  {p.nome}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              ) : (
                p.nome
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Chamada() {
  return (
    <section className="grain relative isolate overflow-hidden border-t py-28 md:py-40">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklch,var(--urucum)_22%,transparent),transparent_60%)]"
      />
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <h2 className="text-5xl leading-[0.95] font-semibold md:text-7xl">
          Tem uma ideia fora da curva?
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
          Conte para a gente. A equipe do laboratório lê cada envio e responde por e-mail.
        </p>
        <Button asChild size="lg" className="mt-10 h-12 rounded-full px-7 text-base">
          <Link href={site.enviarIdeia}>
            Enviar minha ideia
          </Link>
        </Button>
      </div>
    </section>
  )
}
