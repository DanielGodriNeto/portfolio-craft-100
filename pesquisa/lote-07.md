# Lote 07 — Scroll-Driven & Experiências Cinéticas (#061 a #070)

> Análise técnica e visual de 10 estúdios e portfólios baseados em scroll-driven storytelling, WebGL, transições cinéticas e direção de arte interativa. Métricas extraídas via `inspect_site.py`.

---

### #061 — Immersive Garden (https://immersive-g.com)
- **Arquétipo & Posicionamento**: Estúdio francês de experiências digitais inovadoras (*"Innovative digital experience studio"*), referência em WebGL, narrativa interativa e instalações digitais para marcas de luxo e cultura.
- **Tipografia & Hierarquia**: Contraste editorial entre `PSTimes` (serifa clássica) e `HelveticaNeueRegular` / `HelveticaNeueLight` (sans-serif neutra), além de `monospace` para metadados técnicos.
- **Paleta & Superfícies**: Base escura profunda (`#030303`, `#000`) com superfície clara (`#e8e8e8`), cinza médio (`#a6a6a6`) e acentos pontuais em amarelo (`#ff0`) e verde claro (`#90ee90`).
- **Layout, Grid & Ritmo**: Composição fluida orientada a viewport cheia, com raios circulares (`100%`) em elementos de cursor/botões e transições contínuas entre projetos.
- **Interação, Motion & Stack**: `Next.js` + `Lenis` (smooth scroll) + `WebGL` / `Canvas` + `SVG` + `Video`. Navegação guiada por scroll inercial e cenas WebGL responsivas ao ponteiro.
- **Copywriting & Densidade**: 472 palavras (leitura ~142s, scan ~57s). Copy enxuto e institucional, focado em cases e prêmios.
- **O que roubar / O que evitar**: **Roubar**: o contraste tipográfico entre serifa editorial (`PSTimes`) e sans limpa em fundo `#030303`. **Evitar**: depender de cenas WebGL pesadas sem fallback claro em dispositivos móveis de entrada.

---

### #062 — Resn (https://resn.co.nz)
- **Arquétipo & Posicionamento**: Agência digital criativa da Nova Zelândia/Holanda (*"Creative Digital Agency | Ideation, Design, and Development"*), pioneira em experiências experimentais e storytelling interativo.
- **Tipografia & Hierarquia**: Tipografia renderizada majoritariamente via canvas/vídeo e camadas dinâmicas (sem fontes web declaradas no HTML inicial estático).
- **Paleta & Superfícies**: Alto contraste minimalista em preto carvão (`#121212`, `rgb(40, 40, 40)`) e branco puro (`#fff`).
- **Layout, Grid & Ritmo**: Palco imersivo de tela cheia sem layout tradicional de documento; experiência totalmente conduzida por mídia e interação direta.
- **Interação, Motion & Stack**: `Video` em primeiro plano com renderização client-side pesada; foco em microinterações experimentais e transições de cena.
- **Copywriting & Densidade**: 0 palavras no HTML inicial (renderização dinâmica/canvas). Experiência puramente visual e exploratória.
- **O que roubar / O que evitar**: **Roubar**: a coragem de usar palco 100% visual com paleta `#121212` + `#fff` para impacto imediato. **Evitar**: 0 palavras no HTML inicial — prejudica SEO, acessibilidade e leitores de tela.

---

### #063 — Dogstudio (https://dogstudio.co)
- **Arquétipo & Posicionamento**: Estúdio multidisciplinar belga (*"Multidisciplinary Creative Studio"*), na interseção entre arte, design e tecnologia.
- **Tipografia & Hierarquia**: `GT Sectra Display` (serifa de alto impacto para títulos) combinada com `Gilroy`, `Heebo` e `Avenir` para corpo e UI.
- **Paleta & Superfícies**: Base monocromática (`#000`, `#fff`, `rgba(0,0,0,.6)`) aquecida por acentos vibrantes em coral (`#ff4940`), dourado (`#d79a21`, `#ddbc6f`), terracota (`#cca691`) e teal (`#00978c`).
- **Layout, Grid & Ritmo**: Grid assimétrico com mistura de cantos retos (`0`) e pílulas/círculos (`26px`, `100px`, `50%`, `100%`), criando ritmo dinâmico entre seções.
- **Interação, Motion & Stack**: `SVG` + `Video` integrados a transições de scroll e estados de hover expressivos.
- **Copywriting & Densidade**: 508 palavras (leitura ~152s, scan ~61s). Tom confiante, direto e artístico.
- **O que roubar / O que evitar**: **Roubar**: o pareamento de `GT Sectra Display` com sans geométrica e acentos quentes pontuais (`#ff4940` / `#00978c`). **Evitar**: excesso de valores de `border-radius` diferentes (13 variações) sem tokenização clara.

---

