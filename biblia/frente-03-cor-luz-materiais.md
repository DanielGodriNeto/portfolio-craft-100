# Frente 03 — Ciência de Cor (OKLCH/APCA), Luz, Materiais & Glassmorfismo (#021–#030)

> Síntese técnica extraída dos arquivos `reverse-engineering/01..10.md` e `BIBLIA-RE-TOP-10.md`, com conversões matemáticas exatas para **OKLCH**, **WCAG 2.1** e **APCA (`Lc`)**.

---

## #021 — Conversão das Paletas Reais para OKLCH

O espaço **OKLCH** (`oklch(L% C H)`) separa Luminosidade perceptual (`L`), Croma (`C`) e Matiz (`H`), permitindo calibrar contraste e acento sem distorções de sRGB.

| # | Site | Fundo (`--bg`) | OKLCH Fundo | Texto Principal | OKLCH Texto | Acento | OKLCH Acento |
|---|---|---|---|---|---|---|---|
| 01 | **Michel Thomaz** | `#f6f5f1` | `oklch(97.0% 0.005 95)` | `#141414` | `oklch(19.1% 0.000 0)` | `#141414` | `oklch(19.1% 0.000 0)` |
| 02 | **Lusion** | `#f0f1fa` | `oklch(96.0% 0.012 281)` | `#2b2e3a` | `oklch(30.3% 0.022 274)` | `#1a2ffb` | `oklch(48.0% 0.287 266)` |
| 03 | **Igloo** | `#000000` | `oklch(0.0% 0.000 0)` | `#ffffff` | `oklch(100.0% 0.000 0)` | `#a0a5b1` | `oklch(72.2% 0.018 268)` |
| 04 | **Obys** | `#000000` | `oklch(0.0% 0.000 0)` | `#ffffff` | `oklch(100.0% 0.000 0)` | `#ffffff` | `oklch(100.0% 0.000 0)` |
| 05 | **Basement** | `#000000` | `oklch(0.0% 0.000 0)` | `#ffffff` | `oklch(100.0% 0.000 0)` | `#ff4d00` | `oklch(66.8% 0.224 37)` |
| 06 | **Exo Ape** | `#0d0e13` | `oklch(16.5% 0.011 276)` | `#ffffff` | `oklch(100.0% 0.000 0)` | `#e0ccbb` | `oklch(85.7% 0.032 63)` |
| 07 | **Unseen** | `#f1edeb` | `oklch(94.9% 0.005 49)` | `#212121` | `oklch(24.8% 0.000 0)` | `#efded9` | `oklch(91.3% 0.020 37)` |
| 08 | **Dennis Snellenberg** | `#1c1d20` | `oklch(23.1% 0.006 271)` | `#ffffff` | `oklch(100.0% 0.000 0)` | `#455ce9` | `oklch(54.4% 0.213 270)` |
| 09 | **Cuberto** | `#ffffff` | `oklch(100.0% 0.000 0)` | `#161616` | `oklch(20.0% 0.000 0)` | `#01d7fd` | `oklch(81.0% 0.144 217)` |
| 10 | **Aristide Benoist** | `#1e1e1e` | `oklch(23.5% 0.000 0)` | `#bac4b8` | `oklch(80.9% 0.020 140)` | `#cc9933` | `oklch(71.4% 0.129 81)` |

**Padrão observado:**
- Fundos claros operam entre `L = 94.9%` e `100%` com croma mínimo (`C ≤ 0.012`).
- Fundos escuros operam entre `L = 0%` e `23.5%` com croma neutro (`C ≤ 0.011`).

---

## #022 — Contraste WCAG 2.1 + APCA (`Lc`) nos Top 10

O **APCA** (`Lc`) mede a polaridade perceptual (positivo = texto escuro em fundo claro; negativo = texto claro em fundo escuro). Meta recomendada: `|Lc| ≥ 90` para corpo principal, `|Lc| ≥ 75` para secundário e `|Lc| ≥ 60` para micro-rótulos.

