# HANDOFF DEFINITIVO PARA NOVO CHAT — Portfólio Daniel Godri Neto

> Leia este arquivo + `pesquisa-v3/01..05.md` + `reverse-engineering/BIBLIA-RE-TOP-10.md` antes de propor ou escrever qualquer código.

## 1. Quem é o Dono & Temas
- **Nome:** Daniel Godri Neto — Estudante de Ciência da Computação (PUCPR, Curitiba, Brasil).
- **GitHub:** `https://github.com/DanielGodriNeto`
- **Temas desejados:** Programação/Sistemas, Japão (*Ma*, selo *hanko* `鯉`), Koi real (`koi-ascii`), e (se couber com elegância, sem virar bagunça) Matrix / Death Note **apenas com ASCII/Braille gerado algoritmicamente de imagem real**.

## 2. Projetos Reais & Métricas Honestamente Medidas
- **Godri Browser (Rust):** Dual-engine (Chromium + Servo), UI nativa, `1,600+` testes automatizados.
- **PulseHook API:** FastAPI + PostgreSQL 16 + Nginx TLS 1.3, `92.37%` cobertura, `113.4×` speedup em 50k rows (`EXPLAIN ANALYZE`).
- **Minecraft Diamond Agent:** Bot autônomo (14 skills), `71/100` runs com diamante de spawns inéditos (Easy, 1 mundo base, IC 95% 62–80%).
- **Overreact:** Lab quantitativo, `54` testes, `+1.36%` ganho médio em `293` trades simulados (limite explícito: sem os 3 melhores dias é indistinguível de zero).
- **Godri-Culling:** Add-on GPU-driven terrain culling para Sodium.
- **HackerRank SQL & WASM Judge:** `17/17` pytest, benchmark `60k` rows SQLite `:memory:` (`76.8×` W1) + juiz `sql.js` WASM no browser.
- **Jokenpô Engine:** 5 modos jogáveis no browser com lógica testada em Node.
- **Carpas ASCII (`koi-ascii`):** Simulador físico/ASCII interativo real de 665 linhas (`C:\Users\Mancato\Documents\Github\koi-ascii\index.html`).

## 3. Vetos Absolutos (Aprendidos no Chat Anterior)
1. **PROIBIDO** usar `THREE.TorusKnotGeometry` ou primitivas de tutorial como peça central 3D. Use o `koi-clean.html` real, um `.glb` real (Spline/Sketchfab CC0) ou editorial puro.
2. **PROIBIDO** digitar ASCII art na mão (`(o)(o)`). Só use ASCII/Unicode Braille gerado por script a partir de imagem real.
3. **PROIBIDO** criar "mini-demos" falsas de 2 botões fingindo rodar um sistema. Ou embute o app real (Koi, Jokenpô, SQL WASM), ou mostra vídeo/captura real.
4. **PROIBIDO** construir o site inteiro no escuro. Use **Stitch** (já instalado) ou **Figma** para aprovar o visual da 1ª dobra primeiro, e construa **1 dobra por vez** em **Next.js/React + Tailwind + Motion + GSAP (gratuito) + React Bits / Motion Primitives**.
5. **PROIBIDO** inflar nota com juízes que só checam console limpo. Comparação visual lado a lado com `mthomaz.com` / `lusion.co` / `basement.studio` é obrigatória.

---

## 4. Prompt Inicial Pronto para Colar no Novo Chat

```text
Vamos construir meu portfólio do zero em React/Next.js + Tailwind + Motion + GSAP (suite gratuita) + Lenis, seguindo estritamente o handoff em:
C:\Users\Mancato\Documents\Github\portfolio-craft-100\pesquisa-v3\HANDOFF-NOVO-CHAT.md

Antes de escrever qualquer código:
1. Leia `pesquisa-v3/HANDOFF-NOVO-CHAT.md`, `pesquisa-v3/05-skills-plugins-e-workflow.md` e `pesquisa-v3/06-reddit-design-com-ia-last30days.md`.
2. Ative e leia as skills `hallmark` e `emil-design-eng` para definir a direção de arte (zero AI slop, zero TorusKnotGeometry, zero ASCII digitado na mão, zero demo falsa).
3. Use o plugin `Stitch` (ou me proponha 2 direções visuais claras com foco em contenção japonesa + meu simulador real `koi-ascii` como protagonista) para EU aprovar o visual da 1ª dobra antes de codarmos.
4. Só depois da minha aprovação visual da 1ª dobra vamos implementar seção por seção.
```
