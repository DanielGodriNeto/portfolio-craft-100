# Frente 01 — Engenharia Reversa de DOM, Layout, Whitespace & Geometria (#001–#010)

> **Fonte:** Dados extraídos via script Python diretamente dos 10 `blueprint.md` em `.replica/*/ref/` (viewport `1440×900`, estado `load`).

---

## #001 & #002 — Whitespace na 1ª Dobra (`1440×900`) e Contagem de Nós Visíveis

Medição via união de bounding boxes visíveis em `y < 900` (excluindo wrappers full-bleed `>= 1430×890`). *Nota: `shot.png` não estava presente em `.replica/*/ref/`, portanto o % de whitespace reflete a área não ocupada por caixas DOM na 1ª dobra.*

| Site | Nós na 1ª Dobra (`y < 900`) | Nós Totais | Whitespace Est. (1ª Dobra) |
|---|---:|---:|---:|
| `aristide` | 214 | 227 | **55.7%** |
| `basement` | 46 | 317 | **75.3%** |
| `cuberto` | 85 | 451 | **25.7%** |
| `dennis` | 66 | 72 | **32.6%** |
| `exoape` | 21 | 37 | **15.2%** |
| `igloo` | 0 | 1 | **100.0%** |
| `lusion` | 43 | 119 | **75.8%** |
| `mthomaz-home` | 78 | 79 | **26.0%** |
| `obys` | 395 | 398 | **47.0%** |
| `unseen` | 112 | 155 | **45.8%** |

**Regra extraída:** Portfólios de elite operam em dois extremos intencionais: **respiro radical** (`lusion` 75.8%, `basement` 75.3%, `aristide` 55.7%) ou **composição editorial densa com respiro periférico** (`mthomaz-home` 26.0%, `cuberto` 25.7%).

## #003 — Razões de Aspecto (`aspect-ratio`) de Cards e Mídias

| Site | `w×h` (`aspect-ratio`) observados |
|---|---|
| `aristide` | 867×488 (1.777) |
| `basement` | 1290×310 (4.161), 1290×234 (5.513), 816×459 (1.778), 335×120 (2.792) |
| `cuberto` | 1275×717 (1.778), 436×144 (3.028), 436×104 (4.192), 600×374 (1.604) |
| `dennis` | 257×104 (2.471), 1087×1139 (0.954) |
| `exoape` | 360×225 (1.6), 1000×1000 (1.0) |
| `igloo` | — |
| `lusion` | — |
| `mthomaz-home` | 396×520 (0.762), 455×570 (0.798), 391×405 (0.965), 364×292 (1.247) |
| `obys` | 126×126 (1.0), 126×157 (0.803), 126×188 (0.67), 130×130 (1.0) |
| `unseen` | 207×155 (1.335) |

**Regra extraída:** Cards de case study verticais usam proporção **3:4 / 4:5** (`396×520 = 0.762`, `455×570 = 0.798` em `mthomaz-home`; `126×157 = 0.803` em `obys`). Vídeos/showcases horizontais usam **16:9** (`816×459 = 1.778` em `basement`, `1275×717 = 1.778` em `cuberto`, `867×488 = 1.777` em `aristide`).

## #004 — Regra de Concentricidade (`R_outer - R_inner == padding`) & Raios

| Site | `border-radius` extraídos |
|---|---|
| `aristide` | — |
| `basement` | 9999px ×4 |
| `cuberto` | 18px ×11 · 99999px ×7 · 50% 50% 0px 0px ×5 · 50% ×5 · 7.2px ×5 · 1000px ×4 · 72px 72px 0px 0px ×3 |
| `dennis` | 50% ×5 · 0% ×1 |
| `exoape` | — |
| `igloo` | — |
| `lusion` | 100% ×3 · 87.5px ×2 |
| `mthomaz-home` | 999px ×7 · 50% ×3 |
| `obys` | — |
| `unseen` | 50% ×3 · 23.76px ×3 |

