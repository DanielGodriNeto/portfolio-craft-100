# Lote 02 — Design Engineers & Micro-interactions (#011 a #020)

---

### #011 — Rauno Freiberg (https://rauno.me)

1. **Arquétipo & O que o torna especial:** Design Engineer de referência (Vercel / Devouring Details); transforma a página inicial em um laboratório tátil de experimentos de UI, com foco absoluto em física de interação e minimalismo extremo.
2. **Geometria & Border-Radius (px):** `12px` para containers principais, `9999px` / `50%` para pílulas e avatares, `16px 80px 16px 80px` para formas assimétricas específicas e `0` em divisores.
3. **Tempo de Leitura & Varredura:** 52 palavras (~16s de leitura, ~6s de varredura). Copy ultra-enxuto; o portfólio comunica pela demonstração visual e interativa, não por parágrafos.
4. **Paleta & Porquê das Cores:** Fundo `#fafafa` com texto `#000` e `#fff`, acento vibrante `#ff484c` e tokens HSL semânticos (`hsl(206 100% 50.0%)`, `hsl(151 55.0% 41.5%)`, `hsl(39 100% 57.0%)`). O contraste neutro-claro serve de palco limpo para que vídeos e protótipos coloridos tenham protagonismo.
5. **Tipografia & Hierarquia:** `var(--fonts-body)` combinada com `JetBrains Mono` para metadados técnicos e `Georgia, serif` para contrastes editoriais pontuais.
6. **Scroll, Motion & Interatividade:** Next.js com `video` e `svg` integrados; micro-interações responsivas ao ponteiro, transições de estado baseadas em mola e reprodução contínua de demos sem chrome pesado.
7. **O "Detalhe Relógio Fino":** Uso de `16px 80px 16px 80px` e variáveis `--radii-round` para criar superfícies orgânicas que respondem ao hover/foco com precisão sub-pixel.

---

### #012 — Emil Kowalski (https://emilkowal.ski)

1. **Arquétipo & O que o torna especial:** Design Engineer criador do Sonner e Vaul; referência em animação de interface e polimento de componentes, com foco em clareza editorial e demonstrações práticas.
2. **Geometria & Border-Radius (px):** Escala granular em px e rem: `4px`, `5px`, `6px`, `10px`, `14px`, `16px`, `22px`, `24px`, `32px`, `36px`, `.25rem`, `.375rem`, `.5rem`, `1rem` e `9999px` para pílulas.
3. **Tempo de Leitura & Varredura:** 189 palavras (~57s de leitura, ~23s de varredura). Estrutura direta de bio + lista de ensaios e projetos.
4. **Paleta & Porquê das Cores:** Superfície `#f8f8f8` / `#fff`, tinta `#0b0b09` / `#000`, cinzas `#989898` e `#d6d6d6`, e camadas translúcidas `rgba(0,0,0,.02)` a `rgba(0,0,0,.08)`. A ausência de cores saturadas reforça a sobriedade tipográfica e o foco no texto.
5. **Tipografia & Hierarquia:** Família customizada `Sans` pareada com `Mono` e `serifInline` / `Serif` para destacar termos-chave e citações dentro do fluxo de leitura.
6. **Scroll, Motion & Interatividade:** Next.js com `svg`; transições suaves de hover com opacidades sutis (`rgba(0,0,0,.04)`), sem distrações durante a leitura de artigos técnicos.
7. **O "Detalhe Relógio Fino":** O pareamento de `serifInline` dentro de blocos `Sans` cria ênfase editorial instantânea sem quebrar o ritmo vertical da linha.

---

### #013 — Paco Coursey (https://paco.me)

1. **Arquétipo & O que o torna especial:** Webmaster na Linear; referência em interfaces de alta densidade, velocidade percebida e estética monocromática atemporal.
2. **Geometria & Border-Radius (px):** `2px`, `3px`, `6px`, `12px`, `20px`, `50%` e tokens dinâmicos (`var(--radius)`, `calc(var(--radius) + 4px)`, `var(--cw-radius)`).
3. **Tempo de Leitura & Varredura:** 201 palavras (~60s de leitura, ~24s de varredura). Apresentação concisa com links diretos para escritos e experimentos.
4. **Paleta & Porquê das Cores:** Monocromático estrito: `#fcfcfc` / `#f9f9f9` / `#fff` no claro, `#000` e transparências `#0000001a`, `#00000026`, `#ffffff1a`, além de `#00f` pontual. A paleta quase acromática elimina ruído visual e valoriza espaçamento e contraste.
5. **Tipografia & Hierarquia:** `Inter` e `Sohne` como base sans-serif, `Newsreader` (`--font-serif`) para voz editorial e `ui-monospace` (`SFMono-Regular`, `Consolas`, `Menlo`) para índices e datas.
6. **Scroll, Motion & Interatividade:** Next.js com `svg` e marcadores de scroll customizados (`--scroll-marker-width`, `--scrollbar-size`); navegação instantânea e feedback discreto.
7. **O "Detalhe Relógio Fino":** Uso de `calc(var(--radius) + 4px)` para manter concentricidade perfeita entre containers externos e elementos internos.

