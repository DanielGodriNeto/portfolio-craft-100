# TOP 20 Gimmicks & Blueprint — Portfólio Zero Genérico

Consolidação técnica dos 20 portfólios de referência (`z1`–`z4`) e blueprint de 3 conceitos radicais para o portfólio do Daniel (**Koi + Japão + Matrix + Neo + Programação**).

---

## 1. Tabela Comparativa dos 20 Gimmicks

| # | Site | Gimmick Principal | Stack Técnica | Nível de Impacto |
|---|------|-------------------|---------------|------------------|
| 01 | **Bruno Simon** (`bruno-simon.com`) | Mundo 3D low-poly dirigível (jipe com física real) onde estações de projetos são triggers no mapa | Three.js, Cannon.js (`cannon-es`), Blender (`.glb`), Rive, Next.js | Extremo |
| 02 | **Jesse Zhou Ramen Shop** (`jesse-zhou.com`) | Barraquinha de ramen cyberpunk à noite com câmera orbital e objetos 3D clicáveis | Three.js, Blender, GLSL shaders customizados, `THREE.Raycaster` | Alto |
| 03 | **Henry Heffernan 3D OS** (`henryheffernan.com`) | Quarto retrô anos 90 em 3D com zoom em monitor CRT rodando um SO 2D funcional | Three.js, Blender (baked lighting), React SPA via `iframe` + `CSS3DRenderer` | Extremo |
| 04 | **Lusion** (`lusion.co`) | Fluido interativo "liquid glass" em 60/120 FPS com geometrias orgânicas reativas ao cursor | WebGL, GPGPU Navier-Stokes (Ping-Pong FBOs), Houdini FX, Next.js, Astro | Extremo |
| 05 | **Active Theory** (`activetheory.net`) | Universo 3D escuro com partículas néon e navegação por comando/intenção textual | Engine própria (Hydra), WebGL, compressão Draco, lazy-loading | Extremo |
| 06 | **Michel Thomaz** (`mthomaz.com`) | Direção de arte editorial cinemática: 8 canvas, 15 vídeos, tipografia monumental e vidro/lente | Next.js, Three.js, Rive, Webflow, `clamp()`, `backdrop-filter`, `mix-blend-mode` | Extremo |
| 07 | **Igloo Inc.** (`igloo.inc`) | Mundo ártico 3D controlado pelo scroll com refração de gelo, partículas GPGPU e texto SDF | Three.js / R3F, GSAP, Lenis, Houdini, GLSL (SDF + refração), KTX2 | Extremo |
| 08 | **Unseen Studio** (`unseen.co`) | Estética editorial limpa ancorada por 1 canvas WebGL fullscreen com chuva e refração física | WordPress, Three.js / R3F, GLSL shaders (refração/chuva), Draco/GLB | Alto |
| 09 | **Resn** (`resn.co.nz`) | Narrativa surrealista fullscreen com vórtices de partículas instanciadas e pós-processamento | Three.js, WebGL baixo nível, GLSL, GSAP (`ScrollTrigger`), bloom/grain | Alto |
| 10 | **Immersive Garden** (`immersive-g.com`) | Minimalismo tátil combinando 6 canvas WebGL com scroll sedoso e tipografia em `vw` | Next.js, Lenis, WebGL (GLSL/SDF/TSL), Rive, Lottie | Alto |
| 11 | **Poolsuite** (`poolsuite.net`) | Sistema operacional retrô anos 90 com janelas arrastáveis, dock pixel art e rádio persistente | Next.js, Window Manager customizado, Web Audio API, 312 CSS vars | Alto |
| 12 | **Lynn Fisher** (`lynnandtonic.com`) | "Resize Gimmick": redimensionar a janela transforma o site em um flipbook interativo | HTML/CSS puro, dezenas de `@media` queries granulares, CSS Grid, `clip-path` | Médio-Alto |
| 13 | **Jhey Tompkins** (`jhey.dev`) | Laboratório de "UI Impossível": toggles com física de mola, cubos 3D CSS e micro-interações | Astro, Rive, CSS Houdini (`@property`), Web Animations API / GSAP | Alto |
| 14 | **PavelDoGreat Fluid** (`paveldogreat.github.io/WebGL-Fluid-Simulation/`) | Simulação de fluidos Navier-Stokes 2D em tempo real a 60 FPS com bloom e vorticidade | Vanilla JS, WebGL puro, Ping-Pong FBOs (GLSL `splat`/`curl`/`advection`/`pressure`) | Extremo |
| 15 | **Chiara Luzzana** (`chiaraluzzana.com`) | Portfólio sensorial onde o som é a interface: cada scroll e hover dispara paisagens sonoras | Next.js, GSAP, Lenis, Three.js, Lottie, Web Audio API (gate explícito) | Alto |
| 16 | **basement.studio** (`basement.studio`) | Brutalismo industrial de alta performance com canvas WebGL persistente entre rotas | Next.js (App Router), R3F + Drei, GSAP (`ScrollTrigger`), Rive, 269 CSS vars | Alto |
| 17 | **Obys Agency** (`obys.agency`) | Tipografia monumental cinética com `clip-path`, `mix-blend-mode` e distorção líquida em hover | Locomotive Scroll + `ScrollerProxy`, GSAP, Rive, WebGL/SheryJS, 310 CSS vars | Alto |
| 18 | **Homunculus** (`homunculus.jp`) | Minimalismo editorial japonês bilíngue com imagens que se deformam em malhas 3D no hover | Next.js, Three.js, GLSL shaders customizados, `Zen Old Mincho` + `Noto Sans JP` | Alto |
| 19 | **Keita Yamada** (`p5aholic.me`) | Minimalismo extremo de código criativo: bundle minúsculo (3.5 KB HTML) + 1 canvas GLSL | Astro, Three.js + GLSL generativo, GSAP, Alpine.js, `mix-blend-mode` | Médio-Alto |
| 20 | **David Rudnick** (`davidrudnick.org`) | Anti-template brutalista e *cyber-sigilism*: estética de arquivo rígido sem adornos CSS | HTML estático puro (3.2 KB), 0 KB CSS externo, direção de arte sigilista | Médio-Alto |

