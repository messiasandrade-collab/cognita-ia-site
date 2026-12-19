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
  afterEach(() => vi.unstubAllGlobals())

  it("valida a resposta com o esquema", async () => {
    respostaDaApi(200, { nome: "Ana" })
    await expect(chamarApi("/x", { esquema: z.object({ nome: z.string() }) })).resolves.toEqual({ nome: "Ana" })
  })

  it("recusa resposta fora do contrato", async () => {
    respostaDaApi(200, { nome: 42 })
    await expect(chamarApi("/x", { esquema: z.object({ nome: z.string() }) })).rejects.toBeInstanceOf(z.ZodError)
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
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")))
    await expect(chamarApi("/x")).rejects.toMatchObject({ status: 503, codigo: "site.api-indisponivel" })
  })

  it("envia o token só no cabeçalho e não usa cache em chamadas autenticadas", async () => {
    respostaDaApi(204)
    await chamarApi("/x", { token: "abc", cache: { segundos: 60, tags: ["posts"] } })
    const [, opcoes] = vi.mocked(fetch).mock.calls[0]
    expect(opcoes).toMatchObject({ cache: "no-store", headers: { Authorization: "Bearer abc" } })
  })
})