---

### #014 — Jakub Krehel (https://jakub.kr)

1. **Arquétipo & O que o torna especial:** Founding Design Engineer na Interfere; combina engenharia de front-end com experimentos visuais em Canvas e tipografia expressiva.
2. **Geometria & Border-Radius (px):** `1px`, `4px`, `10px`, `15px`, `20px`, `22px`, `.25rem`, `.375rem`, `1rem`, `.13em`, `2147483647px` (pill máximo) e tokens `var(--radius-xs)` até `var(--radius-4xl)`.
3. **Tempo de Leitura & Varredura:** 219 palavras (~66s de leitura, ~26s de varredura).
4. **Paleta & Porquê das Cores:** Base `#fff` / `#fcfcfc` com `#000` e transparências (`#0000000d`, `#00000014`, `#0000001a`), contrastada por acentos elétricos `#008fff`, `#fb2c36` e `#e40014` para sinalizar estados ativos e interações.
5. **Tipografia & Hierarquia:** `Inter`, `Open Runde` e serifas editoriais (`Libre Baskerville`, `Heldane`) com fallbacks métricos ajustados para evitar layout shift.
6. **Scroll, Motion & Interatividade:** Next.js com `canvas` e `svg`; renderização interativa em canvas integrada ao fluxo de página sem comprometer a legibilidade.
7. **O "Detalhe Relógio Fino":** Uso de fontes com `Fallback` métrico explícito (`heldane Fallback`, `libreBaskerville Fallback`) garantindo CLS zero no carregamento.

---

### #015 — Benji Taylor (https://benji.org)

1. **Arquétipo & O que o torna especial:** Design Engineer em Los Angeles; une estética editorial quente com experimentos 3D em Three.js e micro-interações táteis.
2. **Geometria & Border-Radius (px):** `2px`, `3px`, `4px`, `6px`, `8px`, `100px`, `999px`, `50%`, `.125rem` a `1.25rem` e `calc(var(--en-h)/2)` para pílulas proporcionais à altura.
3. **Tempo de Leitura & Varredura:** 136 palavras (~41s de leitura, ~16s de varredura).
4. **Paleta & Porquê das Cores:** Fundo quente `#ecebe7` / `#fdfdfc`, texto `#111` / `#4a494a` e acento azul `#1668ff`. O tom off-white/papel reduz fadiga visual e dá calor humano à interface técnica.
5. **Tipografia & Hierarquia:** `Inter`, `Newsreader`, `Regola` e a fonte proprietária `benjiScript` para assinatura e toques pessoais.
6. **Scroll, Motion & Interatividade:** Next.js com `three` (Three.js) e `svg`; objetos 3D interativos e transições fluidas integradas ao layout editorial.
7. **O "Detalhe Relógio Fino":** A fórmula `calc(var(--en-h)/2)` que calcula o border-radius dinamicamente a partir da altura do componente.

---

### #016 — Pedro Duarte (https://ped.ro)

1. **Arquétipo & O que o torna especial:** Criador de sistemas de design (Radix UI / Raycast); portfólio focado em clareza estrutural, tokens de design e demonstrações em vídeo.
2. **Geometria & Border-Radius (px):** Sistema de tokens completo (`var(--radius-1)` a `var(--radius-6)`), `max(var(--radius-*, var(--radius-full)))`, `calc(var(--card-border-radius) - var(--card-border-width))` e `--inset-border-radius-calc`.
3. **Tempo de Leitura & Varredura:** 213 palavras (~64s de leitura, ~26s de varredura).
4. **Paleta & Porquê das Cores:** Superfícies `#fffcfc` / `#fffcfd`, texto `#21201c`, e acentos vivos `#0090ff`, `#00a2c7`, `#ffe629`, `#ffc53d`, `#e54d2e`, `#e5484d` (escala Radix).
5. **Tipografia & Hierarquia:** `Editorial New` (`--font-editorial-new`) para títulos expressivos, pareada com `system-ui` / `Segoe UI` / `Roboto` no corpo e `Menlo`/`Consolas` para código.
6. **Scroll, Motion & Interatividade:** Next.js com `video` e `svg`; cards com bordas e raios calculados dinamicamente e vídeos curtos de produto.
7. **O "Detalhe Relógio Fino":** Subtração exata da largura da borda no raio interno (`calc(var(--card-border-radius) - var(--card-border-width))`) para encaixe geométrico perfeito.

---

### #017 — Shu Ding (https://shud.in)

