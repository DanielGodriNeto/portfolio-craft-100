# Auditoria & Comparativo — `mockup-v2` (`KOI // SHINJUKU-01`)

> Comparação direta entre o Portfólio Antigo, `mockup-v1`, `mockup-v2` e o North Star `mthomaz.com`.

## 1. Evolução Quantitativa (`measure_deep.py`)

| Métrica | Antigo (`Resume-Portifolio-Vagas`) | `mockup-v1` | **`mockup-v2` (`KOI // SHINJUKU-01`)** | `mthomaz.com` |
| :--- | :---: | :---: | :---: | :---: |
| **HTML** | `71.6 KB` | `9.5 KB` | **`11.3 KB`** | `186.4 KB` |
| **Palavras** | `2.016` (PT) / `4.714` (DOM) | `318` | **`298`** | `5.543` |
| **Scan (500 wpm)** | `4,03 min` | `38 s` | **`36 s`** | `665 s` |
| **Escala Display** | `clamp` moderado | `4.75rem` | **`10.5vw–15vw` (`14rem`)** | `13.5vw–22vw` |
| **`backdrop-filter`** | `0` | `1` | **`3` (dock + ribbed glass + overlay)** | `37` |
| **`clip-path`** | `0` | `0` | **`2` (preloader cortina)** | `10` |
| **`transform_3d`** | `0` | `0` | **`2` (cursor + scrub)** | `42` |

## 2. Verificação Real no Navegador (`1440×900` e `390×844`)
- **Console JS & Rede:** `0` erros de console, `8/8` requisições HTTP `200` (`0` 404).
- **Preloader + Mask Reveal:** `000 → 100` com abertura em cortina `clip-path`.
- **Galeria Horizontal + Vidro Canelado:** hover dissipa o vidro canelado, acende a cor do card focado e exibe o cursor `[INSPECT]`.
- **Split-Screen Overlay:** clique em `Godri Browser` abre o case study em tela dividida com métricas reais e `× Close Project`.
- **Dual Theme:** alternância ao vivo **NEO-TOKYO (`#FF2E3B`) ↔ MATRIX (`#00FF66`)** via dock ou tecla `M`.
