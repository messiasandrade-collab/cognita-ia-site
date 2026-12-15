// Conteúdo do site em um só lugar. Para publicar um projeto novo, adicione um item em `projetos`.

export const site = {
  nome: "Cognita Labs",
  url: "https://cognita-ia.com",
  descricao:
    "Hub de inovação da Fametro, em Manaus. Estudantes, professores e parceiros do Inovatech transformam ideias em protótipos, pesquisas e startups.",
  enviarIdeia: "/enviar",
  // Os envios do formulário chegam neste e-mail via FormSubmit (formsubmit.co).
  email: "Messias.andrade@cognita-ia.com",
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
  resumo: string
  status: StatusProjeto
  area: string
  destaque?: string
  tags: string[]
  // Cor de acento do projeto: um dos tokens da paleta.
  cor: "urucum" | "rio" | "tucuma" | "acai"
  imagem: { src: string; alt: string }
  href: string
  externo?: boolean
  acao: string
}

export const projetos: Projeto[] = [
  {
    slug: "tupa-anhanga",
    nome: "Tupã Anhangá",
    resumo:
      "Plataforma aberta de inteligência ambiental que une satélites, IA e comunidades da floresta para detectar queimadas e desmatamento na Amazônia Legal.",
    status: "em-desenvolvimento",
    area: "IA ambiental",
    destaque: "2º lugar no Desafio Bemol",
    tags: ["Satélites", "IA no navegador", "Ciência cidadã"],
    cor: "urucum",
    imagem: {
      src: "/img/tupa-equipe-bemol.jpg",
      alt: "Equipe do Tupã Anhangá com o troféu de 2º lugar no Desafio Bemol",
    },
    href: "/tupa-anhanga",
    acao: "Conhecer o Tupã Anhangá",
  },
  {
    slug: "aws-sbg-fametro",
    nome: "AWS Student Builder Group da Fametro",
    resumo:
      "Comunidade de estudantes que aprendem nuvem e inteligência artificial construindo, com encontros práticos e gratuitos junto às comunidades de tecnologia de Manaus.",
    status: "comunidade-ativa",
    area: "Nuvem e comunidade",
    tags: ["AWS", "Certificações", "Encontros gratuitos"],
    cor: "rio",
    imagem: {
      src: "/img/aws-sbg-auditorio.jpg",
      alt: "Auditório da Fametro lotado na primeira apresentação do AWS Student Builder Group",
    },
    href: "https://www.fabiobrasileiro.me/aws-sbg-fametro/",
    externo: true,
    acao: "Visitar o site do grupo",
  },
]

export const etapas = [
  {
    curto: "Ideia",
    titulo: "A ideia",
    texto: "Tudo começa com um problema que incomoda você. Conte qual é e para quem. Um parágrafo basta.",
  },
  {
    curto: "Orientação",
    titulo: "Orientação",
    texto: "Um professor do laboratório avalia a ideia com você e define o primeiro passo.",
  },
  {
    curto: "Equipe",
    titulo: "Equipe",
    texto: "Você encontra colegas de outros cursos e períodos para formar o time do projeto.",
  },
  {
    curto: "Protótipo",
    titulo: "Protótipo",
    texto: "O time constrói a primeira versão com apoio do laboratório e das comunidades parceiras.",
  },
  {
    curto: "Projeto",
    titulo: "Projeto no mundo",
    texto: "O projeto é apresentado no Inovatech Fametro, entra nesta vitrine e pode virar pesquisa ou startup.",
  },
]

export const publicos = [
  {
    titulo: "Estudantes",
    texto:
      "Tem uma ideia que não cabe na grade da disciplina? Traga para o laboratório e transforme em portfólio, pesquisa ou startup.",
  },
  {
    titulo: "Professores",
    texto:
      "Oriente projetos, proponha desafios de pesquisa e leve trabalhos de sala de aula para fora da faculdade.",
  },
  {
    titulo: "Empresas e parceiros",
    texto:
      "Proponha problemas reais, apoie equipes e acompanhe de perto os talentos que saem da Fametro.",
  },
]

export const parceiros = [
  { nome: "Centro Universitário Fametro", href: "https://www.fametro.edu.br/" },
  { nome: "Inovatech Fametro" },
  {
    nome: "AWS Student Builder Group da Fametro",
    href: "https://www.fabiobrasileiro.me/aws-sbg-fametro/",
  },
]
