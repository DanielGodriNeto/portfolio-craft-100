# Reverse Engineering Literal — #04 Obys Agency

**URL:** https://obys.agency/  
**Viewport capturado:** `1440×900` (`--action load --motion 2000`)  
**Data da captura:** `2026-12-26T19:16:56.582Z`

---

## 1. Evidências Visuais

- **Screenshot (`1440×900`):** [04-obys-shot.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/04-obys-shot.png)
- **Filmstrip (`motion 2000ms`):** [04-obys-filmstrip.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/04-obys-filmstrip.png)
- **Blueprint bruto:** `.replica/obys/ref/blueprint.md`

### O que se vê na 1ª dobra (`shot.png`)
- **Preloader / Entrada:** Fundo branco limpo com colchetes/parênteses gráficos pretos `[` `]` centralizados envolvendo a coluna vertical de thumbnails dos projetos (`Source Unknown` visível no centro, com `126×157` / `184×184` empilhados).
- **Estrutura subjacente (DOM):** Header fixo `[10,10 1420×65]` com logo SVG à esquerda, navegação `Work` / `About`, horário `CET 1:00 AM` e botão `Contact` à direita; listas duplas de projetos em `opacity: 0.21` (esquerda) e `opacity: 0.3` (direita), e seletor de visualização no rodapé (`Vertical,`, `Horizontal,`, `Grid`).

---

## 2. Espaço em Branco & Densidade da 1ª Dobra

- **Densidade:** Alta precisão tipográfica em escala micro (`11px`), mas com enorme espaço em branco lateral durante o estado inicial/vertical: a coluna central de thumbnails ocupa apenas `196px` de largura (`x=622` em `1440px`), deixando mais de `85%` da largura da tela livre para respiro e listas laterais sutis (`opacity 0.21` / `0.3`).
- **Grid:** Sistema de 12 colunas calculado dinamicamente: `--c: calc((100vw - (1rem*2 + 1rem*11))/12)` (`109.156px` por coluna em `1440px`, `gap 80/10`, `pad 30 10 30 10`).

---

## 3. Tokens Reais & Tipografia

Extraídos diretamente de `.replica/obys/ref/blueprint.md`:

- **Fonte:** `Obys` (`400`) → `https://obys.agency/font/ObysSans4.woff2`
- **Type scale (size/line-height px):** `11/13.2` · `11/11` (com `letter-spacing: -0.1`)
- **Text colors:** `#000000` (×294) · `#ffffff` (×8, no header com `mix-blend-mode: difference`) · `#c9c9c9` (×1, copyright)
- **Backgrounds:** `#000000` (×1, barra de progresso/linha)
- **Borders:** `0 0 1 0` `#c9c9c9` (×1) · `0 0 1 0` `#000000` (×1)
- **Spacing in use (padding/gap px):** `1` (×128) · `10` (×42) · `5` (×2) · `30` (×2) · `80` (×1)
- **CSS Variables (6):**
  - `--white: #fff`
  - `--black: #000`
  - `--g: 1rem`
  - `--m-x: 1rem`
  - `--m-y: 1rem`
  - `--c: calc((100vw - (1rem*2 + 1rem*11))/12)`

---

## 4. Animação por Animação (`start/duration/cubic-bezier`)

### A. Capturadas no `blueprint.md` (Declared animations — valores exatos)
1. **`div` (barra/cortina) · CSSTransition `transform`**
   - `start`: `967ms` · `duration`: `3500ms` · `delay`: `0ms`
   - `easing`: `cubic-bezier(0.16, 1, 0.3, 1)` · `iterations`: `1` · `fill`: `backwards`
   - `keyframes`: `translate3d(-100.1%, 0%, 0px)` → `translate3d(-100%, 0%, 0px)`
2. **`div` (barra/cortina) · CSSTransition `transform`**
   - `start`: `1300ms` · `duration`: `1000ms` · `delay`: `0ms`
   - `easing`: `cubic-bezier(0.76, 0, 0.2, 1)` · `iterations`: `1` · `fill`: `backwards`
   - `keyframes`: `translate3d(0%, 0%, 0px)` → `translate3d(100.1%, 0%, 0px)`
3. **`button "Vertical,"::before` · CSSTransition `transform`**
   - `start`: `2800ms` · `duration`: `800ms` · `delay`: `0ms`
   - `easing`: `cubic-bezier(0.16, 1, 0.3, 1)` · `iterations`: `1` · `fill`: `backwards`
   - `keyframes`: `scaleX(0)` → `scaleX(1)`
4. **`span "Work"::before` · CSSTransition `transform`**
   - `start`: `2800ms` · `duration`: `800ms` · `delay`: `0ms`
   - `easing`: `cubic-bezier(0.19, 1, 0.22, 1)` · `iterations`: `1` · `fill`: `backwards`
   - `keyframes`: `scaleX(0)` → `scaleX(1)`
5. **`g` (SVG brackets) · CSSTransition `transform`**
   - `start`: `6900ms` · `duration`: `1000ms` · `delay`: `0ms`
   - `easing`: `cubic-bezier(0.16, 1, 0.3, 1)` · `iterations`: `1` · `fill`: `backwards`
   - `keyframes`: `none` → `translate(137%)` e `none` → `translate(-137%)`

### B. Motion DNA (`tools/extract_motion_dna.py`)
- `css_files_fetched`: `1`
- `cubic_beziers`: `cubic-bezier(.16,1,.3,1)` (×11), `cubic-bezier(.19,1,.22,1)` (×3)
- `durations`: `8s` (×5), `1.6s` (×3), `1s` (×3), `6s` (×3), `3s` (×3), `4s` (×1)
- `clip_paths`: `inset(50%)` (×2), `inset(0 0 2.5% 0)` (×1), `inset(13.5% 0 0 0)` (×1), `inset(0%)` (×1), `inset(0 0 0 100%)` (×1), `inset(0 0 0 0)` (×1)
- `mix_blend_modes`: `difference` (×3)

---

## 5. Geometria Pixel a Pixel & Prática de Bom Design Aprendida

- **Geometria:**
  - `header` fixo: `[10,10 1420×65]` (`flex row`, `space-between`).
  - Coluna central de thumbnails: `[622,-1254 196×6822]` (`flex column`, `gap 5`, `ai center`), com thumbnails de `126px` a `196px` de largura.
  - Lista esquerda de projetos: `[10,324 228×501]` (`opacity 0.21`, item ativo `Eminente` em `opacity 1`).
  - Lista direita de projetos: `[1083,655 348×501]` (`opacity 0.3`).
  - Linha de metadados fixa (`.ho-wo-2-me`): `[10,443 1420×13]` (`flex row gap 10`).
  - Controles de layout no rodapé: `Vertical,` `[10,891 39×13]`, `Horizontal,` `[51,891 52×13]`, `Grid` `[105,891 21×13]`, Copyright `[1277,890 154×13]`.
- **Prática de Bom Design Aprendida:**
  1. **Escala tipográfica única (`11px`):** Todo o sistema editorial funciona com `11/13.2` e `letter-spacing: -0.1`, criando hierarquia apenas por **posição, opacidade (`0.21` vs `1.0`) e sublinhados animados (`scaleX(0→1)`)** em vez de tamanhos gigantes.
  2. **Assinatura de easing consistente:** Uso dominante de `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out suave) em transições e `scaleX` de links.
