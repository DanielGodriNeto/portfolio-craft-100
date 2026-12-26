# Reverse Engineering Literal #02 — Lusion (`https://lusion.co/`)

> **Fonte:** `https://lusion.co/` · Viewport `1440×900` · Action `load` · Level `faithful` · Capturado em `2026-12-26T19:16:45Z`

---

## 1. Evidências Visuais
- **Screenshot (`1440×900`):** [02-lusion-shot.png](evidencias/02-lusion-shot.png)
- **Filmstrip (`motion/filmstrip.png`):** [02-lusion-filmstrip.png](evidencias/02-lusion-filmstrip.png)

---

## 2. Espaço em Branco & Densidade da 1ª Dobra (`1440×900`)
- **Área total da dobra:** `1440 × 900 = 1,296,000 px²`
- **Área ocupada por mídia (WebGL Canvas):** `1,296,000 px²` (`100%` como palco 3D interativo em `position: fixed`) + `45×45` (`2,025 px²` canvas do botão de áudio).
- **Área ocupada por texto e UI (logo, H1, botões, scroll cue):** `~80,485 px²` (`6.2%`)
  - Logo `[72,59 120×27]`, Botão áudio `[1053,50 45×45]`, `LET'S TALK` `[1116,50 134×45]`, `MENU` `[1266,50 102×45]`, `h1` `[403,50 523×119]`, `SCROLL TO EXPLORE` `[650,867 139×17]`
- **Espaço em branco / Respiro visual:** `93.8%` (`~1,215,515 px²` livres de texto/UI, ocupados exclusivamente pelo palco 3D).
- **Palavras visíveis na 1ª dobra:** `20 palavras` (14 no `h1` + 2 em `LET'S TALK` + 1 em `MENU` + 3 em `SCROLL TO EXPLORE`).
- **Proporção Mídia vs Texto:** `~16.1 : 1` (palco 3D dominante com tipografia editorial mínima).

---

## 3. Tokens Reais & Tipografia

### Cores
- **Backgrounds:** `#000000` (×2), `#2b2e3a` (`--color-grey-blue`, botão `LET'S TALK`), `#ffffff` (`--color-white`), `#e4e6ef` (`--color-dark-white`, botão `MENU`), `#f0f1fa` (`--color-off-white`), `#eff1f9b3` (`--color-off-white-semi`)
- **Textos:** `#000000` (×23, `--color-black`), `#ffffff` (×3)
- **Acentos & Tokens CSS:** `--color-blue: #1a2ffb`, `--color-dark-blue: #071bdf`, `--header-color: #0016ec`, `--color-green: #c1ff00`, `--color-red: #ff4c41`, `--color-purple: #8832f7`, `--color-error: #e90000`

### Fontes (`.woff2` carregadas)
- `Aeonik` (400): `https://lusion.co/assets/fonts/Aeonik-Regular.woff2`
- `Aeonik` (500): `https://lusion.co/assets/fonts/Aeonik-Medium.woff2`
- `Aeonik` (400 Italic): `https://lusion.co/assets/fonts/Aeonik-RegularItalic.woff2`
- `IBMPlexMono` (400 / 500): `https://lusion.co/assets/fonts/IBMPlexMono-Regular.woff2` & `IBMPlexMono-Medium.woff2`
- `LusionMono` (400): `https://lusion.co/assets/fonts/LusionMono.woff2`

### Escala Tipográfica (`font-size / line-height` px)
- **H1 (`h1` / `div.word`):** `36px / 39.6px`, peso `400`, `Aeonik`
- **Logo link:** `16px / 18.4px`, peso `400`, `Aeonik`
- **Scroll cue (`SCROLL TO EXPLORE`):** `14.4px / 16.6px`, peso `500`, `uppercase`, `Aeonik`
- **Botões (`LET'S TALK`, `MENU`):** `14px / 16.1px` (e `14px / 16.8px`), peso `500`, `uppercase`, `Aeonik`
- **Clamps CSS detectados:** `clamp(.875rem,1vw,2rem)`, `clamp(.75rem,1vw,2rem)`, `clamp(1rem,1.5vw,3rem)`, `clamp(7em,8vw,20em)`, `clamp(30px, 4vw, 50px)`

