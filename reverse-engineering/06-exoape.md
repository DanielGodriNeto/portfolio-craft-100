# #06 — Exo Ape (`https://www.exoape.com/`)

> Reverse Engineering Literal capturado em `1440x900` (`--action load --motion 2000`) via `replica.mjs` + `extract_motion_dna.py`.

## Evidências Visuais

- **Screenshot 1440×900:** [06-exoape-shot.png](evidencias/06-exoape-shot.png)
- **Filmstrip (2000ms, 30fps):** [06-exoape-filmstrip.png](evidencias/06-exoape-filmstrip.png)
- **Blueprint bruto:** `.replica/exoape/ref/blueprint.md`

## Espaço em Branco & Densidade da 1ª Dobra

- **1ª dobra (`1440×900`):** fotografia full-bleed (`exo-ape-hero-1.jpg`, `[0,0 1440×1968]`) sobre fundo `#0d0e13`, com navbar minimalista no topo (`y = 45..69px`), bloco de 3 linhas introdutórias em `y = 440..536px` (`[120,440 530×96]`) e H1 monumental começando em `y = 652px` (`Digital` / `Design` / `Experience`).
- **Densidade:** baixíssima e altamente respirada. Os primeiros `440px` verticais exibem apenas logo (`[50,50 92×24]`), 4 links de navegação (`[1139,45 251×21]`) e a imagem de fundo, deixando o espaço negativo guiar o olhar para o texto `24/32px` e o título `250px`.
- **Grid:** 12 colunas (`70.6562px` cada) com `gap: 0 32px` dentro de container `[120,0 1200×1441]`.

## Tokens Reais & Tipografia

- **Fontes:** `Lausanne-300` (400), `Lausanne-400`, `Lausanne-500` (via `/_nuxt/fonts/TWKLausanne-*.woff2`).
- **Escala tipográfica (size/line-height px):**
  - `250/226` e `250/183` (`--font-s-h0: 17.361vw`, `ls -11.5px`, H1 `"Digital Design Experience"`)
  - `24/32` (`--font-s-h4: 1.667vw`, linhas introdutórias do hero)
  - `14/21` (`ls 0.1px`, links da navbar e `"Scroll to explore"`)
- **Cores de texto:** `#ffffff` (×10), `#ffffff99` (×1, `"Scroll to explore"`), `#0d0e13` (×1).
- **Paleta CSS (variáveis principais):**
  - `--color-dark-grey`: `#0d0e13` (background principal)
  - `--color-story`: `#070707`
  - `--color-off-white`: `#f8f8f8`
  - `--color-light-grey`: `#e4e0db`
  - `--color-sand`: `#e0ccbb`
- **Bordas / Raios / Sombras:** nenhum na 1ª dobra (superfície limpa, sem cards ou containers com borda).

## Animação por Animação (`start/duration/cubic-bezier`)

### Captura `load` (30 fps)

| start (ms) | element | propriedade / mudança | duration (ms) | easing / cubic-bezier |
|---|---|---|---|---|
| 0 | `svg [1139,69 12×12]` | `y: 69 → 66.5 → 69`, `w/h: 12 → 17 → 12` | 1033 | there and back (pico em `66.5`) |
| 0 | `div .filler [668,399 104×102]` | `y: 501 → 399`, `height: 0 → 102px` | 2000+ | contínuo (`-51/s` ao fim da janela) |
| 30 | `svg [1139,69 12×12]` | `x: +10px → rest` | 974 | spring (overshoot 6%, `stiffness ~69`, `damping 11.1`) |
| 30 | `svg [1139,69 12×12]` | `rotate: 0° → 180°` | 967 | `cubic-bezier(0.48, 0.04, 0, 1)` |
| 1033 | `video <file.mp4>` `[540,4975]` | `x: -540px → rest`, `y: -337.5px → rest`, `w: 1440→360px` | 34 | `cubic-bezier(0, 0, 1, 1)` |
| 1033 | `div "Play"` / `div "Reel"` | `x: ±288px → rest` | 34 | `cubic-bezier(0, 0, 1, 1)` |
| 1033 | `div "Our"` / `div "Story"` / footer links | `y: +450.5px → rest` | 34 | `cubic-bezier(0, 0, 1, 1)` |

### Motion DNA (CSS global — `extract_motion_dna.py`)

- **Cubic-beziers:** `cubic-bezier(1,0,0,1)` (×3).
- **Durações:** `5s` (×8).
- **Backdrop-filter:** `blur(20px)` (×1).

## Geometria Pixel a Pixel & Prática de Bom Design Aprendida

- **Header (`y = 45..69px`):** logo SVG `[50,50 92×24]` à esquerda; lista de navegação `[1139,45 251×21]` com 4 links (`Work`, `Studio`, `News`, `Contact`) em `14/21px` e indicador SVG `[1139,69 12×12]` animado com rotação `0° → 180°` em `~967ms`.
- **Tipografia fluida em `vw`:** toda a escala usa `vw` (`17.361vw` para H0, `10vw` para H1, `3.611vw` para H2), garantindo proporção idêntica em qualquer largura de desktop.
- **Prática de bom design:** combinar fotografia full-bleed escura (`#0d0e13`) com `440px` de respiro superior antes do primeiro bloco de texto cria sensação imediata de luxo editorial; a transição de escala tipográfica (`14px` nav → `24px` lead → `250px` display) elimina ruído intermediário.
