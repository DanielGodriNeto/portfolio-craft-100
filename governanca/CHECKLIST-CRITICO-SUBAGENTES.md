# Checklist Crítico & Protocolo dos 10 Subagentes Caça-Bugs

> Nenhum site pode ser entregue ao usuário sem passar pelos **10 subagentes críticos** abaixo, cada um clicando e auditando uma fatia específica no navegador real.

## Divisão dos 10 Subagentes Auditores
1. **Auditor 01 — Primeiros 3s & Preloader:** mede tempo de entrada, flash/cortina, `blur(9px)->0`, ausência de FOUC.
2. **Auditor 02 — Imagens, Crops & Aspect-Ratio:** verifica todas as `<img>` (`naturalWidth > 0`, `0` 404, `object-fit`, zero corte estranho).
3. **Auditor 03 — Dock Glassmórfico & Navegação:** testa `Work`, `About me`, `Email`, `Connect`, `× Close project` e `backdrop-filter`.
4. **Auditor 04 — Scroll Horizontal & Física:** testa `wheel` → translação horizontal, inércia (`lerp`), scrollbar customizada e limites.
5. **Auditor 05 — Hover & Micro-interações:** testa roll tipográfico no título do card, dissipação do vidro canelado e cursor.
6. **Auditor 06 — Case Studies Split-Screen:** clica em TODOS os 6 projetos, verifica abertura, métricas reais, links GitHub e fechamento.
7. **Auditor 07 — Temas Claro/Escuro & Contraste:** testa toggle `◐` / `[M]`, transição `theme-fade` e contraste WCAG.
8. **Auditor 08 — About Me & Modais:** abre/fecha `About me`, testa foco/ESC e links externos.
9. **Auditor 09 — Mobile (`390×844` e `375×812`):** testa toque, zero overflow horizontal e legibilidade.
10. **Auditor 10 — Console, Rede, Performance & `replica.mjs compare`:** garante `0` erros JS, `0` 404 e Replica Score aprovado.
