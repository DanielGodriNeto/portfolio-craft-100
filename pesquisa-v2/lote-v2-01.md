# Lote v2-01: Creative Directors & Art Directors Pessoais (#001 – #010)

Pesquisa e dissecação técnica de 10 portfólios pessoais de Creative Directors, Art Directors e Creative Developers de referência (nível `mthomaz.com`: direção de arte, editorial monumental, vídeo/motion e WebGL), com métricas reais coletadas via `measure_deep.py`.

---

### #001 — Roman Jean-Elie (https://romanjeanelie.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 277ms | `html_kb`: 53.0 / `css_kb`: 50.9 | `elements`: `canvas`: 1, `svg`: 0, `video`: 0, `iframe`: 0, `img`: 9 | `craft_signals`: `keyframes`: 2, `css_vars`: 47, `backdrop_filter`: 0, `mix_blend_mode`: 0, `clip_path`: 0, `transform_3d`: 2 | `font_sizes` máximos: `19vw`, `13vw`, `9vw`, `calc(300*calc(1 * var(--vr))*1)` | `border_radius` principais: nenhum (bordas retas) | `colors`: `#fff`, `#000`, `#ff0`, `#00ad4a`, `#1f7bf3`, `#082138`, `#f00`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Tipografia display monumental (`Anton-Regular` em escala `19vw` e sistema proporcional `--vr`) combinada a um canvas WebGL em tela cheia e paleta de alto contraste (preto/branco com acentos saturados), criando presença de pôster editorial vivo.
- **Coreografia de Scroll, Motion & Transições**: Orquestração com GSAP + Three.js sobre Next.js; o scroll dirige a profundidade espacial e a transição entre cenas sem depender de dezenas de keyframes CSS estáticos.
- **O "Sabor / Fator Extra"**: Sistema próprio de escala responsiva baseado em `--vr` multiplicado por fatores tipográficos (300, 200, 50) que mantém a proporção cinematográfica intacta em qualquer viewport.

### #002 — Cyd Stumpel (https://cydstumpel.nl/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 168ms | `html_kb`: 778.4 / `css_kb`: 186.6 | `elements`: `canvas`: 4, `svg`: 43, `video`: 0, `iframe`: 0, `img`: 5 | `craft_signals`: `keyframes`: 35, `css_vars`: 473, `backdrop_filter`: 2, `mix_blend_mode`: 12, `clip_path`: 18, `transform_3d`: 0 | `font_sizes` máximos: `var(--font-size-300)`, `7.6vw`, `var(--font-size-115)` | `border_radius` principais: `var(--radius-small)` (20x), `var(--radius-default)` (11x), `100%` (6x), `5em` (3x) | `colors`: `#f3f3f3`, `#111`, `#fff`, `#000`, `#d5dff1`, `#fc0`, `#ba0075`, `#47b5ff`, `#5d359c`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Direção de arte expressiva com tipografia condensada de impacto (`Bueno`) contrastada com fonte pixelada (`PixelOperator`), uso intenso de `mix-blend-mode` (12) e `clip-path` (18) para recortes editoriais não-retangulares.
- **Coreografia de Scroll, Motion & Transições**: Combina 4 instâncias de `<canvas>`, animações Rive, GSAP e 35 `@keyframes` CSS, além de View Transitions experimentais entre páginas/projetos.
- **O "Sabor / Fator Extra"**: Arquitetura de design system rica (473 CSS vars) que mistura estética brutalista/pixel com suavidade vetorial Rive e carregamento ultrarrápido (168ms).

### #003 — Anthony Goodwin / Design Embraced (https://www.designembraced.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 415ms | `html_kb`: 48.9 / `css_kb`: 37.8 | `elements`: `canvas`: 0, `svg`: 4, `video`: 0, `iframe`: 0, `img`: 7 | `craft_signals`: `keyframes`: 0, `css_vars`: 196, `backdrop_filter`: 0, `mix_blend_mode`: 0, `clip_path`: 0, `transform_3d`: 9 | `font_sizes` máximos: `120px`, `calc(27.52941px + .14706vw)`, `28px` | `border_radius` principais: `9999px` (1x) | `colors`: `#151417`, `#eee`, `#fff`, `#e1ddd9`, `#006ff7`, `#404e38`, `#444444`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Estética de direção de arte autoral com tipografia `exodus-sans` em 120px pareada com `modern-era-mono`, paleta quente/escura (`#151417` + `#e1ddd9`) e foco absoluto em composição limpa.
- **Coreografia de Scroll, Motion & Transições**: Movimento guiado por WebGL e 9 transformações 3D (`transform_3d`) que dão profundidade tátil aos blocos editoriais e transições de hover.
- **O "Sabor / Fator Extra"**: Código enxuto (48.9 KB HTML / 37.8 KB CSS) que entrega presença de estúdio premiado sem inchaço de assets.

