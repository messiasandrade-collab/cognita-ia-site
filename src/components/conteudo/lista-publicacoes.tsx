"use client"

import { ArrowUpRightIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { Estado } from "@/components/conteudo/estado"
import { apiConfigurada, publico, type Publicacao } from "@/lib/api"

export function ListaPublicacoes() {
  const [lista, setLista] = useState<Publicacao[] | null>(null)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    if (!apiConfigurada) return
    publico.publicacoes().then(setLista).catch(() => setErro(true))
  }, [])

  if (!apiConfigurada) return <Estado tipo="vazio">Os artigos do laboratório aparecem aqui em breve.</Estado>
  if (erro) return <Estado tipo="erro">Não foi possível carregar as publicações. Recarregue a página em alguns instantes.</Estado>
  if (!lista) return <Estado tipo="carregando" />
  if (lista.length === 0) return <Estado tipo="vazio">Ainda não há publicações registradas.</Estado>

  return (
    <ol className="divide-y border-y">
      {lista.map((p) => (
        <li key={p.id} className="grid gap-2 py-8 md:grid-cols-[6rem_1fr] md:gap-8">
          <span className="font-mono text-sm text-muted-foreground">{p.ano ?? ""}</span>
          <div>
            <h2 className="text-xl font-semibold md:text-2xl">{p.titulo}</h2>
            {p.autores.length > 0 && <p className="mt-2 text-muted-foreground">{p.autores.join(", ")}</p>}
            {p.veiculo && <p className="mt-1 font-acento text-lg text-papel/80 italic">{p.veiculo}</p>}
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-igarape hover:underline"
            >
              doi:{p.doi}
              <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </li>
      ))}
    </ol>
  )
}
