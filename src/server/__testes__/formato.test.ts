import { describe, expect, it } from "vitest"
import { diaCurto } from "@/lib/formato"
import { comPadrao, destinos, textosPadrao } from "@/lib/pagina-inicial"

describe("diaCurto", () => {
  it("não volta um dia por causa do fuso de Manaus", () => {
    expect(diaCurto("2026-12-12")).toMatch(/^12 /)
  })
})

describe("textos da página inicial", () => {
  it("usa o padrão quando o texto personalizado está vazio ou ausente", () => {
    const t = comPadrao({ "hero.titulo": "  ", "chamada.titulo": "Bora?" })
    expect(t["hero.titulo"]).toBe(textosPadrao["hero.titulo"])
    expect(t["chamada.titulo"]).toBe("Bora?")
  })

  it("separa os destinos por vírgula", () => {
    expect(destinos(comPadrao({ "hero.destinos": "projetos., startups.,," }))).toEqual(["projetos.", "startups."])
  })
})
