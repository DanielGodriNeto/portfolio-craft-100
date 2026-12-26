# Estudo Visual Prático — 6 Benchmarks Reais para o `NEO-KOI v2`

> Análise prática baseada em inspeção real no navegador (`1440×900`) e 14 screenshots capturados em `pesquisa-v2/prints/`. Foco absoluto no que cada site **faz na prática** e **exatamente o que roubar para o `NEO-KOI v2`**.

---

## 1. Michel Thomaz (`https://mthomaz.com/`) — North Star de Direção de Arte

![mthomaz hero](prints/mthomaz-01-hero.png)
![mthomaz dark](prints/mthomaz-02-dark.png)
![mthomaz gombessa glass](prints/mthomaz-03-gombessa-glass.png)
![mthomaz rolex split](prints/mthomaz-04-rolex-split.png)

- **Primeiros 3s:** Entrada limpa em off-white quente (ou preto carvão no dark mode) com dock central flutuante de refração glassmórfica (`lg-refract`), manifesto de 3 linhas no topo e faixa horizontal de 4 cards verticais (`396×520px`) sangrando à direita.
- **Scroll & Transições:** Na home, o scroll vertical (`wheel`) é convertido em **translação horizontal infinita** (`translate3d` / `--travel`). Ao abrir um case, entra em **split-screen assimétrico** em sangria total, com capítulos `/01`–`/04` e rodapé *More projects* com tipografia monumental branca passando **atrás** dos cards.
- **Superfícies & Shaders:** Em *Gombessa*, um canvas de **vidro canelado (*ribbed glass*)** mantém a imagem velada até o cursor passar por cima, revelando-a oticamente.
- **O que roubar para o `NEO-KOI v2`:**
  1. **Dock central glassmórfico flutuante** (`backdrop-filter: blur(...)` + borda especular) que muda de estado conforme a seção.
  2. **Scroll horizontal de showcases** ou faixa cinematográfica em sangria na dobra inicial.
  3. **Efeito de vidro canelado / revelação óptica no cursor** sobre a arte/preview dos projetos.
  4. **Tipografia monumental passando atrás dos cards** no fechamento de seção.

---

## 2. Lusion (`https://lusion.co/`) — WebGL DOM-Synced & Micro-Tipografia

![lusion hero](prints/lusion-01-hero.png)
![lusion hover](prints/lusion-02-hover.png)

- **Primeiros 3s:** Preloader preto (`#000`) com contador `000 → 100` no canto inferior esquerdo + barra branca; ao abrir, revela primitivas 3D em Three.js (`r158`) dentro de um container escuro arredondado sobre fundo claro, com trilha fluida cromática seguindo o mouse e wordmark `LUSION` em `mix-blend-mode: exclusion`.
- **Scroll & Shaders:** Scroll virtual com lerp (`translate3d`). Os cards HTML estão vazios — toda a mídia é renderizada no `#canvas` Three.js sincronizado ao `boundingBox` do DOM, com **deformação de vértices (bend/skew shader)** proporcional à velocidade do scroll.
- **Hover & Tipografia:** No hover de *Porsche: Dream Machine*, a seta `→` desliza da esquerda e cada letra do título faz um **roll/slot tipográfico** (4 `<span>` empilhados por caractere), enquanto a linha de categorias faz **scramble de caracteres** antes de assentar.
- **O que roubar para o `NEO-KOI v2`:**
  1. **Preloader numérico `000 → 100`** com barra de progresso mínima.
  2. **Deformação/skew sutil nos cards** proporcional à velocidade do scroll.
  3. **Efeito roll/slot por letra no hover** dos títulos de projeto + **scramble** nas tags.

---

## 3. Igloo Inc. (`https://www.igloo.inc/`) — Atmosfera 3D, Telemetria & HUD

![igloo hero](prints/igloo-01-hero.png)
![igloo showcase](prints/igloo-02-showcase.png)

- **Primeiros 3s:** Preloader ASCII minimalista (`==---==+==`) sobre `#A0A5B1`, abrindo cena 3D em tela cheia com bloom intenso e partículas atmosféricas.
- **HUD & Telemetria:** Fonte `IBMPlexMono`, colchetes de seleção (`┌ LinkedIn ┐`), setas `<--- / --->`, e **overlay de telemetria dinâmica** com vértices conectados e contadores numéricos oscilando em tempo real.
- **Scroll & Transições:** Scroll virtual com amortecimento inercial guiando a câmera por um portal de anéis concêntricos até o showcase de partículas instanciadas; textos da HUD fazem **glitch/scramble caractere por caractere** ao sair.
- **O que roubar para o `NEO-KOI v2`:**
  1. **Telemetria viva em `JetBrains Mono`** (coordenadas, FPS/scroll, vértices) integrada ao visual Matrix/Japão.
  2. **Colchetes técnicos (`┌ ... ┐`)** e marcadores de canto nos cards e botões ativos.

