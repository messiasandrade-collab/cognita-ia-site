"use client"

import { useEffect, useRef } from "react"
import { useAnimate, useReducedMotion } from "motion/react"
import { LogoMark } from "@/components/brand/logo"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Wordmark com uma homenagem ao Luxo Jr. da Pixar: a faísca entra pulando,
 * amassa o "i" ao pousar e vira o pingo dele. Roda uma vez por visita e de novo no hover.
 */
export function LogoAnimado({ className }: { className?: string }) {
  const [escopo, animar] = useAnimate()
  const reduce = useReducedMotion()
  const rodando = useRef(false)

  async function pular() {
    if (reduce || rodando.current) return
    rodando.current = true
    const pingo = "[data-pingo]"
    const letra = "[data-letra-i]"
    await animar(pingo, { x: "-3.6em", y: "-0.2em", opacity: 0, scaleX: 1, scaleY: 1 }, { duration: 0 })
    await animar(pingo, { opacity: 1 }, { duration: 0.1 })
    // Três pulos da esquerda até o "i", cada um mais baixo, com amassar e esticar.
    const saltos: [string, string][] = [
      ["-2.4em", "-1.3em"],
      ["-1.1em", "-0.9em"],
      ["0em", "-0.55em"],
    ]
    for (const [x, alto] of saltos) {
      await animar(pingo, { scaleY: 0.7, scaleX: 1.25 }, { duration: 0.07 })
      await animar(
        pingo,
        { x, y: [null, alto, "0em"], scaleY: [1.25, 1.1, 1], scaleX: [0.85, 0.95, 1] },
        { duration: 0.32, ease: "easeOut" },
      )
    }
    // Pouso em cima do "i": a letra amassa e volta.
    await Promise.all([
      animar(letra, { scaleY: [1, 0.78, 1.06, 1] }, { duration: 0.42, ease }),
      animar(
        pingo,
        { y: ["0em", "0.18em", "-0.06em", "0em"], scaleY: [1, 0.6, 1.1, 1], scaleX: [1, 1.3, 0.95, 1] },
        { duration: 0.42, ease },
      ),
    ])
    rodando.current = false
  }

  useEffect(() => {
    if (reduce) return
    try {
      if (sessionStorage.getItem("logo-pulou")) return
      sessionStorage.setItem("logo-pulou", "1")
    } catch {}
    const t = setTimeout(pular, 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  return (
    <span ref={escopo} onPointerEnter={pular} className={cn("inline-flex items-center gap-2.5 text-papel", className)}>
      <LogoMark />
      <span className="font-heading text-lg leading-none font-semibold tracking-tight">
        cogn
        <span className="relative inline-block">
          <span data-letra-i className="inline-block origin-bottom">
            ı
          </span>
          <span
            data-pingo
            aria-hidden="true"
            className="absolute top-[-0.02em] left-1/2 -ml-[0.11em] block size-[0.22em] rounded-full bg-igarape"
          />
        </span>
        ta<span className="font-normal text-muted-foreground">labs</span>
      </span>
    </span>
  )
}
