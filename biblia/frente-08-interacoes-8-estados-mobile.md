# Frente 08: Engenharia Reversa de Interações, 8 Estados & Comportamento Mobile (#071–#080)

Documento técnico de especificação e auditoria para interações, estados de UI, responsividade mobile (`390×844`), acessibilidade, degradação controlada e matriz de testes dos 10 subagentes auditores do `portfolio-craft-100`.

---

## #071 — Os 8 Estados Obrigatórios de Todo Componente Interativo

Todo componente interativo (botões, links de ação, cards clicáveis, itens de dock, inputs, toggles, triggers de modal) deve implementar explicitamente os **8 estados obrigatórios** abaixo, sem depender de estilos padrão do navegador.

| Estado | Gatilho / Condição | Contrato Visual & Comportamental | CSS / ARIA Obrigatório |
| :--- | :--- | :--- | :--- |
| `default` | Repouso inicial | Contraste mínimo 4.5:1 (texto) / 3:1 (borda/ícone), cursor `pointer` (se acionável) | Sem `outline: none` global |
| `hover` | `@media (hover: hover) and (pointer: fine)` | Elevação sutil, troca de borda/fundo ou micro-deslocamento (`150–200ms cubic-bezier(0.22, 1, 0.36, 1)`) | Isolado em `@media (hover: hover)` para evitar *sticky hover* no touch |
| `focus-visible` | Navegação por teclado (`Tab` / `Shift+Tab`) | Anel de foco externo (`2px solid`, `outline-offset: 2px`) com contraste ≥ 3:1 contra o fundo adjacente | `:focus-visible` (nunca `:focus` genérico para mouse) |
| `active` | Clique/toque pressionado (`:active` / `pointerdown`) | Feedback tátil imediato (`scale(0.97)` ou compressão de borda em `80ms`) | `touch-action: manipulation` para eliminar delay de 300ms |
| `disabled` | Ação indisponível | Opacidade reduzida (`0.45`), remoção de elevação, `pointer-events: none` ou bloqueio lógico | `disabled` nativo ou `aria-disabled="true"` + `tabindex="-1"` |
| `loading` | Operação assíncrona em curso | Indicador inline (spinner/pulso) preservando largura do botão (sem *layout shift*) | `aria-busy="true"`, bloqueio de duplo envio |
| `error` | Falha de validação ou rede | Borda/texto semântico de erro + mensagem descritiva vinculada | `aria-invalid="true"`, `aria-describedby` apontando para o erro |
| `success` | Confirmação concluída | Feedback visual claro (ícone check / borda de confirmação) com retorno suave ou estado persistente | `aria-live="polite"` para anunciar conclusão a leitores de tela |

### Regra de Ouro
- **Nenhum componente** pode ir para produção com apenas `default` + `hover`.
- Em dispositivos touch (`pointer: coarse`), `hover` não deve disparar estados visuais presos após o toque.

---

## #072 — Adaptação de Scroll Horizontal no Mobile (`390×844`)

No viewport `390×844`, carrosséis e faixas horizontais de desktop quebram se mantiverem apenas `wheel` hijacking ou *overflow* oculto.

### Padrões Observados nos Top 10 e Decisão Arquitetural
1. **Coluna Vertical (Stack)** — *Recomendado para listas de projetos/cards com texto denso*:
   - Converte o trilho horizontal em grid/flex vertical (`flex-direction: column`, `gap: 24px`).
   - Elimina conflito com o gesto nativo de voltar página do iOS/Android.
2. **Snap Horizontal Nativo (`scroll-snap-type: x mandatory`)** — *Recomendado para galerias visuais / strips de screenshots*:
   - `overflow-x: auto; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch;`
   - `scroll-snap-align: start;` com `scroll-padding-inline: 20px;` e indicador visual de progresso (barra ou *dots* clicáveis).
3. **Proibição**:
   - Nunca capturar `touchmove` para simular scroll horizontal via `transform: translateX()` sem fallback nativo; isso destrói a inércia nativa do iOS Safari.

---

## #073 — Adaptação de Docks Flutuantes no Mobile (`390×844`)

Docks flutuantes (barras inferiores fixas) frequentemente cobrem o conteúdo final da página ou colidem com a barra de gestos do iOS (`home indicator`).

