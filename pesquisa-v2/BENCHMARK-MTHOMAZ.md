# Benchmark Visual & Técnico: `https://mthomaz.com/` (Michel Thomaz)

> North Star de direção de arte, finalização, física óptica e ritmo editorial para o `mockup-v2`.

## 1. Métricas Medidas (`tools/measure_deep.py`)
- **Status / Load:** `200 OK` | `1022 ms` | `186.4 KB` HTML | `362.4 KB` CSS
- **Elementos de Mídia:** `8 <canvas>` | `131 <svg>` | `15 <video>` (22 no DOM dinâmico) | `178 <img>`
- **Sinais de Craft & Motion:** `78 @keyframes` | `739 CSS vars` | `37 backdrop-filter` | `16 mix-blend-mode` | `10 clip-path` | `42 transform_3d`
- **Tipografia:** `Bebas Neue`, `Newsreader`, `Geist`, `Manrope` — escalas até `clamp(4rem, 13.5vw, 14rem)` e `clamp(3.6rem, 22vw, 7rem)`.
- **Paleta:** `#141414`, `#111013`, `#fff`, `#e6d6cd`, `#c49482` (alternância suave claro/escuro via `theme-fade`).

## 2. O Que Faz Parecer Direção de Arte de Elite (Inspeção Real no Navegador)
1. **Home em Tela Única com Scroll Horizontal Infinito:** O scroll vertical (`wheel`) é convertido em translação horizontal contínua (`translate3d` / `--travel`) de 7 cards verticais (`396×520px`) sangrando à direita.
2. **Dock Central com Refração Glassmórfica (`lg-refract`):** Barra flutuante superior que simula refração líquida sobre o fundo e muda contextualmente nos case studies (`× Close project`) e no *About me*.
3. **Canvases Ópticos Interativos:** Nos case studies (ex.: *Gombessa*), há canvas com efeito de **vidro canelado (*ribbed glass*)** onde o cursor atua como ferramenta de revelação óptica.
4. **Case Studies em Split-Screen + Tipografia Monumental:** Abertura assimétrica em sangria total, capítulos numerados (`/01`–`/04`) e rodapé *More projects* com o nome do projeto em tipografia branca gigante passando **atrás** dos cards.
5. **Contenção & Espaço Negativo:** Na home, apenas 3 linhas de manifesto + trabalho em proporção cinematográfica, sem poluição de badges.
