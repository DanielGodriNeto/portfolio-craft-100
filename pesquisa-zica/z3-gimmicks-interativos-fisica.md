# Z3 — Gimmicks Interativos, Física & Áudio (#11–#15)

Dissecação técnica dos 5 portfólios/experiências de referência em gimmicks interativos, física em tempo real e áudio web.

---

## 11. Poolsuite (`https://poolsuite.net`)

### O Gimmick Principal
Um sistema operacional retrô dos anos 90 rodando dentro do navegador: janelas arrastáveis, redimensionáveis e sobrepostas com z-index gerenciado, dock de ícones pixel art, player de rádio contínua estilo Winamp/Macintosh clássico e vídeos lo-fi em loop sincronizados ao fundo.

### Como funciona tecnicamente
- **Stack detectado:** Next.js (`next`), CSS extenso (`139.5 KB`) com **312 CSS custom properties** e **7 `@keyframes`**.
- **Window Manager:** Estado centralizado no layer raiz da aplicação gerencia coordenadas `(x, y)`, dimensões, foco (`z-index`) e estados de minimizar/fechar das janelas sem desmontar o player de áudio.
- **Tipografia & Estética:** Fontes bitmap/retrô reais (`ChiKareGo2`, `Perfect DOS VGA 437`, `Argent Pixel`, `ITC Garamond`) combinadas com bordas secas (`border-radius: 0` dominante em 22 regras, `4px` em 17).
- **Streaming de Áudio Persistente:** O elemento de áudio (HTML5 Audio / Web Audio API) é desacoplado das janelas individuais para não interromper a reprodução ao alternar canais, minimizar janelas ou navegar entre pseudo-apps.

### Métricas reais
- **Status:** `200` | **Load:** `339 ms`
- **HTML:** `5.0 KB` | **CSS:** `139.5 KB` | **Palavras:** `0` (interface puramente visual/OS)
- **Elementos:** `0` canvas, `0` svg, `0` video no HTML inicial (hidratado via Next.js), `2` img
- **Craft Signals:** `7` keyframes, `312` CSS vars, `0` backdrop-filter, `0` mix-blend-mode

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
Transformar uma seção ou modo alternativo em um **"Neo-Tokyo Terminal OS"**: janelas arrastáveis estilo CRT/PC-98 japonês com barra de título em kanji/katakana, um mini-player de lo-fi/synthwave japonês persistente no rodapé e janelas que abrem projetos como se fossem executáveis (`.exe` / `.sh`) com chuva Matrix sutil no papel de parede.

---

## 12. Lynn Fisher (`https://lynnandtonic.com`)

### O Gimmick Principal
O **"Resize Gimmick"**: ao redimensionar manualmente a largura da janela do navegador, o site não apenas adapta o grid — ele se transforma em um flipbook interativo, mudando completamente ilustrações, paleta de cores, tipografia e composição a cada faixa de pixels.

### Como funciona tecnicamente
- **Stack detectado:** HTML/CSS puro (`0` frameworks JS detectados), **28 CSS custom properties**, **2 `clip-path`** e **1 SVG** inline.
- **Media Queries Granulares:** Dezenas de breakpoints customizados (`@media (min-width: ...)` / `@media (max-width: ...)`) mapeiam estados visuais distintos em vez dos 3 breakpoints tradicionais (`sm/md/lg`).
- **CSS Grid & Flexbox:** Elementos trocam de linha/coluna, escala tipográfica (`calc(var(--font-xxl) - 0.6rem)`) e visibilidade conforme a largura exata do viewport.
- **Identidade Visual Enxuta:** Paleta minimalista (`#e4e2d7`, `#ff3b3b`, `#111`) com fontes display customizadas (`Hubano-Rough`, `SydoniaAtramentiqua`).

### Métricas reais
- **Status:** `200` | **Load:** `408 ms`
- **HTML:** `3.6 KB` | **CSS:** `19.8 KB` | **Palavras:** `15` (leitura `4 s`)
- **Elementos:** `0` canvas, `1` svg, `0` video, `0` img
- **Craft Signals:** `0` keyframes, `28` CSS vars, `2` clip-path

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
Criar um easter egg responsivo na página inicial ou no card de perfil: conforme o visitante redimensiona a janela (ou arrasta um slider de "largura"), o **Koi** nada/muda de fase (de carpa tradicional em tela larga → código binário Matrix em tela média → símbolo kanji/Neo minimalista em tela estreita) usando apenas `@media` queries e `clip-path` sem custo de JS.

---

## 13. Jhey Tompkins (`https://jhey.dev`)

### O Gimmick Principal
Laboratório vivo de **"UI Impossível"**: micro-interações físicas, toggles com física de mola, cubos 3D em CSS, sliders elásticos e componentes interativos que misturam CSS moderno (`@property`), Rive e SVG/Canvas com precisão matemática.

### Como funciona tecnicamente
- **Stack detectado:** Astro (`astro`) + Rive (`rive`), **19 `@keyframes`**, **227 CSS custom properties**, **4 `backdrop-filter`**, **5 `mix-blend-mode`** e **1 `clip-path`**.
- **CSS Houdini (`@property`):** Registro de propriedades customizadas tipadas para interpolar gradientes, ângulos e variáveis numéricas diretamente no compositor do navegador.
- **Animação Híbrida:** Combina `requestAnimationFrame`, Web Animations API / GSAP e assets vetoriais interativos em **Rive** (`1` canvas + `15` SVGs).
- **Tokens Semânticos:** Escala tipográfica e de raios totalmente tokenizada (`--text-title`, `--text-prose`, `--radius-sm/md/lg`, `rgb(from red r g b)`).

