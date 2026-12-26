# Tribunal de Design — Juiz 09 (Benchmark: `cuberto.com`)

- **Score:** `7.2 / 10.0`
- **Verdict:** `REPROVADO` *(Critério: APROVADO >= 9.0 · RESSALVAS 7.5–8.9 · REPROVADO < 7.5)*

## Evidências Inspecionadas
- `masterpiece/qa/05-koi-section.png`
- `masterpiece/qa/06-work-grid.png`
- `masterpiece/qa/08-case-modal-demo.png`
- `masterpiece/index.html`, `masterpiece/styles.css`, `masterpiece/app.js`
- Baseline: `reverse-engineering/09-cuberto.md`

---

## Diagnóstico Comparativo vs. Cuberto

O `masterpiece` acerta na intenção interativa (dock glassmórfico com `blur(18px) saturate(1.4)`, alternância `GRID / LIST / CAROUSEL`, embed vivo do `koi-clean.html` e playground interativo dentro do modal `#/case/<slug>`). Porém, quando colocado lado a lado com a disciplina visual, espacial e cinética de `09-cuberto.md`, o resultado atual falha em execução de QA, respiro editorial e coreografia de motion:

1. **Asset quebrado no card principal, mídia trocada e modal cortado (`06-work-grid.png`, `08-case-modal-demo.png`):**
   - No grid (`06-work-grid.png`), o card `01 / RUST SYSTEMS — Godri Browser` renderiza ícone de imagem quebrada com alt text exposto (`Godri Browser Rust dual-engine`).
   - O card `02 / BACKEND & SQL — PulseHook API` (`06-work-grid.png` e `08-case-modal-demo.png`) exibe `assets/projects.png`, que é um print genérico exibindo *Minecraft Diamond Agent*, quebrando a credibilidade técnica do case.
   - No modal (`08-case-modal-demo.png`), o `.case-media-wrap` em `16/9` empurra o `#phStat` (latência `0.42 ms` vs `47.63 ms`), a barra `#phBar` e o CTA `VIEW REPOSITORY ↗` para fora dos `88vh` visíveis, cortando os botões do `INTERACTIVE PLAYGROUND` na borda inferior. Além disso, a abertura via `caseModal.hidden = false` é seca, sem transição.

2. **Grid encaixotado, ritmo tímido e colisão de HUD (`05-koi-section.png`, `06-work-grid.png`):**
   - O Cuberto constrói tensão editorial com colunas `450px`, `gap: 90px`, deslocamento vertical de `135px` na 2ª coluna, cards **sem borda/caixa** alternando proporções `450×608` (portrait) e `450×450` (quadrado), e transições de seção em `border-radius: 72px 72px 0 0`.
   - O `masterpiece` comprime tudo em caixas bordeadas (`1px solid var(--border)`), `gap: 36px`, `translateY(48px)` e `aspect-ratio: 16 / 10` uniforme em todos os 6 cards.
   - Pior: a `.chapter-rail` fixa (`right: 20px`) sobrepõe diretamente o canvas do `Koi ASCII Pond` (`05-koi-section.png`) e invade a área visual do card `PulseHook API` (`06-work-grid.png`).

3. **DNA de motion subutilizado frente a `09-cuberto.md` §4:**
   - Embora `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` esteja declarado em `styles.css`, `app.js` executa apenas um `gsap.fromTo` (`scale: 0.94 -> 1`) no `#koiFrameWrap`.
   - Faltam os três pilares cinéticos do Cuberto: (a) entrada tipográfica palavra-por-palavra em `out-expo` (`1700ms`, stagger ~`33ms`), (b) `clip-path: inset(...)` + `out-quart` (`scale 0.90 -> 1.00`) nos cards/seções, e (c) micro-interações com overshoot elástico (`cubic-bezier(0.34, 4.56, 0.64, 1)`) nos switches, pills e hover de cards.

---

## Top 3 Upgrades Concretos para Superar `cuberto.com`

1. **Sanear mídia/assets, redesenhar o modal sem corte de dobra e animar sua entrada:**
   - Corrigir o carregamento/caminho de `assets/ecos-da-vanguarda-cover.png` (verificar por que falhou no QA) e substituir `assets/projects.png` no `PulseHook API` por captura ou diagrama real de arquitetura/EXPLAIN ANALYZE do PulseHook.
   - No `.case-dialog`, limitar `.case-media-wrap` a `max-height: 260px` (ou layout em 2 colunas no desktop: mídia à esquerda, `summary` + `limits` + `INTERACTIVE PLAYGROUND` + `VIEW REPOSITORY` à direita) para garantir 100% do playground visível acima da dobra do modal; substituir o toggle abrupto de `hidden` por abertura com `clip-path: inset(...)` + `cubic-bezier(0.16, 1, 0.3, 1)` (`520ms`).

2. **Adotar ritmo editorial Cuberto + eliminar colisões de chrome (`chapter-rail` e `glass-dock`):**
   - Remover a borda/caixa externa dos cards no modo `GRID`, ampliar o respiro (`gap: 72px–90px`, `.offset-col` em `120px–135px`) e alternar proporções de mídia (`3 / 4` portrait nos ímpares, `1 / 1` nos pares) com `border-radius: 18px` e metadata limpa abaixo da mídia.
   - Reservar margem direita (`padding-right: 112px` no desktop ou ocultar/recolher `.chapter-rail` para uma barra minimalista fora da largura do conteúdo `max-width: 1214px`) para que `01 HERO .. 05 CONTACT` nunca sobreponha o Koi pond nem os cards.
   - Introduzir transição de bloco contrastante com `border-radius: 72px 72px 0 0` entre o `Koi ASCII Pond` e `Measured Systems` (ou `Lab`).

3. **Implementar a coreografia de motion (`out-expo` + `out-quart` + overshoot elástico):**
   - Adicionar reveal palavra-por-palavra (`.reveal-word` com máscara `overflow: hidden` e `y: 110% -> 0` em `1400–1700ms`, stagger `33ms`, `cubic-bezier(0.16, 1, 0.3, 1)`) nos títulos de seção e leads ao entrar na viewport via `ScrollTrigger`.
   - Aplicar entrada progressiva nos `.project-card` (`scale: 0.92 -> 1`, `clip-path: inset(12% 0 0 0) -> inset(0%)`, `cubic-bezier(0.25, 1, 0.5, 1)`) com parallax diferencial leve entre colunas pares e ímpares.
   - Usar overshoot elástico (`cubic-bezier(0.34, 4.56, 0.64, 1)` ou `cubic-bezier(0.34, 1.56, 0.64, 1)` controlado) nos estados ativos do `.glass-dock`, `.layout-switcher` e cursor/hover magnético dos cards.
