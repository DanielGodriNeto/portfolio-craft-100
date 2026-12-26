# Tribunal de Design — Juiz 09 (Benchmark: `cuberto.com`)

---

## Round 2 — Reavaliação

- **Score:** `8.4 / 10.0` *(+1.2 vs. Round 1)*
- **Verdict:** `RESSALVAS` *(Critério: APROVADO >= 9.0 · RESSALVAS 7.5–8.9 · REPROVADO < 7.5)*

### Evidências Inspecionadas (Round 2)
- `masterpiece/qa/01-hero-dark.png`
- `masterpiece/qa/03-hero-ascii.png`
- `masterpiece/qa/06-work-grid.png`
- `masterpiece/qa/08-case-modal-demo.png`
- `masterpiece/qa/10-mobile-390.png`
- `masterpiece/styles.css`, `masterpiece/app.js`
- Baseline: `reverse-engineering/09-cuberto.md`

### Avanços Comprovados no Round 2
- **Hero & Tipografia (`01-hero-dark.png`, `03-hero-ascii.png`):** Fontes locais `.woff2` (`Space Grotesk`, `Newsreader` itálico, `IBM Plex Mono`) carregadas; escultura 3D deslocada à direita no desktop liberando a leitura de `SYSTEMS WITH HONEST LIMITS.`; modo ASCII em canvas full-viewport nítido; entrada GSAP `.reveal-line` (`power4.out`) e marquee reativo à velocidade do Lenis.
- **Work Grid & Gutter (`06-work-grid.png`):** Zero imagens quebradas; placas SVG editoriais autorais em `Godri Browser` e `PulseHook API`; cards sem caixa externa (`border: 0`), `gap: 48px`, `translateY(72px)` na 2ª coluna e `padding-right: 110px` livrando o `.chapter-rail` na seção de trabalho.
- **Modal & Mobile Dock (`08-case-modal-demo.png`, `10-mobile-390.png`):** `#caseModal` com animação `modalIn` (`380ms cubic-bezier(0.16, 1, 0.3, 1)`) exibe 100% do `INTERACTIVE PLAYGROUND` (latência, barra e `VIEW REPOSITORY ↗`) dentro de `88vh`; dock mobile em `390px` cabe sem overflow horizontal.

### Ressalvas Remanescentes para Atingir `>= 9.0` (vs. `09-cuberto.md`)
1. **Contraste no Hero Mobile e quebra do Header (`10-mobile-390.png`):** Em `390px`, o nó metálico 3D preenche o centro atrás do texto; os reflexos especulares brancos cruzam diretamente sob a bio (`#9aa0b4`) e o `HONEST` laranja, derrubando a legibilidade, enquanto `.brand-mark` e `.status-pill` quebram ambos em 2 linhas no topo.
2. **Recorte do SVG no Modal e inconsistência visual no Card 03 (`08-case-modal-demo.png`, `06-work-grid.png`):** `.case-media-wrap` (`aspect-ratio: 21 / 9; max-height: 240px` com `object-fit: cover`) corta o topo do eyebrow (`02 / POSTGRESQL 16...`) e a base da placa SVG de `PulseHook API` dentro do modal. No grid, `Minecraft Diamond Agent` (`assets/proof.png`) ainda usa screenshot legado de página web, contrastando com a linguagem editorial das novas placas SVG.
3. **Cadência Cuberto e Motion abaixo da dobra (`09-cuberto.md` §4–5):** Todos os cards mantêm `16 / 10` uniforme em vez da alternância portrait/quadrado (`450×608` / `450×450`) e transição de seção `72px 72px 0 0`; fora do Hero e do `#koiFrameWrap`, os títulos `h2` e `.project-card` ainda não possuem reveals `ScrollTrigger` (`out-expo` / `out-quart`).

---

## Histórico — Round 1

- **Score:** `7.2 / 10.0`
- **Verdict:** `REPROVADO`
- **Principais falhas:** Imagem quebrada em `Godri Browser` (`06-work-grid.png`), print trocado em `PulseHook API`, modal cortando o `INTERACTIVE PLAYGROUND` (`08-case-modal-demo.png`), `.chapter-rail` sobrepondo o Koi pond (`05-koi-section.png`) e ausência de coreografia de entrada.
