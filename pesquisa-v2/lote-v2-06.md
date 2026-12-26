# Lote v2-06 — Estúdios de Direção de Arte & Branding Interativo (#051–#060)

> Dissecação técnica de 10 portfólios reais de estúdios de direção de arte e branding interativo, medidos via `measure_deep.py`.

---

### #051 — Exo Ape (https://www.exoape.com)
- **Arquitetura Visual & Direção de Arte:** Portfólio editorial-imersivo com foco em storytelling espacial, navegação fluida e forte presença audiovisual (8 elementos `<video>` e 20 `<img>` integrados ao fluxo).
- **Tipografia, Cores & Tokens:** Tipografia proprietária/editorial `Lausanne` (pesos 300, 400, 500) com escala fluida em `vw` (`3.73vw` a `25.6vw` para `h0`) e `1376` CSS variables. Paleta quente e escura: `#0d0e13`, `#070707`, `#e4e0db`, `#e0ccbb`, `#f8f8f8`.
- **Motion, Interatividade & Tech Stack:** `Three.js` e `Rive` para experiências interativas e transições contínuas, com `backdrop-filter` pontual (`1`) e `19` SVGs.
- **Métricas & Sinais de Craft:** Status `200`, load `369ms`, HTML `118.7KB`, CSS `72.7KB`, `194` palavras (`58s` leitura / `23s` scan).

---

### #052 — Holographik (https://www.holographik.co)
- **Arquitetura Visual & Direção de Arte:** Estúdio de marca e motion com estética experimental maximalista, uso intenso de camadas, transparências e composição de alto contraste.
- **Tipografia, Cores & Tokens:** Combinação de `STK Bureau Serif`, `STK Bureau Sans` e `HoloSym` (ícones/símbolos customizados), com escala responsiva via `calc(vw / var(--z,1))`. Paleta monocromática com acento neon: `#000`, `#0d0d0d`, `#111`, `#fff`, `#f2f2f2`, `#ffff01`.
- **Motion, Interatividade & Tech Stack:** Stack híbrida (`Three.js`, `Rive`, `Next.js`, `Astro`, `Webflow`). Forte uso de CSS craft: `29` `mix-blend-mode`, `18` `backdrop-filter`, `10` `clip-path`, `7` `transform-3d` e `7` `@keyframes`.
- **Métricas & Sinais de Craft:** Status `200`, load `290ms`, HTML `663.9KB`, CSS `115.9KB`, `790` palavras (`237s` leitura / `95s` scan), `36` SVGs, `3` vídeos.

---

### #053 — Bürocratik (https://www.burocratik.com)
- **Arquitetura Visual & Direção de Arte:** Direção de arte ousada e irreverente, com múltiplos canvases interativos (`10` `<canvas>`), vídeos (`6`) e imagens (`21`) quebrando o grid tradicional.
- **Tipografia, Cores & Tokens:** Fonte `Commercial Gräphik Web` com `clamp()` agressivo para títulos gigantes (até `310px`). Paleta de alto impacto: `#000`, `#111`, `#fff`, `#dc3429` (vermelho vibrante) e transparências. `216` CSS variables.
- **Motion, Interatividade & Tech Stack:** `Lenis` (smooth scroll), `Rive` e `Next.js`, com `22` `backdrop-filter`, `3` `clip-path` e `20` SVGs.
- **Métricas & Sinais de Craft:** Status `200`, load `363ms`, HTML `153.2KB`, CSS `160.6KB`, `1068` palavras (`320s` leitura / `128s` scan).

---

### #054 — Unseen Studio (https://unseen.co)
- **Arquitetura Visual & Direção de Arte:** Experiência cinematográfica em 3D/WebGL que transforma o portfólio em uma vitrine espacial, com foco em direção de arte limpa e atmosférica.
- **Tipografia, Cores & Tokens:** Contraste editorial entre `Neue Montreal` (sans) e `Saol Display` (serif). Paleta refinada: `#fff`, `#212121`, `#000`, `#efded9` (bege rosado) e acento `rgb(255,105,0)`. `74` CSS variables.
- **Motion, Interatividade & Tech Stack:** `WebGL` (`1` `<canvas>` principal), `19` SVGs, `2` `clip-path` e `2` `transform-3d`.
- **Métricas & Sinais de Craft:** Status `200`, load `1297ms`, HTML `81.6KB`, CSS `61.2KB`, `160` palavras (`48s` leitura / `19s` scan).

---

### #055 — Build in Amsterdam (https://www.buildinamsterdam.com)
- **Arquitetura Visual & Direção de Arte:** Narrativa visual de marca e e-commerce flagship com tipografia monumental e ritmo editorial bem definido.
- **Tipografia, Cores & Tokens:** `RecklessNeue` (serifada editorial) combinada com `NHaasGroteskTXPro` / `NHaasGroteskDSPro`. Escala tipográfica expressiva (`60px` a `250px` com `calc()` fluido). Paleta terrosa e contrastante: `#000`, `#fff`, `#f2efe6`, `#c38133`.
- **Motion, Interatividade & Tech Stack:** `Three.js`, `Rive` e `Next.js`, com `clip-path` e `transform-3d` pontuais.
- **Métricas & Sinais de Craft:** Status `200`, load `443ms`, HTML `50.4KB`, CSS `37.8KB`, `418` palavras (`125s` leitura / `50s` scan).

