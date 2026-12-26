# portfolio-craft-100

Pesquisa quantitativa e qualitativa de **100 portfólios reais de elite**, consolidação da teoria da **"Caixa de Relógio Fino"** (detalhes invisíveis de acabamento), checklist auditável de qualidade e crítica comparativa do portfólio antigo (`Resume-Portifolio-Vagas`).

## Estrutura

- `tools/inspect_site.py`: extrator quantitativo (word count, tempo de leitura/varredura, `border-radius`, paleta, fontes, sinais de stack).
- `pesquisa/lote-01.md` .. `lote-10.md`: 100 portfólios dissecados (#001 a #100) em 10 arquétipos.
- `MEGA-GUIA-PORTFOLIO-ELITE.md`: baseline quantitativa, teoria "Caixa de Relógio Fino", checklist de elite e os diferenciais que faltam para um site ser especial.
- `auditoria/auditoria-antigo-raw.md`: raio-X bruto do portfólio antigo.
- `auditoria/CRITICA-PORTFOLIO-ANTIGO.md`: crítica comparativa contra a baseline e plano P0/P1/P2.
- `skill/SKILL.md`: cópia versionada da skill `portfolio-craft-audit`.
- `projeto-graph/INDEX.md`: mapa de arquitetura e estado do projeto.

## Uso rápido

```powershell
python -I tools/inspect_site.py https://exemplo.com
```
