# VEREDITO RODADA 1 — Tribunal de 10 Juízes

**Média Geral:** `6.79 / 10.0` (10/10 REPROVADO)

| Juiz | Referência | Nota | Veredito |
|---|---|---|---|
| Juiz 01 | `mthomaz.com` | 6.2 | REPROVADO |
| Juiz 02 | `lusion.co` | 6.8 | REPROVADO |
| Juiz 03 | `igloo.inc` | 6.8 | REPROVADO |
| Juiz 04 | `obys.agency` | 6.4 | REPROVADO |
| Juiz 05 | `basement.studio` | 7.2 | REPROVADO |
| Juiz 06 | `exoape.com` | 6.4 | REPROVADO |
| Juiz 07 | `unseen.co` | 7.3 | REPROVADO |
| Juiz 08 | `dennissnellenberg.com` | 7.2 | REPROVADO |
| Juiz 09 | `cuberto.com` | 7.2 | REPROVADO |
| Juiz 10 | `aristidebenoist.com` | 6.4 | REPROVADO |

## Defeitos Prioritários para Rodada 2
1. **Colisão Hero 3D vs Tipografia:** Deslocar `rootGroup.position.x = 1.65` em desktop para desobstruir `SYSTEMS WITH HONEST LIMITS.` e `.hero-bio`.
2. **Colisão `.chapter-rail` vs Conteúdo:** Reservar `padding-right: 110px` em `.section` no desktop.
3. **Dock Mobile `390px`:** Compactar `.glass-dock` em mobile para exibir todos os botões sem corte.
4. **Iluminação PBR & Morph Suave:** Adicionar `PMREMGenerator` IBL + transição suave de `morph`/`explode` e `#asciiOverlay` fullscreen.
5. **Coreografia GSAP + List Mode + Marquee:** Stagger pós-preloader nas `.reveal-line`, marquee contínuo por `scrollWidth / 2`, List Mode editorial sem caixas opacas com `gsap.quickTo`, e modal compacto sem corte.
