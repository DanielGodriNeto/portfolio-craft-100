# Lote 08 — Minimalismo de Luxo, Brutalismo & Monocromático (#071 a #080)

> Inspecionados em 2026-12-26 via `inspect_site.py` (status 200 em todas as 10 URLs).

---

### #071 — Keita Yamada (https://p5aholic.me)

- **Arquétipo / Estilo:** Minimalismo de Luxo / Monocromático Japonês (bordas retas, `border-radius: []`).
- **Hero & Primeira Impressão:** "Designer and Developer in Japan". Tela limpa, quase arquitetônica, com fundo monocromático de alto contraste e movimento sutil em WebGL/Three.js.
- **Estrutura & Navegação:** Página única ou fluxo enxuto com 578 palavras (`read_time_sec`: 173s, `scan_time_sec`: 69s). Foco total em ritmo visual e espaçamento.
- **Copy & Tom:** Ultra-conciso, direto e contido. Deixa o trabalho e a tipografia falarem.
- **Tipografia & Paleta:** `Neue Montreal` e `Neue Montreal Mono` (com fallback `Hiragino Sans`, `Meiryo`). Paleta estritamente acromática: `#fff`, `hsl(0, 0%, 95%)`, `hsl(0, 0%, 90%)`, `hsl(0, 0%, 10%)`, `hsl(0, 0%, 5%)`.
- **Stack & Performance / Sinais Técnicos:** `gsap`, `three`, `webgl`, `canvas`.
- **O que roubar / O que evitar:** Roubar o rigor geométrico (zero `border-radius`) e a dupla `Neue Montreal` + versão `Mono`. Evitar depender de WebGL pesado se o objetivo for carregamento instantâneo em conexões lentas.

---

### #072 — Studio Freight (https://studiofreight.com)

- **Arquétipo / Estilo:** Brutalismo Editorial / Estúdio Digital.
- **Hero & Primeira Impressão:** Manifesto curto ("Studio Freight delivers brands, digital experiences, campaigns, and special projects...") com apenas 21 palavras na home (`read_time_sec`: 6s, `scan_time_sec`: 3s). Impacto imediato por escala tipográfica e mídia em vídeo/3D.
- **Estrutura & Navegação:** Ultra-enxuta, guiada por scroll suave (`lenis`) e transições de cena.
- **Copy & Tom:** Institucional direto, confiante, sem floreios.
- **Tipografia & Paleta:** `jjannon-regular` (serifada editorial) combinada com `publico-text-mono-roman` e `publico-text-mono-semibold`. Paleta: `#fefdfc`, `#dadada`, `#1a1a1a`, `#000` e variações de transparência em preto. `border-radius` apenas `50%` (elementos circulares pontuais).
- **Stack & Performance / Sinais Técnicos:** `next`, `lenis`, `three`, `svg`, `video`.
- **O que roubar / O que evitar:** Roubar o contraste entre serifa clássica (`jjannon`) e monoespaçada técnica (`publico-text-mono`). Evitar copiar a densidade de texto de 21 palavras em portfólio individual (funciona para estúdio conhecido, mas reduz contexto para recrutadores).

---

### #073 — Carl Barenbrug (https://carlbarenbrug.com)

- **Arquétipo / Estilo:** Minimalismo de Luxo / Curadoria de Produto (Minimalissimo / 099).
- **Hero & Primeira Impressão:** "A product designer and creative director at Minimalissimo and 099". Estética de galeria digital, limpa e precisa.
- **Estrutura & Navegação:** 760 palavras (`read_time_sec`: 228s, `scan_time_sec`: 91s). Organização modular com foco em direção criativa e produtos.
- **Copy & Tom:** Calmo, curatorial, focado em design de produto e direção de arte.
- **Tipografia & Paleta:** `Inter`, `Geist` (mono/UI) e `Ndot` (display dot-matrix). Paleta predominantemente monocromática (`hsl(0,0%,100%)`, `hsl(0,0%,94%)`, `hsl(0,0%,15%)`, `hsl(0,0%,5%)`, `#e4e4e7`, `#484851`) com acentos cirúrgicos em vermelho (`hsl(0, 100%, 50%)`) e amarelo (`hsl(53, 96%, 64%)`). `border-radius`: `0`, `3px`, `0.25rem`, `9999px`.
- **Stack & Performance / Sinais Técnicos:** `next`, `svg`, `video`.
- **O que roubar / O que evitar:** Roubar o uso de uma fonte display distinta (`Ndot`) em detalhes pontuais sobre base neutra (`Inter`/`Geist`). Evitar excesso de acentos de cor se a proposta for monocromático puro.

---

### #074 — Tobias Ahlin (https://tobiasahlin.com)

