# Reverse Engineering Literal — #03 Igloo Inc.

**URL:** https://www.igloo.inc/  
**Viewport capturado:** `1440×900` (`--action load --motion 2000`)  
**Data da captura:** `2026-12-26T19:16:45.718Z`

---

## 1. Evidências Visuais

- **Screenshot (`1440×900`):** [03-igloo-shot.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/03-igloo-shot.png)
- **Filmstrip (`motion 2000ms`):** [03-igloo-filmstrip.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/03-igloo-filmstrip.png)
- **Blueprint bruto:** `.replica/igloo/ref/blueprint.md`

### O que se vê na 1ª dobra (`shot.png`)
- Cena 3D em tela cheia (WebGL/Canvas ocupando `1440×900` sobre fundo `#a0a5b1`): terreno montanhoso gelado/rochoso com um iglu central composto por blocos translúcidos iluminados por dentro, com linhas/pontos de conexão numéricos (`69`, `81`, `30`, `22`, `17`) sobrepostos à estrutura.
- **Topo esquerdo:** Logo `IGLOO` em branco, seguido de `// Copyright © 2026` e `Igloo, Inc. All Rights Reserved.` em tipografia monoespaçada.
- **Topo direito:** `////// Manifesto` e parágrafo curto: *"Our mission is to build the next generation of consumer brands at the intersection of Community, AI, and crypto."*
- **Rodapé esquerdo:** `Scroll down to discover.` e controle `Sound: Off`.

---

## 2. Espaço em Branco & Densidade da 1ª Dobra

- **Densidade DOM:** Extremamente baixa no DOM HTML (`html.en.desktop.windows [0,0 1440×900]`), pois toda a cena principal e HUD/elementos visuais são renderizados via WebGL/Canvas, deixando a superfície visual limpa e focada no objeto 3D central.
- **Espaço em branco / respiro:** Aproximadamente 60–70% da viewport é composta por céu/terreno atmosférico em tons frio-acinzentados (`#a0a5b1`), empurrando os metadados para os 3 cantos (topo-esquerdo, topo-direito, rodapé-esquerdo) e deixando o centro livre para o iglu.

---

## 3. Tokens Reais & Tipografia

Extraídos diretamente de `.replica/igloo/ref/blueprint.md`:

- **Font files carregadas:**
  - `IBMPlexMono-Medium` (`400`) → `https://www.igloo.inc/assets/IBMPlexMono-Medium-897c8c30.woff2`
  - `IBMPlexMono-Regular` (`400`) → `https://www.igloo.inc/assets/IBMPlexMono-Regular-d3034935.woff2`
- **CSS Variables:**
  - `--default-font: sans-serif`
  - `--bgColor: #A0A5B1`
- **Backgrounds:** `#a0a5b1` (×1 no root `html`)
- **Borders / Radii / Shadows / Spacing DOM:** Nenhum token DOM adicional exposto (renderização principal em WebGL/Canvas).

---

## 4. Animação por Animação (`start/duration/cubic-bezier`)

- **Motion (`replica.mjs` — `1440×900`, `action: load`, `30 fps`, `2000ms`):**
  - *"Nothing visible moved during the recording."* (No DOM HTML não houve mutações de layout/CSS durante os primeiros 2000ms após `load`).
- **Motion DNA (`tools/extract_motion_dna.py`):**
  - `css_files_fetched`: `0`
  - `cubic_beziers`: `[]`
  - `durations`: `[]`
  - `keyframes`: `[]`
  - `backdrop_filters`: `[]`
  - `clip_paths`: `[]`
  - `mix_blend_modes`: `[]`
  - `clamps`: `[]`
  - *Nota:* Como a experiência é WebGL/Canvas-first, as animações de câmera, partículas e iluminação ocorrem no loop `requestAnimationFrame` do shader/engine 3D, não em CSS transitions/keyframes.

---

## 5. Geometria Pixel a Pixel & Prática de Bom Design Aprendida

- **Geometria:**
  - Root `html.en.desktop.windows`: `[0,0 1440×900]` · `bg #a0a5b1`.
  - HUD ancorado nas bordas externas com margem confortável, mantendo o eixo central (`~400px–1040px` em X) 100% dedicado ao objeto 3D.
- **Prática de Bom Design Aprendida:**
  1. **HUD minimalista em monoespaçada:** Usar `IBMPlexMono` apenas nos cantos para metadados (`Copyright`, `Manifesto`, `Scroll down`, `Sound: Off`) evita competir com o hero 3D.
  2. **Paleta atmosférica única (`#a0a5b1`):** Integrar a cor de fundo do HTML (`--bgColor: #A0A5B1`) com a neblina da cena 3D elimina qualquer costura entre o DOM e o Canvas.
