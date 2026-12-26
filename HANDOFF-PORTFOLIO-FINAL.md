# HANDOFF DEFINITIVO — Construção do Portfólio do Daniel Godri Neto

> Este documento consolida **100% do contexto, decisões, temas, proibições, ativos reais e roteiro de execução** para montar o portfólio final com nível de direção de arte de elite.

---

## 1. Identidade, Objetivo & Temas Obrigatórios
- **Dono:** Daniel Godri Neto — Estudante de Ciência da Computação (PUCPR, Curitiba, Brasil). Foco em sistemas (Rust), backend/SQL (FastAPI, PostgreSQL 16), agentes de IA e software testado com limites explícitos.
- **Objetivo:** Um portfólio que dê orgulho de mostrar, com acabamento de **"caixa de relógio fino"** (contenção, tipografia, física óptica, zero aspecto genérico de IA).
- **Temas definidos pelo usuário:**
  1. **Koi real:** usar o motor real de `C:\Users\Mancato\Documents\Github\koi-ascii\index.html` (665 linhas: cardume, comida ao clicar, pétalas, correnteza, presets Kohaku/Ogon/Showa/Neon/Jade) — **NUNCA** formas geométricas simplórias.
  2. **Japão:** estética editorial japonesa contemporânea, selo *hanko* `鯉`, contenção e espaço negativo (*Ma*).
  3. **Matrix / Neo:** modo alternativo ou easter egg coeso (Katakana, `#00ff66`, CRT scanline sutil) sem virar poluição visual.
  4. **Programação:** telemetria discreta, código/benchmarks reais e terminal opcional para devs curiosos.

---

## 2. North Star & Referências Reais
- **North Star 1:1:** `https://mthomaz.com/` (capturado em `.replica/mthomaz-home/ref/` e dissecado em `reverse-engineering/01-mthomaz.md`).
- **Top 10 Reverse Engineering:** `reverse-engineering/BIBLIA-RE-TOP-10.md` (`mthomaz`, `lusion`, `igloo`, `obys`, `basement`, `exoape`, `unseen`, `dennissnell`, `cuberto`, `aristidebenoist`).
- **Bíblia Completa:** `biblia/BIBLIA-DESIGN-ELITE.md` + `biblia/tokens-baseline.json`.

---

## 3. Lições Aprendidas & Proibições Absolutas (Nunca Repetir!)
O usuário reprovou com razão as tentativas anteriores por:
1. Layout genérico de "hero + grid de cards".
2. Imagens cortadas errado ou faltando nos projetos.
3. Canvas com peixe tosco em vez do `koi-ascii` real.
4. Falta de animações reais, falta de scrollbar personalizada e excesso de texto.

**Regra de Ouro:** Ler `governanca/PROIBICOES-DE-DESIGN.md` e rodar `python -I tools/validate_prohibitions.py <dir>` antes de qualquer entrega.

---

## 4. Projetos Reais & Métricas (Com Limites Honestos — Nunca Inventar)
- **Godri Browser (Rust):** Dual-engine (Chromium + Servo), UI nativa, `1,600+` testes automatizados.
- **PulseHook API:** FastAPI + PostgreSQL 16 + Nginx TLS 1.3, `92.37%` cobertura, `113.4×` speedup em 50k rows (`EXPLAIN ANALYZE`).
- **Minecraft Diamond Agent:** Bot autônomo (14 skills), `71/100` runs com diamante de spawns inéditos (Easy, 1 mundo base, IC 95% 62–80%).
- **Overreact:** Lab quantitativo, `54` testes, `+1.36%` ganho médio em `293` trades simulados (sem os 3 melhores dias é indistinguível de zero).
- **Godri-Culling:** Add-on GPU-driven terrain culling para Sodium.
- **HackerRank SQL & WASM Judge:** `17/17` pytest, benchmark `60k` rows SQLite `:memory:` (`76.8×` W1) + juiz `sql.js` WASM no browser.
- **Jokenpô Engine:** 5 modos jogáveis no browser com lógica testada em Node.
- **Carpas ASCII (`koi-ascii`):** Simulador físico/ASCII interativo de 665 linhas.

*(Ver `biblia/frente-09-ativos-reais-daniel.md` para inventário completo de imagens e quais capturas HD `455×570` ainda precisam ser tiradas.)*

---

## 5. Roteiro de Execução Quando o Usuário Autorizar o Código
1. **Estágio A — Clone 1:1 calibrado:** construir a estrutura base fiel ao `mthomaz.com` e rodar `replica.mjs compare` até bater `layout ≥ 95`, `style ≥ 95`, `pixels ≥ 85`, `motion ≥ 90`.
2. **Estágio B — Personalização Daniel:** integrar `koi-ascii` real, modo Matrix, projetos reais e capturas HD na proporção `455×570` (`0.798`).
3. **Estágio C — QA Implacável (Gate de Veto):**
   - Rodar `tools/validate_prohibitions.py`.
   - Rodar os **10 subagentes críticos** (`governanca/CHECKLIST-CRITICO-SUBAGENTES.md`) clicando tudo em desktop e mobile `390×844`.
   - Se 1 subagente reprovar, corrigir antes de mostrar ao usuário.
4. **Estágio D — Portar para `Resume-Portifolio-Vagas`** somente após aprovação final do usuário.
