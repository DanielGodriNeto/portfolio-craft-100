# Auditoria Técnica e Estética — Portfólio Antigo (`Resume-Portifolio-Vagas`)

**Data:** 2026-12-26  
**Escopo inspecionado:** `index.html` (71.662 bytes), `README.md` (4.773 bytes), `assets/css/style.css` (25.652 bytes), `assets/js/` (`app.js`, `ascii-bg.js`, `decode.js`, `jokenpo-rules.js`, `jokenpo.js`), `assets/img/`, `games/` (vazio), `tools/ml-sandbox/index.html`.

---

## 1. Valores de `border-radius`

O design adota estética **brutalista/industrial de prancheta técnica** (cantos vivos `0px` em quase tudo):

- **CSS (`assets/css/style.css`):**
  - `.nav__brand .mark`: `50%` (círculo indicador na marca).
  - `.stamp-badge`: `3px` (selo de status/prêmio).
  - `.play-frame__icon`: `50%` (botão circular de play do embed).
- **HTML inline:** nenhum (`0` ocorrências).
- **Todo o restante** (`.btn`, `.plate`, `.spec-card`, `.titleblock`, `.jkp-term`, `.ledger`, inputs): `0` (cantos retos).

---

## 2. Paleta Exata, Variáveis CSS, Contraste e Tema

Tema único **dark-mode monocromático** (sem light mode, sem toggle de tema), com nomenclatura legada de um tema blueprint azul (`--blue-900`, `--paper`) sobrescrita para preto/branco:

| Variável CSS | Valor | Uso / Observação |
|---|---|---|
| `--blue-900` | `#000` | Fundo principal (nome legado, valor preto puro) |
| `--blue-800` | `#000` | Fundo secundário (nome legado, valor preto puro) |
| `--paper` | `#000` | Fundo de seções `.plate--paper` (preto puro, sem contraste com `--blue-900`) |
| `--paper-raised` | `#0b0b0b` | Superfície elevada de cards/plates |
| `--paper-line` | `rgba(255, 255, 255, 0.16)` | Bordas sutis (`--edge: 1px solid var(--paper-line)`) |
| `--line` | `#f2f2f2` | Linhas/bordas de destaque |
| `--line-dim` | `rgba(255, 255, 255, 0.18)` | Bordas secundárias (`--edge-blue: 1px solid var(--line-dim)`) |
| `--ink` | `#f2f2f2` | Texto principal (~18.8:1 sobre `#000` e ~17.7:1 sobre `#0b0b0b`) |
| `--ink-soft` | `rgba(255, 255, 255, 0.72)` | Texto secundário (~11.5:1 sobre `#000`) |
| `--stamp` | `#ffffff` | Destaque / hover sólido |
| `--stamp-dark` | `#d9d9d9` | Destaque secundário |
| `--graphite` | `#a8a8a8` | Texto terciário / notas (~8.6:1 sobre `#000`) |

**Nota sobre o canvas ASCII (`ascii-bg.js`):**
- `MAX_GREY = 0x3a` (teto ambiente) e `LIGHT_GREY = 0x86` (teto sob a lanterna do cursor), sobre `#000`, mantendo contraste de texto > 4.5:1.

---

## 3. Fontes e Hierarquia Tipográfica

Carregadas via Google Fonts (`<link>` bloqueante no `<head>`):
- `--font-display`: `'Big Shoulders', sans-serif` (weights 500, 600, 700, 800, 900)
- `--font-body`: `'IBM Plex Sans', sans-serif` (weights 400, 500, 600, 700)
- `--font-mono`: `'IBM Plex Mono', monospace` (weights 400, 500, 600, 700)

