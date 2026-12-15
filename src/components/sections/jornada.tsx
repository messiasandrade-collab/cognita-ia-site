"use client"

import { useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import { etapas } from "@/content/site"
import { cn } from "@/lib/utils"

// Geometria da órbita: o mesmo "C" do logo, ampliado. O planeta no centro é a ideia;
// a faísca é a pessoa percorrendo a órbita, da ideia até o projeto final.
const C = 300
const R = 220
const INICIO = -40
const VARREDURA = 280

const ponto = (p: number) => {
  const a = ((INICIO - VARREDURA * p) * Math.PI) / 180
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) }
}
const ini = ponto(0)
const fim = ponto(1)
const ORBITA = `M ${ini.x} ${ini.y} A ${R} ${R} 0 1 0 ${fim.x} ${fim.y}`
const ultima = etapas.length - 1

function Planeta() {
  return (
    <>
      <defs>
        <radialGradient id="planeta" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="var(--tucuma)" />
          <stop offset="45%" stopColor="var(--urucum)" />
          <stop offset="100%" stopColor="var(--acai)" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="55%" stopColor="var(--urucum)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--urucum)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={150} fill="url(#halo)" />
      <circle cx={C} cy={C} r={86} fill="url(#planeta)" />
      <ellipse
        cx={C}
        cy={C}
        rx={128}
        ry={26}
        fill="none"
        stroke="var(--papel)"
        strokeOpacity="0.25"
        transform={`rotate(-18 ${C} ${C})`}
      />
    </>
  )
}

export function Jornada() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(p, (v) => ponto(v).x)
  const y = useTransform(p, (v) => ponto(v).y)
  const giro = useTransform(p, [0, 1], [0, 160])
  const [ativa, setAtiva] = useState(0)

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setAtiva(Math.min(ultima, Math.max(0, Math.round(v * ultima))))
  })

  if (reduce) {
    return (
      <section id="como-funciona" className="scroll-mt-20 border-y bg-mata/40 py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className="text-4xl font-semibold md:text-6xl">Da ideia ao projeto</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-5">
            {etapas.map((e, i) => (
              <li key={e.titulo}>
                <span className="font-mono text-sm text-urucum">{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{e.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={ref}
      id="como-funciona"
      className="relative scroll-mt-0 border-y bg-mata/30"
      style={{ height: `${etapas.length * 90}svh` }}
    >
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-6 pt-16 md:grid-cols-[1fr_1.1fr] md:gap-12 md:px-10">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-semibold md:text-5xl">Da ideia ao projeto</h2>

            <div className="relative mt-8 min-h-44 md:mt-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ativa}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="font-mono text-sm text-urucum">
                    Etapa {ativa + 1} de {etapas.length}
                  </span>
                  <h3 className="mt-2 text-4xl font-semibold md:text-6xl">{etapas[ativa].titulo}</h3>
                  <p className="mt-4 max-w-md text-lg text-muted-foreground">{etapas[ativa].texto}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <ol className="mt-8 flex gap-2" aria-label="Etapas">
              {etapas.map((e, i) => (
                <li
                  key={e.titulo}
                  aria-current={i === ativa ? "step" : undefined}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-500",
                    i <= ativa ? "bg-urucum" : "bg-jenipapo"
                  )}
                >
                  <span className="sr-only">{e.titulo}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="order-1 mx-auto w-full max-w-[min(78vw,46svh)] md:order-2 md:max-w-[560px]">
            <svg viewBox="0 0 600 600" className="w-full overflow-visible" aria-hidden="true">
              <motion.g style={{ rotate: giro, originX: "50%", originY: "50%" }}>
                <Planeta />
              </motion.g>

              <path d={ORBITA} fill="none" stroke="var(--jenipapo)" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
              <motion.path
                d={ORBITA}
                fill="none"
                stroke="var(--papel)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength: p }}
              />

              {etapas.map((e, i) => {
                const pt = ponto(i / ultima)
                const lado = pt.x >= C ? 1 : -1
                const feita = i <= ativa
                return (
                  <g key={e.titulo}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={feita ? 9 : 6}
                      fill={feita ? "var(--urucum)" : "var(--noite)"}
                      stroke={feita ? "var(--urucum)" : "var(--papel)"}
                      strokeOpacity={feita ? 1 : 0.4}
                      strokeWidth="2"
                      className="transition-all duration-500"
                    />
                    <text
                      x={pt.x + lado * 20}
                      y={pt.y + 5}
                      textAnchor={lado > 0 ? "start" : "end"}
                      className={cn(
                        "font-mono text-[15px] transition-colors duration-500",
                        feita ? "fill-papel" : "fill-muted-foreground"
                      )}
                    >
                      {e.curto}
                    </text>
                  </g>
                )
              })}

              <motion.g style={{ x, y }}>
                <circle r="22" fill="var(--rio)" opacity="0.18" />
                <circle r="11" fill="var(--rio)" />
              </motion.g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
