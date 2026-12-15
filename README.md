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

| O que | Arquivo |
|---|---|
| Projetos, etapas, públicos, parceiros, link de envio de ideia | `src/content/site.ts` |
| Página inicial (seções) | `src/components/sections/` |
| Página do Tupã Anhangá | `src/app/tupa-anhanga/page.tsx` |
| Cores, fontes e tokens | `src/app/globals.css` |
| Logo | `src/components/brand/logo.tsx` e `src/app/icon.svg` |
| Formulário de ideia | `.github/ISSUE_TEMPLATE/ideia.yml` |

### Adicionar um projeto

1. Coloque a imagem em `public/img/` (de preferência 1200 px de largura, JPG).
2. Adicione um item em `projetos` dentro de `src/content/site.ts`.
3. Abra um pull request. O build roda sozinho; ao entrar na `main`, o site é publicado.

## Publicação

O workflow `.github/workflows/deploy.yml` faz lint e build em todo pull request e publica no GitHub Pages a cada push na `main`. O domínio fica em `public/CNAME`.

Configuração necessária uma única vez, por quem administra o repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Documentos

- [Design system](docs/DESIGN-SYSTEM.md)
- Versão visual do design system no próprio site: [cognita-ia.com/marca](https://cognita-ia.com/marca)
