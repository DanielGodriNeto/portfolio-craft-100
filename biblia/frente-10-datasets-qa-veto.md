# Frente 10 — Arquitetura da Bíblia, Datasets Estruturados & Sistema de QA/Veto (#091–#100)

Consolidação da frente final de governança, datasets e portões automáticos de qualidade.

## #091 — Bíblia Única Estruturada (`BIBLIA-DESIGN-ELITE.md`)
- Centraliza as 10 frentes (arquitetura, tipografia, cor, motion, canvas, responsividade, copy, performance, SEO e QA) com índice navegável por âncoras.
- Cada regra aponta para o token correspondente em `biblia/tokens-baseline.json` e para o critério de verificação.

## #092 — Exportação de Tokens em JSON (`biblia/tokens-baseline.json`)
- Dataset estruturado com os tokens exatos de **mthomaz.com** (`editorial-light`) e **lusion.co** (`cinema-dark`).
- Inclui cores, escalas tipográficas (`minMetaPx: 11`, `minBodyPx: 14`), espaçamentos, raios, curvas `cubic-bezier`, breakpoints (`320`, `375`, `390`, `768`, `1440`) e metas do `replica.mjs compare`.

## #093 — Versionamento de Prints e Filmstrips
- Estrutura padrão de evidências por site e estado:
  - `evidencias/<site>/load/`
  - `evidencias/<site>/hover/`
  - `evidencias/<site>/scroll/`
  - `evidencias/<site>/case/`
- Cada captura registra viewport, timestamp e hash/commit correspondente.

## #094 — Memória Viva em `projeto-graph/INDEX.md`
- Mantém arquitetura, módulos, regras fixas, estado atual, últimas entregas e próximo passo sempre sincronizados após mudanças estruturais.

## #095 — Script Validador Automático (`tools/validate_prohibitions.py`)
- Implementado em Python stdlib (`sys.stdout.reconfigure(encoding='utf-8')`).
- Audita diretórios HTML/CSS contra `governanca/PROIBICOES-DE-DESIGN.md`:
  - Fontes `< 11px`
  - Tags `<img>` sem `width` e `height`
  - Ausência de `prefers-reduced-motion`
  - Ausência de `cubic-bezier(...)`
  - Gradientes roxo-azul genéricos

## #096 — Gate Numérico Obrigatório (`replica.mjs compare`)
- Aprovação condicionada a todos os quatro limiares mínimos:
  - `layout >= 95`
  - `style >= 95`
  - `pixels >= 85`
  - `motion >= 90`

## #097 — Relatório Padronizado dos 10 Subagentes Caça-Bugs
- Formato único por item auditado:
  - **ID / Frente**
  - **Status**: `PASS` ou `FAIL`
  - **Evidência**: caminho do screenshot / log de console
  - **Ação corretiva** (quando `FAIL`)

## #098 — Regra de Veto Absoluto
- Qualquer `FAIL` envolvendo **imagem cortada/esticada**, **recurso 404** ou **erro de console (`console.error`)** bloqueia imediatamente a entrega, independentemente da média numérica.

## #099 — Lições Aprendidas
- Nunca confiar em médias visuais sem checar CLS (`width`/`height` em `<img>`) e `overflow-x` em `320px`/`375px`.
- Nunca usar `linear` ou `ease` genérico em reveals editoriais.
- Nunca misturar múltiplos idiomas no mesmo DOM visível.

## #100 — Empacotamento na Skill `portfolio-craft-audit`
- Todo o pipeline (baseline -> tokens -> validação automática -> `replica.mjs compare` -> caça-bugs com veto) é reutilizável via skill `portfolio-craft-audit`.
