# MEGA GUIA: Portfólio de Elite (Análise de 100 Referências Reais)

> Consolidação técnica, estética e estratégica baseada na inspeção de 100 portfólios de referência mundial (Lotes 01 a 10: Creative Devs, Design Engineers, Product Designers, Estúdios Boutique, Awwwards SOTD, Minimalistas, Motion/3D e Indie Builders).

---

## Parte 1: Baseline Quantitativa dos 100 Portfólios

### 1.1 Distribuição de `border-radius` (px) por Arquétipo

| Arquétipo | Faixa Dominante | Padrões Observados nos Lotes | Exemplos |
| :--- | :--- | :--- | :--- |
| **Creative Devs & WebGL/3D** | `0px` ou `4px–16px` + `100%` | Cantos retos no canvas/estrutura (`0px`), overlays/HUDs suaves (`4px–16px`, `20px`) e botões/cursores circulares (`50%`, `100%`, `999px`). | Bruno Simon (`4/6/8/15px`), Aristide Benoist (`0`), Lusion (`1/3/10/12/20px` + `100%`), Dennis Snellenberg (`0` + `50%`). |
| **Design Engineers & Micro-interactions** | `4px–12px` + `9999px` (Tokens) | Escalas granulares e tokens matemáticos (`--radius-1` a `--radius-6`, `calc(var(--radius) + 4px)`, `calc(var(--card-border-radius) - var(--card-border-width))`). | Rauno Freiberg (`12px` + `16px 80px`), Emil Kowalski (`4–36px` + `9999px`), Paco Coursey (`2/3/6/12/20px`), Pedro Duarte (`tokens + calc`). |
| **Product Designers** | `6px–16px` + `9999px` | Equilíbrio funcional: cards de `6px–12px` (`0.25rem–0.5rem`), modais `20px–30px` e badges/botões em pílula (`999px`/`9999px`). | Brian Lovin (`0.25–0.5rem`), Gavin Nelson (`10px` + `9999px`), Joey Banks (`6/12px` + `999px`). |
| **Editorial, Tipografia & Swiss Grid** | `0px` (Ortogonal) ou `4px–16px` | Rigor geométrico reto (`0px`) para grids e espécimes; quando arredondado, restringe-se a botões/badges em pílula (`9999px`, `100%`). | Dinamo (`0px`), Studio Dumbar (`0` + `4px` + `100%`), Exo Ape (`0` + `100%`), Koto (`4/8/10px`). |
| **Minimalismo de Luxo & Brutalismo** | `0px` a `4px` | Ausência quase total de arredondamento (`0px`, `2px`, `3px`), reforçando estética arquitetônica, literária ou de galeria. | Keita Yamada (`0`), Studio Freight (`50%` pontual), Manuel Moreale (`2px/3px`), ManvsMachine (`0`). |
| **Estúdios Boutique & Awwwards SOTD** | `0px` ou `1.5rem–8rem` (Expressivo) | Polarização: ou totalmente reto, ou raios amplos e orgânicos (`2rem–8rem`, blobs assimétricos `26% 74% 61% 39% / 54% 67% 33% 46%`). | Cuberto (`2rem–8rem`), Cappen (blobs 8 valores), Metalab (`0.8–5rem`), ToyFight (`1.6–6.4rem`). |
| **Indie Builders & Engenheiros** | `4px–12px` + `9999px` | Padrão prático de produto/Tailwind (`0.25rem–0.75rem`, `4px–16px`, `50%`, `999px`). | Pieter Levels (`3–16px`), Marc Lou (`2–8px` + `var(--radius)`), Willian Justen (`--r-xs` a `--r-2xl`). |

### 1.2 Tempos de Scan vs. Leitura Completa (Densidade de Copy)

A análise dos 100 sites revela **4 perfis claros de densidade textual** na página inicial:

1. **Silêncio Visual / SPA Pura (0 a 50 palavras | Scan: 0s–6s | Leitura: 0s–15s):**
   - *Quem usa:* Estúdios 3D/WebGL e direções de arte puras (Aristide Benoist: 3 palavras; Active Theory: 0; Bureau Cool: 0; Resn: 0; DIA Studio: 16; Lynn Fisher: 15; Brian Lovin: 15; Studio Freight: 21; Studio Dumbar: 37; Estúdio Guto Requena: 36; Zeitguised: 49).
   - *Regra:* A mídia (WebGL, vídeo em loop, tipografia cinética) substitui a explicação textual.
