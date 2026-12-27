"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const DESENHO = "cubic-bezier(0.65, 0, 0.35, 1)"

// Mesmos traços do LogoMark (versão compacta), aqui com marcações para animar cada parte via Web Animations API
// (sem carregar motion/react no cabeçalho compartilhado por todas as páginas).
const CEREBRO =
  "M38 8C31 4.5 23 7 21 12.5C14.5 11.5 9 17 10 23.5C4.5 27 4.5 36 9.5 39.5C7.5 46 12 52 18.5 52C21.5 57.5 30 59.5 38 56"
const LETRA = "M44.4 22.4A12.5 12.5 0 1 0 44.4 41.6"
const TRILHA = "M38 8H46.5L51 12.5"

function animarEl(el: Element | null, frames: Keyframe[], opcoes: KeyframeAnimationOptions): Promise<Animation | void> {
  if (!el || typeof el.animate !== "function") return Promise.resolve()
  const a = el.animate(frames, { fill: "forwards", ...opcoes })
  return a.finished.catch(() => undefined)
}

function desenharTraco(el: SVGPathElement | null, duration: number, delay = 0) {
  if (!el) return Promise.resolve()
  const tam = el.getTotalLength()
  el.style.strokeDasharray = `${tam}`
  return animarEl(
    el,
    [
      { strokeDashoffset: tam, opacity: 0 },
      { strokeDashoffset: 0, opacity: 1 },
    ],
    { duration, delay, easing: DESENHO },
  )
}

/**
 * Wordmark animado. Na primeira visita (quando a thread principal fica livre) o símbolo se monta e a faísca
 * pula até o "i" de cognita (homenagem ao Luxo Jr. da Pixar), amassando a letra e virando o pingo dele.
 * No hover a faísca volta ao símbolo e pula de novo. Com "reduzir movimento", mostra o estado final.
 */
