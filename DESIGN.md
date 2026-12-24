---
name: Cowcular
description: Finanças compartilhadas da casa, à mesa da cozinha.
colors:
  amber: "#E8A23D"
  amber-deep: "#C07F1E"
  amber-soft: "#F2CB86"
  on-amber: "#3A2A08"
  teal: "#3FA7A0"
  teal-deep: "#2E8079"
  coral: "#C2603F"
  bg: "#FBF7F0"
  surface: "#FFFFFF"
  surface-alt: "#F6F1E8"
  surface-2: "#EFE8DB"
  line: "#EBE3D6"
  line-strong: "#998A6E"
  ink: "#2A241B"
  ink-soft: "#6F6757"
  ink-faint: "#766E60"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    letterSpacing: "-0.01em"
  section:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "15px"
    fontWeight: 750
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "14px"
    fontWeight: 600
  body-sm:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "13.5px"
    fontWeight: 650
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "13px"
    fontWeight: 600
  overline:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    letterSpacing: "0.06em"
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11.5px"
    letterSpacing: "0.04em"
rounded:
  chip: "8px"
  control: "11px"
  row: "13px"
  card: "18px"
  modal: "20px"
  full: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  section: "32px"
  gutter: "32px"
  gutter-mobile: "16px"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.on-amber}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-disabled:
    backgroundColor: "{colors.amber-soft}"
    textColor: "{colors.on-amber}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-danger:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  segmented-control:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.control}"
    padding: "3px"
  list-row:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.row}"
    padding: "12px 16px"
  group-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "20px"
  nav-item-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
---

# Design System: Cowcular

## Overview

**Creative North Star: "A mesa da cozinha"**

O Cowcular é o lugar onde o casal senta para acertar as contas. O fundo é creme, as superfícies são brancas como papel sobre a mesa e o âmbar marca o próximo passo. É doméstico e claro, nunca institucional.

A calma vem da ordem: título, seção, linha, valor. Uma pessoa deve encontrar o que precisa pagar ou confirmar sem atravessar uma tabela. A logo é o sino; a vaca aparece nas telas vazias e no convite, e sai de cena quando o assunto é dinheiro.

O sistema rejeita quatro aparências: app de banco, planilha densa, painel SaaS genérico e app infantil.

**Key Characteristics:**

- Neutros quentes, sem cinza puro.
- Âmbar para agir; verde-azulado para o que está resolvido ou pertence ao Lar; coral para dívida, vencimento e erro.
- Títulos com personalidade (Bricolage Grotesque) e dados em uma fonte discreta (Hanken Grotesk).
- Cantos arredondados e bordas finas, com pouca sombra.
- Apenas tema claro.

## Colors

Paleta quente de cozinha: creme, âmbar de mel, verde-azulado e barro.

### Primary

