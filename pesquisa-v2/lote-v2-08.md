# Lote v2-08: Creative Technologists & Experiências com Som / Cursor / Física (#071–#080)

> Categoria: Creative Technologists, WebGL/WebGPU, Física 2D/3D, Cursor Customizado e Áudio Interativo. Zero blogs minimalistas.

---

### #071 — Bruno Simon (https://bruno-simon.com)
- **Arquitetura & Fluxo:** Portfólio gamificado em mundo aberto 3D onde o visitante dirige um veículo físico por rampas, placas de projetos, easter eggs e zonas de contato em um único `<canvas>` full-viewport.
- **Estética & Tipografia:** Paleta quente e lúdica (`#251f2b`, `#1d1721`, `#ff6a7c`, `#ffc67b`, `#d5ff95`) com tipografia expressiva (`Pally`, `Nunito`, `Amatic SC`) e `border-radius` arredondados (15px/8px) nos overlays de HUD.
- **Engenharia & Performance:** `status: 200`, `load_ms: 1174`, `html_kb: 57.5`, `css_kb: 45.2`, `word_count: 552`, `canvas: 1`, `svg: 7`, `img: 44`. Stack detectado: `three`, `webgl`, `rive`, `next`. Física 3D de colisão e suspensão acoplada a feedback sonoro de motor e impacto.
- **Insights & Padrões Reutilizáveis:** Transformar navegação em mecânica física (dirigir até o conteúdo) elimina menus tradicionais; overlays HTML leves sobre `<canvas>` garantem acessibilidade e leitura rápida.

---

### #072 — Haoqi Wen (https://haoqi.design)
- **Arquitetura & Fluxo:** Experiência de design engineering centrada no cursor como pincel em tempo real sobre shader WebGL, acompanhada de HUD de telemetria e coordenadas.
- **Estética & Tipografia:** Base editorial neutra (`#efede7`) contrastada com verde ácido (`#c0fe04`), índigo (`#5e53e3`) e azul técnico (`#0077bc`), usando escalas fluidas (`4svw`, `5.6svw`, `7.2svw`) e 196 CSS custom properties.
- **Engenharia & Performance:** `status: 200`, `load_ms: 644`, `html_kb: 31.2`, `css_kb: 41.5`, `word_count: 149`, `canvas: 2`, `svg: 1`. `keyframes_count: 7`, `mix_blend_mode_count: 2`, `clip_path_count: 1`. Stack: `rive`, `next`.
- **Insights & Padrões Reutilizáveis:** Cursor tratado como input primário de shader (não apenas um círculo decorativo) + HUD de telemetria reforça autoridade técnica em creative technology.

---

### #073 — Robin Mastromarino (https://robinmastromarino.com)
- **Arquitetura & Fluxo:** Portfólio interativo com transições fluidas entre projetos, scroll horizontal/cinético e manipulação de plano WebGL sincronizada ao DOM.
- **Estética & Tipografia:** Contraste monocromático de alto impacto (`#fff`, `#111`, `#000`, `#f7f7f7`) com tipografia customizada (`'A'`, `'M'`) em escala monumental (`15vw`, `14vw`, `8vw`).
- **Engenharia & Performance:** `status: 200`, `load_ms: 1522`, `html_kb: 14.6`, `css_kb: 44.9`, `word_count: 213`, `svg: 2`, `img: 7`. Destaque para `transform_3d_count: 162` e `keyframes_count: 6`. Stack: `webgl`, `astro`.
- **Insights & Padrões Reutilizáveis:** Uso intensivo de `transform3d` para aceleração por GPU mantém transições de tipografia gigante suaves sem depender apenas de `<canvas>`.

---

### #074 — Aristide Benoist (https://aristidebenoist.com)
- **Arquitetura & Fluxo:** Aplicação single-page minimalista na superfície HTML e orientada a renderização dinâmica em JS, focada em micro-interações de movimento e cursor de alta precisão.
- **Estética & Tipografia:** Paleta sóbria (`#141414`, `#fff`, `#000`, `#bac4b8`) com fontes proprietárias (`"TNY"`, `"jws"`).
- **Engenharia & Performance:** `status: 200`, `load_ms: 644`, `html_kb: 4.3`, `css_kb: 1.0`, `word_count: 3` (conteúdo hidratado via JS). Payload inicial enxuto para boot instantâneo do motor de animação.
- **Insights & Padrões Reutilizáveis:** Shell HTML ultra-leve (`4.3 KB`) permite carregar e inicializar o pipeline de interação antes de qualquer layout shift.

---

### #075 — Jesse Zhou (https://jesse-zhou.com)
- **Arquitetura & Fluxo:** Diorama 3D interativo "Jesse's Ramen" em estilo cyberpunk/japonês onde cada placa, balcão e objeto da cena funciona como gatilho de navegação e câmera.
- **Estética & Tipografia:** Alto contraste noturno (`#000000`, `#ffffff`, `#9400d3`) com `Amatic SC` em `4rem` / `2vmax` e `border-radius: 100%` nos controles.
- **Engenharia & Performance:** `status: 200`, `load_ms: 145`, `html_kb: 2.5`, `css_kb: 6.8`, `word_count: 4`, `canvas: 1`, `keyframes_count: 6`. Stack: `webgl`. Carregamento inicial em 145ms.
- **Insights & Padrões Reutilizáveis:** Cenário 3D diegético (menus integrados a objetos do ambiente) aumenta retenção e exploração sem precisar de texto longo na dobra inicial.

