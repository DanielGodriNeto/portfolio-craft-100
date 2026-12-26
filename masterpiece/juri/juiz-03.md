# Tribunal de Design — Juiz 03 (Benchmark: `igloo.inc`)

**Nota:** `6.8 / 10.0`  
**Veredito:** `REPROVADO` *(critério: APROVADO >= 9.0 | RESSALVAS 7.5–8.9 | REPROVADO < 7.5)*

**Fontes inspecionadas:**
- [01-hero-dark.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/01-hero-dark.png)
- [03-hero-ascii.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/03-hero-ascii.png)
- [webgl-stage.js](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/webgl-stage.js)
- [03-igloo.md](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/03-igloo.md) e [03-igloo-shot.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/03-igloo-shot.png)

---

## Diagnóstico Comparativo vs. `igloo.inc`

1. **Colisão grave entre tipografia e objeto 3D (`01-hero-dark.png`, `03-hero-ascii.png`):**  
   Enquanto o `igloo.inc` preserva ~60–70% da viewport como respiro atmosférico e isola o eixo central (`~400px–1040px`) 100% para o objeto 3D empurrando o HUD para 3 cantos externos (`03-igloo.md`), o `masterpiece` coloca o bloco `SYSTEMS WITH HONEST LIMITS.` e o parágrafo descritivo diretamente em cima do `TorusKnotGeometry(1.35, 0.38)`. O itálico laranja de `HONEST` cruza o brilho especular branco do nó, e trechos como `measured with real benchmarks and` perdem contraste sobre o metal e os octaedros laranja.
2. **Sombreado plástico e ausência de atmosfera (`webgl-stage.js`):**  
   `coreMat` usa `MeshStandardMaterial({ color: 0xf0f1fa, metalness: 0.72, roughness: 0.22 })` sem `scene.environment` (`PMREMGenerator` / IBL) e sem `scene.fog`. Metal de alta metalicidade sem mapa de ambiente vira plástico cinza liso com highlights duros — o oposto do iglu de `igloo.inc`, que integra blocos translúcidos com glow interno, terreno texturizado e neblina `#a0a5b1` sem costura entre DOM e WebGL. Além disso, o HUD atual espalha 6 clusters simultâneos na 1ª dobra (topo esquerdo, topo direito, dock inferior, controles 3D à direita, rail lateral `01–05` e telemetria inferior esquerda).
3. **Modo ASCII com dupla renderização e stuttering (`03-hero-ascii.png`, `webgl-stage.js:181-201`):**  
   O sampler offscreen usa um `<canvas>` fixo de `96x42` (`sampleCtx.drawImage(canvas, 0, 0, 96, 42)`), atualizado apenas a cada 2 frames (`if (frame % 2 === 0)`), sobreposto ao WebGL ainda visível atrás. O resultado em `03-hero-ascii.png` é dupla visão entre a malha verde brilhante e a grade ASCII de baixa resolução, com caracteres vazando por cima do título e da navegação lateral (`03 WORK`, `04 LAB`).
4. **Interação e transições mecânicas (`webgl-stage.js:111-147`):**  
   O `cycleMorph()` troca `coreMesh.geometry = geometries[state.morphIdx]` por corte seco (pop instantâneo sem morph target nem shader blend), o `toggleExplode()` afasta apenas os 24 octaedros periféricos deixando o núcleo intacto, e o drag 360° para imediatamente ao soltar o ponteiro (sem inércia/momentum nem micro-paralaxe no hover).

---

## Top 3 Upgrades Concretos para Superar `igloo.inc`

1. **Separar composição espacial + substituir plástico por material shader-driven com atmosfera e âncoras 3D:**  
   Deslocar o `rootGroup` para a direita em desktop (ou reduzir a escala e confinar a copy esquerda à faixa `x < 36%` sem cruzar o mesh) e enxugar os controles em um HUD minimalista nos cantos. Adicionar `PMREMGenerator` (IBL procedural/HDRI), `FogExp2` casada com o fundo do `<html>` e shader customizado com Fresnel/subsurface + linhas de telemetria projetadas em `worldToScreen` diretamente nos vértices/shards (evoluindo os pontos `69 / 81 / 30 / 22 / 17` do Igloo com dados reais de latência/throughput dos projetos).
2. **Trocar o overlay ASCII `96x42` em CPU por post-processing WebGL real (GPU pass) isolado da camada de texto:**  
   Substituir `sampleCanvas` + `getImageData` em `webgl-stage.js` por um `ShaderPass` / `EffectComposer` em GLSL usando atlas de glifos crisp e resolução proporcional ao aspect ratio (rodando a 60 fps nativos sem `preserveDrawingBuffer: true`). Ocultar a malha crua quando `data-theme="ascii"` estiver ativo e garantir `z-index` limpo com máscara/backdrop atrás do bloco tipográfico para que nenhum glifo atravesse o headline ou o rail lateral.