| Site | Principal (WCAG / APCA) | Secundário (WCAG / APCA) | Micro-rótulo (WCAG / APCA) |
|---|---|---|---|
| **01. Michel Thomaz** | `#141414` — **16.89:1** / `Lc 99.0` | `#52524d` — **7.20:1** / `Lc 81.3` | `#777777` — **4.10:1** / `Lc 65.1` |
| **02. Lusion** | `#2b2e3a` — **12.01:1** / `Lc 91.9` | `#0016ec` — **8.03:1** / `Lc 79.9` | `#e4e6ef` — **1.11:1** / `Lc 0.0` (superfície) |
| **03. Igloo** | `#ffffff` — **21.00:1** / `Lc -107.9` | `#a0a5b1` — **8.51:1** / `Lc -53.5` | `#a0a5b1` — **8.51:1** / `Lc -53.5` |
| **04. Obys** | `#ffffff` — **21.00:1** / `Lc -107.9` | `#c9c9c9` — **12.68:1** / `Lc -73.9` | `#c9c9c9` — **12.68:1** / `Lc -73.9` |
| **05. Basement** | `#ffffff` — **21.00:1** / `Lc -107.9` | `#c4c4c4` — **12.04:1** / `Lc -70.9` | `#757575` — **4.56:1** / `Lc -29.6` |
| **06. Exo Ape** | `#ffffff` — **19.28:1** / `Lc -107.6` | `#e0ccbb` — **12.42:1** / `Lc -77.3` | `#e4e0db` — **14.67:1** / `Lc -87.9` |
| **07. Unseen** | `#212121` — **13.84:1** / `Lc 92.8` | `#424242` — **8.64:1** / `Lc 83.1` | `#d6d6d6` — **1.25:1** / `Lc 11.3` (decorativo) |
| **08. Dennis Snellenberg** | `#ffffff` — **16.85:1** / `Lc -106.2` | `#999d9e` — **6.16:1** / `Lc -47.2` | `#d2d2d2` — **11.15:1** / `Lc -77.6` |
| **09. Cuberto** | `#161616` — **18.10:1** / `Lc 104.8` | `#6f6f6f` — **5.02:1** / `Lc 74.8` | `#8f8f8f` — **3.23:1** / `Lc 59.6` |
| **10. Aristide Benoist** | `#bac4b8` — **9.27:1** / `Lc -67.4` | `#bac4b8` — **9.27:1** / `Lc -67.4` | `#cc9933` — **6.49:1** / `Lc -50.0` |

---

## #023 — Receita Exata de Halos Radiais (`.ambient__b1` / `.ambient__b2`)

Extraído de `01-mthomaz.md`: os halos criam profundidade orgânica sem poluir o fundo neutro.
- **`.ambient__b1`:**
  - Gradiente: `radial-gradient(closest-side, #ffffff 0%, #ffffffb3 30%, #ffffff47 62%, #0000 100%)`
  - Opacidades nos stops: `100%` (`0%`) → `70%` (`30%`) → `28%` (`62%`) → `0%` (`100%`).
  - Animação `roam1`: `31000ms`, `infinite`, `alternate`, `ease-in-out`, `transform: translate3d(...) scale(1 → 1.12 → 0.94 → 1.08)`.
- **`.ambient__b2`:**
  - Gradiente: `radial-gradient(closest-side, #f1f1ee 0%, #f2f2ee99 38%, #0000 100%)`
  - Opacidades nos stops: `100%` (`0%`) → `60%` (`38%`) → `0%` (`100%`).
  - Animação `roam2`: `41000ms`, `infinite`, `alternate`, `ease-in-out`, `transform: translate3d(...) scale(1 → 1.15 → 0.9)`.
- **Dimensões recomendadas:** `55vw` a `75vw` com `border-radius: 50%` e `pointer-events: none`.

---

## #024 — Dissecção Matemática de Bordas Especulares (`.glass__rim`)

O efeito de vidro físico exige **rim duplo** (luz incidente a `135deg`) somado a `box-shadow` inset sub-pixel (`0.5px`), evitando bordas sólidas artificiais:

```css
/* Camada A: reflexo difuso */
.glass__rim--a {
  background: linear-gradient(135deg, #0000 0%, #ffffff1f 33%, #ffffff66 66%, #0000 100%);
  /* Opacidades: 0% -> 12% -> 40% -> 0% */
}

/* Camada B: pico especular */
.glass__rim--b {
  background: linear-gradient(135deg, #0000 0%, #ffffff52 33%, #ffffff99 66%, #0000 100%);
  /* Opacidades: 0% -> 32% -> 60% -> 0% */
}

/* Borda física sub-pixel + profundidade */
.glass-surface {
  border-radius: 999px;
  box-shadow:
    #ffffff80 0px 0px 0px 0.5px inset,
    #ffffff40 0px 1px 3px 0px inset,
    #00000059 0px 1px 4px 0px;
}
```

---

## #025 — Valores Reais de `backdrop-filter` em Docks e Overlays

Valores medidos nos sites que utilizam vidro real:
- **Michel Thomaz (`01-mthomaz.md`):**
  - Dock principal: `backdrop-filter: blur(18px) saturate(1.4);`
  - Overlays/cards: `backdrop-filter: blur(16px) saturate(1.4);`
  - Micro-pills: `backdrop-filter: blur(6px);`
  - Variáveis dinâmicas: `blur(var(--gb, 12px)) saturate(var(--gs, 140%))`
