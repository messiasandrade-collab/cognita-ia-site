"use client"

import { useState } from "react"
import { motion, useReducedMotion, type Transition } from "motion/react"
import { LogoCompleto, simboloCompleto as s } from "@/components/brand/logo"
import { cn } from "@/lib/utils"

const ease = [0.65, 0, 0.35, 1] as const
const desenha = (atraso: number, duracao: number): Transition => ({
  pathLength: { delay: atraso, duration: duracao, ease },
  opacity: { delay: atraso, duration: 0.01 },
})
const surge = (atraso: number): Transition => ({ delay: atraso, type: "spring", stiffness: 420, damping: 18 })

/**
 * O símbolo se monta: o cérebro e o C se desenham, as sinapses acendem, a corrente corre pelas trilhas
 * e a semente nasce no centro com um pulso da faísca. Com "reduzir movimento", mostra a logo pronta.
 * `repetir` muda a key e roda de novo (botão na página da marca).
 */
export function LogoMontando({ className, title }: { className?: string; title?: string }) {
  const reduce = useReducedMotion()
  const [rodada, setRodada] = useState(0)
  if (reduce) return <LogoCompleto className={className} title={title} />

  const traco = { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 } }
  const ponto = { initial: { scale: 0 }, animate: { scale: 1 } }

  return (
    <svg
      key={rodada}
      viewBox="0 0 64 64"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-32 overflow-visible", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      onClick={() => setRodada((r) => r + 1)}
    >
      <motion.path d={s.cerebro} stroke="currentColor" strokeWidth="3.4" {...traco} transition={desenha(0, 1.1)} />
      <motion.path d={s.letra} stroke="currentColor" strokeWidth="3.4" {...traco} transition={desenha(0.45, 0.8)} />

      {s.sinapses.map((sin, i) => (
        <g key={sin.traco}>
          <motion.path
            d={sin.traco}
            stroke="var(--musgo)"
            strokeWidth="2.2"
            {...traco}
            transition={desenha(1.05 + i * 0.12, 0.25)}
          />
          <motion.circle
            cx={sin.no[0]}
            cy={sin.no[1]}
            r="2.4"
            fill="var(--musgo)"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            {...ponto}
            transition={surge(1.25 + i * 0.12)}
          />
        </g>
      ))}

      {s.trilhas.map((t, i) => {
        const atraso = 1.5 + i * 0.1
        const fim = {
          cx: t.fim[0],
          cy: t.fim[1],
          style: { transformBox: "fill-box" as const, transformOrigin: "center" },
        }
        return (
          <g key={t.traco}>
            <motion.path
              d={t.traco}
              stroke="var(--musgo)"
              strokeWidth="2.2"
              {...traco}
              transition={desenha(atraso, 0.45)}
            />
            {t.tipo === "faisca" && (
              <>
                <motion.circle {...fim} r="3.1" fill="var(--igarape)" {...ponto} transition={surge(atraso + 0.45)} />
                {/* Pulso da faísca: um anel que cresce e some, uma vez. */}
                <motion.circle
                  {...fim}
                  r="3.1"
                  stroke="var(--igarape)"
                  strokeWidth="1"
                  initial={{ scale: 1, opacity: 0 }}
                  animate={{ scale: [1, 3.2], opacity: [0.9, 0] }}
                  transition={{ delay: 2.35, duration: 0.9, ease: "easeOut" }}
                />
              </>
            )}
            {t.tipo === "no" && (
              <motion.circle {...fim} r="2.2" fill="var(--musgo)" {...ponto} transition={surge(atraso + 0.45)} />
            )}
            {t.tipo === "anel" && (
              <motion.circle
                {...fim}
                r="2.6"
                stroke="var(--musgo)"
                strokeWidth="2"
                {...ponto}
                transition={surge(atraso + 0.45)}
              />
            )}
          </g>
        )
      })}

      <motion.circle
        cx={s.semente[0]}
        cy={s.semente[1]}
        r="3.6"
        fill="var(--musgo)"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.35, 1] }}
        transition={{ delay: 2.1, duration: 0.5, ease: "easeOut" }}
      />
    </svg>
  )
}
