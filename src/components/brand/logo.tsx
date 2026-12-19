import { cn } from "@/lib/utils"

// Símbolo Cognita Labs. Parte da logo que o professor Messias já divulgou (meio cérebro formando o "C",
// com trilhas de circuito saindo para a direita) e veste a identidade do site: traço único arredondado,
// a semente musgo no centro (a ideia) e a faísca igarapé na ponta da trilha (o projeto indo para o mundo).

type Props = { className?: string; title?: string }

function Svg({ className, title, children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-8", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {children}
    </svg>
  )
}

/** Versão compacta: lê bem de 16 a 48 px (favicon, cabeçalho, rodapé). */
export function LogoMark(props: Props) {
  return (
    <Svg {...props}>
      <path
        d="M38 8C31 4.5 23 7 21 12.5C14.5 11.5 9 17 10 23.5C4.5 27 4.5 36 9.5 39.5C7.5 46 12 52 18.5 52C21.5 57.5 30 59.5 38 56"
        stroke="currentColor"
        strokeWidth="5"
      />
      <path d="M44.4 22.4A12.5 12.5 0 1 0 44.4 41.6" stroke="currentColor" strokeWidth="5" />
      <path d="M38 8H46.5L51 12.5" stroke="var(--musgo)" strokeWidth="3.6" />
      <circle cx="55" cy="14" r="4.4" fill="var(--igarape)" />
      <circle cx="35.6" cy="32" r="4.6" fill="var(--musgo)" />
    </Svg>
  )
}

/** Traços da versão completa, na ordem em que a logo se monta (usados também pelo LogoMontando). */
export const simboloCompleto = {
  cerebro: "M36 9C30 6 23 8 21 13C15 12 10 17 11 23C6 26 6 34 10 38C8 44 12 50 18 50C21 55 28 57 36 55",
  letra: "M43.1 23.6A11 11 0 1 0 43.1 40.4",
  sinapses: [
    { traco: "M26.5 26.5L21.5 23.6", no: [20.2, 22.9] },
    { traco: "M25 32H19.5", no: [18, 32] },
    { traco: "M26.5 37.5L21.5 40.4", no: [20.2, 41.1] },
  ],
  trilhas: [
    { traco: "M36 9H45L49 13H52.5", fim: [55.6, 13], tipo: "faisca" },
    { traco: "M43.1 23.6L46 20.7H50", fim: [52.6, 20.7], tipo: "no" },
    { traco: "M43.1 40.4L46 43.3H50", fim: [52.6, 43.3], tipo: "no" },
    { traco: "M36 55H45L49 51H52.5", fim: [55.6, 51], tipo: "anel" },
  ],
  semente: [36, 32],
} as const

/** Versão completa, com sinapses e trilhas: para 64 px ou mais (página da marca, materiais, redes). */
export function LogoCompleto(props: Props) {
  const s = simboloCompleto
  return (
    <Svg {...props}>
      <path d={s.cerebro} stroke="currentColor" strokeWidth="3.4" />
      <path d={s.letra} stroke="currentColor" strokeWidth="3.4" />
      <g stroke="var(--musgo)" strokeWidth="2.2">
        {[...s.sinapses, ...s.trilhas].map((t) => (
          <path key={t.traco} d={t.traco} />
        ))}
      </g>
      <g fill="var(--musgo)">
        {s.sinapses.map(({ no: [cx, cy] }) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" />
        ))}
        {s.trilhas
          .filter((t) => t.tipo === "no")
          .map(({ fim: [cx, cy] }) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" />
          ))}
        <circle cx={s.semente[0]} cy={s.semente[1]} r="3.6" />
      </g>
      <circle cx="55.6" cy="13" r="3.1" fill="var(--igarape)" />
      <circle cx="55.6" cy="51" r="2.6" stroke="var(--musgo)" strokeWidth="2" />
    </Svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-papel", className)}>
      <LogoMark />
      <span className="font-heading text-lg leading-none font-semibold tracking-tight">
        cognita<span className="font-normal text-muted-foreground">labs</span>
      </span>
    </span>
  )
}
