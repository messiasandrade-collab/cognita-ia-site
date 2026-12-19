import type { Metadata } from "next"
import { cookies } from "next/headers"
import { z } from "zod"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { MenuLateral } from "@/components/admin/menu-lateral"
import { chamarApi } from "@/server/api"
import { envio } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s | Painel" },
  robots: { index: false, follow: false },
}

// Toda página do painel passa por aqui: sem sessão, exigirUsuario() manda para /admin/entrar/.
// Cada página ainda chama exigirUsuario() de novo (o layout não protege sozinho: doc de autenticação do Next).
export default async function LayoutPainel({ children }: LayoutProps<"/admin">) {
  const { usuario: eu, token } = await exigirUsuario()
  const [envios, guardado] = await Promise.all([
    chamarApi("/api/admin/envios?status=NOVO", { token, esquema: z.array(envio) }).catch(() => []),
    cookies(),
  ])
  const aberto = guardado.get("sidebar_state")?.value !== "false"

  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={aberto}>
        <MenuLateral eu={eu} enviosNovos={envios.length} />
        <SidebarInset>
          <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 md:px-10">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
