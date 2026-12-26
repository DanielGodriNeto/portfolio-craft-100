# 100 Ideias Para Elevar Nossa Pesquisa, Engenharia Reversa e a Bíblia de Design Premium

> Foco 100% em **como pesquisar melhor, medir mais fundo, dissecar código real e construir uma Bíblia definitiva** antes de escrever qualquer linha do site.

---

## 1. Engenharia Reversa de DOM, Layout, Whitespace & Geometria (#001–#010)
- **#001** Medir a **proporção exata de whitespace** (% de pixels vazios vs. preenchidos) na 1ª dobra (`1440×900`) dos Top 20 sites via análise de `shot.png`.
- **#002** Extrair o **número exato de elementos visíveis** na 1ª dobra de cada site de elite (média de nós DOM acima da dobra).
- **#003** Mapear **razões de aspecto (`aspect-ratio`)** de todos os cards/imagens nos Top 20 (ex.: `396×520 = 0.761`, `455×570 = 0.798`).
- **#004** Calcular a **regra de concentricidade** real (`R_outer - R_inner == padding`) nos docks, cards e modais dos Top 10.
- **#005** Catalogar os **grids assimétricos** reais (colunas, `gap`, `gutter`, `clamp` de margem lateral) via `blueprint.json`.
- **#006** Medir a **altura total da página** vs. número de seções (ritmo vertical em `px` e `vh`).
- **#007** Extrair **z-index layering** (quantas camadas existem entre fundo, halos, conteúdo, dock, modais e cursor).
- **#008** Mapear **onde termina a dobra** (`y = 900px`) em cada referência: o que é cortado propositalmente para induzir scroll.
- **#009** Comparar **densidade de texto** (palavras por `1000px` de scroll) entre Creative Directors vs. Engenheiros.
- **#010** Criar um script que gera **wireframes ASCII/SVG automáticos** a partir do `blueprint.json` de qualquer site capturado.

## 2. Dissecação de Motion, Física, Shaders & Micro-Timing (`filmstrip.png`) (#011–#020)
- **#011** Capturar `replica.mjs capture` com `--action hover` nos cards dos Top 10 (não só `--action load`).
- **#012** Capturar `replica.mjs capture` com `--action scroll` para medir curvas reais de *scroll-scrub* e *lerp*.
- **#013** Capturar `replica.mjs capture` com `--action click` na abertura de case studies (ex.: `mthomaz.com` split-screen).
- **#014** Extrair **todas as curvas `cubic-bezier(...)`** e `linear(...)` dos Top 20 e agrupar por função (entrada, saída, hover, dock).
- **#015** Medir **delays de stagger** entre elementos irmãos (ex.: `60ms`, `120ms`, `160ms` no `mthomaz.com`).
- **#016** Catalogar **propriedades animadas** (quanto % usa só `transform`/`opacity`/`clip-path`/`filter` vs. layout).
- **#017** Baixar e dissecar os **shaders GLSL** (`vertex` + `fragment`) públicos de `lusion.co`, `igloo.inc` e `paveldogreat`.
- **#018** Medir a **duração exata de preloaders** nos Top 15 (quantos ms até liberar o scroll).
- **#019** Analisar **física de mola** (stiffness, damping, mass) em bibliotecas como Lenis e Framer Motion usadas nos Top 10.
- **#020** Criar um catálogo de **20 micro-animações** com `start`, `duration`, `easing` e `keyframes` prontos na Bíblia.

## 3. Ciência de Cor (OKLCH/APCA), Luz, Materiais & Glassmorfismo (#021–#030)
- **#021** Converter todas as paletas dos Top 20 para **OKLCH** para medir Luminosidade (`L`) e Croma (`C`) reais.
- **#022** Medir **contraste APCA** (não só WCAG) de textos principais, secundários e micro-rótulos nos Top 10.
- **#023** Extrair a **receita exata de halos radiais** (`.ambient__b1`/`.ambient__b2`: stops, opacidades, tamanhos em `vw`).
- **#024** Dissecção matemática de **bordas especulares** (`.glass__rim`: `linear-gradient(135deg, ...)`, `box-shadow` inset `0.5px`).
- **#025** Medir valores reais de `backdrop-filter: blur(...) saturate(...)` em docks e overlays que parecem vidro real.
- **#026** Mapear **transições de tema claro/escuro** (`theme-fade`): quais tokens mudam e em quantos `ms`.
- **#027** Medir **opacidade real de grain/noise** nos sites que usam textura (ex.: `0.02` vs `0.05`).
- **#028** Catalogar **cores de acento** dos Top 20 e calcular % da área da tela que o acento ocupa (regra dos 5–10%).
- **#029** Estudar **duotone e dessaturação** (`grayscale` vs cor plena no foco em `obys.agency`).
- **#030** Criar **matriz de contraste** para garantir legibilidade sobre canvas animado (`koi-ascii` / `Matrix`).

