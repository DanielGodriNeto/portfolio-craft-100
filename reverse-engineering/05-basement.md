# #05 — basement.studio (`https://basement.studio/`)

> Reverse Engineering Literal capturado em `1440x900` (`--action load --motion 2000`) via `replica.mjs` + `extract_motion_dna.py`.

## Evidências Visuais

- **Screenshot 1440×900:** [05-basement-shot.png](evidencias/05-basement-shot.png)
- **Filmstrip (2000ms, 30fps):** [05-basement-filmstrip.png](evidencias/05-basement-filmstrip.png)
- **Blueprint bruto:** `.replica/basement/ref/blueprint.md`

## Espaço em Branco & Densidade da 1ª Dobra

- **1ª dobra (`1440×900`):** ocupada por `<canvas>` full-bleed `[0,0 1440×900]` com cena 3D/WebGL interativa, barra de navegação fixa no topo (`36px` de altura) e pill flutuante no rodapé (`HUMAN` / `MACHINE` em `[648,854 144×30]`).
- **Densidade:** extremamente baixa na 1ª dobra (hero WebGL limpo + micro-UI de navegação). O conteúdo editorial principal (`<main>`) começa exatamente em `y = 900` (`--canvas-offset: 100svh`), com `h1` de `87/78px` (`[16,916 1290×234]`) seguido de subtítulo `20/20px` (`[16,1166 774×60]`) e `gap: 128px` (`gap-18`) entre seções.
- **Grid:** 12 colunas (`106.328px` cada) com `gap: 12px` e padding lateral de `16px`.

## Tokens Reais & Tipografia

- **Fontes:** `Geist` (400, 500, 600) e `Geist Mono` (600) — variáveis locais `.woff2`.
- **Escala tipográfica (size/line-height px):**
  - `87/78` (H1 principal, `ls -3.5`, weight 600)
  - `76/68` e `76/67.6`
  - `38/36` e `38/33.8` (links de footer, `ls -1.5`, weight 600)
  - `24/24` (H2 `"Trusted by Visionaries"`, `ls -0.7`, weight 600)
  - `20/20` e `20/17.8` (parágrafos/CTAs, `ls -0.4`, weight 600)
  - `16/24` (base)
  - `13/16` e `13/11.6` (captions, pill `HUMAN`/`MACHINE`, `Geist Mono uppercase`)
  - `12/16` (links da navbar, weight 600)
  - `9/9` / `9/0` (contador `sup.text-caption` no status `Online`)
- **Cores de texto:** `#e6e6e6` (×113), `#757575` (×22), `#c4c4c4` (×15), `#ffffff` (×7), `#ff4d00` (×1, acento laranja).
- **Backgrounds:** `#000000` (body), `#1a1a1a` (input newsletter), `#2e2e2e` (bordas/superfícies), `#757575`, `#ff4d00`.
- **Bordas & Raios:** `1px #1a1a1a`, `1px #2e2e2e`, `1px #e5e5e54d` (divisores); `border-radius: 9999px` (pill switcher e dot de status).
- **Navbar gradient:** `linear-gradient(#000000 1px, #0000 1px), linear-gradient(90deg, #000000 1px, #000000b3 1px)`.

## Animação por Animação (`start/duration/cubic-bezier`)

### Captura `load` (30 fps)

| start (ms) | elemento | propriedade / mudança | duration (ms) | easing / cubic-bezier |
|---|---|---|---|---|
| 267 | `canvas [0,0 1440×900]` | `opacity: 0 → 1` | 33 | `cubic-bezier(0, 0, 1, 1)` (linear) |
| 367 | `sup "()"` / `span "Online () Press [/] to chat"` | `opacity: 0 → 1` | 33 | `cubic-bezier(0, 0, 1, 1)` |
| 400 | `span .size-1` (dot `#ff4d00`) | CSSAnimation `pulse`: `opacity 1 → 0.5 → 1` | 2000 (loop) | `cubic-bezier(0.4, 0, 0.6, 1)` |
| 613 | `span "Roll Me In"` | `y: +40px → rest` | 197 | `cubic-bezier(0, 0, 0.58, 1)` (`ease-out`) |
| 613 | `span "Roll Me In"` | `color: #ffffff → #757575` | 167 | `cubic-bezier(0, 0, 1, 1)` |
| 633 | `span "Roll Me In"` (declared) | `opacity: 0 → 1` | 200 | `ease-out` |
| 633 | `span "Visionaries"` (declared) | `opacity: 0 → 1` | 200 | `ease-out` |
| 633 | `canvas [0,0 1440×900]` | `width: 300→1440px`, `height: 150→900px` | 34 | `cubic-bezier(0, 0, 1, 1)` |

### Motion DNA (CSS global — `extract_motion_dna.py`)

- **Cubic-beziers:** `cubic-bezier(.4,0,.2,1)` (×17), `cubic-bezier(.4,0,.6,1)` (×1), `cubic-bezier(0,0,.2,1)` (×1).
- **Durações declaradas:** `15s` (×18), `2s` (×5), `1s` (×4), `5000s` (×4), `3s` (×3), `6s` (×2), `1.4s`, `1.5s`, `5s`, `7s`, `18s`.
- **Keyframes:** `accordion-down`, `accordion-up`, `actionable-blink`, `diagonalPatternAnimation`, `fade-in`, `logo-dim`, `logo-swap`, `machine-flicker`, `machine-reveal`, `marquee-translate`, `pulse`, `spin`, `subtle-pulse`.
- **Mix-blend-mode:** `multiply` (×1).

## Geometria Pixel a Pixel & Prática de Bom Design Aprendida

- **Navbar (`[0,0 1440×36]`):** ultra-compacta (`36px`), 12 colunas (`106.328px`, `gap 12px`), logo SVG `[16,11 107×15]` à esquerda, 6 links centralizados (`col-start-3 col-end-11`, `gap 20px`), status `Online` com dot `#ff4d00` `[1227,15 6×6]` + contador numérico vertical (`digit__num` empilhados) + CTA `Contact Us` à direita.
- **Switcher inferior (`[648,854 144×30]`):** pill `HUMAN` / `MACHINE` centralizado com `border: 1px solid #2e2e2e` e `border-radius: 9999px`.
- **Prática de bom design:** isolar a experiência WebGL na 1ª dobra (`100svh`) com micro-UI de `36px` no topo e iniciar o conteúdo editorial exatamente em `y = 900` mantém foco absoluto sem poluição visual; o uso de `Geist` + `Geist Mono` com tracking negativo agressivo (`-3.5px` no H1 de `87px`) cria hierarquia editorial forte em fundo `#000000` puro.