- **Arquétipo / Estilo:** Minimalismo Funcional / Designer-Engenheiro.
- **Hero & Primeira Impressão:** "SpinKit, Moving Letters, projects, and more." Direto ao ponto, vitrine de experimentos e projetos open-source.
- **Estrutura & Navegação:** 488 palavras (`read_time_sec`: 146s, `scan_time_sec`: 59s). Grade limpa separando experimentos interativos, artigos e projetos.
- **Copy & Tom:** Didático, prático, orientado a ferramentas e código.
- **Tipografia & Paleta:** `Inter` / `Source Sans Pro` para UI e `Baskerville` (serif) para contraste editorial. Paleta base `#fff`, `#f4f4f6`, `#eee`, `#333`, `#000` com acentos em `#d01040` (carmim) e `#099` (teal). `border-radius` variando de `0` a `9px` e `50%`.
- **Stack & Performance / Sinais Técnicos:** `canvas`, `svg` (sem frameworks pesados aparentes na home).
- **O que roubar / O que evitar:** Roubar a leveza técnica (HTML/CSS limpo + `canvas`/`svg` pontuais) e a combinação `Inter` + `Baskerville`. Evitar misturar muitos raios de borda diferentes (`2px`, `3px`, `4px`, `5px`, `7px`, `9px`).

---

### #075 — Frank Chimero (https://frankchimero.com)

- **Arquétipo / Estilo:** Minimalismo Editorial / Ensaio & Design.
- **Hero & Primeira Impressão:** Site pessoal de designer e escritor, com foco em leitura confortável e personalidade tipográfica.
- **Estrutura & Navegação:** 525 palavras (`read_time_sec`: 158s, `scan_time_sec`: 63s). Fluxo editorial com blocos de texto e mídia bem delimitados (`border-radius: 8px`).
- **Copy & Tom:** Reflexivo, autoral, humano.
- **Tipografia & Paleta:** Trio tipográfico de alto calibre: `Signifier`, `Martina Plantijn` e `CourierPrimeSans`. Paleta que combina base neutra (`#fff`, `#000`, `#ededed`) com tons pastéis/saturados pontuais (`#ebefe2`, `#ffda8f`, `#a8d8fa`, `#ff99bb`, `#beff00`, `#32bf53`, `#c3adf5`, `#49252d`).
- **Stack & Performance / Sinais Técnicos:** `framer`, `svg`, `video`.
- **O que roubar / O que evitar:** Roubar a hierarquia tipográfica editorial (`Signifier` + `Martina Plantijn`). Evitar paleta com muitos tons pastéis simultâneos se o objetivo for sobriedade monocromática.

---

### #076 — Craig Mod (https://craigmod.com)

- **Arquétipo / Estilo:** Minimalismo Literário / Fotografia & Livros.
- **Hero & Primeira Impressão:** "Craig Mod — Writer + Photographer". Foco em caminhadas pelo Japão, livros, fotografia e ensaios longos.
- **Estrutura & Navegação:** 791 palavras (`read_time_sec`: 237s, `scan_time_sec`: 95s). Estrutura de arquivo vivo, newsletters e projetos editoriais.
- **Copy & Tom:** Narrativo, íntimo, detalhista.
- **Tipografia & Paleta:** `ff-meta-web-pro`, `Hiragino Kaku Gothic Pro` (suporte japonês) e `Menlo`/`Courier` mono. Paleta clara e legível (`#fff`, `#efefef`, `#ddd`, `#666`, `#555`, `#333`, `#000`) com acento de link clássico `#3a7ac7` e estados suaves (`#c8e6c8`, `#fef0f0`).
- **Stack & Performance / Sinais Técnicos:** `next`, `three`, `svg`, `video`.
- **O que roubar / O que evitar:** Roubar a clareza de arquivo editorial e o suporte tipográfico multilíngue bem resolvido. Evitar a quantidade de variações de `border-radius` (`1.5px` a `10px`).

---

### #077 — Robin Rendle (https://robinrendle.com)

- **Arquétipo / Estilo:** Brutalismo Tipográfico / Blog-Portfólio.
- **Hero & Primeira Impressão:** "Designer, writer, developer." Home densa em conteúdo (3.829 palavras, `read_time_sec`: 1149s, `scan_time_sec`: 459s), priorizando escrita, fotos e notas técnicas.
- **Estrutura & Navegação:** Feed contínuo de ensaios e fotografias, com forte presença de blocos de código e notas.
- **Copy & Tom:** Opinativo, técnico, direto.
- **Tipografia & Paleta:** `MD UI` e `Fira Code` / `Fira Mono` para código. Paleta escura/cinza-azulada em HSL (`hsl(224, 13%, 17%)`, `hsl(220, 13%, 26%)`, `hsl(220, 13%, 28%)`, `hsl(220, 10%, 40%)`) com acentos de syntax highlighting (`hsl(286, 60%, 67%)`, `hsl(95, 38%, 62%)`, `hsl(355, 65%, 65%)`, `hsl(207, 82%, 66%)`).
- **Stack & Performance / Sinais Técnicos:** `astro`, `next`, `framer`, `three`, `svg`, `video`.
- **O que roubar / O que evitar:** Roubar a autenticidade de usar o portfólio como caderno de notas vivo. Evitar quase 4.000 palavras na página inicial se o público-alvo for recrutador com pouco tempo.

