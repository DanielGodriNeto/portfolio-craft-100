# #10 — Aristide Benoist (`https://www.aristidebenoist.com/`)

> Reverse Engineering Literal · Captura em `1440×900` (`--action load --motion 2000`) · Fonte: `.replica/aristide/ref/blueprint.md` + `extract_motion_dna.py`

---

## 1. Evidências Visuais

- **Screenshot (`1440×900`):** [10-aristide-shot.png](evidencias/10-aristide-shot.png)
- **Filmstrip (`0–2000ms`, 30 fps):** [10-aristide-filmstrip.png](evidencias/10-aristide-filmstrip.png)
- **Blueprint completo:** `.replica/aristide/ref/blueprint.md`

---

## 2. Espaço em Branco & Densidade da 1ª Dobra (`1440×900`)

- **Viewport travada em `1440×900` (`root 1440×900`):** aplicação 100% fullscreen baseada em `<canvas>` (`[0,0 1440×900]`) + camada DOM sobreposta.
- **Distribuição espacial:**
  - **Topo esquerdo (`[38,35 77×44]`):** wordmark `A R I S T I D E` letra por letra.
  - **Topo centro (`[544,50]`..`[606,50]`):** micro-indicador numérico/barra (`01`, `30`).
  - **Topo direito (`[1350,40 40×34]`):** link `ABOUT`.
  - **Centro-direita (`y≈310..590`, `x≈680..1440`):** faixa horizontal de tiras verticais de projetos em P&B/baixo contraste.
  - **Rodapé esquerdo (`[50,832 129×20]`):** `INDEPENDENT DEVELOPER / AVAILABLE DEC. 2026`.
  - **Rodapé direito (`[1321,811 69×42]`):** `EMAIL`, `INSTAGRAM`, `TWITTER`.
- **Densidade:** ~75–80% da viewport é espaço negativo escuro, com micro-tipografia (`10px`–`12px`) ancorada nos 4 cantos e a galeria em tiras ocupando apenas o quadrante médio-direito.

---

## 3. Tokens Reais & Tipografia

- **Fontes:**
  - `TNY` (`400`) → `https://aristidebenoist.com/static/font/t.woff2` (display condensada para logo e títulos gigantes de projetos).
  - `jws` (`400` / `700`) → `https://aristidebenoist.com/static/font/jw.woff2` (micro-sans técnica para metadados, links e bio).
- **Escala tipográfica (`size/line-height` px):**
  - Display gigante (títulos de projeto): `337.5/253.1` (`TNY`, `ls: -8.1px`) e `257.5/192.4` (`TNY`)
  - Wordmark `ARISTIDE`: `50/44` (`TNY`, `ls: -1px`)
  - Links principais (`ABOUT`, `CLOSE`, `EXPLORE`, `PROJECTS`): `12/34` (`jws`, `ls: -0.2px`)
  - Links de rodapé / contadores: `12/14` (`jws`)
  - Bio / Clientes / Prêmios: `11/10` e `11/11` (`jws`)
  - Metadados / Availability / Copyright: `10/10` e `10/12` (`jws`, `ls: 0.2px`)
  - Índices (`A`, `B`, `C`, `D`): `6/12` (`jws`, `ls: 0.2px`)
- **Paleta de Cores:**
  - `#bac4b8` (texto principal cinza-esverdeado claro, ×88 ocorrências)
  - `#cc9933` (dourado/âmbar de destaque para projeto ativo, ×29 ocorrências)
  - `#1e1e1e` (grafite escuro, ×20 ocorrências)
  - `#000000` (preto puro, ×7 ocorrências)
- **Raios & Sombras:** `radii: —`, `shadows: —` (estética 100% flat, sem bordas arredondadas nem sombras).
- **Extract Motion DNA (`extract_motion_dna.py`):** `css_files_fetched: 0` (animações e estilos são controlados via JS/WebGL/Canvas inline, não via folhas CSS externas).

---

