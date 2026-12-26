# Reverse Engineering Literal — #08 Dennis Snellenberg

**URL:** https://dennissnellenberg.com/
**Captura:** `.replica/dennis/ref` (`1440x900`, `--action load --motion 2000`)

---

## 1. Evidências Visuais
- **Screenshot (1440x900):** [08-dennis-shot.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/08-dennis-shot.png)
- **Filmstrip (Motion 0–2000ms):** [08-dennis-filmstrip.png](file:///C:/Users/Mancato/Documents/Github/portfolio-craft-100/reverse-engineering/evidencias/08-dennis-filmstrip.png)

---

## 2. Espaço em Branco & Densidade da 1ª Dobra
- **Viewport:** `1440×900` (header principal `1440×1035` com fundo `#999d9e` e retrato centralizado `DSC07033.jpg` em `[176,-103 1087×1139]`).
- **Densidade:** Extremamente baixa/editorial. Apenas 4 zonas visuais na primeira dobra:
  1. **Navbar superior (`[0,0 1440×91]`):** Marca à esquerda (`© Code by Dennis Snellenberg`) e 3 links à direita (`Work`, `About`, `Contact`).
  2. **Badge de localização à esquerda (`[0,398 257×104]`):** Texto empilhado `"Located / in the / Netherlands"` + globo animado (`37×37px`).
  3. **Subtítulo à direita (`[1019,404 305×93]`):** `"Freelance Designer & Developer"` com ícone `arrow-up-right` (`19×19px`) acima em `[1019,276]`.
  4. **Marquee gigante no rodapé da dobra (`[0,630 1440×216]`):** `"Dennis Snellenberg —"` em `216px/216px`.
- **Proporção de respiro:** O retrato ocupa o eixo central enquanto as laterais e o topo mantêm amplo espaço negativo sobre `#999d9e`, sem cards, botões primários ou parágrafos longos na dobra.

---

## 3. Tokens Reais & Tipografia
- **Família tipográfica:** `Dennis Sans` (mapeada para `NeueMontreal`: weights `300`, `450`, `800` + itálicos).
- **Type Scale (px size/line-height):**
  - Hero Marquee (`h1`): `216 / 216` (weight `450`, `#ffffff`)
  - Subtítulo (`h4`): `33.1 / 46.4` (weight `450`, `#ffffff`)
  - Navbar / Links: `17.3 / 27.6` (weight `450`, `#ffffff` / `#1c1d20`)
  - Badge localização: `17.3 / 20.7` (weight `450`, `#ffffff`)
- **Paleta & Variáveis CSS (23 tokens):**
  - `--color-dark: #1C1D20` · `--color-dark-dark: #141517`
  - `--color-light: #FFFFFF` · `--color-white: #FFFFFF`
  - `--color-gray: #999D9E` · `--color-lightgray: #E9EAEB`
  - `--color-blue: #455CE9` · `--color-blue-dark: #334BD3`
  - `--color-border: #1c1c222d` · `--color-border-solid: #D2D2D2` · `--color-border-light: #ffffff33`
  - `--section-padding: clamp(5em, 21vh, 12em)` · `--container-padding: clamp(2.5em, 8vw, 8em)` · `--gap-padding: clamp(1.5em, 4vw, 2.5em)`
- **Curvas de easing declaradas em CSS:**
  - `--animation-primary: all .5s cubic-bezier(.7, 0, .3, 1)`
  - `--animation-fast: all .3s cubic-bezier(.7, 0, .3, 1)`
  - `--animation-smooth: all .7s cubic-bezier(.7, 0, .3, 1)`
  - `--animation-slow: all .9s cubic-bezier(.7, 0, .3, 1)`

---

## 4. Animação por Animação (`start / duration / cubic-bezier`)
- **Preloader multilíngue (`h2` sequencial no centro `[580..653, 400]`):**
  - `"Hello"` (`500ms`, `567ms` there-and-back, `opacity 0 → 0.995 → 0`)
  - `"Bonjour"` (`1033ms`, `200ms` there-and-back, `opacity 0 → 1 → 0`)
  - `"स्वागत हे"` (`1200ms`, `33ms` linear `0→1`, sai em `1367ms` `33ms` linear)
  - `"Ciao"` (`1333ms`, `67ms` linear `0→1`, sai em `1500ms` `33ms` linear)
  - `"Olá"` (`1500ms`, `33ms` linear `0→1`, sai em `1633ms` `67ms` `cubic-bezier(0.25, -0.08, 0.5, 0)`)
  - `"おい"` (`1633ms`, `67ms` `cubic-bezier(0.33, 1, 0.68, 1)` `0→1`, sai em `1800ms` `33ms` linear)
  - `"Hallå"` (`1800ms`, `33ms` linear `0→1`, sai em `1933ms` `67ms+`)
  - `"Guten tag"` (`1933ms`, `34ms` linear `0→1`)
- **Entrada do Hero (`0ms`, `33ms` linear):** `img DSC07033.jpg`, `svg Combined Shape`, `h4`, `div.overlay`, `div.globe-wrap` e `h1` saem de `y -450px → rest`.
- **Marquee infinito (`h1 "Dennis Snellenberg —"`):** `0ms`, `2000ms+` contínuo (`x 0 → -231.1px` e cópia `2085 → 1853.9px` a `-115.6px/s`).
- **Globo 3D em CSS:**
  - `div.globe-wrap` (`CSSAnimation globe`): `start 0ms`, `duration 5400ms`, `delay -1800ms`, `cubic-bezier(0.35, 0, 0.65, 1)`, `rotate(15deg) → rotate(-15deg) → rotate(15deg)`.
  - `div.circle` (3 meridianos, `CSSAnimation circle1`): `start 0ms`, `duration 2700ms`, delays `-1800ms / -900ms / 0ms`, `linear`.
- **Digital Ball (`div.overlay`, `CSSAnimation digitalball`):** `start 0ms`, `duration 6000ms`, `ease-in-out`, `backgroundColor rgb(69, 92, 233) → rgb(255, 68, 68)`.

---

## 5. Geometria Pixel a Pixel & Prática de Bom Design Aprendida
- **Navbar:** altura `91px`, padding `21.6px` em todos os lados; links com `btn-text` de `48px` de altura e padding horizontal `21.6px` para alvo de clique generoso (`82×48`, `88×48`, `102×48`).
- **Escala proporcional:** `17.3px` (1.08rem), `33.1px` (~1.9×), `216px` (~12.5×) — contraste tipográfico extremo sem tamanhos intermediários ruidosos.
- **Prática de bom design:**
  1. **Preloader com ritmo acelerado:** começa lento (`Hello` 567ms) e acelera para `33–67ms` por idioma, criando sensação de momentum antes da revelação.
  2. **Globo sem WebGL:** construído apenas com `border-radius: 50%` e `box-shadow: inset` em 4 divs + animação CSS contínua (`5400ms` + `2700ms`), zero custo de GPU pesada.
  3. **Sistema de easing unificado:** todas as transições de UI usam `cubic-bezier(.7, 0, .3, 1)` variando apenas a duração (`0.3s`, `0.5s`, `0.7s`, `0.9s`).
