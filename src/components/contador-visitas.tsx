"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { registrarVisita } from "@/app/estatisticas/actions"
import { EVENTO_CONSENTIMENTO, escolhaAtual, idVisitante } from "@/lib/consentimento"

/** Conta a página vista, só se a pessoa aceitou as estatísticas. O painel (/admin) não conta. */
export function ContadorVisitas() {
  const caminho = usePathname()
  const ultimo = useRef<string | null>(null)

  useEffect(() => {
    function contar() {
      if (escolhaAtual() !== "aceito" || caminho.startsWith("/admin") || ultimo.current === caminho) return
      ultimo.current = caminho
      const referencia =
        document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : undefined
      void registrarVisita({
        visitante: idVisitante(),
        caminho,
        referencia,
        celular: window.matchMedia("(max-width: 767px)").matches,
      })
    }
    contar()
    // Quem aceita agora já conta a página em que está.
    window.addEventListener(EVENTO_CONSENTIMENTO, contar)
    return () => window.removeEventListener(EVENTO_CONSENTIMENTO, contar)
  }, [caminho])

  return null
}
