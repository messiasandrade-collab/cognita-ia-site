# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Adicionado
- Site reconstruído em Next.js (export estático) com Tailwind CSS 4, shadcn/ui e Motion.
- Identidade própria: logo, paleta "noite amazônica", tipografia e página `/marca` com o design system.
- Posicionamento como hub de inovação da Fametro: projetos, "Da ideia ao projeto", públicos, parceiros e chamada para envio de ideias.
- AWS Student Builder Group da Fametro como projeto parceiro.
- Formulário de envio de ideia via issue form do GitHub.
- Deploy no GitHub Pages por GitHub Actions, com lint e build em todo pull request.
- Open Graph, sitemap e robots.

### Alterado
- Página do Tupã Anhangá migrada para o novo visual, mantendo o endereço `/tupa-anhanga.html`.
- Imagens que estavam em base64 dentro do HTML viraram arquivos em `public/img/`.

### Decisões
- Site escuro por padrão para dar o tom cinematográfico; contraste de texto verificado contra AA.
- Envio de ideias começa por issue pública no GitHub (custo zero). Para ideias sensíveis, trocar `site.enviarIdeia` por um formulário privado.
