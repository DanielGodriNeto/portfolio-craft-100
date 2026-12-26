# SABOR E EXTRA 110 — Manual dos 30 Portfólios Mais Flashy (#101–#130)

Consolidação quantitativa e técnica dos lotes `pesquisa/lote-11-flashy-30d.md` (#101–#115, premiados 2025–2026) e `pesquisa/lote-12-sabor-extra.md` (#116–#130, creative coding, WebGL, OS retrô e showcases jogáveis), medidos via `tools/measure_deep.py`.

---

## 1. Tabela Quantitativa Real dos 30 Mais Flashy (#101–#130)

| # | Nome | `load_ms` | `html_kb` / `css_kb` | `canvas` / `svg` / `video` | `craft_signals` (resumo) | `border_radius` principal | Paleta (top) |
|---|---|---:|---:|---|---|---|--|
| #101 | Carter Ogunsola | 346 | 148.7 / 79.5 | 5 / 130 / 0 | kf:14, vars:256, bf:1, mbm:8, cp:5 | `var(--r-sm)` (13) | `#000`, `#fdfcfb`, `#1e1e1e`, `#f7f7f7` |
| #102 | Léo Parpeix | 373 | 3.9 / 301.2 | 0 / 0 / 0 (SPA) | kf:2, vars:12 | `100%` (8) | `#022016`, `#f6e016`, `#eed6c8`, `#008841` |
| #103 | Cyd Stumpel | 153 | 778.4 / 186.6 | 4 / 43 / 0 | kf:35, vars:473, bf:2, mbm:12, cp:18 | `var(--radius-small)` (20) | `#f3f3f3`, `#111`, `#ba0075`, `#fc0`, `#47b5ff` |
| #104 | Guillaume Colombel | 479 | 40.8 / 22.9 | 1 / 4 / 0 | kf:15, vars:2, cp:8 | `50%` (1) | `#050404`, `#f4f2eeeb`, `#ffe8cd`, `#f0ebe2` |
| #105 | Yehor Herasymenko | 234 | 4.1 / 18.5 | 2 / 1 / 0 | vars:15, mbm:2, cp:3 | `calc(2 * var(--px))` (1) | `#0b0b0b`, `#cee49f` |
| #106 | Two26 Studio | 176 | 322.8 / 143.7 | 0 / 55 / 3 | kf:1, vars:31, mbm:8, cp:1, 3d:9 | `100px` (25) | `#fff`, `#000`, `#fafafa`, `#ff5400` |
| #107 | Jesper Landberg | 258 | 38.7 / 15.5 | 0 / 0 / 0 (SPA) | vars:125, mbm:1 | `2rem` (2) | `#fff`, `#000`, `#eee`, `#d9a441` |
| #108 | Pacôme Pertant | 1654 | 56.0 / 43.6 | 1 / 9 / 0 | kf:2, vars:53, bf:4 | `50%` (11) | `#0a0a0a`, `#fafafa`, `#171717`, `#21ffc0` |
| #109 | Code Resolution® | 1291 | 77.6 / 150.2 | 0 / 10 / 1 | kf:2, vars:74, bf:4, mbm:5, cp:3, 3d:5 | `30px` (8) | `#fff`, `#20241e`, `#d2fa64`, `#282d25` |
| #110 | Olha Lazarieva | 1004 | 2.1 / 111.8 | 0 / 0 / 0 (SPA) | vars:8, bf:2, mbm:3, cp:24 | `3rem` (2) | `#000`, `#101010`, `#c2cabb`, `#331b0f`, `#491d27` |
| #111 | Roman Jean-Elie | 575 | 53.0 / 50.9 | 1 / 0 / 0 | kf:2, vars:47, 3d:2 | nenhum (0) | `#fff`, `#000`, `#ff0`, `#00ad4a`, `#1f7bf3` |
| #112 | 197 Historias Ilustradas | 1363 | 1000.8 / 44.1 | 0 / 0 / 0 (SPA) | kf:2, vars:158, mbm:2, cp:4 | `0` (2) | `#fafafa`, `#000`, `#fff`, `#111`, `#737373` |
| #113 | NOTHIN' / Thomas Carré | 427 | 101.2 / 70.3 | 0 / 25 / 4 | kf:1, vars:10, mbm:5, cp:1 | `50%` (4) / `100px` (4) | `#fff`, `#000`, `#fafafa`, `#c8c8c8` |
| #114 | KOKI-KIKO | 493 | 10.0 / 50.5 | 0 / 0 / 0 | kf:1, vars:8, 3d:3 | `0` (6) | `#fff`, `#000`, `#fafafa`, `#3898ec` |
| #115 | Artiom Yakushev | 913 | 223.1 / 312.5 | 0 / 38 / 18 | kf:1, vars:1038, bf:24, mbm:94, 3d:6 | `50%` (4) | `#fff`, `#000`, `#fafafa`, `#c8c8c8` |
| #116 | Igloo Inc. | 129 | 1.4 / 0.0 | 0 / 0 / 0 (WebGL) | 0 | `[]` | `[]` (SPA WebGL/WebGPU) |
| #117 | Henry Heffernan | 238 | 3.3 / 5.1 | 0 / 0 / 2 | kf:3 | `[]` | `#fff`, `#000` |
| #118 | Ed Hinrichsen | 873 | 24.4 / 6.9 | 1 / 4 / 1 | vars:1 | `[]` | `#f6d4b1`, `#040d21`, `#faebd7`, `#525252` |
| #119 | Bryant Smith | 191 | 65.6 / 34.6 | 0 / 9 / 0 | vars:196 | `9999px` (1) | `#ffffff`, `#001aff`, `#bdffbd`, `#9ca3af` |
| #120 | Patrick Heng | 1169 | 3.3 / 8.7 | 0 / 0 / 0 (JS) | kf:2 | `50%` (1) | `#fff`, `#fcac14`, `#000`, `#ff4500` |
| #121 | David Li | 1307 | 6.0 / 1.3 | 0 / 0 / 0 | 0 | `[]` | `#555555`, `rgb(191,48,48)` |
| #122 | Mr.doob | 513 | 21.0 / 4.0 | 0 / 0 / 0 | 0 | `[]` | `#000000`, `#ffffff`, `#1d1d1d`, `#333333` |
| #123 | Airtight Interactive | 892 | 11.7 / 17.4 | 2 / 0 / 0 | kf:1 | `[]` | `#fafafa`, `#333`, `#171717`, `#f30` |
| #124 | Matt DesLauriers | 603 | 4.6 / 4.3 | 0 / 0 / 0 | vars:2 | `100%` (2) | `#333`, `#e9e3d5`, `#050`, `#730` |
| #125 | Soulwire / Justin Windle | 251 | 6.2 / 11.5 | 0 / 0 / 0 | kf:4, 3d:6 | `[]` | `#e2e6e8`, `#16191b`, `#fff`, `#262626` |
| #126 | Andreas Antonsson | 199 | 34.0 / 20.6 | 0 / 0 / 0 | vars:68, mbm:1, 3d:7 | `9999px` (1) / `2px` (1) | `#fff`, `#9ca3af`, `rgb(59 130 246 / 0.5)` |
| #127 | Robin Noguier | 356 | 144.5 / 8.4 | 0 / 3 / 0 | cp:3, 3d:4 | `4px` (2) / `31.5px 31.5px 31.5px 0` | `#acacac`, `#3d6681`, `#0d0d0d`, `#ffffff` |
| #128 | Niccolò Miranda | 1439 | 66.2 / 104.5 | 2 / 5 / 0 | kf:3, vars:7, mbm:2, 3d:43 | `50%` (5) / `2vw` (4) | `#1d1d1b`, `#cdc6be`, `#fff`, `#000` |
| #129 | Poolsuite | 333 | 5.0 / 139.5 | 0 / 0 / 0 | kf:7, vars:312 | `0` (22) / `4px` (17) | `#fff`, `#000`, `#111827` |
| #130 | PavelDoGreat (Fluid) | 269 | 6.6 / 4.0 | 1 / 0 / 0 | kf:1, mbm:1 | `15px` (1) | `#000`, `#8c8c8c`, `#a5f8d3`, `#023c40` |

> Legenda de `craft_signals`: `kf` = `@keyframes`, `vars` = CSS custom properties, `bf` = `backdrop-filter`, `mbm` = `mix-blend-mode`, `cp` = `clip-path`, `3d` = `transform_3d`.

---

## 2. Anatomia do "Sabor": Limpo & Correto vs. Flashy & Memorável

O que separa um portfólio "limpo e correto" (que passa em checklist de acessibilidade, mas não gera memória) de um site "flashy e memorável" sem virar bagunça:

1. **Regra do Protagonista Único (Orçamento de Efeito):**
   Sites memoráveis não usam todos os truques ao mesmo tempo. Eles escolhem **1 mecanismo dominante** e mantêm o resto silencioso:
   - *Ou* 100% WebGL procedural com HTML mínimo (`Igloo Inc.` 1.4 KB, `Yehor Herasymenko` 4.1 KB),
   - *Ou* coreografia CSS (`Olha Lazarieva` 24 `clip-path`, `Artiom Yakushev` 94 `mix-blend-mode`, `Niccolò Miranda` 43 `transform_3d`),
   - *Ou* tipografia monumental (`Guillaume Colombel` `34vw`, `Pacôme Pertant` `200rem`, `Roman Jean-Elie` `19vw`).
2. **Contenção Cromática com 1 Acento Cirúrgico:**
   Quase todos os 30 operam sobre base neutra rigorosa (`#000`/`#0a0a0a`/`#fafafa`/`#fff`) e injetam **1 cor de assinatura** de alto contraste: `#ff5400` (Two26), `#cee49f` (Yehor), `#21ffc0` (Pacôme), `#d2fa64` (Code Resolution), `#f30` (Airtight), `#a5f8d3` (PavelDoGreat). Quando há múltiplas cores (`Cyd Stumpel`, `Bryant Smith`), elas são controladas por variáveis CSS.
3. **Tipografia como Arquitetura, não só Texto:**
   O "sabor" vem do choque intencional entre famílias: display condensada/editorial (`Canopee`, `Dahlia`, `Apparel`, `ivypresto-headline`) ou pixel/técnica (`Geist Pixel`, `ocr-a-std`, `public-pixel`, `Argent Pixel`, `BerkleyMono`) contra uma sans/mono neutra.
4. **Performance como Pré-requisito do Espetáculo:**
   Os mais impactantes carregam rápido: `Igloo Inc.` (129 ms), `Cyd Stumpel` (153 ms), `Two26` (176 ms), `Bryant Smith` (191 ms), `Andreas Antonsson` (199 ms), `Yehor` (234 ms), `Henry Heffernan` (238 ms). Animação pesada com `load_ms` alto só se sustenta quando há narrativa editorial densa (`Niccolò Miranda`, `Artiom Yakushev`).
5. **Geometria Intencional (Zero Meia-Medida):**
   Ou o site assume **bordas retas/brutalistas** (`border-radius: 0` em `KOKI-KIKO`, `197 Historias`, `Roman Jean-Elie`, `Ed Hinrichsen`), ou assume **pílulas/círculos extremos** (`100px` em `Two26`, `50%`/`24rem` em `Pacôme`, `31.5px 31.5px 31.5px 0` assimétrico em `Robin Noguier`).

---

## 3. Os 5 Arquétipos de "Sabor" de Elite

Escolha a direção do novo portfólio a partir destes 5 arquétipos validados nos lotes #101–#130:

### Arquétipo 1 — Editorial Cinético & Brutalismo de Revista
- **Referências Reais:** `#128 Niccolò Miranda`, `#115 Artiom Yakushev`, `#110 Olha Lazarieva`, `#103 Cyd Stumpel`.
- **Sensação:** Uma publicação impressa de vanguarda que ganhou física de navegador — tipografia gigante, recortes agressivos e sobreposição de texto sobre mídia.
- **Receita Técnica:**
  - `GSAP` + `Lenis` (ou `Locomotive Scroll`) + View Transitions / `clip-path` (18–24x) + `mix-blend-mode` (12–94x) + `transform_3d`.
  - Tipografia display serifa/condensada (`Canopee`, `Apparel`, `Bueno`) + mono técnica.
  - Paleta papel/tinta (`#cdc6be` / `#1d1d1b`) ou monocromática com acentos vibrantes controlados.

### Arquétipo 2 — Dark Mode Cirúrgico + WebGL Silencioso
- **Referências Reais:** `#105 Yehor Herasymenko`, `#108 Pacôme Pertant`, `#104 Guillaume Colombel`, `#107 Jesper Landberg`, `#126 Andreas Antonsson`.
- **Sensação:** Precisão de engenharia e luxo minimalista. Pouquíssimo texto na entrada (17–161 palavras), escala fluida e 1 acento neon/quente cirúrgico.
- **Receita Técnica:**
  - HTML mínimo (4–40 KB) + CSS enxuto (15–43 KB) com unidade proporcional (`--px` ou `--rem` via viewport).
  - `Three.js` / `WebGL` + `GSAP` (zero `@keyframes` CSS no caso do Yehor) + `backdrop-filter` sutil.
  - Fundo `#050404`–`#0b0b0b` com 1 acento (`#cee49f`, `#21ffc0`, `#ffe8cd`, `#d9a441`).

### Arquétipo 3 — Mundo 3D / OS Retrô & Áudio Interativo
- **Referências Reais:** `#117 Henry Heffernan`, `#129 Poolsuite`, `#118 Ed Hinrichsen`, `#102 Léo Parpeix`.
- **Sensação:** O visitante não "lê" um site — ele entra em um ambiente (um quarto com monitor CRT, um desktop anos 90 com rádio, um ateliê 3D).
- **Receita Técnica:**
  - Boot sequence ou cena 3D em `Three.js` / `WebGL` com shaders CRT/curvatura, ou sistema de janelas arrastáveis com 300+ variáveis CSS (`Poolsuite`).
  - Áudio espacial/mecânico (cliques, ventoinha, rádio) como parte da navegação.
  - Tipografia pixel/terminal (`ocr-a-std`, `public-pixel`, `Argent Pixel`).

### Arquétipo 4 — Showcase Jogável & Laboratório de Shaders
- **Referências Reais:** `#116 Igloo Inc.`, `#130 PavelDoGreat`, `#122 Mr.doob`, `#123 Airtight Interactive`, `#125 Soulwire`.
- **Sensação:** Zero onboarding, zero texto. O cursor é o pincel, a física em 60fps é o portfólio.
- **Receita Técnica:**
  - Shell HTML mínimo (1.4–6.6 KB) entregando a viewport inteira para `Canvas` WebGL/WebGPU + GLSL customizado (fluidos Navier-Stokes, partículas, pós-processamento).
  - Carregamento ultrarrápido (129–269 ms) e UI minimalista/escala de cinza para não competir com o canvas.

### Arquétipo 5 — Estúdio Boutique de Alta Densidade & Micro-Craft
- **Referências Reais:** `#106 Two26 Studio`, `#109 Code Resolution®`, `#113 NOTHIN'`, `#101 Carter Ogunsola`, `#119 Bryant Smith`.
- **Sensação:** Portfólio comercial completo (cases, vídeos, copy) que ainda assim parece artesanal e premiado, sem sacrificar velocidade.
- **Receita Técnica:**
  - `Next.js` / `Astro` + `GSAP` + `Rive`/`Lottie` + vídeos inline em pílulas (`100px`) ou grid assimétrico.
  - Contraste entre serifa editorial (`ivypresto-headline`) ou fonte autoral (`Bryant`, `Geist Pixel`) e 1 acento elétrico (`#ff5400`, `#d2fa64`, `#001aff`).
