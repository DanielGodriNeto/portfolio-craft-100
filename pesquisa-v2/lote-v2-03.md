# Lote v2-03 — Experiências WebGL, Three.js & Shaders Cinematográficos (#021 a #030)

### #021 — Bruno Simon (https://bruno-simon.com/)
- **Arquitetura Visual & Atmosfera:** Mundo 3D isométrico gamificado em tela cheia onde o portfólio funciona como um terreno dirigível com física rígida, placas interativas, rampas e easter eggs.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 1114 ms | `html_kb`: 57.5 KB | `css_kb`: 45.2 KB | `word_count`: 552 | `canvas`: 1, `img`: 44, `svg`: 7. Fontes: `Amatic SC`, `Nunito`, `Pally`. Paleta quente/lúdica sobre escuro: `#251f2b`, `#1d1721`, `#ff6a7c`, `#ffc67b`, `#d5ff95`, `#fff`.
- **Motor 3D, Shaders & Interatividade:** `three`, `webgl`, `rive`, `next`. Motor de física 3D acoplado a controles de teclado/toque, sombras projetadas em tempo real e transições espaciais contínuas sem páginas tradicionais.
- **Diferencial de Craft & Lição Aplicável:** Transformar navegação em brinquedo tátil memorável; quando a metáfora espacial é clara, o usuário explora o portfólio inteiro por curiosidade.

---

### #022 — Lusion (https://lusion.co/)
- **Arquitetura Visual & Atmosfera:** Estúdio 3D cinematográfico com cena espacial contínua, transições fluidas entre casos e estética editorial de alta precisão técnica.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 83 ms | `html_kb`: 58.4 KB | `css_kb`: 88.3 KB | `word_count`: 340 | `canvas`: 3, `svg`: 41 | `css_vars`: 53, `transform_3d`: 45. Fontes: `Aeonik`, `IBMPlexMono`, `LusionMono`. Paleta: `#000000`, `#2b2e3a`, `#f0f1fa`, `#0016ec`, `#1a2ffb`, `#c1ff00`, `#0ff`.
- **Motor 3D, Shaders & Interatividade:** `next`, `astro` + 3 `<canvas>` dedicados para renderização WebGL, pós-processamento, partículas e distorções de superfície reativas ao ponteiro e ao scroll.
- **Diferencial de Craft & Lição Aplicável:** Separação limpa entre tipografia fluida (`clamp()`) e múltiplos canvases WebGL sincronizados, mantendo carregamento inicial ultrarrápido (83 ms).

---

### #023 — Active Theory (https://activetheory.net/)
- **Arquitetura Visual & Atmosfera:** Experiência imersiva 100% orientada a canvas, com estética dark sci-fi, profundidade atmosférica e interface minimalista sobreposta.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 50 ms | `html_kb`: 11.2 KB | `css_kb`: 2.4 KB | `word_count`: 0 (DOM) | `css_vars`: 6. Fontes: `nbarchitekt`, `Helvetica`. Paleta: `#000`, `rgba(255,255,255,var(--baropacity, 0.9))`.
- **Motor 3D, Shaders & Interatividade:** `webgl`. Arquitetura SPA proprietária onde texto, navegação e transições vivem dentro do pipeline WebGL com shaders customizados de distorção e iluminação.
- **Diferencial de Craft & Lição Aplicável:** HTML inicial mínimo (11.2 KB) que entrega o controle total da experiência ao motor gráfico em 50 ms.

---

### #024 — Igloo Inc. (https://www.igloo.inc/)
- **Arquitetura Visual & Atmosfera:** Cena 3D cinematográfica de alto impacto com foco em renderização volumétrica, superfícies geladas/cristalinas e direção de arte de estúdio AAA.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 105 ms | `html_kb`: 1.4 KB | `css_kb`: 0.0 KB | `word_count`: 0 (DOM inicial). Shell ultraleve carregado dinamicamente via runtime JS/WebGL.
- **Motor 3D, Shaders & Interatividade:** Pipeline WebGL/Three.js com shaders customizados de refração, pós-processamento cinematográfico e câmera guiada por scroll e cursor.
- **Diferencial de Craft & Lição Aplicável:** Shell HTML de apenas 1.4 KB sem CSS bloqueante, priorizando boot imediato do ambiente 3D.

---

### #025 — Resn (https://resn.co.nz/)
- **Arquitetura Visual & Atmosfera:** Agência digital experimental com estética surrealista, micro-interações provocativas e narrativa visual não-linear.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 73 ms | `html_kb`: 4.2 KB | `css_kb`: 1.0 KB | `word_count`: 0 (DOM inicial) | `img`: 1. Paleta: `#121212`, `#fff`, `rgb(40, 40, 40)`.
- **Motor 3D, Shaders & Interatividade:** WebGL customizado com shaders de deformação, física de fluidos/partículas e feedback sonoro/visual contínuo ao movimento do mouse.
- **Diferencial de Craft & Lição Aplicável:** Identidade visual ousada que usa WebGL não como enfeite, mas como linguagem principal de marca.

---

