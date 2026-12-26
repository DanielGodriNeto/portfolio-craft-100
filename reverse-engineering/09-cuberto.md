# #09 — Cuberto (`https://cuberto.com/`)

> Reverse Engineering Literal · Captura em `1440×900` (`--action load --motion 2000`) · Fonte: `.replica/cuberto/ref/blueprint.md` + `extract_motion_dna.py`

---

## 1. Evidências Visuais

- **Screenshot (`1440×900`):** [09-cuberto-shot.png](evidencias/09-cuberto-shot.png)
- **Filmstrip (`0–2000ms`, 30 fps):** [09-cuberto-filmstrip.png](evidencias/09-cuberto-filmstrip.png)
- **Blueprint completo:** `.replica/cuberto/ref/blueprint.md`

---

## 2. Espaço em Branco & Densidade da 1ª Dobra (`1440×900`)

- **Altura total da página:** `13324px` (viewport `1440×900`).
- **Header:** ocupa apenas `72px` de altura (`[108,0 1214×72]`), com margens laterais simétricas de ~`108px` (`1440 - 1214 = 226px` divididos).
- **Respiro até o Hero:** `108px` de espaço em branco puro entre o fim do header (`y=72`) e o início do `h1` (`y=180`).
- **Bloco Hero + Subtítulo:**
  - `h1`: `[169,180 1093×162]` (2 linhas centralizadas).
  - Subtítulo: `y=367` a `y=427` (`height ~60px`), largura centralizada de ~`760px`.
  - Respiro entre subtítulo e card de vídeo: `86px` (`y=427` → `y=513`).
- **Card de Showreel (`div.main.-lg.-content`):** `[108,513 1214×683]` — entra na 1ª dobra ocupando `y=513..900` (`387px` visíveis acima da dobra, ~43% da altura da viewport), criando âncora visual imediata sem sufocar o título.
- **Densidade da 1ª dobra:** ~35–40% de espaço em branco ativo (fundo `#ffffff` limpo), 1 `h1`, 1 subtítulo de 2 linhas, 1 nav minimalista (4 links + 1 CTA pill) e o topo do vídeo showreel.

---

## 3. Tokens Reais & Tipografia

- **Fonte principal:** `Suisse Intl` (`--font-family-primary: "Suisse Intl"`), pesos carregados: `300`, `400`, `500`, `600`, `700` (`.woff2` em `/assets/fonts/suisseintl/`).
- **Escala tipográfica (`size/line-height` px):**
  - Hero `h1`: `81/81` · peso `500` · `letter-spacing: -0.8px`
  - Section `h2` ("AI Video Production", "Selected work", "Trusted by our clients", "Insights"): `72/72` · peso `500` · `ls -0.7px` a `-1.4px`
  - Accordion `h3`: `37.8/41.6` · peso `400`
  - Lead / Card subtitle: `28.8/34.6` e `28.8/31.7` · peso `400`
  - Stat highlight (`15+`, `300+`): `72/72` · peso `400` · `ls -0.8px`
  - Body / Manifesto ("WHAT WE DO", "WHY CUBERTO"): `23/30` · peso `400` · `ls 0.2px`
  - Hero subtitle: `21.6/25.9` · peso `400` · `ls 0.4px`
  - Nav / CTA / Accordion body: `18/21.6`, `18/18`, `18/25.2`
  - Eyebrow uppercase: `14.4/15.8` e `14.4/18.7`
  - Testimonial body: `16.2/22.7` · `ls -0.2px`
- **Paleta de Cores (CSS Variables reais):**
  - `--color-base`: `#fff` | `--color-graybase`: `#000`
  - `--color-primary`: `#161616` | `--color-secondary`: `#00092b`
  - `--color-tertiary`: `#e3f5f3` (mint suave em cards/depoimentos)
  - `--color-tile`: `#f1f3fa` (lavanda/gelo em cards/depoimentos)
  - `--color-fill`: `#eee` | `--color-opaque`: `#f1f1f1`
  - `--color-gray`: `#8f8f8f` | `--color-smooth`: `#6f6f6f`
  - `--color-info`: `#01d7fd` | `--color-success`: `#51c67d` | `--color-warning`: `#ff9f4d` | `--color-error`: `#eb4242`
- **Raios (`border-radius`):** `18px` (cards/showreel), `99999px` / `1000px` (CTA pills), `72px 72px 0 0` (seções dark com topo arredondado), `7.2px` (testimonials), `50%` (botões redondos).
- **Efeitos CSS (`extract_motion_dna.py`):**
  - `backdrop-filter`: `blur(12px) saturate(300%)`, `blur(8px)`, `blur(15px)`, `blur(5px)`
  - `clip-path`: `inset(0%)`, `inset(0% 100% 0% 0%)`, `inset(0% 0% 0% 100%)`, `inset(50%)`
  - `mix-blend-mode`: `plus-lighter` (×4), `exclusion` (×1), `lighten` (×1)

---

## 4. Animação por Animação (`start / duration / cubic-bezier`)

### Curvas de Easing Extraídas (`extract_motion_dna.py`)
1. `cubic-bezier(0.16, 1, 0.3, 1)` — **out-expo** (dominante: ×11 no CSS) — usada para entrada de texto palavra por palavra.
2. `cubic-bezier(0.5, 1, 0.89, 1)` — **out-quad** — usada para navegação e fade-in do vídeo/conteúdo.
3. `cubic-bezier(0.25, 1, 0.5, 1)` — **out-quart** (×2 no CSS) — usada para o scale-up (`0.90 → 1.00`) do container de vídeo.
4. `cubic-bezier(0.34, 4.56, 0.64, 1)` (×3) e `cubic-bezier(0.34, 5.56, 0.64, 1)` (×1) — **overshoot elástico** para micro-interações.
5. `cubic-bezier(0.4, 0, 0, 1)` (×2), `cubic-bezier(0.2, 0, 0, 1)` (×1), `cubic-bezier(0.19, 1, 0.22, 1)` (×1).