1. **Arquétipo & O que o torna especial:** Engenheiro na Vercel (criador de Nextra, SWR); portfólio minimalista com forte identidade tipográfica bilíngue/editorial e precisão matemática.
2. **Geometria & Border-Radius (px):** Ultra-contido: `0`, `.25rem` e tokens `var(--radius-xs)` a `var(--radius-lg)`.
3. **Tempo de Leitura & Varredura:** 104 palavras (~31s de leitura, ~12s de varredura).
4. **Paleta & Porquê das Cores:** Papel `#fdfcfa` / `#fefefe`, texto `#6b6c69`, bordas `#e5e7eb` e acentos pontuais `#00804f` (verde), `#bf000f` (vermelho) e `#155dfc` (azul).
5. **Tipografia & Hierarquia:** `Kyoto` / `KyotoLatin`, famílias `sansCore`/`serifCore`/`monoCore` e suporte nativo a `KaTeX` para notação matemática.
6. **Scroll, Motion & Interatividade:** Next.js enxuto; foco em tipografia, links diretos e carregamento instantâneo sem peso de scripts de animação.
7. **O "Detalhe Relógio Fino":** Inclusão de fontes `KaTeX` e `KyotoLatin` otimizadas para renderizar fórmulas e texto editorial no mesmo nível de acabamento.

---

### #018 — Josh W. Comeau (https://www.joshwcomeau.com)

1. **Arquétipo & O que o torna especial:** Referência máxima em educação interativa de front-end; o portfólio funciona como uma vitrine lúdica com micro-interações, sons e widgets didáticos.
2. **Geometria & Border-Radius (px):** `2px`, `3px`, `4px`, `6px`, `8px`, `10px`, `12px`, `24px`, `32px`, `100px`, `1000px`, `50%`, `50% 50% 0 0` e `3px 3px 5px 5px`.
3. **Tempo de Leitura & Varredura:** 1045 palavras (~314s de leitura, ~125s de varredura). Página inicial rica em artigos em destaque, categorias e blocos interativos.
4. **Paleta & Porquê das Cores:** Contraste alto `#0d0f12` / `#454d54` e `#fff` / `#e8f1fc`, com acentos vibrantes `#4242fa` / `#43f`, `#ffd500`, `#c20544` e `#ff9d00` para guiar atenção e feedback lúdico.
5. **Tipografia & Hierarquia:** `Wotfard` para corpo e títulos amigáveis, `Cartograph CF` para código e `Sriracha` para anotações manuscritas.
6. **Scroll, Motion & Interatividade:** Next.js com `svg`; animações baseadas em física de mola, efeitos de hover expressivos e componentes interativos embutidos.
7. **O "Detalhe Relógio Fino":** O uso de raios assimétricos como `3px 3px 5px 5px` e `50% 50% 0 0` para dar personalidade tátil a botões e ilustrações SVG.

---

### #019 — Delba de Oliveira (https://delba.dev)

1. **Arquétipo & O que o torna especial:** Developer Experience & Design Engineer (Vercel); combina estética limpa do ecossistema Geist com tipografia pixelada e demos em vídeo.
2. **Geometria & Border-Radius (px):** `0`, `.3125rem`, `.375rem`, `var(--radius-md)` e `3.40282e38px` (valor máximo de float para pill).
3. **Tempo de Leitura & Varredura:** 225 palavras (~68s de leitura, ~27s de varredura).
4. **Paleta & Porquê das Cores:** Modo claro/escuro bem definido (`#ffffff`, `#f7f7f7`, `#f0f0f0` vs `#121212`, `#181818`, `#191919`), texto `#393a34` e acentos `#4d9375`, `#1c6b48` e `#296aa3`.
5. **Tipografia & Hierarquia:** Família `GeistSans` e `GeistMono` combinadas com variantes `GeistPixelSquare`, `GeistPixelGrid` e `GeistPixelCircle` para títulos e detalhes gráficos.
6. **Scroll, Motion & Interatividade:** Next.js com `video`; transições suaves entre seções e prévias em vídeo de projetos e palestras.
7. **O "Detalhe Relógio Fino":** Uso criativo das fontes `GeistPixel*` como elemento de design geométrico sem depender de imagens pesadas.

---

### #020 — Raphael Salaja (https://raphaelsalaja.com) *(Substituiu https://marianacastilho.com, fora do ar por falha de DNS)*

1. **Arquétipo & O que o torna especial:** Design Engineer focado em micro-interações e componentes de alta precisão; portfólio estruturado como catálogo interativo de detalhes de UI.
2. **Geometria & Border-Radius (px):** `2px`, `3px`, `4px`, `5px`, `6px`, `7px`, `8px`, `9px`, `10px`, `12px`, `14px`, `16px`, `16.64px`, `62px`, `100px`, `999px`, `50%` e `.375rem`.
3. **Tempo de Leitura & Varredura:** 561 palavras (~168s de leitura, ~67s de varredura).
4. **Paleta & Porquê das Cores:** Monocromático refinado com `#fff`, `#f5f5f5`, `#e0e0e0`, `#000` e camadas de opacidade (`#00000005` a `#0000001a`, `#fff3`, `#fff9`) para criar profundidade por elevação e vidro sutil.
5. **Tipografia & Hierarquia:** `allo` como fonte principal pareada com `Roboto Mono` para rótulos técnicos, datas e metadados.
6. **Scroll, Motion & Interatividade:** Next.js com `svg`; micro-interações responsivas, estados de hover em camadas e foco em fluidez de componentes.
7. **O "Detalhe Relógio Fino":** Escala de opacidade em incrementos mínimos (`#00000005`, `#00000008`, `#0000000a`, `#0000000f`) para definir bordas e superfícies quase imperceptíveis.
