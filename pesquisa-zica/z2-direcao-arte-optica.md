# Pesquisa Zica #2 — Direção de Arte Extrema & Óptica (`#06`–`#10`)

Análise técnica dos portfólios e estúdios de direção de arte extrema, óptica em tempo real e WebGL/shaders (`#06`–`#10`), com métricas reais medidas via `measure_deep.py` e adaptações práticas para o conceito **Koi + Japão + Matrix + Neo + Programação**.

---

## #06 — Michel Thomaz (`https://mthomaz.com/`)

### O Gimmick Principal
Direção de arte editorial cinemática de alta densidade visual: mistura tipografia display brutalista (`Bebas Neue`, `Newsreader`, `Geist`, `Manrope`) com **8 canvas**, **15 vídeos**, **131 SVGs** e **178 imagens**, usando `backdrop-filter` (37×), `mix-blend-mode` (16×), `clip-path` (10×) e `transform-3d` (42×) para criar profundidade espacial e transições fluidas entre cases.

### Como funciona tecnicamente
- **Stack detectada:** Next.js, Three.js, Rive e Webflow.
- **Camadas de composição:** Combina múltiplos `<canvas>` WebGL/Rive com vídeos HTML5 e overlays CSS (`mix-blend-mode` e `backdrop-filter`) para simular lente/vidro e profundidade 3D sem depender de um único monólito 3D.
- **Tipografia fluida:** Uso intensivo de `clamp()` (ex: `clamp(4rem, 13.5vw, 14rem)`) e 739 variáveis CSS para escalar títulos monumentais em qualquer viewport.

### Métricas reais
- **Status / Load:** `200` | `894 ms`
- **Peso:** `186.4 KB` HTML | `362.4 KB` CSS
- **Conteúdo:** `5543` palavras (`1663s` leitura / `665s` scan)
- **Elementos:** `8` canvas | `131` svg | `15` video | `178` img
- **Craft signals:** `78` keyframes | `739` CSS vars | `37` backdrop-filter | `16` mix-blend-mode | `10` clip-path | `42` transform-3d
- **Paleta:** `#fff`, `#000`, `#141414`, `#111013`, `#c49482`, `#e6d6cd`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- **Vidro fosco shoji + HUD Matrix:** Usar `backdrop-filter` e `mix-blend-mode` sobre um canvas de chuva Matrix sutil, criando painéis estilo *shoji* translúcidos que revelam código e carpas Koi nadando atrás.
- **Tipografia monumental:** Combinar fonte display condensada com kanji/katakana em `clamp()` gigante no fundo, enquanto os cases de programação aparecem em cards nítidos de alto contraste.

---

## #07 — Igloo Inc. (`https://www.igloo.inc/`)

### O Gimmick Principal
Mundo 3D ártico hiper-realista controlado pelo scroll: blocos de gelo procedurais com refração óptica, aberração cromática e partículas GPGPU que se reorganizam em formas 3D e tipografia ao passar o mouse, além de texto renderizado via **SDF (Signed Distance Fields)** com glitches na GPU.

### Como funciona tecnicamente
- **Stack:** Three.js / React Three Fiber + GSAP + Lenis (smooth scroll) + Houdini/Blender para geração procedural (VDB / crescimento de cristais).
- **Óptica & Shaders:** Vertex/fragment shaders customizados para refração interna do gelo, *internal scattering*, aberração cromática nas bordas e *bloom* nos pontos especulares.
- **GPGPU & SDF:** Simulação de partículas via ping-pong framebuffers na GPU (sem gargalo de CPU) e texto SDF para glitches e *scrambling* sem causar *DOM reflow*.
- **Otimização:** Texturas comprimidas em **KTX2** para reduzir VRAM e manter LCP rápido.
- *Nota de medição:* O HTML inicial é um shell SPA mínimo (`1.4 KB`, `0` palavras no HTML estático); toda a cena é montada via JS/WebGL no cliente.

### Métricas reais
- **Status / Load:** `200` | `146 ms` (shell SPA inicial)
- **Peso:** `1.4 KB` HTML | `0.0 KB` CSS (estático; assets carregados via bundle JS/WebGL)
- **Conteúdo (HTML inicial):** `0` palavras | `0` canvas/svg/img no HTML estático
- **Craft signals (CSS estático):** `0` (renderização 100% WebGL/JS)

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- **Água/vidro refrativo em vez de gelo:** Substituir os blocos de gelo por **lâminas de água ou vidro óptico** onde carpas Koi 3D/procedurais nadam por baixo, distorcendo o código Matrix que passa atrás.
- **Texto SDF com glitch Neo:** Renderizar títulos principais em SDF para aplicar efeito de *decodificação Matrix* (caracteres trocando para katakana/hex) direto no fragment shader a 60fps.

---

## #08 — Unseen Studio (`https://unseen.co`)

### O Gimmick Principal
Estética editorial refinada (`Neue Montreal` + `Saol Display`) ancorada por um **canvas WebGL único** em tela cheia que responde ao cursor e ao scroll com refração física, chuva/fluido em tempo real e transições orgânicas.

