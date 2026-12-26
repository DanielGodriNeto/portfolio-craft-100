# Pesquisa de Vídeos — Lote 02 (`#11` a `#20`)
**Foco:** Tutoriais de Motion, Scroll, GSAP, Lenis, Clip-Path, Mask Reveal & Micro-interações.

### #11 — Lenis Smooth Scroll & ScrollTrigger: A Perfect Animation Duo — Codegrid (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF721Tvl8dIPw5iT-Wno5o5nBWt36qUF7lGQFUcBFX1qF6mlSO8ESTs_PK1Se3CpEYsw2d8wt4WD8mMi5-PfjXlAWCek3LiRClvG4Z-4nibAQClSqqHbT9FKAKEoJ19FGfZ)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Demonstra a integração exata entre Lenis smooth scroll e GSAP ScrollTrigger usando `lenis.on('scroll', ScrollTrigger.update)` e `gsap.ticker.add((time) => lenis.raf(time * 1000))` com `gsap.ticker.lagSmoothing(0)`. Evita dessincronização entre o scroll virtual e cálculos de `pin` e `scrub`.
- **Aplicação Direta no `NEO-KOI v2`:** Garantir que o smooth scroll global do portfólio não quebre o pinning dos cards de projetos nem gere jitter em animações `scrub` durante rolagem rápida.

### #12 — Create this Parallax Scrolling Animation under 10 minutes with GSAP & Lenis — Codegrid (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFjd_O1ZxqHuDhA9aBHC1Jf4eLbDRF3fhNy0FGVFIH8jWCci0qUeLiZZfNG2GniQbfJZAkzmFXAaGyC7bt-j0_E0K09U5zdxk2tk9f3kDKZ80lu85p9gZyHhfFrU_7iKZUV)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Uso de `yPercent` em imagens dentro de containers com `overflow: hidden` acoplado ao `ScrollTrigger` (`scrub: true`), criando parallax de profundidade sem alterar o layout flow nem causar reflow.
- **Aplicação Direta no `NEO-KOI v2`:** Aplicar parallax sutil nas thumbnails e mockups das seções de case study, mantendo `will-change: transform` apenas em elementos visíveis.

### #13 — Stunning Scroll Animations: GSAP, Lenis & Split Text Guide — Codegrid (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHl9GslwguUTFYA5VA3s-QprBrpaoDWI4f1b0B8hj1kQ440EDEcgLUyfM67pByYcVt3Zs7aIAnUv_veIIBp7fMVxAmXJ7Sd8_IODOuIMpdWufF47AP4aAfh8_W0Ql25sdAs)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Divisão de texto em linhas/palavras envolvidas em wrappers com `overflow: hidden` para revelar tipografia de baixo para cima (`y: '100%'` -> `0%`) com `stagger` curto e easing exponencial (`power4.out`).
- **Aplicação Direta no `NEO-KOI v2`:** Padronizar a entrada dos títulos de seção e headlines editoriais com mask reveal tipográfico sincronizado ao scroll.

### #14 — A Next.js Scroll Animation That Earns Its PIN (ScrollTrigger Done Right) — Codegrid (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEYH2W8li0ALjh9yEKEjvtfCJBaL34U8YN0pRUFNUYs9cLUnUtwHLFRbiFVNjsKpODrPRM5zLA0TsIXg7DxX-O2cB3hiNYzRaTXs3VDBnLeHIlnOShCg2EYbR29VVKjd7Lu)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Estruturação de `gsap.context()` / `useGSAP` em Next.js para cleanup automático em unmount, evitando memory leaks e conflitos de `pin: true` com transições de rota.
- **Aplicação Direta no `NEO-KOI v2`:** Estruturar seções fixas (como timeline de experiência ou showcase interativo) com cleanup limpo ao navegar entre páginas.

### #15 — Build a Smooth Parallax Scroll with Framer Motion, Lenis Scroll, Nextjs — Olivier Larose (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEHxfPeH0yvfbY66otLid-K21y9kbzDoMhGTpineeYH3vf4Hw1xadgkB_AI4Fd8V3CSBqQNsxJmCqla9W5YS_wsYmA_ievdzAoBf51lNKMBC-O-DpWFA-eFkNFYPFRUhzXD)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Combinação de `useScroll` + `useTransform` do Framer Motion com `requestAnimationFrame` do Lenis para animar colunas de galeria em velocidades diferentes (`y` positivo/negativo) de forma declarativa em React.
- **Aplicação Direta no `NEO-KOI v2`:** Criar grade assimétrica de projetos/experimentos visuais onde cada coluna responde ao scroll com velocidade própria.

