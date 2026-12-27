"use client"

import { useSyncExternalStore } from "react"

const CONSULTA = "(prefers-reduced-motion: reduce)"

function assinar(aoMudar: () => void) {
  const media = window.matchMedia(CONSULTA)
  media.addEventListener("change", aoMudar)
  return () => media.removeEventListener("change", aoMudar)
}

/** True quando o sistema pede menos movimento. No servidor retorna false para manter a hidratação estável. */
export function usePrefereMenosMovimento(): boolean {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(CONSULTA).matches,
    () => false,
  )
}
