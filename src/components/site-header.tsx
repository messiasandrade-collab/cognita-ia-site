"use client"

import { useState } from "react"
import Link from "next/link"
import { MenuIcon, UserRoundIcon } from "lucide-react"
import { useMotionValueEvent, useScroll } from "motion/react"
import { LogoAnimado } from "@/components/brand/logo-animado"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site } from "@/content/site"
import { TemaToggle } from "@/components/tema-toggle"
import { cn } from "@/lib/utils"
import { apiConfigurada } from "@/lib/api"

// Novidades e Publicações dependem da API do back-office; sem ela, ficam fora do menu.
const links = [
  { href: "/#projetos", label: "Projetos" },
  ...(apiConfigurada
    ? [
        { href: "/novidades", label: "Novidades" },
        { href: "/publicacoes", label: "Publicações" },
      ]
    : []),
  { href: "/#eventos", label: "Eventos" },
  { href: "/#participar", label: "Participar" },
]

/** Entrada da equipe no painel. O painel cuida do login. */
function BotaoEquipe() {
  return (
    <Link
      href="/admin/"
      aria-label="Área da equipe"
      title="Área da equipe"
      className="grid size-9 place-items-center rounded-full border text-papel transition-colors hover:bg-secondary"
    >
      <UserRoundIcon className="size-4" aria-hidden="true" />
    </Link>
  )
}

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40))

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        "bg-noite/75 backdrop-blur-md",
        solid ? "border-border" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label="Cognita Labs, página inicial">
          <LogoAnimado />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-papel"
            >
              {l.label}
            </Link>
          ))}
          <TemaToggle />
          {apiConfigurada && <BotaoEquipe />}
          <Button asChild size="sm" className="rounded-full px-4">
            <Link href={site.enviarIdeia}>
              Enviar ideia
            </Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <TemaToggle />
          {apiConfigurada && <BotaoEquipe />}

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menu">
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-noite">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Menu móvel" className="mt-16 flex flex-col gap-6 px-6">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="font-heading text-2xl">
                  {l.label}
                </Link>
              ))}
              <Button asChild className="mt-4 h-11 rounded-full">
                <Link href={site.enviarIdeia}>
                  Enviar ideia
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
        </div>
      </div>
    </header>
  )
}
