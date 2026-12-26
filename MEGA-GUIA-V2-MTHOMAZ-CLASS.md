# MEGA-GUIA v2 — Classe `mthomaz.com` (100 Portfólios de Direção de Arte & Creative Dev)

Consolidação quantitativa e arquitetural dos 100 portfólios dissecados em `pesquisa-v2/lote-v2-01.md` até `lote-v2-10.md` (#001 a #100), estabelecendo a nova barra mínima para o `mockup-v2` (Neo-Koi / Japão / Matrix).

---

## Parte 1: Baseline Quantitativa v2 (100 Portfólios Classe `mthomaz.com`)

Dados extraídos diretamente dos 100 registros (#001–#100) coletados via `measure_deep.py`. Como parte dos sites usa WebGL/GSAP puro (zero keyframes CSS) e outros usam CSS/Framer intensivo, a tabela apresenta **mediana global**, **mediana entre os que adotam (>0)**, **P75/P90** e **faixa real (min–max)**.

| Sinal / Métrica | Adoção (>0) | Mediana Global | Mediana (entre >0) | P75 | P90 | Média | Máximo Real |
|---|---:|---:|---:|---:|---:|---:|---:|
| `@keyframes` | 52 / 100 | 1.0 | **6.0** | 6 | 14 | 5.7 | **78** (`mthomaz.com`) |
| `css_vars` | 36 / 100 | 0.0 | **151.5** | 53 | 292 | 95.2 | **2085** |
| `<canvas>` (WebGL/2D) | 34 / 100 | 0.0 | **1.0** | 1 | 3 | 0.7 | **8** (`mthomaz.com`) |
| `<svg>` | 44 / 100 | 0.0 | **11.0** | 9 | 39 | 9.1 | **131** |
| `<video>` (inline/loop) | 12 / 100 | 0.0 | **11.0** | 0 | 2 | 1.3 | **37** |
| `backdrop-filter` | 21 / 100 | 0.0 | **4.0** | 0 | 4 | 1.2 | **29** |
| `mix-blend-mode` | 26 / 100 | 0.0 | **2.0** | 1 | 3 | 1.2 | **22** |
| `clip-path` | 21 / 100 | 0.0 | **8.0** | 0 | 9 | 2.5 | **55** |
| `transform_3d` | 35 / 100 | 0.0 | **10.0** | 2 | 42 | 10.3 | **162** |

### Escala Tipográfica (`vw`) & `border-radius`
- **Tipografia Monumental (`vw`)**: presente explicitamente em 36/100 registros, com **mediana de `14.2vw`**, **P75 de `20.0vw`** e faixa de `2.7vw` até `100.0vw` (concentração de elite entre `10vw` e `25vw`, ex.: Roman Jean-Elie `19vw`, Niccolò Miranda `20vw`, Zajno `16.1vw`, Guillaume Colombel `34vw`).
- **`border-radius`**: divisão clara entre **Brutalismo Editorial Reto (`0px` / sem radius)** em diretores de arte e estúdios de luxo, e **Sistema Modular (`8px`–`40px` + pílulas `999px`/`9999px` e círculos `50%`/`100%`)** em portfólios com cards/showcases táteis.

---

## Parte 2: Por que o Mockup v1 Ficou Básico

Comparação direta entre o `mockup-v1`, a referência `mthomaz.com` e a **Baseline v2 (P75–P90 / Mediana >0)**:

| Dimensão | `mockup-v1` | Baseline v2 (Elite >0 / P90) | `mthomaz.com` (Referência) | Diagnóstico Brutal |
|---|---:|---:|---:|---|
| `@keyframes` | **0** | 6.0 (P90: 14) | **78** | Sem vida autônoma; nada respira, pulsa ou entra com coreografia. |
| `css_vars` | Básico | 151.5 (P90: 292) | **739** | Falta sistema de tokens de escala, ritmo, cor e motion. |
| `<video>` | **0** | 11.0 (P90: 2) | **15** | Zero prova visual em movimento; cards estáticos parecem template. |
| `<canvas>` | **0** | 1.0 (P90: 3) | **8** | Sem camada atmosférica/shader/partículas reativas ao ponteiro. |
| `mix-blend-mode` | **0** | 2.0 (P90: 3) | **16** | Cursor e overlays não interagem cromaticamente com o fundo. |
| `clip-path` | **0** | 8.0 (P90: 9) | **10** | Entradas retangulares genéricas; zero reveals editoriais cortados. |
| `transform_3d` | **0** | 10.0 (P90: 42) | **42** | Plano 2D chapado; sem profundidade, perspectiva ou tilt tátil. |

**Resumo do diagnóstico:** O `mockup-v1` falhou porque entregou **estrutura limpa sem direção de arte cinética**. Faltaram atmosfera (canvas/shaders), prova viva (vídeo/animação em loop), tensão tipográfica monumental (`12vw–20vw`), recortes `clip-path`, fusão `mix-blend-mode` e profundidade `transform_3d`.

---

## Parte 3: Checklist de Elite v2 (Classe Creative Director)

Padrão obrigatório para aprovação do `mockup-v2`:

- [ ] **Preloader / Entrada Coreografada**: tela de entrada com contador/assinatura e reveal por `clip-path` (nunca fade-in genérico).
- [ ] **Tipografia Monumental (`vw` / `clamp`)**: display principal entre `12vw` e `20vw`, com contraste entre display/serifa editorial e monospace técnico para metadados.
- [ ] **Scroll Cinematográfico**: Lenis (smooth scroll) + GSAP `ScrollTrigger` (ou CSS scroll-driven) dirigindo escala, parallax e progresso.
- [ ] **Camada Atmosférica `<canvas>`**: pelo menos 1–2 canvases dedicados (campo Matrix/chuva de kanjis sutil, partículas Neo-Koi ou shader de distorção reativo ao mouse).
- [ ] **`clip-path` Reveals**: mínimo `8–10` aplicações reais em imagens, títulos e seções (`inset()`, `polygon()`).
- [ ] **`mix-blend-mode` + Cursor Magnético**: cursor customizado com `mix-blend-mode: difference` e magnetismo em links/CTAs (mínimo `4–8` usos de blend no layout).
- [ ] **Profundidade `transform_3d`**: mínimo `10+` elementos com `perspective`, `rotateX/Y` ou parallax Z em hover/scroll.
- [ ] **Showcases Visuais Ricos**: projetos com preview vivo (vídeo/canvas/SVG animado em loop, nunca thumbnail morta).
- [ ] **Design System em CSS Vars**: mínimo `80–150+` variáveis cobrindo paleta, tipografia fluida, espaçamento, curvas de easing e z-index.
- [ ] **Zero Clichês SaaS**: sem hero centralizado + 3 cards iguais, sem gradientes roxo-azul genéricos, sem métricas inventadas.

---

## Parte 4: Receita Arquitetural para o `mockup-v2` (Neo-Koi / Japão / Matrix no nível `mthomaz.com`)

### 1. Identidade & Paleta
- **Base**: Preto absoluto / Sumi-e (`#050507`, `#0b0c10`) com superfícies de papel escuro (`#121318`).
- **Acentos**: Vermelho Carpa / Torii (`#ff2a2a` / `#e00808`) + Verde Matrix fosforescente cirúrgico (`#00ff88` em micro-metadados e estados ativos) + Off-white editorial (`#f2efe9`).

### 2. Preloader & Entrada
- Contador numérico monospace (`000 → 100`) + selo Hanko/kanji.
- Ao concluir, `clip-path: inset(0 0 100% 0)` abre a cortina revelando o Hero com stagger tipográfico.

### 3. Hero Monumental (`14vw–18vw`)
- Título em `clamp(4rem, 15vw, 18rem)` com `line-height: 0.88` e tracking negativo (`-0.04em`).
- Fundo com `<canvas>` rodando **chuva de código Matrix/kanji em baixa opacidade** + **cardume/ondulação Neo-Koi** reativa ao ponteiro.

### 4. Scroll & Coreografia (Lenis + GSAP ScrollTrigger)
- `Lenis` para inércia suave global.
- Seções conectadas por `ScrollTrigger` com scrub:
  - **Manifesto**: texto grande com reveal palavra-a-palavra e `mix-blend-mode: difference`.
  - **Showcases (Selected Works)**: lista editorial assimétrica com hover que revela preview em vídeo/canvas dentro de máscara `clip-path` + `transform_3d` tilt.
  - **Craft / Stack**: grid técnico monospace com micro-animações SVG e `@keyframes` contínuos.

### 5. Cursor Magnético & Transições
- Cursor dual (ponto central + anel com lag) usando `mix-blend-mode: difference`, expandindo e exibindo label (`VIEW`, `PLAY`) sobre showcases.
- Transições entre seções com cortinas `clip-path` e variação de temperatura cromática sem quebrar o fluxo contínuo.
