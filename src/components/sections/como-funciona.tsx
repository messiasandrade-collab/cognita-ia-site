"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { etapas } from "@/content/site"

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  // A linha da trilha se desenha conforme a pessoa rola: a ideia avançando etapa por etapa.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] })
  const progresso = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1])

  return (
    <section id="como-funciona" className="scroll-mt-20 border-y bg-mata/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
        <div className="md:sticky md:top-32 md:self-start">
          <h2 className="text-4xl font-semibold md:text-6xl">Da ideia ao projeto</h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            O laboratório funciona como uma incubadora de ideias dentro da faculdade. Você não
            precisa chegar com nada pronto.
          </p>
        </div>

        <ol ref={ref} className="relative flex flex-col gap-14 pl-12">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[11px] w-px bg-jenipapo" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progresso }}
            className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-urucum"
          />
          {etapas.map((e, i) => (
            <li key={e.titulo} className="relative">
              <span className="absolute top-0.5 -left-12 grid size-6 place-items-center rounded-full border border-urucum/60 bg-noite font-mono text-[11px] text-urucum">
                {i + 1}
              </span>
              <h3 className="text-2xl font-semibold">{e.titulo}</h3>
              <p className="mt-2 max-w-md text-muted-foreground">{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
