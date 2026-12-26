# Juiz 10 — Veredito do Tribunal (Benchmark: Aristide Benoist)

## Round 2 — Reavaliação
- **Alvo avaliado:** `masterpiece/` (`qa/01-hero-dark.png`, `qa/03-hero-ascii.png`, `qa/06-work-grid.png`, `qa/08-case-modal-demo.png`, `qa/10-mobile-390.png`, `app.js`, `webgl-stage.js`)
- **Referência literal:** `reverse-engineering/10-aristidebenoist.md` (`aristidebenoist.com`)
- **Nota:** **8.2 / 10.0** (Round 1: 6.4)
- **Veredito:** **RESSALVAS** (7.5–8.9)

### O que evoluiu de fato no Round 2
- **Separação espacial no desktop (`01-hero-dark.png`):** O deslocamento do `rootGroup` para `x = 1.65` liberou o espaço negativo atrás de `SYSTEMS WITH HONEST LIMITS.` e `.hero-bio`, restaurando contraste real.
- **Tipografia & Plates (`01-hero-dark.png`, `06-work-grid.png`, `08-case-modal-demo.png`):** Fontes locais (`Space Grotesk`, `Newsreader italic`, `IBM Plex Mono`) elevam o peso editorial; os SVG plates de `Godri Browser` e `PulseHook API` + o modal compacto (`88vh`) e o `#asciiCanvas` full-viewport (`03-hero-ascii.png`) são executados com rigor técnico.
- **Dock mobile (`10-mobile-390.png`):** A barra inferior agora exibe todos os controles de `DARK` até `MENU` sem corte horizontal, e `app.js` ganhou entrada escalonada em `power4.out` + marquee acoplado à velocidade do Lenis.

### Pendências que impedem >= 9.0 (APROVADO)
1. **Colisão especular no mobile `390px` (`10-mobile-390.png`):** Com `rootGroup.position.x = 0` abaixo de `900px`, o brilho especular branco do `TorusKnotGeometry` continua atravessando `.hero-bio` (`PostgreSQL 16`, `autonomous agents`) e o readout `DRAG 360°`, enquanto `.brand-mark` e `.status-pill` seguem quebrando em 2 linhas no topo.
2. **Conflito da `.chapter-rail` com a cena 3D/ASCII (`01-hero-dark.png`, `03-hero-ascii.png`):** Shards laranja/dourados interceptam `05 CONTACT` no modo dark, e glifos verdes do `#asciiCanvas` cruzam `01 HERO`–`04 LAB` no modo ASCII.
3. **Polimento final rumo ao padrão Aristide (`06-work-grid.png`):** O 3º card ainda usa captura rasterizada com ruído visual contrastando com os SVG plates dos 2 primeiros, e a densidade de pílulas `999px` (`.hud-controls`, `.status-pill`, `.glass-dock`) ainda pesa mais que a geometria flat de referência.

---

## Histórico — Round 1
- **Nota:** **6.4 / 10.0** — **REPROVADO** (< 7.5)
- **Resumo:** Colisão central do torus com a tipografia no desktop e mobile, corte de `AUDIO: OFF`/`MENU` no dock em `390px`, fontes declaradas sem importação, e ausência de coreografia de entrada após o preloader.
