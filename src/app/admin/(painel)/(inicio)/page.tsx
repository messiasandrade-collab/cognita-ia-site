import Link from "next/link"
import { z } from "zod"
import { GraficoVisitas, ListaContagem } from "@/components/admin/grafico-visitas"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { chamarApi } from "@/server/api"
import { envio, evento, pagina, post, publicacao, resumoMetricas } from "@/server/esquemas"
import { carregarComSessao } from "@/server/sessao"

export const metadata = { title: "Visão geral" }

function Indicador({
  titulo,
  valor,
  detalhe,
  href,
}: {
  titulo: string
  valor: string
  detalhe?: string
  href?: string
}) {
  const corpo = (
    <>
      <span className="text-sm text-muted-foreground">{titulo}</span>
      <span className="font-heading text-4xl font-semibold tabular-nums">{valor}</span>
      {detalhe && <span className="text-xs text-muted-foreground">{detalhe}</span>}
    </>
  )
  const classe = "flex h-full flex-col gap-1.5 rounded-2xl border bg-card p-6"
  return href ? (
    <Link href={href} className={`${classe} transition-colors hover:border-musgo/60`}>
      {corpo}
    </Link>
  ) : (
    <div className={classe}>{corpo}</div>
  )
}

export default async function VisaoGeral() {
  const {
    usuario: eu,
    dados: [envios, posts, publicacoes, eventos, metricas],
  } = await carregarComSessao((token) =>
    Promise.all([
      chamarApi("/api/admin/envios", { token, esquema: z.array(envio) }),
      chamarApi("/api/admin/posts?pagina=0&tamanho=1", { token, esquema: pagina(post) }),
      chamarApi("/api/admin/publicacoes", { token, esquema: z.array(publicacao) }),
      chamarApi("/api/admin/eventos", { token, esquema: z.array(evento) }),
      chamarApi("/api/admin/metricas?dias=30", { token, esquema: resumoMetricas }).catch(() => null),
    ]),
  )
  const escolhas = metricas ? metricas.aceitaram + metricas.recusaram : 0
  const taxa = escolhas ? Math.round((metricas!.aceitaram / escolhas) * 100) : null
  const numero = (n: number) => n.toLocaleString("pt-BR")

  return (
    <PaginaPainel titulo={`Olá, ${eu.nome.split(" ")[0]}`} descricao="O que está acontecendo no laboratório e no site.">
      <section aria-label="Conteúdo" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador
          titulo="Envios novos"
          valor={numero(envios.filter((e) => e.status === "NOVO").length)}
          detalhe={`${numero(envios.length)} no total`}
          href="/admin/envios/"
        />
        <Indicador titulo="Novidades" valor={numero(posts.total)} href="/admin/novidades/" />
        <Indicador titulo="Publicações" valor={numero(publicacoes.length)} href="/admin/publicacoes/" />
        <Indicador titulo="Eventos" valor={numero(eventos.length)} href="/admin/eventos/" />
      </section>

      <section aria-labelledby="acessos" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="acessos" className="text-xl font-semibold">
            Acessos ao site
          </h2>
          <p className="text-sm text-muted-foreground">
            Últimos 30 dias, só de quem aceitou as estatísticas no aviso de privacidade. Sem IP nem dados pessoais.
          </p>
        </div>
        {!metricas ? (
          <p className="text-muted-foreground">Não foi possível carregar as estatísticas agora.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Indicador titulo="Visitas" valor={numero(metricas.visitas)} detalhe="páginas vistas" />
              <Indicador titulo="Pessoas" valor={numero(metricas.visitantes)} detalhe="navegadores diferentes" />
              <Indicador
                titulo="Voltaram"
                valor={numero(metricas.voltaram)}
                detalhe={`${numero(metricas.visitantes - metricas.voltaram)} vieram uma vez só`}
              />
              <Indicador
                titulo="Aceitaram as estatísticas"
                valor={taxa === null ? "—" : `${taxa}%`}
                detalhe={`${numero(metricas.aceitaram)} aceitaram, ${numero(metricas.recusaram)} recusaram`}
              />
            </div>
            <GraficoVisitas resumo={metricas} />
            <div className="grid gap-4 lg:grid-cols-3">
              <ListaContagem titulo="Páginas mais vistas" itens={metricas.paginas} />
              <ListaContagem titulo="De onde vieram" itens={metricas.origens} />
              <ListaContagem titulo="Dispositivo" itens={metricas.dispositivos} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <ListaContagem titulo="Navegador" itens={metricas.navegadores} />
              <ListaContagem titulo="Sistema" itens={metricas.sistemas} />
            </div>
          </>
        )}
      </section>
    </PaginaPainel>
  )
}