### #064 — MakeReign (https://www.makereign.com)
- **Arquétipo & Posicionamento**: Empresa de interfaces digitais (*"A Digital Interface Company"*), unindo pesquisa com usuários, design de produto e engenharia front-end de alta precisão.
- **Tipografia & Hierarquia**: `Aeonik` (sans-serif contemporânea) para títulos e leitura, pareada com `SupplySansMono` para rótulos técnicos, métricas e tags.
- **Paleta & Superfícies**: Dark/light equilibrado com `#111`, `#202023`, `#2f2f32`, `#fff`, `#eef1ef`, `#d9dedc` e acentos em amarelo ácido (`#fbfda4`) e vermelho (`#ea3323`).
- **Layout, Grid & Ritmo**: Sistema modular em `Tailwind` com escala de raios bem definida (`0.125rem` a `4.8rem` e `9999px` para pílulas).
- **Interação, Motion & Stack**: `Next.js` + `Tailwind` + `Lenis` + `Canvas` + `SVG` + `Video`. Scroll suave com animações de entrada sincronizadas.
- **Copywriting & Densidade**: 1.408 palavras (leitura ~422s, scan ~169s). O mais denso do lote, detalhando processo, pesquisa e entregas de produto.
- **O que roubar / O que evitar**: **Roubar**: o uso de `SupplySansMono` para metadados e o contraste de `#fbfda4` sobre `#111`/`#202023`. **Evitar**: páginas iniciais muito longas (1.400+ palavras) se o objetivo for portfólio rápido de recrutamento.

---

### #065 — ToyFight (https://toyfight.co)
- **Arquétipo & Posicionamento**: Estúdio britânico lúdico e irreverente (*"playful design studio from the UK"*), focado em marcas originais e experiências digitais memoráveis.
- **Tipografia & Hierarquia**: Trio expressivo com `FKRasterGrotesk`, `SpeziaCondensed` (títulos condensados de alto impacto) e `SpeziaMono` para detalhes.
- **Paleta & Superfícies**: Off-white quente (`#faf6ef`, `#f1ede7`) contrastado com preto profundo (`#0d0d0e`), cinza escuro (`#3d3d40`) e lavanda suave (`#e9e3f3`).
- **Layout, Grid & Ritmo**: Seções amplas com blocos arredondados (`1.6rem`, `2.3rem`, `6.4rem`, `99.9rem`) que reforçam a estética tátil e divertida.
- **Interação, Motion & Stack**: `Next.js` + `GSAP` + `Lenis` + `Canvas` + `SVG` + `Video`. Coreografia cinética fluida com física suave.
- **Copywriting & Densidade**: 266 palavras (leitura ~80s, scan ~32s). Texto curto, espirituoso e direto ao ponto.
- **O que roubar / O que evitar**: **Roubar**: a paleta off-white (`#faf6ef`) + lavanda (`#e9e3f3`) + `#0d0d0e`, fugindo do branco/preto genérico. **Evitar**: fontes display muito condensadas em parágrafos longos.

---

### #066 — Unseen Studio (https://unseen.co)
- **Arquétipo & Posicionamento**: Agência de produção criativa (*"Brand, Digital & Motion"*), premiada internacionalmente por unir branding, web e motion.
- **Tipografia & Hierarquia**: `Saol Display` (serifa editorial elegante) em contraste com `Neue Montreal` (sans-serif suíça limpa) e `monospace`.
- **Paleta & Superfícies**: Base neutra sofisticada (`#fff`, `#000`, `#212121`, `#32373c`, `#d6d6d6`) com bege rosado (`#efded9`) e laranja vibrante (`rgb(255,105,0)`).
- **Layout, Grid & Ritmo**: Espaçamento generoso com raios suaves (`1.2rem`, `1.5rem`, `1.875rem`, `12.5rem`) e cards de projeto em destaque.
- **Interação, Motion & Stack**: `WebGL` + `Canvas` + `SVG` + `Video`. Transições de página e previews em vídeo integrados ao scroll.
- **Copywriting & Densidade**: 160 palavras (leitura ~48s, scan ~19s). Copy minimalista que deixa o portfólio visual falar.
- **O que roubar / O que evitar**: **Roubar**: a dupla `Saol Display` + `Neue Montreal` com fundo `#efded9` e acento laranja pontual. **Evitar**: depender apenas de vídeos pesados para explicar o valor do projeto.

---