---

### #076 — Patrick Heng (https://patrickheng.com)
- **Arquitetura & Fluxo:** Portfólio de design engineer construído sobre canvas WebGL com transições contínuas entre listagem de experimentos, case studies e estados de hover.
- **Estética & Tipografia:** Fundo escuro (`#131313`) e off-white (`#efefe6`, `#f5f5f5`) com acentos quentes (`#fcac14`, `#ff4500`) e tipografia mista (`Leitura` + sans/mono).
- **Engenharia & Performance:** `status: 200`, `load_ms: 921`, `html_kb: 3.3`, `css_kb: 8.7`, `word_count: 1`, `keyframes_count: 2`. Stack: `webgl`.
- **Insights & Padrões Reutilizáveis:** Acentos cromáticos saturados (`#fcac14`, `#ff4500`) sobre base neutra guiam o olhar para elementos interativos dentro de cenas WebGL.

---

### #077 — Edan Kwan (https://edankwan.com)
- **Arquitetura & Fluxo:** Vitrine de creative technologist organizada como laboratório de experimentos WebGL/Canvas, com foco em sistemas de partículas e shaders procedurais.
- **Estética & Tipografia:** Base escura (`#0d0d0d`, `#000`) com ciano elétrico (`#00caf5`, `#00bce4`) e amarelo (`#ffcb18`, `#ff0`), combinando `fira_sanslight` e `Monospace`.
- **Engenharia & Performance:** `status: 200`, `load_ms: 666`, `html_kb: 1.6`, `css_kb: 7.4`, `word_count: 0` (renderização client-side). Payload HTML mínimo (`1.6 KB`).
- **Insights & Padrões Reutilizáveis:** Estética de "laboratório técnico" (monoespaçada + ciano/âmbar sobre preto) comunica imediatamente perfil de engenharia gráfica.

---

### #078 — Lusion (https://lusion.co)
- **Arquitetura & Fluxo:** Estúdio de tecnologia criativa com múltiplos `<canvas>` WebGL sincronizados, áudio ambiente/interativo e transições coreografadas entre páginas de projetos 3D.
- **Estética & Tipografia:** Paleta técnica refinada (`#f0f1fa`, `#e4e6ef`, `#2b2e3a`, `#0016ec`, `#1a2ffb`, `#c1ff00`, `#0ff`) com `Aeonik`, `IBMPlexMono` e `LusionMono` em `clamp(7em,8vw,20em)` e `13vw`.
- **Engenharia & Performance:** `status: 200`, `load_ms: 104`, `html_kb: 58.4`, `css_kb: 88.3`, `word_count: 340`, `canvas: 3`, `svg: 41`. `css_vars_count: 53`, `transform_3d_count: 45`, `mix_blend_mode_count: 1`. Stack: `next`, `astro`.
- **Insights & Padrões Reutilizáveis:** Orquestração de múltiplos canvases (3 instâncias) com tipografia `clamp()` e tokens de cor consistentes entrega escala cinematográfica em 104ms de resposta inicial.

---

### #079 — Active Theory (https://activetheory.net)
- **Arquitetura & Fluxo:** Plataforma proprietária WebGL com renderização em tempo real, áudio espacial/reativo e navegação por cenas interativas sem recarregamento tradicional.
- **Estética & Tipografia:** Fundo `#000` absoluto com barra translúcida controlada por CSS var (`--baropacity`) e tipografia `nbarchitekt` (`20px`).
- **Engenharia & Performance:** `status: 200`, `load_ms: 93`, `html_kb: 11.2`, `css_kb: 2.4`, `word_count: 0`, `css_vars_count: 6`. Stack: `webgl`. Resposta inicial em 93ms.
- **Insights & Padrões Reutilizáveis:** Centralizar toda a interface em um runtime WebGL customizado permite controle total de pós-processamento, cursor e áudio em 60fps.

---

### #080 — Xavier Velastín (https://xaviervelastin.com)
- **Arquitetura & Fluxo:** Portfólio de sound artist e desenvolvedor de áudio interativo com foco em Web Audio API, áudio binaural/procedural e integração com Three.js.
- **Estética & Tipografia:** Base escura/neutra (`#000`, `#333`, `#fff`) com destaque ciano (`rgb(0, 229, 255)`) em títulos `48px`–`58px` e fonte monoespaçada `Lekton`.
- **Engenharia & Performance:** `status: 200`, `load_ms: 876`, `html_kb: 40.0`, `css_kb: 236.5`, `word_count: 1058`, `img: 3`, `keyframes_count: 3`, `transform_3d_count: 36`. Stack: `three`.
- **Insights & Padrões Reutilizáveis:** Unir `three` com síntese de áudio procedural no navegador transforma o portfólio de som em demonstração executável, não apenas players MP3 estáticos.
