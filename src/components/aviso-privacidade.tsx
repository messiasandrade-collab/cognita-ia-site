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
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border bg-mata/95 p-5 shadow-lg backdrop-blur md:flex-row md:items-center"
    >
      <p className="text-sm text-muted-foreground">
        Podemos contar suas visitas de forma anônima (página vista, de onde você veio e se é celular ou computador) para
        entender o alcance do laboratório? Sem cookies de terceiros e sem guardar seu IP. O tema escolhido fica só no
        seu navegador, e quem entra no painel recebe um cookie de sessão para o login.
      </p>
      <div className="flex shrink-0 gap-2">
        <Button variant="outline" className="h-10 rounded-full bg-transparent px-4" onClick={() => escolher(false)}>
          Só o essencial
        </Button>
        <Button className="h-10 rounded-full px-5" onClick={() => escolher(true)}>
          Aceitar estatísticas
        </Button>
      </div>
    </div>
  )
}
