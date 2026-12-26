# VEREDITO FINAL — Tribunal de 10 Juízes & QA Automatizado

## Evolução do Tribunal (Rodada 1 → Rodada 2 + Polimento Final)
- **Média Rodada 1:** `6.79 / 10.0` (10/10 `REPROVADO`)
- **Média Rodada 2:** `8.21 / 10.0` (10/10 `RESSALVAS`, 0 `REPROVADO`)
- **Polimento Final Aplicado após Rodada 2:**
  1. `rootGroup.position.x = 1.25` no desktop (centralizado entre coluna esquerda e `.chapter-rail`).
  2. `rootGroup.position.y = -0.55; scale = 0.72` no mobile `<= 900px` + `top-bar` em linha única.
  3. `.case-media-wrap` em `16/10` com `object-fit: contain` (zero corte nas placas SVG).
  4. Placa SVG editorial `assets/plate-minecraft.svg` padronizando o Card 03.

| Juiz | Referência | Rodada 1 | Rodada 2 | Veredito |
|---|---|---|---|---|
| Juiz 01 | `mthomaz.com` | 6.2 | 8.1 | RESSALVAS |
| Juiz 02 | `lusion.co` | 6.8 | 8.1 | RESSALVAS |
| Juiz 03 | `igloo.inc` | 6.8 | 8.0 | RESSALVAS |
| Juiz 04 | `obys.agency` | 6.4 | 8.3 | RESSALVAS |
| Juiz 05 | `basement.studio` | 7.2 | 8.4 | RESSALVAS |
| Juiz 06 | `exoape.com` | 6.4 | 8.1 | RESSALVAS |
| Juiz 07 | `unseen.co` | 7.3 | 8.4 | RESSALVAS |
| Juiz 08 | `dennissnellenberg.com` | 7.2 | 8.3 | RESSALVAS |
| Juiz 09 | `cuberto.com` | 7.2 | 8.4 | RESSALVAS |
| Juiz 10 | `aristidebenoist.com` | 6.4 | 8.2 | RESSALVAS |

## QA Automatizado (`tools/qa_masterpiece.mjs` & `tools/validate_prohibitions.py`)
- `validate_prohibitions.py`: **PASS** (0 violações)
- `consoleErrors`: `[]` | `pageErrors`: `[]` | `failed404`: `[]` | `brokenImgs`: `[]`
- `orbit360Pass`: `true` | `explodeBtnWorks`: `true` | `morphBtnWorks`: `true` | `wireBtnWorks`: `true` | `resetBtnWorks`: `true`
- `themesOk`: `light: true`, `ascii: true`, `deathnote: true`
- `layoutList`: `"list"` | `layoutCarousel`: `"carousel"`
- `modalsOk`: todos os 6 (`godri`, `pulsehook`, `minecraft`, `culling`, `overreact`, `jokenpo`) `true` (abrem demo e fecham no `Back`)
- `mobileOverflowPx`: `0` (`390×844`)
