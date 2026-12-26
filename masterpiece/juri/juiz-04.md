# Juiz 04 — Tribunal de Design (Benchmark: `04-obys.md` / obys.agency)

- **Score:** `6.4 / 10.0`
- **Verdict:** **REPROVADO** *(APROVADO >= 9.0 | RESSALVAS 7.5–8.9 | REPROVADO < 7.5)*

---

## Diagnóstico Comparativo (`masterpiece/` vs `reverse-engineering/04-obys.md`)

A fundação de tokens em `masterpiece/styles.css` absorve corretamente as curvas da Obys (`--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` e `--ease-curtain: cubic-bezier(0.76, 0, 0.2, 1)`), os colchetes `[ ]` no preloader e a troca de modos (`grid` / `list` / `carousel`) com `#listPreview`. Porém, na execução visual e interativa auditada em `qa/06-work-grid.png` e `qa/07-work-list.png`, o projeto falha tanto em **integridade visual básica** quanto na **disciplina tipográfica e coreografia de movimento** que definem `obys.agency`:

1. **Falhas visuais críticas em `qa/06-work-grid.png` e `qa/07-work-list.png`:**
   - Em `06-work-grid.png`, o card principal `01 / RUST SYSTEMS — Godri Browser` exibe ícone de imagem quebrada com o texto alternativo `Godri Browser Rust dual-engine` sobre `--surface-2`.
   - O card `02 / BACKEND & SQL — PulseHook API` usa `assets/projects.png`, cuja captura mostra `Minecraft Diamond Agent`, duplicando visualmente o card `03` e confundindo a leitura imediata.
   - Em `07-work-list.png`, a `.chapter-rail` fixa (`right: 20px`) sobrepõe diretamente o título `Minecraft Diamond Agent` (e invade a borda direita do card `02` em `06-work-grid.png`) porque `.section` (`max-width: 1360px; padding: 96px 28px`) não reserva zona segura à direita em `1440px`.
   - Em `07-work-list.png`, as linhas `03` e `05` não exibem `border-top` visível e os blocos têm altura excessiva (~96px com `padding: 24px 12px`) e `project-desc` oculto, gerando lajes escuras vazias em vez de uma lista editorial densa e precisa.

2. **Subaproveitamento do Motion DNA da Obys (`styles.css` + `app.js`):**
   - `04-obys.md` mostra hierarquia por microescala editorial (`11/13.2`, `letter-spacing: -0.1`), redução de opacidade para itens inativos (`opacity: 0.21` / `0.3` vs `1.0`), sublinhados animados via `scaleX(0 → 1)` (`800ms cubic-bezier(0.16, 1, 0.3, 1)`), `clip-path: inset(...)` em reveals e abertura física dos colchetes (`translate(±137%)`).
   - Em `masterpiece`, `.preloader` apenas some após ~405ms sem abrir os colchetes; `.work-grid[data-layout="list"]` não atenua linhas irmãs nem anima `scaleX` nos títulos ou botões `.ls-btn`; `.list-preview` aparece por `opacity`/`scale(0.92)` e segue o cursor de forma seca (`mousemove` direto sem inércia/lerp); e a troca `GRID / LIST / CAROUSEL` altera o `display` sem transição FLIP.

---

## Top 3 Upgrades Concretos para Superar `obys.agency`

1. **Corrigir integridade visual, zona segura da `.chapter-rail` e densidade da List View (`styles.css` + `assets/`):**
   - Garantir decodificação/carregamento antes da captura e substituir o placeholder/erro de `assets/ecos-da-vanguarda-cover.png` no card `Godri Browser`, além de trocar `assets/projects.png` em `PulseHook API` por evidência real do backend/SQL (ex.: trace `EXPLAIN ANALYZE` 113.4×).
   - Reservar margem segura direita em `.section` quando a `.chapter-rail` estiver visível (`@media (min-width: 901px)` com `padding-right: 124px` ou `max-width: min(1240px, calc(100vw - 180px))`) para eliminar 100% da colisão com `Minecraft Diamond Agent` e com `.offset-col`.
   - Compactar `.work-grid[data-layout="list"] .project-card` (`padding: 14px 4px`, `background: transparent`, `border-bottom: 1px solid var(--border)`) exibindo o resumo/métrica alinhado em grid de 12 colunas (`--c`) para acabar com os blocos vazios vistos em `07-work-list.png`.

2. **Implementar a coreografia Obys de foco, sublinhado `scaleX` e preview com `clip-path` + inércia:**
   - No modo `list`, aplicar foco por opacidade (`work-grid[data-layout="list"]:has(.project-card:hover) .project-card:not(:hover) { opacity: 0.24; }`) e sublinhado `::after` com `transform: scaleX(0) → scaleX(1)` (`600ms var(--ease-out-expo)`) nos títulos e no `.layout-switcher` (substituindo pílulas genéricas por tipologia editorial pura com `mix-blend-mode: difference` onde aplicável).
   - Atualizar `#listPreview` para revelar com `clip-path: inset(100% 0 0 0) → inset(0 0 0 0)` (`520ms var(--ease-curtain)`) e rastreamento suavizado por `requestAnimationFrame` (lerp `0.14`) com imagem inicial travada no item `01` em estado ocioso ou foco via teclado.

3. **Elevar transições de entrada, Scroll Reveals e troca de layout acima da Obys (`app.js` + `styles.css`):**
   - No `.preloader`, animar `.preloader-bracket` para fora (`translateX(±137%)`, `900ms var(--ease-out-expo)`) antes da cortina `clip-path: inset(0 0 100% 0)` (`var(--ease-curtain)`), conectando o preloader ao reveal das linhas `.reveal-line` da hero.
   - Adicionar reveal em cascata por `clip-path: inset(0 0 100% 0)` nos `.project-media` ao entrar no viewport (`ScrollTrigger`) e aplicar transição FLIP (ou crossfade + `translateY` escalonado com `var(--ease-out-expo)`) ao alternar entre `GRID`, `LIST` e `CAROUSEL`, unindo o rigor editorial da Obys aos demos interativos reais de engenharia.