### Border-Radius, Box-Shadow & Backdrop-Filter
- **Border-radius:** `87.5px` (botões pill `LET'S TALK` e `MENU`), `100%` (dots internos de `4×4px`), `20px` (`--global-border-radius`)
- **Box-shadow:** Nenhum (`—`) na 1ª dobra (flat/tactile contrast via cor sólida `#2b2e3a` e `#e4e6ef`).
- **Backdrop-filter:** Nenhum (`—`) na 1ª dobra.

---

## 4. Animação por Animação (Valores Exatos)

### Transições & Animações Declaradas (CSS / Web Animations)
| Elemento | Tipo | Start | Duration | Delay | Easing | Propriedades Animadas |
|---|---|---|---|---|---|---|
| `a "HOME HOME"::before` | CSSTransition | `2600ms` | `300ms` | `0ms` | `cubic-bezier(0.4, 0, 0.1, 1)` | `transform: scale(0 → 1)` |
| `div.end-bottom-arrow` | CSSAnimation (`arrow-animation`, infinite) | `0ms` | `3000ms` | `0ms` / `300ms` | `cubic-bezier(0.1, 0, 0.1, 1)` | `transform: translateZ(0px) → translate3d(0px, 15.84px, 0px)` |
| `div "CONTINUE TO SCROLL"` | CSSAnimation (`text-animation`, infinite) | `0ms` | `3000ms` | `200ms` | `cubic-bezier(0.1, 0, 0.1, 1)` | `transform: translateZ(0px) → translate3d(0px, 17.82px, 0px)` |

### Curvas & Durações Globais Extraídas do CSS (`extract_motion_dna.py`)
- **Cubic-beziers dominantes:**
  - `cubic-bezier(.4,0,.1,1)` (×32) — curva assinatura de UI/hover
  - `cubic-bezier(.35,0,0,1)` (×32) — desaceleração rápida para entradas
  - `cubic-bezier(.1,0,.1,1)` (×3) — usada em `arrow-animation` e `text-animation`
  - `cubic-bezier(.16,1,.3,1)` (×2)
- **Durações dominantes no CSS:** `4s` (×24), `5s` (×22), `3s` (×22), `1s` (×2), `2s` (×2), `6s` (×2)
- **Motion de entrada (`t=0ms`, 33ms):** Botões do header (`LET'S TALK` `134×45`, `MENU` `102×45`, áudio `45×45`) saem de `scale/width 0` para o tamanho final em `33ms` após o preload, enquanto o grid de projetos abaixo da dobra (`y=2661–2810px`) prepara spans letra-a-letra (`O r y z o A I`, `A t l a s M o t i o n`) com `opacity: 0 → 1`.

---

## 5. Geometria Pixel a Pixel & Prática de Bom Design Aprendida
- **Geometria Pixel a Pixel:**
  - Grid de **12 colunas** (`81.5938px` cada) com `gap: 28.8px` (`2vw`) e padding lateral `72px` (`max(5vw, 40px)`) e vertical `50px`.
  - Header ocupa a largura útil `1296px` (`[72,50 1296×46]`): Logo à esquerda (`x=72px`), controles à direita (`x=1053px` até `1368px`).
  - H1 alinhado à coluna 4 (`x=403px`, `w=523px`, `y=50px`), alinhado ao topo do header em vez de centralizado verticalmente, deixando o centro da tela livre para o objeto 3D.
  - Scroll cue centralizado no rodapé (`x=650px`, `y=867px`).
- **Prática de Bom Design Aprendida:**
  1. **Palco 3D Sem Competição:** Alinhar o `h1` no topo (`y=50px`, coluna 4) em vez de no centro libera 100% da área nobre para o WebGL, evitando sobreposição confusa.
  2. **Pills de Alto Contraste sem Sombra:** Usar `#2b2e3a` (escuro) para CTA primário (`LET'S TALK`) e `#e4e6ef` (claro) para navegação (`MENU`) com `border-radius: 87.5px` dispensa `box-shadow` e `backdrop-filter`.
  3. **Curvas `cubic-bezier(.4, 0, .1, 1)` e `(.35, 0, 0, 1)`:** Saída explosiva com frenagem longa dá sensação de precisão mecânica sem bounce artificial.
