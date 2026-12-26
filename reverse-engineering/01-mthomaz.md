# Reverse Engineering Literal #01 — Michel Thomaz (`https://mthomaz.com/`)

> **Fonte:** `https://mthomaz.com/` · Viewport `1440×900` · Action `load` · Level `faithful` · Capturado em `2026-12-26T19:14:39Z`

---

## 1. Evidências Visuais
- **Screenshot (`1440×900`):** [01-mthomaz-shot.png](evidencias/01-mthomaz-shot.png)
- **Filmstrip (`motion/filmstrip.png`):** [01-mthomaz-filmstrip.png](evidencias/01-mthomaz-filmstrip.png)

---

## 2. Espaço em Branco & Densidade da 1ª Dobra (`1440×900`)
- **Área total da dobra:** `1440 × 900 = 1,296,000 px²`
- **Área ocupada por mídia (4 feature tiles):** `~728,000 px²` (`56.2%`)
  - Tile 1 `[16,374 396×520]`, Tile 2 `[420,374 396×520]`, Tile 3 `[824,374 396×520]`, Tile 4 `[1228,374 212×520 visíveis]`
- **Área ocupada por texto e UI (header, bio, dock, toggles):** `~75,844 px²` (`5.8%`)
- **Espaço em branco (Whitespace):** `~38.0%` (`~492,156 px²` livres na dobra; na faixa superior `y: 0–374px`, ~86% é respiro aberto com gradientes ambientais sutis).
- **Palavras visíveis na 1ª dobra:** `~36 palavras` (2 no header + ~14 na bio + ~20 nos 4 títulos de projeto).
- **Proporção Mídia vs Texto:** `~9.6 : 1` (forte predominância visual com copy cirúrgico).

---

## 3. Tokens Reais & Tipografia

### Cores
- **Backgrounds:** `#dededa` (root `--bg`), `#e8e8e4` (`--card-bg`), `#f6f5f1` (`--panel`), `#141414` (`--intro-bg`), `#00000061` (dock glass shade), `#ffffff33` (dock pill)
- **Textos:** `#141414` (`--fg`, ×21), `#777777` (brand header, ×3), `#52524d` (`--muted`), `#ffffff` (×3), `#ffffffeb` (×2)
- **Bordas & Linhas:** `1px #ffffff` (theme toggle dot), `#1010101f` (`--line`)
- **Gradientes:**
  - `radial-gradient(closest-side, #ffffff 0%, #ffffffb3 30%, #ffffff47 62%, #0000 100%)` (`.ambient__b1`)
  - `radial-gradient(closest-side, #f1f1ee 0%, #f2f2ee99 38%, #0000 100%)` (`.ambient__b2`)
  - `linear-gradient(135deg, #0000 0%, #ffffff1f 33%, #ffffff66 66%, #0000 100%)` (`.glass__rim--a`)
  - `linear-gradient(135deg, #0000 0%, #ffffff52 33%, #ffffff99 66%, #0000 100%)` (`.glass__rim--b`)

### Fontes (`.woff2` / `.ttf` carregadas)
- `Geist` (100–900): `https://mthomaz.com/assets/fonts/geist-latin-wght.woff2` (pesos ativos: 400, 500, 600, 650)
- `Bebas Neue` (400): `https://mthomaz.com/assets/fonts/bebas-neue-latin.woff2`
- `Newsreader` (200–800): `https://mthomaz.com/assets/fonts/newsreader-latin.woff2`
- `Onest` (200–800): `https://mthomaz.com/assets/fonts/onest-latin-wght.woff2`
- `PolySansSlim` (300): `https://mthomaz.com/assets/fonts/PolySans-Slim.woff2`
- `Orb Serif` (400): `https://mthomaz.com/assets/fonts/geist-serif-regular.woff2`

