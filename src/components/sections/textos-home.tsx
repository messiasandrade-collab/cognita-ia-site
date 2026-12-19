"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { destinos, type Textos } from "@/lib/pagina-inicial"

// Blocos de texto da página inicial. A home e a prévia do painel usam os mesmos componentes,
// então o que o admin vê ao editar é exatamente o que vai para o site.

function Linhas({ texto }: { texto: string }) {
  const linhas = texto.split("\n")
  return linhas.map((l, i) => (
    <span key={i}>
      {l}
      {i < linhas.length - 1 && <br />}
    </span>
  ))
}

function Destino({ lista, reduce }: { lista: string[]; reduce: boolean | null }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce || lista.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % lista.length), 2200)
    return () => clearInterval(t)
  }, [reduce, lista.length])
  const atual = lista[i % lista.length] ?? ""

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={atual}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 font-acento font-normal text-musgo italic"
        >
          {atual}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function TituloHero({ textos, reduce = null }: { textos: Textos; reduce?: boolean | null }) {
  const lista = destinos(textos)
  const frase = textos["hero.frase"]
  return (
    <>
      <h1 className="max-w-4xl text-5xl leading-[0.95] font-semibold sm:text-7xl md:text-8xl">
        <Linhas texto={textos["hero.titulo"]} />
      </h1>
      <p className="mt-6 font-heading text-2xl font-semibold md:text-4xl">
        <span className="sr-only">
          {frase} {lista.join(", ")}
        </span>
        <span aria-hidden="true">
          {frase} <Destino lista={lista} reduce={reduce} />
        </span>
      </p>
    </>
  )
}

export function DescricaoHero({ textos }: { textos: Textos }) {
  return <p className="max-w-xl text-lg text-muted-foreground">{textos["hero.descricao"]}</p>
}

export function TextoChamada({ textos }: { textos: Textos }) {
  return (
    <>
      <h2 className="text-5xl leading-[0.95] font-semibold md:text-7xl">
        <Linhas texto={textos["chamada.titulo"]} />
      </h2>
      <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">{textos["chamada.texto"]}</p>
    </>
  )
}