---

## 2. Por que `mthomaz.com` e esses 20 humilham qualquer layout de "hero + cards"

O layout padrão de "hero centralizado + 3 cards em grid" falha porque trata um portfólio como um catálogo genérico de SaaS. Ele comunica **comoditização**, não autoria técnica. Os 20 sites analisados — e especialmente `mthomaz.com` — vencem em quatro frentes objetivas:

1. **Presença física e resposta imediata (primeiros 5 segundos):**
   Em vez de texto estático pedindo atenção, o visitante entra em um sistema vivo: um fluido Navier-Stokes (`Lusion`, `PavelDoGreat`), um mundo dirigível (`Bruno Simon`), um monitor CRT (`Henry Heffernan`) ou uma composição editorial com 8 canvas e 15 vídeos (`mthomaz.com`). A prova de capacidade técnica acontece **antes** de o usuário ler uma única linha de bio.
2. **Direção de arte com tensão e contraste:**
   `mthomaz.com` usa `clamp(4rem, 13.5vw, 14rem)` para escalar tipografia monumental contra overlays de `backdrop-filter` (37×) e `mix-blend-mode` (16×). `basement.studio` corta o preto absoluto com laranja ácido `#ff4d00` e fontes mono. `Homunculus` usa o espaço negativo japonês (*Ma*) com serifa clássica + monospace. Nenhum deles usa "cards com borda arredondada e sombra suave".
