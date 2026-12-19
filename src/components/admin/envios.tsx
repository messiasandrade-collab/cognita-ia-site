"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Aviso } from "@/components/admin/campos"
import { avaliarEnvio } from "@/app/admin/actions"
import { dataCurta } from "@/lib/formato"
import { cn } from "@/lib/utils"
import type { Envio, StatusEnvio } from "@/server/esquemas"

const status: { valor: StatusEnvio; rotulo: string }[] = [
  { valor: "NOVO", rotulo: "Novos" },
  { valor: "EM_ANALISE", rotulo: "Em análise" },
  { valor: "APROVADO", rotulo: "Aprovados" },
  { valor: "ARQUIVADO", rotulo: "Arquivados" },
]
const tipos = { IDEIA: "Ideia", PROJETO: "Projeto", PARCERIA: "Parceria" } as const

/** Curadoria do que chega pelo "Enviar ideia": ler, anotar e decidir se o laboratório dá continuidade. */
export function Envios({ lista }: { lista: Envio[] }) {
  const [filtro, setFiltro] = useState<StatusEnvio>("NOVO")
  const visiveis = lista.filter((e) => e.status === filtro)

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Filtrar por status" className="flex flex-wrap gap-2">
        {status.map((s) => {
          const total = lista.filter((e) => e.status === s.valor).length
          return (
            <Button
              key={s.valor}
              variant={filtro === s.valor ? "default" : "outline"}
              aria-pressed={filtro === s.valor}
              onClick={() => setFiltro(s.valor)}
              className={cn("rounded-full", filtro !== s.valor && "bg-transparent")}
            >
              {s.rotulo} <span className="tabular-nums opacity-70">{total}</span>
            </Button>
          )
        })}
      </div>
      {visiveis.length === 0 ? (
        <p className="text-muted-foreground">Nada aqui por enquanto.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {visiveis.map((e) => (
            <li key={e.id}>
              <CartaoEnvio envio={e} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function CartaoEnvio({ envio: e }: { envio: Envio }) {
  const [nota, setNota] = useState(e.nota ?? "")
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, iniciar] = useTransition()

  function mover(novo: StatusEnvio) {
    iniciar(async () => {
      const r = await avaliarEnvio({ id: e.id, status: novo, nota })
      setErro(r.ok ? null : r.erro)
    })
  }

  const assunto = encodeURIComponent(`Cognita Labs: ${e.titulo}`)
  return (
    <article className="flex flex-col gap-4 rounded-2xl border p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-heading text-xl font-semibold">{e.titulo}</h3>
        <p className="text-sm text-muted-foreground">
          {tipos[e.tipo]} · {dataCurta(e.recebidoEm)}
        </p>
      </header>
      <p className="text-sm">
        {e.nome}
        {e.vinculo && <span className="text-muted-foreground"> · {e.vinculo}</span>}
        {" · "}
        <a href={`mailto:${e.email}?subject=${assunto}`} className="underline underline-offset-4">
          {e.email}
        </a>
      </p>
      <p className="whitespace-pre-line text-muted-foreground">{e.descricao}</p>
      {(e.estagio || e.link) && (
        <p className="text-sm">
          {e.estagio}
          {e.estagio && e.link && " · "}
          {e.link && (
            <a href={e.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {e.link}
            </a>
          )}
        </p>
      )}
      <label className="flex flex-col gap-2 text-sm">
        <span className="font-medium">Nota da equipe</span>
        <Textarea
          value={nota}
          onChange={(ev) => setNota(ev.target.value)}
          rows={2}
          placeholder="Ex.: conversar na reunião de sexta"
          className="bg-noite/60"
        />
      </label>
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      <div className="flex flex-wrap gap-2">
        {status
          .filter((s) => s.valor !== e.status)
          .map((s) => (
            <Button
              key={s.valor}
              variant="outline"
              disabled={pendente}
              onClick={() => mover(s.valor)}
              className="rounded-full bg-transparent"
            >
              Mover para {s.rotulo.toLowerCase()}
            </Button>
          ))}
        {nota !== (e.nota ?? "") && (
          <Button disabled={pendente} onClick={() => mover(e.status)} className="rounded-full">
            Salvar nota
          </Button>
        )}
      </div>
    </article>
  )
}
