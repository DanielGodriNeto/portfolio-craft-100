# Lote v2-04 — Storytelling de Scroll, Parallax 3D & Clip-Path Reveals (#031–#040)

Pesquisa e dissecação técnica de 10 portfólios e estúdios reais focados em narrativa guiada por scroll, profundidade 3D/WebGL e revelações por `clip-path` / transições contínuas. Zero blogs minimalistas.

---

### #031 — Lusion (https://lusion.co)
1. **Stack & Arquitetura:** Next.js + Astro (`next`, `astro`), 3 `<canvas>` WebGL ativos e 41 SVGs. Tipografia `Aeonik`, `IBMPlexMono` e `LusionMono` com escala fluida (`clamp(7em,8vw,20em)` até `13vw`).
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Experiência guiada por scroll que sincroniza câmera WebGL 3D com camadas DOM sobrepostas. Uso intenso de `transform_3d` (45 ocorrências) para profundidade espacial e transições contínuas entre cenas.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 114` | `html_kb: 58.4` | `css_kb: 88.3` | `word_count: 340` | `keyframes: 2` | `css_vars: 53` | `transform_3d: 45` | `mix_blend_mode: 1` | `colors`: `#000`, `#fff`, `#0ff`, `#c1ff00`, `#1a2ffb`.
4. **Takeaways Aplicáveis:** Manter o HTML inicial enxuto (58.4 KB, 114 ms) enquanto o canvas WebGL assume o peso visual; usar variáveis CSS (53 tokens) e `clamp()` para sincronizar tipografia gigante com o viewport 3D.

---

### #032 — Dennis Snellenberg (https://dennissnellenberg.com)
1. **Stack & Arquitetura:** GSAP + Locomotive Scroll + Rive (`gsap`, `locomotive`, `rive`), fonte customizada `'Dennis Sans'` com `clamp(3.25em, 7vw, 8em)` nos títulos.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Scroll inercial com Locomotive + ScrollTrigger conduzindo revelações de texto, cortinas de transição entre páginas e parallax sutil em imagens e botões magnéticos.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 1124` | `html_kb: 38.5` | `css_kb: 114.5` | `word_count: 177` | `keyframes: 8` | `css_vars: 29` | `transform_3d: 2` | `colors`: `#1c1d20`, `#e0d9d1`, `#f1f1f1`, `#ff4444`.
4. **Takeaways Aplicáveis:** Combinar scroll suave (Locomotive/Lenis) com poucos elementos pesados no DOM inicial (1 `<img>`, 3 `<svg>`) garante fluidez nas transições de cortina e micro-interações.

---

### #033 — Roman Jean-Elie (https://romanjeanelie.com)
1. **Stack & Arquitetura:** Next.js + GSAP + Three.js (`gsap`, `three`, `next`), 1 `<canvas>` e 9 `<img>`. Tipografia de alto impacto (`Anton-Regular`, `Inter_Bold`, `Inter_ExtraBold`) escalada por variável `--vr` e `vw` (`13vw`, `19vw`).
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Narrativa escura e cinematográfica orientada por scroll (SOTD), onde o progresso da rolagem controla sequências GSAP e o canvas Three.js em sincronia.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 148` | `html_kb: 53.0` | `css_kb: 50.9` | `word_count: 163` | `keyframes: 2` | `css_vars: 47` | `transform_3d: 2` | `colors`: `#000`, `#fff`, `#082138`, `#1f7bf3`, `#00ad4a`.
4. **Takeaways Aplicáveis:** Usar uma unidade de escala proporcional via CSS custom property (`--vr`) permite manter proporções exatas de tipografia e espaçamento em qualquer resolução durante animações de scroll.

---

### #034 — Cyd Stumpel (https://cydstumpel.nl)
1. **Stack & Arquitetura:** Next.js + GSAP + Rive (`gsap`, `rive`, `next`), 4 `<canvas>` e 43 `<svg>`. Fontes `Bueno` e `PixelOperator` com tokens extensivos.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Referência direta em `clip-path` reveals e CSS View Transitions: `clip_path_count: 18`, `mix_blend_mode_count: 12`, `keyframes_count: 35` e `473` variáveis CSS orquestrando máscaras e camadas de scroll.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 156` | `html_kb: 778.4` | `css_kb: 186.6` | `word_count: 468` | `keyframes: 35` | `css_vars: 473` | `clip_path: 18` | `mix_blend_mode: 12` | `backdrop_filter: 2`.
4. **Takeaways Aplicáveis:** `clip-path` animado em conjunto com `mix-blend-mode` e tokens CSS granulares cria revelações editoriais ricas sem depender exclusivamente de WebGL.

---

### #035 — David Heckhoff (https://david-hckh.com)
1. **Stack & Arquitetura:** WebGL (`webgl`) com arquitetura SPA leve (`html_kb: 4.0`, `css_kb: 54.3`). Tipografia `Urbanist` + `ProFontWindows` e `193` variáveis CSS.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Diorama 3D interativo em WebGL onde a navegação e o scroll conduzem a câmera por estações de projeto, apoiado por `clip-path` e `transform_3d` na camada de interface.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 312` | `html_kb: 4.0` | `css_kb: 54.3` | `word_count: 0` | `keyframes: 5` | `css_vars: 193` | `clip_path: 1` | `transform_3d: 1` | `colors`: `#f5efe6`, `#2d2a24`, `#2b4169`, `#263e82`.
4. **Takeaways Aplicáveis:** HTML mínimo (4 KB) com boot rápido (312 ms) delegando toda a cena para o bundle WebGL/JS e mantendo um sistema de design consistente via CSS vars.

