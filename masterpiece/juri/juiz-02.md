# Parecer — Juiz 02 (Tribunal de Design vs. Lusion)

**Alvo avaliado:** `masterpiece/` ([01-hero-dark.png](../qa/01-hero-dark.png), [index.html](../index.html), [webgl-stage.js](../webgl-stage.js), [styles.css](../styles.css), [app.js](../app.js))
**Referência:** [02-lusion.md](../../reverse-engineering/02-lusion.md) & [02-lusion-shot.png](../../reverse-engineering/evidencias/02-lusion-shot.png)

---

## Nota e Veredito

- **Nota:** **6.8 / 10.0**
- **Veredito:** **REPROVADO** (`< 7.5`)

O projeto acerta na arquitetura técnica base (Three.js + Lenis + GSAP ScrollTrigger + 4 temas + modo ASCII em offscreen canvas), mas falha nos fundamentos que fazem `lusion.co` parecer direção de arte premiada: a tipografia da 1ª dobra colide com o objeto 3D, a cena WebGL usa primitivas padrão sem iluminação ambiental (IBL) nem física/shader autoral, e a interface acumula micro-controles com `backdrop-filter` em vez de respiro e contraste sólido.

---

## Diagnóstico Comparativo (Evidência Observada)

| Critério | Lusion (`02-lusion.md` / `02-lusion-shot.png`) | `masterpiece/` (`01-hero-dark.png` / código) |
|---|---|---|
| **Separação Tipografia × Palco 3D** | `h1` (`36px`) alinhado à col. 4 (`x=403px, y=50px`), palco 3D em moldura arredondada (`20px`), `93.8%` livre de texto/UI. | `.hero-top-copy` (`clamp(44px, 6.8vw, 104px)` + `.hero-bio`) sobrepõe o quadrante superior esquerdo do `TorusKnotGeometry`; `HONEST` corta o reflexo especular e a bio perde contraste (`#9aa0b4` sobre cinza). |
| **Direção de Arte 3D (`webgl-stage.js`)** | Composição multi-objeto com contraste tátil (fosco `#f0f1fa` / `#1a2ffb` vs. preto laqueado), sombras suaves e profundidade espacial. | Primitivas cruas (`TorusKnotGeometry`, `OctahedronGeometry`, `THREE.Points`), `MeshStandardMaterial` sem `PMREMGenerator`/`envMap` (aspecto plástico/argila) e `cycleMorph()` com troca seca de geometria. |
| **Motion & Curvas** | Curvas mecânicas precisas (`cubic-bezier(0.4, 0, 0.1, 1)` e `cubic-bezier(0.35, 0, 0, 1)`), cue de scroll contínuo (`3000ms`), reveal letra-a-letra coordenado com o preload. | `.reveal-line` existe no HTML/CSS sem animação no `app.js`; `.scroll-line` é estática; `animate()` usa incremento por frame (`frame * 0.004`, `targetRotY += 0.0025`, `* 0.1`) sem `deltaTime`. |
| **Disciplina de UI na 1ª Dobra** | 4 elementos totais no topo/rodapé (`20 palavras`), pills sólidos sem sombra nem blur (`#2b2e3a`, `#e4e6ef`, `radius: 87.5px`). | 12+ botões visíveis simultaneamente (`.hud-controls` + `.glass-dock` + `.top-bar` + `.chapter-rail`), uso generalizado de `backdrop-filter: blur(...)` e `"Inter"` como fonte principal. |

---

## Top 3 Upgrades Concretos para Superar `lusion.co`

1. **Desobstruir o Palco 3D e Enxugar o Chrome da 1ª Dobra (Geometria Editorial Lusion)**
   - **Problema atual:** `.hero-top-copy` invade o `TorusKnotGeometry` no `01-hero-dark.png`, enquanto 6 botões em `.hud-controls` + 6 botões em `.glass-dock` + `.chapter-rail` fragmentam a atenção.
   - **Upgrade:** Mover o palco `#webglStage` para um viewport emoldurado (`border-radius: 20px`, margens tipo Lusion `max(5vw, 40px)`) ou deslocar o `rootGroup` para a direita (`x: +1.15`) e subir o `h1` compacto (`clamp(32px, 3vw, 48px)`) para a faixa superior sem colisão, mantendo `>= 90%` da área central livre. Consolidar os 6 botões de debug 3D (`EXPLODE`, `MORPH`, `WIREFRAME`, `+`, `-`, `RESET`) em um único pill colapsável ou barra secundária fora do foco principal, trocando `backdrop-filter` por superfícies sólidas de alto contraste (`--surface-2` vs `--ink`).

2. **Substituir Primitivas Brutas por Shaders/PBR com IBL, Morph Real e Física Reativa ao Cursor (`webgl-stage.js`)**
   - **Problema atual:** `MeshStandardMaterial` sem mapa de ambiente parece plástico cinza; `cycleMorph()` troca `coreMesh.geometry` instantaneamente sem interpolação; os 24 octaedros só giram em órbita fixa sem reagir ao ponteiro.
   - **Upgrade:** Gerar um `PMREMGenerator` procedural (ou studio softbox HDRI offline em `DataTexture`) para reflexos metálicos/laqueados reais com contraste entre peças foscas e especulares (como os cross-joints do Lusion). Substituir a troca seca de `cycleMorph()` por `morphTargetInfluences` / shader de deslocamento com easing `cubic-bezier(0.35, 0, 0, 1)`, normalizar o loop com `THREE.Clock.getDelta()`, e adicionar repulsão/atração magnética do cursor nos 24 shards + micro-inclinação de câmera acoplada ao scroll (`ScrollTrigger`).

3. **Coreografar Entrada Tipográfica, Scroll Cue e Curvas de Assinatura (`styles.css` + `app.js`)**
   - **Problema atual:** Os spans `.reveal-line` em `SYSTEMS / WITH HONEST / LIMITS.` não têm animação de entrada após o `.preloader.is-done`, e o `SCROLL TO EXPLORE` é estático.
   - **Upgrade:** Sincronizar a saída do `.preloader` (`clip-path`) com uma timeline GSAP escalonada (`stagger: 0.07`, `yPercent: 110 -> 0`, curva `cubic-bezier(0.35, 0, 0, 1)`) nos `.reveal-line` e nos botões do dock/header. Animar o `.scroll-line` / seta com loop contínuo suave (`3s cubic-bezier(0.1, 0, 0.1, 1)`) e carregar uma fonte display autoral local (`.woff2` estilo neo-grotesque/editorial no lugar de `"Inter"` genérico) para elevar o acabamento tipográfico acima do padrão SaaS.