- **Âmbar** (#E8A23D): fundo da ação principal. O texto sobre ele é sempre marrom-escuro (#3A2A08).
- **Âmbar profundo** (#C07F1E): ícones, contorno de foco e item ativo da navegação móvel.
- **Âmbar suave** (#F2CB86): ação principal desabilitada ou em andamento.

### Secondary

- **Verde-azulado** (#3FA7A0) e **Verde-azulado profundo** (#2E8079): valores a receber, itens quitados e etiqueta de Lar. Para texto, use o tom profundo.

### Tertiary

- **Coral** (#C2603F): valor a pagar, vencimento próximo, erro, exclusão e contador de pendências.

### Neutral

- **Creme** (#FBF7F0): fundo da página.
- **Branco** (#FFFFFF): cartões, linhas, campos e modais.
- **Creme de navegação** (#F6F1E8): barra lateral, barra inferior e fundo de ícones.
- **Creme escuro** (#EFE8DB): trilhos de controles segmentados, contadores e carregamento.
- **Linha** (#EBE3D6): bordas de cartões e divisores. **Linha forte** (#998A6E): bordas de campos e botões secundários.
- **Verde-azulado apagado** (#5A8B85, `--teal-muted`): só como oitava cor de gráfico.
- **Tinta** (#2A241B), **Tinta suave** (#6F6757) e **Tinta tênue** (#766E60): texto principal, de apoio e de metadados.
- **Sobre âmbar** (#3A2A08, `--on-amber`) e **sobre cor** (#FFFFFF, `--on-accent`): texto e ícones em cima de âmbar cheio e de verde-azulado ou coral cheios.

### Derivadas

Calculadas a partir das cores base em `globals.css`; mudar a base muda todas.

- **`-wash`** (âmbar 7%): fundo de área destacada.
- **`-tint`** (âmbar e verde-azulado 14%, coral e tinta 10%): fundo de selo, ícone e botão suave.
- **`-line`** (âmbar 25%, verde-azulado e coral 30%): borda de área colorida.
- **`-disabled`** (verde-azulado e coral 50%): botão cheio ocupado. O âmbar usa `--amber-soft`.
- **`--overlay`** (tinta 45%): fundo atrás de modal.

### Named Rules

**The Amber Acts Rule.** Fundo âmbar cheio significa "faça isto". Não use para decorar nem para indicar estado.

**The Status in Words Rule.** Cor de estado vem sempre acompanhada de texto ou ícone. Fundos de estado usam o token `-tint` ou `-wash` da própria cor.

**The Small Text Rule.** Contraste sobre branco: âmbar profundo 3,34:1, verde-azulado 2,90:1, coral 4,17:1. Nenhum dos três atinge 4,5:1; em texto pequeno novo, use a família Tinta e deixe a cor para o ícone. O código atual ainda usa essas cores em textos pequenos.

## Typography

**Display Font:** Bricolage Grotesque (sans-serif)
**Body Font:** Hanken Grotesk (sans-serif)
**Label/Mono Font:** JetBrains Mono, apenas em códigos de grupo

A fonte de títulos dá o sotaque da marca; a de texto fica neutra para números e listas.

### Hierarchy

- **Display** (800, 28px, 1): números em destaque.
- **Headline** (800, 25px, -0.02em): título da página, um por tela.
- **Title** (800, 20px, -0.01em): título de modal.
- **Section** (750, 15px): título de seção.
- **Body** (600, 14px): linhas de lista, campos e botões.
- **Body small** (650, 13.5px): texto secundário de linhas e botões compactos.
- **Label** (600, 13px): rótulo de campo.
- **Overline** (700, 11.5px, 0.06em, maiúsculas): nome de agrupamento dentro de uma lista.

O código usa cerca de 20 tamanhos entre 10px e 44px. Os papéis acima são os recorrentes; prefira-os a criar um valor intermediário.

## Layout

- **Computador:** barra lateral fixa de 260px e área de conteúdo com rolagem própria.
- **Até 768px:** a barra lateral some e entra a barra inferior de 68px, com cinco itens. O respiro lateral cai de 32px para 16px (`--gutter`).
- **Página:** cabeçalho fixo no topo com título, apoio e ação principal; conteúdo em coluna, com 32px entre seções.
- **Ritmo:** 6px entre linhas de lista, 10 a 14px dentro de componentes e 16px entre cartões.
- **Grade de grupos:** `repeat(auto-fill, minmax(280px, 1fr))`.
- **Modal:** largura máxima `clamp(480px, 38vw, 640px)`.

Todo conteúdo rolável reserva `--bottom-nav-h` no final para não ficar atrás da barra inferior.

## Elevation & Depth

O sistema é quase plano. A profundidade vem do contraste entre creme e branco e das bordas finas. As sombras são marrons (`rgba(40,30,10,…)`), nunca pretas.

### Shadow Vocabulary

- **Selecionado** (`--shadow-raised`): opção ativa em controle segmentado e item ativo da navegação.
- **Cartão sob o cursor** (`--shadow-card-hover`): cartão de grupo, junto de uma subida de 2px.
- **Painel** (`--shadow-panel`): painéis de conteúdo em repouso.
- **Modal** (`--shadow-modal`): janelas sobre fundo escurecido a 45% e desfocado.

### Named Rules

**The Paper on the Table Rule.** Linhas de lista não têm sombra. Só o que está selecionado, sob o cursor ou acima da página se levanta.

## Shapes

O raio cresce com o tamanho do objeto: etiqueta (8px), campo e botão (11px), linha de lista (12 a 13px), cartão (16 a 18px) e modal (20px). Avatares e ícones de estado são círculos. Bordas têm 1px; botões secundários, 1,5px. A borda tracejada indica um lugar vazio a preencher, como "Novo grupo".

## Components

### Buttons

Macios e diretos: reagem ao toque sem espetáculo.

- **Primary:** fundo âmbar, texto #3A2A08, peso 680, raio de 11px, 10px 16px.
- **Secondary:** fundo transparente com borda de 1,5px em Linha forte.
- **Danger:** fundo coral com texto branco, só para encerrar ou excluir.
- **Hover / Active:** escurece para 96% de brilho; ao pressionar, 92% e escala de 0,97.
- **Focus:** contorno de 2px em âmbar profundo, com 2px de afastamento.
- **Disabled:** âmbar suave e texto de andamento, como "Criando...".

### Chips

Etiquetas de 11,5px, peso 650, raio de 8px e 3px 9px. Lar usa verde-azulado a 16%; Grupo Avulso, âmbar a 14%. O contador neutro usa Creme escuro.

### Cards / Containers

- **Cartão de grupo:** raio de 18px, 20px de espaço interno, ícone em quadro de 48px. No cursor, sobe 2px e a borda escurece.
- **Painel:** branco, borda em Linha e raio de 18px.

### Inputs / Fields

Fundo branco, borda de 1px em Linha forte, raio de 11px, 10px 14px. O rótulo fica sempre visível acima do campo. O foco usa o contorno padrão. O erro de formulário aparece em uma faixa coral a 10%, acima dos campos.

### Navigation

- **Computador:** item de 14,5px; o ativo ganha fundo branco, peso 700 e sombra leve. Grupos ficam em uma lista própria.
- **Celular:** cinco itens com ícone de 21px e rótulo de 10,5px; o ativo fica em âmbar profundo.
- **Pendências:** contador coral com número branco.

### Segmented Control

Trilho em Creme escuro com 3px de espaço interno; a opção ativa vira um cartão branco. Para duas ou três escolhas exclusivas.

### Linha de repasse

Componente característico: ícone de direção em círculo tingido, frase com verbo e pessoa ("Pagar para Bruno"), mês e valor à direita. Coral para pagar, âmbar para confirmar.

## Do's and Don'ts

### Do:

- **Do** usar os tokens de `src/app/globals.css` em vez de escrever hexadecimais ou `rgba` nas telas.
- **Do** manter uma única ação âmbar cheia por contexto.
- **Do** escrever a direção do dinheiro em palavras: "Pagar para", "Confirmar recebimento de".
- **Do** respeitar `prefers-reduced-motion` e manter o contorno de foco visível.
- **Do** reservar a vaca para telas vazias e convite; a logo é o sino.

### Don't:

- **Don't** parecer um app de banco: nada de azul corporativo ou tom institucional.
- **Don't** montar uma planilha densa; prefira linhas com uma frase e um valor.
- **Don't** cair no painel SaaS genérico: sem degradês nem métricas decorativas.
- **Don't** infantilizar: sem mascote ou piada junto de dívida, cobrança ou erro.
- **Don't** usar preto puro, cinza frio ou sombra preta.
- **Don't** usar coral para enfeite; ele significa dívida, vencimento ou erro.