2. **Ultra-Enxuto / Alta Conversão (50 a 250 palavras | Scan: 6s–30s | Leitura: 15s–75s):**
   - *Quem usa:* Design Engineers, Motion Studios e Product Designers seniores (Rauno Freiberg: 52; Metalab: 57; Ash Thorp: 78; Filipe Deschamps: 79; Cassie Evans: 79; Rogie King: 81; Ordinary Folk: 83; Jhey Tompkins: 94; Rhuan Bello: 105; Beeple: 105; Gavin Nelson: 120; Benji Taylor: 136; Unseen Studio: 160; Homunculus: 161; Lee Robinson: 172; Dennis Snellenberg: 177; Emil Kowalski: 189; Buck: 190; Exo Ape: 194; Paco Coursey: 201; Pedro Duarte: 213).
   - *Regra:* **Ponto ideal para portfólios individuais.** O visitante entende quem você é, vê provas visuais e encontra o CTA em menos de 30 segundos.
3. **Editorial Equilibrado (250 a 850 palavras | Scan: 30s–100s | Leitura: 75s–255s):**
   - *Quem usa:* Estúdios com manifesto, consultorias e engenheiros com escrita técnica (Work & Co: 260; Zajno: 273; Gabriel Valdivia: 291; Sindre Sorhus: 293; Sarah Drasner: 324; Lusion: 340; Off+Brand: 361; Bruno Arizio: 362; Locomotive: 376; Joey Banks: 383; Stefan Zweifel: 397; basement.studio: 406; Instrument: 416; Golden Wolf: 446; Karri Saarinen: 456; Immersive Garden: 472; Tobias Ahlin: 488; Anderson Mancini: 490; Dogstudio: 508; Frank Chimero: 525; Bruno Simon: 552; Tendril: 568; Tania Rascia: 575; Keita Yamada: 578; Maggie Appleton: 637; Brittany Chiang: 662; Dinamo: 725; Carl Barenbrug: 760; Craig Mod: 791; Wild: 834; Dan Abramov: 838).
4. **Ensaio / Catálogo / Alta Densidade (900+ palavras | Scan: 108s+ | Leitura: 270s+):**
   - *Quem usa:* Digital Gardens, blogs técnicos na home ou agências detalhando processos (Willian Justen: 909; Griflan: 1.011; Josh W. Comeau: 1.045; Gmunk: 1.048; Obys: 1.150; Maxime Heckel: 1.170; Marc Lou: 1.181; Cuberto: 1.407; MakeReign: 1.408; Tobias van Schneider: 1.512; Cappen: 1.745; Koto: 1.756; Jessica Hische: 1.978; Robin Rendle: 3.829; Manuel Moreale: 4.356; Adam Argyle: 13.035; Pieter Levels: 14.699).

### 1.3 Paletas Dominantes e Porquês Psicológicos

1. **Monocromático Estrito (`#000`, `#fff`, escalas de cinza e transparências):**
   - *Frequência:* Dominante em ~55% da amostra (Aristide Benoist, Paco Coursey, Homunculus, Obys, Keita Yamada, Studio Freight, Sindre Sorhus, Marc Lou, Wild).
   - *Porquê psicológico:* Remove ruído cromático da interface para que **100% da cor venha dos projetos/cases**. Transmite autoridade, atemporalidade e rigor editorial.
2. **Dark Mode Profundo + 1 Acento Elétrico/Ácido:**
   - *Exemplos:* basement.studio (`#000` + `#ff4d00`), Golden Wolf (`#000` + `#e6ff00`), Adoratorio (`#141414` + `#ff752c`), Filipe Deschamps (`#050506` + `#476af7`), Brittany Chiang (slate + teal `rgb(94 234 212)`), Willian Justen (`#0e0e10` + `#ff5f6d`/`#a78bfa`).
   - *Porquê psicológico:* Evoca precisão de engenharia, foco noturno e contraste imediato para guiar o olhar ao CTA sem poluir.
3. **Off-White Quente / Papel Editorial (`#fafafa`, `#fdfcfa`, `#ecebe7`, `#faf6ef`, `#fffdf7`):**
   - *Exemplos:* Benji Taylor (`#ecebe7`), Karri Saarinen (`#fdfdfc` + `#292824`), Maggie Appleton (`#fffdf7`), ToyFight (`#faf6ef` + `#e9e3f3`), Watson (`#f4e8e0`), Jessica Hische (`rgb(255, 250, 242)`).
   - *Porquê psicológico:* Reduz fadiga ocular em leitura longa, substitui o branco clínico (`#ffffff`) por calor humano e sofisticação de papel impresso.

### 1.4 Stacks de Motion, Scroll e Renderização