### Regras de Implementação Mobile
- **Safe Area obrigatória**: `padding-bottom: max(12px, env(safe-area-inset-bottom));` no dock e `padding-bottom: calc(88px + env(safe-area-inset-bottom));` no `<main>` / `<footer>` para que nenhum conteúdo útil fique escondido atrás do dock.
- **Compactação responsiva**: No `390×844`, limitar o dock a no máximo **4–5 itens** essenciais (ícone + label curto ou ícone com `aria-label`), evitando quebra de linha ou scroll horizontal interno.
- **Auto-hide opcional em scroll descendente**: Se o dock ocupar > 64px de altura, ocultar suavemente (`translateY(120%)`) ao rolar para baixo e reexibir ao rolar para cima ou ao atingir o fim da página.
- **Z-index e Backdrop**: `backdrop-filter: blur(12px)` com fallback sólido (`rgba(...)`) para dispositivos sem suporte ou com transparência reduzida.

---

## #074 — Áreas de Toque Mínimas (`44×44px`)

Todos os alvos interativos em mobile (`390×844`) devem respeitar a área mínima de **44×44px** (WCAG 2.5.5 / Apple HIG).

### Técnica de Expansão Sem Distorção Visual
Quando um ícone ou link de texto tiver tamanho visual menor (ex.: `20×20px` ou `14px` de altura):
```css
.touch-target {
  position: relative;
  min-width: 44px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
```
Ou via pseudo-elemento para links inline/ícones compactos:
```css
.compact-trigger::after {
  content: "";
  position: absolute;
  inset: -10px; /* expande área clicável até >= 44x44px */
}
```
- **Espaçamento mínimo entre alvos**: `8px` de gap entre áreas de toque adjacentes para evitar toques acidentais.

---

## #075 — Dissecção de Cursores Customizados vs. Ponteiro Nativo (`mthomaz.com`)

Cursores customizados só agregam valor quando comunicam **estado contextual** sem adicionar latência percebida.

| Tipo de Cursor | Quando Usar | Quando NÃO Usar | Referência (`mthomaz.com` & Top 10) |
| :--- | :--- | :--- | :--- |
| **Texto contextual** (`[View]`, `[Open]`, `[Drag]`) | Sobre cards de projeto, galerias arrastáveis ou mídia expandível | Sobre textos corridos, botões pequenos ou formulários | Bom em cards grandes; exige `pointer-events: none` e `transform: translate3d()` |
| **Ponto / Anel seguidor** | Experiências editoriais minimalistas com poucos elementos | Quando há muitos links densos ou tabelas | Deve escalar suavemente em `hover` e sumir ao sair da janela (`mouseleave`) |
| **Ponteiro nativo (`default` / `pointer`)** | **Padrão recomendado** para navegação, botões, inputs, links e leitores | Nunca substituir o cursor de texto (`text`) em parágrafos selecionáveis | `mthomaz.com` prioriza clareza e resposta instantânea sem lag de cursor JS |

### Regras Obrigatórias para Qualquer Cursor Customizado
1. **Desativar completamente** em `@media (pointer: coarse)` e `@media (hover: none)` (mobile/tablet).
2. **Desativar** em `@media (prefers-reduced-motion: reduce)`.
3. **Zero lag**: atualizar posição via `requestAnimationFrame` com `transform: translate3d(x, y, 0)` (nunca `top`/`left`).

---

## #076 — Comportamento de Teclado (`Tab`, `Enter`, `Esc`, Setas)

Modais, drawers, galerias e menus devem ser 100% operáveis via teclado:

- **`Tab` / `Shift+Tab`**:
  - Navegação sequencial lógica (ordem visual = ordem DOM).
  - **Focus Trap** obrigatório dentro de modais/drawers abertos: o foco não pode escapar para o fundo da página.
  - Ao fechar o modal, o foco **retorna** ao elemento que o abriu.
- **`Enter` / `Space`**:
  - `Enter` ativa links e botões; `Space` ativa botões e checkboxes (sem rolar a página).
- **`Esc`**:
  - Fecha imediatamente modais, popovers, drawers e lightboxes de galeria.
- **Setas (`ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown`)**:
  - Navegação entre slides de galeria, itens de dock/tablist (`role="tablist"`) e menus.
  - `Home` / `End` saltam para o primeiro/último item em listas longas.

---

## #077 — Degradação em `prefers-reduced-motion: reduce`

Quando o sistema operacional ativa movimento reduzido, a experiência deve permanecer funcional, legível e elegante sem animações vestibulares:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
- **JavaScript / Canvas (`koi-ascii` e afins)**:
  - Consultar `window.matchMedia('(prefers-reduced-motion: reduce)').matches` e escutar `change`.
  - Congelar loops contínuos de partículas/carpas em um frame estático limpo ou reduzir drasticamente a velocidade de deslocamento, mantendo o botão de controle acessível.
