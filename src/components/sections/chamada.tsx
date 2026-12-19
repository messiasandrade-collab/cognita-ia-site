"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"

// No fim da página, a luz da ideia cresce no fundo conforme a pessoa se aproxima.
export function Chamada() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const escala = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.15, 1])
  const brilho = useTransform(scrollYProgress, [0, 1], [reduce ? 0.8 : 0.15, 0.9])
  const nucleo = useTransform(scrollYProgress, [0.2, 1], [reduce ? 1 : 0.4, 1])

  return (
    <section ref={ref} className="grain relative isolate overflow-hidden border-t py-32 md:py-48">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 flex translate-y-1/2 justify-center">
        <motion.div
          style={{ scale: escala, opacity: brilho }}
          className="size-[min(160vw,1400px)] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--igarape)_55%,transparent)_0%,color-mix(in_oklch,var(--musgo)_35%,transparent)_30%,transparent_65%)]"
        />
      </div>
      <motion.div
        aria-hidden="true"
        style={{ scale: nucleo, opacity: brilho }}
        className="absolute bottom-0 left-1/2 -z-10 size-28 -translate-x-1/2 translate-y-1/2 rounded-full bg-igarape blur-2xl"
      />
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <h2 className="text-5xl leading-[0.95] font-semibold md:text-7xl">Tem uma ideia fora da curva?</h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
          Conte para a gente. A equipe do laboratório lê cada envio e responde por e-mail.
        </p>
        <Button asChild size="lg" className="mt-10 h-12 rounded-full px-7 text-base">
          <Link href={site.enviarIdeia}>Enviar minha ideia</Link>
        </Button>
      </div>
    </section>
  )
}