- **Framework Base:** `Next.js` é o padrão absoluto entre os 100 portfólios (presente em >60% dos sites modernos), seguido por `Astro` (crescendo forte em blogs/gardens como Maggie Appleton, Una Kravets, Jhey Tompkins), `Webflow` (Off+Brand, Ordinary Folk) e `Framer` (Joey Banks, Frank Chimero).
- **Scroll Suave:** `Lenis` tornou-se o padrão contemporâneo (Bruno Arizio, Studio Dumbar, Fantasy, Chiara Luzzana, Off+Brand, Immersive Garden, MakeReign, ToyFight, Griflan, Studio Freight), sucedendo o `Locomotive Scroll` (Dennis Snellenberg, Koto, Locomotive).
- **Coreografia & 3D:** `GSAP` lidera animações de timeline e scroll; `Three.js` / `WebGL` / `Canvas` dominam experiências 3D e shaders; `Video` em loop e `SVG` vetorial são quase universais para provas visuais leves.

### 1.5 Tipografia: Padrões de Ouro

- **Sans-Serif Contemporânea / Neogrotesca:** `Inter`, `Geist` / `Geist Mono`, `Aeonik`, `Suisse Int'l`, `Neue Montreal`, `HelveticaNowDisplay`, `Lausanne`.
- **Pareamento Editorial (Sans + Serifa + Mono):** A fórmula mais sofisticada observada consiste em combinar **1 Sans limpa** (UI/corpo) + **1 Serifa expressiva** (títulos/ênfase, ex: `Newsreader`, `EB Garamond`, `Instrument Serif`, `Saol Display`, `GT Sectra`, `Signifier`, `Iowan Old Style`) + **1 Monospace** (metadados, datas, tags técnicas, ex: `JetBrains Mono`, `Geist Mono`, `IBM Plex Mono`, `SupplySansMono`).

---

## Parte 2: A Teoria da "Caixa de Relógio Fino"

Um relógio mecânico de luxo não parece caro apenas pelo mostrador; ele parece caro pelo peso na mão, pelo clique preciso da coroa, pelo chanfro invisível na parte interna da caixa e pelo silêncio do mecanismo. Na web, **qualidade percebida é a soma de detalhes que o usuário não sabe nomear, mas sente imediatamente**.

1. **Bordas Translúcidas de 1px (Hairlines):** Em vez de bordas sólidas pesadas (`#cccccc` ou `#333333`), portfólios de elite usam opacidades graduais (`rgba(0,0,0,0.06)`, `#0000000d`, `#ffffff1a`, como em Raphael Salaja, Emil Kowalski e Koto). A borda separa superfícies sem criar "caixas" visuais pesadas.
2. **Consistência de Raios Aninhados (`R_outer = R_inner + padding`):** A regra geométrica de concentricidade. Quando um card tem `border-radius: 16px` e `padding: 8px`, o elemento interno deve ter `8px` (ou `calc(var(--card-border-radius) - var(--card-border-width))`, como em Pedro Duarte, ou `calc(var(--radius) + 4px)`, como em Paco Coursey). Raios desconexos geram desconforto visual subconsciente.
3. **Efeito de Textura, Profundidade e Luz:** Uso sutil de gradientes radiais, sombras coloridas em HSL (`hsl(var(--shadow-color))` em Maxime Heckel), ou fundos off-white/papel (`#fdfcfa`, `#ecebe7`) que eliminam a sensação estéril de `#ffffff` puro sobre `#000000` puro.
4. **Easing e Física de Mola (Spring Physics):** Transições lineares ou `ease-in-out` padrão parecem robóticas. Portfólios como Rauno Freiberg, Aristide Benoist e Josh W. Comeau usam curvas de amortecimento físico e molas onde elementos respondem à velocidade do ponteiro e interrompem suavemente sem saltos.
5. **Alinhamento Óptico e Fallbacks Métricos:** Não basta alinhar matematicamente; é preciso ajustar pesos e margens opticamente e usar fallbacks métricos explícitos (como `heldane Fallback` em Jakub Krehel) para garantir **CLS zero** no carregamento das fontes.
6. **Ritmo de Whitespace:** O espaço em branco não é "vazio"; é o intervalo musical que dita a cadência de leitura. Portfólios como Metalab (57 palavras) e Brian Lovin (15 palavras) usam o respiro para transmitir confiança.
7. **Micro-feedback de Cursor e Hover:** Botões magnéticos com preenchimento circular (Dennis Snellenberg), previews flutuantes que seguem o cursor com atraso elástico, e spotlights sutis (Brittany Chiang) que confirmam que a interface está viva.
8. **Coreografia de Entrada:** Elementos não "aparecem" todos juntos nem ficam piscando. Entram em cascata rápida (stagger curto de 30–60ms) ou respondem ao scroll inercial (`Lenis` + `GSAP`) mantendo continuidade espacial.
9. **Áudio e Silêncio:** O silêncio visual (ausência de pop-ups, banners, chat widgets e notificações) é a regra em 99% dos sites analisados. Quando há som (Josh W. Comeau, Chiara Luzzana), ele é tátil, opcional ou protagonista da obra.

---

## Parte 3: Checklist de Qualidade & Práticas de Elite

Use esta lista como auditoria antes de publicar qualquer portfólio:

