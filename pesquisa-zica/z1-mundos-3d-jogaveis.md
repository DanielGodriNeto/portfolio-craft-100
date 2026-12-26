# Z1 — Mundos 3D Jogáveis & Ambientes Exploráveis (`#01`–`#05`)

Pesquisa técnica e dissecação dos 5 portfólios de referência em mundos 3D jogáveis e ambientes WebGL exploráveis.

---

### #01 — Bruno Simon (https://bruno-simon.com)
- **O Gimmick Principal (primeiros 5s):** Um jipe/carrinho em miniatura cai em um mundo 3D low-poly interativo onde você dirige livremente (WASD / setas) para atropelar cones, fazer manobras em rampas e visitar estações de projetos espalhadas pelo mapa.
- **Como funciona tecnicamente:**
  - **Engine 3D + Física:** Three.js para renderização WebGL sincronizado quadro a quadro (`requestAnimationFrame`) com Cannon.js (`cannon-es`) para física de corpos rígidos, suspensão e colisão de rodas via raycasting/constraints.
  - **Pipeline Blender → Web:** Modelos low-poly exportados em `.gltf`/`.glb` com convenções de nomes (ex.: prefixos físicos e empties) que o loader lê para gerar automaticamente colliders invisíveis e triggers de projetos/mini-games.
  - **Otimização:** Texture atlasing, iluminação baked, frustum culling e physics sleeping para objetos distantes.
- **Métricas reais (`measure_deep.py`):** `status: 200` | `load_ms: 1245` | `html_kb: 57.5` | `css_kb: 45.2` | `word_count: 552` | `elements: canvas=1, svg=7, img=44` | `craft_signals: keyframes=1, css_vars=12` | `tech_signals: three, webgl, rive, next`
- **Como adaptar para Koi + Japão + Matrix + Neo + Programação:** Substituir o carrinho por uma **carpa Koi cibernética** (ou drone/moto akira-style) nadando sobre um lago/jardim zen digital onde nenúfares e portais torii funcionam como triggers de projetos; ao colidir/atravessar um portal, partículas em chuva Matrix revelam o case técnico.

---

### #02 — Jesse Zhou Ramen Shop (https://jesse-zhou.com)
- **O Gimmick Principal (primeiros 5s):** Uma barraquinha de ramen cyberpunk iluminada por néon no meio da noite, com preloader temático (*"Cooking Your Ramen... 100%"*) e câmera orbital guiada onde cada objeto da loja (placa de menu, máquina, tigela) é clicável.
- **Como funciona tecnicamente:**
  - **Three.js + Blender + GLSL:** Cena estilizada low-poly modelada no Blender e renderizada em Three.js com shaders GLSL customizados para néon, vapor e atmosfera noturna.
  - **Raycasting & Câmera Coreografada:** `THREE.Raycaster` detecta hover/clique em meshes específicos; ao clicar, a câmera faz interpolação suave (`lerp`) para focar naquela "estação" e abre o overlay DOM correspondente.
  - **HTML enxuto:** Apenas 1 `<canvas>` e 4 palavras no DOM inicial, delegando quase toda a experiência visual ao WebGL.
- **Métricas reais (`measure_deep.py`):** `status: 200` | `load_ms: 468` | `html_kb: 2.5` | `css_kb: 6.8` | `word_count: 4` | `elements: canvas=1, svg=0, img=0` | `craft_signals: keyframes=6, css_vars=0` | `tech_signals: webgl`
- **Como adaptar para Koi + Japão + Matrix + Neo + Programação:** Criar um **Izakaya / Terminal Dojo japonês** à noite: lanternas de papel com glifos Matrix verdes, uma fonte/tanque com Koi nadando em shader, e estações clicáveis (monitor CRT com código, katana/teclado mecânico, pergaminho de arquitetura) que dão zoom suave para cada projeto.

---

### #03 — Henry Heffernan 3D OS (https://henryheffernan.com)
- **O Gimmick Principal (primeiros 5s):** Um quarto retrô anos 90 em 3D onde a câmera dá zoom em um monitor CRT antigo que roda um sistema operacional 2D totalmente funcional e clicável dentro da tela 3D.
- **Como funciona tecnicamente:**
  - **Arquitetura Dual-Site:** O ambiente 3D (Three.js + modelos glTF com iluminação baked no Blender) é separado da interface 2D do SO (SPA em React).
  - **Iframe + CSS3DRenderer / Raycasting:** O SO 2D é embutido via `iframe` e mapeado sobre a tela do monitor 3D, preservando eventos de ponteiro, seleção de texto e digitação nativos do DOM sem precisar reimplementar UI complexa em WebGL.
  - **Transições de Câmera:** Cliques no monitor disparam raycasting + lerp de câmera para alternar entre visão do quarto e foco na tela.
