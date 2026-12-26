# 01 — Stack & Tendências Reais (2025/2026 · Reddit / Awwwards / Web)

> Síntese das buscas sobre o que realmente funciona em portfólios de nível Awwwards/agência em 2025–2026, e o que grita "AI slop".

## 1. O Consenso de Stack (r/webdev, r/reactjs, r/threejs)
- **Framework:** **Next.js (App Router)** ou **Astro** (para sites puramente estáticos/editoriais ultrarrápidos).
- **Estilo:** **Tailwind CSS** + **shadcn/ui** como camada base de primitivos acessíveis.
- **Motion de UI/Componentes:** **Motion** (antigo Framer Motion) para transições de estado, layout, hover e drag.
- **Coreografia de Scroll & Texto:** **GSAP** + **Lenis** (`lenis`).
  - **Novidade crítica:** Após a aquisição pela Webflow, **todos os plugins antes pagos do Club GSAP agora são 100% gratuitos** (`SplitText` v3.13+, `ScrollSmoother`, `Flip`, `MorphSVG`, `DrawSVG`).
- **3D (quando realmente justificado):** **React Three Fiber (R3F) + Drei** com modelos `.glb` reais ou cenas do **Spline** (`@splinetool/react-spline`).

## 2. O Que Dá Awwwards SOTD *Sem* 3D Genérico
- **Swiss / Editorial Minimalism:** Tipografia display monumental (`clamp()`), mistura de sans geométrica + serif itálica + mono, grids assimétricos, bordas finas `1px`, máximo 3 cores (ex.: off-white, carvão profundo, 1 acento brutal).
- **Física Tátil em 2D:** Momentum scroll (Lenis), botões magnéticos, listas de projetos onde o hover revela preview mascarado com `clip-path` seguindo o cursor com inércia.
- **Contenção Brutal:** Recrutadores gastam 10–30 segundos na 1ª dobra. Se o site esconde quem você é atrás de um canvas pesado ou 12 botões flutuantes, o usuário sai.

## 3. O Que Grita "AI Slop" (Veto Absoluto)
- `TorusKnotGeometry` / `IcosahedronGeometry` / esferas metálicas girando no centro.
- Empilhar 4 temas + terminal + modais falsos numa página só sem direção de arte única.
- ASCII art digitado manualmente por LLM (`(o)(o)`).
- Demos simuladas com 2 botões que só mudam uma barra de progresso falsa.
