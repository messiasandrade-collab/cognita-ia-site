import type { Metadata } from "next"
import type { CSSProperties } from "react"
import { cookies } from "next/headers"
import { z } from "zod"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { CabecalhoPainel } from "@/components/admin/cabecalho-painel"
import { MenuLateral } from "@/components/admin/menu-lateral"
import { ConteudoPainel, NavegacaoPainel } from "@/components/admin/navegando"
import { chamarApi } from "@/server/api"
import { envio } from "@/server/esquemas"
import { avatarDe } from "@/server/avatar"
import { carregarComSessao } from "@/server/sessao"

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s | Painel" },
  robots: { index: false, follow: false },
}

// Toda página do painel passa por aqui: sem sessão, carregarComSessao() manda para /admin/entrar/.
// Cada página confere a sessão de novo (o layout não protege sozinho: doc de autenticação do Next).
export default async function LayoutPainel({ children }: LayoutProps<"/admin">) {
  const {
    usuario: eu,
    dados: [novos, guardado],
  } = await carregarComSessao((token) =>
    Promise.all([
      chamarApi("/api/admin/envios?status=NOVO", { token, esquema: z.array(envio) }).catch(() => []),
      cookies(),
    ]),
  )
  // Estado da sidebar (aberta ou só ícones) fica no cookie que o próprio componente grava.
  const aberta = guardado.get("sidebar_state")?.value !== "false"

  return (
    <TooltipProvider>
      {/* Altura fixa: a sidebar fica parada e só o conteúdo rola (padrão do next-shadcn-dashboard-starter). */}
      <SidebarProvider defaultOpen={aberta} className="h-dvh" style={{ "--sidebar-width": "15rem" } as CSSProperties}>
        <a
          href="#conteudo"
          className="sr-only rounded-md bg-background px-3 py-2 text-sm font-medium focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50"
        >
          Pular para o conteúdo
        </a>
        <NavegacaoPainel>
          <MenuLateral eu={eu} avatar={avatarDe(eu)} contadores={{ "/admin/envios": novos.length }} />
          <SidebarInset id="conteudo" tabIndex={-1} className="min-h-0 min-w-0 overflow-hidden outline-none">
            <CabecalhoPainel />
            <ConteudoPainel>{children}</ConteudoPainel>
          </SidebarInset>
        </NavegacaoPainel>
      </SidebarProvider>
    </TooltipProvider>
  )
}