### #004 — Claudio Guglieri (https://guglieri.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 347ms | `html_kb`: 223.4 / `css_kb`: 166.6 | `elements`: `canvas`: 2, `svg`: 5, `video`: 0, `iframe`: 0, `img`: 2 | `craft_signals`: `keyframes`: 0, `css_vars`: 1431, `backdrop_filter`: 4, `mix_blend_mode`: 0, `clip_path`: 0, `transform_3d`: 0 | `font_sizes` máximos: escalas dinâmicas via `--framer-font-size` e `Raveo Variable` | `border_radius` principais: `8px` (84x), `40px` (8x), `28px` (6x), `32px` (3x) | `colors`: `#000`, `rgb(255, 255, 255)`, `rgb(0, 153, 255)`, `rgb(183, 74, 255)`, `#111`, `#666`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Direção de arte escura (`#000` / `#111`) com acentos cromáticos elétricos (azul `#0099ff` e roxo `#b74aff`), tipografia variável (`Raveo Variable` + `Inter Display`) e superfícies translúcidas (`backdrop_filter`: 4).
- **Coreografia de Scroll, Motion & Transições**: Shaders customizados em 2 `<canvas>`, Rive e motor de física/transição do Framer sobre Next.js.
- **O "Sabor / Fator Extra"**: Uso de shaders e Rive integrados diretamente em um fluxo de publicação rápido, provando que direção de arte de alto nível funciona com superfícies vítreas e micro-interações precisas.

### #005 — Tobias van Schneider (https://vanschneider.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 899ms | `html_kb`: 178.2 / `css_kb`: 151.3 | `elements`: `canvas`: 0, `svg`: 19, `video`: 12, `iframe`: 0, `img`: 147 | `craft_signals`: `keyframes`: 5, `css_vars`: 43, `backdrop_filter`: 0, `mix_blend_mode`: 2, `clip_path`: 2, `transform_3d`: 0 | `font_sizes` máximos: `11.11111rem`, `8.33333rem`, `47px`, `32px` | `border_radius` principais: `50%` (3x), `20px` (2x), `15px` (2x), `999px` (2x) | `colors`: `#fff`, `#000`, `#020202`, `#1e1e1e`, `#e00808`, `rgb(63, 66, 68)`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Escala editorial monumental (`11.11rem` / `8.33rem`) combinando serifa clássica (`BodoniStd-Book`) com grotescas técnicas (`MaisonNeue`, `nb_architekt`), 12 vídeos em loop e 147 imagens em curadoria de galeria.
- **Coreografia de Scroll, Motion & Transições**: Stack tripla de motion (GSAP + Three.js + Lottie) sobre Next.js, alternando vídeo inline, `mix-blend-mode` e `clip-path` para revelar estudos de caso.
- **O "Sabor / Fator Extra"**: Acento vermelho cirúrgico (`#e00808`) sobre preto absoluto (`#020202`) e densidade visual de revista impressa de luxo.

### #006 — Zhenya Rynzhuk (https://zhenyary.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 773ms | `html_kb`: 73.0 / `css_kb`: 28.6 | `elements`: `canvas`: 1, `svg`: 5, `video`: 0, `iframe`: 0, `img`: 4 | `craft_signals`: `keyframes`: 4, `css_vars`: 0, `backdrop_filter`: 0, `mix_blend_mode`: 0, `clip_path`: 0, `transform_3d`: 0 | `font_sizes` máximos: `10vw`, `8.7vw`, `7vw`, `100px` | `border_radius` principais: nenhum | `colors`: `#fff`, `#f93700`, `#191919`, `#dbd5c9`, `#f9dddd`, `#f2f2f2`, `#ff501e`, `#3b8070`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Contraste editorial clássico entre serifa de alta moda (`Schnyder L`) em `10vw` e sans-serif geométrica (`GT Walsheim`), com paleta orgânica de papel (`#dbd5c9`, `#f2f2f2`) e laranja vibrante (`#f93700`).
- **Coreografia de Scroll, Motion & Transições**: Canvas interativo + animações Rive sobre Next.js, com 4 `@keyframes` para ritmo de entrada e foco total na fluidez tipográfica.
- **O "Sabor / Fator Extra"**: CSS mínimo (28.6 KB) sem depender de variáveis CSS complexas — toda a força vem da escolha tipográfica e da paleta editorial.

### #007 — Félix Péault / Flayks (https://flayks.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 283ms | `html_kb`: 210.5 / `css_kb`: 41.4 | `elements`: `canvas`: 0, `svg`: 21, `video`: 11, `iframe`: 0, `img`: 56 | `craft_signals`: `keyframes`: 5, `css_vars`: 163, `backdrop_filter`: 0, `mix_blend_mode`: 0, `clip_path`: 0, `transform_3d`: 10 | `font_sizes` máximos: `clamp(4rem,36vw,31.111rem)`, `clamp(7.111rem, var(--clamp-factor), 14.222rem)`, `clamp(1.111rem,39vw,14.222rem)` | `border_radius` principais: `6px` (11x), `4px` (6x), `10px` (5x), `100%` (4x) | `colors`: `#000`, `#fff`, `#00381c`, `#ff8370`, `#ffe0ce`, `#a0a0a0`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Tipografia absurdamente monumental (`Mango Grotesque` chegando a `31.111rem` / `36vw`), 11 vídeos em autoplay e 56 imagens em grid editorial dinâmico.
- **Coreografia de Scroll, Motion & Transições**: 10 transformações 3D (`transform_3d`), 5 `@keyframes` e transições fluidas em Astro/Next, com foco em peso visual de vídeo e escala tipográfica responsiva via `clamp()`.
- **O "Sabor / Fator Extra"**: Paleta incomum e sofisticada (verde profundo `#00381c` + salmão `#ff8370` + pêssego `#ffe0ce`) que foge completamente do padrão monocromático.