### Timeline de Entrada (`action: load`, `30 fps`)

| start ms | elemento | propriedade & variação | duration ms | easing |
|---|---|---|---|---|
| 50 | `span "Digital"` (`h1`) | `y +136.1px → rest` | 1700 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 53 | `button "Services"` (nav) | `y +20px → rest`, `opacity 0 → 1` | 790 | `cubic-bezier(0.5, 1, 0.89, 1)` |
| 133 | `video <mask.mp4>` | `x +63.6px → rest`, `y +39.4px → rest`, `scale 0.90 → 1.00` | 1797 | `cubic-bezier(0.25, 1, 0.5, 1)` |
| 133 | `div.content` (overlay vídeo) | `x +60.6px → rest`, `y +34.1px → rest`, `scale 0.90 → 1.00` | 1797 | `cubic-bezier(0.25, 1, 0.5, 1)` |
| 150 | `a "Projects"` (nav) | `y +20px → rest`, `opacity 0 → 1` | 797 | `cubic-bezier(0.5, 1, 0.89, 1)` |
| 150 | `span "We"` (subtítulo) | `y +41.4px → rest` | 1690 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 150 | `video <mask.mp4>` + `div.content` | `opacity 0 → 1` | 1000 | `cubic-bezier(0.5, 1, 0.89, 1)` |
| 187 | `span "design"` (subtítulo) | `y +41.4px → rest` | 1690 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 200 | `span "design"` (`h1`) | `y +136.1px → rest` | 1684 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 223 | `span "and"` (subtítulo) | `y +41.4px → rest` | 1697 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 243 | `a "About"` (nav) | `y +20px → rest`, `opacity 0 → 1` | 817 | `cubic-bezier(0.5, 1, 0.89, 1)` |
| 257 | `span "build"` (subtítulo) | `y +41.4px → rest` | 1710 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 267–733 | demais palavras (`digital`, `products,`, `&`, `brands`, `and`, `websites`, `for`, `development`, `companies`, `ready`, `to`, `move`, `beyond`, `the`, `ordinary.`) | `y +41.4px → rest` (subtítulo) / `y +136.1px → rest` (`h1`) | 1267+ a 1733+ | stagger de ~33ms entre palavras |
| 350 | `a "Blog"` (nav) | `y +20px → rest`, `opacity 0 → 1` | 800 | `cubic-bezier(0.5, 1, 0.89, 1)` |
| 453 | `a "Contacts"` (CTA pill) | `y +20px → rest`, `opacity 0 → 1` | 790 | `cubic-bezier(0.5, 1, 0.89, 1)` |
| 4800 | `div.strip` (CSSTransition) | `transform: none → translateY(-100%)` | 300 | `ease` |

---

## 5. Geometria Pixel a Pixel (1440×900)

- **Grid Container Principal:** largura `1214px`, margem esquerda `108px` (`[108,0 1214×72]` no header; `[108,513 1214×683]` no showreel).
- **Sub-grid Editorial (WHAT WE DO / WHY CUBERTO / Selected work):** largura `998px`, margem esquerda `216px` (`108px` extra de recuo interno).
  - Coluna esquerda label (`WHAT WE DO`): `[216,1304 279×16]`.
  - Coluna direita texto: inicia em `x=491`.
- **Accordion de Serviços (`div.items`):** `[216,1531 998×971]`, `gap: 9px`.
  - Item ativo: `height: 337px`, `bg: #000000`, `radius: 18px`.
  - Itens fechados (×4): `height: 150px`, `bg: #eeeeee`, `radius: 18px`.
- **Selected Work (2 colunas assimétricas):**
  - Container: `[216,4208 998×3577]`, `grid cols[450px 450px]`, `gap: 90px`.
  - Coluna 1 inicia em `y=4208`; Coluna 2 deslocada `135px` para baixo (`y=4343`) criando ritmo editorial.
  - Cards alternam proporção `450×608` (portrait) e `450×450` (quadrado).
- **Seção Dark (`div.fill`):** `[0,3893 1430×4260]`, `bg: #000000`, `border-radius: 72px 72px 0 0`.
- **Footer (`footer.Footer`):** `[0,12851 1430×473]`, `padding: 108px 0`.

---

## 6. Prática de Bom Design Aprendida

1. **Stagger tipográfico palavra-por-palavra com `out-expo` longo (`1700ms`):** cada palavra do `h1` e do subtítulo sobe `136px` / `41px` com intervalo de ~`33ms`. A curva `cubic-bezier(0.16, 1, 0.3, 1)` entrega 80% do movimento nos primeiros `300ms` e desacelera suavemente por mais `1.4s`, dando sensação de peso e precisão sem parecer lento.
2. **Transição de seção por `border-radius: 72px 72px 0 0`:** em vez de cortes retos entre fundo branco e preto, o raio generoso no topo do bloco dark cria continuidade orgânica.
3. **Assimetria controlada no portfólio:** deslocar a 2ª coluna em `135px` e alternar cards `450×608` com `450×450` quebra a monotonia de grid sem perder o alinhamento de `450px` por coluna.