## 4. Tipografia Editorial, Escalas, Tracking & Alinhamento Óptico (#031–#040)
- **#031** Catalogar os **pareamentos de fontes** reais (Display + Serif + Sans + Mono) dos Top 30 sites.
- **#032** Medir a **razão de escala tipográfica** (`H1 / body`, `H2 / body`, `micro / body`) em `px` e `vw`.
- **#033** Extrair tabela de **`letter-spacing` negativo** em títulos grandes vs **positivo** em micro-rótulos uppercase.
- **#034** Medir **`line-height` exato** por faixa de tamanho (ex.: `0.88` em `150px`, `1.47` em `18px`).
- **#035** Analisar **quando usar itálico editorial** (`Newsreader`) vs **proibição de itálico em headers de IA**.
- **#036** Medir **largura máxima de linha (`ch`)** nos manifestos e descrições de case studies (ex.: `45–65ch`).
- **#037** Dissecção de **efeitos tipográficos**: *split-lines*, *mask-reveal*, *roll/slot* por letra (`lusion.co`) e *scramble*.
- **#038** Verificar **carregamento de fontes** (`woff2`, `preload`, `font-display`, fallback métrico) nos Top 10.
- **#039** Mapear **alinhamento óptico** (margens negativas em letras grandes como `T`, `A`, `V` ou ícones SVG).
- **#040** Criar **guia de piso tipográfico** (tamanhos mínimos seguros em desktop `1440px` e mobile `390px`).

## 5. Análise Profunda de Vídeo, Áudio, Storytelling & Case Studies (#041–#050)
- **#041** Capturar **case studies internos** (não só a home) de `mthomaz.com` (`gombessa`, `rolex`), `lusion.co` e `exoape.com`.
- **#042** Mapear a **estrutura narrativa** dos melhores case studies (abertura split-screen → capítulos → prova → *More projects*).
- **#043** Medir **duração e peso** dos vídeos em loop (`MP4`/`WebM`) usados nos Top 10.
- **#044** Analisar **como `igloo.inc` e `basement.studio` integram áudio** (Web Audio API, botão mute, UX não intrusiva).
- **#045** Extrair **padrões de rodapé *More projects*** (tipografia gigante atrás dos cards, contadores `01/04`).
- **#046** Analisar **overlays *About me*** (estrutura de 2–3 colunas, capacidades, links diretos, `dialog` acessível).
- **#047** Baixar legendas/transcrições de **10 vídeos de design critique** (com `yt-dlp` ou ferramenta dedicada) para extrair regras faladas.
- **#048** Mapear **como recrutadores técnicos leem case studies** (problema → restrição → arquitetura → métrica + limite).
- **#049** Catalogar **micro-copy** de CTAs e rótulos que soam humanos e confiantes (sem clichês de IA).
- **#050** Criar **template padrão de Case Study** na Bíblia para todos os projetos do Daniel.

## 6. Pirâmide de Pesquisa em Comunidades Vivas (`last30days`, Reddit, Codrops, Are.na, Awwwards) (#051–#060)
- **#051** Rodar `last30days` em **3 camadas** (vago → nichado por stack → específico por efeito) e cruzar fontes.
- **#052** Minerar **Codrops (`tympanus.net/codrops`)** pelos 15 tutoriais mais recentes de `ribbed glass`, `Lenis`, `GSAP` e `WebGL`.
- **#053** Minerar **Reddit (`r/web_design`, `r/Frontend`, `r/creativecoding`)** por threads de *"best portfolio you've ever seen"*.
- **#054** Minerar **Awwwards** filtrando por `Developer Award` (não só `Design`) para achar sites tecnicamente absurdos.
- **#055** Minerar **Godly.website** por tags `3D`, `Typography`, `Interactive` e `Minimal`.
- **#056** Minerar **Are.na** por canais de `editorial web design`, `brutalist web` e `kinetic typography`.
- **#057** Minerar **GitHub** por repos open-source de portfólios premiados para estudar estrutura de pastas e shaders.
- **#058** Cruzar **Pinterest** para moodboards de direção de arte japonesa contemporânea (*Shinjuku*, *sumi-e*, *editorial*).
- **#059** Verificar **quais portfólios de 2024–2026 envelheceram mal** e por quê (evitar modismos passageiros).
- **#060** Manter um **índice vivo de referências** com data de captura e status HTTP 200.

