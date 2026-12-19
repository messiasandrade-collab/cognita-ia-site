"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

export type Coluna<T> = {
  titulo: string
  celula: (linha: T) => React.ReactNode
  className?: string
}

type Props<T> = {
  linhas: T[]
  colunas: Coluna<T>[]
  chave: (linha: T) => string | number
  /** Texto pesquisável de cada linha (nome, e-mail, título...). Sem ele, a busca não aparece. */
  textoBusca?: (linha: T) => string
  rotuloBusca?: string
  /** Clique na linha (ex.: abrir o detalhe num painel lateral). */
  aoAbrir?: (linha: T) => void
  vazio?: string
  /** Botões e filtros à direita da busca. */
  acoes?: React.ReactNode
}

const normalizar = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

/**
 * Tabela do painel: colunas declarativas, busca sem acento e linha clicável.
 * Toda lista que pode crescer (usuários, envios, eventos...) usa esta mesma peça.
 */
export function TabelaDados<T>({
  linhas,
  colunas,
  chave,
  textoBusca,
  rotuloBusca = "Buscar",
  aoAbrir,
  vazio = "Nada aqui por enquanto.",
  acoes,
}: Props<T>) {
  const [busca, setBusca] = useState("")
  const visiveis = useMemo(() => {
    const termo = normalizar(busca.trim())
    if (!termo || !textoBusca) return linhas
    return linhas.filter((l) => normalizar(textoBusca(l)).includes(termo))
  }, [linhas, busca, textoBusca])

  return (
    <div className="flex flex-col gap-4">
      {(textoBusca || acoes) && (
        <div className="flex flex-wrap items-center gap-3">
          {textoBusca && (
            <div className="relative min-w-60 flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder={rotuloBusca}
                aria-label={rotuloBusca}
                className="h-10 bg-noite/60 pl-9"
              />
            </div>
          )}
          {acoes}
        </div>
      )}
      <div className="overflow-hidden rounded-2xl border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {colunas.map((c) => (
                <TableHead key={c.titulo} className={c.className}>
                  {c.titulo}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visiveis.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={colunas.length} className="py-10 text-center text-muted-foreground">
                  {busca ? `Nenhum resultado para "${busca}".` : vazio}
                </TableCell>
              </TableRow>
            ) : (
              visiveis.map((l) => (
                <TableRow
                  key={chave(l)}
                  onClick={aoAbrir ? () => aoAbrir(l) : undefined}
                  className={cn(aoAbrir && "cursor-pointer")}
                >
                  {colunas.map((c) => (
                    <TableCell key={c.titulo} className={c.className}>
                      {c.celula(l)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {busca && visiveis.length > 0 && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {visiveis.length} de {linhas.length}
        </p>
      )}
    </div>
  )
}
