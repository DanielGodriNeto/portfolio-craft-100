# Parecer — Juiz 08 (Benchmark: Dennis Snellenberg)

**Nota:** 7.2 / 10.0
**Veredito:** REPROVADO (< 7.5)

## Diagnóstico Comparativo vs. `08-dennissnellenberg.md`
Enquanto `dennissnellenberg.com` entrega respiro editorial rigoroso, zero colisão de chrome, easing unificado (`cubic-bezier(.7, 0, .3, 1)` em `0.3s / 0.5s / 0.7s / 0.9s`), preview flutuante com inércia e alvos táteis magnéticos (`48px`), o `masterpiece` apresenta colisão visível de UI fixa sobre conteúdo em `1440px`, quebras de ritmo na Work List e animações em `app.js` sem normalização nem coreografia GSAP.

---

## Top 3 Upgrades Obrigatórios (Visual / Motion / Interação)

1. **Eliminar colisões de chrome fixo e corrigir a geometria da Work List (`07-work-list.png`, `09-terminal-footer.png`, `styles.css`)**
   - **Problema observado:** A `.chapter-rail` (`position: fixed; right: 20px`) invade o título `"Minecraft Diamond Agent"` na Work List e encosta na borda direita do card do terminal em `#labSection`. Além disso, em `[data-layout="list"]`, os cards mantêm fundo sólido (`--surface`) com divisores ausentes entre os pares `02/03` e `04/05` e espaçamento irregular.
   - **Upgrade:** Reservar padding lateral seguro nas seções (`padding-right: clamp(28px, 8vw, 120px)`) ou ocultar/recolher a `.chapter-rail` fora da margem de `1360px`; na lista (`[data-layout="list"]`), usar fundo transparente, `border-top: 1px solid var(--border)` uniforme em cada linha + `border-bottom` no `:last-child`, colunas fixas (`index/tag`, `título`, `métrica`) e shift horizontal no hover (`title` desloca à esquerda, `métrica` à direita, linhas não-hovered reduzem opacidade).

2. **Substituir o preview flutuante ingênuo e o marquee com salto por motion com inércia (`app.js`)**
   - **Problema observado:** Em `app.js` (linhas 135–141), `#listPreview` troca `img.src` a cada `mousemove` e aplica `left = e.clientX + 20` / `top = e.clientY - 20` sem interpolação, gerando snap instantâneo e possível flicker de troca de imagem. O marquee (linhas 36–43) usa `mx -= 0.6` e reseta em `mx < -1200` fixo, causando velocidade dependente de Hz do monitor e salto visível no wrap.
   - **Upgrade:** Empilhar os 6 thumbnails dentro de um container `#listPreview` com `overflow: hidden` e animar posição (`gsap.quickTo` para `x`/`y` com `ease: "power3"`) + transição vertical do reel (`translateY(-idx * 100%)` em `0.5s cubic-bezier(.7, 0, .3, 1)`), acompanhado de cursor pill magnético `"VIEW"`. No marquee, usar `gsap.to` / loop baseado em `deltaTime` e largura real (`track.firstElementChild.offsetWidth`) para wrap imperceptível.

3. **Unificar sistema de easing, botões magnéticos e coreografia de entrada (`app.js`, `styles.css`)**
   - **Problema observado:** O projeto carrega `gsap.min.js` + `ScrollTrigger` + `Lenis`, mas usa GSAP em apenas 1 tween (`#koiFrameWrap` `scale 0.94 -> 1`). O preloader roda em `setInterval` linear (`+12` a cada `45ms`), o `styles.css` mistura `cubic-bezier(0.16, 1, 0.3, 1)` e `cubic-bezier(0.76, 0, 0.2, 1)`, e `.hud-btn` / `.dock-btn` / CTA do footer têm hover estático sem atração magnética.
   - **Upgrade:** Adotar uma curva mestra consistente (como `cubic-bezier(0.7, 0, 0.3, 1)` em camadas `0.3s / 0.5s / 0.7s / 0.9s`), acelerar o ritmo do preloader antes do reveal coordenado das linhas de `.hero-title` (`stagger`), e aplicar micro-pull magnético (máx. `6–10px` via `gsap.quickTo`) nos botões da HUD, dock e CTA `"LET'S BUILD"`.
