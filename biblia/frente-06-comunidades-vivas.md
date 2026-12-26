# Frente 06 — Pirâmide de Pesquisa em Comunidades Vivas (#051–#060)

Síntese prática de mineração em comunidades vivas de design e engenharia criativa, separando técnicas duráveis de modismos que envelheceram mal.

---

## #051 — Codrops (Tympanus): `ribbed glass`, `Lenis`, `GSAP`, `WebGL`
- **Padrão técnico dominante:** acoplamento entre DOM e canvas WebGL (Three.js / React Three Fiber), usando **Lenis** para manter posição e velocidade de scroll sincronizadas com o render loop e **GSAP ScrollTrigger** para animar uniforms de shaders.
- **Efeito *Ribbed / Fluted Glass* (vidro canelado):** implementado em WebGL via normal map ou textura de deslocamento com sulcos verticais repetidos em fragment shader (ou `MeshPhysicalMaterial` com `transmission`, `roughness` e normal map customizado), evitando o custo de múltiplos `backdrop-filter: blur()` no DOM.
- **Referências chave mineradas:**
  - *On-Scroll Revealing WebGL Images* (R3F + Lenis + GSAP)
  - *How to Create Distortion and Grain Effects on Scroll with Shaders in Three.js*
  - *Creating a Bulge Distortion Effect with WebGL*
- **Regra de uso em portfólio:** usar shaders e refração apenas onde reforçam o projeto (ex.: capa ou transição controlada), mantendo fallback limpo e `prefers-reduced-motion`.

## #052 — Reddit (`r/web_design`, `r/Frontend`, `r/creativecoding`)
- **Consenso dos revisores e hiring managers:**
  - **"Intentional Density" vence pirotecnia:** tipografia limpa, arquitetura de informação clara e carregamento instantâneo superam intros cinematográficas.
  - **Fadiga de *Mockup* e *Process Theater*:** colar logos em mockups 3D genéricos ou inflar estudos de caso com fotos de Post-its e diagramas Double Diamond inventados denuncia portfólio júnior.
  - **Performance real:** sites que travam em máquinas médias ou quebram no mobile por excesso de parallax e cursores customizados são fechados antes da leitura do currículo.

## #053 — Awwwards `Developer Award`
- **Critério real do prêmio:** equilíbrio entre direção de arte inovadora e código robusto, acessível, responsivo e performático (não apenas estética).
- **Stack recorrente nos vencedores (2024–2026):**
  - **Frameworks:** Next.js, Nuxt.js, React, Vue.
  - **Movimento e transição:** GSAP, Framer Motion, Locomotive Scroll / Lenis, Barba.js.
  - **3D e Shaders:** Three.js, WebGL, PixiJS, GLSL.
  - **CMS Headless:** Sanity, Contentful, Strapi, Craft CMS.
- **Diferencial técnico observado:** transições contínuas entre canvas e DOM, carregamento progressivo de assets e arquitetura limpa sem sacrificar acessibilidade.

## #054 — Godly (`godly.website` / `recent.design`)
- **Foco de curadoria:** landing pages e portfólios de vanguarda com foco em `#motion`, `#3d` e `#interaction`.
- **Padrões de alto nível:**
  - **Tipografia cinética dirigida por scroll:** texto que se divide, estica ou reage à velocidade do scroll (GSAP ScrollTrigger + Lenis).
  - **Deformação tipográfica em WebGL:** shaders GLSL que curvam ou ondulam títulos na passagem do cursor.
  - **Grid editorial + 3D:** rigor tipográfico suíço (alto contraste serif/sans, linhas de grid aparentes, respiro amplo) combinado com um elemento WebGL pontual no hero.

## #055 — Are.na
- **Uso estratégico:** pesquisa estrutural e mood-boarding conceitual antes de abrir o editor de código, fugindo de templates prontos.
- **Canais e termos de busca produtivos:**
  - `Webgl Typography`
  - `Editorial Web Design`
  - `Kinetic Type`
  - `Brutalism Interaction`
- **Valor para o portfólio:** permite cruzar referências de design gráfico impresso, pôsteres e sistemas de grid com interações web contemporâneas.

