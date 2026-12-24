import "server-only"
import { ErroApi } from "@/server/api"
import { exigirUsuario } from "@/server/sessao"
import type { Usuario } from "@/server/esquemas"

/** Resultado de toda Server Action: o componente mostra `erro` (e `campos`) sem precisar de try/catch. */
export type Resultado<T = void> = { ok: true; dados: T } | { ok: false; erro: string; campos?: Record<string, string> }

/**
 * Executa uma action autenticada. Cada action é uma entrada pública (POST), então o login é conferido aqui,
 * sempre, e não só por esconder o botão na tela (doc de Server Actions do Next, seção Security).
 */
export async function comUsuario<T>(
  fazer: (s: { usuario: Usuario; token: string }) => Promise<T>,
): Promise<Resultado<T>> {
  try {
    const sessao = await exigirUsuario()
    return { ok: true, dados: await fazer(sessao) }
  } catch (e) {
    return comoResultado(e)
  }
}

export function comoResultado(e: unknown): Resultado<never> {
  if (e instanceof ErroApi) return { ok: false, erro: e.message, campos: e.campos }
  // redirect() e notFound() do Next lançam erros de controle que precisam seguir adiante.
  if (e && typeof e === "object" && "digest" in e) throw e
  console.error(e)
  return { ok: false, erro: "Algo deu errado. Tente de novo em instantes." }
}
