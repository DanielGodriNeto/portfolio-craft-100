# Juiz 10 — Veredito do Tribunal (Benchmark: Aristide Benoist)

- **Alvo avaliado:** `masterpiece/` (`qa/01-hero-dark.png`, `qa/04-hero-deathnote.png`, `qa/10-mobile-390.png`, `index.html`, `styles.css`, `app.js`, `webgl-stage.js`)
- **Referência literal:** `reverse-engineering/10-aristidebenoist.md` (`aristidebenoist.com`)
- **Nota:** **6.4 / 10.0**
- **Veredito:** **REPROVADO** (< 7.5)

---

## Diagnóstico Comparativo (Evidências Reais)

1. **Colisão espacial e perda de legibilidade na 1ª dobra (`01-hero-dark.png`, `04-hero-deathnote.png`, `10-mobile-390.png`):**
   - Enquanto `aristidebenoist.com` preserva ~75–80% de espaço negativo escuro ancorando micro-tipografia (`10–12px`) nos 4 cantos e deslocando a área visual para o quadrante direito (`x≈680..1440`), `masterpiece/` centraliza o `TorusKnotGeometry` (`webgl-stage.js`) exatamente atrás do bloco `.hero-top-copy`.
   - O reflexo especular branco do material padrão (`metalness: 0.72, roughness: 0.22`) atravessa diretamente `WITH HONEST`, `LIMITS.` e `.hero-bio` (`--ink-muted: #9aa0b4`), tornando trechos como `PostgreSQL 16`, `measured` e `boundaries` quase ilegíveis tanto no desktop quanto no mobile (`10-mobile-390.png`).
2. **Quebra real de navegação no mobile 390px (`10-mobile-390.png`):**
   - Em `390px`, `.glass-dock` (`overflow-x: auto`) corta o botão `AUDIO: OFF` para `AUDI` e empurra o botão primário `MENU` para fora da viewport.
   - No topo, `.brand-mark` (`DANIEL GODRI / NETO`) e `.status-pill` (`PUCPR · CS · OPEN / TO WORK`) quebram em duas linhas apertadas, e os 6 botões em pílula de `.hud-controls` se empilham sobre a malha 3D.
3. **Ausência de coreografia de entrada, poluição de pílulas e fontes não carregadas:**
   - `index.html` não importa `Inter`, `Newsreader` nem `IBM Plex Mono`, fazendo `--font-sans`/`--font-serif`/`--font-mono` caírem nos fallbacks do sistema.
   - `styles.css` define `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`, mas `.reveal-line` não tem animação alguma em `app.js` após o preloader `[000]`–`[100]`, e `cycleMorph()` (`webgl-stage.js`) troca a geometria por corte seco sem interpolação.
   - Visualmente, 10+ pílulas `border-radius: 999px` com `backdrop-filter: blur(...)` competem na 1ª dobra, em contraste direto com a estética flat/editorial de Aristide (`radii: —`, `shadows: —`, contraste tipográfico >30:1). Além disso, `04-hero-deathnote.png` apenas altera variáveis de cor (`#12100e` / `#c81d25`) mantendo exatamente a mesma escultura plástica.

---

## Top 3 Upgrades Concretos (Visual / Motion / Interação) para Superar `aristidebenoist.com`

1. **Separar o palco 3D da tipografia e eliminar a colisão + quebra mobile:**
   - Deslocar o `rootGroup` / câmera em `webgl-stage.js` para o quadrante direito no desktop (`x ≈ +1.6` com fade radial escuro atrás de `.hero-top-copy`) e reduzir escala/luminância especular no mobile (`max-width: 900px`), garantindo contraste >= 7:1 em toda `.hero-bio`.
   - Substituir a `.glass-dock` com scroll horizontal por uma barra responsiva de 2 níveis ou menu compacto sem clipping em `390px` (garantindo `MENU` e `AUDIO` 100% visíveis sem corte), e remover o excesso de pílulas `999px` nos `.hud-controls` em favor de índices técnicos flat estilo instrumento (`0px–2px` radius, hairlines `1px`) inspirados na contenção de Aristide.
2. **Coreografia unificada `out-expo` (`1600ms`) + morphing contínuo na cena WebGL:**
   - Em `app.js`, acoplar a saída do `#preloader` a uma timeline GSAP com `cubic-bezier(0.16, 1, 0.3, 1)` (`1.2s–1.6s`): reveal mascarado linha-a-linha em `.reveal-line` (stagger `~45ms`), entrada simultânea dos 4 cantos (`.top-bar`, `.hero-hud`, `.chapter-rail`) e push sutil de câmera (`z: 8.6 -> 7.2`).
   - Em `webgl-stage.js`, substituir a troca seca de `coreMesh.geometry` em `cycleMorph()` por transição física (escala + rotação amortecida + shader/fresnel customizado no lugar do `MeshStandardMaterial` plástico padrão) e tornar o `DEATH NOTE` distinto em iluminação/geometria, não só em cor CSS.
3. **Carregar tipografia intencional real e elevar o contraste editorial:**
   - Carregar explicitamente as fontes declaradas (ou uma display condensada/editorial de alto impacto + mono técnica via `@font-face` local) no `<head>` de `index.html`, eliminando o fallback de sistema e criando tensão real entre display hero e micro-metadados `10–12px` nos cantos.
