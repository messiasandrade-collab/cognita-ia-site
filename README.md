# Cognita Labs

Site do Cognita Labs, hub de inovação do Centro Universitário Fametro: vitrine de projetos e porta de entrada de ideias de estudantes, professores e parceiros do Inovatech. Publicado em [cognita-ia.com](https://cognita-ia.com).

Next.js (App Router, export estático), Tailwind CSS 4, shadcn/ui e Motion.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera ./out, o site estático publicado
npm run lint
```

## Onde editar

O conteúdo fica em arquivos JSON em `src/content/`. Enquanto não existe uma API, é só editar esses arquivos e abrir um pull request. `src/content/site.ts` tem os tipos de cada campo.

| O que                                       | Arquivo                                                   |
| ------------------------------------------- | --------------------------------------------------------- |
| Projetos (cards e página de cada um)        | `src/content/projetos.json`                               |
| Eventos (carrossel e "Momentos" do projeto) | `src/content/eventos.json`                                |
| Etapas de "Da ideia ao projeto"             | `src/content/etapas.json`                                 |
| Públicos e parceiros                        | `src/content/publicos.json`, `src/content/parceiros.json` |
| Nome, URL, e-mail do formulário             | `src/content/site.json`                                   |
| Seções da página inicial                    | `src/components/sections/`                                |
| Cores, fontes e tokens                      | `src/app/globals.css`                                     |
| Logo                                        | `src/components/brand/` e `src/app/icon.svg`              |

### Adicionar um projeto

1. Coloque a imagem em `public/img/` (1200 a 1600 px de largura, JPG).
2. Copie um item de `src/content/projetos.json`, troque os campos e escolha um `slug` único. A página `/projetos/<slug>` é criada sozinha.
3. Para fotos de eventos do projeto, adicione itens em `eventos.json` com `"projeto": "<slug>"`.
4. Abra um pull request. O build roda sozinho; ao entrar na `main`, o site é publicado.

## Arquitetura

Next.js com servidor (standalone, Docker oficial da Vercel) no Dokploy, ao lado da API Spring Boot. Detalhes em [docs/adr/0001](docs/adr/0001-next-com-servidor-e-server-actions.md).

- `src/server/`: camada de dados, só no servidor (`server-only`): configuração, cliente da API com zod, sessão em cookie HttpOnly, conteúdo público com cache.
- `src/app/admin/actions.ts`: Server Actions do painel.
- `src/app/novidades`, `src/app/publicacoes`: páginas públicas renderizadas no servidor.
- Nenhuma chamada à API sai do navegador.

## Rodar local

```bash
cp .env.example .env.local     # API_URL=http://localhost:8080
npm install
npm run dev                    # http://localhost:3000
```

## Qualidade

```bash
npm run lint          # ESLint
npm run format        # Prettier (ordena classes do Tailwind)
npm test              # Vitest (camada de servidor)
npm run test:e2e      # Playwright; precisa do site no ar e de E2E_EMAIL/E2E_SENHA de um usuário de teste
npm run verificar     # tudo o que o CI roda
```

## Docker

```bash
docker build -t cognita-site .
docker run -p 3000:3000 -e API_URL=http://host.docker.internal:8080 cognita-site
```

## Formulário de envio

A página `/enviar` manda ideias, projetos e propostas de parceria para o e-mail definido em `site.email` usando o [FormSubmit](https://formsubmit.co), sem servidor. No primeiro envio, o FormSubmit manda um e-mail de ativação para esse endereço: é preciso clicar em "Activate" uma vez. `/enviar?tipo=projeto` e `/enviar?tipo=parceria` já abrem com a opção marcada.

## Publicação

`.github/workflows/ci.yml`: em todo pull request roda lint, formato, testes e build; na `main` publica a imagem `ghcr.io/messiasandrade-collab/cognita-ia-site` (amd64 + arm64) e dispara o deploy no Dokploy (segredo `DOKPLOY_WEBHOOK_URL`). O `docker-compose.yml` é o que o Dokploy usa.

Até o DNS de `cognita-ia.com` apontar para a VM, o GitHub Pages continua servindo a última versão estática.

## Documentos

- [Design system](docs/DESIGN-SYSTEM.md)
- [Marca e processo (PDF)](docs/marca/cognita-labs-marca.pdf), gerado a partir de `docs/marca/marca.html`
- Versão visual do design system: [cognita-ia.com/marca](https://cognita-ia.com/marca) (fora do menu, para a equipe)