- **Transições de estado**: substituir movimentos espaciais (`translateY`, `scale`, parallax) por trocas instantâneas de opacidade ou estado final imediato.

---

## #078 — Performance em CPU Throttled (4×)

Para garantir **60fps** (~16.6ms/frame) mesmo em laptops antigos ou modo economia de energia (CPU 4× mais lenta no DevTools):

- **Propriedades compostas apenas**: animar exclusivamente `transform` e `opacity` (nunca `width`, `height`, `top`, `left`, `margin`, `padding`, `filter: blur()` animado em elementos grandes).
- **Canvas / ASCII (`koi-ascii`)**:
  - Limitar DPR (`Math.min(window.devicePixelRatio, 2)`).
  - Pausar loop `requestAnimationFrame` quando `document.hidden === true` ou quando o canvas estiver fora da viewport (`IntersectionObserver`).
- **Orçamento de main thread**:
  - Nenhuma tarefa síncrona > 50ms durante scroll ou interação.
  - Debounce/throttle apenas onde necessário; preferir `passive: true` em listeners de `wheel` e `touchstart`/`touchmove`.

---

## #079 — Gestos de Trackpad (`wheel` Horizontal Nativo vs. `deltaY`)

Trackpads modernos (macOS, Windows Precision Touchpad) enviam `deltaX` e `deltaY` simultaneamente em gestos diagonais.

### Regras de Tratamento
1. **Respeitar `deltaX` nativo**: se o container tem `overflow-x: auto`, não interceptar `wheel` quando `Math.abs(e.deltaX) > Math.abs(e.deltaY)` — o navegador já faz o scroll horizontal com inércia nativa.
2. **Conversão `deltaY` -> horizontal (apenas se intencional em desktop)**:
   - Só converter `deltaY` em deslocamento horizontal quando o usuário estiver explicitamente sobre uma seção de trilha horizontal travada e `Math.abs(e.deltaY) > Math.abs(e.deltaX)`.
   - Normalizar `deltaMode` (`0` = pixels, `1` = linhas × 16px, `2` = páginas × `innerHeight`).
3. **Nunca bloquear o scroll vertical da página**: ao atingir o início (`scrollLeft === 0`) ou o fim (`scrollLeft + clientWidth >= scrollWidth`) da faixa horizontal, liberar imediatamente o `wheel` para o scroll vertical do documento.

---

## #080 — Matriz de Testes Interativos para os 10 Subagentes Auditores

Cada um dos 10 subagentes auditores deve executar e reportar **PASS / FAIL** com evidência objetiva para os cenários abaixo:

| Subagente | Foco Principal | Cenários Obrigatórios de Teste | Critério de Aprovação (PASS) |
| :--- | :--- | :--- | :--- |
| **A01 — Estados Core** | `#071` | Inspecionar botões, links, cards e inputs nos 8 estados | 8/8 estados implementados e distintos visualmente |
| **A02 — Mobile Layout** | `#072` | Testar `390×844` em todas as seções com faixas/cards | Zero overflow horizontal acidental; snap ou stack funcional |
| **A03 — Dock & Safe Area** | `#073` | Verificar dock fixo no `390×844` e final da página | Dock não cobre texto/CTA; `env(safe-area-inset-bottom)` aplicado |
| **A04 — Touch Targets** | `#074` | Medir bounding box de todos os alvos clicáveis em `390×844` | 100% dos alvos ≥ `44×44px` com gap ≥ `8px` |
| **A05 — Cursor & Pointer** | `#075` | Testar mouse (`fine`) vs touch (`coarse`) | Cursor customizado oculto no touch; zero lag em desktop |
| **A06 — Teclado & Foco** | `#076` | Navegar só com `Tab`, `Enter`, `Esc`, `Arrow*` | Focus trap em modais; foco visível; retorno de foco ao fechar |
| **A07 — Reduced Motion** | `#077` | Ativar `prefers-reduced-motion: reduce` no DevTools | Animações/parallax desativados; canvas respeita a preferência |
| **A08 — CPU 4× & FPS** | `#078` | Gravar Performance trace com CPU 4× throttle durante scroll | Sem frames > 33ms recorrentes; zero layout thrashing |
| **A09 — Trackpad & Wheel** | `#079` | Simular `wheel` com `deltaX`, `deltaY` e `deltaMode` | Scroll horizontal fluido; libera scroll vertical nas extremidades |
| **A10 — Regressão Cross-Browser** | `#071–#079` | Consolidar evidências em Chromium + WebKit/Safari mobile | Zero bloqueadores P0/P1 abertos antes do merge |
