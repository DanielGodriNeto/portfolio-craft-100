# 100 Ideias Concretas Para Elevar o Portfólio ao Nível Elite

> Escolha quais ideias aprova (por número ou categoria) antes de iniciarmos o Estágio A.

## 1. Abertura, Intro & Primeiros 3s (#001–#010)
- **#001** Preloader flash de 15–30 frames reais dos projetos em `#141414` (estilo `mthomaz.com`).
- **#002** Contador numérico `000 → 100` em `Geist` / `JetBrains Mono` no canto inferior esquerdo (estilo `lusion.co`).
- **#003** Abertura em cortina `clip-path: inset(0 0 100% 0)` com `cubic-bezier(0.22, 1, 0.36, 1)`.
- **#004** Entrada da bio com `filter: blur(9px) → blur(0px)` + `translateY(10px) → 0` em `920ms`.
- **#005** Entrada dos cards com `rotate(-4.5deg) scale(0.7)` → `scale(1)` + `clip-path` vertical (`mthomaz.com`).
- **#006** Selo *hanko* japonês `鯉` minimalista que assenta no topo esquerdo após o preloader.
- **#007** Sem bloqueio de scroll após `1.8s` — usuário nunca fica preso em splash screen lento.
- **#008** Preload explícito das 3 primeiras imagens da dobra inicial (`<link rel="preload">`).
- **#009** Transição sem FOUC (fundo `#dededa` ou `#141414` já aplicado no `<html>` antes do JS).
- **#010** Opção de pular intro com 1 clique ou tecla `Space`/`Esc`.

## 2. Direção de Arte, Luz, Textura & Atmosfera (#011–#020)
- **#011** Halos radiais ambientes (`.ambient__b1` e `.ambient__b2`) respirando lentamente.
- **#012** Alternância suave Claro (`#dededa` papel editorial) ↔ Escuro (`#141414` carvão profundo).
- **#013** Grain fotográfico sutil (`opacity: 0.03`) sobre toda a tela para tirar o aspecto "plástico digital".
- **#014** Acento cirúrgico único por tema (`#c49482` / `#e8412c` no claro; `#00ff66` opcional no modo Matrix).
- **#015** Zero gradientes roxo-azul ou neon barato.
- **#016** Bordas sub-pixel `0.5px` / `1px` translúcidas (`rgba(255,255,255,0.12)`).
- **#017** Sombras multicamadas suaves no dock (`0 12px 40px rgba(0,0,0,0.28)`).
- **#018** Contraste mínimo WCAG AA (`≥ 4.5:1`) em todos os textos sobre fundo.
- **#019** Modo P&B esmaecido nos cards inativos, acendendo cor plena apenas no foco (`obys.agency`).
- **#020** Vinheta sutil nas bordas da viewport no modo escuro.

## 3. Dock Glassmórfico & Navegação (#021–#030)
- **#021** Dock central flutuante `999px` com refração real (`backdrop-filter: blur(20px) saturate(180%)`).
- **#022** Borda especular dupla (`.glass__rim--a` e `.glass__rim--b`) com gradiente `135deg` + inset `0.5px` branco.
- **#023** Pílula ativa deslizante (`.dock__pill`) que se move suavemente entre `Work`, `About me` e `Email`.
- **#024** Botão contextual `× Close project` que surge no dock apenas quando um case está aberto.
- **#025** Micro-ícones SVG nítidos (`24×24`, `20×20`, `19×19`) com `drop-shadow` sutil.
- **#026** Botão `Connect` no canto direito expandindo `GitHub`, `LinkedIn` e `Email` inline sem poluir.
- **#027** Toggle de tema claro/escuro com ícone bipartido (`50%` branco / `50%` transparente).
- **#028** Relógio ao vivo discreto (`Curitiba BRT`) no header secundário.
- **#029** Atalhos de teclado (`Esc` fecha case/modal, `←`/`→` navega projetos, `T` alterna tema).
- **#030** Dock responsivo no mobile que não tampa o conteúdo principal.