### Como funciona tecnicamente
- **Stack:** WordPress + Canvas WebGL único (`Three.js` / React Three Fiber / Drei) com shaders GLSL customizados.
- **Técnicas de Shader:** Shaders de refração, PBR estilizado e simulações de fluido/chuva (*WebGL Rain*, *WebGL Refraction*) escritos em GLSL puro, com geometrias otimizadas via Draco/GLB.
- **Equilíbrio DOM + WebGL:** Mantém o HTML enxuto (`160` palavras, `1` canvas, `19` SVGs) para que a tipografia editorial e o canvas WebGL respirem juntos sem poluição visual.

### Métricas reais
- **Status / Load:** `200` | `1396 ms`
- **Peso:** `81.6 KB` HTML | `61.2 KB` CSS
- **Conteúdo:** `160` palavras (`48s` leitura / `19s` scan)
- **Elementos:** `1` canvas | `19` svg | `0` video | `1` img
- **Craft signals:** `1` keyframe | `74` CSS vars | `2` clip-path | `2` transform-3d
- **Fontes:** `Neue Montreal`, `Saol Display`
- **Paleta:** `#fff`, `#212121`, `#000`, `#efded9`, `#cacaca`, `rgb(255,105,0)`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- **Um único canvas WebGL como palco:** Em vez de vários widgets pesados, usar 1 canvas de fundo com efeito de **chuva + refração na superfície da água** (inspirado no *WebGL Rain* da Unseen), onde gotas criam ondulações que distorcem a grade Matrix.
- **Contraste editorial:** Tipografia limpa e espaçada para explicar projetos de engenharia, deixando o espetáculo óptico restrito ao canvas e ao hover dos cards.

---

## #09 — Resn (`https://resn.co.nz`)

### O Gimmick Principal
Narrativa interativa surrealista e atmosférica: experiências WebGL em tela cheia onde o usuário navega por ambientes 3D oníricos com deformação geométrica na GPU, vórtices de partículas e pós-processamento cinematográfico.

### Como funciona tecnicamente
- **Stack:** Three.js + WebGL de baixo nível + GLSL customizado + GSAP (`ScrollTrigger`).
- **Shaders & Pós-processamento:** Vertex shaders para deformar milhares de instâncias simultaneamente (pétalas, partículas em vórtice) e fragment shaders com ruído Simplex/Perlin para superfícies líquidas/iridescentes, somados a passes de *depth of field*, *chromatic aberration*, *grain* e *bloom*.
- *Nota de medição:* Assim como a Igloo, o HTML inicial é um shell mínimo (`4.2 KB`, `#121212`, `0` palavras no HTML estático) que inicializa toda a experiência via JS/WebGL.

### Métricas reais
- **Status / Load:** `200` | `98 ms` (shell inicial)
- **Peso:** `4.2 KB` HTML | `1.0 KB` CSS
- **Conteúdo (HTML inicial):** `0` palavras | `1` img
- **Paleta:** `#121212`, `#fff`, `rgb(40, 40, 40)`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- **Vórtice de dados + pétalas/escamas:** Usar instancing na GPU (vertex shader) para fazer **partículas de código verde/ciano ou pétalas de cerejeira digitais** seguirem um fluxo em espiral ao redor do cursor.
- **Pós-processamento Neo:** Aplicar *chromatic aberration* sutil + *film grain* em fundo `#121212` para dar o clima sombrio e cinematográfico de *Matrix* sem perder legibilidade.

---

## #10 — Immersive Garden (`https://immersive-g.com`)

### O Gimmick Principal
Direção de arte minimalista e tátil que combina **6 canvas WebGL** com **Lenis** (scroll suave), **Rive** e **Lottie**, usando tipografia clássica (`PSTimes`, `HelveticaNeue`) em escala fluida (`vw`) sobre fundo `#030303` / `#e8e8e8` com acentos `#ff0` e `#90ee90`.

### Como funciona tecnicamente
- **Stack detectada:** Next.js, Lenis, WebGL (Three.js / shaders GLSL / SDF / TSL), Rive e Lottie.
- **Sincronização DOM-3D:** Usa Lenis + timelines para acoplar o scroll ao estado dos 6 canvas e animações vetoriais (Rive/Lottie), mantendo o HTML leve (`472` palavras) e carregamento rápido (`370 ms`).
- **Tipografia em `vw`:** Tamanhos calculados em `vw` (`3.888vw`, `1.944vw`, `0.972vw`) para manter proporção exata de pôster gráfico em telas largas.

### Métricas reais
- **Status / Load:** `200` | `370 ms`
- **Peso:** `227.7 KB` HTML | `110.0 KB` CSS
- **Conteúdo:** `472` palavras (`142s` leitura / `57s` scan)
- **Elementos:** `6` canvas | `2` svg | `0` video | `39` img
- **Craft signals:** `0` keyframes | `4` CSS vars | `0` backdrop-filter | `0` mix-blend-mode
- **Fontes:** `PSTimes`, `HelveticaNeueRegular`, `HelveticaNeueLight`
- **Paleta:** `#e8e8e8`, `#030303`, `#000`, `#ff0`, `#90ee90`, `#a6a6a6`

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
- **Jardim digital interativo:** Usar **Lenis** para scroll sedoso onde cada seção é um "lago" diferente (canvas leve ou Rive) com uma carpa Koi estilizada reagindo à velocidade do scroll.
- **Acento verde Matrix (`#90ee90`) em fundo `#030303`:** Adotar a paleta escura quase pura (`#030303`) com verde fosforescente discreto (`#90ee90`) para estados ativos, cursores e tags de código.
