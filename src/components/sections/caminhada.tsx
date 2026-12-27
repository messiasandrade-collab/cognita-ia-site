"use client"

import { useEffect, useRef, useState } from "react"
import { etapas } from "@/content/site"
import { usePrefereMenosMovimento } from "@/lib/movimento"
import { cn } from "@/lib/utils"

// Trilha em subida: a pessoa sai da ideia (embaixo, à esquerda) e chega ao projeto (no alto).
const W = 1200
// A trilha fica baixa o bastante para a nuvem de pensamento caber acima da pessoa até o fim.
const H = 500
const ponto = (t: number) => ({
  x: 70 + (W - 140) * t,
  y: 430 - 170 * t + 34 * Math.sin(t * Math.PI * 3),
})
const TRILHA = Array.from({ length: 121 }, (_, i) => {
  const { x, y } = ponto(i / 120)
  return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`
}).join(" ")
const ultima = etapas.length - 1

function Pessoa({ v }: { v: number }) {
  const passo = Math.sin(v * 90)
  const perna = passo * 26
  const braco = -passo * 22
  const sobe = Math.abs(passo) * -2
  const luz = 5 + v * 9
  return (
    <g transform={`translate(0 ${sobe})`}>
      <circle cx="0" cy={-112} r={luz + 10} fill="var(--igarape)" opacity="0.15" />
      <circle cx="0" cy={-112} r={luz} fill="var(--igarape)" />
      <g stroke="var(--papel)" strokeWidth="7" strokeLinecap="round" fill="none">
        <line x1="0" y1="-36" x2="0" y2="0" transform={`rotate(${perna} 0 -36)`} />
        <line x1="0" y1="-36" x2="0" y2="0" transform={`rotate(${-perna} 0 -36)`} />
        <line x1="0" y1="-66" x2="0" y2="-36" />
        <line x1="0" y1="-62" x2="0" y2="-38" transform={`rotate(${braco} 0 -62)`} />
      </g>
      <rect x="-16" y="-66" width="12" height="22" rx="4" fill="var(--musgo)" />
      <line
        x1="0"
        y1="-62"
        x2="0"
        y2="-38"
        stroke="var(--papel)"
        strokeWidth="7"
        strokeLinecap="round"
        transform={`rotate(${-braco} 0 -62)`}
      />
      <circle cx="0" cy="-80" r="10" fill="var(--papel)" />
    </g>
  )
}

// Nuvem de pensamento acima da pessoa. Vira para a esquerda perto do fim da trilha.
function Nuvem({ texto, x, y }: { texto: string; x: number; y: number }) {
  const largura = Math.max(150, texto.length * 11.5 + 48)
  const esquerda = x + largura + 60 > W
  const bx = esquerda ? -largura - 20 : 20
  const by = -225
  return (
    <g transform={`translate(${x} ${y})`}>
      <g key={texto} className="animate-in duration-300 zoom-in-95 fade-in">
        <circle cx={esquerda ? -8 : 8} cy={-178} r="5" fill="var(--papel)" />
        <circle cx={esquerda ? -16 : 16} cy={-196} r="8" fill="var(--papel)" />
        <g fill="var(--papel)">
          <rect x={bx} y={by} width={largura} height={56} rx={28} />
          <circle cx={bx + largura * 0.3} cy={by + 4} r={22} />
          <circle cx={bx + largura * 0.58} cy={by - 2} r={26} />
          <circle cx={bx + largura * 0.82} cy={by + 8} r={18} />
        </g>
        <text
          x={bx + largura / 2}
          y={by + 36}
          textAnchor="middle"
          className="fill-noite font-heading text-[21px] font-semibold"
        >
          {texto}
        </text>
      </g>
    </g>
  )
}

export function Caminhada() {
  const ref = useRef<HTMLElement>(null)
  const reduce = usePrefereMenosMovimento()
  const [v, setV] = useState(0)
  const [ativa, setAtiva] = useState(0)

  // Acompanha a rolagem com uma mola amortecida nativa (sem motion/react) que só gasta CPU enquanto a pessoa rola.
  useEffect(() => {
    const secao = ref.current
    if (!secao || reduce) return

    let atual = 0
    let alvo = 0
    let vel = 0
    let raf = 0
    let ultimoTempo = 0

    const lerAlvo = () => {
      const rect = secao.getBoundingClientRect()
      const percurso = Math.max(1, rect.height - window.innerHeight)
      return Math.min(1, Math.max(0, -rect.top / percurso))
    }

    const passo = (agora: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (agora - ultimoTempo) / 1000))
      ultimoTempo = agora
      const forca = (alvo - atual) * 110
      const amortecimento = vel * 28
      vel += ((forca - amortecimento) / 0.4) * dt
      atual += vel * dt
      const limitado = Math.min(1, Math.max(0, atual))

      if (Math.abs(alvo - atual) < 0.0005 && Math.abs(vel) < 0.0005) {
        atual = alvo
        vel = 0
        setV(alvo)
        raf = 0
        return
      }
      setV(limitado)
      raf = requestAnimationFrame(passo)
    }

    const aoRolar = () => {
      alvo = lerAlvo()
      setAtiva(Math.min(ultima, Math.max(0, Math.round(alvo * ultima))))
      if (!raf && Math.abs(alvo - atual) >= 0.0005) {
        ultimoTempo = performance.now()
        raf = requestAnimationFrame(passo)
      }
    }

    aoRolar()
    window.addEventListener("scroll", aoRolar, { passive: true })
    window.addEventListener("resize", aoRolar, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", aoRolar)
      window.removeEventListener("resize", aoRolar)
    }
  }, [reduce])

  if (reduce) {
    return (
      <section id="como-funciona" className="scroll-mt-20 border-y bg-mata/40 py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className="text-4xl font-semibold md:text-6xl">Da ideia ao projeto</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-5">
            {etapas.map((e, i) => (
              <li key={e.titulo}>
                <span className="font-mono text-sm text-musgo">{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{e.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  const pos = ponto(v)

  return (
    <section
      ref={ref}
      id="como-funciona"
      className="relative border-y bg-mata/30"
      style={{ height: `${etapas.length * 85}svh` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 md:px-10">
          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
            <h2 className="text-3xl font-semibold md:text-5xl">Da ideia ao projeto</h2>
            <div className="relative min-h-40">
              <div key={ativa} className="animate-in duration-300 fade-in slide-in-from-bottom-2">
                <span className="font-mono text-sm text-musgo">
                  Etapa {ativa + 1} de {etapas.length}
                </span>
                <h3 className="mt-1 text-3xl font-semibold md:text-4xl">{etapas[ativa].titulo}</h3>
                <p className="mt-3 max-w-md text-muted-foreground">{etapas[ativa].texto}</p>
              </div>
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 max-h-[58svh] w-full overflow-visible" aria-hidden="true">
            <path
              d={TRILHA}
              fill="none"
              stroke="var(--jenipapo)"
              strokeWidth="3"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
            <path
              d={TRILHA}
              pathLength={1}
              fill="none"
              stroke="var(--musgo)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={1 - v}
            />

            {etapas.map((e, i) => {
              const m = ponto(i / ultima)
              const feita = i <= ativa
              return (
                <g key={e.titulo}>
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r={feita ? 10 : 7}
                    fill={feita ? "var(--musgo)" : "var(--noite)"}
                    stroke={feita ? "var(--musgo)" : "var(--papel)"}
                    strokeOpacity={feita ? 1 : 0.4}
                    strokeWidth="2.5"
                    className="[transition-property:r,fill,stroke] duration-150 ease-out"
                  />
                  <text
                    x={m.x}
                    y={m.y + 40}
                    textAnchor="middle"
                    className={cn(
                      "font-mono text-[20px] transition-colors duration-150 ease-out",
                      feita ? "fill-papel" : "fill-muted-foreground",
                    )}
                  >
                    {e.curto}
                  </text>
                </g>
              )
            })}

            <g transform={`translate(${pos.x} ${pos.y - 6}) scale(1.35)`}>
              <Pessoa v={v} />
            </g>
            <Nuvem key={ativa} texto={etapas[ativa].pensamento} x={pos.x} y={pos.y - 6} />
          </svg>
        </div>
      </div>
    </section>
  )
}
