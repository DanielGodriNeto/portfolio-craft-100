# Juiz 05 — Tribunal de Design (`basement.studio` Benchmark)

- **Alvo avaliado:** `masterpiece/` (`qa/01-hero-dark.png`, `qa/09-terminal-footer.png`, `styles.css`, `index.html`, `app.js`, `webgl-stage.js`)
- **Referência:** `reverse-engineering/05-basement.md` (`https://basement.studio/`, `1440×900`)
- **Score:** **7.2 / 10.0**
- **Veredito:** **REPROVADO** *(limiar: APROVADO ≥ 9.0 · RESSALVAS 7.5–8.9 · REPROVADO < 7.5)*

---

## Diagnóstico Comparativo (Evidência Direta)

1. **1ª Dobra e Legibilidade (`01-hero-dark.png` vs `basement.studio`):**
   - `basement.studio` isola a cena WebGL em `100svh` limpo (`#000000`, navbar fixa de `36px`, pill único `HUMAN`/`MACHINE` em `[648,854]`) e inicia o `H1` editorial (`87/78px`, `ls -3.5`) apenas em `y = 916`.
   - `masterpiece` empilha `H1` (`clamp(44px, 6.8vw, 104px)`), `.hero-bio`, `hud-left`, 6 botões `.hud-controls`, `.glass-dock` e `.chapter-rail` simultaneamente sobre a cena 3D. Em `01-hero-dark.png`, o specular claro do `TorusKnotGeometry` (`#f0f1fa`) atravessa diretamente `"HONEST"` (`#ff4d00`) e o trecho `"measured with real benchmarks and"` em `.hero-bio` (`#9aa0b4`), quebrando o contraste, enquanto os octaedros laranja (`OctahedronGeometry`) parecem primitivos Three.js sem atmosfera ou pós-processamento.

2. **Sistema Tipográfico, Grid e Colisão de Layout (`styles.css` & `09-terminal-footer.png`):**
   - `basement.studio` carrega `Geist` + `Geist Mono` locais (`.woff2`), opera em `#000000` puro com bordas `1px #1a1a1a` / `#2e2e2e` e grid rígido de 12 colunas (`gap: 12px`, `padding: 16px`).
   - `masterpiece/index.html` declara `--font-sans: "Inter"...` e `--font-mono: "IBM Plex Mono"...` no CSS, mas **não importa nenhuma fonte** (nem `.woff2` local nem `<link>`), caindo para fontes de sistema (`Segoe UI` / `Consolas`) visíveis em `09-terminal-footer.png`. Além disso, em `09-terminal-footer.png`, a `.chapter-rail` (`position: fixed; right: 20px`) **sobrepõe e corta visualmente a borda direita** do card `GODRI-SH · INTERACTIVE`. Os cards arredondados (`border-radius: 20px`) sobre `#0b0c10`/`#13151c` diluem o peso brutalista do rodapé (`LET'S BUILD`).

3. **Coreografia de Motion (`app.js` & `webgl-stage.js`):**
   - O marquee em `app.js` usa um loop `mx -= 0.6; if (mx < -1200) mx = 0`, que dá **salto visível** quando o reset em `-1200px` não coincide com a largura real do `span` duplicado e ignora a velocidade de scroll.
   - `cycleMorph()` em `webgl-stage.js` troca `coreMesh.geometry = geometries[state.morphIdx]` em corte seco (`0ms`), sem transição de escala/shader/rotação.
   - Não há reveals tipográficos coordenados por scroll (`ScrollTrigger` anima apenas `#koiFrameWrap`), e o `DEV NOTE` marca novos itens como `STRUCK (40s)` instantaneamente sem executar a contagem regressiva de 40s.

---

## Top 3 Upgrades Concretos para Superar a `basement.studio`

1. **Desobstruir a 1ª Dobra e Elevar o Stage WebGL a Nível Studio (`index.html`, `styles.css`, `webgl-stage.js`):**
   - Mover `.hero-bio` e o `H1` para fora da zona central do `TorusKnot` (ou adotar `100svh` limpo com título compacto ancorado no canto inferior esquerdo + scrim radial escuro sob o texto, garantindo contraste WCAG AA mesmo durante a rotação 360°), substituir o `TorusKnot` genérico + octaedros soltos por material PBR escuro/fresnel com `Environment`/PMREM procedural + glow sutil no `#ff4d00`, e recolher os 6 botões de controle 3D em um único pill compacto no rodapé (inspirado no switcher `HUMAN/MACHINE` de `basement.studio`).

2. **Resolver Tipografia Real, Grid Estrutural e Colisão da Chapter Rail (`index.html`, `styles.css`):**
   - Embutir `Geist` e `Geist Mono` (`.woff2` em `vendor/fonts/` para funcionar 100% offline/local) com tracking negativo calibrado (`-0.04em` em display, `line-height: 0.92`), trocar a paleta cinza-azulada (`#0b0c10`/`#13151c`) e cards `20px` por preto absoluto `#000000` com divisores `1px solid #2e2e2e` nos módulos do Lab/Footer, e reservar `padding-right` (ou integrar a `.chapter-rail` à coluna externa acima de `1440px` / ocultá-la abaixo de `1480px`) para eliminar a sobreposição sobre `GODRI-SH · INTERACTIVE` vista em `09-terminal-footer.png`.

3. **Substituir Motion Linear/Corte Seco por Coreografia Contínua e Física (`app.js`, `webgl-stage.js`):**
   - Corrigir o marquee usando módulo pela largura medida real (`track.scrollWidth / 2`) acoplado ao delta de velocidade do Lenis (`lenis.velocity`) com `translate3d`; adicionar animação real ao `MORPH` (pulse de escala + spin acelerado com `ease-out` durante a troca de geometria em `webgl-stage.js`); implementar stagger de entrada nos `.reveal-line` do Hero pós-preloader (`y: 40px -> 0`, `cubic-bezier(0.16, 1, 0.3, 1)`) e countdown real de 40s no `DEV NOTE` antes de riscar a linha (`is-struck`).
