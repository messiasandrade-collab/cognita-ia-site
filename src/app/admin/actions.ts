"use server"

import { revalidatePath, updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { chamarApi, ErroApi } from "@/server/api"
import { comUsuario, comoResultado, type Resultado } from "@/server/acao"
import { TAGS } from "@/server/conteudo"
import {
  envio,
  evento,
  imagemEnviada,
  metadadosDoi,
  post,
  projeto,
  publicacao,
  sessao,
  statusEnvio,
  textosPagina,
  usuario,
  type Papel,
} from "@/server/esquemas"
import { CHAVES, LIMITES } from "@/lib/pagina-inicial"
import { apagarSessao, criarSessao } from "@/server/sessao"

// Ações do painel. Todas rodam no servidor, falam com a API com o token do cookie HttpOnly
// e atualizam o cache das páginas públicas (updateTag) e do próprio painel (revalidatePath).

const PAINEL = "/admin"

// ---------- Sessão ----------

/** O e-mail volta junto com o erro para o formulário não apagar o que a pessoa digitou. */
export type ResultadoLogin = Resultado & { email?: string }

export async function entrar(_anterior: ResultadoLogin | null, form: FormData): Promise<ResultadoLogin> {
  const email = String(form.get("email") ?? "").trim()
  try {
    const s = await chamarApi("/api/auth/login", {
      metodo: "POST",
      corpo: { email, senha: String(form.get("senha") ?? "") },
      esquema: sessao,
    })
    await criarSessao(s.token, s.expiraEm)
  } catch (e) {
    return { ...comoResultado(e), email }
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
    const corpo = { ...dadosPost.parse(dados), publicar }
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
  revalidatePath(PAINEL, "layout")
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
    revalidatePath(PAINEL, "layout")
  })
}

export async function removerPublicacao(id: string) {
  return comUsuario(async ({ token }) => {
    await chamarApi(`/api/admin/publicacoes/${id}`, { metodo: "DELETE", token })
    updateTag(TAGS.publicacoes)
    revalidatePath(PAINEL, "layout")
  })
}

// ---------- Usuários (a API recusa com 403 quem não é admin) ----------

export async function criarUsuario(dados: { nome: string; email: string; senha: string; papel: Papel }) {
  return comUsuario(async ({ token }) => {
    await chamarApi("/api/admin/usuarios", { metodo: "POST", corpo: dados, token, esquema: usuario })
    revalidatePath(PAINEL, "layout")
  })
}

const idUsuario = z.number().int().positive()

export async function alterarUsuario(idInformado: number, mudanca: { papel: Papel } | { ativo: boolean }) {
  return comUsuario(async ({ token }) => {
    const id = idUsuario.parse(idInformado)
    if ("ativo" in mudanca) {
      await chamarApi(`/api/admin/usuarios/${id}/ativo`, { metodo: "PATCH", corpo: mudanca, token, esquema: usuario })
    } else {
      await chamarApi(`/api/admin/usuarios/${id}`, { metodo: "PUT", corpo: mudanca, token, esquema: usuario })
    }
    revalidatePath(PAINEL, "layout")
  })
}

// URL https ou caminho de imagem enviada pelo painel ("/imagens/<uuid>.<ext>"); vazio volta ao Gravatar.
const fotoNova = z.union([
  z.url({ protocol: /^https$/ }),
  z.string().regex(/^\/imagens\/[0-9a-f-]{36}\.(png|jpg|gif|webp)$/),
  z.literal(""),
])

/** Foto da própria pessoa: URL do ImgBB, ou vazio para voltar ao Gravatar. */
export async function trocarFoto(url: string) {
  return comUsuario(async ({ token }) => {
    await chamarApi("/api/auth/foto", {
      metodo: "PUT",
      corpo: { fotoUrl: fotoNova.parse(url) },
      token,
      esquema: usuario,
    })
    revalidatePath(PAINEL, "layout")
  })
}

export async function trocarSenha(novaSenha: string) {
  return comUsuario(({ token }) =>
    chamarApi("/api/auth/senha", { metodo: "PUT", corpo: { novaSenha }, token, esquema: usuario }).then(
      () => undefined,
    ),
  )
}

// ---------- Envios do site (curadoria) ----------

const avaliacao = z.object({ id: z.uuid(), status: statusEnvio, nota: z.string().max(2000) })

export async function avaliarEnvio(dados: z.input<typeof avaliacao>) {
  return comUsuario(async ({ token }) => {
    const { id, ...corpo } = avaliacao.parse(dados)
    const salvo = await chamarApi(`/api/admin/envios/${id}`, { metodo: "PATCH", corpo, token, esquema: envio })
    revalidatePath(PAINEL, "layout")
    return salvo
  })
}

// ---------- Eventos ----------

const dadosEvento = z.object({
  titulo: z.string().trim().min(1).max(200),
  data: z.iso.date(),
  local: z.string().max(200),
  fotoUrl: z.string().max(500),
  fotoAlt: z.string().max(300),
  projetoSlug: z.string().max(100),
  publicado: z.boolean(),
})
export type DadosEvento = z.input<typeof dadosEvento>

