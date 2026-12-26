# Tribunal de Design — Juiz 07 (Benchmark: Unseen Studio / `unseen.co`)

**Nota:** `7.3 / 10.0`
**Veredito:** `REPROVADO` *(limiar: APROVADO >= 9.0 · RESSALVAS 7.5–8.9 · REPROVADO < 7.5)*

---

## Diagnóstico Comparativo (`masterpiece/` vs. `07-unseen.md`)

### Pontos Positivos Observados
- **Estágio 3D interativo real:** `webgl-stage.js` entrega órbita 360° contínua, 3 geometrias (`TorusKnot`, `Icosahedron`, `Torus`), 24 shards, 240 partículas, `EXPLODE` com interpolação suave (`0.08`), `WIREFRAME`, zoom e amostragem ASCII ao vivo.
- **Áudio opt-in respeitoso:** `app.js` (`audioToggle`) mantém o áudio desligado por padrão e sintetiza ticks via Web Audio apenas após clique explícito, alinhado ao princípio de consentimento de `unseen.co`.
- **Contraste editorial inicial e temas:** O pareamento sans + serif itálico em `SYSTEMS WITH HONEST LIMITS.` e a troca instantânea de tokens (`dark`, `light`, `ascii`, `deathnote`) criam identidade técnica forte, com boa legibilidade dos controles nos prints `02-hero-light.png` e `04-hero-deathnote.png`.

### Onde Perde para `unseen.co` (Critérios de Tribunal)
1. **Colisão de texto e déficit de espaço negativo na 1ª dobra (`02-hero-light.png`, `04-hero-deathnote.png`):**
   - `unseen.co` preserva >80% de espaço negativo na 1ª dobra e isola o centro 3D dos controles periféricos (`53×53px` nas bordas).
   - Em `masterpiece`, o `TorusKnot` centralizado + 24 shards cruzam diretamente atrás de `WITH HONEST LIMITS.` e de `.hero-bio`: em `02-hero-light.png`, shards escuros e a alça superior do nó atravessam `LIMITS.` e o parágrafo; em `04-hero-deathnote.png`, o brilho especular claro do nó passa exatamente sob `HONEST` e `.hero-bio`. Além disso, a base da dobra empilha duas camadas horizontais competindo entre si (`.hero-hud` + `.glass-dock`).
2. **Coreografia de entrada inexistente e transição brusca de morph (`app.js`, `styles.css`, `webgl-stage.js`):**
   - `unseen.co` executa sequência orquestrada (`4000ms` cubo 3D em `cubic-bezier(0.34, 1.56, 0.64, 1)` → cortina `1000ms` → fade-in escalonado em `503ms` → revelação de escala do logo em `1000ms+`).
   - Em `masterpiece`, o preloader é apenas um `setInterval(..., 45)` linear (`000`→`100` em ~405ms) seguido de `clip-path` sem nenhuma animação nas spans `.reveal-line` de `index.html` (não há tween de entrada no `app.js` para o título, bio, HUD ou dock). O `cycleMorph()` (`webgl-stage.js:128-132`) troca `coreMesh.geometry` de forma seca, sem overshoot/escala. O marquee (`app.js:40-46`) reseta em `-1200px` fixo, causando salto visível.
3. **Ausência de micro-tipografia ativa, fontes reais carregadas e cursor tátil (`index.html`, `styles.css`):**
   - `styles.css` declara `"Inter"`, `"Newsreader"` e `"IBM Plex Mono"`, mas `index.html` não carrega nenhum `@font-face` nem fonte externa — nos screenshots `02-hero-light.png` e `04-hero-deathnote.png`, o render cai para fallback do sistema (`Segoe UI`/`Georgia`/`Consolas`), perdendo o contraste editorial equivalente a `Neue Montreal` + `Saol Display`.
   - Faltam os 3 diferenciais táteis de `unseen.co`: troca tipográfica por caractere no hover (sans → serif itálica), cursor customizado com inércia (`out-quint 400ms`), e drawer de menu full-bleed em escala monumental (`90px`) no lugar do modal comprimido de `820px` (`.menu-panel`).

---

## Top 3 Upgrades Concretos para Superar `unseen.co`

1. **Desacoplar a Zona Tipográfica da Escultura 3D + Eliminar Sobreposição na Base**
   - **Visual/Layout:** Deslocar o `rootGroup` (`webgl-stage.js`) para `x: +1.35` em viewports desktop (`> 900px`) ou aplicar máscara radial/halo suave no canvas sob `.hero-top-copy`, garantindo zona limpa (>75% de área livre de colisão) atrás de `SYSTEMS WITH HONEST LIMITS.` e `.hero-bio` nos 4 temas. Fundir `.hero-hud` e `.glass-dock` em uma arquitetura periférica de cantos sem colidir no rodapé.
   - **Tipografia real:** Embarcar localmente (`woff2` em `vendor/fonts/`) as fontes declaradas (`Inter`/`Instrument Sans`, `Newsreader Italic` e `IBM Plex Mono`) para eliminar o fallback para `Segoe UI` visível nos screenshots.

2. **Coreografia Staggered Pós-Preloader + Morph Elástico em `webgl-stage.js`**
   - **Motion (`app.js` + GSAP):** Encadear o fim do `#preloader` (`is-done`) a uma timeline GSAP única (`cubic-bezier(0.16, 1, 0.3, 1)`) que revela `.reveal-line` em `y: 110% → 0%` (stagger `80ms`), depois `.hero-bio`, depois `.hud-controls` e `.glass-dock` (`delay 350ms`), além de loop contínuo no `#marqueeTrack` baseado em `scrollWidth / 2` em vez de `-1200px` fixo.
   - **3D Morph (`webgl-stage.js`):** Em `cycleMorph()`, animar escala (`1 → 0.72 → 1.06 → 1` com `out-back` / `cubic-bezier(0.34, 1.56, 0.64, 1)`) + pulso de `rimLight.intensity` e rotação acelerada durante a troca da geometria.

3. **Dual-Font Hover por Caractere, Cursor Magnético Inercial e Menu Monumental**
   - **Interação (`app.js` + `styles.css`):** Adicionar cursor customizado (`svg`/anel `40px` com lerp `out-quint`, oculto em touch e `prefers-reduced-motion`) que expande sobre `.hud-btn`, `.project-card` e `.webgl-stage` (exibindo rótulo `DRAG` / `OPEN`).
   - **Tipografia cinética:** Implementar split de caracteres nos links do `.menu-links` (elevando o `#menuDrawer` para overlay full-viewport com itens `clamp(42px, 6vw, 90px)`) e nos links do rodapé/rail, alternando de sans para `Newsreader` itálico no hover via `translateY(-100%)` com `cubic-bezier(0.87, 0, 0.13, 1)`.
