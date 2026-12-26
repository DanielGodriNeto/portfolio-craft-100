# Bíblia de Engenharia Reversa — Top 10 Portfólios & Estúdios (`1440×900`)

> Consolidação literal dos 10 dossiês (`01-mthomaz.md` a `10-aristidebenoist.md`) capturados em `1440×900` (`--action load`). Todos os números, curvas, tamanhos em `px`, cores e durações abaixo vêm diretamente dos blueprints e filmstrips observados.

---

## 1. Tabela Comparativa Pixel-a-Pixel dos 10 Sites

| # | Site | % Whitespace 1ª dobra | Palavras 1ª dobra | Fontes & Tamanhos (`px`) | Curva `cubic-bezier` dominante | Duração entrada | Arquitetura de Scroll / Mídia |
|---|---|---|---|---|---|---|---|
| **01** | **Michel Thomaz** (`mthomaz.com`) | **~38.0%** (86% livre acima dos tiles `y:0–374`) | **~36** (2 header + ~14 bio + ~20 títulos) | `Geist`, `Bebas Neue`, `Newsreader`, `Onest`, `PolySansSlim`, `Orb Serif` · Bio `18/26.5`, Brand `14/13.3`, Tiles `11/16` | `cubic-bezier(0.22, 1, 0.36, 1)` (texto), `cubic-bezier(0.46, 0, 0.09, 1)` (cards), `cubic-bezier(0.16, 1, 0.3, 1)` (dock/header) | `440–920ms` (texto/header); `600ms` (cards c/ stagger `120–300ms`); `1708.9ms` (dock morph pós-intro `5100ms`) | Intro flipbook `.webp` → 4 feature tiles horizontais (`396×520px`, bleed negativo) + dock central liquid-glass + `ambient__b1/b2` |
| **02** | **Lusion** (`lusion.co`) | **93.8%** (palco 3D ocupa 100% do fundo; UI ocupa `6.2%`) | **20** (14 `h1` + 3 UI + 3 scroll cue) | `Aeonik`, `IBMPlexMono`, `LusionMono` · H1 `36/39.6`, Logo `16/18.4`, Scroll cue `14.4/16.6`, Botões `14/16.1` | `cubic-bezier(0.4, 0, 0.1, 1)` (×32), `cubic-bezier(0.35, 0, 0, 1)` (×32), `cubic-bezier(0.1, 0, 0.1, 1)` (scroll cue) | `33ms` (reveal pós-preload), `300ms` (UI hover), `3000ms` (loop scroll cue) | WebGL Canvas `1440×900` (`position: fixed`) + Grid 12 cols (`gap 28.8px`, pad `72px`) + H1 alinhado no topo (`y=50px`, col 4) |
| **03** | **Igloo Inc.** (`igloo.inc`) | **~60–70%** (céu/terreno atmosférico `#a0a5b1` empurra HUD p/ cantos) | **~32** (logo, copyright, manifesto curto, scroll cue, sound) | `IBMPlexMono` (Regular & Medium) · HUD monoespaçado nos 3 cantos | Loop `requestAnimationFrame` no shader/engine 3D (0 CSS transitions no DOM) | Contínua em WebGL (0 mutações DOM nos primeiros `2000ms`) | WebGL/Canvas fullscreen `1440×900` sobre `--bgColor: #A0A5B1` + HUD mínimo ancorado nos cantos |
| **04** | **Obys Agency** (`obys.agency`) | **>85%** (largura livre nas laterais da coluna central de `196px`) | **~22+** (header + listas laterais em `opacity 0.21/0.3` + seletor rodapé) | `ObysSans4` · Escala única `11/13.2` e `11/11` (`ls: -0.1`) | `cubic-bezier(0.16, 1, 0.3, 1)` (×11), `cubic-bezier(0.19, 1, 0.22, 1)` (×3), `cubic-bezier(0.76, 0, 0.2, 1)` (cortina) | `800–1000ms` (links `scaleX`, cortina, SVG brackets); `3500ms` (barra) | Preloader com colchetes `[ ]` + coluna central de thumbnails (`126–196px`) + alternador `Vertical / Horizontal / Grid` + 12 cols |
| **05** | **basement.studio** (`basement.studio`) | **~90%+** (hero WebGL `100svh` + navbar `36px` + pill `144×30px`) | **~16** (logo, 6 links, `Online`, `Contact Us`, `HUMAN / MACHINE`) | `Geist`, `Geist Mono` · H1 (em `y=916`) `87/78` (`ls -3.5`), H2 `24/24`, Body `20/20`, Pill `13/16`, Nav `12/16` | `cubic-bezier(0.4, 0, 0.2, 1)` (×17), `cubic-bezier(0, 0, 0.58, 1)` (`ease-out` texto) | `33ms` (canvas/HUD), `197–200ms` (roll de texto `+40px → rest`), `2000ms` (pulse dot `#ff4d00`) | `<canvas>` WebGL `100svh` na 1ª dobra; `<main>` editorial começa em `y=900px` (`--canvas-offset: 100svh`) com grid 12 cols (`gap 12px`) |
| **06** | **Exo Ape** (`exoape.com`) | **~65–70%** (primeiros `440px` verticais têm apenas logo + 4 links sobre foto) | **~24** (4 links nav + 3 linhas intro + H1 `Digital Design Experience` + scroll cue) | `Lausanne` (300/400/500) · H0 `250/226` (`17.361vw`, `ls -11.5px`), Lead `24/32` (`1.667vw`), Nav `14/21` | `cubic-bezier(0.48, 0.04, 0, 1)` (rotação SVG), `cubic-bezier(1, 0, 0, 1)` (CSS ×3) + spring (`stiffness ~69`, `damping 11.1`) | `967–974ms` (indicador SVG header); `2000ms+` (filler contínuo) | Fotografia full-bleed sobre `#0d0e13` + tipografia fluida em `vw` dentro de container 12 cols (`1200px`, `gap 32px`) |
| **07** | **Unseen Studio** (`unseen.co`) | **>80%** (espaço negativo `#efded9` / `#212121` em volta do cubo central) | **~20** (logo, 3 links, tagline, `Enter`, `ENTER WITHOUT AUDIO`, footer) | `Neue Montreal` (400/500/700), `Saol Display` (Light & Italic) · Menu `90/90`, H1 `28.8/43.2`, Nav `17.3/19` (hover `18.7/16.8`), Botões `15.1/13` | `cubic-bezier(0.34, 1.56, 0.64, 1)` (cubo 3D), `cubic-bezier(0.65, 0, 0.35, 1)` (fade botões), `cubic-bezier(0.22, 1, 0.36, 1)` (cursor), `cubic-bezier(0.16, 1, 0.3, 1)` | `480–500ms` (fades), `1000ms` (cortina + logo SVG), `4000ms` (rotação cubo 3D) | Preloader teatral (`div.loader` + cortina `#efded9`) com escolha de áudio (`Enter` vs `ENTER WITHOUT AUDIO`) sobre WebGL Canvas |
| **08** | **Dennis Snellenberg** (`dennissnellenberg.com`) | **~55–65%** (laterais e topo livres em `#999d9e` com retrato central) | **~18** (marca + 3 links + `Located in the Netherlands` + `Freelance Designer & Developer` + marquee) | `Dennis Sans` (`NeueMontreal` 300/450/800) · Marquee `216/216`, H4 `33.1/46.4`, Nav/Badge `17.3/27.6` | `cubic-bezier(0.7, 0, 0.3, 1)` (sistema unificado `--animation-fast/primary/smooth/slow`) | `300 / 500 / 700 / 900ms` (UI); `5400ms` (globo CSS); `6000ms` (digitalball); preloader `33–567ms` por idioma | Retrato centralizado + HUD lateral assimétrico + marquee infinito (`-115.6px/s`) + globo 3D construído 100% em CSS |
| **09** | **Cuberto** (`cuberto.com`) | **~35–40%** (fundo `#ffffff` limpo; `108px` header→H1; `86px` sub→vídeo) | **~28** (4 links + CTA + H1 + subtítulo 2 linhas) | `Suisse Intl` (300–700) · H1 `81/81` (`ls -0.8`), H2 `72/72`, Body `23/30`, Sub `21.6/25.9`, Nav `18/21.6` | `cubic-bezier(0.16, 1, 0.3, 1)` (×11, texto), `cubic-bezier(0.25, 1, 0.5, 1)` (vídeo), `cubic-bezier(0.5, 1, 0.89, 1)` (nav) | `790–817ms` (nav), `1684–1710ms` (palavras c/ stagger `~33ms`), `1797ms` (vídeo `scale 0.90→1`) | Scroll editorial longo (`13324px`) com showreel em `y=513px` (`1214×683`, `radius 18px`), seções dark com `radius 72px 72px 0 0` e grid assimétrico (`+135px` col 2) |
| **10** | **Aristide Benoist** (`aristidebenoist.com`) | **~75–80%** (espaço negativo escuro com micro-UI nos 4 cantos) | **~14** (`ARISTIDE`, `01/30`, `ABOUT`, availability, 3 links sociais) | `TNY`, `jws` · Títulos `337.5/253.1` (`ls -8.1`), Logo `50/44`, Links `12/34`, Meta `10/10` | `cubic-bezier(0.16, 1, 0.3, 1)` (unificada em toda a entrada DOM) | `1533–1603ms` (entrada simultânea em `t=250–264ms`, stagger `~34ms` no logo) | Aplicação `1440×900` travada (fullscreen `<canvas>` + DOM nos 4 cantos + faixa de tiras horizontais no quadrante médio-direito) |

