# Parecer — Juiz 01 (Tribunal de Design)

- **Alvo avaliado:** `C:\Users\Mancato\Documents\Github\portfolio-craft-100\masterpiece\` (`qa/01-hero-dark.png`, `qa/02-hero-light.png`, `qa/06-work-grid.png`, `styles.css`)
- **Benchmark:** `reverse-engineering/01-mthomaz.md` (`https://mthomaz.com/`)
- **Nota:** **6.2 / 10.0**
- **Veredito:** **REPROVADO** *(critério: `< 7.5`)*

---

## Diagnóstico Implacável (O que foi observado)

1. **Colisão severa de contraste e hierarquia na 1ª dobra (`01-hero-dark.png`, `02-hero-light.png`):**
   - No tema escuro, `HONEST` (`#ff4d00`) e `.hero-bio` (`#9aa0b4`) atravessam diretamente o brilho especular branco do torus knot cinza, comprometendo a leitura de `"measured with real benchmarks and"`.
   - No tema claro, o torus knot vira uma massa quase preta sólida e os octaedros vermelho-escuros colidem com `.hero-bio` (`#4b4f5c`) — parte da bio desaparece sobre o preto da malha.
   - Em `mthomaz.com`, a faixa superior (`y: 0–374px`) mantém ~86% de respiro aberto com gradientes ambientais sutis (`.ambient__b1`/`.b2`), bio centralizada sem obstrução e `mix-blend-mode: difference` onde há cruzamento com mídia.
   - A cena 3D atual usa visual genérico de torus knot especular + octaedros espalhados + partículas quadradas, competindo com a tipografia em vez de emoldurá-la.

2. **Imagem quebrada e colisão de UI na seção Work (`06-work-grid.png`):**
   - O Card 01 (**Godri Browser**) está com imagem quebrada (`alt="Godri Browser Rust dual-engine"` exposto sobre `--surface-2` vazio) — falha eliminatória em portfólio.
   - A `.chapter-rail` fixa à direita (`right: 20px`) invade a área da imagem do Card 02 (**PulseHook API**), colidindo com elementos internos do thumbnail.
   - Os cards usam `border-radius: 20px` padrão com screenshots de páginas colados (inclusive com textos redundantes dentro da imagem) e apenas `translateY(-4px)` + `scale(1.04)` no hover, sem a coreografia de `clip-path: inset(0 0 100% 0)` nem o bleed negativo com zoom (`scale(1.45 → 1.15)`) do `mthomaz.com`.

3. **Glassmorphism raso e transições sem coreografia em `styles.css`:**
   - `.glass-dock` aplica apenas `background: var(--glass-bg); border: 1px solid var(--border); backdrop-filter: blur(18px) saturate(1.4)`. Falta o sistema de Liquid Glass de `mthomaz.com`: sombra externa profunda (`0 12px 40px #00000047`), bordas duplas em gradiente (`135deg`) e realces `inset` de `0.5px` / `1px 3px`.
   - Na 1ª dobra, duas barras de pílulas competem na base (`.hud-controls` à direita + `.glass-dock` no centro).
   - `.menu-drawer[hidden]` e `.case-modal[hidden]` usam `display: none` sem transição de entrada/saída, e a tipografia cai para fonte de sistema (`Segoe UI`) em vez de fontes auto-hospedadas de alta precisão como `Geist` (`letter-spacing: -0.4px` / `-0.3px`).

---

## Top 3 Upgrades Concretos para Superar `mthomaz.com`

1. **Separar palco 3D e tipografia com zona segura real + direção de arte de material (Hero Dark & Light):**
   - Deslocar o centro focal do objeto WebGL para a metade direita (`x >= 52%` no desktop) com *bounding sphere* limitada e iluminação suave/fosca (ou fresnel controlado sem especular estourado), garantindo >= 40% de espaço negativo sob `.hero-top-copy` tanto no tema Dark quanto no Light.
   - Substituir os octaedros soltos e partículas pixeladas por gradientes ambientais lentos em CSS/shader (estilo `roam1` `31s` / `roam2` `41s` de `mthomaz.com`) e adicionar `mix-blend-mode: difference` ou scrim radial sutil caso o usuário orbite a câmera para trás do texto.
   - Fundir ou recolher `.hud-controls` (`EXPLODE`, `MORPH`, `WIREFRAME`, `+`, `-`, `RESET 360°`) dentro de um popover/sub-barra contextual para eliminar a competição visual com `.glass-dock`.

2. **Corrigir o asset quebrado e elevar os cards de Work ao nível editorial + Rail sem colisão:**
   - Corrigir imediatamente a imagem do Card 01 (**Godri Browser**) e substituir os screenshots literais de texto (`projects.png` / `proof.png`) por composições visuais limpas com `aspect-ratio` consistente, bleed interno negativo e zoom (`scale(1.22 → 1.04)`) disparado por `clip-path: inset(0 0 100% 0) → inset(0)` em stagger (`120/180/240/300ms`) + revelação tardia do título (`translateY(8px → 0)`).
   - Reservar margem direita ou recolher `.chapter-rail` em trilho compacto/alinhado fora da grade (`max-width: calc(100vw - 140px)` no `.section`) para impedir qualquer sobreposição sobre cards.

3. **Implementar Liquid Glass de rim duplo + coreografia completa de entrada e overlays em `styles.css`:**
   - Atualizar `.glass-dock` e `.status-pill` com camadas reais de profundidade: `box-shadow: inset 0 0 0 0.5px rgba(255,255,255,0.35), inset 0 1px 3px rgba(255,255,255,0.2), 0 12px 40px rgba(0,0,0,0.28)` e pseudo-elemento de rim diagonal (`linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)`), além de entrada com morphing de largura/altura e `filter: blur(8px → 0px)`.
   - Hospedar localmente `Geist` + `Newsreader` + `IBM Plex Mono` em `.woff2` para eliminar o fallback para `Segoe UI`, aplicar entrada pós-preloader em camadas (`hero-title` `translateY(-16px → 0)`, `hero-bio` `blur(9px → 0)` com `160ms` de delay) e animar `.menu-drawer` / `.case-modal` com `opacity` + `scale`/`clip-path` em vez de `display: none` seco.
