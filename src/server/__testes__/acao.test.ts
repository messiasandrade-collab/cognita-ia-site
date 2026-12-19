import { describe, expect, it, vi } from "vitest"

vi.mock("@/server/sessao", () => ({ exigirUsuario: vi.fn() }))

import { comoResultado, comUsuario } from "@/server/acao"
import { ErroApi } from "@/server/api"
import { exigirUsuario } from "@/server/sessao"

describe("resultado das Server Actions", () => {
  it("erro da API vira mensagem para a tela, com os campos", () => {
    expect(
      comoResultado(
        new ErroApi(400, "Confira os campos destacados.", "erro.validacao", { titulo: "Campo obrigatório." }),
      ),
    ).toEqual({
      ok: false,
      erro: "Confira os campos destacados.",
      campos: { titulo: "Campo obrigatório." },
    })
  })

  it("erro inesperado não vaza detalhes internos", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    expect(comoResultado(new Error("senha do banco no stack trace"))).toEqual({
      ok: false,
      erro: "Algo deu errado. Tente de novo em instantes.",
    })
  })

  it("redirect e notFound do Next seguem adiante", () => {
    const controle = Object.assign(new Error("NEXT_REDIRECT"), { digest: "NEXT_REDIRECT;/admin/entrar/" })
    expect(() => comoResultado(controle)).toThrow(controle)
  })

  it("toda action confere o login antes de agir", async () => {
    vi.mocked(exigirUsuario).mockResolvedValue({
      usuario: { id: "1", nome: "Ana", email: "a@x.com", papel: "EDITOR", ativo: true },
      token: "t",
    })
    const fazer = vi.fn().mockResolvedValue("feito")
    await expect(comUsuario(fazer)).resolves.toEqual({ ok: true, dados: "feito" })
    expect(exigirUsuario).toHaveBeenCalled()
    expect(fazer).toHaveBeenCalledWith(expect.objectContaining({ token: "t" }))
  })
})
