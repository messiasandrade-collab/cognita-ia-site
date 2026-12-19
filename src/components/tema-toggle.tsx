"use client"

import { useSyncExternalStore } from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

const raiz = () => document.documentElement

function assinar(avisar: () => void) {
  const obs = new MutationObserver(avisar)
  obs.observe(raiz(), { attributes: true, attributeFilter: ["class"] })
  return () => obs.disconnect()
}

// Script que roda no <head> antes da pintura, para o tema salvo não piscar.
export const scriptTema = `try{if(localStorage.getItem("tema")==="claro")document.documentElement.classList.add("claro")}catch(e){}`

export function TemaToggle() {
  const claro = useSyncExternalStore(
    assinar,
    () => raiz().classList.contains("claro"),
    () => false,
  )

  function alternar() {
    const novo = !claro
    raiz().classList.toggle("claro", novo)
    try {
      localStorage.setItem("tema", novo ? "claro" : "escuro")
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={claro ? "Mudar para o modo escuro" : "Mudar para o modo claro"}
      className="relative grid size-9 place-items-center overflow-hidden rounded-full border text-papel transition-colors hover:bg-secondary"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={claro ? "sol" : "lua"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid place-items-center"
        >
          {claro ? (
            <SunIcon className="size-4" aria-hidden="true" />
          ) : (
            <MoonIcon className="size-4" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
