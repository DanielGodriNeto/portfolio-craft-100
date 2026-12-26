# projeto-graph — portfolio-craft-100

## Objetivo
Criar uma baseline empírica de 100 portfólios reais, formalizar o checklist "Caixa de Relógio Fino", auditar o portfólio antigo (`Resume-Portifolio-Vagas`) e empacotar o processo na skill `portfolio-craft-audit`.

## Arquitetura
- `tools/inspect_site.py` — extrator Python stdlib-only.
- `pesquisa/lote-01..10.md` — 100 fichas padronizadas (#001–#100).
- `MEGA-GUIA-PORTFOLIO-ELITE.md` — síntese executiva e checklist.
- `auditoria/` — raio-X bruto + crítica comparativa.
- `skill/SKILL.md` — skill reutilizável.

## Regras fixas
- Commits atômicos semânticos (1 unidade lógica = 1 commit).
- Sem atribuição de IA em commits ou arquivos.
- Não alterar `Resume-Portifolio-Vagas` (apenas auditar).

## Estado atual
- Em construção: repo inicializado, lotes sendo commitados atomicamente.