**Regra extraída:**
- Pílulas e docks usam `999px` / `9999px` (`mthomaz-home`, `basement`, `cuberto`) com botões internos circulares (`50%`).
- Cards com canto arredondado (`cuberto`: `18px` externo, `unseen`: `23.76px`) devem obedecer `R_inner = R_outer - padding` (ex.: se `R_outer = 18px` e `padding = 6px`, `R_inner = 12px`).

## #005 — Grids Assimétricos, `gap`, `gutter` e Margens

- **`mthomaz-home`:** Três cards horizontais de `455×570` posicionados em `x = 390, 794, 1198` (passo de `404px` com sobreposição/gutter negativo ou scroll horizontal).

- **`basement`:** Container de `1290px` centrado (`margin` lateral de `75px` em `1440px`), blocos de vídeo `816×459`.

- **`exoape`:** Coluna principal de `1200px` (`x = 120`, margem lateral `120px`), `1440 - 2*120 = 1200px`.

- **`cuberto`:** Hero/vídeo principal de `1275×717` em `x = 78` (margem ~`82px`), conteúdo interno em `1214px`.

## #006 — Altura Total da Página vs. Ritmo Vertical (`px` e `vh`)

| Site | Altura Máx (`max_y`) | Múltiplo de `900px` (`vh`) |
|---|---:|---:|
| `aristide` | 1703px | 1.9× |
| `basement` | 6714px | 7.5× |
| `cuberto` | 13324px | 14.8× |
| `dennis` | 3100px | 3.4× |
| `exoape` | 8916px | 9.9× |
| `igloo` | 900px | 1.0× |
| `lusion` | 2933px | 3.3× |
| `mthomaz-home` | 1329px | 1.5× |
| `obys` | 6822px | 7.6× |
| `unseen` | 900px | 1.0× |

**Regra extraída:** Páginas de portfólio com scroll horizontal/canvas (`igloo` 1.0×, `unseen` 1.0×, `mthomaz-home` 1.5×, `aristide` 1.9×) mantêm altura compacta; agências narrativas (`cuberto` 14.8×, `exoape` 9.9×, `obys` 7.6×, `basement` 7.5×) usam ritmo vertical longo.

## #007 — `z-index` Layering

Padrão observado nos `blueprint.md` (de baixo para cima):
1. **Camada 0 (Fundo/Canvas):** `#dededa` / `#000000` / WebGL `<canvas>` (`igloo`, `lusion`).
2. **Camada 1 (Halos/Textura):** `radial-gradient` ambientais (`mthomaz-home`).
3. **Camada 2 (Conteúdo/Cards):** Grids e trilhos de projetos (`z-index: 1..10`).
4. **Camada 3 (Navegação/Dock Fixo):** Header e dock flutuante (`position: fixed`, `z-index: 50..100`).
5. **Camada 4 (Modais/Overlays/Cursor):** Case study split-screen e cursor customizado (`z-index: 100+`).

## #008 — Onde Termina a Dobra (`y = 900px`): Corte Intencional para Induzir Scroll

| Site | Elementos que cruzam `y = 900px` | Amostra `[x, y, w, h]` |
|---|---:|---|
| `aristide` | 0 | `[]` |
| `basement` | 0 | `[]` |
| `cuberto` | 10 | `[(108, 513, 1214, 683), (78, 459, 1275, 717)]` |
| `dennis` | 18 | `[(176, 347, 1087, 1139), (0, 848, 257, 104)]` |
| `exoape` | 3 | `[(120, 0, 1200, 1441), (100, 652, 1200, 690)]` |
| `igloo` | 0 | `[]` |
| `lusion` | 0 | `[]` |
| `mthomaz-home` | 5 | `[(556, 230, 1049, 1049), (390, 361, 455, 570)]` |
| `obys` | 8 | `[(628, 881, 184, 184), (1083, 655, 348, 501)]` |
| `unseen` | 0 | `[]` |

**Regra extraída:** Em `mthomaz-home`, os 3 cards principais (`y=361, h=570 -> y_end=931`) são cortados propositalmente em `y=900` (`31px` abaixo da dobra) para sinalizar continuidade sem precisar de seta "scroll down".

## #009 — Densidade de Texto (Tokens/Palavras no Blueprint por `1000px`)

