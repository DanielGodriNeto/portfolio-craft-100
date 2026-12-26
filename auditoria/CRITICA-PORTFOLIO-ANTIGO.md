# Crítica Implacável do Portfólio Antigo (`Resume-Portifolio-Vagas`)

> Comparação direta do portfólio antigo (`index.html` + `assets/css/style.css` + `assets/js/`) contra a **Baseline Quantitativa dos 100 Portfólios de Elite** (`MEGA-GUIA-PORTFOLIO-ELITE.md`).

---

## 1. Raio-X Quantitativo vs. Baseline dos 100

| Dimensão | Portfólio Antigo (`Resume-Portifolio-Vagas`) | Baseline dos 100 (Ponto Ideal Individual) | Diagnóstico |
| :--- | :--- | :--- | :--- |
| **Palavras na Home** | `2.016` (PT) / `1.852` (EN) / `4.714` total no DOM (3 idiomas) | `50–250` palavras (Ultra-Enxuto) / `250–850` (Editorial) | **8× a 10× acima do ideal** para recrutador. |
| **Tempo de Scan (500 wpm)** | `4,03 min` (PT) / `9,43 min` (DOM total) | `6s–30s` | Recrutador desiste antes da metade. |
| **Tempo de Leitura (200 wpm)** | `10,08 min` (PT) / `23,57 min` (DOM total) | `15s–75s` | Muro de texto incompatível com triagem rápida. |
| **`border-radius`** | `0px` em quase tudo (`3px` badge, `50%` play/mark) | Brutalista: `0–4px` / Design Eng: `4–12px` + `9999px` | Coerente no brutalismo, mas **zero tokenização** e sem concentricidade. |
| **Paleta & Acento** | `#000`, `#0b0b0b`, `#f2f2f2` + **0 cores de acento** | Dark profundo (`#050506`–`#141414`) + **1 acento cirúrgico** | Tudo tem o mesmo peso visual; CTAs não saltam aos olhos. |
| **Tipografia** | 3 fontes (`Big Shoulders` + `IBM Plex Sans` + `IBM Plex Mono`, 13 pesos) | 2–3 famílias com `font-display: swap` e fallback métrico | Carregamento bloqueante no `<head>` + micro-texto de `10px–11px`. |
| **Motion & Scroll** | `0` `@keyframes`, 7 `transition`s, canvas ASCII 15 FPS, sem `Lenis` | `GSAP`/`Lenis` ou física de mola GPU-only (`transform`/`opacity`) | Efeito ASCII custa CPU sem encantar; falta fluidez tátil. |
| **Showcases** | 1 screenshot (`gpu-terrain.jpg`), 2 ícones/capas, 1 terminal inline, resto texto/`<pre>` | Vídeos curtos em loop, demos vivas, imagens HD sem ruído | 8 projetos + 3 criações quase todos dependentes de texto. |

---

## 2. Crítica Implacável: O Que Fizemos de Ruim

### 2.1 Muro de Texto Trilíngue no Mesmo HTML (`71,6 KB`)
- **O erro:** Enfiar `167` blocos × `3` idiomas (`501` nós `[data-lang]`) dentro do mesmo `index.html`.
- **O estrago:** O DOM nasce inchado, exige gambiarras de visibilidade (`offsetParent`, `sr-only`, `lang` por elemento) e empurra o conteúdo para `2.016` palavras visíveis em PT (`4.714` no DOM). Recrutador passa 15–30 segundos na primeira dobra; ninguém lê 10 minutos de case + ledger + disclaimers.

### 2.2 Contradições de CSS e Variáveis Fantasmas
- **O erro:** O CSS carrega nomes de um tema blueprint azul que morreu (`--blue-900: #000`, `--blue-800: #000`, `--paper: #000`, `--edge-blue`, `.plate--blue`, `.plate--paper`), mas **todos apontam para `#000` puro**.
- **O estrago:** A alternância rítmica entre seções (papel vs. blueprint) desapareceu. O site virou um bloco contínuo de preto `#000` com caixas `#0b0b0b`, perdendo contraste estrutural e revelando código legado não limpo.

### 2.3 Zero Cor de Acento = Zero Hierarquia de Ação
- **O erro:** Tudo é `#000`, `#0b0b0b`, `#f2f2f2` e `#a8a8a8`.
- **O estrago:** Nos 100 portfólios de elite, até os sites monocromáticos usam a cor dos *projetos* como acento, ou escolhem 1 acento elétrico (`#ff4d00` na basement.studio, `#e6ff00` na Golden Wolf, `#476af7` no Filipe Deschamps) para guiar o olhar ao CTA. No portfólio antigo, o botão principal, o badge e a borda secundária brigam pela mesma atenção.