- **Métricas reais (`measure_deep.py`):** `status: 200` | `load_ms: 160` | `html_kb: 3.3` | `css_kb: 5.1` | `word_count: 0` | `elements: canvas=0, svg=0, video=2, img=0` (canvas/iframe injetados via JS no client) | `craft_signals: keyframes=3, css_vars=0` | `tech_signals: webgl`
- **Como adaptar para Koi + Japão + Matrix + Neo + Programação:** Um **setup de dev cyberpunk em Tóquio** com monitor CRT exibindo um "NeoOS" (terminal verde Matrix + janelas de código + visualizador de carpa Koi em ASCII/shader), onde o usuário pode digitar comandos reais (`ls projetos`, `cat stack.md`) dentro da tela 3D.

---

### #04 — Lusion (https://lusion.co)
- **O Gimmick Principal (primeiros 5s):** Fluido interativo hiper-responsivo e geometrias orgânicas "liquid glass" que reagem instantaneamente ao cursor em 60/120 FPS com transições cinematográficas.
- **Como funciona tecnicamente:**
  - **Zero-Allocation Render Loop:** Uso estrito de `Float32Array` pré-alocados e scratchpads reutilizáveis no `requestAnimationFrame` para eliminar pausas de Garbage Collection.
  - **GPGPU Fluid Dynamics (Ping-Pong FBOs):** Simulação de fluidos Navier-Stokes rodando 100% na GPU via Framebuffer Objects alternados (leitura/escrita entre duas texturas float: splatting, curl/vorticity, divergência, Jacobi pressure solve e advecção).
  - **Híbrido Offline + Real-Time:** Simulações pesadas pré-calculadas no Houdini FX, empacotadas em data textures e misturadas em tempo real via vertex/fragment shaders customizados.
- **Métricas reais (`measure_deep.py`):** `status: 200` | `load_ms: 123` | `html_kb: 58.4` | `css_kb: 88.3` | `word_count: 340` | `elements: canvas=3, svg=41` | `craft_signals: keyframes=2, css_vars=53, mix_blend_mode=1, transform_3d=45` | `tech_signals: next, astro`
- **Como adaptar para Koi + Japão + Matrix + Neo + Programação:** Usar **Ping-Pong FBO fluid simulation** como superfície de um lago escuro: ao mover o cursor, a água cria ondulações bioluminescentes verdes/ciano (Matrix) e atrai cardumes de Koi em GPU particles que desviam de blocos de código flutuantes.

---

### #05 — Active Theory (https://activetheory.net)
- **O Gimmick Principal (primeiros 5s):** Um universo 3D escuro e atmosférico com partículas, luzes néon e navegação fluida — incluindo comando textual/IA (*"show me a fun project"*) que reorienta a cena 3D até o projeto.
- **Como funciona tecnicamente:**
  - **Engine Proprietária (Hydra):** Em vez de Three.js padrão, usa o framework próprio Hydra (arquitetura funcional baseada em estado + Hydra GUI visual) otimizado para throughput máximo de WebGL com mínimo overhead de CPU.
  - **Compressão & Lazy-Loading:** Geometrias comprimidas com **Draco** e carregamento sob demanda de texturas e vídeos para manter LCP baixo mesmo com shaders pesados de pós-processamento.
  - **Single-Page WebGL Context:** Todas as transições de estado e overlays acontecem dentro do mesmo contexto WebGL sem reloads de DOM.
- **Métricas reais (`measure_deep.py`):** `status: 200` | `load_ms: 203` | `html_kb: 11.2` | `css_kb: 2.4` | `word_count: 0` | `elements: canvas=0, svg=0, img=0` (renderização injetada via Hydra/WebGL) | `craft_signals: keyframes=0, css_vars=6` | `tech_signals: webgl`
- **Como adaptar para Koi + Japão + Matrix + Neo + Programação:** Adotar o **navegador por intenção/comando** (prompt/CLI estilo Neo: `> explore ai-projects` ou `> summon koi`) que reorienta a câmera 3D entre ilhas flutuantes japonesas no vácuo Matrix, usando Draco + lazy-loading para manter o carregamento instantâneo.
