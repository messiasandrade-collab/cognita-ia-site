"use client"

import { useState, useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"

const CHAVE = "cognita-privacidade"
const nada = () => () => {}

/** Aviso LGPD (ADR 0009 da API): o site não usa cookies de rastreamento, só armazenamento local. */
export function AvisoPrivacidade() {
  const jaViu = useSyncExternalStore(
    nada,
    () => localStorage.getItem(CHAVE) === "ok",
    () => true,
  )
  const [fechado, setFechado] = useState(false)
  if (jaViu || fechado) return null

  return (
    <div
      role="region"
      aria-label="Aviso de privacidade"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border bg-mata/95 p-5 shadow-lg backdrop-blur md:flex-row md:items-center"
    >
      <p className="text-sm text-muted-foreground">
        Este site não usa cookies de rastreamento. Guardamos no seu navegador só o tema escolhido e esta confirmação.
        Quem entra no painel recebe um cookie de sessão, necessário para o login.
      </p>
      <Button
        className="h-10 shrink-0 rounded-full px-5"
        onClick={() => {
          localStorage.setItem(CHAVE, "ok")
          setFechado(true)
        }}
      >
        Entendi
      </Button>
    </div>
  )
}