---

### #056 — Locomotive (https://locomotive.ca)
- **Arquitetura Visual & Direção de Arte:** Referência em arquitetura web e branding digital, com layout modular, navegação precisa e atenção extrema a micro-interações.
- **Tipografia, Cores & Tokens:** `HelveticaNowDisplay` e `LocomotiveNew`, com `303` CSS variables. Paleta técnica e contrastante: `#fff`, `#000`, `#f0f4f7`, `#d4dae0`, com acentos `#da382e` e `#312dfb`.
- **Motion, Interatividade & Tech Stack:** `Locomotive` (scroll engine próprio), `Rive` e `Next.js`. Alto índice de craft em CSS: `31` `transform-3d`, `10` `clip-path`, `10` `@keyframes`, `3` `mix-blend-mode`.
- **Métricas & Sinais de Craft:** Status `200`, load `173ms` (muito rápido), HTML `70.5KB`, CSS `213.5KB`, `376` palavras (`113s` leitura / `45s` scan).

---

### #057 — BASIC/DEPT® (https://www.basicagency.com)
- **Arquitetura Visual & Direção de Arte:** Portfólio corporativo-criativo de grande escala, estruturado para destacar transformações de marca globais com case studies ricos em mídia (`23` `<img>`, `60` SVGs).
- **Tipografia, Cores & Tokens:** `SctoGroteskA` como família principal, com `318` CSS variables e escala em `rem`/`vw` (`6.25vw` para display). Paleta icônica: `#252422`, `#191918`, `#f4f4f4`, `#eaeaea` e acento `#f9cdcd` (rosa pálido).
- **Motion, Interatividade & Tech Stack:** `Rive` e `Next.js`, com volume massivo de animações CSS (`473` `@keyframes` e `64` `transform-3d`).
- **Métricas & Sinais de Craft:** Status `200`, load `272ms`, HTML `180.2KB`, CSS `275.4KB`, `705` palavras (`212s` leitura / `85s` scan).

---

### #058 — Instrument (https://www.instrument.com)
- **Arquitetura Visual & Direção de Arte:** Estúdio multidisciplinar com design system próprio e apresentação editorial limpa de ecossistemas de marca e produto.
- **Tipografia, Cores & Tokens:** Família proprietária completa (`Instrument-Sans`, `Instrument-Serif`, `Instrument-Serif-Italic`, `Instrument-Mono`) com `534` CSS variables e escala fluida multi-breakpoint via `calc()`. Paleta sóbria: `#070708`, `#000`, `#fff`, `#e8e8e9`, `#f1f1f1`.
- **Motion, Interatividade & Tech Stack:** `GSAP`, `Three.js`, `Rive` e `Next.js`, com `6` `transform-3d`, `4` `@keyframes`, `31` SVGs.
- **Métricas & Sinais de Craft:** Status `200`, load `539ms`, HTML `1757.8KB`, CSS `186.0KB`, `416` palavras (`125s` leitura / `50s` scan).

---

### #059 — Lusion (https://lusion.co)
- **Arquitetura Visual & Direção de Arte:** Estúdio 3D e interativo focado em experiências WebGL em tempo real (`3` `<canvas>`, `0` `<img>` estáticas), onde a própria interface é uma demonstração técnica.
- **Tipografia, Cores & Tokens:** `Aeonik`, `IBMPlexMono` e `LusionMono`, com `clamp()` fluido (até `13vw`). Paleta vibrante de alto contraste: `#000`, `#fff`, `#2b2e3a`, `#f0f1fa` e acentos elétricos (`#0016ec`, `#1a2ffb`, `#0ff`, `#c1ff00`, `#e90000`).
- **Motion, Interatividade & Tech Stack:** `Next.js` e `Astro` com renderização 3D pesada, `45` `transform-3d`, `41` SVGs, `1` `mix-blend-mode`.
- **Métricas & Sinais de Craft:** Status `200`, load `115ms` (extremamente rápido), HTML `58.4KB`, CSS `88.3KB`, `340` palavras (`102s` leitura / `41s` scan).

---

### #060 — makemepulse (https://www.makemepulse.com)
- **Arquitetura Visual & Direção de Arte:** Estúdio criativo global com foco em experiências interativas, direção de arte editorial e integração fluida de mídia.
- **Tipografia, Cores & Tokens:** `Beatrice Display` (títulos expressivos até `8.75rem`) e `Biotif` (corpo), com `528` CSS variables. Paleta neutra com acento coral: `#0f0f0f`, `#000`, `#fff`, `#f2f2f2`, `#bcbec0`, `#ea6161`.
- **Motion, Interatividade & Tech Stack:** Stack completa de motion e web moderna: `GSAP`, `Lenis`, `WebGL`, `Lottie`, `Tailwind`, `Next.js` e `Astro`, com `6` `@keyframes` e `4` `backdrop-filter`.
- **Métricas & Sinais de Craft:** Status `200`, load `475ms`, HTML `221.9KB`, CSS `202.9KB`, `390` palavras (`117s` leitura / `47s` scan).
