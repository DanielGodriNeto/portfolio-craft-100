# Frente 07: Anatomia "Caro vs. Amador" & Detecção de Tiques de IA (Anti-Slop) (`#061`–`#070`)

Documento de referência técnica para diagnosticar, prevenir e reprovar estética amadora ou gerada por IA ("AI slop") antes de qualquer entrega.

---

## `#061` — Comparativo Visual Lado a Lado: Site Caro vs. Site Amador (10 Diferenças Invisíveis)

Mesmo sem mudar a paleta ou o conteúdo, um site "caro" (nível Linear, Stripe, Vercel, Rauno) se separa de um site "amador" por decisões estruturais quase invisíveis ao olho destreinado:

| # | Dimensão | Print A — Site Caro | Print B — Site Amador |
| :--- | :--- | :--- | :--- |
| 1 | **Hierarquia tipográfica** | Máximo 2 famílias, contraste claro de peso (`600`/`400`), `letter-spacing` negativo em display (`-0.025em`) e positivo em labels (`+0.06em`). | 3+ fontes ou `Inter` em tudo com pesos próximos (`500` vs `400`), títulos sem tracking ajustado. |
| 2 | **Ritmo de espaçamento** | Escala fixa (4/8/16/24/48/96px); respiro generoso entre seções, densidade controlada dentro dos blocos. | Padding arbitrário (`15px`, `22px`), seções coladas ou vazios gigantes sem propósito. |
| 3 | **Bordas e divisórias** | Hairlines sutis (`1px solid rgba(255,255,255,0.08)` no dark, `rgba(0,0,0,0.07)` no light) ou separação apenas por fundo/espaço. | Bordas grossas (`2px`), alto contraste (`#444` no dark), caixas dentro de caixas. |
| 4 | **Superfícies e elevação** | Camadas tonais discretas (diferença de 3–5% de luminância), sombras suaves multicamada. | Sombras pretas duras (`0 10px 30px #000`) ou glassmorphism genérico com `blur` exagerado. |
| 5 | **Alinhamento óptico** | Ícones, badges e texto alinhados pela linha de base ou centro óptico (ex.: ícone `1px` deslocado para parecer centrado). | Alinhamento matemático cego que deixa setas e ícones visualmente tortos. |
| 6 | **Tratamento de números** | `font-variant-numeric: tabular-nums` em métricas, tabelas, preços e contadores. | Números proporcionais que "dançam" horizontalmente ao atualizar. |
| 7 | **Estados interativos** | Transições curtas (`120–180ms`, `cubic-bezier(0.2, 0, 0, 1)`), `focus-visible` nítido, feedback imediato no `:active`. | Sem `:active`, `:focus` removido com `outline: none`, ou animações lentas (`500ms ease`). |
| 8 | **Densidade de informação** | Cada bloco responde a uma pergunta; secundário vai para tooltip, drawer ou linha de apoio. | Tudo exposto ao mesmo tempo: subtítulo longo, 4 badges, 2 CTAs e telemetria no mesmo card. |
| 9 | **Coerência de mídia** | Prints, ilustrações e canvas compartilham iluminação, proporção e paleta do sistema. | Screenshots com fundo branco coladas em tema dark, proporções mistas e recortes aleatórios. |
| 10 | **Acabamento de borda (Edge cases)** | Scrollbar integrada, zero overflow horizontal, `text-wrap: balance` em títulos, fallback de imagem. | Scrollbar branca nativa no dark mode, palavras quebradas no meio, scroll horizontal no mobile. |

---

## `#062` — Os 20 Tiques Clássicos de Código Gerado por IA

Lista de verificação rápida. Se 3 ou mais aparecerem juntos, o protótipo está com cara de template gerado por IA:

1. **Gradiente roxo-azul padrão** (`#6366f1` → `#a855f7` / `#3b82f6`) em hero, botões e textos com `bg-clip-text`.
2. **Hero centralizado + 3 cards iguais** em grid 3×1 com ícone no topo, título curto e 2 linhas de texto.
3. **Glassmorphism genérico** (`bg-white/5 backdrop-blur-md border-white/10`) aplicado em qualquer container sem hierarquia.
4. **Métricas inventadas no hero** ("99.9% Uptime", "10x Faster", "50k+ Users") sem fonte ou contexto real.
5. **Ícones genéricos de Lucide em caixas coloridas** (ex.: `Sparkles`, `Zap`, `Rocket`, `Shield`) repetidos em todo card.
6. **Uso excessivo de `Sparkles` (✨) e emojis** em títulos, botões e badges de "AI-Powered".
7. **Textos placeholder corporativos vazios** ("Elevate your workflow", "Next-generation platform", "Seamless integration").
8. **Fonte `Inter` ou `Poppins` sem ajuste de tracking/leading** em todo o documento.
9. **Badges em excesso** ("NEW", "BETA", "PRO", "AI") empilhados acima de títulos.
10. **Botões com brilho/glow neon exagerado** (`shadow-[0_0_30px_rgba(139,92,246,0.5)]`) no estado default.
11. **Dark mode "preto azulado genérico"** (`#0f172a` / `slate-900` + `slate-800`) sem contraste pensado.
12. **Animações de entrada em tudo** (`fade-in-up` com `delay` sequencial em cada parágrafo e card, atrasando a leitura).
13. **Avatares ou depoimentos fictícios** ("Sarah J., CTO at TechCorp") com fotos genéricas.
14. **Gráficos decorativos falsos** (SVG estático de linha subindo ou barras aleatórias sem eixo nem dado real).
15. **Seção de FAQ em accordion genérico** com perguntas óbvias e respostas de 4 linhas idênticas.
16. **Footer gigante de 4 colunas** cheio de links mortos (`#`) para simular produto grande.
17. **Bordas arredondadas uniformes demais** (`rounded-2xl` em absolutamente tudo: cards, inputs, badges, imagens).
18. **Hover que só dá `scale-105`** em cards inteiros, causando tremor de layout ou sensação de brinquedo.
19. **Falta de estados reais** (sem `loading`, `empty`, `error`, `disabled` — apenas o "happy path" estático).
20. **Copy redundante** (título diz X, subtítulo repete X com outras palavras, botão diz "Get Started with X").

---

## `#063` — Erros Fatais de Crop e Enquadramento de Imagem

Erros recorrentes em prints, avatares e thumbnails que destroem a credibilidade visual:

- **Rostos ou cabeças cortadas:** usar `object-cover` sem `object-top` (ou `object-position: 50% 20%`) em retratos faz o topo da cabeça desaparecer.
- **UI ou texto cortado na borda:** capturar/recortar screenshots cortando metade de um botão, título ou janela sem fade/mask intencional.
- **Proporção errada (aspect ratio distorcido):** forçar imagem `16:9` em container `1:1` ou `4:3` sem `object-cover`, esticando ou esmagando o conteúdo.
- **Print light em fundo dark (ou vice-versa) sem moldura:** colar captura de tela branca brilhante direto sobre fundo `#0a0a0a` cria um "tijolo" visual agressivo; exige borda sutil, sombra ou mock de janela coerente.
- **Baixa resolução / upscaling borrado:** usar thumbnail `400px` em hero `1200px`; texto dentro de prints fica ilegível e serrilhado.
- **Ponto focal fora do container no mobile:** imagem que funciona no desktop (`16:9`) perde o elemento principal quando o container vira `3:4` no celular.

**Regra prática:** toda imagem deve declarar `aspect-ratio` explícito, `object-cover` com `object-position` calibrado e, no caso de UI/prints, preservar margem interna ou aplicar máscara de saída limpa.

---

## `#064` — Canvas Simplório vs. Física e Arte Real (`koi-ascii`)

