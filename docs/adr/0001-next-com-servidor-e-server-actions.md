# 1. Next.js com servidor no Dokploy, Server Actions e camada de dados no servidor

Data: 2026-12-19 · Status: aceita (substitui o export estático no GitHub Pages)

## Contexto

O site era exportado como HTML estático para o GitHub Pages, e o painel chamava a API direto do navegador, com o token no `sessionStorage`. A decisão do projeto é que o Next faça tudo **do lado do servidor**: Server Actions genéricas que chamam a API, nada de requisições do navegador para a API.

O GitHub Pages só serve arquivos estáticos e não executa Server Actions.

## Decisão

- **Hospedagem:** Next em `output: "standalone"`, imagem Docker baseada no Dockerfile oficial da Vercel (`examples/with-docker`), no Dokploy da VM Oracle, ao lado da API.
- **Camada de dados (`src/server/`)**, com `import "server-only"`, como recomenda o guia de Data Security do Next:
  - `config.ts`: único lugar que lê `process.env` (`API_URL` em tempo de execução).
  - `api.ts`: cliente HTTP único; valida toda resposta com **zod** e converte problem+json em `ErroApi`.
  - `sessao.ts`: o token da API fica em **cookie `HttpOnly`, `Secure`, `SameSite=Lax`**. O Next não conhece o segredo do JWT: confere a sessão perguntando à API (`/api/auth/eu`), memorizado por requisição com `React.cache`.
  - `conteudo.ts`: dados públicos com cache do Next por tags (`posts`, `publicacoes`).
  - `acao.ts`: `comUsuario()` confere o login em **toda** action (cada action é um POST público) e devolve `Resultado` (`ok` ou `erro` + `campos`).
- **Server Actions** em `src/app/admin/actions.ts`, invalidando o site com `updateTag` e o painel com `revalidatePath`.
- **Páginas públicas como Server Components** (melhor SEO): `/novidades`, `/novidades/[slug]`, `/publicacoes`, últimas novidades na home.
- **Painel**: `/admin` (Server Component) busca os dados no servidor; os formulários só chamam actions.
- TanStack Query não entrou: com Server Actions + revalidação, o próprio Next mantém a tela atualizada. Entra se surgir tela com muita interação no cliente.

## Consequências

- Token fora do alcance de JavaScript (XSS não rouba sessão).
- Publicou, o site atualiza na hora (`updateTag`).
- O domínio `cognita-ia.com` passa a apontar para a VM; o GitHub Pages fica só até a troca de DNS.
- Em produção, `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` precisa ser fixa (doc de self-hosting).
