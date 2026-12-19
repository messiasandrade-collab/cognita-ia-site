"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  CalendarDays,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Newspaper,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/brand/logo"
import { sair } from "@/app/admin/actions"
import type { Usuario } from "@/server/esquemas"

type Item = { titulo: string; href: string; icone: LucideIcon; soAdmin?: boolean; contador?: number }

/** Navegação do painel. Para uma seção nova, basta um item aqui e uma pasta em app/admin/(painel). */
export function MenuLateral({ eu, enviosNovos }: { eu: Usuario; enviosNovos: number }) {
  const caminho = usePathname().replace(/\/$/, "")
  const admin = eu.papel === "ADMIN"

  const grupos: { titulo: string; itens: Item[] }[] = [
    {
      titulo: "Laboratório",
      itens: [
        { titulo: "Visão geral", href: "/admin", icone: LayoutDashboard },
        { titulo: "Envios", href: "/admin/envios", icone: Inbox, contador: enviosNovos },
      ],
    },
    {
      titulo: "Site",
      itens: [
        { titulo: "Novidades", href: "/admin/novidades", icone: Newspaper },
        { titulo: "Publicações", href: "/admin/publicacoes", icone: BookOpen },
        { titulo: "Eventos", href: "/admin/eventos", icone: CalendarDays },
        { titulo: "Página inicial", href: "/admin/pagina-inicial", icone: LayoutTemplate, soAdmin: true },
      ],
    },
    {
      titulo: "Equipe",
      itens: [
        { titulo: "Usuários", href: "/admin/usuarios", icone: Users, soAdmin: true },
        { titulo: "Minha conta", href: "/admin/conta", icone: UserRound },
      ],
    },
  ]

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link href="/admin/" className="flex h-10 items-center px-2 group-data-[collapsible=icon]:px-0">
          <Logo className="[&>span:last-child]:group-data-[collapsible=icon]:hidden" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {grupos.map((g) => {
          const itens = g.itens.filter((i) => admin || !i.soAdmin)
          if (itens.length === 0) return null
          return (
            <SidebarGroup key={g.titulo}>
              <SidebarGroupLabel>{g.titulo}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {itens.map((i) => {
                    const ativo = i.href === "/admin" ? caminho === "/admin" : caminho.startsWith(i.href)
                    return (
                      <SidebarMenuItem key={i.href}>
                        <SidebarMenuButton asChild isActive={ativo} tooltip={i.titulo}>
                          <Link href={`${i.href}/`} aria-current={ativo ? "page" : undefined}>
                            <i.icone />
                            <span>{i.titulo}</span>
                          </Link>
                        </SidebarMenuButton>
                        {i.contador ? <SidebarMenuBadge>{i.contador}</SidebarMenuBadge> : null}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )
        })}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Ver o site">
              <Link href="/" target="_blank">
                <ExternalLink />
                <span>Ver o site</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <form action={sair}>
              <SidebarMenuButton type="submit" tooltip="Sair">
                <LogOut />
                <span>Sair</span>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <p className="truncate px-2 pt-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
              {eu.nome} · {admin ? "admin" : "editor"}
            </p>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