### #026 — Aristide Benoist (https://www.aristidebenoist.com/)
- **Arquitetura Visual & Atmosfera:** Portfólio de desenvolvedor independente com foco em ritmo editorial, galerias espaciais e transições coreografadas em WebGL.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 880 ms | `html_kb`: 4.3 KB | `css_kb`: 1.0 KB | `word_count`: 3 (DOM inicial). Fontes customizadas: `TNY`, `jws`. Paleta sóbria: `#141414`, `#fff`, `#000`, `#bac4b8`.
- **Motor 3D, Shaders & Interatividade:** Canvas WebGL injetado via JS para planos de imagem com shaders de curvatura, inércia de scroll e transições suaves entre lista e detalhe.
- **Diferencial de Craft & Lição Aplicável:** Contenção cromática (`#141414` + `#bac4b8`) combinada com movimento orgânico de alta precisão.

---

### #027 — Robin Mastromarino (https://robinmastromarino.com/)
- **Arquitetura Visual & Atmosfera:** Portfólio de designer interativo com estética monocromática de alto contraste, tipografia gigante em viewport e distorções líquidas.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 1744 ms | `html_kb`: 14.6 KB | `css_kb`: 44.9 KB | `word_count`: 213 | `keyframes`: 6, `transform_3d`: 162, `img`: 7, `svg`: 2. Fontes: `A`, `M`. Escala tipográfica expressiva (`15vw`, `14vw`, `8vw`). Paleta: `#fff`, `#111`, `#000`, `#f7f7f7`, `#919191`.
- **Motor 3D, Shaders & Interatividade:** `webgl`, `astro`. Uso intenso de `transform_3d` (162 ocorrências) aliado a shaders WebGL de deslocamento e mascaramento no hover/scroll.
- **Diferencial de Craft & Lição Aplicável:** Combinar tipografia monumental (`15vw`) com deslocamento WebGL sutil cria presença editorial sem poluição visual.

---

### #028 — Kenta Toshikura (https://kentatoshikura.com/)
- **Arquitetura Visual & Atmosfera:** Portfólio japonês de estética etérea, tons pastel frios, gradientes suaves e composição espacial minimalista-cinematográfica.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 478 ms | `html_kb`: 51.9 KB | `css_kb`: 39.9 KB | `word_count`: 33 | `canvas`: 1, `svg`: 9, `keyframes`: 1. Fontes: `Basis`, `Brooklyn`, `Hiragino Kaku Gothic ProN`. Paleta: `#f0f2f2`, `#f0f3fa`, `#aec5e8`, `#d1c3e6`, `#f0ddff`, `#1e1e1e`, `#060506`.
- **Motor 3D, Shaders & Interatividade:** `next` + `<canvas>` WebGL dedicado para superfícies fluidas, refração suave e transições contínuas guiadas por scroll.
- **Diferencial de Craft & Lição Aplicável:** Uso de escala tipográfica proporcional em `vw` (ex: `4.44444vw`) alinhada a uma paleta fria coesa para manter elegância em qualquer resolução.

---

### #029 — Monopo London (https://monopo.london/)
- **Arquitetura Visual & Atmosfera:** Agência criativa nascida em Tóquio com estética neon-editorial, tipografia bilíngue (latim + japonês) e atmosfera sensorial.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 640 ms | `html_kb`: 128.2 KB | `css_kb`: 97.0 KB | `word_count`: 180 | `css_vars`: 22, `mix_blend_mode`: 1, `img`: 9, `svg`: 4. Fontes: `Roobert`, `Noto Sans CJK JP`. Paleta: `#fff`, `#000`, `#adff00`, `#666970`, `#ebebeb`.
- **Motor 3D, Shaders & Interatividade:** `lenis`, `rive`, `next`. Scroll com inércia (Lenis), animações vetoriais interativas (Rive) e camadas com `mix-blend-mode` sobre fundo reativo.
- **Diferencial de Craft & Lição Aplicável:** Acento ácido (`#adff00`) pontual sobre base monocromática e tipografia responsiva com `max(vw, px)` garantem legibilidade e impacto.

---

### #030 — basement.studio (https://basement.studio/)
- **Arquitetura Visual & Atmosfera:** Estúdio de engenharia e design com estética industrial-brutalista, modo escuro profundo, micro-detalhes técnicos e alta densidade de motion.
- **Tipografia, Cores & Dados Reais:** `load_ms`: 111 ms | `html_kb`: 220.7 KB | `css_kb`: 134.1 KB | `word_count`: 406 | `keyframes`: 13, `css_vars`: 269, `backdrop_filter`: 2, `mix_blend_mode`: 1, `img`: 78, `svg`: 11. Fontes: `Geist`, `Geist Mono`, `flauta`. Paleta: `#000`, `#ff4d00`, `#e6e6e6`, `#757575`, `#23232395`.
- **Motor 3D, Shaders & Interatividade:** `gsap`, `webgl`, `shader`, `rive`, `next`. Integração completa entre GSAP, shaders customizados WebGL e Rive para transições e objetos 3D interativos.
- **Diferencial de Craft & Lição Aplicável:** Sistema de design robusto (`269` CSS vars) com acento laranja (`#ff4d00`) e tipografia mono/sans da casa (`Geist`), mantendo 111 ms de resposta inicial.
