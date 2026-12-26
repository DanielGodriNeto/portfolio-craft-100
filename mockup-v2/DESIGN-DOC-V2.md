# Design Doc & Auto-Crítica — `mockup-v2` (`KOI // SHINJUKU-01`)

> Direção de arte inspirada em `mthomaz.com`, `lusion.co`, `igloo.inc`, `obys.agency`, `basement.studio` e `exoape.com`, integrada ao tema **Koi + Japão + Matrix + Neo + Programação**.

## 1. Paleta & Tokens Reais (Extraídos do `motion-dna-raw.json`)
- **Base:** `#050507` (preto abissal), `#0D0F14` (superfície), `#F4F2EC` (papel/creme editorial).
- **Acento Dual:** `#FF2E3B` (**NEO-TOKYO** Koi Vermilion) ↔ `#00FF66` (**MATRIX** Neo Phosphor).
- **Curvas Reais (`mthomaz.com`):**
  - `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`
  - `--ease-dock: cubic-bezier(0.16, 1, 0.3, 1)`
  - `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)`

## 2. Arquitetura de Experiência
1. **Preloader `000 → 100`** com kanji `鯉` e abertura em cortina `clip-path`.
2. **Dock Central Glassmórfico** (`backdrop-filter: blur(18px) saturate(180%)`) + relógio ao vivo de Curitiba (`BRT`) + toggle `NEO-TOKYO / MATRIX` (`[M]`).
3. **Hero Editorial Assimétrico:** tipografia monumental `clamp(3.6rem, 11.5vw, 11rem)` com mask reveal + telemetria viva.
4. **Galeria Horizontal Cinematográfica (`380×500px`):** 6 projetos reais com camada de **vidro canelado (*ribbed glass*)** que se dissipa no hover, contraste P&B vs cor plena no foco e abertura em **Case Study Split-Screen Overlay**.
5. **Tipografia Monumental em Scrub + Neo-Koi Lab:** texto gigante `SYSTEMS · AI · CRAFT` deslizando atrás da seção + terminal interativo e controle do lago de carpas Koi articuladas.

## 3. Auto-Crítica Pré-Código (Contenção)
- **Risco 1:** Poluição visual se o canvas competir com o texto. **Solução:** canvas com opacidade controlada (`0.82`) e cards com fundo translúcido escuro (`rgba(13, 15, 20, 0.88)`).
- **Risco 2:** `prefers-reduced-motion` e mobile `390px`. **Solução:** desativar animações contínuas em `reduced-motion` e converter galeria horizontal em coluna limpa no mobile.
