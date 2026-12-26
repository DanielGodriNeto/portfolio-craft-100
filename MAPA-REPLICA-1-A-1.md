# Mapa Mestre — Réplica Pixel-a-Pixel 1:1 de `https://mthomaz.com/`

> **100% baseado em medições reais** extraídas por `replica.mjs capture` (`.replica/mthomaz-home/ref/blueprint.md`, `1440x900/shot.png` e `motion/filmstrip.png`). **Zero chutes.**

---

## 1. Top 5 Portfólios de Referência (Prints Reais Verificados)
1. **`https://mthomaz.com/` (Alvo Principal 1:1):** `pesquisa-v2/prints/mthomaz-01-hero.png`, `mthomaz-02-dark.png`, `mthomaz-03-gombessa-glass.png`, `mthomaz-04-rolex-split.png`.
2. **`https://lusion.co/`:** `pesquisa-v2/prints/lusion-01-hero.png`, `lusion-02-hover.png`.
3. **`https://www.igloo.inc/`:** `pesquisa-v2/prints/igloo-01-hero.png`, `igloo-02-showcase.png`.
4. **`https://obys.agency/`:** `pesquisa-v2/prints/obys-01-hero.png`, `obys-02-grid-hover.png`.
5. **`https://basement.studio/`:** `pesquisa-v2/prints/basement-01-hero.png`, `basement-02-hover.png`.

---

## 2. Blueprint Técnico Real de `https://mthomaz.com/` (`1440×900`)

### 2.1 Tokens Exatos
- **Background:** `--bg: #dededa`, `--card-bg: #e8e8e4`, `--panel: #f6f5f1`, `--intro-bg: #141414`.
- **Halos:** `.ambient__b1` (`1506×1506px`, `radial-gradient(closest-side, #ffffff 0%, #ffffffb3 30%, #ffffff47 62%, #0000 100%)`) + `.ambient__b2` (`1049×1049px`, `radial-gradient(closest-side, #f1f1ee 0%, #f2f2ee99 38%, #0000 100%)`).
- **Texto:** `--fg: #141414`, `--muted: #52524d`, `#777777` (marca), `#ffffff` / `#ffffffeb` (dock).
- **Fontes:** `Geist` (`400, 500, 600, 650`), `Bebas Neue` (`400`), `Newsreader` (`200..800`), `Manrope` (`400`).
- **Escala Tipográfica:** Bio `18/26.5px` (`ls -0.3`), Marca `14/13.3px` (`ls -0.4`), Título do card `11/16px` (`Geist 500 uppercase ls 0.4`).

### 2.2 Layout & Dimensões Exatas
- **Header Marca (`[16, 14, 96×46]`):** `Michel Thomaz` com micro-ícone SVG `12×10px` à esquerda.
- **Dock Central (`[639, 14, 163×46]`):** pílula `999px`, `#00000061`, `box-shadow: #00000047 0 12px 40px`, 2 bordas especulares `.glass__rim--a` e `.glass__rim--b` (`linear-gradient(135deg, ...)` + `0.5px` inset branco), 3 botões SVG (`51×35px` cada: Work `24×24`, About me `20×20`, Email `19×19`).
- **Controles Direita:** `follow__toggle` (`[1296, 14, 44×46]`) + `theme-toggle` (`[1340, 14, 44×46]`, dot `15×15px` metade branco/preto).
- **Manifesto (`.feature-bio`):** `[341, 178, 758×79]` centralizado.
- **Faixa Horizontal de Cards (`.feature-tile`):** `396×520px`, `gap: 8px` (`x: 16, 420, 824, 1228`, `y: 374`), **cantos retos (`0px`)**, rótulo `11px` **acima** da imagem (duplicado em 2 `<span>` para efeito roll no hover), imagem `455×570px` com `scale(1.15)` dentro de `.feature-image-crop`.

### 2.3 Animações Reais Medidas (`filmstrip.png` + Declared Animations)
1. **Intro (`0ms → 2000ms+`):** tela `#141414` com flash rápido de 30 imagens centralizadas (`opacity 0→1→0` a cada `67–100ms`).
2. **Entrada da Bio (`5100ms`):** `filter: blur(9px) → blur(0px)` + `translateY(9.9px) → 0` em `920ms` (`cubic-bezier(0.22, 1, 0.36, 1)`).
3. **Entrada dos Cards (`5100ms`):**
   - `.feature-motion`: `translate3d(506px, 474px, 0) rotate(-4.5deg) scale(0.7)` → `translate3d(0,0,0) scale(1)` em `600ms` (`cubic-bezier(0.46, 0, 0.09, 1)`).
   - `.feature-image-crop`: `clip-path: inset(0 0 100%)` → `inset(0 0 0%)` em `180ms`.
   - `img`: `scale(1.45)` → `scale(1.15)` em `600ms`.

---

## 3. Protocolo Pós-Confirmação
1. **Estágio A — Clone 1:1 + `replica.mjs compare`:** construir `mthomaz-1a1/` fielmente e iterar com `replica.mjs compare` até bater `layout ≥ 95`, `style ≥ 95`, `pixels ≥ 85`, `motion ≥ 90`.
2. **Estágio B — Auditoria com 10 Subagentes Caça-Bugs:** 10 subagentes clicando e testando cada parte (imagens, crops, animações, temas, split-screen, mobile 390px, console/rede).
3. **Estágio C — Personalização Daniel Godri Neto:** aplicar identidade Koi/Japão/Matrix e projetos reais após o clone 1:1 estar perfeito.