---

## 2. As 10 Leis do Bom Design Extraídas da Engenharia Reversa

1. **Lei do Respiro Radical na 1ª Dobra:** 8 dos 10 sites mantêm entre **60% e 93.8%** da 1ª dobra livre de texto/UI, usando **14 a 36 palavras** no máximo. O espaço vazio não é "falta de conteúdo" — é o que dá escala cinematográfica ao objeto principal.
2. **Lei do Contraste Tipográfico Extremo (Sem Tamanhos Intermediários Ruidosos):** Sites caros evitam escadinhas tímidas (`14px → 16px → 18px → 24px`). Eles saltam direto de micro-labels (`10–14px`) para displays monumentais (`81px`, `216px`, `250px`, `337.5px`) — ou fazem o oposto radical como a **Obys**, usando **um único tamanho (`11px`)** e criando hierarquia só por opacidade (`0.21` vs `1.0`) e posição.
3. **Lei do Tracking Negativo em Display e Positivo em Micro-Caps:** Títulos grandes sempre apertam o `letter-spacing` (`-0.8px` em `81px` no Cuberto; `-3.5px` em `87px` no basement; `-8.1px` em `337.5px` no Aristide; `-11.5px` em `250px` no Exo Ape). Já rótulos `uppercase` de `10–14px` abrem o tracking (`+0.2px` a `+0.4px`).
4. **Lei da Assinatura de Curva Única (`out-expo`):** A curva `cubic-bezier(0.16, 1, 0.3, 1)` (ou irmãs próximas como `(0.22, 1, 0.36, 1)` e `(0.4, 0, 0.1, 1)`) domina os 10 sites. Ela entrega ~80% do deslocamento nos primeiros `300ms` e desacelera suavemente por `0.6s–1.4s`, criando sensação de peso físico e precisão sem bounce infantil.
5. **Lei do Palco Único (3D/Mídia Nunca Compete com o Texto):** Quando há WebGL/vídeo fullscreen (**Lusion**, **Igloo**, **basement**, **Aristide**), o texto é empurrado para os cantos ou para o topo (`y=50px` na Lusion; `y=900px` no basement), deixando o centro 100% desobstruído.
6. **Lei da Coreografia em Camadas (Nunca Tudo no Frame 0):** Elementos entram em sequência lógica: cortina/preloader → container/mídia (`clip-path` ou `scale 0.90→1`) → título (`stagger ~33ms` por palavra/letra) → metadados/botões (`delay +500ms`).
7. **Lei da Superfície Limpa Sem Sombras Genéricas:** 7 dos 10 sites usam **zero `box-shadow`** na 1ª dobra. O contraste vem de cor sólida, bordas finas de `1px` (`#2e2e2e`, `#1010101f`), `mix-blend-mode: difference` ou, quando há vidro (**Michel Thomaz**), um sistema completo de `backdrop-filter` + rim duplo + `inset` de `0.5px`.
8. **Lei do Grid Rígido com Assimetria Controlada:** Todos operam sobre grids matemáticos de 12 colunas (`gap 12px` a `32px`), mas quebram a monotonia deslocando uma coluna (**Cuberto**: col 2 em `+135px`), alternando proporções (`450×608` vs `450×450`) ou usando bleed negativo nos cards (**Michel Thomaz**).
9. **Lei do Consentimento e Discrição de Áudio:** Nenhum site força áudio invasivo. **Unseen** oferece escolha explícita (`Enter` vs `ENTER WITHOUT AUDIO`); **Lusion** e **Igloo** isolam o controle em um botão mínimo (`45×45px` ou `Sound: Off`).
10. **Lei da Tipografia Fluida e Alvos Táteis Generosos:** Escalas de display usam `vw` ou `clamp()` para manter proporção exata em qualquer tela, enquanto links pequenos de navegação recebem padding generoso (`48px` de altura no Dennis; `53×53px` nos botões circulares da Unseen).

