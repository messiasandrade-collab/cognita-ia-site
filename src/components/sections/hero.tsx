"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { projetos, site } from "@/content/site"

// Fotos reais dos projetos (Bemol e auditório da AWS) passam por dentro da palavra com a rolagem.
const fotos = projetos.map((p) => p.imagem.src)
const LARGURA = 720

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const x = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -(fotos.length * LARGURA - 1000)])
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-24 md:pt-28">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <motion.svg
          viewBox="0 0 1000 290"
          className="w-full"
          aria-hidden="true"
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <clipPath id="palavra">
              <text
                x="500"
                y="268"
                textAnchor="middle"
                textLength="990"
                lengthAdjust="spacingAndGlyphs"
                fontSize="360"
                fontWeight="600"
                style={{ fontFamily: "var(--font-bricolage)", letterSpacing: "-0.04em" }}
              >
                ideias
              </text>
            </clipPath>
            <linearGradient id="sombra" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.45" stopColor="var(--noite)" stopOpacity="0" />
              <stop offset="1" stopColor="var(--igapo)" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <g clipPath="url(#palavra)">
            <rect width="1000" height="290" fill="var(--mata)" />
            <motion.g style={{ x, scale: zoom, originX: "0px", originY: "145px" }}>
              {fotos.map((src, i) => (
                <image
                  key={src}
                  href={src}
                  x={i * LARGURA}
                  y="0"
                  width={LARGURA}
                  height="290"
                  preserveAspectRatio="xMidYMid slice"
                />
              ))}
            </motion.g>
            <rect width="1000" height="290" fill="url(#sombra)" />
          </g>
        </motion.svg>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-8 px-2 pb-20 md:mt-10 md:grid-cols-[1.3fr_1fr] md:items-end md:pb-28"
        >
          <div>
            <h1 className="text-4xl leading-[1] font-semibold md:text-6xl">
              Ideias viram projetos{" "}
              <span className="font-acento font-normal tracking-normal text-acai italic">de verdade.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              O Cognita Labs é um hub de inovação aberto, nascido na Fametro, em Manaus. Traga sua
              ideia. Aqui ela ganha orientação, equipe e parceiros até virar protótipo, pesquisa ou
              startup.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
              <Link href={site.enviarIdeia}>Enviar minha ideia</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-6 text-base">
              <a href="#projetos">Ver projetos</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
