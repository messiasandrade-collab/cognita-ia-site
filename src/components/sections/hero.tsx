"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { Constellation } from "@/components/motion/constellation"
import { site } from "@/content/site"

const linhas = ["Ideias de estudantes", "viram projetos", "de verdade."]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  // Ao rolar, o hero recua como um plano de câmera saindo de cena.
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])

  return (
    <section
      ref={ref}
      className="grain relative isolate flex min-h-svh items-center overflow-hidden"
    >
      <Constellation className="absolute inset-0 -z-10 size-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,transparent_30%,var(--noite)_75%)]"
      />

      <motion.div
        style={{ scale, opacity, y }}
        className="mx-auto w-full max-w-6xl px-6 pt-32 pb-24 md:px-10"
      >
        <h1 className="max-w-4xl text-5xl leading-[0.95] font-semibold sm:text-7xl md:text-8xl">
          {linhas.map((linha, i) => (
            <span key={linha} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={i === 2 ? "block font-acento font-normal tracking-normal text-urucum italic" : "block"}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {linha}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">
            O Cognita Labs é o hub de inovação da Fametro, em Manaus. Estudantes, professores e
            parceiros do Inovatech tiram ideias do papel e transformam em protótipos, pesquisas e
            startups.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
              <Link href={site.enviarIdeia}>
                Enviar minha ideia
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full bg-transparent px-6 text-base"
            >
              <a href="#projetos">Ver projetos</a>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
