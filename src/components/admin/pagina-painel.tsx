/**
 * Moldura de cada página do painel (inspirada no PageContainer do next-shadcn-dashboard-starter):
 * título, uma linha dizendo para que serve e, à direita, a ação principal.
 */
export function PaginaPainel({
  titulo,
  descricao,
  acao,
  children,
}: {
  titulo: string
  descricao?: React.ReactNode
  acao?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-8 p-4 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold md:text-3xl">{titulo}</h1>
          {descricao && <div className="max-w-2xl text-muted-foreground">{descricao}</div>}
        </div>
        {acao && <div className="flex flex-wrap gap-2">{acao}</div>}
      </div>
      {children}
    </div>
  )
}
