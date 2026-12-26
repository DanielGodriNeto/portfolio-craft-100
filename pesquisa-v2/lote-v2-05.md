# Lote V2-05 — Tipografia Monumental (`10vw–25vw`) & Editorial Brutalista/Luxo (#041–#050)

Dissecação de 10 portfólios reais com foco em escala tipográfica monumental, estética editorial brutalista e direção de arte de luxo, com métricas reais coletadas via `measure_deep.py`.

---

### #041 — Niccolò Miranda — Paper Portfolio (https://www.niccolomiranda.com)
- **Conceito & Direção:** Portfólio-manifesto que emula um jornal impresso de vanguarda/editorial brutalista em papel envelhecido (`#cdc6be`) e tinta carvão (`#1d1d1b`). Rejeita o minimalismo SaaS em favor de densidade tipográfica e textura física.
- **Tipografia & Hierarquia:** Escala monumental de `20vw` no display principal, acompanhada de `7vw`, `6vw` e `2.25vw`. Combina a display condensada `Canopee` com a serifa editorial `Editorial New` e `monospace` para metadados.
- **Layout, Grid & Ritmo:** Estrutura de colunas de jornal com filetes divisórios, blocos assimétricos e 33 imagens tratadas em alto contraste. `670` palavras com ritmo de leitura editorial (`read_time_sec: 201`, `scan_time_sec: 80`).
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 797`, `html_kb: 66.2`, `css_kb: 104.5`. Stack: `gsap`, `locomotive`, `rive`, `next`, `webflow`. Sinais: `transform_3d_count: 43`, `mix_blend_mode_count: 2`, `keyframes_count: 3`, `2` elementos `<canvas>`.

### #042 — Zajno Digital Studio (https://zajno.com)
- **Conceito & Direção:** Estúdio digital com estética brutalista-industrial de alto impacto, ancorada em tipografia monumental que ocupa quase toda a largura da viewport, contrastando branco/cinza claro (`#ebebeb`, `#fff`) com preto (`#1a1a1a`) e vermelho ácido (`#ff3928`).
- **Tipografia & Hierarquia:** Escala massiva puramente em `vw`: `16.1458vw`, `16vw`, `12.1094vw` e `8.9955vw` para títulos, descendo para `4vw`, `3.0273vw` e `.8333vw` no corpo. Fontes proprietárias `s` e `s26`.
- **Layout, Grid & Ritmo:** Composição enxuta e agressiva (`273` palavras, `1` imagem, `1` canvas), onde o próprio texto monumental funciona como arquitetura visual e elemento gráfico dominante.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 716`, `html_kb: 24.2`, `css_kb: 44.8`. Sinais: `clip_path_count: 16`, `transform_3d_count: 15`, `css_vars_count: 60`, `keyframes_count: 1`, `6` SVGs e `1` `<canvas>` para interações de superfície.

### #043 — David Hellmann (https://www.davidhellmann.com)
- **Conceito & Direção:** Portfólio de designer e desenvolvedor com abordagem editorial contemporânea, unindo tipografia monumental responsiva a superfícies translúcidas e acentos cromáticos de alta saturação (`#bdf8b5`, `#f8f2b5`, `#8c0000`).
- **Tipografia & Hierarquia:** Display principal em `min(12vw, 13.5rem)`, combinado com sistema completo de variáveis (`--text-4xl` até `--text-2xs`). Mistura `Bitter Variable` (serifa), `Geomanist` / `Poppins` (sans) e `JetBrains Mono Variable` (mono).
- **Layout, Grid & Ritmo:** Página enxuta (`168` palavras, `10` imagens, `27` SVGs) com bordas arredondadas variadas (`--radius-full`, `--radius-3xl`, `0`) que quebram a rigidez do grid sem perder a legibilidade editorial.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 2714`, `html_kb: 125.9`, `css_kb: 82.0`. Stack: `tailwind`. Sinais: `css_vars_count: 344`, `backdrop_filter_count: 18`, `keyframes_count: 6`, `clip_path_count: 1`.

### #044 — Obys Agency (https://obys.agency)
- **Conceito & Direção:** Agência criativa referência em brutalismo editorial de luxo. Paleta austera em preto, branco e cinza (`#000`, `#fff`, `#c9c9c9`) com foco absoluto em direção de arte tipográfica e ritmo de galeria.
- **Tipografia & Hierarquia:** Base fluida em `.694444vw` com títulos de `8rem` e `4rem` (escala efetiva monumental acima de `11vw` em desktop). Uso exclusivo da família proprietária `Obys` / `Obys, serif`.
- **Layout, Grid & Ritmo:** Ritmo editorial denso (`1150` palavras, `38` imagens, `read_time_sec: 345`), alternando blocos de texto disciplinados com vitrines visuais de grande formato e zero `border-radius` (`border_radius_freq: []`).
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 1473`, `html_kb: 90.8`, `css_kb: 27.4`. Stack: `rive`. Sinais: `css_vars_count: 310`, `clip_path_count: 7`, `mix_blend_mode_count: 3`, `1` `<canvas>`.

### #045 — Cyd Stumpel (https://cydstumpel.nl)
- **Conceito & Direção:** Portfólio brutalista experimental de forte personalidade gráfica, misturando tipografia condensada gigante com estética pixel/retro e paleta vibrante (`#fc0`, `#ba0075`, `#00ff00`, `#47b5ff`, `#680112`).
- **Tipografia & Hierarquia:** Escala monumental fluida com `7.6058vw` (`--font-size-300`), `3.1746vw` e sistema granular de tokens. Contraste extremo entre `Bueno` (condensada de alto impacto) e `PixelOperator` (`Courier New`).
- **Layout, Grid & Ritmo:** Composição dinâmica (`468` palavras, `43` SVGs, `4` canvas) com uso intenso de camadas sobrepostas e recortes geométricos.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 197`, `html_kb: 778.4`, `css_kb: 186.6`. Stack: `gsap`, `rive`, `next`. Sinais: `css_vars_count: 473`, `keyframes_count: 35`, `clip_path_count: 18`, `mix_blend_mode_count: 12`, `backdrop_filter_count: 2`.

### #046 — Dennis Snellenberg (https://dennissnellenberg.com)
- **Conceito & Direção:** Portfólio de designer/desenvolvedor freelance que equilibra elegância editorial com escala monumental em movimento (marquee/hero), usando paleta sóbria (`#1c1d20`, `#e0d9d1`, `#f1f1f1`, `#ff4444`).
- **Tipografia & Hierarquia:** Títulos monumentais em `clamp(3.25em, 7vw, 8em)` e `clamp(2.66em, 4.65vw, 5.32em)`, com base fluida `clamp(16px, 1.2vw, 19px)`. Fonte proprietária `'Dennis Sans'`.
- **Layout, Grid & Ritmo:** Estrutura limpa e direta (`177` palavras, `1` imagem principal na home, `3` SVGs), priorizando espaço negativo generoso e transição fluida entre seções.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 1018`, `html_kb: 38.5`, `css_kb: 114.5`. Stack: `gsap`, `locomotive`, `rive`. Sinais: `css_vars_count: 29`, `keyframes_count: 8`, `transform_3d_count: 2`.

### #047 — ToyFight (https://www.toyfight.co)
- **Conceito & Direção:** Estúdio criativo com estética editorial brutalista polida, combinando fundo creme/off-white (`#faf6ef`, `#f1ede7`) e preto profundo (`#0d0d0e`) com tipografia expressiva e objetos 3D.
- **Tipografia & Hierarquia:** Base em `62.5%` com headlines em `clamp(7.2rem, 3.7714rem + 3.3482vw, 10.2rem)` (`102px+`) e `clamp(3.6rem, 1.5199rem + 5.5470vw, 7.2rem)`. Trio tipográfico de peso: `FKRasterGrotesk`, `SpeziaCondensed` e `SpeziaMono`.
- **Layout, Grid & Ritmo:** Layout enxuto (`266` palavras, `2` imagens, `5` SVGs) com forte contraste entre blocos condensados e metadados monoespaçados.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 768`, `html_kb: 129.9`, `css_kb: 47.4`. Stack: `gsap`, `lenis`, `rive`, `spline`, `next`. Sinais: `keyframes_count: 4`, `backdrop_filter_count: 4`, `mix_blend_mode_count: 2`, `clip_path_count: 1`, `transform_3d_count: 1`.

### #048 — makemepulse (https://www.makemepulse.com)
- **Conceito & Direção:** Estúdio criativo global com direção de arte editorial contemporânea, alternando superfícies neutras (`#0f0f0f`, `#f2f2f2`, `#bcbec0`) com acento coral (`#ea6161`) e forte presença tipográfica.
- **Tipografia & Hierarquia:** Escala monumental de `8.75rem` (`140px`), `6.5625rem` (`105px`) e `5rem` (`80px`), pareando `Beatrice Display` nos títulos com `Biotif` no corpo.
- **Layout, Grid & Ritmo:** Estrutura modular bem resolvida (`390` palavras, `11` imagens, `8` SVGs, `1` iframe), mantendo respiro entre grandes blocos de display e conteúdo técnico.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 115`, `html_kb: 221.9`, `css_kb: 202.9`. Stack: `gsap`, `lenis`, `webgl`, `lottie`, `tailwind`, `next`, `astro`. Sinais: `css_vars_count: 528`, `keyframes_count: 6`, `backdrop_filter_count: 4`, `clip_path_count: 2`, `transform_3d_count: 2`.

### #049 — basement.studio (https://www.basement.studio)
- **Conceito & Direção:** Estúdio de produto e engenharia com estética brutalista-técnica de alto contraste (`#000`, `#e6e6e6`, `#757575`) e laranja industrial (`#ff4d00`), tratando o portfólio como um manifesto de engenharia visual.
- **Tipografia & Hierarquia:** Hierarquia rígida com `Geist`, `Geist Mono` e `--font-flauta`, utilizando tamanhos de `3.5rem!important` e `2.75rem!important` combinados com micro-rótulos técnicos de `.75rem` e `10px`.
- **Layout, Grid & Ritmo:** Densidade visual elevada (`406` palavras, `78` imagens, `11` SVGs) em grid rigoroso com cantos retos dominantes e marcações técnicas explícitas.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 309`, `html_kb: 220.7`, `css_kb: 134.1`. Stack: `gsap`, `webgl`, `shader`, `rive`, `next`. Sinais: `css_vars_count: 269`, `keyframes_count: 13`, `backdrop_filter_count: 2`, `mix_blend_mode_count: 1`, `transform_3d_count: 1`.

### #050 — REJOUICE® (https://www.rejouice.com)
- **Conceito & Direção:** Portfólio de estúdio com estética editorial de luxo cinematográfica. Paleta minimalista (`#000`, `#fff`, `#f7f7f7`, `#8f8f8f`) desenhada para dar protagonismo absoluto a tipografia suíça e vídeo em tela cheia.
- **Tipografia & Hierarquia:** Uso consistente de `SuisseIntl` com escala fluida `6.2rem`, `min(4.306vw, 82.6667px)` e `2.667vw` para chamadas principais.
- **Layout, Grid & Ritmo:** Ritmo audiovisual intenso (`526` palavras, `8` vídeos, `50` imagens, `9` SVGs), alternando seções tipográficas limpas com blocos de mídia em alta resolução.
- **Interação, Motion & Código (measure_deep):** Status `200`, `load_ms: 160`, `html_kb: 177.0`, `css_kb: 45.9`. Stack: `rive`. Sinais: `css_vars_count: 134`, `transform_3d_count: 5`, `mix_blend_mode_count: 2`, `clip_path_count: 2`.