**Hierarquia de tamanhos (`font-size`):**
- `body`: `16px`
- `.hero h1`: `clamp(48px, 8vw, 108px)`
- `.section-head h2`: `clamp(32px, 4.4vw, 52px)`
- `footer h2`: `clamp(30px, 5vw, 56px)`
- `.proof__num`: `clamp(48px, 5.4vw, 72px)` (`small`: `0.4em`)
- `.titleblock__stats b`: `30px`
- `.plate h3`: `26px`
- `.mod-icons__x`: `24px`
- `.play-frame__trigger` / `.play-frame__icon`: `20px`
- `.hero p.lead`: `18px`
- `.section-head p`: `17px`
- `.log-item h4`: `17px`
- `.about__inner p`: `16.5px`
- `.nav__toggle`: `16px`
- `.plate p`, `.spec-card h4`, `.proof__label`: `15px`
- `.log-item p`: `14.5px`
- `.nav__brand`, `footer .contact-line`, `.plate__why`, `.ledger__row`: `14px`
- `.spec-card p`: `13.5px`
- `.btn`, `.jkp-term`, `.jkp-input`, `.video-frame p.msg`, `.skip-link`, `.proof__limit`: `13px`
- `.titleblock__log li`, `.plate__note`: `12.5px`
- `.label`, `.nav__links a`, `.lang-toggle button`, `.dim span`, `.plate__media pre`, `.plate__actions .btn`, `.log-item .when`, `.ledger summary`, `.ledger__row b`, `.proof__limit b`, `.plate__why b`: `12px`
- `.play-frame__scrim span`, `.jkp-hint`: `11.5px`
- `.stamp-badge`, `.titleblock__head`: `11px`
- `.plate__foot`, `p.ai-note`: `10.5px`
- `.titleblock__stats span`: `10px`

---

## 4. Contagem Real de Palavras (`index.html`)

- **Total de texto visível no DOM (todos os 3 idiomas juntos):** `4.714` palavras
  - **Tempo estimado de leitura (200 wpm):** `23,57 min`
  - **Tempo estimado de varredura (500 wpm):** `9,43 min`
- **Por idioma (`[data-lang]` — 167 elementos por idioma):**
  - `pt`: `2.016` palavras → leitura `10,08 min` | varredura `4,03 min`
  - `en`: `1.852` palavras → leitura `9,26 min` | varredura `3,70 min`
  - `jp`: `637` palavras/tokens (japonês sem espaços subestima contagem por `\b\w+\b`)

---

## 5. Animações, Transições, Scroll e Interatividade

- **CSS:** `0` `@keyframes`, `0` `animation`, `7` declarações `transition` curtas (`140ms–160ms ease` e `550ms ease` no `.reveal`).
- **JS (`ascii-bg.js`):**
  - Canvas `fixed` em background com value noise (3 octaves), ramp alfanumérico (`A-Za-z0-9`), atlas pré-renderizado, lanterna no cursor, `15 FPS`, pausa em aba oculta e fallback estático para `prefers-reduced-motion`.
  - Scroll parallax sutil (`scrollY * 0.0009`).
- **JS (`decode.js`):**
  - Efeito one-shot de "decode" (900 ms) na linha `.outline` do `h1` do idioma ativo, com `sr-only` para acessibilidade.
  - Count-up (900 ms, cubic ease-out) nos números `.proof .count` via `IntersectionObserver` (`threshold: 0.6`).
- **JS (`app.js`):**
  - Toggle trilíngue (`PT` / `EN` / `JP`) com detecção automática de `navigator.language`, persistência em `localStorage` e `aria-pressed`.
  - Menu mobile (`.nav__toggle`).
  - Scroll-reveal (`.reveal` -> `.is-visible`) via `IntersectionObserver` (`threshold: 0.12`).
  - Lazy-load de embeds (`[data-lazy-game]`) com scrim de captura de foco/scroll (`mouseleave` / `Esc` devolve o scroll).
- **JS (`jokenpo.js` + `jokenpo-rules.js`):**
  - Terminal interativo de Jokenpô (5 modos) embutido diretamente na página.

---

## 6. Estrutura de Seções, Showcases e Projetos Embutidos