- **Narrativa & Ritmo**
  - [ ] O visitante entende quem você é e o que faz em **menos de 10 segundos** (ideal: 50 a 250 palavras na home).
  - [ ] Há prova de competência imediata (demos reais, vídeos curtos, números ou clientes) acima/logo após a dobra.
  - [ ] Zero jargão corporativo vazio; tom direto, humano e confiante.
- **Geometria & Raios**
  - [ ] Sistema de `border-radius` tokenizado (máximo 3–4 níveis + pílula `9999px`/`50%`).
  - [ ] Concentricidade respeitada em elementos aninhados (`R_outer = R_inner + padding`).
- **Cor & Luz**
  - [ ] Base neutra dominante (monocromática, off-white quente ou dark mode profundo).
  - [ ] Máximo de 1 a 2 cores de acento cirúrgicas para CTAs e estados ativos.
  - [ ] Bordas e divisores usam transparência (`rgba`/`hsla`) em vez de cinzas opacos pesados.
- **Tipografia**
  - [ ] Máximo de 2 a 3 famílias (ex: Sans + Mono, ou Sans + Serifa + Mono).
  - [ ] Hierarquia clara por escala, peso e cor (opacidade), não apenas tamanho.
  - [ ] Fontes carregadas com `font-display: swap` e fallback métrico para evitar layout shift (CLS).
- **Scroll & Motion**
  - [ ] Animações apenas em propriedades de GPU (`transform`, `opacity`), mantendo 60fps.
  - [ ] Respeito a `prefers-reduced-motion` para acessibilidade.
  - [ ] Se usar smooth scroll (`Lenis`), não quebrar ancoragem nativa nem acessibilidade de teclado.
- **Showcases Interativos**
  - [ ] Projetos apresentados com vídeos curtos em loop, protótipos vivos ou imagens de alta resolução sem mockups genéricos excessivos.
- **Performance & Acessibilidade**
  - [ ] Conteúdo semântico presente no HTML inicial (evitar 0 palavras/SPA cega para SEO e leitores de tela).
  - [ ] Contraste mínimo WCAG AA garantido mesmo sobre transparências e vídeos.
- **Detalhes Invisíveis**
  - [ ] Favicon, meta tags OG, título limpo (sem duplicação de template) e estados de foco (`:focus-visible`) estilizados.

---

## Parte 4: O Que Está Faltando Para Um Site Ser Especial (Os 12 Diferenciais Críticos)

O que separa um portfólio tecnicamente "bom" de um **inesquecível**:

1. **Demonstrar em vez de explicar:** Vídeos curtos em loop de micro-interações reais (Rauno Freiberg) ou demos interativas no texto (Maxime Heckel, Josh W. Comeau) valem mais que 5 parágrafos de case study.
2. **Um "Detalhe Assinatura" memorável:** Um botão magnético com física líquida (Dennis Snellenberg), uma tigela de ramen em partículas (Jesse Zhou) ou uma fonte pixelada usada como elemento gráfico (Delba de Oliveira).
3. **Coragem de cortar texto:** A maioria dos portfólios medianos fala demais por insegurança. Cortar para 80–200 palavras na home eleva imediatamente a percepção de senioridade.
4. **Pareamento tipográfico autoral:** Sair do combo genérico `Inter + Roboto`. Misturar uma sans limpa com uma serifa editorial ou uma monospace técnica muda o patamar estético instantaneamente.
5. **Paleta com intenção psicológica:** Trocar `#ffffff` / `#000000` padrão por off-whites quentes (`#fdfcfa`, `#ecebe7`) ou darks profundos (`#0d0e13`, `#141414`) com um único acento cirúrgico.
6. **Concentricidade geométrica rigorosa:** Aplicar `R_outer = R_inner + padding` em todos os cards, botões e modais.
7. **Micro-feedback tátil:** Resposta imediata e física ao hover, clique e foco, sem atrasos artificiais.
8. **Artefatos abertos / Prova pública:** Compartilhar kits, ferramentas, artigos ou experimentos (Joey Banks, Tobias Ahlin, Sindre Sorhus) constrói autoridade muito acima de telas fechadas sob NDA.
9. **Coerência entre forma e ofício:** Se você é Motion Designer, a home deve se mover com maestria (Cassie Evans); se é Tipógrafo, a fonte deve ser a estrela (Jessica Hische, Dinamo).
10. **Velocidade percebida instantânea:** Transições sem recarregamento brusco e carregamento rápido de mídia.
11. **Ausência de "AI Slop" visual:** Evitar gradientes roxo-azul genéricos, glassmorphism gratuito e layouts de 3 cards idênticos centralizados.
12. **Voz humana autêntica:** Deixar transparecer personalidade, interesses reais ou ponto de vista (Willian Justen, Karri Saarinen, Frank Chimero) em vez de parecer um template corporativo.

