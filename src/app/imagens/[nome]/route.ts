import { config } from "@/server/config"

// Imagens enviadas pelo painel moram na API (volume do servidor). O banco guarda "/imagens/<nome>" e esta rota
// repassa para a API pela rede interna: o navegador nunca fala com a API e o endereço não muda com o domínio.
const NOME = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$/

export async function GET(_requisicao: Request, ctx: RouteContext<"/imagens/[nome]">) {
  const { nome } = await ctx.params
  if (!NOME.test(nome) || !config.apiUrl) return new Response(null, { status: 404 })

  const resposta = await fetch(`${config.apiUrl}/api/public/imagens/${nome}`, { cache: "no-store" }).catch(() => null)
  if (!resposta?.ok || !resposta.body) return new Response(null, { status: resposta?.status === 404 ? 404 : 502 })

  return new Response(resposta.body, {
    headers: {
      "Content-Type": resposta.headers.get("content-type") ?? "application/octet-stream",
      // O nome é único e nunca reaproveitado: navegador e Cloudflare podem guardar por um ano.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
