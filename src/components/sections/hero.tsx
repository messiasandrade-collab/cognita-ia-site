"use client"

import { Foto } from "@/components/foto"
import Link from "next/link"
import { useRef } from "react"
import useEmblaCarousel from "embla-carousel-react"
import AutoScroll from "embla-carousel-auto-scroll"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"
import { DescricaoHero, TituloHero } from "@/components/sections/textos-home"
import type { Textos } from "@/lib/pagina-inicial"

type Foto = { src: string; alt: string }

/** fotos: projetos e eventos sem repetir; a faixa duplica a lista para o carrossel girar sem buraco. */
export function Hero({ textos, fotos }: { textos: Textos; fotos: Foto[] }) {
  const faixa = Array.from({ length: Math.max(2, Math.ceil(9 / Math.max(1, fotos.length))) }, () => fotos).flat()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    reduce ? [] : [AutoScroll({ speed: 0.7, startDelay: 600, stopOnInteraction: false, stopOnMouseEnter: true })],
  )
  // Ao rolar, a faixa sobe um pouco e se endireita, como uma câmera se aproximando.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])
  const rotate = useTransform(scrollYProgress, [0, 0.6], [reduce ? 0 : -2, 0])
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 1.04])

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <TituloHero textos={textos} reduce={reduce} />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <DescricaoHero textos={textos} />
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
              <Link href={site.enviarIdeia}>Enviar minha ideia</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-6 text-base">
              <a href="#projetos">Ver projetos</a>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ y, rotate, scale }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="mt-16 md:mt-20"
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
      </motion.div>
    </section>
  )
}
