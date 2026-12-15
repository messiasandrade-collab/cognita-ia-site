"use client"

import { useState } from "react"
import Link from "next/link"
import { MenuIcon } from "lucide-react"
import { useMotionValueEvent, useScroll } from "motion/react"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site } from "@/content/site"
import { cn } from "@/lib/utils"

const links = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#participar", label: "Participar" },
  { href: "/#parceiros", label: "Parceiros" },
]

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40))

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        solid ? "border-border bg-noite/80 backdrop-blur-md" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label="Cognita Labs, página inicial">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-papel"
            >
              {l.label}
            </Link>
          ))}
          <Button asChild size="sm" className="rounded-full px-4">
            <a href={site.enviarIdeia} target="_blank" rel="noreferrer">
              Enviar ideia
            </a>
          </Button>
        </nav>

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
                <a href={site.enviarIdeia} target="_blank" rel="noreferrer">
                  Enviar ideia
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