export function LogoAnimado({ className }: { className?: string }) {
  const escopo = useRef<HTMLSpanElement>(null)
  const rodando = useRef(false)

  function prefereMenosMovimento() {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }

  /** Distância (em px) da faísca no símbolo até o lugar do pingo no "i". */
  function deslocamento() {
    const raiz = escopo.current
    const faisca = raiz?.querySelector("[data-faisca]")?.getBoundingClientRect()
    const pingo = raiz?.querySelector("[data-pingo]")?.getBoundingClientRect()
    if (!faisca || !pingo) return null
    return {
      x: faisca.left + faisca.width / 2 - (pingo.left + pingo.width / 2),
      y: faisca.top + faisca.height / 2 - (pingo.top + pingo.height / 2),
    }
  }

  async function montar() {
    const raiz = escopo.current
    if (!raiz) return
    const cerebro = raiz.querySelector<SVGPathElement>("[data-traco=cerebro]")
    const letra = raiz.querySelector<SVGPathElement>("[data-traco=letra]")
    const trilha = raiz.querySelector<SVGPathElement>("[data-traco=trilha]")
    const semente = raiz.querySelector("[data-semente]")
    const faisca = raiz.querySelector("[data-faisca]")
    const pingo = raiz.querySelector("[data-pingo]")

    for (const p of [cerebro, letra, trilha]) {
      if (!p) continue
      const tam = p.getTotalLength()
      p.style.strokeDasharray = `${tam}`
      p.style.strokeDashoffset = `${tam}`
    }
    await Promise.all([
      animarEl(semente, [{ transform: "scale(0)", opacity: 1 }], { duration: 0 }),
      animarEl(faisca, [{ transform: "scale(0)", opacity: 1 }], { duration: 0 }),
      animarEl(pingo, [{ opacity: 0 }], { duration: 0 }),
    ])
    await Promise.all([
      desenharTraco(cerebro, 900),
      desenharTraco(letra, 600, 350),
      animarEl(
        semente,
        [{ transform: "scale(0)" }, { transform: "scale(1.35)", offset: 0.65 }, { transform: "scale(1)" }],
        { duration: 450, delay: 850, easing: EASE },
      ),
    ])
    await desenharTraco(trilha, 350)
    await animarEl(
      faisca,
      [{ transform: "scale(0)" }, { transform: "scale(1.4)", offset: 0.65 }, { transform: "scale(1)" }],
      { duration: 350, easing: EASE },
    )
  }

  async function pular() {
    const raiz = escopo.current
    const d = deslocamento()
    if (!raiz || !d) return
    const pingo = raiz.querySelector("[data-pingo]")
    const faisca = raiz.querySelector("[data-faisca]")
    const letraI = raiz.querySelector("[data-letra-i]")

    await animarEl(pingo, [{ transform: `translate(${d.x}px, ${d.y}px) scale(1, 1)`, opacity: 1 }], { duration: 0 })
    await animarEl(faisca, [{ opacity: 0 }], { duration: 50 })

    const passos = [0.66, 0.3, 0]
    const alturas = [-14, -10, -6]
    let atualX = d.x
    let atualY = d.y
    for (const [i, resto] of passos.entries()) {
      const destX = d.x * resto
      const destY = d.y * resto
      const picoY = Math.min(destY, 0) + alturas[i]
      await animarEl(pingo, [{ transform: `translate(${atualX}px, ${atualY}px) scale(1.25, 0.7)` }], { duration: 70 })
      await animarEl(
        pingo,
        [
          { transform: `translate(${atualX}px, ${atualY}px) scale(0.85, 1.25)` },
          { transform: `translate(${(atualX + destX) / 2}px, ${picoY}px) scale(0.95, 1.1)`, offset: 0.5 },
          { transform: `translate(${destX}px, ${destY}px) scale(1, 1)` },
        ],
        { duration: 320, easing: "ease-out" },
      )
      atualX = destX
      atualY = destY
    }

    await Promise.all([
      animarEl(
        letraI,
        [
          { transform: "scaleY(1)" },
          { transform: "scaleY(0.78)", offset: 0.35 },
          { transform: "scaleY(1.06)", offset: 0.7 },
          { transform: "scaleY(1)" },
        ],
        { duration: 420, easing: EASE },
      ),
      animarEl(
        pingo,
        [
          { transform: "translate(0px, 0px) scale(1, 1)" },
          { transform: "translate(0px, 3px) scale(1.3, 0.6)", offset: 0.35 },
          { transform: "translate(0px, -1px) scale(0.95, 1.1)", offset: 0.7 },
          { transform: "translate(0px, 0px) scale(1, 1)" },
        ],
        { duration: 420, easing: EASE },
      ),
    ])
  }

  async function sequencia(completa: boolean) {
    if (prefereMenosMovimento() || rodando.current || !escopo.current) return false
    rodando.current = true
    try {
      if (completa) {
        await montar()
      } else {
        const pingo = escopo.current.querySelector("[data-pingo]")
        const faisca = escopo.current.querySelector("[data-faisca]")
        await animarEl(pingo, [{ opacity: 0 }], { duration: 100 })
        await animarEl(
          faisca,
          [
            { opacity: 1, transform: "scale(0)" },
            { opacity: 1, transform: "scale(1.4)", offset: 0.65 },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 300, easing: EASE },
        )
      }
      await pular()
      return true
    } finally {
      rodando.current = false
    }
  }

  useEffect(() => {
    if (prefereMenosMovimento()) return
    try {
      if (sessionStorage.getItem("logo-montou")) return
    } catch {}
    // Adia a animação de entrada para depois do carregamento inicial, sem disputar main thread com LCP/TBT.
    const timer = setTimeout(() => {
      void sequencia(true).then((terminou) => {
        if (!terminou) return
        try {
          sessionStorage.setItem("logo-montou", "1")
        } catch {}
      })
    }, 1800)
    return () => {
      clearTimeout(timer)
      rodando.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <span
      ref={escopo}
      aria-hidden="true"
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
            className="absolute top-[-0.02em] left-1/2 -ml-[0.11em] block size-[0.22em] rounded-full bg-igarape"
          />
        </span>
        ta<span className="font-normal text-muted-foreground">labs</span>
      </span>
    </span>
  )
}
