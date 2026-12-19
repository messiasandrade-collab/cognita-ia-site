// O conteúdo do site mora nos arquivos .json desta pasta. Este arquivo só define os tipos
// e entrega os dados para as páginas. Quando existir uma API, basta trocar os imports
// abaixo por chamadas a ela, mantendo os mesmos tipos.

import siteJson from "./site.json"
import projetosJson from "./projetos.json"
import eventosJson from "./eventos.json"
import etapasJson from "./etapas.json"
import publicosJson from "./publicos.json"
import parceirosJson from "./parceiros.json"

export type Site = {
  nome: string
  url: string
  descricao: string
  enviarIdeia: string
  // Os envios do formulário chegam neste e-mail via FormSubmit (formsubmit.co).
  email: string
}

export type StatusProjeto = "em-desenvolvimento" | "comunidade-ativa" | "concluido"

export const statusLabel: Record<StatusProjeto, string> = {
  "em-desenvolvimento": "Em desenvolvimento",
  "comunidade-ativa": "Comunidade ativa",
  concluido: "Concluído",
}

export type Projeto = {
  slug: string
  nome: string
  subtitulo: string
  resumo: string
  status: StatusProjeto
  area: string
  destaque?: string
  tags: string[]
  // Cor de acento do projeto: um dos tokens da paleta.
  cor: "musgo" | "igarape" | "tucuma"
  imagem: { src: string; alt: string }
  // Fundo do topo da página do projeto. Sem ele, usa a imagem.
  capa?: string
  sobre: string[]
  frentes: { titulo: string; texto: string }[]
  links: { rotulo: string; href: string }[]
}

export type Evento = {
  titulo: string
  quando: string
  onde: string
  foto: { src: string; alt: string }
  // slug do projeto relacionado, para aparecer também na página dele
  projeto?: string
}

// pensamento: o que a pessoa da trilha pensa nesta etapa (nuvem acima dela)
export type Etapa = { curto: string; titulo: string; texto: string; pensamento: string }
export type Publico = { titulo: string; texto: string }
export type Parceiro = { nome: string; href?: string }

export const site: Site = siteJson
export const projetos = projetosJson as Projeto[]
// Galeria: o evento mais recente primeiro.
export const eventos: Evento[] = eventosJson
export const etapas: Etapa[] = etapasJson
export const publicos: Publico[] = publicosJson
export const parceiros: Parceiro[] = parceirosJson
