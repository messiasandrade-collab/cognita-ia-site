"use client"

import { useEffect, useRef } from "react"
import { useAnimate, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const
const desenho = [0.65, 0, 0.35, 1] as const

// Mesmos traços do LogoMark (versão compacta), aqui com marcações para animar cada parte.
const CEREBRO =
  "M38 8C31 4.5 23 7 21 12.5C14.5 11.5 9 17 10 23.5C4.5 27 4.5 36 9.5 39.5C7.5 46 12 52 18.5 52C21.5 57.5 30 59.5 38 56"
const LETRA = "M44.4 22.4A12.5 12.5 0 1 0 44.4 41.6"
const TRILHA = "M38 8H46.5L51 12.5"

/**
 * Wordmark animado. Na primeira visita o símbolo se monta (cérebro e C se desenham, a trilha corre,
 * a semente surge); quando a faísca acende na ponta da trilha, ela se solta e vai pulando até o "i"
 * de cognita (homenagem ao Luxo Jr. da Pixar), amassa a letra e vira o pingo dele.
 * No hover a faísca volta ao símbolo e pula de novo. Com "reduzir movimento", mostra o estado final.
 */
export function LogoAnimado({ className }: { className?: string }) {
  const [escopo, animar] = useAnimate()
  const reduce = useReducedMotion()
  const rodando = useRef(false)

  /** Distância (em px) da faísca no símbolo até o lugar do pingo no "i". */
  function deslocamento() {
    const raiz = escopo.current as HTMLElement | null
    const faisca = raiz?.querySelector("[data-faisca]")?.getBoundingClientRect()
    const pingo = raiz?.querySelector("[data-pingo]")?.getBoundingClientRect()
    if (!faisca || !pingo) return null
    return {
      x: faisca.left + faisca.width / 2 - (pingo.left + pingo.width / 2),
      y: faisca.top + faisca.height / 2 - (pingo.top + pingo.height / 2),
    }
  }

  async function montar() {
    await animar("[data-traco]", { pathLength: [0, 0], opacity: 0 }, { duration: 0 })
    await animar("[data-semente], [data-faisca]", { scale: 0, opacity: 1 }, { duration: 0 })
    await animar("[data-pingo]", { opacity: 0 }, { duration: 0 })
    await Promise.all([
      animar("[data-traco=cerebro]", { pathLength: [0, 1], opacity: 1 }, { duration: 0.9, ease: desenho }),
      animar("[data-traco=letra]", { pathLength: [0, 1], opacity: 1 }, { duration: 0.6, delay: 0.35, ease: desenho }),
      animar("[data-semente]", { scale: [0, 1.35, 1] }, { duration: 0.45, delay: 0.85 }),
    ])
    await animar("[data-traco=trilha]", { pathLength: [0, 1], opacity: 1 }, { duration: 0.35, ease: desenho })
    await animar("[data-faisca]", { scale: [0, 1.4, 1] }, { duration: 0.35 })
  }

  async function pular() {
    const d = deslocamento()
    if (!d) return
    // A faísca sai do símbolo e quem viaja é o pingo, partindo exatamente de onde ela estava.
    await animar("[data-pingo]", { x: d.x, y: d.y, opacity: 1, scaleX: 1, scaleY: 1 }, { duration: 0 })
    await animar("[data-faisca]", { opacity: 0 }, { duration: 0.05 })
    // Três pulos até o "i", cada um mais baixo, com amassar e esticar.
    const passos = [0.66, 0.3, 0]
    const alturas = [-14, -10, -6]
    for (const [i, resto] of passos.entries()) {
      const destino = { x: d.x * resto, y: d.y * resto }
      await animar("[data-pingo]", { scaleY: 0.7, scaleX: 1.25 }, { duration: 0.07 })
      await animar(
        "[data-pingo]",
        {
          x: destino.x,
          y: [null, Math.min(d.y * resto, 0) + alturas[i], destino.y],
          scaleY: [1.25, 1.1, 1],
          scaleX: [0.85, 0.95, 1],
        },
        { duration: 0.32, ease: "easeOut" },
      )
    }
    // Pouso em cima do "i": a letra amassa e volta.
    await Promise.all([
      animar("[data-letra-i]", { scaleY: [1, 0.78, 1.06, 1] }, { duration: 0.42, ease }),
      animar(
        "[data-pingo]",
        { y: [0, 3, -1, 0], scaleY: [1, 0.6, 1.1, 1], scaleX: [1, 1.3, 0.95, 1] },
        { duration: 0.42, ease },
      ),
    ])
  }

  async function sequencia(completa: boolean) {
    if (reduce || rodando.current) return false
    rodando.current = true
    try {
      if (completa) {
        await montar()
      } else {
        // Hover: a faísca volta a acender na ponta da trilha antes de pular de novo.
        await animar("[data-pingo]", { opacity: 0 }, { duration: 0.1 })
        await animar("[data-faisca]", { opacity: 1, scale: [0, 1.4, 1] }, { duration: 0.3 })
      }
      await pular()
      return true
    } catch (e) {
      // Trocou de página no meio da animação: não há mais logo para animar.
      if (escopo.current) throw e
      return false
    } finally {
      rodando.current = false
    }
  }

  useEffect(() => {
    if (reduce) return
    try {
      if (sessionStorage.getItem("logo-montou")) return
    } catch {}
    // A marca de "já montou" só é gravada no fim: se o React desmontar no meio (Strict Mode em dev),
    // o useAnimate cancela as animações e a próxima montagem roda a sequência inteira de novo.
    void sequencia(true).then((terminou) => {
      if (!terminou) return
      try {
        sessionStorage.setItem("logo-montou", "1")
      } catch {}
    })
    return () => {
      rodando.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  return (
    <span
      ref={escopo}
      onPointerEnter={() => void sequencia(false)}
      className={cn("inline-flex items-center gap-2.5 text-papel", className)}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8 overflow-visible"
        aria-hidden="true"
      >
        <path data-traco="cerebro" d={CEREBRO} stroke="currentColor" strokeWidth="5" />
        <path data-traco="letra" d={LETRA} stroke="currentColor" strokeWidth="5" />
        <path data-traco="trilha" d={TRILHA} stroke="var(--musgo)" strokeWidth="3.6" />
        <circle
          data-semente
          cx="35.6"
          cy="32"
          r="4.6"
          fill="var(--musgo)"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        {/* Estado final: a faísca já saiu do símbolo (virou o pingo do "i"). */}
        <circle
          data-faisca
          cx="55"
          cy="14"
          r="4.4"
          fill="var(--igarape)"
          opacity="0"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </svg>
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
