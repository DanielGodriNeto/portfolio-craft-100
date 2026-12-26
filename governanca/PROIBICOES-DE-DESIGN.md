# Proibições Absolutas de Design (Lista Negra)

> Qualquer violação abaixo **reprova imediatamente** a entrega nos auditores antes de chegar ao usuário.

## 1. Layout & Composição
1. **PROIBIDO** usar layout genérico de "Hero centralizado + 3 cards em grid + footer" (AI-slop clássico).
2. **PROIBIDO** deixar imagens cortadas de forma estranha, esticadas, sem `object-fit: cover` ou com `aspect-ratio` incompatível com o container.
3. **PROIBIDO** deixar slots de mídia vazios, quebrados (404) ou com blocos de texto fingindo ser imagem.
4. **PROIBIDO** criar seções com muro de texto (>40 palavras por bloco na home).
5. **PROIBIDO** duplicar conteúdo em 3 idiomas no mesmo DOM visível.
6. **PROIBIDO** overflow horizontal em qualquer largura (`320px`, `375px`, `390px`, `768px`, `1440px`).

## 2. Motion, Scroll & Interatividade
7. **PROIBIDO** entregar site estático sem animações reais de entrada, hover e transição.
8. **PROIBIDO** usar curvas `linear` ou `ease` genérico em reveals editoriais (obrigatório `cubic-bezier(0.22, 1, 0.36, 1)` ou `cubic-bezier(0.16, 1, 0.3, 1)`).
9. **PROIBIDO** deixar a scrollbar padrão do navegador sem estilização ou indicador de progresso.
10. **PROIBIDO** desenhar elementos toscos/amadores em canvas (ex.: formas geométricas simplórias em vez do motor real `koi-ascii`).
11. **PROIBIDO** ignorar `prefers-reduced-motion: reduce`.
12. **PROIBIDO** som automático sem interação explícita do usuário.

## 3. Tipografia, Cor & Acabamento ("Relógio Fino")
13. **PROIBIDO** usar fontes abaixo de `11px` para metadados ou `14px` para corpo de texto.
14. **PROIBIDO** misturar mais de 3 famílias tipográficas sem hierarquia clara.
15. **PROIBIDO** usar `border-radius` inconsistente entre elementos irmãos ou aninhados.
16. **PROIBIDO** usar gradientes roxo-azul genéricos de template SaaS.
17. **PROIBIDO** fabricar métricas, depoimentos ou números sem limites explícitos.
18. **PROIBIDO** deixar `console.error`, `404` ou warnings de layout shift (CLS) sem `width`/`height`.
