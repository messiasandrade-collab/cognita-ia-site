"use client"

import Link from "next/link"
import { ChevronsUpDown, ExternalLink, LogOut, UserRound } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { LogoMark } from "@/components/brand/logo"
import { useIrPara, useTelaAtual } from "@/components/admin/navegando"
import { itemAtivo, navegacaoPara } from "@/config/navegacao"
import { sair } from "@/app/admin/actions"
import type { Usuario } from "@/server/esquemas"

// Estilo dos itens fica aqui para ui/sidebar.tsx continuar igual ao do shadcn (padrão do next-shadcn-dashboard-starter):
// ativo = pílula suave + ícone em musgo; hover é a mesma pílula mais fraca, para não parecer um segundo ativo.
const item =
  "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-foreground [&>svg]:text-sidebar-foreground/60 data-[active=true]:[&>svg]:text-sidebar-primary"

type Props = { eu: Usuario; avatar: string; contadores?: Record<string, number> }

export function MenuLateral({ eu, avatar, contadores = {} }: Props) {
  const caminho = useTelaAtual()
  const grupos = navegacaoPara(eu.papel)
  const ativo = itemAtivo(caminho, grupos)
  const { isMobile, setOpenMobile } = useSidebar()
  const fecharNoCelular = () => isMobile && setOpenMobile(false)
  const irPara = useIrPara()

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip="Cognita Labs">
              <Link href="/admin/" onClick={fecharNoCelular} onNavigate={() => irPara("/admin")}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-noite">
                  <LogoMark className="size-6! text-papel" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-heading font-semibold">Cognita Labs</span>
                  <span className="text-xs text-muted-foreground">Painel</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {grupos.map((g) => (
          <SidebarGroup key={g.titulo}>
            <SidebarGroupLabel className="group-data-[collapsible=icon]:pointer-events-none">
              {g.titulo}
            </SidebarGroupLabel>
            <SidebarMenu className="gap-0.5">
              {g.itens.map((i) => {
                const atual = ativo?.href === i.href
                const total = contadores[i.href]
                return (
                  <SidebarMenuItem key={i.href}>
                    <SidebarMenuButton asChild isActive={atual} tooltip={i.titulo} className={item}>
                      <Link
                        href={`${i.href}/`}
                        prefetch
                        aria-current={atual ? "page" : undefined}
                        onClick={fecharNoCelular}
                        onNavigate={() => irPara(i.href)}
                      >
                        <i.icone />
                        <span>{i.titulo}</span>
                      </Link>
                    </SidebarMenuButton>
                    {total ? <SidebarMenuBadge aria-label={`${total} novos`}>{total}</SidebarMenuBadge> : null}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <MenuUsuario eu={eu} avatar={avatar} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

export function iniciais(nome: string) {
  const partes = nome.trim().split(/\s+/)
  return ((partes[0]?.[0] ?? "") + (partes.length > 1 ? partes[partes.length - 1][0] : "")).toUpperCase()
}

function MenuUsuario({ eu, avatar: foto }: { eu: Usuario; avatar: string }) {
  const { isMobile } = useSidebar()
  const avatar = (
    <Avatar className="size-8 rounded-lg">
      <AvatarImage src={foto} alt="" className="object-cover" />
      <AvatarFallback className="rounded-lg bg-musgo/20 text-xs font-medium">{iniciais(eu.nome)}</AvatarFallback>
    </Avatar>
  )
  const identificacao = (
    <span className="grid flex-1 text-left text-sm leading-tight">
      <span className="truncate font-medium">{eu.nome}</span>
      <span className="truncate text-xs text-muted-foreground">{eu.email}</span>
    </span>
  )

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
              {avatar}
              {identificacao}
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="flex items-center gap-2 font-normal">
              {avatar}
              {identificacao}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/admin/conta/">
                  <UserRound />
                  Minha conta
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/" target="_blank">
                  <ExternalLink />
                  Ver o site
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => sair()}>
              <LogOut />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