1. **`<nav class="nav">`**: Marca, links de navegação, toggle `PT/EN/JP`, botão mobile.
2. **`<header id="top" class="hero plate--blue">`**: H1 gigante + lead + CTA + `titleblock` com stats e log.
3. **`<section id="proof" class="proof">`**: Faixa de métricas com limites explícitos (4 números principais).
4. **`<section id="about" class="plate--paper">`**: Apresentação ("Quem constrói isso aqui") + cards de especificação.
5. **`<section id="projects" class="plate--paper">`**: 8 projetos principais:
   - PulseHook API
   - Minecraft Diamond Agent
   - Overreact
   - Local AI Agent
   - CS2 Trade-Up & Anomaly Scanner *(com `[data-lazy-game]` apontando para `tools/ml-sandbox/index.html`)*
   - GPU Terrain *(com `assets/img/gpu-terrain.jpg`)*
   - Pipeline de Geração de Leads
   - Jokenpô *(terminal interativo embutido `.jkp-term`)*
6. **`<section id="creations" class="plate--blue">`**: 3 criações:
   - Batalha Naval 2
   - Create: Godri *(ícones `create-godri-icon.png` + `create-mod-icon.webp`)*
   - Ecos da Vanguarda *(capa `ecos-da-vanguarda-cover.png`)*
7. **`<footer id="contact" class="plate--blue">`**: CTA de contato + links + nota de uso de IA.

**Assets existentes:**
- `assets/img/`: `create-godri-icon.png` (921 B), `create-mod-icon.webp` (17,3 KB), `ecos-da-vanguarda-cover.png` (151,8 KB), `gpu-terrain.jpg` (117,9 KB), `og.png` (102,3 KB).
- `games/`: **vazio** (nenhum arquivo).
- `tools/ml-sandbox/index.html` (23,2 KB): demo in-page de gradient boosting.

---

## 7. Lista Implacável de Problemas ("Onde quebra a ilusão de relógio fino")

1. **Inchaço absurdo de copy para recrutador:** `~2.016` palavras só em PT (`~10 min` de leitura, `~4 min` de varredura). Recrutador gasta 15–30 segundos na primeira passada; 8 projetos + 3 criações + ledger + disclaimers tornam a página um muro de texto.
2. **Duplicação trilíngue bruta no HTML (`71,6 KB`):** Todos os 3 idiomas (`167` nós × 3 = `501` blocos) vivem no mesmo `index.html`, inflando o DOM, complicando manutenção e exigindo gambiarras (`offsetParent`, `sr-only`, `lang` por elemento).
3. **Nomenclatura e CSS legados / contraditórios:** Variáveis `--blue-900`, `--blue-800`, `--paper` e classes `.plate--blue` / `.plate--paper` todas apontam para `#000`, eliminando a alternância visual entre seções que o código originalmente previa.
4. **Imagens sem `width` e `height` explícitos:** Todas as 4 `<img>` têm `loading="lazy"`, mas nenhuma declara `width`/`height` (nem `decoding="async"`), abrindo margem para CLS (Cumulative Layout Shift).
5. **Google Fonts bloqueante no `<head>`:** 3 famílias (`Big Shoulders`, `IBM Plex Sans`, `IBM Plex Mono`) com múltiplos pesos (13 variantes no total) carregadas de forma síncrona antes da primeira pintura.
6. **Diretório `games/` vazio:** Existe na raiz do projeto sem nenhum conteúdo, enquanto o único jogo real (`Jokenpô`) está inline no `index.html` e o `CS2` aponta para `tools/ml-sandbox/`.
7. **Micro-tipografia abaixo do limite confortável:** `.titleblock__stats span` em `10px`, `.plate__foot` e `p.ai-note` em `10.5px`, `.stamp-badge` em `11px` — difíceis de ler em telas de alta densidade sem zoom.
8. **Zero hierarquia de cor/acento:** Tudo é `#000`, `#0b0b0b` e `#f2f2f2`. Sem uma cor de acento cirúrgica, CTAs primários, links, status e tags competem pelo mesmo peso visual.
9. **Canvas ASCII contínuo em `15 FPS`:** Mesmo com atlas, desenhar grid inteiro de caracteres em tela cheia no `scroll` + `mousemove` consome CPU/bateria desnecessariamente em laptops sem entregar valor proporcional ao custo.
10. **Falta de acabamento visual nos showcases:** Apenas 1 projeto tem screenshot real (`gpu-terrain.jpg`) e 2 têm ícones/capas; os demais dependem de texto denso ou `<pre>` ASCII, sem previews visuais consistentes.
