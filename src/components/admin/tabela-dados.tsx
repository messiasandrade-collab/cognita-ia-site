"use client"

import { useMemo, useState } from "react"
import {
  createPaginatedRowModel,
  createSortedRowModel,
  flexRender,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
  type ColumnDef,
  type RowData,
  type SortingState,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

export type Coluna<T extends RowData> = {
  titulo: string
  celula: (linha: T) => React.ReactNode
  /** Valor para ordenar pela coluna (clique no cabeçalho). Sem ele, a coluna não ordena. */
  ordenar?: (linha: T) => string | number
  className?: string
}

type Props<T extends RowData> = {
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
  porPagina?: number
}

// Recursos do TanStack Table v9 são opcionais: só ordenação e paginação (a busca é nossa, sem acento).
const recursos = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
})

const normalizar = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

/**
 * Tabela do painel (TanStack Table + shadcn, no padrão do next-shadcn-dashboard-starter):
 * colunas declarativas, busca sem acento, ordenação por coluna, paginação e linha clicável.
 * Toda lista que pode crescer (usuários, envios, eventos...) usa esta mesma peça.
 */
export function TabelaDados<T extends RowData>({
  linhas,
  colunas,
  chave,
  textoBusca,
  rotuloBusca = "Buscar",
  aoAbrir,
  vazio = "Nada aqui por enquanto.",
  acoes,
  porPagina = 10,
}: Props<T>) {
  const [busca, setBusca] = useState("")
  const [ordem, setOrdem] = useState<SortingState>([])
  const [pagina, setPagina] = useState({ pageIndex: 0, pageSize: porPagina })

  const filtradas = useMemo(() => {
    const termo = normalizar(busca.trim())
    if (!termo || !textoBusca) return linhas
    return linhas.filter((l) => normalizar(textoBusca(l)).includes(termo))
  }, [linhas, busca, textoBusca])

  const definicoes = useMemo<ColumnDef<typeof recursos, T>[]>(
    () =>
      colunas.map((c) => ({
        id: c.titulo,
        header: c.titulo,
        accessorFn: (l: T) => (c.ordenar ? c.ordenar(l) : 0),
        enableSorting: Boolean(c.ordenar),
        sortFn: "alphanumeric",
        cell: ({ row }) => c.celula(row.original),
        meta: { className: c.className },
      })),
    [colunas],
  )

  const tabela = useTable({
    features: recursos,
    columns: definicoes,
    data: filtradas,
    getRowId: (l) => String(chave(l)),
    state: { sorting: ordem, pagination: pagina },
    onSortingChange: setOrdem,
    onPaginationChange: setPagina,
    autoResetPageIndex: true,
  })

  const visiveis = tabela.getRowModel().rows
  const paginas = tabela.getPageCount()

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
            {tabela.getHeaderGroups().map((grupo) => (
              <TableRow key={grupo.id} className="hover:bg-transparent">
                {grupo.headers.map((h) => {
                  const classe = (h.column.columnDef.meta as { className?: string } | undefined)?.className
                  const sentido = h.column.getIsSorted()
                  return (
                    <TableHead
                      key={h.id}
                      className={classe}
                      aria-sort={sentido === "asc" ? "ascending" : sentido === "desc" ? "descending" : undefined}
                    >
                      {h.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={h.column.getToggleSortingHandler()}
                          className="-ml-2 inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-muted"
                        >
                          {flexRender(h.column.columnDef.header, h.getContext())}
                          {sentido === "asc" ? (
                            <ArrowUp className="size-3.5" aria-hidden="true" />
                          ) : sentido === "desc" ? (
                            <ArrowDown className="size-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowUpDown className="size-3.5 opacity-50" aria-hidden="true" />
                          )}
                        </button>
                      ) : (
                        flexRender(h.column.columnDef.header, h.getContext())
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {visiveis.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={colunas.length} className="py-10 text-center text-muted-foreground">
                  {busca ? `Nenhum resultado para "${busca}".` : vazio}
                </TableCell>
              </TableRow>
            ) : (
              visiveis.map((linha) => (
                <TableRow
                  key={linha.id}
                  onClick={aoAbrir ? () => aoAbrir(linha.original) : undefined}
                  className={cn(aoAbrir && "cursor-pointer")}
                >
                  {linha.getAllCells().map((celula) => (
                    <TableCell
                      key={celula.id}
                      className={(celula.column.columnDef.meta as { className?: string } | undefined)?.className}
                    >
                      {flexRender(celula.column.columnDef.cell, celula.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {(busca || paginas > 1) && filtradas.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <p aria-live="polite">{busca ? `${filtradas.length} de ${linhas.length}` : `${linhas.length} no total`}</p>
          {paginas > 1 && (
            <div className="flex items-center gap-2">
              <span className="tabular-nums">
                Página {pagina.pageIndex + 1} de {paginas}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="size-8 bg-transparent"
                onClick={() => tabela.previousPage()}
                disabled={!tabela.getCanPreviousPage()}
                aria-label="Página anterior"
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-8 bg-transparent"
                onClick={() => tabela.nextPage()}
                disabled={!tabela.getCanNextPage()}
                aria-label="Próxima página"
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