Desenhar círculos, linhas ou partículas genéricas conectadas por distância (`particles.js`) parece exercício de tutorial. O que diferencia um canvas amador de uma peça autoral como `koi-ascii`:

| Aspecto | Canvas Simplório (Amador) | Física / Arte Real (`koi-ascii`) |
| :--- | :--- | :--- |
| **Movimento** | Velocidade linear constante (`x += vx`), quique seco nas bordas. | Cinemática orgânica: curvatura de espinha, inércia, amortecimento e resposta ao cursor. |
| **Composição** | Formas primitivas isoladas (`arc`, `lineTo`) sem relação espacial. | Sistema coerente (ex.: cardume ASCII com profundidade, sombra projetada e densidade de caracteres). |
| **Textura e ritmo** | Cores sólidas ou opacidade fixa. | Gradiente de densidade (`. : - = + * # @`) que simula volume, luz e movimento na água. |
| **Performance** | Redesenha sem controle de `devicePixelRatio` ou `requestAnimationFrame` limpo; trava em telas 120Hz ou mobile. | Respeita `dpr`, pausa quando fora da viewport (`IntersectionObserver`) e degrada graciosamente com `prefers-reduced-motion`. |
| **Propósito** | Enfeite aleatório atrás do texto prejudicando a legibilidade. | Assinatura visual que reforça o tema sem competir com a leitura principal. |

---

## `#065` — Catálogo de Poluição Visual

Exemplos reais de ruído que reduzem a percepção de valor:

- **Telemetria demais:** exibir FPS, latência, coordenadas do mouse, uptime e status de servidor em páginas que não são ferramentas de monitoramento.
- **Badges demais:** 3 ou 4 pílulas coloridas por card ("React", "TypeScript", "Tailwind", "2026", "Featured") competindo com o título do projeto.
- **Bordas grossas e duplas:** card com borda `2px`, container interno com outra borda `1px` e botão com borda `2px` — excesso de linhas retas fragmenta o olhar.
- **Múltiplos acentos de cor:** usar azul, roxo, verde e laranja saturados na mesma dobra sem hierarquia semântica.
- **Micro-textos sem função:** labels redundantes ("PROJECT TITLE:", "DESCRIPTION:", "CLICK TO VIEW ->") em volta de elementos autoexplicativos.

---

## `#066` — Regras de Contenção (Quando Tirar Deixa o Site 2× Mais Caro)

Contenção é remover tudo que não altera a decisão do usuário:

1. **Regra do 1-1-1 por card:** 1 título, 1 linha de contexto (ou métrica real), 1 ação clara. Tudo além disso precisa justificar sua existência.
2. **Corte 50% dos badges:** se uma tag não serve para filtrar ou diferenciar criticamente, ela é ruído.
3. **Substitua bordas por espaço:** antes de adicionar `border` ou `background` em um bloco, teste se `margin`/`gap` já resolve o agrupamento.
4. **Um único ponto focal por dobra:** se há um visual forte (ex.: `koi-ascii` ou demo interativa), o texto ao lado deve ser seco e contido.
5. **Silêncio visual:** áreas vazias intencionais não são "espaço desperdiçado"; são o que dá peso ao que ficou.

---

## `#067` — Auditoria de Tempo de Carregamento Percebido (`300ms`)

O usuário julga a qualidade do site nos primeiros `300ms`. Mesmo um site leve parece lento se renderizar errado:

- **O que deve estar visível em `<= 300ms`:** estrutura principal (shell/layout), tipografia legível (com `font-display: swap` e fallback métrico próximo), cor de fundo correta (sem flash branco antes do dark mode) e o elemento focal da primeira dobra.
- **O que mata a percepção:**
  - Bloquear a primeira dobra com splash screen ou preloader falso.
  - Animar o `h1` e o hero de `opacity: 0` com `delay: 0.4s` (faz o site parecer travado).
  - Carregar fontes pesadas sem `swap`, causando texto invisível (FOIT).
  - Esperar JS hidratar ou canvas inicializar para mostrar o layout básico.
