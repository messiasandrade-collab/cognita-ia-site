"use client"

import { Foto } from "@/components/foto"
import Link from "next/link"
import { useEffect, useRef } from "react"
import useEmblaCarousel from "embla-carousel-react"
import AutoScroll from "embla-carousel-auto-scroll"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"
import { DescricaoHero, TituloHero } from "@/components/sections/textos-home"
import { usePrefereMenosMovimento } from "@/lib/movimento"
import type { Textos } from "@/lib/pagina-inicial"

type FotoItem = { src: string; alt: string }

/** fotos: projetos e eventos sem repetir; a faixa duplica a lista para o carrossel girar sem buraco. */
export function Hero({ textos, fotos }: { textos: Textos; fotos: FotoItem[] }) {
  const faixa = Array.from({ length: Math.max(2, Math.ceil(9 / Math.max(1, fotos.length))) }, () => fotos).flat()
  const ref = useRef<HTMLElement>(null)
  const faixaRef = useRef<HTMLDivElement>(null)
  const reduce = usePrefereMenosMovimento()
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    reduce ? [] : [AutoScroll({ speed: 0.7, startDelay: 1800, stopOnInteraction: false, stopOnMouseEnter: true })],
  )

  // Ao rolar, a faixa sobe um pouco e se endireita, como uma câmera se aproximando (sem motion/react).
  useEffect(() => {
    const secao = ref.current
    const faixaEl = faixaRef.current
    if (!secao || !faixaEl) return
    if (reduce) {
      faixaEl.style.transform = ""
      return
    }
    let raf = 0
    const atualizar = () => {
      raf = 0
      const rect = secao.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)))
      const t = Math.min(1, p / 0.6)
      const y = -60 * p
      const rotate = -2 * (1 - t)
      const scale = 1 + 0.04 * t
      faixaEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${rotate.toFixed(3)}deg) scale(${scale.toFixed(4)})`
    }
    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(atualizar)
    }
    atualizar()
    window.addEventListener("scroll", agendar, { passive: true })
    window.addEventListener("resize", agendar, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", agendar)
      window.removeEventListener("resize", agendar)
    }
  }, [reduce])

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div>
          <TituloHero textos={textos} reduce={reduce} />
        </div>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <DescricaoHero textos={textos} />
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
              <Link href={site.enviarIdeia}>Enviar minha ideia</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-6 text-base">
              <a href="#projetos">Ver projetos</a>
            </Button>
          </div>
        </div>
      </div>

      <div
        ref={faixaRef}
        className="mt-16 will-change-transform md:mt-20"
        style={reduce ? undefined : { transform: "translate3d(0, 0px, 0) rotate(-2deg) scale(1)" }}
      >
        <div
          ref={emblaRef}
          className="cursor-grab overflow-hidden active:cursor-grabbing"
          aria-label="Fotos de projetos e eventos"
          role="region"
        >
          <div className="-ml-4 flex touch-pan-y">
            {faixa.map((f, i) => (
              <div key={`${f.src}-${i}`} className="min-w-0 shrink-0 basis-[70%] pl-4 sm:basis-[42%] md:basis-[30%]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-mata">
                  <Foto
                    src={f.src}
                    alt={i < fotos.length ? f.alt : ""}
                    aria-hidden={i >= fotos.length || undefined}
                    fill
                    priority={i < 2}
                    fetchPriority={i < 2 ? "high" : i >= 3 ? "low" : undefined}
                    sizes="(min-width: 768px) 30vw, (min-width: 640px) 42vw, 70vw"
                    className="object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
