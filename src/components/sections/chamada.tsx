"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"
import { TextoChamada } from "@/components/sections/textos-home"
import { usePrefereMenosMovimento } from "@/lib/movimento"
import type { Textos } from "@/lib/pagina-inicial"

// No fim da página, a luz da ideia cresce no fundo conforme a pessoa se aproxima.
export function Chamada({ textos }: { textos: Textos }) {
  const ref = useRef<HTMLElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)
  const nucleoRef = useRef<HTMLDivElement>(null)
  const reduce = usePrefereMenosMovimento()

  useEffect(() => {
    const secao = ref.current
    const halo = haloRef.current
    const nucleo = nucleoRef.current
    if (!secao || !halo || !nucleo) return
    if (reduce) {
      halo.style.transform = "scale(1)"
      halo.style.opacity = "0.8"
      nucleo.style.transform = "scale(1)"
      nucleo.style.opacity = "0.8"
      return
    }
    let raf = 0
    const atualizar = () => {
      raf = 0
      const rect = secao.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / Math.max(1, rect.height)))
      const escala = 0.15 + 0.85 * p
      const brilho = 0.15 + 0.75 * p
      const tNucleo = Math.min(1, Math.max(0, (p - 0.2) / 0.8))
      const escalaNucleo = 0.4 + 0.6 * tNucleo
      halo.style.transform = `scale(${escala.toFixed(4)})`
      halo.style.opacity = brilho.toFixed(3)
      nucleo.style.transform = `scale(${escalaNucleo.toFixed(4)})`
      nucleo.style.opacity = brilho.toFixed(3)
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
    <section ref={ref} className="grain relative isolate overflow-hidden border-t py-32 md:py-48">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 flex translate-y-1/2 justify-center">
        <div
          ref={haloRef}
          style={{ transform: reduce ? "scale(1)" : "scale(0.15)", opacity: reduce ? 0.8 : 0.15 }}
          className="size-[min(160vw,1400px)] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--igarape)_55%,transparent)_0%,color-mix(in_oklch,var(--musgo)_35%,transparent)_30%,transparent_65%)] will-change-transform"
        />
      </div>
      <div
        ref={nucleoRef}
        aria-hidden="true"
        style={{ transform: reduce ? "scale(1)" : "scale(0.4)", opacity: reduce ? 0.8 : 0.15 }}
        className="absolute bottom-0 left-1/2 -z-10 size-28 -translate-x-1/2 translate-y-1/2 rounded-full bg-igarape blur-2xl will-change-transform"
      />
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <TextoChamada textos={textos} />
        <Button asChild size="lg" className="mt-10 h-12 rounded-full px-7 text-base">
          <Link href={site.enviarIdeia}>Enviar minha ideia</Link>
        </Button>
      </div>
    </section>
  )
}