| Site | Densidade (tokens/`1000px`) |
|---|---:|
| `aristide` | 2530.8 |
| `basement` | 1182.5 |
| `cuberto` | 810.9 |
| `dennis` | 730.6 |
| `exoape` | 126.1 |
| `igloo` | 161.0 |
| `lusion` | 942.0 |
| `mthomaz-home` | 3673.4 |
| `obys` | 1236.9 |
| `unseen` | 4381.0 |

**Regra extraída:** Sites de impacto visual/3D (`igloo`, `lusion`, `exoape`) mantêm densidade textual mínima na 1ª dobra, enquanto agências com case studies detalhados (`obys`, `cuberto`, `basement`) concentram copy nas seções inferiores.

## #010 — Wireframes ASCII Automáticos (`1440×900` -> `72×22`)

### `basement`
```text
+----------------------------------------------------------------------+
|......................................................................|
|......................................................................|
|                                                                      |
|                                                                      |
|                                                                      |
|                                                                      |
|                     ............................                     |
|                     :                          :                     |
|                     :                          :                     |
|                     :                          :                     |
|                     :                          :                     |
|                     :                          :                     |
|                     :                          :                     |
|                     ............................                     |
|                                                                      |
|                                                                      |
|                                                                      |
|                                                                      |
|......................................................................|
|......................................................................|
+----------------------------------------------------------------------+
```

### `cuberto`
```text
+----------------------------------------------------------------------+
|     ............................................................     |
|     ............................................................     |
|                                     ................                 |
|                                     :              :                 |
|        ......................................................        |
|        :                            :              :        :        |
|        :                            :              :        :        |
|        ......................................................        |
|                                     ................                 |
|                                                                      |
|   ...............................................................    |
|   : ............................................................:    |
|   : :                                                          ::    |
|   : :                                                          ::    |
|   : :                                                          ::    |
|   : :      ......................                              ::    |
|   : :      :                    :                              ::    |
|   : :      :                    :                              ::    |
|   : :      :                    :                              ::    |
|   ...............................................................    |
+----------------------------------------------------------------------+
```

### `exoape`
```text
+----------------------------------------------------------------------+
|.................................................................     |
|.....:.                                                .........:...  |
|  ...:.                                                .........:...  |
|     :                                                          :     |
|     :                                                          :     |
|     :                                                          :     |
|     :                                                          :     |
|     :                                                          :     |
|     :                          ......                          :     |
|     :..........................:    :                          :     |
|     :..........................:    :                          :     |
|     :................................                          :     |
|     :..........................                                :     |
|     :                                                          :     |
|    .:..........................................................:     |
|    ::                                                         ::     |
|    ::                                                         ::     |
|    ::                                                         ::     |
|    ::.........................................................::...  |
|    ................................................................  |
+----------------------------------------------------------------------+
```

### `lusion`
```text
+----------------------------------------------------------------------+
|                                                                      |
|   ................................................................   |
|   ................:.........................:.....................   |
|                   ...........................     :  ............:   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   :              :   |
|                                                   ................   |
|                                                                      |
|                                                                      |
|                                                                      |
+----------------------------------------------------------------------+
```

### `mthomaz-home`
```text
+----------------------------------------------------------------------+
|                                                                      |
|                                                                      |
|                                                                      |
|                                                                      |
|                          ..................                          |
|                          :...........................................|
|                          ::               :                         :|
|                          ::         ................................:|
|...........................:.........:...............................:|
|:                 : :     ::         ::::: :              :::        :|
|:                 : :     ::         ::::: :              :::        :|
|:                 : :     ::         ::::: :              :::        :|
|:                 : :     ::         ::::: :              :::        :|
|:                 : :     ::         ::::: :              :::        :|
|:                 : :     ::         ::::: :              :::        :|
|:                 : :     .:.........:::::..              :::        :|
|:                 : :      :         :::::                :::        :|
|:                 : :      :         :::::                :::        :|
|:                 : :      :         :::::                :::        :|
|......................................................................|
+----------------------------------------------------------------------+
```