---

## Parte 5: Catálogo Resumo dos 100 Portfólios

| # | Nome | Arquétipo | Border-Radius Principal | Tema / Cor | Detalhe "Relógio Fino" |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 001 | Bruno Simon | Creative Dev / 3D Jogável | `4–15px` | Dark + acentos quentes | Física do carro interagindo com blocos do currículo |
| 002 | Aristide Benoist | Creative Dev / Motion | `0px` | Monocromático (`#141414`/`#fff`) | Transições contínuas com física de amortecimento |
| 003 | Lusion | Estúdio 3D & Storytelling | `1–20px`, `100%` | Neutros frios + azul/ciano | `LusionMono` alinhada a elementos 3D em tempo real |
| 004 | Dennis Snellenberg | Freelance Creative Dev | `0px`, `10px`, `50%` | Neutros (`#1c1d20`) + `#ff0` | Botões magnéticos + preview elástico no cursor |
| 005 | Anderson Mancini | Creative Dev / Three.js | `0–20px`, `999px` | Dark puro + transparências | Tipografia condensada (`Six Caps`) sobre cenas 3D |
| 006 | Jesse Zhou | Portfólio Temático 3D | `100%` (overlays) | Preto + neon roxo (`#9400d3`) | Tigela de ramen em partículas holográficas Three.js |
| 007 | Maxime Heckel | Frontend / Lab & Blog | `6–24px`, `9999px` | Neutro + pastel quente | `iAWriterQuattroV` + demos WebGL no meio do texto |
| 008 | Active Theory | Estúdio WebGL (Hydra) | `10px` (shell) | Preto absoluto + neon | Pré-aquecimento de shaders e ambiente 3D contínuo |
| 009 | Homunculus | Estúdio Criativo JP | `0px`, `20–25px`, `50%` | Monocromático + alphas | Pareamento `Zen Old Mincho` + `Josefin Sans` |
| 010 | Bruno Arizio | Creative Director | `0px`, `1000px`, `100%` | `#000`/`#fff`/`#a6a6a6` | Cadência `Lenis` + `EB Garamond` e `HelveticaNow` |
| 011 | Rauno Freiberg | Design Engineer | `12px`, `16px 80px`, `9999px` | `#fafafa` + `#ff484c` | Superfícies assimétricas `16px 80px` + física de mola |
| 012 | Emil Kowalski | Design Engineer | `4–36px`, `9999px` | `#f8f8f8`/`#0b0b09` | `serifInline` dentro de blocos `Sans` sem quebrar ritmo |
| 013 | Paco Coursey | Webmaster / Design Eng | `2–20px`, `calc(+4px)` | Monocromático estrito | `calc(var(--radius) + 4px)` para concentricidade |
| 014 | Jakub Krehel | Design Engineer | `1–22px`, tokens | `#fff` + `#008fff`/`#fb2c36` | Fallbacks métricos explícitos para CLS zero |
| 015 | Benji Taylor | Design Engineer | `2–8px`, `calc(h/2)` | Papel quente (`#ecebe7`) + azul | `calc(var(--en-h)/2)` para pílulas proporcionais |
| 016 | Pedro Duarte | Design Systems | Tokens + `calc()` | `#fffcfc` + escala Radix | Subtração exata da borda no raio interno |
| 017 | Shu Ding | Engenheiro / Editorial | `0px`, `.25rem` | Papel (`#fdfcfa`) + `#00804f` | `KyotoLatin` + `KaTeX` no mesmo nível de acabamento |
| 018 | Josh W. Comeau | Educação Interativa | `2–32px`, `3px 3px 5px 5px` | Alto contraste + `#4242fa`/`#ffd500` | Raios assimétricos e áudio tátil nas interações |
| 019 | Delba de Oliveira | DX & Design Engineer | `0px`, `.375rem`, pill | Claro/Escuro + `#4d9375` | Uso criativo de fontes `GeistPixel*` como gráfico |
| 020 | Raphael Salaja | Design Engineer | `2–16px`, `999px` | Monocromático + alphas | Escala de opacidade mínima (`#00000005` a `1a`) |
| 021 | Brian Lovin | Software Designer | `0.25–0.5rem`, pill | Monocromático (`#fff`/`#171717`) | Autoridade silenciosa com apenas 15 palavras na home |
| 022 | Gabriel Valdivia | Fractional Head of Design | `12–30px`, `1.25cqw` | `#fff`/`#000` + transparências | Posicionamento B2B direto focado em ROI de founders |
| 023 | Tobias van Schneider | Creative Director | `8–20px`, `999px` | `#020202`/`#fff` + `#e00808` | Tipografia editorial forte + único acento `#e00808` |
| 024 | Gavin Nelson | Product & Icon Designer | `10px`, `9999px` | Cinzas frios + `#3b82f680` | Fontes de sistema (`ui-sans`) com hierarquia rigorosa |
| 025 | Rauno Freiberg (Ref) | Staff Design Engineer | `12px`, `9999px` | `#fafafa` + HSL | Demos vivas em vídeo substituindo texto explicativo |
| 026 | Karri Saarinen | Design Leadership | `50%` | Areia quente (`#fdfdfc`) + oliva | Contraste humano/editorial oposto ao dark mode tech |
| 027 | Joey Banks | Design Systems | `6px`, `12px`, `999px` | `#fafafa` + `rgb(0,153,255)` | Prova social via kits públicos no Figma |
| 028 | Rogie King | Designer & Artist | Tokens (`--radius-*`) | `#fff` + `#007be5`/`#009951` | Personalidade artística com fontes e ilustrações próprias |
| 029 | Dann Petty | Founding Product Designer | `2–28px`, `1000px` | Escuro + rosa `#ff5e7e` | Logos de clientes globais ancorando confiança no topo |
| 030 | Jessica Hische | Lettering & Type Design | `4–6px`, `50%` | Creme (`#fffaf2`) + `#c0392b` | Fonte proprietária + paleta editorial acolhedora |
| 031 | Studio Dumbar | Identidade & Motion | `0px`, `4px`, `100%` | `#000`/`#fff` + `#ff3000` | 37 palavras + `GSAP`/`Lenis` + vídeo em loop |
| 032 | Koto | Agência de Branding | `4–10px`, `1.5rem` | Dark (`#060606`) + alphas | Família proprietária `gtKotoheim` (Sans/Condensed/Mono) |
| 033 | Dinamo | Fundição Tipográfica | `0px` | Claro/Preto + ácidos (`#00c500`) | O próprio produto (fontes variáveis) é a interface |
| 034 | Bakken & Bæck | Estúdio de Produto | `0px`, `3px`, `50%` | `#fff` + paleta saturada | `bbSans` + `JetBrains Mono` para metadados |
| 035 | Instrument | Design & Tecnologia | `0px`, `8–32px`, `999px` | Monocromático + alphas | Sistema completo `Instrument` (Sans/Serif/Italic/Mono) |
| 036 | David Rudnick | Pesquisa & Tipografia | `0px` | Despojado / Plano | Redução radical a 20 palavras essenciais |
| 037 | DIA Studio | Identidades Cinéticas | `0px` | Definido pelo vídeo | Tipografia cinética musical ocupando 100% do palco |
| 038 | Locomotive | Agência Web | `0px`, `4–10px`, `99999px` | Claro + `#da382e`/`#312dfb` | Scroll proprietário `Locomotive` + `HelveticaNow` |
| 039 | Bureau Cool | Estúdio Boutique | Dinâmico (SPA) | Dinâmico (WebGL) | Profundidade de campo e hover masking físico |
| 040 | Collins | Consultoria de Marca | `4px`, `24px`, `6–10rem` | Editorial quente + `#ff7600` | `COLLINS Graphik` + `Portrait Text` + acento laranja |
| 041 | Lynn Fisher | Experimental CSS/Art | `3px`, `4px`, `50%` | Creme `#e4e2d7` + `#ff3b3b` | Criatividade extrema usando apenas CSS e SVG |
| 042 | Maggie Appleton | Digital Garden | Suave editorial | Papel `#fffdf7` + teal/coral | Jardim digital vivo com ilustrações explicativas |
| 043 | Brittany Chiang | Software Engineer | `.25–.375rem`, `9999px` | Slate escuro + menta | Spotlight no cursor + split-screen escaneável |
| 044 | Cassie Evans | Creative Dev / GSAP | Suave / orgânico | Escuro `#1e1e1e` + pêssego | Demonstração imediata de domínio em GSAP/WebGL |
| 045 | Sarah Drasner | Liderança Técnica | Suave | `#111418` + lavanda | Mix `Barlow Condensed` + `Playfair` + `JetBrains Mono` |
| 046 | Una Kravets | Dev Advocate / CSS | Tokens | Dark `#263034` + neon Dracula | Estética de editor de código conectada a CSS moderno |
| 047 | Adam Argyle | CSSWG / Open Props | `--radius-2` a `5` | `#030507` + roxo/magenta | Site como laboratório vivo das próprias specs CSS |
| 048 | Wes Bos | Educador Tech | Funcional | `#ffc600` + `#193549` | Consistência de marca (`#ffc600` + `Operator Mono`) |
| 049 | Lee Robinson | Engenheiro & Escritor | Minimal | Monocromático `#fafafa`/`#0a0a0a` | `Geist` + `Iowan Old Style` dispensando cores |
| 050 | Jhey Tompkins | Creative Technologist | Funcional | `#fff`/`#000` + `#e7000b` | `rgb(from red r g b)` + playground de CSS moderno |
| 051 | Obys Agency | Estúdio Conceitual | Editorial | Monocromático (`#000`/`#fff`) | Família proprietária `Obys` deixando cor para os cases |
| 052 | Zajno | Estúdio Digital | `100%`, `.5208vw` | Claro/Escuro + `#ff3928` | Economia verbal (273 palavras) + acento `#ff3928` |
| 053 | Cuberto | Agência UI/UX | `2–8rem`, `99999px` | Neutro + `#00092b`/menta | `Suisse Intl` + raios generosos suavizando cases |
| 054 | basement.studio | Estúdio Técnico 3D | `.25–.5rem`, `14px`, `9999px` | `#000` + `#ff4d00` | `Geist` + `Geist Mono` + laranja elétrico `#ff4d00` |
| 055 | Metalab | Estúdio de Produto | `0.8–5rem`, `100rem` | Claro/Escuro + `#584dff` | `PP Eiko` + `ABC Diatype Mono` em apenas 57 palavras |
| 056 | Fantasy | Agência AI-Native | `0.25–2rem`, `9999px` | Monocromático profundo | `Lenis` + vídeos full-bleed com 171 palavras |
| 057 | Work & Co | Agência de Produto | `0px`, `6px`, `4.8–10rem` | `#000`/`#fff` + primárias | `HelveticaNowDisplay` + `adobe-garamond-pro` leve |
| 058 | Chiara Luzzana | Sound Designer | Fullscreen | Azul marinho `#0a1733` | Cor atmosférica única deixando o áudio protagonizar |
| 059 | Cappen | Estúdio Web | Blobs 8 valores | `#fff`/`#000` + sociais | Formas orgânicas em CSS quebrando grids retos |
| 060 | Off+Brand | Estúdio Criativo | `0.625–1.375em` | `#1d1d1d` + `#facb0e`/`#f06ba8` | Dark quebrado por acentos pop/pastel em Webflow+WebGL |
| 061 | Immersive Garden | Estúdio WebGL | `100%` (cursor) | `#030303` + `#ff0`/`#90ee90` | `PSTimes` (serifa) + `HelveticaNeue` em fundo `#030303` |
| 062 | Resn | Agência Experimental | Fullscreen | `#121212` + `#fff` | Palco 100% visual e exploratório sem texto inicial |
| 063 | Dogstudio | Estúdio Multidisciplinar | `0px`, `26px`, `100%` | `#000`/`#fff` + coral/teal | `GT Sectra Display` + acentos quentes pontuais |
| 064 | MakeReign | Empresa de Interfaces | `0.125–4.8rem`, `9999px` | `#111`/`#eef1ef` + `#fbfda4` | `SupplySansMono` + amarelo ácido `#fbfda4` |
| 065 | ToyFight | Estúdio Lúdico UK | `1.6–6.4rem`, `99.9rem` | `#faf6ef` + `#e9e3f3` | Off-white quente + lavanda fugindo do padrão |
| 066 | Unseen Studio | Brand & Motion | `1.2–12.5rem` | Neutro + `#efded9` + laranja | `Saol Display` + `Neue Montreal` sobre `#efded9` |
| 067 | Exo Ape | Estúdio Digital | `0px`, `100%` | `#0d0e13` + `#e0ccbb` | Família única `Lausanne` em 3 pesos (`300/400/500`) |
| 068 | Griflan | Agência Criativa | `0px`, `.5–1rem`, `9999px` | `#181616` + `#fffddb` + `#ff3831` | Tríade cromática de alto contraste e energia |
| 069 | Adoratorio | Estúdio Independente | Grid proporcional | `#141414` + `#ff752c` | Grid fluido proporcional via `--grid-val` |
| 070 | Watson Design Group | Brand & Entertainment | `4px`, `25–32px`, `100%` | `#f4e8e0` + `#00f`/`#d9ccff` | Paleta editorial quente com toques inesperados |
| 071 | Keita Yamada | Minimalismo de Luxo | `0px` | Acromático (`#fff`/HSL) | Rigor geométrico zero-radius + `Neue Montreal` |
| 072 | Studio Freight | Brutalismo Editorial | `50%` (pontual) | `#fefdfc`/`#000` | `jjannon` + `publico-text-mono` em 21 palavras |
| 073 | Carl Barenbrug | Minimalismo / Curadoria | `0px`, `3px`, `9999px` | Monocromático + `#ff0000` | Fonte display `Ndot` em detalhes sobre `Inter`/`Geist` |
| 074 | Tobias Ahlin | Minimalismo Funcional | `0–9px`, `50%` | `#fff` + `#d01040`/`#099` | Leveza técnica (HTML/CSS + `canvas`/`svg`) |
| 075 | Frank Chimero | Minimalismo Editorial | `8px` | `#fff`/`#000` + pastéis | Trio `Signifier` + `Martina Plantijn` + `CourierPrime` |
| 076 | Craig Mod | Minimalismo Literário | `1.5–10px` | `#fff`/`#333` + `#3a7ac7` | Arquivo editorial multilíngue (JP/EN) impecável |
| 077 | Robin Rendle | Brutalismo Tipográfico | Mínimo | Slate HSL (tema código) | Portfólio como caderno de notas técnico vivo |
| 078 | Manuel Moreale | Brutalismo Literário | `2px`, `3px` | Papel `#f9f9f9` + `#fff7b1` | `Iowan Old Style` + destaque estilo marca-texto |
| 079 | Stefan Zweifel | Minimalismo Técnico | Funcional | `#fff`/`#000` + `#fef4ad` | Tailwind + system fonts + <400 palavras |
| 080 | Sindre Sorhus | Ultra-Funcional / OSS | `0–1.5rem`, `22.5%` | Monocromático (opacidades) | Prova social numérica imediata ("64 apps...") |
| 081 | Gmunk | Direção Visual / Arte | `0px`, `100%` | Monocromático (`#000`/`#fff`) | `Neue Haas Grotesk` + WebGL/vídeo sem poluir paleta |
| 082 | Ash Thorp | Direção de Arte / Cinema | Mínimo | Dinâmico | Economia de 78 palavras deixando o reel falar |
| 083 | Buck | Empresa Criativa | `.25em`, `50%` | `#000`/`#fff` + `#196efa` | `Mabry` + mono com único acento `#196efa` |
| 084 | Ordinary Folk | Motion Design 2D | `0–120px`, `50%` | `#fff`/`#161616` + `#3898ec` | 83 palavras + micro-interações Framer em Webflow |
| 085 | Golden Wolf | Estúdio de Animação | `0px`, `.25rem`, pill | `#000`/`#fff` + `#e6ff00` | Acento `#e6ff00` criando identidade instantânea |
| 086 | Giant Ant | Estúdio de Animação | Token | Claro/Escuro (HSL) | `DM Sans` + `Poppins` com storytelling acolhedor |
| 087 | ManvsMachine | Design & Direction | `0px` | Cinzas quentes + `#0e1adf` | Cantos retos + `UniversusSans` transmitindo rigor |
| 088 | Tendril | Design & Animação | `0px`, `50%`, `4px` | `#000`/`#fff` + `#c3bbd7` | `HKGrotesque` + acento lilás `#c3bbd7` |
| 089 | Zeitguised | Arte & Simulação 3D | `0px`, `99px` | `#efece4` + `#00ff00`/`#7a00ff` | Estética de laboratório usando apenas fonte mono |
| 090 | Beeple | Arte 3D / VJ Loops | `0px`, `2px` | Escala cinza + `#ff40b9` | `Druk` + magenta `#ff40b9` + recursos gratuitos |
| 091 | Pieter Levels | Indie Maker | `3–16px`, `999px` | `#fff` + badges coloridos | Pragmatismo extremo com tipografia nativa |
| 092 | Marc Lou | Indie Hacker | `2–8px`, `var(--radius)` | Monocromático Geist | Métricas públicas de receita + estética Vercel |
| 093 | Dan Abramov | Engenheiro / Blog | `.25–.5rem`, `9999px` | `#fff`/`#1a1a1a` + `#d23669` | `Montserrat` + `Merriweather` com zero ruído |
| 094 | Kent C. Dodds | Educador Tech | Tokens (`sm` a `3xl`) | Tema claro/escuro | Arquitetura modular direcionando para cursos |
| 095 | Tania Rascia | Digital Garden | `4–16px`, `50%` | `#fff` + pastéis por tag | Tipografia variável + `three` sutil |
| 096 | Rhuan Bello | Front-End Dev BR | `0.5–2.5rem`, `50%` | `#13131f` + `#8257e6` | Estética dark-violeta direta com vídeo e SVG |
| 097 | Filipe Deschamps | Educador Tech BR | `2–10px`, `50%` | `#050506` + `#476af7` | Copy direta de alta conversão em 79 palavras |
| 098 | Estúdio Guto Requena | Arquitetura & Arte BR | `0–14px`, `9999px` | `#000`/`#fff` + `#ffd64f` | `GT Pressura Mono` + `canvas` e `video` sensorial |
| 099 | Wild | Estúdio Digital | `2–21px`, `50%` | Monocromático (`#1d1d1d`) | `Sneak` + `Jersey 10` + `webgl`/`canvas`/`video` |
| 100 | Willian Justen | Product Eng & Foto BR | Tokens (`--r-xs` a `2xl`) | `#0e0e10` + `#ff5f6d`/`#a78bfa` | `Bricolage` + `Unbounded` + `Three.js` + voz autêntica |
