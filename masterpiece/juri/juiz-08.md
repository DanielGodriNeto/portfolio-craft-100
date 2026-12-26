# Parecer — Juiz 08 (Benchmark: Dennis Snellenberg)

## Round 2 (Reavaliação Pós-Correções)

**Nota:** 8.3 / 10.0 (Round 1: 7.2)
**Veredito:** RESSALVAS (7.5–8.9)

### O que evoluiu no Round 2
- **Tipografia e composição do Hero (`01-hero-dark.png`, `03-hero-ascii.png`):** O self-hosting de `Space Grotesk`, `Newsreader` itálico e `IBM Plex Mono` elevou o contraste editorial; deslocar a escultura para a direita (`x=1.85`) liberou a leitura do título no desktop e o `#asciiCanvas` em full-viewport ficou nítido.
- **Work Grid & Gutter (`06-work-grid.png`, `07-work-list.png`):** O gutter direito (`110px`) resolveu a colisão da `.chapter-rail` com `"Minecraft Diamond Agent"`. O grid sem bordas com offset de `72px` e plates SVG próprios ganhou peso editorial, e a lista ganhou divisores consistentes por linha + dim (`opacity: 0.34`) nas linhas não focadas.
- **Marquee & Stagger (`app.js`):** O marquee agora calcula `scrollWidth / 2` com boost de velocidade do Lenis (sem salto em `-1200px`), e `.reveal-line` entrou em stagger via GSAP.

### Pendências para bater `dennissnellenberg.com` (APROVADO >= 9.0)

1. **Contraste no Hero Mobile `390px` e colisão da `.chapter-rail` no Hero (`10-mobile-390.png`, `01-hero-dark.png`, `03-hero-ascii.png`)**
   - **Problema:** Em `390px`, o brilho especular do nó 3D passa exatamente atrás de `"HONEST"` e da `.hero-bio`, derrubando a legibilidade, enquanto `.brand-mark` e `.status-pill` quebram em duas linhas apertadas. No desktop, `.chapter-rail` (`01 HERO .. 05 CONTACT`) ainda sobrepõe os octaedros/ASCII do estágio 3D.
   - **Fix:** Aplicar scrim radial sutil atrás de `.hero-top-copy` ou afastar/reduzir a escala da escultura em `max-width: 640px`, simplificar `.status-pill` no mobile (1 linha compacta) e ocultar ou recolher `.chapter-rail` durante `#heroSection`.

2. **Work List Preview ainda sem inércia e sem pill `"VIEW"` (`app.js` linhas 163–168)**
   - **Problema:** `#listPreview` continua trocando `img.src` a cada `mousemove` e posicionando `left`/`top` direto via `clientX/Y` sem interpolação, além da linha `01` não ter `border-top` na lista (`07-work-list.png`) e faltar deslocamento horizontal no hover.
   - **Fix:** Usar `gsap.quickTo` para `x`/`y` com inércia suave, reel vertical com os 6 thumbnails empilhados (`translateY` em `cubic-bezier(.7, 0, .3, 1)`), cursor pill `"VIEW"`, e `border-top` em `.project-card:first-child`.

3. **Pull magnético, easing unificado e aspect-ratio no `#caseModal` (`08-case-modal-demo.png`, `styles.css`, `app.js`)**
   - **Problema:** Os botões `.hud-btn`, `.dock-btn` e CTAs não têm atração magnética; o CSS ainda mistura `ease-out-expo` (`0.16, 1, 0.3, 1`), `ease-curtain` (`0.76, 0, 0.2, 1`) e `power2/3/4.out` no GSAP; e em `08-case-modal-demo.png`, o plate SVG dentro de `.case-media-wrap` (`16:9`) fica com faixas vazias nas laterais.
   - **Fix:** Padronizar a curva mestra (`cubic-bezier(.7, 0, .3, 1)`), adicionar micro-pull magnético (`6–8px`) nos controles interativos e ajustar `.case-media-wrap` para casar com o `viewBox` dos plates SVG (`object-fit: contain` com fundo integrado ou `aspect-ratio` compatível).