### Escala Tipográfica (`font-size / line-height` px & `letter-spacing`)
- **Bio (`p.feature-bio`):** `18px / 26.5px`, peso `600`, `letter-spacing: -0.3px`, `Geist`
- **Dock items (`button.dock__item`):** `16px / 24px`, peso `400`, `Geist`
- **Brand (`h1` / `a.mt-brand`):** `14px / 13.3px`, peso `650`, `letter-spacing: -0.4px`, `Geist`
- **Card titles (`button.feature-tile > span`):** `11px / 16px`, peso `500`, `letter-spacing: 0.4px`, `uppercase`, `Geist`
- **Clamps CSS detectados:** `clamp(18px,3.2vw,48px)`, `clamp(2rem, 6vw, 6rem)`, `clamp(1rem, 2.4vw, 2.2rem)`, `clamp(30px,4vw,56px)`

### Border-Radius, Box-Shadow & Backdrop-Filter
- **Border-radius:** `999px` (dock, pills, rims ×7), `50%` (ambient blobs, theme dot ×3), `10px` (`--radius`)
- **Box-shadow:**
  - `#ffffff80 0px 0px 0px 0.5px inset, #ffffff40 0px 1px 3px 0px inset, #00000059 0px 1px 4px 0px`
  - `#00000047 0px 12px 40px 0px` (dock shade)
  - `#ffffff59 0px 0px 0px 0.5px inset, #ffffff33 0px 1px 3px 0px inset` (dock pill)
- **Backdrop-filter:** `blur(6px)`, `blur(18px) saturate(1.4)`, `blur(16px) saturate(1.4)`, `blur(var(--gb, 12px)) saturate(var(--gs, 140%))`
- **Mix-blend-mode:** `difference` (×7, usado no texto/intro para inversão automática sobre cards), `overlay`, `soft-light`, `multiply`

---

## 4. Animação por Animação (Valores Exatos)

### Entrada & Ambient (0ms – 5100ms)
| Elemento | Tipo | Start | Duration | Delay | Easing | Propriedades Animadas |
|---|---|---|---|---|---|---|
| `i.ambient__b1` | `roam1` (infinite, alternate) | `0ms` | `31000ms` | `0ms` | `ease-in-out` | `transform: translate3d(...) scale(1 → 1.12 → 0.94 → 1.08)` |
| `i.ambient__b2` | `roam2` (infinite, alternate) | `0ms` | `41000ms` | `0ms` | `ease-in-out` | `transform: translate3d(...) scale(1 → 1.15 → 0.9)` |
| `i` (scroll cue) | `cue` (infinite) | `0ms` | `3600ms` | `0ms` | `cubic-bezier(0.45, 0, 0.2, 1)` | `transform: translateY(0→21px) scale(0.6→1→0.6)`, `opacity: 0→1→0` |
| `img <intro-01..30.webp>` | Intro sequence | `30ms–1900ms` | `66–100ms` cada | — | `linear` / `ease` | `opacity: 0 → 1 → 0` (flipbook rápido) |
| `div.rx-mat-detail` | Animation | `0ms` | `440ms` | `0ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform: translateY(7px → none)`, `opacity: 0.25 → 1` |
| `div.pr-orbit__text` | Animation | `0ms` | `450ms` | `0ms` | `cubic-bezier(0.23, 1, 0.32, 1)` | `transform: translateY(12px → 0px)`, `opacity: 0 → 1` |

