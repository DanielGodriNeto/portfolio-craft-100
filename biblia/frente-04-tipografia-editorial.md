# Frente 04 — Tipografia Editorial, Escalas, Tracking & Alinhamento Óptico (`#031`–`#040`)

> Consolidação técnica baseada nos blueprints de `reverse-engineering/` (Top 10) e nos lotes de `pesquisa-v2/` (Top 30). Todos os valores numéricos abaixo provêm das capturas reais em `1440×900` (desktop) e `390×844` (mobile).

---

## `#031` — Pareamentos de Fontes Reais (Display + Serif + Sans + Mono)

Nos Top 30, raramente há mais de **2 famílias ativas por página** (3 no máximo quando há uma display condensada pontual). O padrão dominante é **1 Sans geométrica/neo-grotesca + 1 Mono técnica** ou **1 Display/Serif editorial + 1 Sans neutra**.

| Site | Display / Hero | Serif Editorial | Sans (Corpo / UI) | Mono (Metadados / HUD) | Fonte de Entrega |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `mthomaz.com` | `Bebas Neue` / `PolySansSlim` | `Newsreader` / `Orb Serif` | `Geist` (400–650) / `Onest` | — | Self-hosted `.woff2` |
| `lusion.co` | `Aeonik` (400/500) | — | `Aeonik` (400/500/Italic) | `IBMPlexMono` + `LusionMono` | Self-hosted `.woff2` |
| `igloo.inc` | — | — | `sans-serif` (sistema) | `IBMPlexMono` (400/500) | Self-hosted `.woff2` |
| `obys.agency` | `Obys` (custom) | `Obys, serif` | `ObysSans4` (400) | — | Self-hosted `.woff2` |
| `basement.studio` | `Geist` (600) | — | `Geist` (400/500/600) | `Geist Mono` (600) | Local `.woff2` |
| `exoape.com` | `TWKLausanne` (300/400/500) | — | `TWKLausanne` | — | `/_nuxt/fonts/*.woff2` |
| `unseen.co` | Display custom / `Newsreader` | `Newsreader` | Sans neutra | Mono pontual | Self-hosted `.woff2` |
| `dennissnellenberg.com` | `Dennis Sans` (custom) | — | `Dennis Sans` | — | Self-hosted `.woff2` |
| `cuberto.com` | `Averta` / Sans geométrica | — | Sans geométrica | — | Self-hosted `.woff2` |
| `aristidebenoist.com` | `TNY` (`t.woff2`, condensada) | — | `jws` (`jw.woff2`) | — | Self-hosted `.woff2` |
| *Top 30 (amostra)* | `Anton`, `Mango Grotesque`, `Bueno` | `PSTimes`, `Bodoni Book`, `jjannon-regular`, `Safiro`, `Georgia` | `HelveticaNowDisplay`, `Neue Haas Grotesk`, `Pally` | `JetBrains Mono`, `publico-text-mono` | Mix `.woff2` |

### Regras de Ouro de Pareamento
1. **Regra 1+1:** `Sans + Mono` (`basement.studio`, `lusion.co`) para estúdios tech/3D; `Serif + Sans` (`mthomaz.com`, `PSTimes + HelveticaNeue`) para direção de arte editorial.
2. **Proibido:** misturar duas sans-serifs parecidas (ex.: `Inter` + `Geist`) ou usar `Inter`/`Roboto` padrão sem personalidade.

---

## `#032` — Razão de Escala Tipográfica (`H1 / body`, `H2 / body`, `micro / body`)

Em portfólios premiados, a escala não é modular tímida (`1.25×`). Ela opera por **contraste extremo** entre o título hero e os micro-rótulos de interface.

| Site | `H1` (px / vw) | `H2` (px) | `Body` (px) | `Micro / UI` (px) | Razão `H1 / body` | Razão `micro / body` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `aristidebenoist.com` | `337.5px` (`~23.4vw`) | `50px` (wordmark) | `12px` | `10px` (`6px` índice) | **28.1×** | `0.83×` (`0.50×`) |
| `exoape.com` | `250px` (`17.361vw`) | `24px` (`1.667vw`) | `14px`–`16px` | `14px` | **15.6×–17.8×** | `0.87×` |
| `basement.studio` | `87px` (`~6.04vw`) | `32px`–`48px` | `16px` | `13px` | **5.4×** | `0.81×` |
| `lusion.co` | `36px` (`clamp`) | `24px` | `16px` | `14px`–`14.4px` | **2.25×** (WebGL hero) | `0.87×` |
| `mthomaz.com` | `14px` (brand) / `clamp(18px..)` | `18px` (bio) | `16px`–`18px` | `11px` (card titles) | **1.0×** (bento) | `0.61×` |
| `obys.agency` | `11px` (estado inicial) → `4rem–8rem` | — | `11px` | `11px` | **1.0×** (micro-grid) | `1.0×` |

