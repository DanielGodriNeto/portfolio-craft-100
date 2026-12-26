# 05 — Skills Instaladas, Plugins do Marketplace & Workflow Correto

## 1. Skills que Você JÁ Tem Instaladas
- **`hallmark`** — Anti-*AI slop*: define direção estética real e barra padrões genéricos antes do código.
- **`emil-design-eng`** + **`apple-design`** — Polimento tátil, física *spring*, materiais e contenção.
- **`animation-reverse-engineering`** + **`animate`** — Disseca um vídeo de animação real quadro a quadro e porta para React + Framer Motion.
- **`replica`** — Para replicar fielmente um layout **já aprovado** (Figma/Stitch ou referência), nunca para inventar 4 temas do zero.
- **`break-ui`** — Stress-test de UI com dados extremos.

## 2. Plugins do Marketplace Úteis
- **Já instalado:** `Stitch Design` (`antigravity-plugins-official/plugin/stitch`) — permite desenhar e aprovar telas em canvas visual antes de codar.
- **Para instalar se quiser:**
  - `Figma` (`antigravity-plugins-partners/plugin/figma`) — design-to-code real a partir de arquivo Figma.
  - `Mobbin` (`antigravity-plugins-partners/plugin/mobbin`) — 600k+ telas reais de apps como referência.
  - `Subframe` (`antigravity-plugins-partners/plugin/subframe`) — design visual em HTML/CSS com tokens.
  - `Blender` / `Tripo 3D` / `Meshy` — caso queira gerar/editar `.glb` reais em vez de usar primitivas.

## 3. O Workflow que Evita os Erros do Chat Anterior
1. **Visual primeiro (Stitch ou Figma):** Aprovar o layout da 1ª dobra antes de escrever código.
2. **1 Dobra por vez:** Travar na 1ª dobra até ela aguentar comparação lado a lado com a referência; só depois construir o resto.
3. **Ativos reais apenas:**
   - Nada de `TorusKnotGeometry` ou `(o)(o)` digitado na mão.
   - Projetos mostram **apps reais rodando** (Koi, Jokenpô, SQL WASM) ou **vídeos/capturas reais** dos sistemas (Godri Browser, Minecraft Agent, Godri-Culling).
4. **Juízes cegos e honestos:** Comparar print vs print lado a lado em modelo forte, **sem** mandar lista de "melhorias" induzindo nota alta.
5. **QA técnico ≠ Nota de design:** `0 erros no console` é o piso mínimo, nunca prova de que o site está bonito.
