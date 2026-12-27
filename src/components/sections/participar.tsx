import { parceiros, publicos } from "@/content/site"

export function Participar() {
  return (
    <section id="participar" className="secao-adiada scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className="max-w-3xl text-4xl font-semibold md:text-6xl">Para quem é o hub</h2>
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
    <section id="parceiros" className="secao-adiada scroll-mt-20 border-t py-20">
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
