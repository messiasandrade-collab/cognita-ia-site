"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import AutoScroll from "embla-carousel-auto-scroll"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { eventos, projetos, site } from "@/content/site"

// O que as ideias viram aqui. A última palavra da frase troca sozinha.
const destinos = ["projetos.", "startups.", "pesquisas.", "comunidades."]

// Fotos reais, sem repetir; a lista é duplicada para o carrossel girar sem buraco.
const unicas = [...projetos.map((p) => p.imagem), ...eventos.map((e) => e.foto)].filter(
  (f, i, todas) => todas.findIndex((o) => o.src === f.src) === i,
)
const faixa = Array.from({ length: Math.max(2, Math.ceil(9 / unicas.length)) }, () => unicas).flat()

function Destino({ reduce }: { reduce: boolean | null }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % destinos.length), 2200)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={destinos[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 font-acento font-normal text-musgo italic"
        >
          {destinos[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Hero() {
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
          <h1 className="max-w-4xl text-5xl leading-[0.95] font-semibold sm:text-7xl md:text-8xl">
            Traga a ideia.
            <br />A gente constrói junto.
          </h1>
          <p className="mt-6 font-heading text-2xl font-semibold md:text-4xl">
            <span className="sr-only">Aqui, ideias viram projetos, startups, pesquisas e comunidades.</span>
            <span aria-hidden="true">
              Aqui, ideias viram <Destino reduce={reduce} />
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl text-lg text-muted-foreground">
            O Cognita Labs é um hub de inovação aberto, nascido na Fametro, em Manaus. Sua ideia ganha orientação,
            equipe e parceiros.
          </p>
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
                  <Image
                    src={f.src}
                    alt={i < unicas.length ? f.alt : ""}
                    aria-hidden={i >= unicas.length || undefined}
                    fill
                    priority={i < 3}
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