- **Regra:** conteúdo crítico renderiza imediatamente em HTML/CSS; canvas, efeitos e dados secundários entram de forma progressiva sem deslocar o layout (`CLS = 0`).

---

## `#068` — Erros de Scrollbar

Uma scrollbar nativa branca e grossa (padrão Windows/Chrome) em uma interface dark mode destrói a imersão instantaneamente.

- **Erros comuns:**
  - Esquecer `color-scheme: dark` no `:root` / `html`, deixando scrollbars, inputs nativos e selects com aparência clara.
  - Usar trilho com fundo sólido contrastante (`#ffffff` ou `#333`) que cria uma barra lateral pesada.
  - Esconder a scrollbar (`scrollbar-width: none`) em áreas onde o usuário precisa saber que há mais conteúdo.
- **Padrão correto:**
  - Declarar `color-scheme: dark` (ou `light dark` conforme tema).
  - Estilizar trilho transparente (`background: transparent`) e thumb discreto (`rgba(255,255,255,0.16)` com hover `0.28`), fino (`6px–8px`), usando `scrollbar-width: thin` e `::-webkit-scrollbar`.

---

## `#069` — Erros de Responsividade

Falhas que quebram a experiência em viewports menores (`320px–430px`):

- **Scroll horizontal indesejado:** causado por elementos com largura fixa (`w-[500px]`), tabelas sem `overflow-x: auto`, ou animações `translateX` sem `overflow-x: clip` no container pai.
- **Texto encavalado ou cortado:** `h1` com `text-6xl` fixo sem `clamp()` ou breakpoint mobile; `whitespace-nowrap` em botões/títulos longos.
- **Alvos de toque pequenos:** links e ícones menores que `44×44px` no mobile, dificultando o toque.
- **Hover preso no touch:** efeitos que dependem de `:hover` para revelar informação ficam inacessíveis ou travados após o toque (usar `@media (hover: hover)`).
- **100vh quebrado no mobile:** usar `100vh` em vez de `100dvh` faz a barra do navegador cortar o rodapé ou CTA principal.

---

## `#070` — Scorecard Anti-Slop (0–100)

Avalie todo protótipo antes de apresentar ao usuário. **Nota mínima para aprovação: `80/100`.** Abaixo de `80`, corrija os itens críticos antes de entregar.

| Critério | Peso | O que avaliar |
| :--- | :---: | :--- |
| **1. Ausência de tiques de IA (`#062`)** | 20 | Sem gradiente roxo-azul padrão, sem 3 cards iguais genéricos, sem métricas inventadas, sem copy vazio. |
| **2. Tipografia e hierarquia (`#061`)** | 15 | Contraste claro entre display, corpo e label; `tabular-nums` em números; `line-height` e `tracking` calibrados. |
| **3. Contenção e densidade (`#065`, `#066`)** | 15 | Zero badges/bordas/telemetria supérflua; respiro visual intencional; máximo 1 foco por dobra. |
| **4. Mídia, crop e canvas (`#063`, `#064`)** | 15 | Zero rostos/UI cortados; proporções corretas; canvas com física/propósito real (ou ausente se não agregar). |
| **5. Estados e micro-interações (`#061`)** | 10 | `hover`, `focus-visible`, `active`, `disabled` e estados de erro/carregamento tratados; transições curtas. |
| **6. Performance percebida `300ms` (`#067`)** | 10 | Sem flash de tema, sem preloader bloqueante, `CLS = 0`, texto visível imediatamente. |
| **7. Acabamento e edge cases (`#068`, `#069`)** | 15 | Scrollbar integrada ao tema, zero scroll horizontal no mobile (`360px`), `100dvh`, alvos `>= 44px`. |
| **Total** | **100** | **Aprovado: `>= 80` \| Revisão obrigatória: `60–79` \| Reprovado: `< 60`** |