---

### #036 — Aristide Benoist (https://aristidebenoist.com)
1. **Stack & Arquitetura:** SPA minimalista de altíssima precisão (`html_kb: 4.3`, `css_kb: 1.0`), fontes customizadas `"TNY"` e `"jws"`, renderização dinâmica via JS.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Transições contínuas de galeria e scroll fluido com distorção e interpolação em tempo real entre estado de lista e estudo de caso.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 604` | `html_kb: 4.3` | `css_kb: 1.0` | `word_count: 3` | `colors`: `#141414`, `#fff`, `#000`, `#bac4b8`.
4. **Takeaways Aplicáveis:** CSS inicial quase nulo (1.0 KB) e DOM enxuto reduzem o custo de layout/paint a zero antes da hidratação do motor de animação.

---

### #037 — Robin Mastromarino (https://robinmastromarino.com)
1. **Stack & Arquitetura:** Astro + WebGL (`webgl`, `astro`), 7 `<img>` e 2 `<svg>`. Tipografia em `vw`/`vh` (`15vw`, `14vw`, `8vw`, `4vh`).
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Scroll horizontal e distorção de imagem sincronizados com arraste e rolagem. Destaque extremo para `transform_3d_count: 162` no CSS para profundidade e posicionamento 3D das lâminas de projeto.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 1539` | `html_kb: 14.6` | `css_kb: 44.9` | `word_count: 213` | `keyframes: 6` | `css_vars: 5` | `transform_3d: 162` | `colors`: `#111`, `#fff`, `#f7f7f7`, `#919191`.
4. **Takeaways Aplicáveis:** `transform: translate3d` / `matrix3d` em larga escala (162 regras) mantém animações de parallax e galeria exclusivamente na thread de composição (GPU).

---

### #038 — Bruno Simon (https://bruno-simon.com)
1. **Stack & Arquitetura:** Next.js + Three.js + WebGL + Rive (`three`, `webgl`, `rive`, `next`), 1 `<canvas>` principal, 44 `<img>` e 7 `<svg>`. Fontes `Pally`, `Nunito` e `Amatic SC`.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Portfólio em mundo 3D interativo (física + Three.js) onde a exploração espacial substitui o scroll linear tradicional, com câmera 3D dinâmica e overlays DOM.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 1160` | `html_kb: 57.5` | `css_kb: 45.2` | `word_count: 552` | `keyframes: 1` | `css_vars: 12` | `colors`: `#251f2b`, `#1d1721`, `#ffceca`, `#d5ff95`, `#ffc67b`.
4. **Takeaways Aplicáveis:** Quando a narrativa é 100% espacial em `<canvas>`, ainda vale manter 552 palavras e 44 imagens acessíveis no DOM para SEO, fallback e leitura rápida.

---

### #039 — Jesse Zhou (https://jesse-zhou.com)
1. **Stack & Arquitetura:** WebGL/Three.js (`webgl`) em SPA ultra-compacta (`html_kb: 2.5`, `css_kb: 6.8`), 1 `<canvas>` e fonte `'Amatic SC'`.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Cena 3D interativa temática ("Jesse's Ramen") onde a câmera navega por objetos da loja para revelar seções de portfólio, usando `keyframes` (6) para transições de UI.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 198` | `html_kb: 2.5` | `css_kb: 6.8` | `word_count: 4` | `keyframes: 6` | `colors`: `#000000`, `#ffffff`, `#9400d3`.
4. **Takeaways Aplicáveis:** Cenário 3D único com pontos de interesse clicáveis/navegáveis reduz a complexidade de múltiplas páginas mantendo carregamento inicial abaixo de 200 ms.

---

### #040 — Resn (https://www.resn.co.nz)
1. **Stack & Arquitetura:** Aplicação WebGL proprietária com shell HTML mínimo (`html_kb: 4.2`, `css_kb: 1.0`), 1 `<img>` inicial.
2. **Storytelling de Scroll, Parallax 3D & Clip-Path:** Estúdio pioneiro em storytelling interativo 3D/WebGL, com transições contínuas de câmera, shaders customizados e manipulação espacial guiada por scroll e cursor.
3. **Métricas & Sinais (`measure_deep.py`):** `status: 200` | `load_ms: 102` | `html_kb: 4.2` | `css_kb: 1.0` | `word_count: 0` | `colors`: `#121212`, `#fff`, `rgb(40, 40, 40)`.
4. **Takeaways Aplicáveis:** Boot instantâneo (102 ms, 4.2 KB HTML) com paleta escura neutra (`#121212`) que prepara o palco sem flash visual antes da inicialização do motor 3D.
