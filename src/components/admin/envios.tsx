"use client"

import { useState, useTransition } from "react"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Aviso } from "@/components/admin/campos"
import { TabelaDados, type Coluna } from "@/components/admin/tabela-dados"
import { avaliarEnvio } from "@/app/admin/actions"
import { dataCurta } from "@/lib/formato"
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
  const [filtro, setFiltro] = useState<StatusEnvio | "TODOS">("NOVO")
  const [abertoId, setAbertoId] = useState<string | null>(null)
  const visiveis = filtro === "TODOS" ? lista : lista.filter((e) => e.status === filtro)
  // Pega da lista atual: depois de salvar, o painel recarrega e o detalhe já mostra o novo status.
  const aberto = lista.find((e) => e.id === abertoId) ?? null

  const colunas: Coluna<Envio>[] = [
    {
      titulo: "Envio",
      ordenar: (e) => e.titulo,
      celula: (e) => (
        <button type="button" onClick={() => setAbertoId(e.id)} className="text-left">
          <span className="block font-medium">{e.titulo}</span>
          <span className="block text-sm text-muted-foreground">
            {e.nome}
            {e.vinculo && ` · ${e.vinculo}`}
          </span>
        </button>
      ),
    },
    { titulo: "Tipo", className: "w-28", ordenar: (e) => tipos[e.tipo], celula: (e) => tipos[e.tipo] },
    {
      titulo: "Status",
      ordenar: (e) => e.status,
      className: "w-32",
      celula: (e) => <Badge variant={e.status === "NOVO" ? "default" : "secondary"}>{rotuloStatus[e.status]}</Badge>,
    },
    {
      titulo: "Recebido",
      ordenar: (e) => e.recebidoEm,
      className: "w-32 text-muted-foreground",
      celula: (e) => <span className="font-mono text-xs">{dataCurta(e.recebidoEm)}</span>,
    },
  ]

  return (
    <>
      <TabelaDados
        linhas={visiveis}
        colunas={colunas}
        chave={(e) => e.id}
        textoBusca={(e) => `${e.titulo} ${e.nome} ${e.email} ${e.vinculo ?? ""} ${e.descricao}`}
        rotuloBusca="Buscar por título, pessoa ou e-mail"
        aoAbrir={(e) => setAbertoId(e.id)}
        vazio="Nenhum envio com este status."
        acoes={
          <ToggleGroup
            type="single"
            variant="outline"
            value={filtro}
            onValueChange={(v) => v && setFiltro(v as StatusEnvio | "TODOS")}
            aria-label="Filtrar por status"
            className="flex-wrap"
          >
            {[...status, { valor: "TODOS" as const, rotulo: "Todos" }].map((s) => {
              const total = s.valor === "TODOS" ? lista.length : lista.filter((e) => e.status === s.valor).length
              return (
                <ToggleGroupItem key={s.valor} value={s.valor} className="h-10 px-3">
                  {s.rotulo} <span className="tabular-nums opacity-70">{total}</span>
                </ToggleGroupItem>
              )
            })}
          </ToggleGroup>
        }
      />
      <Sheet open={aberto !== null} onOpenChange={(v) => !v && setAbertoId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>{aberto?.titulo}</SheetTitle>
            <SheetDescription>
              {aberto && `${tipos[aberto.tipo]} recebida em ${dataCurta(aberto.recebidoEm)}`}
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">{aberto && <CartaoEnvio key={aberto.id} envio={aberto} />}</div>
        </SheetContent>
      </Sheet>
    </>
  )
}

const rotuloStatus: Record<StatusEnvio, string> = {
  NOVO: "Novo",
  EM_ANALISE: "Em análise",
  APROVADO: "Aprovado",
  ARQUIVADO: "Arquivado",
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
    <article className="flex flex-col gap-4">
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
