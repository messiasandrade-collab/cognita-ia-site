"use client"

import { useCallback, useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { Evento } from "@/content/site"
import { CartaoEvento } from "@/components/sections/cartao-evento"

// Quanto a foto encolhe ao se afastar do centro.
const FORCA = 0.42

export function Galeria({ eventos }: { eventos: Evento[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [atual, setAtual] = useState(0)
  const reduce = useReducedMotion()

  const tween = useCallback(() => {
    if (!api || reduce) return
    const progresso = api.scrollProgress()
    api.scrollSnapList().forEach((snap, i) => {
      const t = Math.max(0, 1 - Math.abs((snap - progresso) * FORCA * eventos.length))
      const alvo = api.slideNodes()[i]?.querySelector<HTMLElement>("[data-tween]")
      if (!alvo) return
      alvo.style.transform = `scale(${0.86 + 0.14 * t})`
      alvo.style.opacity = String(0.45 + 0.55 * t)
    })
  }, [api, reduce, eventos.length])

  useEffect(() => {
    if (!api) return
    const selecionar = () => setAtual(api.selectedScrollSnap())
    tween()
    api.on("scroll", tween).on("reInit", tween).on("select", selecionar)
    return () => {
      api.off("scroll", tween).off("reInit", tween).off("select", selecionar)
    }
  }, [api, tween])

  return (
    <section id="eventos" className="scroll-mt-20 overflow-hidden py-24 md:py-32">
      <Carousel setApi={setApi} opts={{ align: "center", containScroll: false }} aria-label="Eventos">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-6 md:px-10">
          <h2 className="text-4xl font-semibold md:text-6xl">Eventos</h2>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-muted-foreground" aria-live="polite">
              {atual + 1} / {eventos.length}
            </span>
            <CarouselPrevious className="static size-11 translate-y-0 bg-transparent" />
            <CarouselNext className="static size-11 translate-y-0 bg-transparent" />
          </div>
        </div>

        <CarouselContent className="mt-12 -ml-4">
          {eventos.map((e, i) => (
            <CarouselItem key={`${e.foto.src}-${i}`} className="basis-[84%] pl-4 md:basis-[58%]">
              <CartaoEvento evento={e} prioridade={i === 0} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