**Síntese:** Quando o hero é tipográfico (`exoape`, `basement`, `aristide`), `H1 / body` fica entre **5× e 28×**. Quando o hero é WebGL ou Bento (`lusion`, `mthomaz`, `igloo`), a escala comprime para **1×–2.25×** para não competir com a mídia.

---

## `#033` — Tabela de `letter-spacing` Negativo vs. Positivo

O tracking segue uma lei física simples: **quanto maior o corpo, mais negativo o `letter-spacing`; quanto menor e em caixa alta, mais positivo.**

| Faixa / Uso | Tamanho (`px`) | `letter-spacing` Medido | Exemplo Real |
| :--- | :--- | :--- | :--- |
| **Display Gigante** | `250px`–`337.5px` | `-8.1px` a `-11.5px` (`-0.032em` a `-0.046em`) | `exoape.com` (`-11.5px` em `250px`), `aristidebenoist.com` (`-8.1px` em `337.5px`) |
| **H1 Editorial** | `72px`–`96px` | `-3.5px` (`-0.04em`) | `basement.studio` (`87px`, `ls: -3.5px`) |
| **Wordmark / Subtítulo** | `36px`–`50px` | `-1px` a `-1.5px` (`-0.02em` a `-0.03em`) | `aristidebenoist.com` (`50px`, `ls: -1px`) |
| **Bio / Corpo Destacado** | `16px`–`18px` | `-0.3px` a `0px` (`-0.016em`) | `mthomaz.com` (`18px`, `ls: -0.3px`) |
| **Brand / Links Pequenos** | `12px`–`14px` | `-0.2px` a `-0.4px` | `mthomaz.com` (`14px`, `ls: -0.4px`), `aristidebenoist.com` (`12px`, `ls: -0.2px`) |
| **Micro-UI / Uppercase** | `10px`–`14px` | `+0.1px` a `+0.4px` (`+0.02em` a `+0.04em`) | `mthomaz.com` (`11px uppercase`, `ls: +0.4px`), `exoape.com` (`14px`, `ls: +0.1px`), `aristidebenoist.com` (`10px`, `ls: +0.2px`) |

---

## `#034` — `line-height` Exato por Faixa de Tamanho

| Faixa Tipográfica | Tamanho (`px`) | `line-height` Ratio | Valores Medidos Reais |
| :--- | :--- | :--- | :--- |
| **Display Monumental** | `250px`–`337.5px` | `0.73` – `0.90` | `250/183` (`0.73`), `250/226` (`0.90`), `337.5/253.1` (`0.75`) |
| **H1 Grande** | `80px`–`150px` | `0.88` – `0.95` | `87/78` (`0.896`, `basement.studio`), `50/44` (`0.88`, `aristidebenoist.com`) |
| **H1 Médio / Subtítulo** | `24px`–`36px` | `1.10` – `1.33` | `36/39.6` (`1.10`, `lusion.co`), `24/32` (`1.33`, `exoape.com`) |
| **Corpo / Bio** | `16px`–`18px` | `1.45` – `1.50` | `18/26.5` (`1.47`, `mthomaz.com`), `16/24` (`1.50`, `mthomaz.com`) |
| **Links / UI** | `14px` | `1.15` – `1.50` | `14/16.1` (`1.15`, `lusion.co`), `14/21` (`1.50`, `exoape.com`) |
| **Micro-Rótulos** | `10px`–`13px` | `1.00` – `1.45` | `10/10` (`1.00`), `11/13.2` (`1.20`, `obys.agency`), `11/16` (`1.45`, `mthomaz.com`) |

---

## `#035` — Itálico Editorial (`Newsreader`) vs. Proibição de Itálico em Headers de IA

1. **Quando usar itálico editorial (permitido e desejado):**
   - Em **palavras-chave isoladas** dentro de um manifesto ou título em serifada editorial (`Newsreader`, `Safiro`, `Bodoni Book`) para criar ênfase humana e ritmo de revista (ex.: *"Crafting **digital** experiences"*).
   - Em citações curtas ou legendas de case study com fonte itálica verdadeira (*true italic* desenhado, não *oblique* sintético).
2. **Quando é proibido (anti-padrão de IA):**
   - **Nunca** aplicar `font-style: italic` em headers inteiros de sans-serif geométrica (`Inter`, `Geist`, `Space Grotesk`), subtítulos de cards ou badges de status. Isso gera aparência imediata de template genérico de IA.
   - **Nunca** deixar o browser sintetizar itálico (`font-synthesis: none;` obrigatório no CSS).

---

## `#036` — Largura Máxima de Linha (`ch`) em Manifestos e Case Studies