## #056 — Repositórios GitHub de Portfólios Premiados
Exemplos reais com arquitetura aberta para estudo de padrões (`Lenis` + `GSAP` + `Three.js` / `R3F`):
- `darkroomengineering/satus`: starter kit de nível agência (Next.js App Router, Sanity, Tailwind, R3F, Theatre.js, Lenis, GSAP).
- `Yashasm18/yashas-portfolio`: React 19, Vite, Three.js/R3F, GSAP (ScrollTrigger, SplitText), Lenis; foco em física de scroll e cursor GPU.
- `ladybug-me/portfolio`: React 19, TypeScript, Vite, Three.js (shaders/partículas), GSAP, Lenis, Tailwind v4; foco em reveals tipográficos vinculados ao scroll.
- `Navaneeth223/new-portfolio`: React, Three.js, GSAP, Lenis emulando UI/UX de nível Awwwards.
- `michaelkolesidis/michaelkolesidis.com`: TypeScript, Three.js e motion moderno em playground/portfólio premiado.
- `adrianhajdin/award-winning-website`: referência educacional popular de coreografia React + GSAP.

## #057 — Pinterest & Direção de Arte Japonesa
- **Filosofia *Ma* (間):** o espaço negativo não é vazio morto; é intervalo ativo que dá peso, ritmo e silêncio aos elementos.
- **Assimetria intencional:** abandono da centralização automática ocidental em favor de textos ancorados nos cantos e tensões entre macro-imagem e micro-tipografia.
- **Tipografia como direção de arte:**
  - Contraste entre *Mincho* (serifada editorial, calma, literária) e *Gothic* (sans-serif estrutural e legível).
  - Uso de escrita vertical (*Tategaki* via `writing-mode: vertical-rl`) em títulos ou navegação lateral para quebrar a fadiga do grid horizontal.
- **Paleta e materialidade:** off-whites quentes, pedra, carvão e preto tinta (*sumi*) no lugar de `#FFFFFF` / `#000000` puros, com um único acento cromático contido (ex.: vermelho *hanko*, caqui ou matcha).

## #058 — Modismos que Envelheceram Mal
1. **Neumorphism (Soft UI):** baixo contraste crônico, falha grave de acessibilidade (WCAG) e aparência de "plástico/botão de eletrodoméstico"; sumiu de produtos sérios.
2. **Glassmorphism excessivo:** saturação por templates SaaS com blobs gradientes e múltiplos `backdrop-filter: blur()`, causando queda de FPS, drenagem de bateria e sensação de "startup genérica".
3. **Bento Grids genéricos ("copycat Apple"):** repetir o mesmo bloco assimétrico de 1 card grande + 2 empilhados + quadradinhos virou clichê visual e gera sobrecarga cognitiva sem hierarquia real.
4. **Over-engineered First Scroll:** telas de loading cinematográficas, cursores pesados e animações obrigatórias em cada dobra frustram quem só quer avaliar código e projetos.
5. **Fake Mockup Saturation & Process Theater:** excesso de mockups 3D irreais e estudos de caso inflados com diagramas genéricos.

## #059 — Síntese da Pirâmide: O que Sobrevive vs. O que Morre
| Morre rápido (Modismo) | Sobrevive ao tempo (Fundamento) |
| :--- | :--- |
| Efeitos de vidro/sombra sem função | Hierarquia tipográfica clara e contraste WCAG |
| Animações que bloqueiam leitura/scroll | Movimento contido, determinístico e com `prefers-reduced-motion` |
| Layouts copiados de template (Bento genérico) | Grid editorial intencional com respiro (*Ma*) |
| Estudos de caso com *process theater* | Problema real, decisão técnica, trade-offs e métrica |
| WebGL pesado no DOM inteiro | WebGL/Canvas pontual, sincronizado e com fallback |

## #060 — Matriz de Aplicação Direta no Portfólio
- **Pesquisa antes do código:** abrir 2–3 referências no Are.na / Godly para definir grid e tipografia antes de escolher efeitos.
- **Stack enxuta e comprovada:** se usar motion avançado, padronizar `Lenis` + `GSAP` (ou CSS/WAAPI nativo) sem misturar bibliotecas redundantes.
- **Direção de arte:** aplicar *Ma* (respiro assimétrico), paleta mineral/tinta sem branco/preto puros e no máximo 1 cor de acento.
- **Filtro anti-clichê:** remover qualquer loader bloqueante, cursor customizado que atrapalhe seleção de texto, neumorphism ou bento grid gratuito.
- **Validação final:** testar em viewport mobile e CPU limitada; se o FPS cair ou o conteúdo demorar para aparecer, cortar o efeito.
