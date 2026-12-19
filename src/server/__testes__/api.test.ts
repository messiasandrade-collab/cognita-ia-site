import { afterEach, describe, expect, it, vi } from "vitest"
import { z } from "zod"
import { chamarApi, ErroApi } from "@/server/api"

function respostaDaApi(status: number, corpo?: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(corpo === undefined ? null : JSON.stringify(corpo), { status })),
  )
}

describe("chamarApi", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("valida a resposta com o esquema", async () => {
    respostaDaApi(200, { nome: "Ana" })
    await expect(chamarApi("/x", { esquema: z.object({ nome: z.string() }) })).resolves.toEqual({ nome: "Ana" })
  })

  it("recusa resposta fora do contrato", async () => {
    respostaDaApi(200, { nome: 42 })
    vi.spyOn(console, "error").mockImplementation(() => {})
    await expect(chamarApi("/x", { esquema: z.object({ nome: z.string() }) })).rejects.toMatchObject({
      status: 502,
      codigo: "site.api-contrato",
    })
  })

  it("transforma problem+json em ErroApi com a mensagem da API", async () => {
    respostaDaApi(422, {
      status: 422,
      detail: "O título precisa ter letras ou números.",
      codigo: "post.titulo.sem-letras",
    })
    const erro = await chamarApi("/x").catch((e) => e)
    expect(erro).toBeInstanceOf(ErroApi)
    expect(erro).toMatchObject({
      status: 422,
      message: "O título precisa ter letras ou números.",
      codigo: "post.titulo.sem-letras",
    })
  })

  it("dá mensagem amigável quando a API está fora do ar", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")))
    await expect(chamarApi("/x")).rejects.toMatchObject({ status: 503, codigo: "site.api-indisponivel" })
  })

  it("avisa quando a API demora demais em vez de carregar para sempre", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("timeout", "TimeoutError")))
    await expect(chamarApi("/x")).rejects.toMatchObject({ status: 504, codigo: "site.api-lenta" })
  })

  it("envia o token só no cabeçalho e não usa cache em chamadas autenticadas", async () => {
    respostaDaApi(204)
    await chamarApi("/x", { token: "abc", cache: { segundos: 60, tags: ["posts"] } })
    const [, opcoes] = vi.mocked(fetch).mock.calls[0]
    expect(opcoes).toMatchObject({ cache: "no-store", headers: { Authorization: "Bearer abc" } })
  })
})
