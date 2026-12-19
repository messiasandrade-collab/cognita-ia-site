import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

/** Topo de cada página do painel: botão do menu, título e uma linha dizendo para que serve. */
export function CabecalhoSecao({ titulo, descricao }: { titulo: string; descricao?: string }) {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-5" />
        <h1 className="text-2xl font-semibold md:text-3xl">{titulo}</h1>
      </div>
      {descricao && <p className="max-w-2xl text-muted-foreground">{descricao}</p>}
    </header>
  )
}