- **Cuberto (`09-cuberto.md`):**
  - Superfícies de alto contraste: `backdrop-filter: blur(12px) saturate(300%);`
  - Overlays secundários: `blur(8px)` e `blur(15px)`.
- **Exo Ape (`06-exoape.md`):**
  - Overlay/menu: `backdrop-filter: blur(20px);`

---

## #026 — Transições de Tema Claro/Escuro (`theme-fade`)

Em `01-mthomaz.md`, o `button.theme-toggle` alterna o tema global. Os tokens que devem transicionar simultaneamente são:
- `--bg` (`#dededa` ↔ `#141414`)
- `--card-bg` (`#e8e8e4` ↔ `#1c1d20`)
- `--panel` (`#f6f5f1` ↔ `#0d0e13`)
- `--fg` (`#141414` ↔ `#ffffff`)
- `--muted` (`#52524d` ↔ `#999d9e`)
- `--line` (`#1010101f` ↔ `#ffffff1f`)

**Timing:** `transition: background-color 320ms cubic-bezier(0.22, 1, 0.36, 1), color 320ms cubic-bezier(0.22, 1, 0.36, 1), border-color 320ms cubic-bezier(0.22, 1, 0.36, 1);`. Nunca aplicar `transition: all` para evitar repaints em layout.

---

## #027 — Opacidade Real de Grain / Noise

- **Faixa segura:** `opacity: 0.02` a `0.05` (`2%` a `5%`). Acima de `0.06`, o ruído suja a tipografia `11px–14px` e reduz o contraste APCA.
- **Implementação recomendada:** SVG inline `feTurbulence` (`baseFrequency="0.8"`, `numOctaves="3"`) com `mix-blend-mode: overlay` (fundos escuros) ou `soft-light` (fundos claros), `pointer-events: none` e `z-index` acima do canvas mas abaixo dos modais.

---

## #028 — Catálogo de Cores de Acento & Regra dos 5–10%

Nos Top 10, o acento cromático **nunca** domina o fundo; ele ocupa **5% a 10% da área visível** (CTAs, badges, cursores, indicadores de estado):
- **Lusion:** `#1a2ffb` (`oklch(48.0% 0.287 266)`) em pills e links sobre `#f0f1fa`.
- **Basement:** `#ff4d00` (`oklch(66.8% 0.224 37)`) pontual sobre `#000000`.
- **Dennis Snellenberg:** `#455ce9` (`oklch(54.4% 0.213 270)`) no botão magnético e indicador ativo.
- **Cuberto:** `#01d7fd` (`oklch(81.0% 0.144 217)`) em destaques interativos sobre `#ffffff`.
- **Aristide Benoist:** `#cc9933` (`oklch(71.4% 0.129 81)`) em micro-rótulos sobre `#1e1e1e`.

---

## #029 — Duotone e Dessaturação (`grayscale` vs Cor Plena)

Inspirado em `obys.agency` e `mthomaz.com`:
- **Estado repouso:** thumbnails e mídia secundária em `filter: grayscale(100%) contrast(1.05);` para manter a paleta editorial neutra.
- **Estado foco (`:hover` / ativo):** transição suave para `filter: grayscale(0%) contrast(1);` em `300ms cubic-bezier(0.22, 1, 0.36, 1)`.
- **Regra:** nunca aplicar `grayscale` em texto ou ícones de status.

---

## #030 — Matriz de Contraste sobre Canvas Animado (`koi-ascii` / `Matrix`)

Para garantir legibilidade (`APCA |Lc| ≥ 75` e `WCAG ≥ 4.5:1`) sobre canvas animado:

| Camada | Opacidade do Canvas | Scrim / Backdrop atrás do Texto | Cor do Texto | Resultado |
|---|---|---|---|---|
| **Canvas `koi-ascii` (fundo claro `#f6f5f1`)** | `0.12` – `0.18` | `radial-gradient` `#f6f5f1` (`85%` centro → `0%` borda) | `#141414` | `Lc ≥ 90` garantido |
| **Canvas `Matrix` (fundo escuro `#0d0e13`)** | `0.15` – `0.25` | `backdrop-filter: blur(8px)` + `#0d0e13cc` | `#ffffff` | `Lc ≤ -95` garantido |
| **Dock flutuante sobre canvas** | Qualquer | `#00000061` + `blur(18px) saturate(1.4)` | `#ffffff` | `Lc ≤ -90` garantido |
| **Micro-rótulo sobre canvas** | `≤ 0.15` | Evitar texto `< 12px` sem scrim sólido | `#52524d` / `#c4c4c4` | `|Lc| ≥ 70` |
