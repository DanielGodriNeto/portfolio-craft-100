# Parecer — Juiz 01 (Tribunal de Design)

## Round 2 — Reavaliação
- **Evidências inspecionadas:** `qa/01-hero-dark.png`, `qa/03-hero-ascii.png`, `qa/06-work-grid.png`, `qa/08-case-modal-demo.png`, `qa/10-mobile-390.png`, `styles.css`
- **Benchmark:** `reverse-engineering/01-mthomaz.md` (`https://mthomaz.com/`)
- **Nota Round 2:** **8.1 / 10.0** *(Round 1: 6.2)*
- **Veredito Round 2:** **RESSALVAS** *(critério: `7.5 – 8.9`)*

### Avanços Verificados no Round 2
- **Tipografia auto-hospedada:** `Space Grotesk`, `Newsreader` itálico e `IBM Plex Mono` carregam perfeitamente em todas as telas, elevando imediatamente o peso editorial.
- **Desktop Hero & Modo ASCII:** O deslocamento da malha para a direita (`x=1.85`) liberou a coluna tipográfica em `01-hero-dark.png`, e o `#asciiCanvas` full-viewport (`03-hero-ascii.png`) entrega textura ASCII nítida e fiel ao conceito.
- **Work Grid & Gutter (`06-work-grid.png`):** Os plates SVG de **Godri Browser** e **PulseHook API** eliminaram a imagem quebrada, e o gutter direito de `112px` livrou totalmente a `.chapter-rail` da colisão sobre os cards.
- **Modal & Dock (`08-case-modal-demo.png`):** O modal cabe dentro de `88vh` com playground interativo claro e o `.glass-dock` ganhou iluminação `inset` superior/inferior mais sólida.

### Ressalvas que Impedem `APROVADO (>= 9.0)`
1. **Colisão crítica de contraste no Mobile 390px (`10-mobile-390.png`):** No viewport estreito, a escultura 3D especular volta a ficar centralizada diretamente atrás de `HONEST` e `.hero-bio`, comprometendo a legibilidade (`"PostgreSQL 16"`, `"autonomous agents"` e `"benchmarks"` atravessam brilhos brancos). Além disso, `.hud-controls` quebra em 2 linhas acima da `.glass-dock`, apertando `MENU` na borda direita.
2. **Sobreposição remanescente no Hero Desktop (`01-hero-dark.png`, `03-hero-ascii.png`):** À direita, `.chapter-rail` ainda cruza por cima do torus knot, de octaedros e de glifos ASCII; embaixo, `.hud-controls` continua sobrepondo o lóbulo inferior da escultura e competindo com `.glass-dock`.
3. **Crop no Modal & Card 03 literal (`06-work-grid.png`, `08-case-modal-demo.png`):** Em `.case-media-wrap` (`aspect-ratio: 21 / 9; object-fit: cover`), o topo do SVG do **PulseHook API** (`02 / POSTGRESQL 16 EXPLAIN ANALYZE`) sofre corte vertical e deixa faixas laterais; no grid, o Card 03 (`PROJECTS, RESEARCH AND GAMES`) ainda usa screenshot literal com microtexto em vez de plate editorial, e os Cards 01–02 mantêm borda dupla (moldura do SVG dentro do card).

### Ajustes Cirúrgicos para `9.0+`
1. **Mobile Hero (`<= 900px`):** Posicionar a escultura 3D abaixo/deslocada ou aplicar `scale` reduzido + scrim radial escuro atrás de `.hero-top-copy`, e recolher `.hud-controls` em um toggle único (`3D CONTROLS`) no mobile.
2. **Hero Desktop:** Limitar o raio visual da malha para não invadir a zona de `.chapter-rail` e fundir `.hud-controls` em um sub-menu compacto.
3. **Modal & Card 03:** Trocar `.case-media-wrap` para `aspect-ratio: 16 / 10; object-fit: contain` (ou remover o padding interno do SVG), remover a borda externa redundante dos cards com plates SVG e criar um plate SVG editorial para o Card 03 (`Overreact` / 3º projeto).

---

## Histórico — Round 1
- **Nota:** `6.2 / 10.0` · **Veredito:** `REPROVADO`
- Problemas originais: imagem quebrada no Card 01 (`Godri Browser`), colisão severa entre hero copy e escultura 3D nos temas Dark/Light, colisão da `.chapter-rail` sobre o Card 02, fallback tipográfico para `Segoe UI` e `.glass-dock` plano.
