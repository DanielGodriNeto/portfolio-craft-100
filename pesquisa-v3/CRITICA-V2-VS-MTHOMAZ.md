# Crítica Brutal: Por que `mockup-v2` pareceu "largado / nada especial" frente a `mthomaz.com`

> Comparativo direto entre `mockup-v2/AUDIT-MOCKUP-V2.md`, `pesquisa-v2/BENCHMARK-MTHOMAZ.md` e os requisitos reais de acabamento para o `mockup-v3`.

---

## 1. O Abismo Quantitativo e Sensorial

| Dimensão | `mockup-v2` | `mthomaz.com` | Diagnóstico |
| :--- | :---: | :---: | :--- |
| **`@keyframes` no CSS** | **`0`** | **`78`** | Site estático disfarçado de interativo; zero micro-vida contínua. |
| **Scrollbar** | **Padrão do navegador** | Customizada / invisível na home | Barra cinza nativa quebra instantaneamente a ilusão de direção de arte. |
| **Física de Scroll** | `wheel` manual básico | **Lenis + GSAP ScrollTrigger** | Movimento seco, sem inércia, sem *scrub* real nem *snap* cinematográfico. |
| **Mídia nos Cards** | **Blocos CSS vazios** | **`178 <img>` + `15 <video>` + `8 <canvas>`** | Parece wireframe com gradiente; não há prova visual real dos projetos. |
| **Motor `koi-ascii`** | **Ignorado** | Shaders / `<canvas>` ópticos reais | Desperdiçou o motor ASCII de 665 linhas do próprio Daniel (`koi-ascii/index.html`). |
| **Profundidade Óptica** | `3 backdrop-filter` / `2 transform_3d` | `37 backdrop-filter` / `42 transform_3d` / `16 mix-blend-mode` | Sem camadas, sem refração real, sem paralaxe entre planos. |

---

## 2. Os 5 Pecados Capitais do `mockup-v2`

1. **`0` `@keyframes` no `styles.css`:**
   Um portfólio que se vende como engenharia criativa e direção de arte não pode ter zero animações declarativas. Sem `@keyframes`, não há respiração de interface, pulso de status, varredura de scanline, shimmer de borda, nem transição orgânica de entrada/saída. Tudo depende de transições CSS triviais (`transition: all 0.2s`).
2. **Scrollbar padrão do navegador sem personalização:**
   Manter a barra de rolagem nativa do Windows/Chrome ao lado de uma estética *NEO-TOKYO* / *MATRIX* destrói a imersão no primeiro segundo. Em `mthomaz.com`, o viewport é tratado como tela de cinema; no `mockup-v2`, a barra padrão grita "página HTML genérica".
3. **Sem `Lenis` nem `GSAP ScrollTrigger` real:**
   O scroll horizontal improvisado sem `Lenis` (inércia, *lerp*, suavidade de roda/trackpad) e sem `GSAP ScrollTrigger` (*scrub* vinculado ao progresso, *pinning* preciso, *stagger* coreografado) deixa a navegação dura e mecânica. Falta peso físico.
4. **Cards sem imagens reais dos projetos (só blocos CSS):**
   Cards compostos apenas por caixas CSS coloridas e texto parecem *placeholder* de Figma não terminado. `mthomaz.com` entrega fotografia, vídeo e canvas real em sangria total (`396×520px`). Sem screenshots, capturas ou previews reais dos projetos do Daniel, o visitante não vê produto — vê só maquete.
5. **Ignorou o motor real `koi-ascii` de 665 linhas do próprio Daniel:**
   O repositório `C:\Users\Mancato\Documents\Github\koi-ascii\index.html` já tem um motor ASCII completo e autoral. Em vez de integrá-lo como assinatura visual viva (hero/canvas interativo ou camada de revelação no cursor), o `mockup-v2` usou apenas o nome `KOI // SHINJUKU-01` como fachada textual.

---

## 3. Lista Exata de Correções Obrigatórias para o `mockup-v3`

1. **Integrar o motor real `koi-ascii` (`C:\Users\Mancato\Documents\Github\koi-ascii\index.html`):**
   - Extrair e adaptar o motor de 665 linhas para rodar nativamente em `<canvas>` na abertura / fundo interativo do `mockup-v3`, respondendo ao cursor e ao tema ativo (`NEO-TOKYO` ↔ `MATRIX`).
2. **Adicionar `Lenis` + `GSAP` + `ScrollTrigger` reais:**
   - Substituir o listener cru de `wheel` por `Lenis` com *lerp* suave + `GSAP ScrollTrigger` controlando a galeria horizontal, *scrub* de tipografia monumental e entrada dos case studies.
3. **Implementar `@keyframes` reais no `styles.css`:**
   - Criar animações dedicadas (mínimo 6–8 `@keyframes` úteis): pulso do indicador de status, varredura sutil/glitch controlado no preloader, revelação de máscara, *shimmer* na dock glassmórfica e rotação/flutuação sutil de elementos auxiliares.
4. **Eliminar a scrollbar padrão do navegador:**
   - Aplicar estilização completa (`::-webkit-scrollbar` / `scrollbar-width: none` na home de tela única e barra minimalista temática nos overlays de case study).
5. **Colocar mídia real em todos os cards de projeto:**
   - Substituir blocos CSS vazios por screenshots reais, renders ou previews animados dos projetos do Daniel (`Godri Browser`, `KOI ASCII`, etc.), com `object-fit: cover` e camada óptica real por cima.
6. **Elevar acabamento óptico e tipográfico ao nível `mthomaz.com`:**
   - Aumentar uso intencional de `mix-blend-mode`, `clip-path`, `transform: translate3d(...)` e refração na dock (`backdrop-filter` + borda especular), mantendo zero poluição de badges na home.