---

### #078 — Manuel Moreale (https://manuelmoreale.com)

- **Arquétipo / Estilo:** Minimalismo Extremo / Brutalismo Literário (Text-first).
- **Hero & Primeira Impressão:** Foco absoluto em texto longo (4.356 palavras na home/post principal, `read_time_sec`: 1307s, `scan_time_sec`: 523s). Sem ornamentos visuais.
- **Estrutura & Navegação:** Coluna única de leitura, tipografia serifada clássica, navegação mínima.
- **Copy & Tom:** Pessoal, reflexivo, estilo diário/ensaio web.
- **Tipografia & Paleta:** `Iowan` / `Iowan Old Style` / `Palatino Linotype` (serifada de leitura). Paleta papel e tinta: `#f9f9f9`, `#fff`, `#eee`, `#bbb`, `#999`, `#888`, `#474747`, com destaques marca-texto em amarelo (`#fff7b1`, `#ffee50`, `#fee698`). `border-radius`: `2px`, `3px`.
- **Stack & Performance / Sinais Técnicos:** `next`, `three`, `video` (embora a experiência visual seja puramente textual).
- **O que roubar / O que evitar:** Roubar o conforto de leitura com `Iowan Old Style` e o destaque sutil estilo marca-texto (`#fff7b1`). Evitar despejar 4.300+ palavras na entrada sem resumo ou índice para quem busca contratação rápida.

---

### #079 — Stefan Zweifel (https://stefanzweifel.dev)

- **Arquétipo / Estilo:** Minimalismo Técnico / Brutalismo Suíço Limpo.
- **Hero & Primeira Impressão:** "Hi 👋. I'm a full stack developer creating things on the internet." Direto, 397 palavras (`read_time_sec`: 119s, `scan_time_sec`: 48s).
- **Estrutura & Navegação:** Compacta, fácil de escanear em menos de 1 minuto.
- **Copy & Tom:** Amigável, objetivo, sem jargão corporativo.
- **Tipografia & Paleta:** Stack de sistema (`--font-sans` e `--font-mono`). Paleta alto contraste `#fff` e `#000` com fundo suave `#fef4ad` e acentos vibrantes pontuais (`#ff5c00`, `#ff0274`, `#0098f1`).
- **Stack & Performance / Sinais Técnicos:** `tailwind`, `svg`. Zero dependências pesadas de animação/3D.
- **O que roubar / O que evitar:** Roubar a velocidade e simplicidade (Tailwind + system fonts + SVG, <400 palavras). Evitar depender apenas de fontes de sistema se quiser diferenciação visual de marca pessoal.

---

### #080 — Sindre Sorhus (https://sindresorhus.com)

- **Arquétipo / Estilo:** Minimalismo Ultra-Funcional / Open-Source & App Maker.
- **Hero & Primeira Impressão:** "Full-time open-source developer and app maker: 64 apps for Mac, iPhone & iPad, Apple Watch, and Apple Vision, and Node.js packages and CLI tools." Prova social numérica imediata (64 apps) em apenas 293 palavras (`read_time_sec`: 88s, `scan_time_sec`: 35s).
- **Estrutura & Navegação:** Grade limpa de apps e links essenciais, zero atrito.
- **Copy & Tom:** Factual, escaneável, orientado a volume e utilidade.
- **Tipografia & Paleta:** `ui-sans-serif`, `-apple-system`, `system-ui` e `ui-monospace`. Paleta puramente monocromática com transparências: `#fff`, `#000` e escalas de opacidade (`rgb(0 0 0 / 4%)`, `8%`, `10%`, `15%`, `70%` e equivalentes em branco). `border-radius`: `0` a `1.5rem`, `22.5%` (ícones estilo macOS/iOS), `50%`, `9999px`.
- **Stack & Performance / Sinais Técnicos:** `webgl`, `canvas`, `svg`, `video`.
- **O que roubar / O que evitar:** Roubar a objetividade do hero com métrica real ("64 apps...") e a paleta monocromática baseada em opacidade. Evitar replicar o estilo ultra-espartano se você ainda não tiver um catálogo extenso de produtos/projetos para sustentar a página.