function atualizarEventos() {
  updateTag(TAGS.eventos)
  revalidatePath("/")
  revalidatePath(PAINEL, "layout")
}

export async function salvarEvento(id: string | null, dados: DadosEvento) {
  return comUsuario(async ({ token }) => {
    const corpo = dadosEvento.parse(dados)
    const salvo = id
      ? await chamarApi(`/api/admin/eventos/${z.uuid().parse(id)}`, { metodo: "PUT", corpo, token, esquema: evento })
      : await chamarApi("/api/admin/eventos", { metodo: "POST", corpo, token, esquema: evento })
    atualizarEventos()
    return salvo
  })
}

export async function removerEvento(id: string) {
  return comUsuario(async ({ token }) => {
    await chamarApi(`/api/admin/eventos/${z.uuid().parse(id)}`, { metodo: "DELETE", token })
    atualizarEventos()
  })
}

// ---------- Imagens (ImgBB, via API) ----------

const LIMITE_IMAGEM = 5 * 1024 * 1024

/** Recebe o arquivo do formulário e repassa para a API, que valida e hospeda no ImgBB. Devolve a URL pública. */
export async function enviarImagem(form: FormData) {
  return comUsuario(async ({ token }) => {
    const arquivo = form.get("arquivo")
    if (!(arquivo instanceof File) || arquivo.size === 0) throw new ErroApi(400, "Escolha uma imagem para enviar.")
    if (arquivo.size > LIMITE_IMAGEM)
      throw new ErroApi(413, "A imagem passa de 5 MB. Reduza o tamanho e tente de novo.")
    const corpo = new FormData()
    corpo.append("arquivo", arquivo, arquivo.name)
    const { url } = await chamarApi("/api/admin/imagens", { metodo: "POST", corpo, token, esquema: imagemEnviada })
    return url
  })
}

// ---------- Página inicial (só admin; a API confere o papel) ----------

const textosEditados = z.object(
  Object.fromEntries(CHAVES.map((c) => [c, z.string().max(LIMITES[c])])) as Record<
    (typeof CHAVES)[number],
    z.ZodString
  >,
)

export async function salvarTextosPagina(textos: Record<string, string>) {
  return comUsuario(async ({ token }) => {
    const corpo = { textos: textosEditados.parse(textos) }
    const salvo = await chamarApi("/api/admin/pagina-inicial", { metodo: "PUT", corpo, token, esquema: textosPagina })
    updateTag(TAGS.paginaInicial)
    revalidatePath("/")
    return salvo.textos
  })
}

// ---------- Projetos ----------

const dadosProjeto = z.object({
  nome: z.string().trim().min(1).max(120),
  subtitulo: z.string().max(160),
  resumo: z.string().max(600),
  status: z.enum(["EM_DESENVOLVIMENTO", "COMUNIDADE_ATIVA", "CONCLUIDO"]),
  area: z.string().max(80),
  destaque: z.string().max(120),
  tags: z.array(z.string().max(40)).max(12),
  cor: z.enum(["musgo", "igarape", "tucuma"]),
  imagemUrl: z.string().max(500),
  imagemAlt: z.string().max(300),
  sobre: z.array(z.string().max(2000)).max(12),
  frentes: z.array(z.object({ titulo: z.string().max(120), texto: z.string().max(600) })).max(8),
  links: z.array(z.object({ rotulo: z.string().max(80), href: z.string().max(500) })).max(8),
  publicado: z.boolean(),
})
export type DadosProjeto = z.input<typeof dadosProjeto>

function atualizarProjetos() {
  updateTag(TAGS.projetos)
  revalidatePath("/")
  revalidatePath(PAINEL, "layout")
}

export async function salvarProjeto(id: string | null, dados: DadosProjeto) {
  return comUsuario(async ({ token }) => {
    const corpo = dadosProjeto.parse(dados)
    const salvo = id
      ? await chamarApi(`/api/admin/projetos/${z.uuid().parse(id)}`, { metodo: "PUT", corpo, token, esquema: projeto })
      : await chamarApi("/api/admin/projetos", { metodo: "POST", corpo, token, esquema: projeto })
    atualizarProjetos()
    return salvo
  })
}

/** Atalho do formulário de evento: cria o projeto como rascunho, só com o nome, e devolve o endereço. */
export async function criarRascunhoProjeto(nome: string) {
  return comUsuario(async ({ token }) => {
    const corpo = { nome: z.string().trim().min(1).max(120).parse(nome) }
    const salvo = await chamarApi("/api/admin/projetos/rascunho", { metodo: "POST", corpo, token, esquema: projeto })
    revalidatePath(PAINEL, "layout")
    return { slug: salvo.slug, nome: salvo.nome }
  })
}

export async function removerProjeto(id: string) {
  return comUsuario(async ({ token }) => {
    await chamarApi(`/api/admin/projetos/${z.uuid().parse(id)}`, { metodo: "DELETE", token })
    atualizarProjetos()
  })
}