3. **Motion contínuo e física de interação de cinema (`MORPH`, `EXPLODE` e órbita com inércia):**  
   Substituir a troca seca em `cycleMorph()` por interpolação contínua via morph targets ou vertex shader noise/curl entre geometrias; fazer `toggleExplode()` fragmentar o próprio núcleo em sub-partes/vértices com recuo elástico amortecido (spring); e adicionar inércia angular pós-`pointerup` + paralaxe sutil de câmera por cursor e `wheel` suave com `preventDefault` controlado na área do canvas.

---

## Round 2 — Reavaliação

**Nota Round 2:** `8.0 / 10.0` *(+1.2 vs. Round 1)*  
**Veredito Round 2:** `RESSALVAS` *(critério: APROVADO >= 9.0 | RESSALVAS 7.5–8.9 | REPROVADO < 7.5)*

**Fontes inspecionadas (Round 2):**
- [01-hero-dark.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/01-hero-dark.png)
- [03-hero-ascii.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/03-hero-ascii.png)
- [06-work-grid.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/06-work-grid.png)
- [08-case-modal-demo.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/08-case-modal-demo.png)
- [10-mobile-390.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa/10-mobile-390.png)
- [webgl-stage.js](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/webgl-stage.js)

### O que evoluiu de verdade
- **Hero desktop desobstruído (`01-hero-dark.png`, `webgl-stage.js:36`):** Deslocar `rootGroup.position.x = 1.65` eliminou a colisão com `SYSTEMS WITH HONEST LIMITS.`, e o `PMREMGenerator` (`lines 21-33`) deu reflexos metálicos reais às facetas dos octaedros laranja.
- **Grid editorial & plates SVG (`06-work-grid.png`):** Os plates vetoriais de *Godri Browser* (`1,600+ TESTS PASSING`) e *PulseHook API* (`113.4x` speedup, `92.37%` coverage, barras `47.63 ms` vs `0.42 ms`) estão nítidos, com tipografia forte e gutter direito limpo respeitando `.chapter-rail`.
- **Modal de case (`08-case-modal-demo.png`):** Enquadramento limpo dentro de `88vh`, hierarquia sólida e *Interactive Playground* funcional (`SEQ SCAN` vs `B-TREE COMPOSITE INDEX`).

### O que ainda impede `>= 9.0` (vs. `igloo.inc`)
1. **Colapso de legibilidade no Mobile 390px (`10-mobile-390.png`):** Com `rootGroup.position.x = 0` e zoom `7.2`, o nó metálico gigante fica exatamente atrás do headline e do parágrafo branco (`PostgreSQL 16` e `agents` somem no brilho especular) e atrás dos botões 3D embrulhados em 2 linhas; no rodapé, o botão `MENU` encosta na borda do pill.
2. **Deslocamento colidiu com `.chapter-rail` e ASCII continua CPU 30fps (`01-hero-dark.png`, `03-hero-ascii.png`, `webgl-stage.js:206-236, 269`):** Em desktop, o nó deslocado para `x = 1.65` passou a cruzar `01 HERO`, `04 LAB` e `05 CONTACT` no rail direito. No modo ASCII, `#asciiCanvas` melhorou em proporção, mas ainda roda em CPU via `sampleCtx.getImageData` a cada 2 frames (`if (frame % 2 === 0)`), deixando a malha verde translúcida visível atrás e caracteres cruzando o rail lateral.
3. **Atmosfera, shader e física ainda abaixo do `igloo.inc` (`webgl-stage.js`):** Falta `scene.fog` integrada ao fundo, `coreMat` ainda carece de micro-textura/Fresnel, `cycleMorph()` continua trocando a geometria com pop + scale (`0.78 -> 1.0`), `toggleExplode()` apenas escala o núcleo para `1.14`, e ainda não há inércia após `pointerup` nem paralaxe de hover.

### Próximos 3 ajustes para bater `>= 9.0`
1. **Mobile hero staging (`<= 900px`):** Afastar a câmera (`z >= 9.6`), deslocar `rootGroup.position.y = -0.85` (ou reduzir escala para `0.68`) abaixo do bloco de texto, e compactar a barra de controles 3D em uma linha com scroll/ícones menores para zero sobreposição em `390px`.
2. **Zonas limpas em desktop + GPU ASCII real:** Recuar `rootGroup.position.x` para `~1.15` (ou `scale = 0.88`) com margem direita livre antes de `.chapter-rail`, ocultar/zerar a opacidade do canvas WebGL bruto quando `data-theme="ascii"` estiver ativo (via `ShaderPass` 60fps ou mascaramento no rail) e dar gradiente sutil de proteção sob `.chapter-rail`.
3. **Polimento final de WebGL (`igloo.inc` killer):** Adicionar `FogExp2` casada ao background do tema, inércia angular pós-`pointerup` + hover parallax, e âncoras de telemetria `worldToScreen` ligadas aos shards em 3D.

