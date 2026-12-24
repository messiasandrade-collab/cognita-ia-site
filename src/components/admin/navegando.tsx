"use client"

import { createContext, useContext, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { Esqueleto } from "@/components/admin/esqueletos"
import { cn } from "@/lib/utils"

// O menu avisa para onde a pessoa vai e a área de conteúdo mostra o esqueleto da tela, sem esperar o servidor.
// Tela já pré-carregada abre antes da ESPERA_MS e o esqueleto nem aparece (não pisca).
const ESPERA_MS = 120

const Contexto = createContext<{ destino: string | null; irPara: (href: string) => void }>({
  destino: null,
  irPara: () => {},
})

const limpo = (caminho: string) => caminho.replace(/\/$/, "")

export function NavegacaoPainel({ children }: { children: React.ReactNode }) {
  const caminho = usePathname()
  const [destino, setDestino] = useState<string | null>(null)
  const [anterior, setAnterior] = useState(caminho)
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Chegou (ou voltou pelo navegador): some o esqueleto no mesmo quadro em que a tela nova aparece.
  if (caminho !== anterior) {
    setAnterior(caminho)
    setDestino(null)
  }
  useEffect(() => () => clearTimeout(relogio.current), [caminho])

  function irPara(href: string) {
    clearTimeout(relogio.current)
    if (limpo(href) !== limpo(caminho)) relogio.current = setTimeout(() => setDestino(limpo(href)), ESPERA_MS)
  }

  return <Contexto value={{ destino, irPara }}>{children}</Contexto>
}

export function useIrPara() {
  return useContext(Contexto).irPara
}

/** Tela em que a pessoa está ou para onde está indo: o menu e o topo acompanham o clique, junto com o esqueleto. */
export function useTelaAtual() {
  const caminho = usePathname()
  return useContext(Contexto).destino ?? caminho
}

export function ConteudoPainel({ children }: { children: React.ReactNode }) {
  const { destino } = useContext(Contexto)
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto">
      {destino && <Esqueleto href={destino} />}
      <div className={cn("flex min-w-0 flex-1 flex-col", destino && "hidden")}>{children}</div>
    </div>
  )
}