### Coreografia Principal Pós-Intro (`start: 5100ms – 5200ms`)
| Elemento | Tipo | Start | Duration | Delay | Easing | Propriedades Animadas |
|---|---|---|---|---|---|---|
| `header.feature-header` | CSSTransition | `5100ms` | `600ms` | `0ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity: 0 → 1` |
| `h1 "Michel Thomaz"` | CSSTransition | `5100ms` | `820ms` | `0ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity: 0 → 1`, `transform: translateY(-16.1px → 0px)` |
| `p.feature-bio` | CSSTransition | `5100ms` | `920ms` (`700ms` op) | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` / `ease` | `filter: blur(9px → 0px)`, `opacity: 0 → 1`, `transform: translateY(9.9px → none)` |
| `div.feature-motion` (Card 1–4) | Animation | `5100ms` | `600ms` | `120 / 180 / 240 / 300ms` | `cubic-bezier(0.46, 0, 0.09, 1)` | `translate3d(±506..688px, 450..474px, 0) rotate(±4.5deg / ±1.5deg) scale(0.7 → 1)` |
| `div.feature-image-crop` (Card 1–4) | Animation | `5100ms` | `180ms` | `60 / 40 / 20 / 0ms` | `cubic-bezier(0.46, 0, 0.09, 1)` | `clipPath: inset(0px 0px 100%) → inset(0px 0px 0%)` |
| `img` (Card 1–4) | Animation | `5100ms` | `600ms` | `120 / 180 / 240 / 300ms` | `cubic-bezier(0.46, 0, 0.09, 1)` | `transform: scale(1.45 → 1.15)` |
| `div.feature-title-window` (Card 1–4) | Animation | `5100ms` | `180ms` | `540 / 600 / 660 / 720ms` | `linear(0 0%, ..., 1 100%)` | `transform: translateY(8px → none)`, `opacity: 0 → 1` |
| `nav.dock` | Animation | `5200ms` | `1708.9ms` | `0ms` | `linear` (morphing keyframes) | `width: 19→53.8→70.6→81.5px`, `height: 19→64.6→44.2px`, `borderRadius`, `translate` |
| `span.dock__pill` | Animation | `5200ms` | `520.1ms` | `1040.2ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `filter: blur(8px → 0px)`, `opacity: 0 → 1` |
| `ul.dock__list` | Animation | `5200ms` | `520.1ms` / `594.4ms` | `1040.2ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `filter: blur(8px → 0px)`, `opacity: 0 → 1`, `scale: 0.8 → 1` |
| `button.follow__toggle` | Animation | `5200ms` | `1114.5ms` | `1114.5ms` | `cubic-bezier(0.37, 0, 0.3, 1)` | `scale(0.05 → 1.34,0.8 → 0.82,1.2 → 1)`, `filter: blur(8px→0px)`, `opacity: 0→1` |
| `button.theme-toggle` | Animation | `5200ms` | `1114.5ms` | `1337.4ms` | `cubic-bezier(0.37, 0, 0.3, 1)` | `scale(0.05 → 1.34,0.8 → 0.82,1.2 → 1)`, `filter: blur(8px→0px)`, `opacity: 0→1` |
| `span.dock__icon` | Animation (×2 iter) | `6700ms` | `564.68ms` | `0ms` | `cubic-bezier(0.3, 0, 0.3, 1)` | `scale(1 → 1.32 → 1.04 → 1.22 → 1)` |

---

## 5. Geometria Pixel a Pixel & Prática de Bom Design Aprendida
- **Geometria Pixel a Pixel:**
  - Top bar fixa em `y=14px` com altura `46px`: Brand à esquerda (`x=16px`, `w=96px`), Dock centralizado (`x=639px`, `w=163px`), Follow + Theme toggles à direita (`x=1296px` e `x=1340px`, `44×46px` cada).
  - Bio centralizada horizontalmente (`x=341px`, `w=758px`, `y=178px`, `h=79px`).
  - Faixa horizontal de cards começa em `y=374px` com `4px`–`8px` de gap entre tiles (`x=16`, `x=420`, `x=824`, `x=1228`), cada tile `396×520px` e imagem interna `455×570px` com bleed negativo (`-30px` em X, `-13px` em Y) para parallax/zoom sem bordas vazias.
- **Prática de Bom Design Aprendida:**
  1. **Liquid Glass com Rim Duplo:** O dock não usa apenas `backdrop-filter`; combina `glass__shade` (`#00000061` + sombra `0 12px 40px`) com dois anéis de borda (`glass__rim--a` e `--b` em `linear-gradient(135deg)`) e `inset` highlights de `0.5px`, criando profundidade física real.
  2. **Coreografia em Camadas (Stagger + Overshoot):** Os 4 cards entram de baixo com rotação sutil (`±4.5deg` nas pontas, `±1.5deg` no centro) e `scale(1.45 → 1.15)` simultâneo ao `clip-path: inset`, enquanto os títulos só aparecem depois (`delay 540–720ms`).
  3. **Tipografia Funcional:** `Geist` com `letter-spacing` negativo nos títulos (`-0.4px`, `-0.3px`) e positivo em `uppercase` `11px` (`0.4px`) nos rótulos dos projetos garante legibilidade máxima sem ruído.
