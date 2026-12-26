# projeto-graph — portfolio-craft-100

## Objetivo
Criar uma baseline empírica de 100 portfólios reais, formalizar o checklist "Caixa de Relógio Fino", auditar o portfólio antigo (`Resume-Portifolio-Vagas`) e empacotar o processo na skill `portfolio-craft-audit`.

## Arquitetura
- `tools/inspect_site.py` — extrator Python stdlib-only.
- `pesquisa/lote-01..10.md` — 100 fichas padronizadas (#001–#100).
- `MEGA-GUIA-PORTFOLIO-ELITE.md` — síntese executiva, baseline, teoria e checklist.
- `auditoria/auditoria-antigo-raw.md` + `auditoria/CRITICA-PORTFOLIO-ANTIGO.md` — raio-X bruto + crítica comparativa (9/19 — 47%).
- `skill/SKILL.md` — skill `portfolio-craft-audit` (instalada em `~/.agents/skills/portfolio-craft-audit/SKILL.md`).

## Regras fixas
- Commits atômicos semânticos (1 unidade lógica = 1 commit).
- Sem atribuição de IA em commits ou arquivos.
- Não alterar `Resume-Portifolio-Vagas` (apenas auditar).

## Estado atual
- Concluído: 100 portfólios dissecados, Mega Guia consolidado, crítica do portfólio antigo entregue (9/19), skill instalada e tudo commitado atomicamente.
- Próximo passo: aguardar decisão do usuário sobre repo remoto (público/privado) e início do novo portfólio flashy.