---

## 4. Obys Agency (`https://obys.agency/`) — Grid Suíço & Dualidade P&B/Cor

![obys hero](prints/obys-01-hero.png)
![obys grid hover](prints/obys-02-grid-hover.png)

- **Primeiros 3s:** Preloader preto com contador à direita; ao concluir, o emblema `"O"` se parte ao meio formando dois colchetes `(   )` que enquadram o projeto ativo no centro da tela.
- **Modos de Visualização:** Alternância ao vivo entre **`Vertical`**, **`Horizontal`** e **`Grid`** (38 cards em grid assimétrico de 12 colunas).
- **Hover:** Apenas o projeto em foco dentro dos colchetes `(   )` fica em **cores plenas**; o resto permanece em escala de cinza/esmaecido. No modo `Grid`, o hover esvazia a célula deixando só uma moldura fina e projeta a imagem colorida no centro com título monumental no rodapé.
- **O que roubar para o `NEO-KOI v2`:**
  1. **Contraste P&B/esmaecido vs. cor plena apenas no foco** (perfeito para o tema Neo-Tokyo / Matrix).
  2. **Relógio ao vivo** no header (`CURITIBA HH:MM BRT`) + índice numérico dos projetos.

---

## 5. basement.studio (`https://basement.studio/`) — Dark Cirúrgico, Acento & Dual Mode

![basement hero](prints/basement-01-hero.png)
![basement hover](prints/basement-02-hover.png)

- **Primeiros 3s:** Fundo `#000` com acento laranja/vermelho cirúrgico (`● Online (3)`), seletor inferior **`HUMAN / MACHINE`** e cena 3D diorama do estúdio.
- **Showcases & Hover:** Grade editorial de 3 colunas separadas por linhas finas. No hover de *Vercel Ship*, surge um **cursor customizado textual `[View Project]`** e a mídia do card **alterna dinamicamente** para outro visual do projeto.
- **O que roubar para o `NEO-KOI v2`:**
  1. **Seletor flutuante `HUMAN / MACHINE`** (ou `NEO-TOKYO / MATRIX`) com estética de hardware/estúdio.
  2. **Cursor textual `[VIEW CASE]`** no hover dos projetos + troca dinâmica de preview.

---

## 6. Exo Ape (`https://www.exoape.com/`) — Mask Reveals & Scroll-Driven Scrub

![exoape hero](prints/exoape-01-hero.png)
![exoape work](prints/exoape-02-work.png)

- **Primeiros 3s:** Entrada por **mask reveal** (`.title-mask > .title-line`) com `<h1>` gigante dividido em 3 linhas (`Digital / Design / Experience`), onde apenas a primeira palavra aparece na dobra inicial guiando o olho para baixo.
- **Showcases & Scrub:** Grid assimétrico de 2 colunas com tamanhos e offsets distintos; cada card combina foto atmosférica + `<video loop>` embutido. Na seção *Work in motion*, `Play` e `Reel` convergem horizontalmente acoplados ao scroll enquanto o vídeo central escala (`0.25 → 0.46+`).
- **O que roubar para o `NEO-KOI v2`:**
  1. **Mask reveal por linha** nos títulos de entrada.
  2. **Tipografia acoplada ao scroll (scrub)** convergindo sobre um showcase central.

---

## 7. Tabela Comparativa & Plano de Adaptação para o `NEO-KOI v2`

| Dimensão | `mthomaz` | `Lusion` | `Igloo` | `Obys` | `basement` | `Exo Ape` | **Alvo `NEO-KOI v2`** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Entrada (0–3s)** | Dock + 4 cards | Contador `000→100` | ASCII `==---==` | `"O"` → `(   )` | Fade `#000` + 3D | Mask reveal 3 linhas | **Preloader `000→100` + `鯉` reveal** |
| **Scroll** | Horizontal infinito | Lerp + skew shader | Virtual 3D + DoF | Vertical/Horiz/Grid | Nativo + linhas | Scrub tipográfico | **Smooth scroll + skew + scrub** |
| **Tipografia** | `13.5vw–22vw` | Split + roll hover | `IBMPlexMono` HUD | Monumental + índice | Grotesca + tags | `<h1>` 3 linhas | **`Syne` 12vw+ + `JetBrains Mono`** |
| **Superfícies** | Vidro canelado + `lg-refract` | `mix-blend: exclusion` | Bloom + partículas | P&B vs Cor plena | `#000` + acento vivo | Foto + vídeo loop | **Glass dock + canvas Koi/Matrix + glow** |
| **Hover** | Revelação óptica | Seta + roll por letra | Colchetes `┌ ┐` | Foco colorido central | `[View Project]` + troca mídia | Loop contínuo | **`[INSPECT]` + roll por letra + troca visual** |
