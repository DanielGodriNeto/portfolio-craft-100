# Frente 05 — Análise Profunda de Vídeo, Áudio, Storytelling & Case Studies (#041–#050)

> Síntese prática da Frente 05 de `governanca/100-IDEIAS-PESQUISA-E-BIBLIA.md`, cruzada com os achados de `pesquisa-v3/RECRUTADORES-VS-DESIGNERS.md`.

---

## #041 — Case studies internos: `mthomaz.com`, `lusion.co` e `exoape.com`

| Referência | Estrutura de Case Interno | O que funciona bem | O que evitar no portfólio do Daniel |
| :--- | :--- | :--- | :--- |
| **`mthomaz.com`** (`gombessa`, `rolex`) | Abertura editorial limpa (título + subtítulo + metadados de ano/cliente/papel), seguida de mídia em tela cheia ou grid assimétrico com respiro generoso e legenda técnica curta. | Ritmo calmo de leitura; tipografia sustenta a autoridade sem precisar de efeitos pirotécnicos; imagens e vídeos respiram. | Não depender apenas de estética de agência/luxo sem mostrar métricas de engenharia, repositório ou arquitetura. |
| **`lusion.co`** | Case study imersivo com transição contínua a partir do card da home, capítulos visuais de alto impacto WebGL/vídeo e foco em direção de arte + execução técnica. | Continuidade espacial (o visitante sente que entrou no projeto sem quebra de contexto) e demonstração clara de domínio técnico. | Não esconder texto técnico atrás de canvas pesado ou bloquear o scroll nativo do recrutador. |
| **`exoape.com`** | Narrativa por capítulos: contexto do cliente → desafio → solução visual/interativa → resultado/prova, alternando blocos de texto curto (`45–65ch`) com mídia em loop. | Clareza de fluxo: mesmo sendo estúdio de design, o visitante entende o problema e a entrega em poucos segundos. | Evitar páginas excessivamente longas onde a prova técnica fica enterrada no final. |

---

## #042 — Estrutura narrativa dos melhores case studies

A anatomia recorrente nos melhores cases segue **4 atos**:

1. **Abertura Split-Screen (0–5s):**
   - Esquerda: Título do projeto, 1 frase de impacto (o que é e para quem), metadados (`Ano`, `Stack`, `Papel`, `Links: Live + GitHub`).
   - Direita: Visual principal (screenshot de alta nitidez ou loop curto em silêncio).
2. **Capítulos Curtos (Contexto → Restrição → Decisão):**
   - Blocos de texto de no máximo 3–4 linhas (`45–65ch`), intercalados com mídia ou diagramas de arquitetura.
3. **Prova & Resultados:**
   - Métricas reais medidas (latência, FPS, bundle size, usuários, cobertura de testes) + **limites explícitos** (o que não foi coberto ou trade-off assumido).
4. **Rodapé *More projects*:**
   - Transição direta para o próximo case sem voltar para o topo.

---

## #043 — Duração e peso de vídeos em loop (`MP4` / `WebM`)

- **Duração ideal:** `4s a 10s` em loop contínuo (`autoplay muted loop playsinline`), mostrando apenas o fluxo principal da interface ou interação.
- **Orçamento de peso:**
  - **Alvo ideal:** `<= 1.5 MB` por loop em desktop (`WebM` VP9/AV1 como primeira `<source>`, `MP4` H.264 como fallback).
  - **Teto máximo:** `<= 3 MB` para hero/case principal; acima disso degrada LCP e consome banda móvel.
- **Boas práticas obrigatórias:**
  - Sempre incluir `poster` leve (`WebP`/`AVIF` `< 80 KB`) para exibição imediata nos primeiros `300ms`.
  - Nunca carregar vídeo pesado fora da viewport sem `preload="metadata"` ou lazy-loading por `IntersectionObserver`.
  - Respeitar `prefers-reduced-motion: reduce` (pausar loop ou exibir apenas o `poster` estático).

---

## #044 — Integração de áudio (`igloo.inc` e `basement.studio`)

- **Regra de ouro (alinhada a `RECRUTADORES-VS-DESIGNERS.md`):** Zero áudio automático com som. Recrutadores e hiring managers abrem portfólios em escritórios ou chamadas; som inesperado fecha a aba imediatamente.
- **Como `igloo.inc` e `basement.studio` resolvem:**
  - **Opt-in explícito:** Áudio começa mutado por padrão ou só é inicializado após gesto do usuário (clique no botão `Sound: Off / On` no header/canto).
  - **Web Audio API:** Uso de `AudioContext` com `GainNode` para fade-in/fade-out suave (`150–300ms`) ao ligar/desligar, evitando cliques/estalos secos.
  - **Feedback visual:** Indicador discreto de estado (ex.: barras mínimas ou rótulo `Audio [Off]`), sem modal intrusivo bloqueando a entrada.
- **Decisão para o portfólio do Daniel:** Manter **silêncio por padrão**. Se houver áudio ambiente ou SFX tátil, deve ser estritamente opt-in via toggle discreto e persistido em `localStorage`.

---

## #045 — Padrões de rodapé *More projects*

