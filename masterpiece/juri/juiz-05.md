# Juiz 05 — Tribunal de Design (`basement.studio` Benchmark)

## Round 2 — Reavaliação Pós-Upgrades

- **Alvo avaliado:** `masterpiece/` (`qa/01-hero-dark.png`, `03-hero-ascii.png`, `06-work-grid.png`, `08-case-modal-demo.png`, `10-mobile-390.png`, `09-terminal-footer.png`, `styles.css`, `app.js`, `webgl-stage.js`)
- **Referência:** `reverse-engineering/05-basement.md` (`https://basement.studio/`, `1440×900`)
- **Score Round 2:** **8.4 / 10.0** *(Round 1: 7.2 / 10.0)*
- **Veredito Round 2:** **RESSALVAS** *(limiar: APROVADO ≥ 9.0 · RESSALVAS 7.5–8.9 · REPROVADO < 7.5)*

### O que Evoluiu de Fato (Verificado nos Screenshots & Código)
1. **Desktop Hero & WebGL (`01-hero-dark.png`, `03-hero-ascii.png`, `webgl-stage.js`):** O deslocamento da escultura para o hemisfério direito (`x = 1.85`) eliminou por completo a colisão com `.hero-title` e `.hero-bio` em `1440×900`. A iluminação via `PMREMGenerator` + spring de escala em `cycleMorph()`/`exploded` elevou o acabamento metálico, e o novo `#asciiCanvas` full-viewport (`108` cols em `IBM Plex Mono`) entrega um render ASCII nítido sem cortes.
2. **Tipografia Self-Hosted & Editorial Grid (`styles.css`, `06-work-grid.png`, `08-case-modal-demo.png`, `09-terminal-footer.png`):** As fontes locais `.woff2` (`Space Grotesk`, `Newsreader` italic, `IBM Plex Mono`) carregam com nitidez real; o gutter direito de `112px` livrou o card `GODRI-SH · INTERACTIVE` da `.chapter-rail`; os plates SVG de `Godri Browser` e `PulseHook API` deram identidade de engenharia real ao grid; e o `#caseModal` encaixa inteiro em `88vh`.
3. **Motion & Mobile Dock (`app.js`, `10-mobile-390.png`):** O marquee agora usa módulo pela largura real (`scrollWidth / 2`) acoplado a `lenis.velocity` com `translate3d`, o Hero ganhou stagger de entrada via GSAP, e a dock em `390px` coube sem overflow horizontal.

### Ressalvas Restantes para Atingir `≥ 9.0` (Superar `basement.studio`)
1. **Contraste e Header no Mobile 390px (`10-mobile-390.png`):** Em viewport vertical (`390px`), a escultura continua centrada atrás do texto sem scrim escuro nem offset vertical, fazendo `"HONEST"`, `.hero-bio` e `DRAG 360° TO ORBIT` colidirem com os highlights especulares brancos do `TorusKnot`; além disso, `.brand-mark` e `.status-pill` quebram em 2 linhas no topo.
2. **Densidade de Chrome & Acabamento `#000000` (`01-hero-dark.png`, `03-hero-ascii.png`, `09-terminal-footer.png`):** Os 6 botões de `.hud-controls` + `.glass-dock` + `.chapter-rail` ainda somam mais ruído visual na 1ª dobra do que o pill único `HUMAN/MACHINE` da `basement.studio`, a `.chapter-rail` ainda cruza a borda direita do nó ASCII em `03-hero-ascii.png`, e os cards do Lab (`border-radius: 20px` sobre `#0b0c10`/`#13151c`) ainda ficam aquém do rigor `#000000` + `1px #2e2e2e`.
3. **Modal Media Framing (`08-case-modal-demo.png`):** O plate SVG de `PulseHook API` dentro de `.case-media-wrap` (`16:9`) exibe faixas laterais escuras por diferença de proporção, e o `DEV NOTE` segue marcando `STRUCK (40s)` sem countdown real de 40s.

---

## Histórico — Round 1 (Baseline)

- **Score Round 1:** **7.2 / 10.0** — **REPROVADO**
- **Principais falhas apontadas:** colisão de `H1`/`.hero-bio` sobre o `TorusKnot` no desktop, ausência de `@font-face` reais no HTML, `.chapter-rail` invadindo `GODRI-SH · INTERACTIVE` em `09-terminal-footer.png`, marquee resetando em `-1200px` fixo e `cycleMorph()` sem transição.
