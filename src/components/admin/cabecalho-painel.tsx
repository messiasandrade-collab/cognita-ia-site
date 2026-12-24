"use client"

import Link from "next/link"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/components/ui/sidebar"
import { itemAtivo } from "@/config/navegacao"
import { useTelaAtual } from "@/components/admin/navegando"

/** Topo fixo do painel: botão da sidebar (o ícone mostra o que o clique faz) e onde a pessoa está. */
export function CabecalhoPainel() {
  const { open, openMobile, isMobile, toggleSidebar } = useSidebar()
  const aberta = isMobile ? openMobile : open
  const atual = itemAtivo(useTelaAtual())
  const naRaiz = !atual || atual.href === "/admin"

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-3 md:px-4">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        aria-label={aberta ? "Recolher menu" : "Abrir menu"}
        aria-expanded={aberta}
        title="Recolher ou abrir o menu (Ctrl+B)"
        className="-ml-1 text-muted-foreground hover:text-foreground"
      >
        {aberta ? <PanelLeftClose /> : <PanelLeftOpen />}
      </Button>
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className={naRaiz ? undefined : "hidden sm:inline-flex"}>
            {naRaiz ? (
              <BreadcrumbPage>Painel</BreadcrumbPage>
            ) : (
              <BreadcrumbLink asChild>
                <Link href="/admin/">Painel</Link>
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>
          {!naRaiz && (
            <>
              <BreadcrumbSeparator className="hidden sm:inline-flex" />
              <BreadcrumbItem>
                <BreadcrumbPage>{atual.titulo}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  )
}