## 4. Animação por Animação (`start / duration / cubic-bezier`)

### Timeline de Entrada (`action: load`, `30 fps`)
Nos primeiros `33ms` (`t=0`), o preloader (`100` / `08`) e elementos de cena se reposicionam instantaneamente. A partir de `t=250ms`, inicia-se a coreografia de entrada com `out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`):

| start ms | elemento | propriedade & variação | duration ms | easing |
|---|---|---|---|---|
| 0 | `div "08"` (preloader) | `opacity 1 → 0` | 33 | `linear (0, 0, 1, 1)` |
| 0 | `span "1" "0" "0"` (preloader) | `x -5.1 / +4.6 / +9.7px → rest` | 33 | `linear (0, 0, 1, 1)` |
| 250 | `span "A"` (logo) | `x -12.8px → rest` | 1583 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 264 | `a "ABOUT"` (topo direito) | `y +34.3px → rest` | 1603 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 264 | `a "EMAIL"` (rodapé direito) | `y +14.1px → rest` | 1603 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 264 | `a "INSTAGRAM"` (rodapé direito) | `y +14.1px → rest` | 1573 | `≈ cubic-bezier(0.26, 0.89, 0.13, 0.98)` |
| 264 | `div "INDEPENDENT DEVELOPER"` | `y +10.1px → rest` | 1603 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 264 | `a "TWITTER"` (rodapé direito) | `y +14.1px → rest` | 1573 | `≈ cubic-bezier(0.27, 0.53, 0, 1.03)` |
| 264 | `div "AVAILABLE DEC. 2026"` | `y +10.1px → rest` | 1603 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 287 | `span "R"` (logo) | `x -12.7px → rest` | 1580 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 323 | `span "I"` (logo) | `x -6.2px → rest` | 1577 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 364 | `span "S"` (logo) | `x -12.7px → rest` | 1543 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| 400 | `span "T"` (logo) | `x 66.7 → 78.3` | 1600+ | stagger ~36ms (`out-expo`) |
| 433 | `span "I"` (logo) | `x 82.6 → 88.8` | 1567+ | stagger ~33ms (`out-expo`) |
| 467 | `span "D"` e `"E"` (logo) | `x 81.7 → 94.4` / `95.9 → 105.9` | 1533+ | stagger ~34ms (`out-expo`) |

---

## 5. Geometria Pixel a Pixel (1440×900)

- **Canvas WebGL:** `[0,0 1440×900]` (camada base + camada superior).
- **Wordmark `ARISTIDE`:** `[38,35 77×44]`, `padding-right` implícito por letra, `letter-spacing: -1px`.
- **Margem de respiro dos 4 cantos:**
  - Esquerda: `x=38` (logo) / `x=50` (rodapé `INDEPENDENT DEVELOPER`).
  - Direita: `1440 - (1350 + 40) = 50px` (`ABOUT` e links do rodapé alinhados à direita em `x=1390`).
  - Topo: `y=35`–`40`.
  - Base: `y=852` (`900 - 852 = 48px` da borda inferior).
- **Tiras de preview (filmstrip):** `80×45` (ou escaladas no canvas), espaçamento regular horizontal no quadrante direito.

---

## 6. Prática de Bom Design Aprendida

1. **Hierarquia extrema por contraste de escala:** combinar micro-tipografia de `10px–12px` nos cantos com títulos de `337.5px` (razão > 30:1) cria tensão editorial imediata sem precisar de cores vibrantes ou cards pesados.
2. **Coreografia de entrada unificada em `out-expo` (`~1600ms`):** todas as âncoras de interface (logo letra a letra no eixo X, links e status no eixo Y) entram simultaneamente em `t=250–264ms` com deslocamentos curtos (`10px–34px`), fazendo a UI "assentar" no lugar como um instrumento mecânico.
3. **Zero ruído visual:** ausência total de `border-radius`, sombras ou gradientes decorativos mantém o foco 100% na tipografia e no canvas interativo.
