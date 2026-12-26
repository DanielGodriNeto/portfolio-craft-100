# Z4 — Brutalismo Cinético, Cyber, Matrix & Estética Japão (`#16`–`#20`)

Dissecação técnica dos 5 portfólios de referência em estética brutalista cinética, cyber, shaders WebGL e minimalismo japonês, com métricas reais medidas via `measure_deep.py` e adaptações práticas para **Koi + Japão + Matrix + Neo + Programação**.

---

## 16. basement.studio (`https://basement.studio`)

### O Gimmick Principal
Brutalismo industrial de alta performance: estética monocromática (`#000`, `#e6e6e6`) cortada por laranja ácido (`#ff4d00`), tipografia técnica (`Geist` + `Geist Mono`), scrollytelling tátil e canvas WebGL persistente entre rotas sem recarregar o contexto 3D.

### Como funciona tecnicamente
- **Core Stack:** Next.js (App Router + SSR/ISR), React Three Fiber (R3F) + Drei, GSAP (`ScrollTrigger`) e Rive.
- **Arquitetura de Canvas Persistente:** Um único canvas WebGL fica montado no layout raiz; ao navegar entre case studies, a câmera, iluminação e shaders fazem morphing contínuo para o novo estado.
- **Scrollytelling & Shaders:** Biblioteca própria (`BSMNT Scrollytelling`) acoplada a pós-processamento GPU (CRT, grain, persistência de fósforo) e 269 CSS custom properties para tematização e layout.

### Métricas reais
- **Status / Load:** HTTP 200 | `177 ms`
- **Peso:** HTML `220.7 KB` | CSS `134.1 KB`
- **Conteúdo:** `406` palavras (`read_time: 122s`, `scan_time: 49s`)
- **DOM / Mídia:** `canvas: 0` (montado client-side), `svg: 11`, `img: 78`, `video: 0`
- **Craft Signals:** `keyframes: 13`, `css_vars: 269`, `backdrop_filter: 2`, `mix_blend_mode: 1`, `transform_3d: 1`
- **Paleta:** `#000`, `#fff`, `#ff4d00`, `#757575`, `#e6e6e6`, `#23232395`
- **Fontes:** `Geist`, `Geist Mono`, `Flauta`
- **Tech Signals:** `next`, `gsap`, `webgl`, `shader`, `rive`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- Trocar o laranja `#ff4d00` pelo verde fósforo Matrix (`#00ff66` / `#39ff14`) ou vermelho lacre japonês (*hanko* `#d92b2b`) sobre preto absoluto (`#000`).
- Usar `Geist Mono` (ou `JetBrains Mono`) para logs de sistema, coordenadas e timestamps em tempo real no topo/rodapé, mantendo o rigor industrial.
- Aplicar o padrão de **canvas persistente** para que a carpa Koi (ou cardume em shader/particle system) nade continuamente entre as seções/rotas sem resetar a simulação.

---

## 17. Obys Agency (`https://obys.agency`)

### O Gimmick Principal
Tipografia monumental cinética (`8rem` / `4rem`) com `mix-blend-mode` e `clip-path` agressivos, combinada com distorção líquida de imagens via WebGL e scroll com inércia pesada.

### Como funciona tecnicamente
- **Core Stack:** Scroll suave com inércia (estilo Locomotive Scroll + `ScrollerProxy`), GSAP (`ScrollTrigger`), Rive e camada WebGL/SheryJS para distorção de textura em hover.
- **Máscaras e Blend Modes:** Uso intenso de `clip-path` (`7` ocorrências) e `mix-blend-mode` (`3` ocorrências) para revelar títulos e imagens em camadas sobrepostas, além de `310` CSS variables controlando grid e escala fluida (`.694444vw`).

### Métricas reais
- **Status / Load:** HTTP 200 | `1052 ms`
- **Peso:** HTML `90.8 KB` | CSS `27.4 KB`
- **Conteúdo:** `1150` palavras (`read_time: 345s`, `scan_time: 138s`)
- **DOM / Mídia:** `canvas: 1`, `svg: 2`, `img: 38`, `video: 0`
- **Craft Signals:** `keyframes: 0`, `css_vars: 310`, `clip_path: 7`, `mix_blend_mode: 3`
- **Paleta:** `#000`, `#fff`, `#c9c9c9`, `#0000001a`
- **Fontes:** `Obys` (custom serif/display)
- **Tech Signals:** `rive`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- Usar `clip-path` em revelações de texto estilo *shoji* (portas deslizantes japonesas) ou *scanline* horizontal Matrix ao entrar na viewport.
- Aplicar distorção líquida (ripple shader) nas thumbnails de projetos ao passar o cursor, simulando a superfície da água onde a Koi nada.
- Combinar tipografia display gigante em inglês/japonês (kanji/katakana) com `mix-blend-mode: difference` sobre o canvas escuro.

---

## 18. Homunculus (`https://homunculus.jp`)

### O Gimmick Principal
Minimalismo editorial japonês fundido com WebGL orgânico: imagens retangulares que se deformam suavemente em toroides/malhas 3D ao hover, com tipografia bilíngue (`Zen Old Mincho` + `Noto Sans JP` + `Google Sans`).