- **Tipografia gigante de fundo:** Título do próximo projeto em escala display (`clamp(3rem, 8vw, 7rem)`) com contraste controlado atrás ou acima do card de preview.
- **Contador de posição:** Rótulo monoespaçado `01 / 04` ou `Next Project →` indicando claramente onde o visitante está na sequência.
- **Preview no hover/foco:** Em desktop, passar o mouse ou focar via teclado revela o thumbnail do próximo projeto com transição rápida (`150–250ms`, `ease-out`).
- **Mobile:** Card empilhado clicável com área de toque confortável (`>= 44px` de altura) e título legível sem depender de hover.

---

## #046 — Overlays *About me*

- **Estrutura de 2–3 colunas:**
  - Coluna 1: Bio curta e direta (quem é, foco de engenharia, cidade/fuso).
  - Coluna 2: Capacidades técnicas agrupadas (Frontend/UI, Backend/Sistemas, Tooling/AI) — sem barras de porcentagem falsas.
  - Coluna 3: Links diretos (`GitHub`, `LinkedIn`, `Email` com botão copiar, `CV/Resume`).
- **Acessibilidade obrigatória:**
  - Implementar com `<dialog>` nativo ou `role="dialog" aria-modal="true"`.
  - Fechamento por `Esc`, clique no backdrop e botão `Close` visível.
  - Trap de foco enquanto aberto e retorno do foco ao botão gatilho ao fechar.

---

## #047 — Regras faladas de design critique (síntese de boas práticas)

1. **Clareza vence efeito:** Se o visitante não entende o que você faz em 5 segundos, o motion falhou.
2. **Hierarquia antes de decoração:** Tipografia e espaçamento devem resolver 80% da leitura mesmo sem cor ou animação.
3. **Mostre trabalho real, não placeholder:** Um projeto real bem documentado vale mais que cinco demos genéricas.
4. **Corte o que não justifica sua existência:** Todo badge, borda, ícone ou animação precisa responder "que informação ou feedback isso adiciona?".
5. **Performance é craft:** Um site que trava no trackpad ou demora 4s para hidratar parece amador, não importa quão bonito seja o shader.

---

## #048 — Como recrutadores técnicos leem case studies (`RECRUTADORES-VS-DESIGNERS.md`)

Recrutadores e *hiring managers* fazem triagem rápida (**15–30 segundos**) buscando **redução de risco** e **sinais de senioridade**:

1. **Problema:** Qual dor real existia? (1–2 frases).
2. **Restrição:** O que limitava a solução? (prazo, custo zero, latência, compatibilidade, privacidade).
3. **Arquitetura:** Como foi estruturado? (decisões-chave, trade-offs, por que X e não Y).
4. **Métrica + Limite:** O que foi medido na prática (tempo, tamanho, testes, usuários) e **qual o limite conhecido** do sistema.
5. **Prova imediata:** Botões **Live Demo** e **Código (GitHub)** visíveis sem precisar rolar até o fim da página.

---

## #049 — Micro-copy humano e confiante (sem clichês de IA)

| Contexto | Evitar (clichê de IA / genérico) | Usar (humano, direto, confiante) |
| :--- | :--- | :--- |
| **Hero CTA** | *"Explore my digital universe"* / *"Welcome to my mind"* | *"Ver projetos"* / *"Selected work"* |
| **Contato** | *"Let's build something amazing together!"* | *"Fale comigo"* / *"Disponível para vagas e projetos"* |
| **Código / Demo** | *"Discover the magic"* | *"Ver código no GitHub"* / *"Abrir demo ao vivo"* |
| **About** | *"Passionate innovator crafting seamless experiences"* | *"Engenheiro de software focado em produto, UI e performance."* |
| **Rodapé** | *"Copyright © 2026. All rights reserved with love."* | *"Daniel Mancato — 2026"* |
| **Copiar e-mail** | *"Click here to reach out"* | *"Copiar e-mail"* → *"Copiado"* |

---

## #050 — Template Padrão de Case Study do Daniel

Todo projeto publicado no portfólio do Daniel deve seguir esta estrutura enxuta:

```markdown
# [Nome do Projeto]
> [1 frase direta: o que é, para quem e qual problema resolve.]

- **Ano:** 2026
- **Papel:** Engenheiro Full-Stack / Produto
- **Stack:** [máx. 4–5 tecnologias centrais]
- **Links:** [Live Demo](url) · [GitHub](url)

---

## 1. O Problema
[2–3 linhas objetivas sobre o cenário inicial e por que a solução precisava existir.]

## 2. Restrições
- [Restrição 1: ex. orçamento zero / rodar 100% local / latência < 100ms]
- [Restrição 2: ex. acessibilidade / mobile-first / sem dependências pesadas]

## 3. Arquitetura & Decisões
[Explicação curta da estrutura. Por que escolheu esta abordagem e qual alternativa descartou.]

- **Decisão A:** [O que foi feito] → *Motivo:* [por que funciona melhor aqui].
- **Decisão B:** [O que foi feito] → *Motivo:* [trade-off aceito].

[Mídia: screenshot nítido ou loop WebM/MP4 <= 1.5MB com poster]

## 4. Resultados Medidos & Limites
- **Medido:** [métrica real observada: ex. LCP 1.1s, 42 testes passando, bundle 48KB]
- **Limite conhecido:** [ex. não testado acima de 10k registros / requer WebGL2]

---

## Próximo Projeto (`02 / 04`)
→ **[Nome do Próximo Projeto]** — [1 frase curta]
```
