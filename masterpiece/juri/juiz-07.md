# Tribunal de Design — Juiz 07 (Benchmark: Unseen Studio / `unseen.co`)

## Rodada 2 (Atual)
**Nota:** `8.4 / 10.0`
**Veredito:** `RESSALVAS` *(limiar: APROVADO >= 9.0 · RESSALVAS 7.5–8.9 · REPROVADO < 7.5)*

### Evolução Verificada na Rodada 2 (`01-hero-dark.png`, `03-hero-ascii.png`, `06-work-grid.png`, `08-case-modal-demo.png`, `10-mobile-390.png`)
- **Desktop hero limpo e tipografia real:** Fontes locais `.woff2` (`Space Grotesk`, `Newsreader Italic`, `IBM Plex Mono`) renderizam com nitidez editorial; `rootGroup.position.x = 1.65` em `webgl-stage.js` desacoplou a escultura 3D da coluna de título/bio em `01-hero-dark.png`, somado a IBL procedural (`PMREMGenerator`) e escala spring (`0.78 → 1`) no `cycleMorph()`.
- **Motion e ASCII em tela cheia:** `app.js` agora executa entrada escalonada via GSAP (`.reveal-line` + `.hero-bio, .hero-hud`) e marquee contínuo sensível à velocidade do Lenis; `#asciiCanvas` em `03-hero-ascii.png` entrega renderização fosforescente consistente em viewport inteira.
- **Placas editoriais, modal e dock mobile:** `Godri Browser` e `PulseHook API` (`06-work-grid.png`) ganharam diagramas SVG limpos e alinhados ao grid; `#caseModal` (`08-case-modal-demo.png`) cabe em `88vh` sem aperto; o dock em `10-mobile-390.png` cabe em linha única sem overflow horizontal.

### Pendências que Impedem `APROVADO (>= 9.0)` Frente a `unseen.co`
1. **Colisão de contraste no Hero Mobile (`10-mobile-390.png`):** Em `<= 900px`, `rootGroup.position.x` volta para `0`, colocando o brilho especular do `TorusKnot` exatamente atrás de `.hero-bio` (`"Rust engines, FastAPI & PostgreSQL 16..."`) e de `DRAG 360° TO ORBIT`, comprometendo a legibilidade; além disso, `.status-pill` quebra em duas linhas no topo em `390px`.
2. **Micro-interação incompleta no cursor e hover (`styles.css`, `app.js`):** `.custom-cursor` foi estilizado em `styles.css:936-957`, mas não há lógica correspondente em `app.js`; e `.menu-link:hover` (`styles.css:839-844`) troca `font-family` na linha inteira de forma seca em vez do split/deslocamento vertical por caractere de `unseen.co`.
3. **Inconsistência visual no grid e borda direita (`06-work-grid.png`, `01-hero-dark.png`, `03-hero-ascii.png`):** O 3º card em `06-work-grid.png` ainda exibe screenshot raster legado (`PROJECTS, RESEARCH AND GAMES`), destoando das placas SVG editoriais acima dele; no hero desktop, shards/ASCII cruzam atrás da `.chapter-rail` (`01 HERO`–`05 CONTACT`).

### Top 3 Ajustes Finais para Bater `9.0+`
1. **Hero mobile sem colisão:** Deslocar a câmera/escultura para baixo (`y: -0.9`, escala `0.78`) ou aplicar gradiente sutil de proteção sob `.hero-top-copy` abaixo de `900px`, e compactar `.status-pill` em 1 linha (`OPEN TO WORK`).
2. **Ativar assinatura cinética Unseen:** Conectar `#customCursor` em `app.js` com lerp `out-quint` (`hover` sobre canvas, cards e botões) e trocar `.menu-link:hover` para duplicação vertical suave sem reflow de linha.
3. **Unificar placas do grid e isolar a rail:** Substituir o screenshot legado restante (`Minecraft` / `Culling` / `Jokenpô`) por placas SVG no mesmo padrão de `Godri`/`PulseHook` e dar fundo/pílula discreta ou respiro à `.chapter-rail` no hero.

---

## Rodada 1 (Histórico)
**Nota:** `7.3 / 10.0` · **Veredito:** `REPROVADO`
- Colisão de `TorusKnot` e shards sobre `WITH HONEST LIMITS.` e `.hero-bio` (`02-hero-light.png`, `04-hero-deathnote.png`), fontes sem `.woff2` carregado, ausência de animação em `.reveal-line`, morph instantâneo e marquee com salto em `-1200px`.