- **Manifestos e introduções de hero:** `38ch` a `52ch` (mantém 2–4 linhas curtas e escaneáveis; ex.: `igloo.inc` e `lusion.co`).
- **Descrições de case studies e corpo editorial:** `45ch` a `65ch` (padrão ouro de legibilidade).
- **Micro-bios e legendas de bento (`mthomaz.com`):** `35ch` a `48ch` para não quebrar o ritmo visual dos cards.
- **Regra CSS:** aplicar `max-width: 58ch; text-wrap: pretty;` em parágrafos e `text-wrap: balance;` em títulos.

---

## `#037` — Dissecção de Efeitos Tipográficos

| Efeito | Como Funciona | Onde Aparece | Regra de Performance / Motion |
| :--- | :--- | :--- | :--- |
| **Split-lines + Mask-reveal** | Texto dividido em linhas; cada linha dentro de um wrapper `overflow: hidden` sobe de `translateY(105%)` para `0%`. | `cuberto.com`, `exoape.com`, `aristidebenoist.com` | `cubic-bezier(0.16, 1, 0.3, 1)` (`out-expo`), `700ms–1700ms`, stagger `30–60ms` por palavra/linha. |
| **Roll / Slot por letra** | Duas cópias da letra empilhadas verticalmente dentro de `overflow: hidden`; no hover, ambas transladam `-100%` no eixo Y. | `lusion.co`, `mthomaz.com` | Apenas `transform: translate3d()`, duração `280ms–350ms`, `cubic-bezier(0.16, 1, 0.3, 1)`. |
| **Scramble / Decode** | Caracteres aleatórios (`A-Z`, `0-9`, `#/@`) ciclam rapidamente antes de assentar no texto final. | `igloo.inc`, `basement.studio` | Usar **apenas** em micro-rótulos mono (`10px–13px`) no hover ou preloader; nunca em parágrafos longos. |
| **Marquee infinito** | Faixa duplicada transladando `-100%` em loop linear. | `obys.agency` | `transform: translate3d(-100.1%, 0, 0)` em GPU; pausar com `prefers-reduced-motion`. |

---

## `#038` — Carregamento de Fontes (`.woff2`, `preload`, `font-display`, Fallback)

1. **Formato único:** 100% dos Top 10 entregam fontes em **`.woff2`** self-hosted (zero Google Fonts externo em runtime, eliminando latência de DNS/TLS).
2. **Preload crítico:** Apenas os 1–2 arquivos `.woff2` usados *above-the-fold* recebem `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
3. **`font-display`:**
   - Corpo e UI: `font-display: swap;` com métricas de fallback ajustadas (`size-adjust`, `ascent-override`) para evitar CLS.
   - Display gigante com preloader (`aristidebenoist.com`, `lusion.co`): `font-display: block;` ou aguardar `document.fonts.ready` antes de liberar a cortina do preloader.
4. **Subset:** Priorizar `latin` (ou variável `latin-wght.woff2` como faz `mthomaz.com` com `Geist`, `Newsreader` e `Onest`).

---

## `#039` — Alinhamento Óptico (Margens Negativas & Ícones SVG)

- **Letras com overhang esquerdo (`T`, `A`, `V`, `W`, `Y`, `J`):** Em títulos display acima de `64px`, a caixa matemática da fonte deixa um recuo visual à esquerda. Aplicar `margin-left: -0.04em` a `-0.07em` (ou `text-indent: -0.05em`) para alinhar a haste visualmente com a coluna do grid.
- **Ícones SVG inline ao lado de texto:** Ícones de seta (`12×12` em `exoape.com`) ou badges precisam de `transform: translateY(-0.05em)` ou `align-items: center` com ajuste fino de `1px–2px` para alinhar ao centro da altura-x (*x-height*), não à caixa da linha.
- **Wordmarks letra-a-letra (`aristidebenoist.com`):** Ajustar `padding-right` / `margin-left` individualmente em caracteres estreitos (`I`) vs. largos (`A`, `R`, `S`).

---

## `#040` — Guia de Piso Tipográfico (Desktop `1440px` vs. Mobile `390px`)

| Papel Tipográfico | Desktop `1440px` (Mínimo Seguro) | Mobile `390px` (Mínimo Seguro) | Observação |
| :--- | :--- | :--- | :--- |
| **Micro-rótulo / Metadata / Badge** | `10px` (ideal `11px–12px`) | `11px` (nunca `< 10px`) | Abaixo de `10px` perde legibilidade em telas não-Retina. |
| **Links de Nav / Botões** | `13px`–`14px` | `14px`–`16px` | Manter área de toque mínima de `44×44px` no mobile. |
| **Corpo de Texto / Bio** | `16px` (ideal `16px–18px`) | `16px` | `16px` no mobile evita zoom automático do iOS em inputs. |
| **Subtítulo / H2** | `24px` | `20px`–`22px` | Usar `clamp(1.25rem, 1.5vw + 0.75rem, 2rem)`. |
| **H1 / Display Hero** | `48px` (editorial) / `36px` (WebGL) | `32px`–`40px` | Usar `clamp()` para evitar overflow horizontal em `390px`. |
