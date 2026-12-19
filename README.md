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

| O que | Arquivo |
|---|---|
| Projetos (cards e página de cada um) | `src/content/projetos.json` |
| Eventos (carrossel e "Momentos" do projeto) | `src/content/eventos.json` |
| Etapas de "Da ideia ao projeto" | `src/content/etapas.json` |
| Públicos e parceiros | `src/content/publicos.json`, `src/content/parceiros.json` |
| Nome, URL, e-mail do formulário | `src/content/site.json` |
| Seções da página inicial | `src/components/sections/` |
| Cores, fontes e tokens | `src/app/globals.css` |
| Logo | `src/components/brand/` e `src/app/icon.svg` |

### Adicionar um projeto

1. Coloque a imagem em `public/img/` (1200 a 1600 px de largura, JPG).
2. Copie um item de `src/content/projetos.json`, troque os campos e escolha um `slug` único. A página `/projetos/<slug>` é criada sozinha.
3. Para fotos de eventos do projeto, adicione itens em `eventos.json` com `"projeto": "<slug>"`.
4. Abra um pull request. O build roda sozinho; ao entrar na `main`, o site é publicado.

## Back-office (novidades, publicações e painel)

O conteúdo dinâmico vem da API do back-office, em repositório separado (`cognita-labs-api`, Spring Boot). Com a variável de Actions `NEXT_PUBLIC_API_URL` definida (ex.: `https://api.cognita-ia.com`), o build passa a ter:

- `/novidades` e `/novidades/ler?slug=`: posts publicados pela equipe
- `/publicacoes`: artigos por DOI
- últimas novidades na página inicial e os dois links no menu
- `/admin`: painel com login (fora dos buscadores)

Sem a variável, essas partes ficam escondidas e o site funciona como antes. Para testar local:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080 npm run dev
```

Para rodar igual à produção (Nginx, 404 do Next):

```bash
docker build --build-arg NEXT_PUBLIC_API_URL=http://localhost:8080 -t cognita-site .
docker run -p 8090:8080 cognita-site
```

Código: `src/lib/api.ts` (cliente e tipos), `src/components/admin/` (painel), `src/components/conteudo/` (páginas públicas).

## Formulário de envio

A página `/enviar` manda ideias, projetos e propostas de parceria para o e-mail definido em `site.email` usando o [FormSubmit](https://formsubmit.co), sem servidor. No primeiro envio, o FormSubmit manda um e-mail de ativação para esse endereço: é preciso clicar em "Activate" uma vez. `/enviar?tipo=projeto` e `/enviar?tipo=parceria` já abrem com a opção marcada.

## Publicação

O workflow `.github/workflows/deploy.yml` faz lint e build em todo pull request e publica no GitHub Pages a cada push na `main`. O domínio fica em `public/CNAME`.

Configuração necessária uma única vez, por quem administra o repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Documentos

- [Design system](docs/DESIGN-SYSTEM.md)
- [Marca e processo (PDF)](docs/marca/cognita-labs-marca.pdf), gerado a partir de `docs/marca/marca.html`
- Versão visual do design system: [cognita-ia.com/marca](https://cognita-ia.com/marca) (fora do menu, para a equipe)
