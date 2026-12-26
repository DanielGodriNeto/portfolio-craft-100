# Parecer — Juiz 02 (Tribunal de Design vs. Lusion)

**Alvo avaliado:** `masterpiece/` ([01-hero-dark.png](../qa/01-hero-dark.png), [03-hero-ascii.png](../qa/03-hero-ascii.png), [06-work-grid.png](../qa/06-work-grid.png), [08-case-modal-demo.png](../qa/08-case-modal-demo.png), [10-mobile-390.png](../qa/10-mobile-390.png), [webgl-stage.js](../webgl-stage.js), [styles.css](../styles.css), [app.js](../app.js))
**Referência:** [02-lusion.md](../../reverse-engineering/02-lusion.md) & [02-lusion-shot.png](../../reverse-engineering/evidencias/02-lusion-shot.png)

---

## Round 2 — Nota e Veredito

- **Nota:** **8.1 / 10.0** *(Round 1: 6.8 / 10.0)*
- **Veredito:** **RESSALVAS** *(7.5 – 8.9)*

Salto claro de qualidade no desktop: as fontes locais (`Space Grotesk`, `Newsreader` itálico, `IBM Plex Mono`), o deslocamento da escultura no desktop (`rootGroup.position.x = 1.65`), a iluminação `PMREMGenerator`, o `#asciiCanvas` em viewport completo, os plates SVG editoriais em `06-work-grid.png` e o `#caseModal` compacto (`08-case-modal-demo.png`) elevam muito o acabamento. Porém, ainda faltam ajustes concretos no mobile (`390px`), na colisão direita com a `.chapter-rail` e na física/morphing WebGL para atingir `>= 9.0` e bater `lusion.co`.

### Evolução Validada no Round 2
- **Tipografia & Coreografia:** `.woff2` locais eliminaram o fallback genérico; `gsap.from('.reveal-line', ...)` e `@keyframes scrollCue` corrigiram a entrada estática do Round 1.
- **Palco 3D Desktop & IBL:** `x = 1.65` em `> 900px` desobstruiu `SYSTEMS WITH HONEST LIMITS.` e `.hero-bio` no `01-hero-dark.png`; `PMREMGenerator` deu facetas especulares nítidas aos shards.
- **Modo ASCII, Grid & Modal:** `#asciiCanvas` (`03-hero-ascii.png`) entrega estética terminal coerente; os plates de `Godri Browser` e `PulseHook API` (`06-work-grid.png`) + `110px` de gutter direito + `#caseModal` (`08-case-modal-demo.png`) estão bem resolvidos.

### Pendências para Aprovação (`>= 9.0`)
1. **Colisão grave no Mobile (`10-mobile-390.png`) + Sobreposição da `.chapter-rail` no Desktop (`01-hero-dark.png`, `03-hero-ascii.png`):**
   - Em `<= 900px`, `rootGroup.position.x = 0` coloca o `TorusKnotGeometry` exatamente atrás de `.hero-top-copy`, derrubando a legibilidade de `.hero-bio` sobre os reflexos brancos, enquanto `.hud-controls` quebra em 2 linhas acima da `.glass-dock` (com `MENU` encostando na borda direita). No desktop, deslocar a escultura para `x = 1.65` empurrou a alça direita e os shards para baixo de `.chapter-rail` (`01 HERO`–`05 CONTACT`).
   - **Ação:** Em `<= 900px`, empurrar a câmera/escultura para baixo ou reduzir escala (`y = -0.75`, `zoom = 8.8`) e ocultar/colapsar `.hud-controls` num pill único; no desktop, reduzir `x` para `~1.15` (ou emoldurar o canvas fora da faixa da `.chapter-rail` / dar backdrop sólido mínimo ao rail).
2. **Morph, Delta-Time e Reatividade WebGL (`webgl-stage.js`):**
   - `cycleMorph()` ainda troca `coreMesh.geometry` de forma seca com um bounce de escala (`0.78 -> 1.0`) em vez de morph contínuo (`morphTargetInfluences` ou shader), `animate()` segue sem `THREE.Clock.getDelta()` (`frame * 0.004`, `targetRotY += 0.0025`, `* 0.1`), e os 24 shards não reagem ao cursor.
   - **Ação:** Normalizar `animate()` com `deltaTime`, implementar repulsão magnética ao ponteiro nos shards + tilt no scroll, e substituir a troca seca de geometria por transição suave de vértices/shader.
3. **Unidade Visual no Work Grid (`06-work-grid.png`):**
   - Os cards 01 e 02 usam plates SVG escuros autorais (`Godri Browser`, `PulseHook API`), mas o card 03 (`assets/proof.png` visível abaixo) volta a exibir captura de tela crua de outro site, quebrando a coesão editorial e contrastando com a barra da `.glass-dock`.
   - **Ação:** Unificar todos os 6 cards de `#workGrid` com plates SVG/diagramas no mesmo sistema visual escuro (ou tratamento uniforme de moldura/duotone).

---

## Histórico — Round 1
- **Nota:** `6.8 / 10.0` — **REPROVADO**
- **Principais falhas apontadas:** H1/bio colidindo com o nó 3D no desktop, ausência de IBL (`PMREMGenerator`), `Inter` genérica, ausência de animação em `.reveal-line`/`.scroll-line` e excesso de controles sobrepostos.
