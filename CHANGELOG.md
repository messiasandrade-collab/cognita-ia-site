# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Corrigido

- Projeto ou novidade que não existe volta a responder 404 (o skeleton nessas páginas fazia sair 200).

### Alterado

- Desempenho e acessibilidade guiados por Lighthouse: removida a dependência de `motion/react` de todas as rotas públicas (substituída por Web Animations API, scroll passivo + `requestAnimationFrame` e CSS), eliminados os atrasos de opacidade no Hero (LCP/Speed Index), imagens servidas em AVIF/WebP com `imageSizes` e `sizes` ajustados, `content-visibility: auto` nas seções abaixo da dobra, aviso LGPD compacto para não competir com o LCP, e correções de contraste na palavra rotativa do Hero, ordem de cabeçalhos em `/novidades/` e rótulo acessível do logo (`A11y 100`).
- SEO técnico: `/sitemap.xml` dinâmico com projetos e novidades publicados (sem `/marca/`), `manifest.webmanifest`, `canonical`, Open Graph e Twitter Cards por página, `noindex` em `/marca/` e 404, links internos com barra final consistente e dados estruturados JSON-LD (`Organization`, `WebSite`, `BlogPosting`, `CreativeWork`, `CollectionPage`/`ScholarlyArticle` e `BreadcrumbList`).
- Eliminados waterfalls na página inicial (`UltimasNovidades` no `Promise.all` da Home) e em todas as telas do painel (validação de sessão em paralelo com os dados via `carregarComSessao`), deduplicação de leituras públicas com `React.cache()`, criação e publicação de novidade numa única chamada à API, `prefetch` no menu principal e `loading.tsx` nas rotas públicas dinâmicas.
- Imagens otimizadas em WebP também nas capas de `/projetos/[slug]` (trocando CSS `background-image` por `<Foto>` com `fetchpriority="high"`), capas de `/novidades/[slug]`, `CardPost` e miniaturas do painel (96w), com prioridade LCP ajustada no Hero (2 primeiros slides em alta prioridade, slides fora da tela em baixa e `Galeria` abaixo da dobra sem disputa).
- Painel abre na hora: as telas do menu são pré-carregadas por inteiro e, se o servidor demorar, o esqueleto da tela aparece no clique.
- Fotos do site e do painel saem em WebP no tamanho da tela; só as duas fontes do topo são pré-carregadas; quem comprime é o Caddy (zstd).
- Estatística de visita responde antes de gravar.
- Site no domínio definitivo: `cognita-ia.com` (produção) e `hml.cognita-ia.com` (homologação), na VM.
- Deploy pelo GitHub Actions com uma chave que só consegue publicar o site; a `main` publica em homologação e o botão "Promover para produção" leva para produção.
- Site passa a rodar como servidor Next (standalone) em Docker no Dokploy, com o Dockerfile oficial da Vercel (ADR 0001).
- Painel e páginas públicas sem chamadas à API no navegador: camada de dados em `src/server` (server-only, zod), Server Actions e sessão em cookie HttpOnly.
- `/novidades/[slug]` como rota real, com metadados para compartilhamento.

### Adicionado

- Testes: Vitest (camada de servidor) e Playwright (login, publicar, ver no site, apagar).
- Prettier com ordenação de classes do Tailwind, integrado ao ESLint; pipeline com lint, formato, testes, build, imagem multi-arch e deploy.

### Adicionado

- Painel `/admin` integrado à API do back-office: login, novidades em Markdown com prévia, publicações por DOI com busca no Crossref, usuários com papéis (admin e editor) e troca de senha.
- Páginas `/novidades`, `/novidades/ler` e `/publicacoes`, e as últimas novidades na página inicial.
- Aviso de privacidade (LGPD) sobre o armazenamento local.
- `NEXT_PUBLIC_API_URL` no build do GitHub Pages; sem ela, as partes dinâmicas ficam escondidas.

### Alterado

- Paleta Musgo editorial (verde da região) no lugar da Rio Negro: tokens `musgo`, `igarape` e `varzea`, logo, favicon, imagem de compartilhamento e PDF da marca.

### Adicionado

- Site reconstruído em Next.js (export estático) com Tailwind CSS 4, shadcn/ui e Motion.
- Identidade própria: logo, paleta "noite amazônica", tipografia e página `/marca` com o design system.
- Posicionamento como hub de inovação da Fametro: projetos, "Da ideia ao projeto", públicos, parceiros e chamada para envio de ideias.
- AWS Student Builder Group da Fametro como projeto parceiro.
- Página `/enviar` com formulário de ideia, projeto ou proposta de parceria, enviado por e-mail via FormSubmit.
- Cena de scroll "Da ideia ao projeto": planeta, órbita em C e cinco etapas.
- Cartões de projeto em grade bento com cor por projeto, temas e badge de prêmio.
- Paleta estendida com tucumã e açaí; tipografia com Instrument Sans e Instrument Serif.
- Deploy no GitHub Pages por GitHub Actions, com lint e build em todo pull request.
- Open Graph, sitemap e robots.

- Paleta Rio Negro (açaí, rio, tucumã, igapó) e modo claro com botão de lua e sol.
- Hero com a palavra "ideias" gigante e fotos reais dos projetos por dentro.
- Cena "Da ideia ao projeto" com uma pessoa caminhando numa trilha, no lugar da órbita.
- Página própria por projeto em `/projetos/<slug>`.
- Carrossel de eventos com Embla e efeito de escala.
- Logo animado no topo, em homenagem ao Luxo Jr. da Pixar.
- Conteúdo em arquivos JSON (`src/content/*.json`) até existir uma API.
- Hero "Traga a ideia. A gente constrói junto." com frase que se completa e faixa de fotos em carrossel.
- Nuvem de pensamento na caminhada e luz que cresce no fim da página.
- PDF da marca e do processo em `docs/marca/`.

### Alterado

- Página do Tupã Anhangá agora usa o modelo de página de projeto, mantendo o endereço `/tupa-anhanga.html`.
- Hub posicionado como aberto a qualquer pessoa, não só a estudantes da Fametro.
- A constelação do hero e a órbita do planeta foram substituídas após revisão do moodboard.
- Imagens que estavam em base64 dentro do HTML viraram arquivos em `public/img/`.

### Decisões

- Site escuro por padrão para dar o tom cinematográfico; contraste de texto verificado contra AA.
- Envio por e-mail (FormSubmit) em vez de issue pública, para ideias de startup não ficarem expostas.
- Inter substituído por Instrument Sans para fugir da cara de template.
- Texto revisado com as regras do unslop-ui (sem rótulos decorativos, legendas que narram a tela ou travessões).