3. **Acoplamento entre DOM, Shader e Scroll:**
   Nos portfólios comuns, o scroll apenas move uma página vertical. Nos 20 analisados, o scroll dirige câmeras 3D (`Igloo`), distorce malhas (`Obys`, `Homunculus`), dispara áudio (`Chiara Luzzana`) ou mantém um canvas WebGL persistente entre rotas (`basement.studio`).
4. **Economia de texto com densidade visual:**
   Sites como `Keita Yamada` (53 palavras), `Homunculus` (161 palavras) e `Jesse Zhou` (4 palavras no DOM inicial) provam que menos texto + execução visual impecável geram mais autoridade do que parágrafos explicando o que o desenvolvedor sabe fazer.

---

## 3. 3 Conceitos Radicais (Zero Genérico) — Koi + Japão + Matrix + Neo + Programação

### Conceito A — Lago Zen Interativo em Tela Cheia
- **Visão:** Uma galeria/OS flutuante em tela cheia sobre o `koi-ascii` evoluído. O fundo é um lago escuro (`#030303`) com simulação de fluido sutil (inspirada em `PavelDoGreat` / `Lusion`) onde a carpa Koi em ASCII/shader nada continuamente e reage ao cursor com ondulações verde Matrix (`#00ff88`) e laranja Koi (`#ff4d2e`).
- **Interface & Óptica:** Painéis de vidro canelado / *shoji* translúcidos (`backdrop-filter` + `mix-blend-mode` como em `mthomaz.com`) flutuam sobre o lago. A navegação principal usa **Scroll Horizontal Infinito** com inércia (Lenis) para percorrer os projetos como estações de um jardim zen digital.
- **Diferencial Técnico:** Canvas persistente entre rotas (`basement.studio`), micro-interações táteis com CSS `@property` (`Jhey Tompkins`) e modo alternativo "Terminal / Zen" com transição por `clip-path`.

### Conceito B — Terminal Cyber-Shinjuku 3D
- **Visão:** Um ambiente 3D interativo em Three.js representando um quarto/bancada de desenvolvimento em Shinjuku à noite (`Henry Heffernan` × `Jesse Zhou`). No centro, um monitor CRT antigo exibe o "NeoOS" rodando em tempo real.
- **Interface & Interação:** Cada projeto é um **cartucho / disquete / módulo executável** na mesa. Ao clicar em um cartucho ou no monitor, a câmera faz `lerp` suave até a tela CRT (`THREE.Raycaster` + `CSS3DRenderer`/`iframe`), onde o usuário pode navegar por janelas estilo PC-98 japonês (`Poolsuite`) ou digitar comandos reais (`ls projetos`, `run koi-engine`) para inspecionar arquitetura e código.
- **Diferencial Técnico:** Iluminação *baked* no Blender + glTF comprimido com Draco + shader de scanline CRT e chuva Matrix na janela ao fundo.

### Conceito C — Revista Cinematográfica Split-Screen (`mthomaz.com` × Matrix)
- **Visão:** Uma publicação editorial interativa de alto contraste dividida em tela cheia (*split-screen* assimétrico). De um lado, tipografia monumental (`Zen Old Mincho` + `Geist Mono` em `clamp()`) com títulos que sofrem decodificação Matrix via SDF/shader; do outro, um canvas WebGL único com fluido/chuva reativa ao mouse (`Unseen Studio` / `Resn`).
- **Interface & Navegação:** O site funciona por **capítulos em tela cheia** (sem grid de cards). Cada capítulo revela um projeto com vídeo/demo em loop, `clip-path` estilo porta *shoji* (`Obys`) e metadados técnicos crus (`David Rudnick`). Inclui botão opcional de **áudio sutil** (desligado por padrão) sintetizado via Web Audio API pura (`Chiara Luzzana`) — água corrente e pulso digital ao trocar de capítulo.
- **Diferencial Técnico:** Bundle enxuto (`Astro` ou `Next.js` com lazy-loading), zero dependências pesadas de áudio (osciladores Web Audio API de 30–60 ms) e foco absoluto em direção de arte + performance a 60 FPS.