### Métricas reais
- **Status:** `200` | **Load:** `303 ms`
- **HTML:** `37.8 KB` | **CSS:** `55.1 KB` | **Palavras:** `94` (leitura `28 s`)
- **Elementos:** `1` canvas, `15` svg, `0` video, `1` img
- **Craft Signals:** `19` keyframes, `227` CSS vars, `4` backdrop-filter, `5` mix-blend-mode, `1` clip-path

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
Construir **3–4 micro-gimmicks táteis** espalhados pelo portfólio usando `@property` + CSS vars:
1. Um switch **"Matrix Mode / Zen Mode"** com física elástica e brilho neon verde/vermelho.
2. Um card de projeto com borda animada via `@property --angle` simulando um selo hanko japonês girando ou varredura de terminal.
3. Botões com feedback tátil imediato (`transform` + `mix-blend-mode`).

---

## 14. PavelDoGreat Fluid (`https://paveldogreat.github.io/WebGL-Fluid-Simulation/`)

### O Gimmick Principal
Simulação de fluidos **Navier-Stokes 2D em tempo real a 60 FPS** diretamente no navegador: cada movimento do mouse ou toque injeta cor e velocidade em um fluido viscoso com vorticidade, pressão e pós-processamento de *bloom* e *sunrays*.

### Como funciona tecnicamente
- **Stack detectado:** Vanilla JS + **WebGL** puro (`webgl`), sem Three.js ou engines pesados — apenas um wrapper WebGL enxuto (`6.6 KB` HTML, `4.0 KB` CSS).
- **Pipeline de Fragment Shaders (GLSL) com Ping-Pong:**
  1. `splat.frag`: injeta força e cor (dye) a partir das coordenadas do ponteiro.
  2. `curl.frag` + `vorticity.frag`: calcula e preserva redemoinhos para evitar dissipação artificial.
  3. `advection.frag`: advecção semi-Lagrangiana movendo velocidade e tinta pelo campo.
  4. `divergence.frag` + `pressure.frag` (20–40 iterações): resolve a equação de Poisson para manter o fluido incompressível.
  5. `gradientSubtract.frag` + `display.frag`: projeta a velocidade livre de divergência e aplica *bloom*.
- **Otimização:** Grade interna reduzida (ex.: 128×128 ou 256×256) desacoplada da resolução da tela, usando texturas `half-float` / `float` e um único quad fullscreen (`gl.TRIANGLE_STRIP`).

### Métricas reais
- **Status:** `200` | **Load:** `378 ms`
- **HTML:** `6.6 KB` | **CSS:** `4.0 KB` | **Palavras:** `4`
- **Elementos:** `1` canvas, `0` svg, `0` video, `2` img
- **Craft Signals:** `1` keyframe, `0` CSS vars, `1` mix-blend-mode

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
Usar uma versão **subtil e otimizada** desse shader de fluido como **lagoa interativa para o Koi**:
- Fundo escuro (`#050a08`) com tinta verde Matrix (`#00ff88`) e vermelho/laranja Koi (`#ff4d2e`).
- Quando o cursor passa ou o Koi nada, ele deixa rastros fluidos suaves na água (em baixa opacidade atrás do conteúdo principal, com grade 128×128 para manter 60 FPS sem fritar GPU).

---

## 15. Chiara Luzzana (`https://www.chiaraluzzana.com`)

### O Gimmick Principal
Portfólio sensorial de sound design onde **o som é a interface**: o usuário ativa o áudio explicitamente na entrada, e cada scroll, hover e transição entre projetos dispara paisagens sonoras sincronizadas com uma esfera/partículas 3D e animações vetoriais de ondas sonoras.

### Como funciona tecnicamente
- **Stack detectado:** Next.js (`next`), **GSAP** (`gsap`) e **Lenis** (`lenis`) para virtual scroll com inércia/momentum.
- **3D & Vetores:** `1` `<canvas>` (Three.js com iluminação direcional sobre esquema monocromático `#0a1733`) + `11` `<svg>` + animações Lottie para ondas sonoras e partituras.
- **Arquitetura de Áudio Web:** Motor customizado sobre HTML5/Web Audio API com gate explícito de *"Enable Sound"* (para respeitar políticas de autoplay dos navegadores, especialmente Safari), sincronizando trilha ambiente, cliques de UI e stems dos projetos.

### Métricas reais
- **Status:** `200` | **Load:** `2191 ms` (mais pesado pela carga inicial de mídia/3D)
- **HTML:** `24.0 KB` | **CSS:** `72.1 KB` | **Palavras:** `206` (leitura `62 s`)
- **Elementos:** `1` canvas, `11` svg, `0` video, `1` img
- **Craft Signals:** `0` keyframes CSS (motion delegado ao GSAP + Lenis)

### Como adaptar para Koi + Japão + Matrix + Neo + Programação
Adicionar um **botão opcional de "Som Ambiente" (desligado por padrão)** no topo:
- Ao ativar, toca um som sutil de água corrente + sino japonês (shishi-odoshi) ou *hum* digital de terminal.
- Micro-sons sintetizados via **Web Audio API pura** (osciladores curtos de 30–60 ms, zero arquivos MP3 pesados) ao passar o mouse em links, trocar de modo ou clicar em cards de projeto.
