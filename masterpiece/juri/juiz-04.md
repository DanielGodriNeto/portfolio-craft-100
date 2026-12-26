# Juiz 04 — Tribunal de Design (Benchmark: `04-obys.md` / obys.agency)

## Round 2 — Reavaliação

- **Score:** `8.3 / 10.0` *(Round 1: `6.4 / 10.0`)*
- **Verdict:** **RESSALVAS** *(APROVADO >= 9.0 | RESSALVAS 7.5–8.9 | REPROVADO < 7.5)*

### O que evoluiu desde o Round 1 (Verificado em `qa/*.png`, `styles.css` e `app.js`)
- **Integridade visual restaurada (`06-work-grid.png`):** Imagem quebrada de `Godri Browser` e screenshot duplicado de `PulseHook API` foram substituídos por placas SVG editoriais próprias (`1,600+ TESTS PASSING`, `113.4x / 92.37% / TLS 1.3`), dentro de cards sem borda (`border: 0`) com mídia emoldurada (`border-radius: 18px`).
- **Colisão da `.chapter-rail` eliminada (`06-work-grid.png` e `07-work-list.png`):** `padding: 96px 110px 96px 28px` em `.section` liberou totalmente a margem direita. Em `07-work-list.png`, todas as 6 linhas exibem divisores consistentes (`border-bottom: 1px solid var(--border)`) e atenuação de irmãs no hover (`opacity: 0.34`).
- **Hero, ASCII e Tipografia (`01-hero-dark.png`, `03-hero-ascii.png`, `10-mobile-390.png`):** Fontes locais carregadas (`Space Grotesk`, `Newsreader` italic, `IBM Plex Mono`), escultura 3D deslocada para a direita (`x=1.85`) liberando a headline, modo ASCII em canvas fullscreen legível, marquee acoplada à velocidade do Lenis e dock mobile de `390px` sem overflow.

### Pendências que ainda impedem `>= 9.0` (vs `obys.agency`)
1. **Recorte no modal (`08-case-modal-demo.png`):** `.case-media-wrap` usa `aspect-ratio: 16 / 9` com `object-fit: cover` sobre placas SVG `16 / 10`, gerando faixas escuras laterais e cortando o topo do cabeçalho `"02 / POSTGRESQL 16 EXPLAIN ANALYZE"`. Alinhar `.case-media-wrap` para `16 / 10` (ou `object-fit: contain`).
2. **Contraste no Hero Mobile (`10-mobile-390.png`):** Em `390px`, o lobo especular branco da escultura 3D passa diretamente atrás de `.hero-bio` (`--ink-muted`) e de `DRAG 360° TO ORBIT`, reduzindo a legibilidade; além disso, `.brand-mark` e `.status-pill` quebram em 2 linhas no topo. Falta escurecer/escalar o palco 3D em `< 900px` (ou aplicar scrim radial sutil) e compactar o header mobile em 1 linha.
3. **Motion DNA da Obys ainda incompleto (`styles.css` + `app.js`):** Ainda faltam sublinhados `scaleX(0 → 1)` (`800ms var(--ease-out-expo)`) na List View e no `.layout-switcher` (que segue como pílulas genéricas), reveal por `clip-path: inset(100% 0 0 0)` + inércia por `requestAnimationFrame`/lerp em `#listPreview` (hoje `mousemove` direto + `opacity/scale`), abertura dos colchetes `[ ]` no `.preloader` (`translateX(±137%)`) e transição FLIP entre `GRID / LIST / CAROUSEL`.

---

## Histórico — Round 1

- **Score:** `6.4 / 10.0` | **Verdict:** **REPROVADO**
- **Achados originais:** Imagem quebrada em `Godri Browser` (`06-work-grid.png`), screenshot errado em `PulseHook API`, `.chapter-rail` invadindo `Minecraft Diamond Agent` (`07-work-list.png`) e card `02` (`06-work-grid.png`), bordas ausentes nas linhas `03`/`05` da lista e ausência de foco/sublinhado/reveals estilo Obys.