### #067 — Exo Ape (https://www.exoape.com)
- **Arquétipo & Posicionamento**: Estúdio global de design digital (*"Global Digital Design Studio"*), especializado em experiências imersivas e narrativas visuais refinadas.
- **Tipografia & Hierarquia**: Família única `Lausanne` em três pesos (`Lausanne-300`, `Lausanne-400`, `Lausanne-500`) via CSS variables, garantindo coesão absoluta.
- **Paleta & Superfícies**: Dark atmosférico (`#0d0e13`, `#070707`) combinado com tons areia/creme (`#e4e0db`, `#e0ccbb`) e branco suave (`#f8f8f8`).
- **Layout, Grid & Ritmo**: Grid rígido com cantos retos (`0`) e elementos circulares (`100%`) apenas em controles/cursores.
- **Interação, Motion & Stack**: `Three.js` + `SVG` + `Video`. Scroll cinético com paralaxe de mídia e distorções sutis em WebGL.
- **Copywriting & Densidade**: 194 palavras (leitura ~58s, scan ~23s). Texto conciso e editorial.
- **O que roubar / O que evitar**: **Roubar**: usar uma única família tipográfica em 3 pesos (`300/400/500`) + paleta `#0d0e13` com `#e0ccbb`. **Evitar**: excesso de transparências (`hsla`) sobre fundos complexos que reduzem contraste de leitura.

---

### #068 — Griflan (https://griflan.com)
- **Arquétipo & Posicionamento**: Agência criativa voltada a marcas ousadas (*"Creative Agency for Bold Brands & Digital Design"*), com foco em storytelling e movimento.
- **Tipografia & Hierarquia**: `tan` (display expressiva) pareada com `sans` e `ui-monospace` para estrutura e detalhes.
- **Paleta & Superfícies**: Contraste marcante entre preto quente (`#181616`), creme (`#fffddb`) e vermelho vibrante (`#ff3831`).
- **Layout, Grid & Ritmo**: Layout modular em `Next.js` com raios consistentes (`0`, `.5rem`, `.625rem`, `1rem`, `9999px`).
- **Interação, Motion & Stack**: `Next.js` + `Lenis` + `Canvas` + `SVG` + `Video`. Scroll suave com transições de alta energia.
- **Copywriting & Densidade**: 1.011 palavras (leitura ~303s, scan ~121s). Boa profundidade de conteúdo institucional e de serviços.
- **O que roubar / O que evitar**: **Roubar**: a tríade cromática `#181616` + `#fffddb` + `#ff3831` — memorável e com ótimo contraste. **Evitar**: blocos longos de texto sem respiro visual em telas menores.

---

### #069 — Adoratorio (https://adoratorio.studio)
- **Arquétipo & Posicionamento**: Estúdio independente baseado em Brescia e Amsterdã (*"Independent Design Studio"*), focado em direção de arte digital e experiências sob medida.
- **Tipografia & Hierarquia**: Fonte proprietária `PP Adoratorio` como assinatura visual única em todo o sistema.
- **Paleta & Superfícies**: Escala de cinza escura (`rgb(20, 20, 20)`) e clara (`rgb(230, 230, 230)`) com laranja elétrico (`#ff752c`) como cor de marca.
- **Layout, Grid & Ritmo**: Grid fluido proporcional à viewport (`calc(var(--grid-val) * .15vw)` e `.5vw`), mantendo proporção exata em diferentes resoluções.
- **Interação, Motion & Stack**: Arquitetura customizada (sem sinais de frameworks genéricos detectados no HTML inicial), com renderização dinâmica client-side.
- **Copywriting & Densidade**: 0 palavras no HTML inicial (conteúdo injetado via JS).
- **O que roubar / O que evitar**: **Roubar**: o sistema de grid proporcional baseado em `--grid-val` e o acento `#ff752c` sobre `#141414`. **Evitar**: renderização 100% client-side sem SSR/conteúdo inicial no HTML.

---

### #070 — Watson Design Group (https://watson.la)
- **Arquétipo & Posicionamento**: Estúdio criativo de marca e entretenimento em Los Angeles (*"A brand & entertainment creative studio led by craft"*).
- **Tipografia & Hierarquia**: Fontes customizadas ofuscadas (`ba`, `bu`, `ca`) com fallback `sans-serif` e `Arial`.
- **Paleta & Superfícies**: Fundo creme/areia (`#f4e8e0`, `#e6e3d9`, `#e8dcd5`, `#dbcabd`) com preto (`#000`), azul puro (`#00f`), lilás (`#d9ccff`) e rosa (`#fcc`).
- **Layout, Grid & Ritmo**: Escala responsiva baseada em variáveis de viewport (`--vw`, `--vr`) combinada com raios de `4px`, `25px`, `32px` e `100%`.
- **Interação, Motion & Stack**: `Three.js` + `Canvas` + `SVG` + `Video`. Experiência cinematográfica alinhada ao setor de entretenimento.
- **Copywriting & Densidade**: 122 palavras (leitura ~37s, scan ~15s). Copy ultra-enxuto, estilo manifesto.
- **O que roubar / O que evitar**: **Roubar**: a paleta editorial quente (`#f4e8e0`) com toques inesperados (`#00f`, `#d9ccff`). **Evitar**: nomes de fontes ofuscados sem fallbacks tipográficos bem calibrados.
