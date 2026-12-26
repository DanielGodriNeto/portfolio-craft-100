# projeto-graph — portfolio-craft-100

## Objetivo
Criar uma baseline empírica de 100+ portfólios reais, formalizar o checklist "Caixa de Relógio Fino", auditar o portfólio antigo (`Resume-Portifolio-Vagas`), medir 30 portfólios ultra-flashy recentes (`last30days`) e empacotar o processo na skill `portfolio-craft-audit`.

## Arquitetura
- `tools/inspect_site.py` — extrator básico (word count, `border-radius`, paleta, fontes).
- `tools/measure_deep.py` — extrator profundo (`load_ms`, `html_kb`/`css_kb`, `canvas`/`svg`/`video`, `@keyframes`, `backdrop-filter`, `mix-blend-mode`, `clip-path`, `transform_3d`).
- `pesquisa/lote-01..10.md` — 100 fichas padronizadas (#001–#100).
- `pesquisa/last30days-raw.txt` — descobertas do motor `last30days`.
- `pesquisa/lote-11-flashy-30d.md` & `lote-12-sabor-extra.md` — 30 portfólios ultra-flashy (#101–#130) medidos com `measure_deep.py`.
- `MEGA-GUIA-PORTFOLIO-ELITE.md` — síntese executiva, baseline, teoria e checklist.
- `SABOR-E-EXTRA-110.md` — anatomia do "sabor" + 5 arquétipos de elite.
- `auditoria/auditoria-antigo-raw.md` + `auditoria/CRITICA-PORTFOLIO-ANTIGO.md` — raio-X bruto + crítica comparativa (9/19 — 47%).
- `skill/SKILL.md` — skill `portfolio-craft-audit` (instalada em `~/.agents/skills/portfolio-craft-audit/SKILL.md`).

## Estado atual
- Concluído e publicado em `https://github.com/DanielGodriNeto/portfolio-craft-100`.
- Próximo passo: usuário escolher qual dos 5 arquétipos de "Sabor" quer para o novo portfólio flashy.