### 2.4 Onde Quebra a Ilusão de "Relógio Fino"
- **Micro-tipografia ilegível:** `.titleblock__stats span` em `10px`, `.plate__foot` e `p.ai-note` em `10.5px`, `.stamp-badge` em `11px`. Em telas HiDPI, isso parece ruído, não detalhe técnico.
- **Imagens sem `width`/`height`:** Todas as 4 `<img>` têm `loading="lazy"`, mas nenhuma declara `width`, `height` ou `decoding="async"`, abrindo porta para CLS.
- **Google Fonts bloqueante:** 13 variantes de fonte carregadas de forma síncrona no `<head>` sem fallback métrico.
- **Diretório `games/` fantasma:** Pasta vazia na raiz enquanto o único jogo real (`Jokenpô`) está inline no `index.html` e o `CS2` aponta para `tools/ml-sandbox/`.

### 2.5 Showcases Pobres e Custo de CPU Desnecessário
- **Showcases:** Dos 8 projetos e 3 criações, só 1 tem screenshot real (`gpu-terrain.jpg`). Os outros dependem de parágrafos densos ou blocos `<pre>` ASCII. Falta prova visual imediata (vídeo curto em loop ou demo interativa limpa).
- **Canvas ASCII (`ascii-bg.js`):** Rodar value noise em tela cheia a `15 FPS` no `scroll` + `mousemove` queima bateria em laptop para entregar um fundo cinza discreto que não impressiona visualmente.

---

## 3. Pontuação no Checklist de Elite

Avaliação direta contra os **19 itens** da Parte 3 do `MEGA-GUIA-PORTFOLIO-ELITE.md`:

| Dimensão | Passa | Falha | Notas Objetivas |
| :--- | :---: | :---: | :--- |
| **Narrativa & Ritmo** (3 itens) | 1 | 2 | **Passa:** tem números no `#proof`. **Falha:** 2.016 palavras (não se entende em <10s) e excesso de texto/disclaimers. |
| **Geometria & Raios** (2 itens) | 0 | 2 | **Falha:** sem tokens de `border-radius` e sem regra de concentricidade (`R_outer = R_inner + padding`). |
| **Cor & Luz** (3 itens) | 2 | 1 | **Passa:** base neutra e bordas `rgba`. **Falha:** zero cor de acento para CTAs/estados ativos. |
| **Tipografia** (3 itens) | 1 | 2 | **Passa:** 3 famílias coerentes. **Falha:** micro-texto (`10px–11px`) e Google Fonts bloqueante sem fallback métrico. |
| **Scroll & Motion** (3 itens) | 2 | 1 | **Passa:** respeita `prefers-reduced-motion` e não quebra ancoragem. **Falha:** `0` `@keyframes`, canvas 15 FPS pesado sem fluidez GPU-first. |
| **Showcases Interativos** (1 item) | 0 | 1 | **Falha:** apenas 1 screenshot real; sem vídeos em loop ou previews visuais consistentes. |
| **Performance & Acessibilidade** (2 itens) | 2 | 0 | **Passa:** HTML semântico presente e contraste WCAG AA (>8:1). |
| **Detalhes Invisíveis** (2 itens) | 1 | 1 | **Passa:** OG image e estrutura básica. **Falha:** CLS potencial nas `<img>` sem dimensões e pasta `games/` vazia. |
| **TOTAL** | **9 / 19 (47%)** | **10 / 19 (53%)** | **Reprovado para padrão Elite.** Tecnicamente funcional, mas visualmente datado e verborrágico. |

---

## 4. Plano de Ação Priorizado para o Novo Portfólio Flashy

### P0 — Bloqueadores de Impacto (Fazer Primeiro)
1. **Cortar o copy para `120–220` palavras na home:** Hero direto + prova numérica enxuta + 3–4 projetos principais com 1 frase de impacto cada.
2. **Separar idiomas por rota/JSON:** Eliminar a duplicação trilíngue do `index.html` (ex: `/pt`, `/en` ou carregamento dinâmico limpo).
3. **Definir Paleta + 1 Acento Cirúrgico:** Substituir `#000` plano + variáveis `--blue-*` mortas por dark profundo (`#09090b` / `#111113`) + 1 acento elétrico exclusivo para CTAs e estados ativos.
4. **Showcases Visuais Reais:** Trocar texto/`<pre>` por vídeos curtos em loop (MP4/WebM leve) ou capturas HD com `width`/`height` explícitos.

### P1 — Acabamento "Relógio Fino"
1. **Tokenizar `border-radius` com concentricidade:** 3 níveis (`--r-sm`, `--r-md`, `--r-lg`) + `9999px`, respeitando `R_outer = R_inner + padding`.
2. **Tipografia sem CLS e legível:** Piso mínimo de `12px` para metadados, `font-display: swap` + fallback métrico, e máximo 2–3 famílias.
3. **Motion GPU-first:** Substituir o canvas ASCII pesado por micro-interações táteis (`transform`/`opacity`), stagger curto de entrada e scroll suave (`Lenis` ou CSS nativo bem calibrado).

### P2 — Polimento & Higiene
1. **Limpar dívida técnica:** Remover pasta `games/` vazia e classes legadas (`.plate--blue`, `.plate--paper`).
2. **Micro-detalhes:** Estados `:focus-visible` estilizados com a cor de acento, favicon/OG atualizados e auditoria final de Lighthouse (Performance/CLS/A11y >= 95).