## 4. Tipografia Editorial & Micro-Detalhes (#031–#040)
- **#031** Pareamento `Geist` (UI/manifesto) + `Bebas Neue` (títulos monumentais) + `Newsreader` (itálico editorial).
- **#032** Manifesto centralizado de 3 linhas (`18/26.5px`, `letter-spacing: -0.3px`) — leitura em <5s.
- **#033** Rótulos de projeto em `11/16px Geist 500 uppercase` com `letter-spacing: 0.4px` acima da imagem.
- **#034** Efeito roll/slot tipográfico no hover do título do card (2 `<span>` empilhados).
- **#035** Títulos de case study em escala monumental (`clamp(4rem, 11vw, 9.5rem)`).
- **#036** Numerais fantasma (`/01`, `/02`, `/03`) com baixa opacidade nos capítulos.
- **#037** Zero micro-texto ilegível (<`11px`).
- **#038** `font-display: swap` para evitar texto invisível no carregamento.
- **#039** Tracking negativo calibrado nos títulos grandes (`-0.03em`).
- **#040** Alinhamento óptico entre ícone da marca e texto (`Daniel Godri`).

## 5. Scroll Cinematográfico, Inércia & Scrollbar (#041–#050)
- **#041** Conversão de `wheel` vertical em translação horizontal suave (`lerp 0.085`) na home.
- **#042** Scrollbar customizada (`::-webkit-scrollbar` fina + trilho lateral com progresso `01/06`).
- **#043** Arraste por toque/mouse (*drag-to-scroll*) na esteira horizontal.
- **#044** Inclinação/skew sutil (`±1.5deg`) proporcional à velocidade do scroll (`lusion.co`).
- **#045** Barra de progresso mínima (`2px`) no topo ou rodapé da esteira.
- **#046** Scroll suave (`Lenis`) nos case studies verticais longos.
- **#047** Scrub horizontal no texto gigante de fundo (`More projects`).
- **#048** Snap suave opcional ao soltar o drag no mobile.
- **#049** Preservação da posição de scroll ao fechar um case study.
- **#050** Zero `scroll-jacking` agressivo que trave o usuário.

## 6. Showcases, Imagens, Vídeos & Vidro Canelado (#051–#060)
- **#051** Cards verticais `396×520px` com `gap: 8px` e cantos retos editoriais (`0px`) na home.
- **#052** Imagens reais de cada projeto capturadas em alta resolução (zero placeholder genérico).
- **#053** Zoom sutil de repouso (`scale(1.15)`) que assenta para `scale(1.0)` no hover.
- **#054** Efeito **vidro canelado (*ribbed glass*)** interativo ao cursor nos showcases principais.
- **#055** Vídeos curtos em loop (`muted playsinline`) ou animações reais para projetos como `Godri Browser` e `koi-ascii`.
- **#056** `width` e `height` explícitos em todas as `<img>` (`CLS = 0`).
- **#057** Fallback elegante caso alguma mídia demore a carregar.
- **#058** Cursor customizado discreto `[VIEW CASE]` apenas sobre os cards clicáveis.
- **#059** Pré-carregamento da imagem do próximo card ao passar o mouse.
- **#060** Enquadramento `object-position` calibrado manualmente por imagem (zero corte estranho).

## 7. Case Studies Split-Screen & Storytelling (#061–#070)
- **#061** Abertura em **split-screen assimétrico** (resumo + métricas à esquerda, mídia em sangria à direita).
- **#062** Capítulos numerados (`/01 Context`, `/02 Architecture`, `/03 Measured Limits`).
- **#063** Métricas reais do Daniel (`71/100`, `113.4×`, `76.8×`, `1.90×`, `1,600+ tests`) sempre com limites explícitos.
- **#064** Botão direto para o repositório GitHub e demo ao vivo (quando houver).
- **#065** Rodapé *More projects* com 3 cards e o nome gigante do projeto passando **atrás** deles.
- **#066** Navegação direta `Previous / Next Case` sem precisar voltar à home.
- **#067** Transição de entrada/saída do case com `clip-path` + `opacity` em `500ms`.
- **#068** URL hash limpa (`#/work/godri-browser`) permitindo compartilhar link direto de um projeto.
- **#069** Botão `Copy Link` discreto dentro do case study.
- **#070** Bloco de stack técnica com tags limpas (`Rust`, `FastAPI`, `PostgreSQL 16`, `Playwright`).

