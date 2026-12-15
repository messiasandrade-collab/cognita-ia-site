# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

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

### Alterado
- Página do Tupã Anhangá migrada para o novo visual, mantendo o endereço `/tupa-anhanga.html`.
- Imagens que estavam em base64 dentro do HTML viraram arquivos em `public/img/`.

### Decisões
- Site escuro por padrão para dar o tom cinematográfico; contraste de texto verificado contra AA.
- Envio por e-mail (FormSubmit) em vez de issue pública, para ideias de startup não ficarem expostas.
- Inter substituído por Instrument Sans para fugir da cara de template.
- Texto revisado com as regras do unslop-ui (sem rótulos decorativos, legendas que narram a tela ou travessões).
