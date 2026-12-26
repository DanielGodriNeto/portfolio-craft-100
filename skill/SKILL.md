---
name: portfolio-craft-audit
description: Audita e compara portfólios ou landing pages técnicas contra uma baseline quantitativa de referência usando inspect_site.py, pesquisa paralela em lotes com subagentes, consolidação no framework "Caixa de Relógio Fino" e crítica comparativa acionável.
---

# Portfolio Craft Audit

Processo em 4 fases para coletar métricas reais de sites de referência, consolidar uma baseline objetiva e auditar um portfólio ou site existente sem achismo.

## Fase 1: Coleta quantitativa com `inspect_site.py`

1. Rode `python -I scripts/inspect_site.py <url>` para cada site da amostra (ou alvo da auditoria).
2. Extraia e registre os sinais estruturados:
   - `word_count`, `read_time_sec`, `scan_time_sec`: densidade textual e tempo de escaneamento.
   - `border_radius_values`: geometria dominante (ex.: `0px` / `2px` vs. arredondamentos excessivos).
   - `colors`: paleta efetiva, contraste e uso de acentos.
   - `fonts`: famílias tipográficas carregadas e hierarquia.
   - `tech_signals`: stack detectada, frameworks, fontes externas e dependências visíveis.
3. Salve cada saída em arquivo próprio (JSON/Markdown) antes de qualquer análise qualitativa.

## Fase 2: Pesquisa paralela em lotes com subagentes

1. O orquestrador define o **mapa explícito de arquivos** por lote (um subagente nunca escreve no arquivo de outro).
2. Cada subagente analisa seu lote de URLs combinando os dados do `inspect_site.py` com leitura estrutural da página (hierarquia, copy, prova técnica, microdetalhes).
3. Ao concluir cada lote, faça **commit atômico** imediato (`git add <arquivos-do-lote> && git commit -m "docs(research): ..."`) para garantir que nenhum dado coletado se perca.

## Fase 3: Consolidação da Baseline + Framework "Caixa de Relógio Fino" + Checklist de Elite

1. Agregue as métricas da amostra (medianas, faixas e padrões recorrentes de `word_count`, `scan_time_sec`, `border_radius_values`, `colors`, `fonts`, `tech_signals`).
2. Sintetize os achados no **Framework "Caixa de Relógio Fino"**:
   - Precisão estrutural: cada bloco tem função clara, sem ruído visual nem seções decorativas vazias.
   - Economia de leitura: copy direta, escaneável e ancorada em evidência técnica.
   - Coerência de acabamento: tipografia, espaçamento, raio de borda e contraste alinhados em toda a superfície.
3. Derive o **Checklist de Elite** com critérios binários e verificáveis (passa/falha) baseados na baseline medida.

## Fase 4: Auditoria e crítica comparativa

1. Execute `inspect_site.py` no site/portfólio alvo.
2. Compare os números do alvo diretamente contra a Baseline consolidada (delta de `word_count`, `read_time_sec`, `scan_time_sec`, `border_radius_values`, paleta, tipografia e `tech_signals`).
3. Avalie o alvo item a item no Checklist de Elite e no Framework "Caixa de Relógio Fino".
4. Entregue a crítica comparativa priorizada por impacto: o que cortar, o que ajustar e o que reconstruir, sempre referenciando métricas reais medidas.