## 8. Integração Real Koi ASCII + Japão + Matrix (#071–#080)
- **#071** Integrar o motor **real** de `C:\Users\Mancato\Documents\Github\koi-ascii\index.html` (não versão simplificada).
- **#072** Deixar o lago `koi-ascii` como **case study interativo jogável** ou camada sutil ativável sem poluir a home `mthomaz`.
- **#073** Modo **Matrix** como easter egg / tema alternativo completo (Katakana + `#00ff66` + carpas neon).
- **#074** Selo japonês `鯉` (Koi) usado como assinatura minimalista de marca.
- **#075** Clique na água do lago joga comida e atrai o cardume com física real de cardume.
- **#076** Pétalas de sakura caindo em velocidade baixa apenas no modo Koi.
- **#077** Efeito CRT scanline opcional e sutil no modo Matrix.
- **#078** Presets de carpa (`Kohaku`, `Ogon`, `Showa`, `Neon`, `Jade`) acessíveis no showcase do `koi-ascii`.
- **#079** Pause automático do canvas quando a aba estiver oculta (`document.hidden`) para economizar CPU.
- **#080** Botão de exportar frame ASCII ou screenshot direto do showcase `koi-ascii`.

## 9. Micro-interações, Som Sutil & Easter Eggs (#081–#090)
- **#081** Áudio ambiente/tátil opcional via Web Audio API (`Sound: Off` por padrão, estilo `igloo.inc`).
- **#082** Clique suave mecânico (estilo obturador/relógio) ao alternar tema ou abrir case.
- **#083** Scramble rápido de caracteres nos subtítulos ao entrar na viewport (`lusion.co`).
- **#084** Indicador de disponibilidade pulsante (`● Available for internships`).
- **#085** Cópia de email com 1 clique + toast discreto `"Email copied"`.
- **#086** Terminal oculto ativável por `/` ou botão no dock para devs curiosos.
- **#087** Konami code ou comando `matrix` no terminal ativando chuva Katakana.
- **#088** Micro-feedback magnético sutil (`±3px`) nos botões do dock.
- **#089** Transição de favicon dinâmica entre tema claro e escuro.
- **#090** Assinatura limpa no console do DevTools para recrutadores técnicos que abrirem F12.

## 10. Prova para Recrutadores, Performance & QA 10 Subagentes (#091–#100)
- **#091** Entendimento imediato em **<10s** de quem é o Daniel, o que constrói e onde clicar.
- **#092** Link direto para CV / LinkedIn / GitHub visível em 1 clique no `Connect` e `About me`.
- **#093** Zero jargão vazio; cada projeto tem problema → arquitetura → resultado medido → limite.
- **#094** Lighthouse Performance ≥ 90 e Acessibilidade ≥ 95.
- **#095** `0` erros no console JS e `0` requisições `404`.
- **#096** `replica.mjs compare` aprovado no Estágio A (`layout ≥ 95`, `style ≥ 95`, `motion ≥ 90`).
- **#097** Auditoria completa pelos **10 subagentes críticos** (desktop `1440×900` + mobile `390×844`).
- **#098** Verificação visual de 100% das imagens (zero imagem faltando ou cortada errada).
- **#099** Teste de teclado completo (`Tab`, `Enter`, `Esc`) em todos os controles.
- **#100** Deploy estático limpo (sem build complexo) pronto para GitHub Pages / Cloudflare Pages.
