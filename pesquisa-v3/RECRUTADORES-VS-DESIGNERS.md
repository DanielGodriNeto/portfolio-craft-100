# Recrutadores de Tecnologia vs. Designers Awwwards/Godly

Síntese prática de oposição e convergência entre **triagem técnica (<30s)** e **craft visual de elite**, aplicada ao `mockup-v3`.

---

## 1. O que recrutadores e hiring managers exigem nos primeiros 15–30s

Recrutadores não exploram portfólio por lazer; eles fazem triagem rápida de risco e senioridade. Se houver fricção, fecham a aba.

- **Clareza instantânea above-the-fold:** Nome, cargo principal (ex.: *Engenheiro Full-Stack / Produto*) e stack central visíveis sem precisar rolar a página.
- **2–3 projetos reais e deployados:** Acesso imediato a **demos ao vivo** funcionando, com contexto do problema resolvido e arquitetura (sem clones genéricos de tutorial).
- **Prova de qualidade técnica:** Links diretos para repositório/README explicando *o que* foi feito e *por que* as decisões foram tomadas.
- **Navegação sem fricção:** Carregamento rápido, links que funcionam e contato (e-mail, LinkedIn, GitHub) encontrável em menos de 3 segundos.

---

## 2. O que designers de elite (Awwwards / Godly) valorizam

A própria rubrica oficial do Awwwards atribui **70% do peso a Design (40%) + Usabilidade (30%)**, contra **20% para Criatividade** e **10% para Conteúdo**. Sites premiados falham mais por sacrificar usabilidade do que por falta de efeitos.

- **Tipografia como estrutura:** Escala com contraste claro, tracking/leading intencional e hierarquia que guia o olho imediatamente, sem sacrificar legibilidade.
- **Motion com propósito:** Transições e micro-interações táteis que reforçam a navegação e o ritmo da leitura — nunca animações que atrasam a exibição do conteúdo ou drenam bateria no mobile.
- **Acabamento (Craft) invisível:** Alinhamento rigoroso de grid, espaçamento consistente, harmonia cromática, direção de arte limpa e DOM/performance impecáveis (Core Web Vitals).
- **Usabilidade como tela para a criatividade:** O visitante entende onde está, o que o site faz e onde clicar em até 5 segundos, sem instruções.

---

## 3. O que cortar por ser excessivo / prejudicial ("cringe" & antipadrões)

- **Scroll hijacking agressivo:** Sobrescrever a física nativa do mouse/trackpad, travar em seções forçadas ou converter scroll vertical em horizontal sem controle. Quebra acessibilidade, causa enjoo vestibular e gera lag.
- **Splash screen / preloader lento:** Telas de carregamento com barra de progresso, texto *"Bem-vindo à minha mente..."* ou botão *"Click to Enter"*. Adiciona latência percebida e custo de interação zero-valor.
- **Áudio ou vídeo com som forçado:** Qualquer autoplay com som é hostil em ambientes de trabalho/recrutamento. Mídia deve ser sempre opt-in com controles explícitos.
- **Scrollbar invisível ou de baixo contraste:** Remove a noção espacial de profundidade e tamanho da página.
- **Texto ilegível / Mystery Meat Navigation:** Tipografia decorativa de baixo contraste, menus escondidos atrás de ícones crípticos ou elementos 3D que escondem links básicos (Projetos, Sobre, Contato).
- **Animações em excesso:** Elementos quicando ou deslizando em toda interação de scroll, distraindo da leitura dos cases.

---

## 4. A fórmula de equilíbrio exata para o `mockup-v3`

O `mockup-v3` deve tratar **clareza de engenharia como base** e **craft editorial/motion como camada de acabamento**:

1. **Above-the-fold (0–5s):** Hero direto com nome, posicionamento técnico, proposta de valor em 1 frase e CTAs primários (*Ver Projetos*, *GitHub / Contato*) visíveis imediatamente — **zero splash screen**.
2. **Scroll 100% nativo:** Sem scroll hijacking. Se houver parallax ou reveals, devem ser sutis, atrelados ao scroll nativo e respeitando `prefers-reduced-motion`.
3. **Tipografia e Grid:** Display forte nos títulos com corpo de texto de alta legibilidade (contraste >= 4.5:1), espaçamento generoso e scrollbar nativo visível.
4. **Projetos em evidência (15–30s):** 2 a 3 cards/cases principais logo após o hero, com badge de stack, resultado/métrica real, link **Live Demo** e **Código**, sem esconder informação atrás de modais pesados.
5. **Motion cirúrgico:** Micro-interações rápidas (150–250ms, ease-out) em hovers de cards/botões e transições de estado limpas — nada que bloqueie clique ou leitura.
6. **Silêncio e performance:** Zero áudio automático, assets otimizados e navegação fixa/óbvia no topo.
