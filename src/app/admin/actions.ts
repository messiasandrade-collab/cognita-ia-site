"use server"

import { revalidatePath, updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { chamarApi } from "@/server/api"
import { comUsuario, comoResultado, type Resultado } from "@/server/acao"
import { TAGS } from "@/server/conteudo"
import { metadadosDoi, post, publicacao, sessao, usuario, type Papel } from "@/server/esquemas"
import { apagarSessao, criarSessao } from "@/server/sessao"

// Ações do painel. Todas rodam no servidor, falam com a API com o token do cookie HttpOnly
// e atualizam o cache das páginas públicas (updateTag) e do próprio painel (revalidatePath).

const PAINEL = "/admin"

// ---------- Sessão ----------

export async function entrar(_anterior: Resultado | null, form: FormData): Promise<Resultado> {
  try {
    const s = await chamarApi("/api/auth/login", {
      metodo: "POST",
      corpo: { email: String(form.get("email") ?? ""), senha: String(form.get("senha") ?? "") },
      esquema: sessao,
    })
    await criarSessao(s.token, s.expiraEm)
  } catch (e) {
    return comoResultado(e)
  }
  redirect(`${PAINEL}/`)
}

export async function sair() {
  await apagarSessao()
  redirect(`${PAINEL}/entrar/`)
}

// ---------- Novidades ----------

const dadosPost = z.object({
  titulo: z.string(),
  resumo: z.string(),
  corpo: z.string(),
  capaUrl: z.string(),
  tags: z.array(z.string()),
})
export type DadosPost = z.infer<typeof dadosPost>

export async function salvarPost(id: string | null, dados: DadosPost, publicar: boolean) {
  return comUsuario(async ({ token }) => {
    const corpo = dadosPost.parse(dados)
    const salvo = id
      ? await chamarApi(`/api/admin/posts/${id}`, { metodo: "PUT", corpo, token, esquema: post })
      : await chamarApi("/api/admin/posts", { metodo: "POST", corpo, token, esquema: post })
    if (publicar && salvo.status !== "PUBLICADO") {
      await chamarApi(`/api/admin/posts/${salvo.id}/publicar`, { metodo: "POST", token, esquema: post })
    }
    atualizarPosts()
    return salvo.id
  })
}

export async function mudarPost(id: string, acao: "publicar" | "despublicar" | "remover") {
  return comUsuario(async ({ token }) => {
    if (acao === "remover") await chamarApi(`/api/admin/posts/${id}`, { metodo: "DELETE", token })
    else await chamarApi(`/api/admin/posts/${id}/${acao}`, { metodo: "POST", token, esquema: post })
    atualizarPosts()
  })
}

function atualizarPosts() {
  updateTag(TAGS.posts)
  revalidatePath(PAINEL)
}

// ---------- Publicações ----------

export async function consultarDoi(doi: string) {
  return comUsuario(({ token }) =>
    chamarApi(`/api/admin/publicacoes/consulta?doi=${encodeURIComponent(doi)}`, { token, esquema: metadadosDoi }),
  )
}

const dadosPublicacao = z.object({
  doi: z.string(),
  titulo: z.string(),
  autores: z.array(z.string()),
  veiculo: z.string(),
  ano: z.number().nullable(),
  resumo: z.string(),
})
export type DadosPublicacao = z.infer<typeof dadosPublicacao>

export async function registrarPublicacao(dados: DadosPublicacao) {
  return comUsuario(async ({ token }) => {
    await chamarApi("/api/admin/publicacoes", {
      metodo: "POST",
      corpo: dadosPublicacao.parse(dados),
      token,
      esquema: publicacao,
    })
    updateTag(TAGS.publicacoes)
    revalidatePath(PAINEL)
  })
}

export async function removerPublicacao(id: string) {
  return comUsuario(async ({ token }) => {
    await chamarApi(`/api/admin/publicacoes/${id}`, { metodo: "DELETE", token })
    updateTag(TAGS.publicacoes)
    revalidatePath(PAINEL)
  })
}

// ---------- Usuários (a API recusa com 403 quem não é admin) ----------

export async function criarUsuario(dados: { nome: string; email: string; senha: string; papel: Papel }) {
  return comUsuario(async ({ token }) => {
    await chamarApi("/api/admin/usuarios", { metodo: "POST", corpo: dados, token, esquema: usuario })
    revalidatePath(PAINEL)
  })
}

export async function alterarUsuario(id: string, mudanca: { papel: Papel } | { ativo: boolean }) {
  return comUsuario(async ({ token }) => {
    if ("ativo" in mudanca) {
      await chamarApi(`/api/admin/usuarios/${id}/ativo`, { metodo: "PATCH", corpo: mudanca, token, esquema: usuario })
    } else {
      await chamarApi(`/api/admin/usuarios/${id}`, { metodo: "PUT", corpo: mudanca, token, esquema: usuario })
    }
    revalidatePath(PAINEL)
  })
}

export async function trocarSenha(novaSenha: string) {
  return comUsuario(({ token }) =>
    chamarApi("/api/auth/senha", { metodo: "PUT", corpo: { novaSenha }, token, esquema: usuario }).then(
      () => undefined,
    ),
  )
}