### Como funciona tecnicamente
- **Core Stack:** Next.js, Three.js e shaders GLSL customizados (vertex + fragment).
- **Integração DOM + WebGL:** O HTML é mínimo (`14.6 KB`), enquanto o CSS (`274.1 KB`) e os shaders cuidam da sincronização entre elementos DOM e planos 3D no canvas, criando ondulações líquidas e transições geométricas fluidas sem sobrecarregar o texto.

### Métricas reais
- **Status / Load:** HTTP 200 | `1842 ms`
- **Peso:** HTML `14.6 KB` | CSS `274.1 KB`
- **Conteúdo:** `161` palavras (`read_time: 48s`, `scan_time: 19s`)
- **DOM / Mídia:** `canvas: 0` (injetado via JS), `svg: 0`, `img: 5`, `video: 0`
- **Craft Signals:** `keyframes: 3`, `backdrop_filter: 1`, `mix_blend_mode: 3`
- **Paleta:** `#000`, `#111`, `#999`, `#ccc`, `#fff` + transparências `rgba(255,255,255,0.2–0.4)`
- **Fontes:** `Zen Old Mincho`, `Noto Sans JP`, `Google Sans`, `Josefin Sans`, `monospace`
- **Tech Signals:** `next`, `webgl`, `glsl`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- Adotar a combinação tipográfica **Zen Old Mincho** (serifa japonesa clássica) + **Monospace** para criar contraste entre tradição japonesa e código/Matrix.
- Manter o texto ultra-enxuto (~150 palavras na home) para dar respiro visual (*Ma* — espaço negativo japonês) ao shader de fundo.
- Usar `rgba(255,255,255,0.2)` em bordas finas de 1px estilo HUD/terminal Neo.

---

## 19. Keita Yamada (`https://p5aholic.me`)

### O Gimmick Principal
Minimalismo extremo de código criativo: uma página ultra-leve (`3.5 KB` HTML, `7.5 KB` CSS) dominada por um único `<canvas>` fullscreen com shader GLSL generativo e tipografia suíça/japonesa (`Neue Montreal` + `Hiragino Sans`).

### Como funciona tecnicamente
- **Core Stack:** Astro (build estático ultra-rápido), Three.js + GLSL customizado (background generativo), GSAP, Alpine.js para estado reativo leve e Tweakpane em dev para calibrar uniforms dos shaders.
- **Eficiência:** Zero imagens (`img: 0`), zero SVGs, `5` usos de `mix-blend-mode` e apenas `6` CSS variables. Todo o impacto visual vem do shader em tempo real e da hierarquia tipográfica limpa.

### Métricas reais
- **Status / Load:** HTTP 200 | `430 ms`
- **Peso:** HTML `3.5 KB` | CSS `7.5 KB`
- **Conteúdo:** `53` palavras (`read_time: 16s`, `scan_time: 6s`)
- **DOM / Mídia:** `canvas: 1`, `svg: 0`, `img: 0`, `video: 0`
- **Craft Signals:** `keyframes: 0`, `css_vars: 6`, `mix_blend_mode: 5`
- **Paleta:** `#0d0d0d`, `#1a1a1a`, `#e6e6e6`, `#f2f2f2`, `#fff`
- **Fontes:** `Neue Montreal`, `Neue Montreal Mono`, `Hiragino Sans`, `Meiryo`
- **Tech Signals:** `astro`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- **Modelo ideal de performance:** usar Astro + 1 `<canvas>` fullscreen com shader GLSL (ex: chuva de caracteres Matrix sutil ou partículas de água/Koi em FBO) mantendo o bundle inicial minúsculo.
- Exibir apenas o essencial na primeira dobra (nome, cargo, navegação mínima e status de sistema) com `mix-blend-mode` sobre o canvas.

---

## 20. David Rudnick (`https://davidrudnick.org`)

### O Gimmick Principal
Anti-template brutalista e *cyber-sigilism*: a raiz redireciona/apresenta uma estética de arquivo rígido e minimalismo extremo (`terrain. studio for design and research`), subvertendo expectativas de portfólio comercial com densidade simbólica, tipografia customizada e ausência total de adornos CSS convencionais.

### Como funciona tecnicamente
- **Core Stack:** HTML estático puro (`3.2 KB`), `0.0 KB` de CSS externo, sem frameworks JS detectados na página inicial.
- **Filosofia Técnica:** Subversão completa da UI moderna — sem animações CSS, sem `border-radius`, sem gradientes genéricos. A força vem da direção de arte, iconografia sigilista/acid-graphics e arquitetura de arquivo.

### Métricas reais
- **Status / Load:** HTTP 200 | `1812 ms`
- **Peso:** HTML `3.2 KB` | CSS `0.0 KB`
- **Conteúdo:** `20` palavras (`read_time: 6s`, `scan_time: 2s`)
- **DOM / Mídia:** `canvas: 0`, `svg: 0`, `img: 1`, `video: 0`
- **Craft Signals:** `keyframes: 0`, `css_vars: 0`, `backdrop_filter: 0`, `mix_blend_mode: 0`
- **Paleta / Fontes / Tech Signals:** Nenhum extraído no CSS (estrutura minimalista/estática)

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- Incorporar **cyber-sigilism** nos ícones, selos (*hanko* digitais) e divisores de seção em SVG vetorial afiado.
- Tratar o portfólio como um **arquivo/terminal de pesquisa** (ex: índices numerados `001 // KOI_ENGINE`, metadados crus, zero arredondamento `border-radius: 0`), contrastando com a fluidez orgânica do canvas WebGL.