### #16 — Build a Mask Cursor Effect With Nextjs and Framer Motion — Olivier Larose (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG6NLABhrXcXC7eQLRpcDqZNIuSh7_5KM5U79sj_E7R4YVOTRk7Ns3lSVUgEqiII7YOMZVWLJT6VxzmTpz7E09uyQvgHxr8y7E6ey62LMqLkqgy_RX78W6aF9SVx89Lc1X2)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Uso de `mask-image` com SVG circular dinâmico cuja posição (`mask-position`) e tamanho (`mask-size`) são controlados pelo cursor, revelando uma camada alternativa de texto/conteúdo por baixo.
- **Aplicação Direta no `NEO-KOI v2`:** Implementar micro-interação de "raio-X" ou contraste editorial na seção About/Hero ao passar o mouse sobre a bio ou manifesto.

### #17 — You Need This Hover Effect On Your Site ASAP (CSS / JS) — Hyperplexed (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFUs4V_NKgVWv1eIbbZep5wQh3swOu2tTW6VKB13aUrzhuhTAY-aT8lpuw5EunByl2lhMTd_RCf5YR7KnmKHJ5SusoFJYIpGZhgxGsQiTEAWKrD7UlT7lCJI7veU3aiVjM=)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Efeito spotlight estilo Linear.app usando variáveis CSS (`--mouse-x`, `--mouse-y`) atualizadas via `mousemove` no container pai, aplicando `radial-gradient` tanto na borda quanto no fundo dos cards vizinhos.
- **Aplicação Direta no `NEO-KOI v2`:** Elevar o acabamento tátil dos cards de stack, serviços ou projetos com iluminação reativa ao ponteiro sem custo pesado de renderização.

### #18 — Incredible scroll-based animations with CSS-only — Kevin Powell (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFWeqZKVJ1jf-UN9qzB_Mt1PHHtHl9hja0EfTCCwOYuC6SolB_idv-qTMX6LxFLkdjxoo-piMW09XXP51KA45Yj6VWrLmBo1SqqcJZJHsrJ9kHxKr6lvyBGAEEHUoJ2hj5E)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Uso nativo de `animation-timeline: view()` e `animation-range: entry 0% cover 40%` em CSS puro para disparar `clip-path: inset()` e `scale` na compositor thread sem JS.
- **Aplicação Direta no `NEO-KOI v2`:** Usar CSS Scroll-Driven Animations para reveals secundários e barras de progresso de leitura, reduzindo o bundle JS e mantendo 60fps constantes.

### #19 — Nobody told me CSS could do this! scroll-triggered animations using scroll-timeline — Kevin Powell (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHYPbl3W1n55dYIWBw81jN7tThIv2l7oxkjdvBN1Q7OnsXdUSdK3qtD3pA9iC5ykELNFvfeGQVXd7VM9DOOAdK6emVnIjqD60Ot4Bfbw4GAr5IbayF9n_qqiuhb8sz7q6pW)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Controle fino de `scroll-timeline` nomeado e `animation-range` para sincronizar elementos de layout com a posição exata do container rolável, com fallback seguro via `@supports (animation-timeline: scroll())`.
- **Aplicação Direta no `NEO-KOI v2`:** Garantir progressive enhancement nas animações de entrada e transições de seção sem quebrar navegadores sem suporte total.

### #20 — Impossible Scrolling Animations With Framer Motion — Frontend FYI (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGqXSufkbiaMGgoUyQqZw7tzaYfiHbQ9kjT47RPxZlCfr6MX3Od5cHlDh8uoEeH3cZbPN7DbYnFPPWKZqYXnSG405CuxlGjqmXvENZW1KsLuN_m0ZzcsuzUwbOs4WUbv8Y=)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Mapeamento de múltiplos keyframes não-lineares em `useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [...])` combinados com `position: sticky` para coreografar transições contínuas entre estados de seção.
- **Aplicação Direta no `NEO-KOI v2`:** Orquestrar a transição fluida entre o Hero e a primeira vitrine de projetos sem cortes bruscos.
