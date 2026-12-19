"use client"

import { useState } from "react"
import { diaCurto } from "@/lib/formato"
import type { ResumoMetricas } from "@/server/esquemas"

type Dia = { dia: string; visitas: number; visitantes: number }

/** Completa os dias sem visita com zero, para o eixo do tempo não pular datas. */
function diasDoPeriodo(porDia: Dia[], dias: number): Dia[] {
  const mapa = new Map(porDia.map((d) => [d.dia, d]))
  const hoje = new Date()
  return Array.from({ length: dias }, (_, i) => {
    const d = new Date(Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - (dias - 1 - i)))
    const chave = d.toISOString().slice(0, 10)
    return mapa.get(chave) ?? { dia: chave, visitas: 0, visitantes: 0 }
  })
}

/**
 * Visitas por dia: uma série, então sem legenda (o título nomeia). Barras finas em musgo com 2px entre elas,
 * ponta arredondada de 4px, grade discreta, tooltip no hover/foco e tabela para leitor de tela.
 */
export function GraficoVisitas({ resumo }: { resumo: ResumoMetricas }) {
  const dias = diasDoPeriodo(resumo.porDia, resumo.dias)
  const maximo = Math.max(1, ...dias.map((d) => d.visitas))
  const [foco, setFoco] = useState<number | null>(null)
  const atual = foco === null ? null : dias[foco]

  return (
    <figure className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">Visitas por dia</span>
        <span className="text-sm text-muted-foreground" aria-live="polite">
          {atual
            ? `${diaCurto(atual.dia)}: ${atual.visitas} visitas, ${atual.visitantes} visitantes`
            : `Últimos ${resumo.dias} dias`}
        </span>
      </figcaption>
      <div className="relative h-40" onMouseLeave={() => setFoco(null)}>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
        <span
          aria-hidden="true"
          className="absolute -top-2.5 right-0 bg-card pl-1 font-mono text-xs text-muted-foreground"
        >
          {maximo}
        </span>
        <div className="absolute inset-0 flex items-end gap-0.5 border-b border-border" aria-hidden="true">
          {dias.map((d, i) => (
            <button
              key={d.dia}
              type="button"
              tabIndex={-1}
              onMouseEnter={() => setFoco(i)}
              onFocus={() => setFoco(i)}
              className="group flex h-full flex-1 items-end"
            >
              <span
                className="block w-full rounded-t-[4px] bg-musgo transition-opacity group-hover:opacity-80"
                style={{ height: d.visitas ? `${Math.max(3, (d.visitas / maximo) * 100)}%` : "0" }}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-between font-mono text-xs text-muted-foreground" aria-hidden="true">
        <span>{diaCurto(dias[0].dia)}</span>
        <span>{diaCurto(dias[dias.length - 1].dia)}</span>
      </div>
      {/* O <caption> é desenhado fora da caixa da tabela: o sr-only vai no contêiner, senão ele vaza na tela. */}
      <div className="sr-only">
        <table>
          <caption>Visitas por dia, últimos {resumo.dias} dias</caption>
          <thead>
            <tr>
              <th scope="col">Dia</th>
              <th scope="col">Visitas</th>
              <th scope="col">Visitantes</th>
            </tr>
          </thead>
          <tbody>
            {dias
              .filter((d) => d.visitas > 0)
              .map((d) => (
                <tr key={d.dia}>
                  <td>{diaCurto(d.dia)}</td>
                  <td>{d.visitas}</td>
                  <td>{d.visitantes}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

/** Lista "top N" com a barra de proporção atrás do texto (o número fica em tinta de texto, não na cor da série). */
export function ListaContagem({ titulo, itens }: { titulo: string; itens: { nome: string; total: number }[] }) {
  const maior = Math.max(1, ...itens.map((i) => i.total))
  return (
    <section className="flex flex-col gap-3 rounded-2xl border bg-card p-6" aria-label={titulo}>
      <h2 className="font-medium">{titulo}</h2>
      {itens.length === 0 ? (
        <p className="text-sm text-muted-foreground">Sem dados no período.</p>
      ) : (
        <ol className="flex flex-col gap-1.5">
          {itens.map((i) => (
            <li
              key={i.nome}
              className="relative flex justify-between gap-3 overflow-hidden rounded-md px-2 py-1 text-sm"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded-md bg-musgo/15"
                style={{ width: `${(i.total / maior) * 100}%` }}
              />
              <span className="relative truncate">{i.nome}</span>
              <span className="relative font-mono text-muted-foreground tabular-nums">{i.total}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
