"use client"

import { useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { registrarConsentimento } from "@/app/estatisticas/actions"
import { EVENTO_CONSENTIMENTO, escolhaAtual, salvarEscolha } from "@/lib/consentimento"

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO_CONSENTIMENTO, aoMudar)
  window.addEventListener("storage", aoMudar)
  return () => {
    window.removeEventListener(EVENTO_CONSENTIMENTO, aoMudar)
    window.removeEventListener("storage", aoMudar)
  }
}

/**
 * Aviso LGPD (ADR 0009 da API). Estatísticas de acesso só com aceite: página vista, de onde veio e se é
 * celular ou computador, com um id aleatório do navegador. Sem cookies de terceiros, sem IP, sem nome.
 */
export function AvisoPrivacidade() {
  const pendente = useSyncExternalStore(
    assinar,
    () => escolhaAtual() === null,
    () => false,
  )
  if (!pendente) return null

  function escolher(aceitou: boolean) {
    salvarEscolha(aceitou ? "aceito" : "recusado")
    void registrarConsentimento(aceitou)
  }

  return (
    <div
      role="region"
      aria-label="Aviso de privacidade"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border bg-mata/95 px-5 py-4 shadow-lg backdrop-blur md:flex-row md:items-center md:justify-between"
    >
      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Contamos visitas de forma anônima (sem cookies de terceiros nem IP) para medir o alcance do laboratório.
      </p>
      <div className="flex shrink-0 gap-2">
        <Button
          variant="outline"
          className="h-9 rounded-full bg-transparent px-4 text-xs sm:text-sm"
          onClick={() => escolher(false)}
        >
          Só o essencial
        </Button>
        <Button className="h-9 rounded-full px-4 text-xs sm:text-sm" onClick={() => escolher(true)}>
          Aceitar estatísticas
        </Button>
      </div>
    </div>
  )
}