### #008 — Gleb Kuznetsov (https://glebich.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 263ms | `html_kb`: 134.9 / `css_kb`: 138.9 | `elements`: `canvas`: 0, `svg`: 17, `video`: 37, `iframe`: 0, `img`: 110 | `craft_signals`: `keyframes`: 53, `css_vars`: 140, `backdrop_filter`: 29, `mix_blend_mode`: 4, `clip_path`: 9, `transform_3d`: 2 | `font_sizes` máximos: `clamp(170px,30vw,600px)`, `clamp(56px,10.5vw,196px)`, `clamp(52px,9.6vw,176px)` | `border_radius` principais: `999px` (25x), `50%` (18x), `14px` (10x), `12px` (6x) | `colors`: `#000`, `#fff`, `#0a0a0a`, `#f2f2f2`, `#ffffffeb`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Escala colossal (`clamp(170px, 30vw, 600px)`), 37 vídeos e 110 imagens apresentando direção de arte de produto e motion em nível cinematográfico.
- **Coreografia de Scroll, Motion & Transições**: Arsenal completo: Lenis smooth scroll + Three.js + Rive + Lottie sobre Next.js, com 53 `@keyframes`, 29 `backdrop_filter` e 9 `clip_path`.
- **O "Sabor / Fator Extra"**: Densidade extrema de vídeo (37 `<video>`) com carregamento inicial em 263ms, equilibrando glassmorphism refinado (`backdrop_filter`) e tipografia gigante (`Inter Tight`).

### #009 — Gil Huybrecht (https://gilhuybrecht.com/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 767ms | `html_kb`: 734.4 / `css_kb`: 43.0 | `elements`: `canvas`: 0, `svg`: 0, `video`: 9, `iframe`: 0, `img`: 76 | `craft_signals`: `keyframes`: 0, `css_vars`: 284, `backdrop_filter`: 12, `mix_blend_mode`: 4, `clip_path`: 1, `transform_3d`: 0 | `font_sizes` máximos: `7rem`, `3.2rem`, `1.7rem` | `border_radius` principais: `.5rem` (3x), `50%` (1x) | `colors`: `#000`, `#fff`, `#2c2c2f99`, `#9ca3af`, `#ffffff26`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Portfólio de Art Director focado em fotografia, vídeo (9 `<video>`) e 76 imagens de alta resolução sobre fundo escuro (`#000`) com `backdrop_filter` (12) e `mix-blend-mode` (4).
- **Coreografia de Scroll, Motion & Transições**: Lenis smooth scroll + Rive sobre Next.js, entregando rolagem inercial sedosa e revelação de mídia sem ruído de UI.
- **O "Sabor / Fator Extra"**: Minimalismo estrutural nos controles (zero SVGs decorativos, zero keyframes CSS) deixando 100% do protagonismo para os vídeos e a fotografia.

### #010 — Victor Work (https://victor.work/)
- **Métricas Medidas (`measure_deep.py`)**: `load_ms`: 618ms | `html_kb`: 1757.8 / `css_kb`: 146.5 | `elements`: `canvas`: 1, `svg`: 39, `video`: 0, `iframe`: 0, `img`: 4 | `craft_signals`: `keyframes`: 4, `css_vars`: 36, `backdrop_filter`: 0, `mix_blend_mode`: 2, `clip_path`: 14, `transform_3d`: 0 | `font_sizes` máximos: `4.5rem`, `4rem`, `3.3rem`, `2.66667vw` | `border_radius` principais: `50%` (27x), `.8rem` (20x), `1.2rem` (17x), `2rem 2rem` (16x) | `colors`: `#001446`, `#fff`, `#8c0000`, `#dbd6c9`, `#e2ded4`, `#000`, `#f6f6f6`.
- **O que o aproxima de `mthomaz.com` (Presença & Direção de Arte)**: Paleta editorial clássica (azul marinho profundo `#001446`, vinho `#8c0000`, creme `#dbd6c9`) combinada com 14 `clip-path`, 39 SVGs e tipografia customizada (`a2g`, `ev-light`, `ev-regular`).
- **Coreografia de Scroll, Motion & Transições**: Motor Three.js + WebGL em `<canvas>` dedicado, com mascaramento via `clip-path` e `mix-blend-mode` para transições orgânicas.
- **O "Sabor / Fator Extra"**: Identidade cromática aristocrática/editorial que se destaca imediatamente da onda dark-mode genérica, mantendo forte presença 3D/WebGL.
