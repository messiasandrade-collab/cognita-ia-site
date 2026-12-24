# Design system do Cognita Labs

## Conceito

**Musgo editorial.** O professor pediu verde para lembrar a nossa região. A paleta junta o verde-musgo da mata com a areia das praias de rio, num tom de revista científica que combina com artigos e DOIs. O site é escuro por padrão e tem modo claro (botão de lua e sol no topo).

Tom de voz: direto, em português simples, falando com qualquer pessoa que tenha uma ideia. O hub nasceu na Fametro, mas é aberto. Sem slogans vazios, sem rótulos decorativos, sem travessões. As regras de texto seguem o [unslop-ui](https://github.com/felipebasurto/unslop-ui).

## Logo

Uma órbita aberta em forma de C (o laboratório), a semente no centro (a ideia) e a faísca na ponta da órbita (o projeto saindo para o mundo).

- Componente: `LogoMark` e `Logo` em `src/components/brand/logo.tsx`
- No topo do site, `LogoAnimado` presta uma homenagem ao Luxo Jr. da Pixar: a faísca entra pulando, amassa o "i" de cognita ao pousar e vira o pingo dele. Roda uma vez por visita e de novo ao passar o mouse.
- Favicon: `src/app/icon.svg`
- Respiro mínimo: metade da altura do símbolo
- Wordmark: `cognita` em Bricolage Grotesque semibold + `labs` em peso regular e cor suave
- Versões: sobre noite (órbita papel), sobre papel (órbita noite), sobre urucum (órbita e semente em noite)

## Cores

| Token        | Uso                                    | Escuro    | Claro     |
| ------------ | -------------------------------------- | --------- | --------- |
| `--noite`    | Fundo                                  | `#14170f` | `#f3f0e4` |
| `--mata`     | Superfícies e cartões                  | `#1e2318` | `#e8e3d1` |
| `--papel`    | Texto principal                        | `#ece9dc` | `#262b1c` |
| `--musgo`    | Ações, destaque, foco                  | `#b5c96a` | `#4f6219` |
| `--igarape`  | Estado e dados                         | `#8fc5b5` | `#2e6f62` |
| `--tucuma`   | Prêmios                                | `#e6c06b` | igual     |
| `--varzea`   | Profundidade em ilustrações            | `#46552a` | `#8a9a5b` |
| `--jenipapo` | Linhas e divisórias                    | `#30362a` | `#d6cfb7` |
| `--tinta`    | Texto sobre cores claras (ex.: tucumã) | `#1c2014` | igual     |

O modo claro troca os valores em `html.claro`. A classe `.escuro` força o tema escuro num trecho, como no topo das páginas de projeto, que fica sobre uma foto.

As variáveis do shadcn/ui (`--background`, `--primary`, `--border`...) apontam para esses tokens, então todo componente novo já nasce na marca. No Tailwind: `bg-noite`, `text-musgo`, `border-igarape/40` etc.

Regras:

- Musgo só em ação (botões, links principais) e em um destaque por tela.
- Igarapé só para estado real vindo de dado (ex.: "Comunidade ativa").
- Menor contraste medido: igarapé sobre mata no tema claro, 4,58:1 (AA).
- Texto sobre tucumã usa `text-tinta`.

## Tipografia

| Família                  | Uso                              | Classe               |
| ------------------------ | -------------------------------- | -------------------- |
| Bricolage Grotesque      | Títulos                          | `font-heading`       |
| Instrument Sans          | Texto e interface                | `font-sans`          |
| Instrument Serif itálico | Uma palavra de destaque por tela | `font-acento italic` |
| JetBrains Mono           | Status, datas, dados             | `font-mono`          |

O Inter saiu por ser a fonte padrão de quase todo site gerado por IA. O serifado itálico é o toque cinematográfico: use em uma palavra, nunca em frases inteiras.

Títulos usam `text-wrap: balance` e tracking −0.02em. Pesos máximos: 600 (sem 800/900).

## Componentes

Base shadcn/ui (Radix) em `src/components/ui/`. Convenções do site:

- Botões: pílula (`rounded-full`), altura 44 a 48 px nas chamadas principais.
- Badge de status: contorno, `font-mono`, cor vinda do status do projeto em `site.ts`.
- Cartões de projeto em grade bento: o primeiro ocupa a largura toda, os seguintes dividem a linha com o cartão "O próximo pode ser o seu".
- Cada projeto tem uma cor de acento (`cor` em `site.ts`), usada no status e na borda ao passar o mouse.
- Prêmios usam badge tucumã sólido sobre a imagem. Temas do projeto usam pílulas neutras.
- Links de projeto abrem em nova aba.
- Cartões: `rounded-3xl`, borda de 1 px, sem faixa colorida na borda.

## Movimento

- Hero: a palavra "ideias" gigante com fotos reais dos projetos por dentro, que deslizam com a rolagem. É a única entrada animada da página.
- "Da ideia ao projeto": cena presa na tela em que uma pessoa caminha por uma trilha em subida, passa pelas cinco etapas e carrega uma luz que cresce até virar o projeto.
- Eventos: carrossel Embla. A foto do centro fica em tamanho cheio e as laterais diminuem conforme se afastam.
- Logo: pulo estilo Luxo Jr. descrito acima.
- Curva padrão: `--ease-cinema` = `cubic-bezier(0.22, 1, 0.36, 1)`.
- `prefers-reduced-motion`: tudo aparece no estado final, sem pulos nem escalas.
