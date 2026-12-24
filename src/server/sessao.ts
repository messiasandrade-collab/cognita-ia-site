import "server-only"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"
import { chamarApi, ErroApi } from "@/server/api"
import { config } from "@/server/config"
import { usuario as esquemaUsuario, type Usuario } from "@/server/esquemas"

// A sessão é o próprio token emitido pela API, guardado em cookie HttpOnly (fora do alcance do JavaScript).
// O Next não conhece o segredo do JWT: quem valida token, conta ativa e papel é a API (ADR 0010).
const COOKIE = "cognita_sessao"

export async function criarSessao(token: string, expiraEm: string) {
  const loja = await cookies()
  loja.set(COOKIE, token, {
    httpOnly: true,
    secure: config.producao,
    sameSite: "lax",
    path: "/",
    expires: new Date(expiraEm),
  })
}

export async function apagarSessao() {
  const loja = await cookies()
  loja.delete(COOKIE)
}

export async function tokenDaSessao() {
  const loja = await cookies()
  return loja.get(COOKIE)?.value
}

/** Usuário logado ou null. Memorizado por requisição (React cache): várias chamadas, uma ida à API. */
export const usuarioLogado = cache(async (): Promise<Usuario | null> => {
  const token = await tokenDaSessao()
  if (!token) return null
  try {
    return await chamarApi("/api/auth/eu", { token, esquema: esquemaUsuario })
  } catch (e) {
    if (e instanceof ErroApi && e.status === 401) return null
    throw e
  }
})

/** Para páginas: sem sessão, manda para o login do painel. */
export async function exigirUsuario(): Promise<{ usuario: Usuario; token: string }> {
  const usuario = await usuarioLogado()
  const token = await tokenDaSessao()
  if (!usuario || !token) redirect("/admin/entrar/")
  return { usuario, token }
}