---

## 3. Biblioteca de Mecanismos Prontos para Replicar

### A. Curvas `cubic-bezier` Validadas
```css
:root {
  /* Assinatura editorial (entrada de texto, reveals longos, dock/header) */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  /* Entrada de cards / UI responsiva */
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
  /* Precisão mecânica (Lusion hover/UI) */
  --ease-lusion: cubic-bezier(0.4, 0, 0.1, 1);
  /* Transição de seção / cortina (Dennis Snellenberg) */
  --ease-dennis: cubic-bezier(0.7, 0, 0.3, 1);
  /* Scale-up suave de vídeo/showreel (Cuberto) */
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  /* Overshoot controlado para micro-interações / 3D (Unseen) */
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### B. Blurs & Desfoque de Entrada (`blur → 0px`)
```css
/* Entrada cinematográfica de bio/pill (Michel Thomaz: 920ms, delay 160ms) */
@keyframes blur-reveal {
  from {
    opacity: 0;
    filter: blur(9px);
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    filter: blur(0px);
    transform: translateY(0);
  }
}

/* Backdrop-filter para superfícies flutuantes (Michel Thomaz / Cuberto) */
.glass-surface {
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
}
```

### C. Clip-Paths de Revelação
```css
/* Cortina vertical de baixo para cima em cards (Michel Thomaz: 180ms) */
.clip-reveal-y {
  clip-path: inset(0px 0px 100%);
  transition: clip-path 180ms cubic-bezier(0.46, 0, 0.09, 1);
}
.clip-reveal-y.is-visible {
  clip-path: inset(0px 0px 0%);
}

