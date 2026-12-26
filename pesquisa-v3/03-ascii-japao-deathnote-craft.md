# 03 — ASCII Real, Estética Japonesa & Death Note com Craft

## 1. Como Fazer ASCII / Braille Art de Verdade (Nunca Digitado por IA)
LLMs não enxergam grade 2D ao gerar texto. Para retratos ou ilustrações (ex.: Death Note / Ryuk / L / carpa):
- **Pipeline correto:**
  1. Pegar uma imagem real de alto contraste (PNG/JPG).
  2. Converter via script Python (`Pillow`) para **Unicode Braille (`⠀` a `⣿`)** — cada caractere representa uma matriz `2×4` de pixels, dando **4× mais resolução** que ASCII comum — ou ASCII denso (`120×60` caracteres).
  3. Renderizar em `<pre>` com `font-variant-ligatures: none` e `line-height: 1.0`.

## 2. WebGL ASCII Post-Processing Real (60fps)
- Em vez de `getImageData` na CPU, usar `@react-three/postprocessing` (`EffectComposer`) com `Effect` customizado em GLSL (`AsciiCustomEffect`) ou `AsciiEffect` nativo do Three.js.

## 3. Estética Japonesa (*Ma* + Editorial)
- **Espaço negativo (*Ma*):** Deixar o conteúdo respirar em vez de preencher cada canto com HUD.
- **Detalhes autênticos:** Selo *hanko* (`鯉` ou `龍`), tipografia vertical pontual (`writing-mode: vertical-rl`) apenas como acento editorial, paleta *sumi-e* (tinta preta `#0c0c0e`, papel *washi* `#f3efe6`, vermelho vermelhão `#c81d25` ou laranja `#ff4d00`).
