import {
  BookOpen,
  CalendarDays,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  Newspaper,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react"
import type { Papel } from "@/server/esquemas"

export type ItemNavegacao = {
  titulo: string
  href: string
  icone: LucideIcon
  /** Papéis que veem o item. Ausente = todos. A página confere de novo no servidor. */
  papeis?: Papel[]
}

export type GrupoNavegacao = { titulo: string; itens: ItemNavegacao[] }

/**
 * Navegação do painel: a sidebar e o breadcrumb leem daqui.
 * Seção nova = um item aqui + uma pasta em src/app/admin/(painel).
 */
export const navegacao: GrupoNavegacao[] = [
  {
    titulo: "Laboratório",
    itens: [
      { titulo: "Visão geral", href: "/admin", icone: LayoutDashboard },
      { titulo: "Envios", href: "/admin/envios", icone: Inbox },
    ],
  },
  {
    titulo: "Site",
    itens: [
      { titulo: "Projetos", href: "/admin/projetos", icone: FolderKanban },
      { titulo: "Novidades", href: "/admin/novidades", icone: Newspaper },
      { titulo: "Publicações", href: "/admin/publicacoes", icone: BookOpen },
      { titulo: "Eventos", href: "/admin/eventos", icone: CalendarDays },
      { titulo: "Página inicial", href: "/admin/pagina-inicial", icone: LayoutTemplate, papeis: ["ADMIN"] },
    ],
  },
  {
    titulo: "Equipe",
    itens: [
      { titulo: "Usuários", href: "/admin/usuarios", icone: Users, papeis: ["ADMIN"] },
      { titulo: "Minha conta", href: "/admin/conta", icone: UserRound },
    ],
  },
]

export function navegacaoPara(papel: Papel) {
  return navegacao
    .map((g) => ({ ...g, itens: g.itens.filter((i) => !i.papeis || i.papeis.includes(papel)) }))
    .filter((g) => g.itens.length > 0)
}

/** Item da página atual: o href mais longo que bate com o caminho (/admin não acende em /admin/envios). */
export function itemAtivo(caminho: string, grupos: GrupoNavegacao[] = navegacao) {
  const limpo = caminho.replace(/\/$/, "") || "/"
  return grupos
    .flatMap((g) => g.itens)
    .filter((i) => limpo === i.href || limpo.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]
}
