import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Skeleton } from "@/components/ui/skeleton"
import { itemAtivo } from "@/config/navegacao"

// Formato de cada tela enquanto os dados chegam: no loading.tsx (servidor) e no clique do menu (navegando.tsx).
// O título já é o de verdade e os blocos têm o tamanho do conteúdo, para nada pular quando a página aparece.

/** Esqueleto da tela do menu com este href. Seção nova é tabela por padrão. */
export function Esqueleto({ href }: { href: string }) {
  if (href === "/admin") return <EsqueletoVisaoGeral />
  const titulo = itemAtivo(href)?.titulo ?? "Painel"
  if (href === "/admin/pagina-inicial" || href === "/admin/conta") return <EsqueletoFormulario titulo={titulo} />
  return <EsqueletoTabela titulo={titulo} />
}

function Moldura({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div role="status" aria-label={`Carregando ${titulo}`} className="flex min-w-0 flex-1 flex-col">
      <PaginaPainel titulo={titulo} descricao={<Skeleton className="mt-1 h-4 w-72 max-w-full" />}>
        {children}
      </PaginaPainel>
    </div>
  )
}

const varios = (n: number) => Array.from({ length: n }, (_, i) => i)

function EsqueletoTabela({ titulo, linhas = 6 }: { titulo: string; linhas?: number }) {
  return (
    <Moldura titulo={titulo}>
      <div className="flex flex-col gap-4">
        <div className="flex gap-3">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-36 rounded-full" />
        </div>
        <div className="overflow-hidden rounded-2xl border">
          <div className="border-b px-4 py-3">
            <Skeleton className="h-4 w-1/3" />
          </div>
          {varios(linhas).map((i) => (
            <div key={i} className="flex items-center gap-4 border-b px-4 py-4 last:border-b-0">
              <Skeleton className="h-11 w-16 shrink-0" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/4" />
              </div>
              <Skeleton className="hidden h-4 w-24 sm:block" />
            </div>
          ))}
        </div>
      </div>
    </Moldura>
  )
}

function EsqueletoFormulario({ titulo }: { titulo: string }) {
  return (
    <Moldura titulo={titulo}>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          {varios(4).map((i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-11 w-full" />
            </div>
          ))}
          <Skeleton className="h-11 w-40 rounded-full" />
        </div>
        <Skeleton className="hidden min-h-80 rounded-2xl lg:block" />
      </div>
    </Moldura>
  )
}

function EsqueletoVisaoGeral() {
  const cartoes = varios(4).map((i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
  return (
    <Moldura titulo="Visão geral">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cartoes}</div>
      <div className="flex flex-col gap-4">
        <Skeleton className="h-6 w-44" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cartoes}</div>
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    </Moldura>
  )
}