## 7. Anatomia "Caro vs. Amador" & Detecção de Tiques de IA (Anti-Slop) (#061–#070)
- **#061** Criar **comparativo visual lado a lado** (Print A: site caro vs. Print B: site amador) explicando 10 diferenças invisíveis.
- **#062** Listar os **20 tiques clássicos de código gerado por IA** (gradientes roxos, 3 cards iguais, métricas falsas, ícones genéricos).
- **#063** Documentar **erros fatais de crop de imagem** (rostos cortados, UI cortada, proporção errada).
- **#064** Documentar **por que formas geométricas simplórias em canvas parecem amadoras** vs. física/arte real (`koi-ascii`).
- **#065** Catalogar **exemplos reais de poluição visual** (telemetria demais, badges demais, bordas grossas).
- **#066** Definir **regras de contenção** (quando *tirar* um elemento deixa o site 2× mais caro).
- **#067** Auditar **tempo de carregamento percebido** (o que aparece nos primeiros `300ms`).
- **#068** Documentar **erros de scrollbar** (scrollbar nativa feia no dark mode vs. trilho integrado).
- **#069** Documentar **erros de responsividade** (horizontal scroll quebrado no mobile, texto encavalado).
- **#070** Criar **Scorecard Anti-Slop** com nota de 0 a 100 para reprovar qualquer protótipo fraco antes de mostrar ao usuário.

## 8. Engenharia Reversa de Interações, 8 Estados & Comportamento Mobile (#071–#080)
- **#071** Mapear os **8 estados obrigatórios** de todo componente interativo (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`, `success`).
- **#072** Testar como os Top 10 adaptam **scroll horizontal** no mobile (`390×844`): snap, swipe ou coluna vertical?
- **#073** Testar como os Top 10 adaptam **docks flutuantes** no mobile sem cobrir conteúdo.
- **#074** Medir **áreas de toque mínimas** (`44×44px`) nos botões dos Top 10 em mobile.
- **#075** Dissecção de **cursores customizados**: quando usar texto (`[View]`), quando usar ponto, e quando manter o ponteiro nativo (`mthomaz.com`).
- **#076** Mapear **comportamento de teclado** (`Tab`, `Enter`, `Esc`, setas) nos modais e galerias dos Top 10.
- **#077** Medir **degradação em `prefers-reduced-motion: reduce`** nos Top 10.
- **#078** Testar **performance em CPU throttled (4×)** para garantir 60fps sem travar laptop.
- **#079** Documentar **gestos de trackpad** (`wheel` horizontal nativo vs. `deltaY`).
- **#080** Criar **matriz de testes interativos** para os 10 subagentes auditores.

## 9. Auditoria Profunda dos Ativos Reais do Daniel (`koi-ascii` + Repos + Capturas HD) (#081–#090)
- **#081** Ler **todas as 665 linhas** de `C:\Users\Mancato\Documents\Github\koi-ascii\index.html` e extrair a física real das carpas.
- **#082** Inventariar **todos os repositórios públicos** do Daniel no GitHub (`godri`, `pulsehook-api`, `minecraft-agent`, `overreact`, `Godri-Culling`, `HackerRank-SQL-Basic`, `TAU-Introduction-to-Playwright`).
- **#083** Extrair **métricas reais + limites honestos** de cada repositório (sem inventar 1 número).
- **#084** Capturar **screenshots HD novos e limpos** (na proporção exata `455×570` / `396×520`) de cada projeto rodando ou de seus diagramas/UIs reais.
- **#085** Verificar **direitos e licenças** de qualquer fonte ou biblioteca externa antes de usar.
- **#086** Definir a **identidade verbal** do Daniel (tom direto, engenharia com rigor, zero hype vazio).
- **#087** Mapear **links reais** (GitHub, LinkedIn, Email, CV) e validar HTTP 200 em todos.
- **#088** Decidir **onde o `koi-ascii` brilha sem poluir** (ex.: case study interativo dedicado ou camada sutil opcional).
- **#089** Decidir **como integrar Japão + Matrix + Neo** com sofisticação editorial (sem clichê neon barato).
- **#090** Criar **dossier de ativos** com caminho, resolução e `aspect-ratio` de cada imagem/vídeo.

## 10. Arquitetura da Bíblia, Datasets Estruturados & Sistema de QA/Veto (#091–#100)
- **#091** Consolidar tudo em uma **Bíblia única estruturada** (`BIBLIA-DESIGN-ELITE.md`) com índice navegável.
- **#092** Exportar **tokens em JSON** (`tokens-baseline.json`) prontos para consumo direto no código futuro.
- **#093** Versionar **prints e filmstrips** organizados por site e estado (`load`, `hover`, `scroll`, `case`).
- **#094** Manter **`projeto-graph/INDEX.md`** sempre atualizado como memória viva do projeto.
- **#095** Criar **script validador automático** que checa se uma página viola qualquer regra de `PROIBICOES-DE-DESIGN.md`.
- **#096** Definir **gate numérico obrigatório** no `replica.mjs compare` (`layout ≥ 95`, `style ≥ 95`, `pixels ≥ 85`, `motion ≥ 90`).
- **#097** Padronizar o **relatório dos 10 subagentes caça-bugs** (PASS/FAIL por item com screenshot de prova).
- **#098** Criar **regra de veto**: se 1 subagente achar imagem cortada, 404 ou erro de console, a entrega é bloqueada.
- **#099** Documentar **lições aprendidas** dos erros das versões anteriores para nunca repetir.
- **#100** Empacotar todo esse pipeline na skill `portfolio-craft-audit` para reutilização futura.