/* Cortina horizontal (Obys / Cuberto) */
.clip-reveal-x {
  clip-path: inset(0% 100% 0% 0%);
}
.clip-reveal-x.is-visible {
  clip-path: inset(0% 0% 0% 0%);
}
```

### D. Liquid Glass com Rim Duplo (`Michel Thomaz`)
```css
.liquid-glass {
  position: relative;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(16px) saturate(1.4);
  box-shadow:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5),
    inset 0 1px 3px 0 rgba(255, 255, 255, 0.25),
    0 12px 40px 0 rgba(0, 0, 0, 0.28);
}

.liquid-glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.12) 33%, rgba(255,255,255,0.4) 66%, transparent 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
```

### E. Rolls Tipográficos (`Cuberto` / `basement.studio` / `Obys`)
```css
/* Wrapper com overflow: hidden para cada palavra ou linha */
.word-mask {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
}

/* Roll de entrada estilo Cuberto (1700ms, stagger 33ms entre palavras) */
.word-roll {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 1700ms cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--i, 0) * 33ms);
}
.is-ready .word-roll {
  transform: translateY(0%);
}

/* Underline animado estilo Obys (800ms, scaleX 0 -> 1) */
.link-underline {
  position: relative;
}
.link-underline::before {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
}
.link-underline:hover::before {
  transform: scaleX(1);
}
```
