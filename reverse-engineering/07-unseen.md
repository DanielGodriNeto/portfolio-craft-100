# Reverse Engineering Literal — #07 Unseen Studio

**URL:** https://unseen.co/
**Captura:** `.replica/unseen/ref` (`1440x900`, `--action load --motion 2000`)

---

## 1. Evidências Visuais
- **Screenshot (1440x900):** [07-unseen-shot.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/07-unseen-shot.png)
- **Filmstrip (Motion 0–2000ms):** [07-unseen-filmstrip.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/07-unseen-filmstrip.png)

---

## 2. Espaço em Branco & Densidade da 1ª Dobra
- **Viewport:** `1440×900` (tela de entrada/loader `div.loader` em `[0,0 1440×900]` com `bg #212121` e cortina `div.loader__progress` em `bg #efded9`, sobrepondo o `canvas` WebGL `1440×900`).
- **Densidade:** Minimalista/teatral. Na captura de `load`, o foco central (`[577,398 286×104]`) concentra:
  1. **Marca + Tagline:** `"UNSEEN STUDIO®"` (`16.2/24.3`) + parágrafo curto (`14.4/16.6`) centralizados.
  2. **Botão primário de entrada:** `"Enter"` (`[673,501 94×37]`) + opção secundária no rodapé `"ENTER WITHOUT AUDIO"` (`[664,826 111×17]`).
  3. **Header fixo (`[0,0 1440×82]`):** Logo SVG à esquerda (`[29,29 190×25]`), 3 links à direita (`Index`, `Projects`, `Contact`) + botão circular `Toggle Menu` (`53×53px`).
  4. **Footer fixo (`y ~825–850`):** `Toggle Sound` (`53×53px`), CTA `"Our 2025 Wrapped"` (`170×37px`), botão central `"UNSEEN WORLD"` (`53×53px`) e `"©2026"` (`45×22px`).
- **Proporção de respiro:** Mais de 80% da área útil da dobra é espaço negativo (`#efded9` / `#212121`), direcionando toda a atenção para o cubo 3D tipográfico central e os botões de entrada.

---

## 3. Tokens Reais & Tipografia
- **Famílias tipográficas:**
  - `Neue Montreal` (`400`, `500`, `700` — `NeueMontreal-Regular.woff2`)
  - `Saol Display` (`400` Light & Light Italic — `SaolDisplay-Light.woff2`, `SaolDisplay-LightItalic.woff2`)
- **Type Scale (px size/line-height):**
  - Menu overlay (`a.menu__nav-item`): `90 / 90` (`Neue Montreal` / `Saol Display`)
  - Heading oculto (`h1`): `28.8 / 43.2` (`Neue Montreal 700`)
  - Nav hover (`Saol Display italic`): `18.7 / 16.8`
  - Nav padrão (`Neue Montreal`): `17.3 / 19`
  - Loader title: `16.2 / 24.3` (`ls -0.4`, uppercase)
  - Botões (`Enter`, `Our 2025 Wrapped`): `15.1 / 13`
  - Loader tagline / body: `14.4 / 16.6` e `14.4 / 21.6`
  - Micro-labels (`UNSEEN`, `WORLD`): `11.5 / 17.3`
  - `ENTER WITHOUT AUDIO`: `10.1 / 15.1` (`500`, uppercase)
- **Paleta:**
  - Textos: `#212121` (principal), `#000000`, `#424242`, `#ffffff`, `#d6d6d6`
  - Fundos: `#212121`, `#efded9` (loader progress), `#f1edeb` (menu drawer), `#000000`
- **Motion DNA (`extract_motion_dna.py`):**
  - `cubic-bezier(.16, 1, .3, 1)` (×2) · `cubic-bezier(.87, 0, .13, 1)` (×2) · `cubic-bezier(.34, 1.56, .64, 1)` (×1) · `cubic-bezier(.19, 1, .22, 1)` (×1)
  - `clip-path: inset(50%)` (×2) · `clamp(14px, 1vw, 38px)` (×1)

---

## 4. Animação por Animação (`start / duration / cubic-bezier`)
- **Cubo 3D tipográfico (`div.loader__box`, `CSSAnimation loader`):**
  - `start 0ms`, `duration 4000ms`, `cubic-bezier(0.34, 1.56, 0.64, 1)` (out-back com overshoot).
  - Rotaciona em 6 estágios (`rotateY(0→90→180→270deg)` + `rotateX(0→-90deg)` + `rotate(90deg)`) sob `perspective(460.8px)`.
- **Cortina de progresso (`div.loader__progress` + `js-loader-progress-inner`):**
  - `start 0ms` (observado `33ms`), `duration 1000ms`, `ease-out` (`cubic-bezier(0, 0, 0.58, 1)`), `translateY(100%) → translate(0, 99%)` (e inverso `-100% → -99%` no inner).
- **Cursor customizado (`svg` + `span.cursor__circle`):**
  - `start 0ms`, `duration 400ms`, `out-quint` (`cubic-bezier(0.22, 1, 0.36, 1)`), `x/y +99.6px → rest`.
- **Fade-in dos botões de entrada (`Enter`, `ENTER WITHOUT AUDIO`):**
  - `start 503ms`, `duration 500ms`, `in-out-cubic` (`cubic-bezier(0.65, 0, 0.35, 1)`), `opacity 0 → 1`.
- **Fade-out das letras do cubo (`U N S E E N`):**
  - `start 513ms`, `duration 480ms`, `out-cubic` (`cubic-bezier(0.33, 1, 0.68, 1)`), `opacity 1 → 0`.
- **Revelação do logo SVG central (`[616,247 207×155]`):**
  - `start 1000ms` (`opacity 0 → 1` em `33ms`), seguido de expansão de escala (`1033ms`, `967ms+`, `width 23.2 → 207.3px`).

---

## 5. Geometria Pixel a Pixel & Prática de Bom Design Aprendida
- **Botões circulares fixos:** `53×53px` com `border-radius: 50%` e anel interno `39×39px` (`radius 23.76px`), criando alvo tátil consistente nos 4 cantos/bordas (`Toggle Menu`, `Toggle Sound`, `UNSEEN WORLD`).
- **Dual-font hover nos links:** cada caractere do link de navegação é dividido em `.js-nav-item-chars` (`Neue Montreal 17.3px`) e `.js-nav-item-hover-chars` (`Saol Display italic 18.7px` posicionado `25px` abaixo), permitindo troca tipográfica por caractere no hover.
- **Prática de bom design:**
  1. **Consentimento de áudio elegante:** em vez de autoplay forçado, o preloader oferece `"Enter"` (com áudio) e `"ENTER WITHOUT AUDIO"` discreto no rodapé.
  2. **Contraste editorial:** mistura `Neue Montreal` geométrica com `Saol Display` serifada itálica apenas em estados de hover e títulos do menu (`90px`).
  3. **Timing escalonado:** cortina (`1000ms`) → fade dos botões (`503ms`, `500ms`) → entrada do logo (`1000ms+`), evitando competição visual no frame 0.
