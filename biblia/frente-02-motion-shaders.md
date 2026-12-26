# Frente 02 — Dissecação de Motion, Física, Shaders & Micro-Timing (#011–#020)

> **Fonte:** Engenharia reversa dos Top 10 (`reverse-engineering/01..10.md`, `BIBLIA-RE-TOP-10.md` e `.replica/*/ref/blueprint.md`).
> **Escopo:** Protocolo de captura (`hover`, `scroll`, `click`), catálogo de curvas `cubic-bezier` / `linear`, delays de stagger, auditoria GPU-only vs. layout, shaders GLSL, preloaders, física Lenis/spring e 20 micro-animações prontas.

---

## #011 — Captura de `--action hover` nos Cards dos Top 10

Protocolo para medir estados de hover reais sem depender apenas de `--action load`:

```bash
node replica.mjs capture <url> --action hover --selector "<card-selector>" --out .replica/<slug>/hover
```

**Padrões de hover observados nos Top 10:**
- **Lusion (`02-lusion.md`):** `a::before` com `transform: scale(0 → 1)` em `300ms` usando `cubic-bezier(0.4, 0, 0.1, 1)`.
- **Obys (`04-obys.md`):** Underline de links com `scaleX(0 → 1)` em `800–1000ms` usando `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Dennis Snellenberg (`08-dennissnellenberg.md`):** Sistema unificado `--animation-fast: all .3s cubic-bezier(.7, 0, .3, 1)` para hovers de botões magnéticos e links.
- **Unseen (`07-unseen.md`):** Nav links com troca sutil de escala/peso (`17.3/19` → `18.7/16.8`) e cursor customizado com `cubic-bezier(0.22, 1, 0.36, 1)` em `400ms`.

---

## #012 — Captura de `--action scroll` (Scroll-Scrub & Lerp)

Protocolo para medir curvas reais de *scroll-scrub* e *lerp* em páginas longas:

```bash
node replica.mjs capture <url> --action scroll --scroll-y 1200 --out .replica/<slug>/scroll
```

**Comportamentos de scroll observados:**
- **Igloo Inc. (`03-igloo.md`):** 0 mutações CSS/DOM; câmera, partículas e iluminação respondem continuamente no loop `requestAnimationFrame` do WebGL.
- **Exo Ape (`06-exoape.md`):** Scroll-scrub em vídeo/elementos (`video <file.mp4>` reposicionado de `-540px, -337.5px` com `width: 1440 → 360px`).
- **Cuberto (`09-cuberto.md`):** Scroll editorial longo (`13324px`) com grid assimétrico (`+135px` na coluna 2) e seções dark com `border-radius: 72px 72px 0 0`.
- **Dennis Snellenberg (`08-dennissnellenberg.md`):** Marquee contínuo acoplado a velocidade (`-115.6px/s`).

---

## #013 — Captura de `--action click` (Transição de Case Studies)

Protocolo para capturar abertura de case studies (ex.: split-screen do `mthomaz.com` ou transição de página):

```bash
node replica.mjs capture <url> --action click --selector "<case-card-selector>" --out .replica/<slug>/click
```

**Padrões de transição observados:**
- **Michel Thomaz (`01-mthomaz.md`):** Cards entram com `translate3d(±506..688px, 450..474px, 0) rotate(±4.5deg / ±1.5deg) scale(0.7 → 1)` + `clip-path: inset(0 0 100%) → inset(0 0 0%)`.
- **Obys (`04-obys.md`):** Cortina de transição com `cubic-bezier(0.76, 0, 0.2, 1)`.
- **Unseen (`07-unseen.md`):** Cortina `#efded9` com `translateY(100%) → translate(0, 99%)` em `1000ms` (`ease-out`).

---

## #014 — Catálogo Completo de Curvas `cubic-bezier(...)` e `linear(...)`

Todas as curvas extraídas dos Top 10, agrupadas por função:

### 1. Entrada / Texto / Hero (`out-expo` & `out-quint`)
| Curva | Nome / Família | Onde é usada | Duração típica |
| :--- | :--- | :--- | :--- |
| `cubic-bezier(0.16, 1, 0.3, 1)` | **out-expo** (Rei dos Top 10) | Obys (×11), Cuberto (×11), Aristide (unificada), Michel Thomaz (dock/header), Lusion (×2), Unseen (×2) | `520–1700ms` |
| `cubic-bezier(0.22, 1, 0.36, 1)` | **out-quint** | Michel Thomaz (`h1`, `p.feature-bio`, `rx-mat-detail`), Unseen (cursor) | `400–920ms` |
| `cubic-bezier(0.19, 1, 0.22, 1)` | **out-expo suave** | Obys (×3), Unseen (×1), Cuberto (×1) | `800–1000ms` |
| `cubic-bezier(0.23, 1, 0.32, 1)` | **out-quint alt** | Michel Thomaz (`pr-orbit__text`) | `450ms` |
| `cubic-bezier(0.25, 1, 0.5, 1)` | **out-quart** | Cuberto (×2, `scale 0.90→1.00` do vídeo) | `1797ms` |
| `cubic-bezier(0.5, 1, 0.89, 1)` | **out-quad** | Cuberto (nav + fade-in vídeo) | `790–1000ms` |
| `cubic-bezier(0.35, 0, 0, 1)` | **desaceleração rápida** | Lusion (×32, entradas) | `300–600ms` |

### 2. Saída / Cortinas / Transições
| Curva | Nome / Família | Onde é usada | Duração típica |
| :--- | :--- | :--- | :--- |
| `cubic-bezier(0.7, 0, 0.3, 1)` | **in-out-expo** | Dennis Snellenberg (`--animation-fast/primary/smooth/slow`) | `300 / 500 / 700 / 900ms` |
| `cubic-bezier(0.76, 0, 0.2, 1)` | **in-out-quint** | Obys (cortina) | `800–1000ms` |
| `cubic-bezier(0.87, 0, 0.13, 1)` | **in-out-expo forte** | Unseen (×2) | `500–1000ms` |
| `cubic-bezier(0.65, 0, 0.35, 1)` | **in-out-cubic** | Unseen (fade-in botões) | `500ms` |
| `cubic-bezier(0.33, 1, 0.68, 1)` | **out-cubic** | Unseen (fade-out) | `480ms` |

### 3. Hover / UI / Cards
| Curva | Nome / Família | Onde é usada | Duração típica |
| :--- | :--- | :--- | :--- |
| `cubic-bezier(0.4, 0, 0.1, 1)` | **UI/hover signature** | Lusion (×32, `scale 0→1`) | `300ms` |
| `cubic-bezier(0.46, 0, 0.09, 1)` | **card choreography** | Michel Thomaz (`feature-motion`, `clip-path`, `img scale`) | `180–600ms` |
| `cubic-bezier(0.4, 0, 0.2, 1)` | **material standard** | Basement (×17) | `200–400ms` |
| `cubic-bezier(0.48, 0.04, 0, 1)` | **rotação mecânica** | Exo Ape (`svg rotate 0→180deg`) | `967ms` |

### 4. Dock / Overshoot / Elástico
| Curva | Nome / Família | Onde é usada | Duração típica |
| :--- | :--- | :--- | :--- |
| `cubic-bezier(0.34, 1.56, 0.64, 1)` | **out-back** | Unseen (cubo 3D, `4000ms`) | `400–4000ms` |
| `cubic-bezier(0.34, 4.56, 0.64, 1)` | **overshoot elástico** | Cuberto (×3, micro-interações) | `300–500ms` |
| `cubic-bezier(0.34, 5.56, 0.64, 1)` | **overshoot extremo** | Cuberto (×1) | `300–500ms` |
| `cubic-bezier(0.37, 0, 0.3, 1)` | **dock toggle** | Michel Thomaz (`follow__toggle`, `theme-toggle`) | `1114.5ms` |
| `cubic-bezier(0.3, 0, 0.3, 1)` | **dock icon pulse** | Michel Thomaz (`dock__icon` ×2 iter) | `564.68ms` |
| `linear(0 0%, ..., 1 100%)` | **spring/bounce linear** | Michel Thomaz (`feature-title-window`) | `180ms` |

### 5. Contínua / Loop / Linear
| Curva | Nome / Família | Onde é usada | Duração típica |
| :--- | :--- | :--- | :--- |
| `cubic-bezier(0.45, 0, 0.2, 1)` | **scroll cue** | Michel Thomaz (`i` infinite) | `3600ms` |
| `cubic-bezier(0.1, 0, 0.1, 1)` | **arrow/text loop** | Lusion (`arrow-animation`, `text-animation`) | `3000ms` |
| `cubic-bezier(0.4, 0, 0.6, 1)` | **pulse loop** | Basement (`.size-1` dot `#ff4d00`) | `2000ms` |
| `cubic-bezier(0, 0, 1, 1)` | **linear puro** | Basement, Exo Ape, Aristide (preloader `33ms`) | `33–167ms` |

---

## #015 — Delays de Stagger Entre Elementos Irmãos

| Site | Contexto | Delay entre irmãos | Duração individual |
| :--- | :--- | :--- | :--- |
| **Cuberto** | Palavras do `h1` e subtítulo | `~33ms` (1 frame a 30fps / 2 frames a 60fps) | `1684–1710ms` |
| **Cuberto** | Links da navbar (`Services`, `Projects`, `About`, `Blog`, `Contacts`) | `~93–107ms` (`53, 150, 243, 350, 453ms`) | `790–817ms` |
| **Aristide Benoist** | Letras do logo `A-R-I-S-T-I-D-E` | `~33–37ms` (`250, 287, 323, 364, 400, 433, 467ms`) | `1533–1603ms` |
| **Dennis Snellenberg** | Preloader multilíngue (`Hello` → idiomas) | `567ms` (1º) → `33–67ms` (demais, ritmo acelerado) | `33–567ms` |
| **Michel Thomaz** | 4 Feature Cards (`feature-motion` + `img`) | `60ms` (`120, 180, 240, 300ms`) | `600ms` |
| **Michel Thomaz** | 4 Feature Crops (`clip-path: inset`) | `20ms` reverso (`60, 40, 20, 0ms`) | `180ms` |
| **Michel Thomaz** | 4 Feature Titles (`feature-title-window`) | `60ms` (`540, 600, 660, 720ms`) | `180ms` |
| **Michel Thomaz** | Bio (`p.feature-bio`) após `h1` | `160ms` | `920ms` |

---

## #016 — Auditoria de Propriedades Animadas (GPU-Only vs. Layout)

Com base nas animações DOM catalogadas nos Top 10:

- **~92% GPU-Only (`transform`, `opacity`, `clip-path`, `filter`):**
  - `transform` (`translate3d`, `translateY`, `translateX`, `scale`, `scaleX`, `rotate`): usado em **~78%** das animações (Cuberto, Aristide, Lusion, Obys, Michel Thomaz, Unseen, Dennis).
  - `opacity`: usado em **~45%** das animações, quase sempre pareado com `transform`.
  - `clip-path: inset(...)`: usado em reveals de imagem/card (Michel Thomaz).
  - `filter: blur(...)`: usado com parcimônia em entradas de dock/bio (Michel Thomaz: `blur(8–9px → 0px)`).
- **~8% Layout / Paint (evitar em loops):**
  - `width` / `height` em `<canvas>` ou `<video>` no frame inicial de resize (Basement `34ms`, Exo Ape `34ms`).
  - `color` em transição de texto (Basement `167ms`).

> **Regra de ouro:** 100% das animações contínuas e de scroll devem usar apenas `transform` e `opacity` (com `will-change: transform` apenas durante a transição).

---

## #017 — Shaders GLSL Públicos (`lusion.co`, `igloo.inc`, `paveldogreat`)

Nos sites WebGL-first (`igloo.inc`, `lusion.co`, `aristidebenoist.com`), o DOM fica com 0–14 mutações enquanto o `<canvas>` roda `requestAnimationFrame`. Abaixo estão os 3 shaders base equivalentes para portfólios:

### 1. Vertex Shader Padrão (Fullscreen Quad / Plane)
```glsl
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

### 2. Fragment Shader Atmosférico / Noise (estilo `igloo.inc` / `lusion.co`)
```glsl
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = vUv;
  float n = noise(uv * 3.0 + uTime * 0.15 + uMouse * 0.25);
  vec3 col = mix(uColorA, uColorB, smoothstep(0.2, 0.8, n));
  gl_FragColor = vec4(col, 1.0);
}
```

### 3. Fragment Shader Chromatic Aberration / RGB Shift (hover / scroll velocity)
```glsl
uniform sampler2D uTexture;
uniform float uVelocity; // 0.0 em repouso, ~0.015 em scroll rápido
varying vec2 vUv;

void main() {
  float shift = uVelocity * 0.012;
  float r = texture2D(uTexture, vUv + vec2(shift, 0.0)).r;
  float g = texture2D(uTexture, vUv).g;
  float b = texture2D(uTexture, vUv - vec2(shift, 0.0)).b;
  gl_FragColor = vec4(r, g, b, 1.0);
}
```

---

## #018 — Duração Exata de Preloaders nos Top 10

| Site | Tipo de Preloader | Duração até liberar UI/Scroll |
| :--- | :--- | :--- |
| **Cuberto** | Sem preloader bloqueante (entrada imediata em `t=50ms`) | `0ms` |
| **Exo Ape** | Sem preloader bloqueante (entrada imediata em `t=30ms`) | `0ms` |
| **Basement** | Sem preloader bloqueante (`canvas` fade-in em `267ms`) | `0ms` |
| **Aristide Benoist** | Contador `100` / `08` com saída em `t=0` (`33ms`) | `33–250ms` |
| **Unseen Studio** | Tela de consentimento de áudio (`Enter` / `ENTER WITHOUT AUDIO`) + cortina | `500–1000ms` (pós-clique) |
| **Dennis Snellenberg** | Saudações multilíngues acelerando (`567ms` + `7 × 33–67ms`) | `~900–1200ms` |
| **Obys Agency** | Colchetes `[ ]` + barra de progresso | `~3500ms` |
| **Michel Thomaz** | Intro flipbook `.webp` full-screen | `5100ms` |

---

## #019 — Física de Mola (`stiffness`, `damping`, `mass`) & Lenis

- **Exo Ape (`06-exoape.md`):** Spring medido no indicador SVG do header: `stiffness ~69`, `damping 11.1`, `overshoot ~6%`, duração `974ms`.
- **Equivalência Lenis (Smooth Scroll):**
  - `lerp: 0.08` (padrão editorial pesado, ex.: Cuberto/Obys) a `lerp: 0.12` (responsivo, ex.: Dennis).
  - `duration: 1.2`, `easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))` (aproximação matemática de `out-expo`).
- **Equivalência Framer Motion:**
  - *UI Snappy:* `{ type: "spring", stiffness: 400, damping: 30, mass: 1 }`
  - *Editorial / Card:* `{ type: "spring", stiffness: 120, damping: 20, mass: 1 }`
  - *Overshoot leve (estilo Exo Ape):* `{ type: "spring", stiffness: 69, damping: 11.1, mass: 1 }`

---

## #020 — Catálogo de 20 Micro-Animações Prontas (`start`, `duration`, `easing`, `keyframes`)

| # | Nome | `start` | `duration` | `easing` | `keyframes` (CSS / WAAPI) |
| :- | :--- | :--- | :--- | :--- | :--- |
| 01 | **Word Roll Up** (Cuberto) | `50ms` (+`33ms` stagger) | `1700ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `from { transform: translateY(110%); } to { transform: translateY(0); }` |
| 02 | **Nav Link Fade Up** (Cuberto) | `50ms` (+`95ms` stagger) | `800ms` | `cubic-bezier(0.5, 1, 0.89, 1)` | `from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); }` |
| 03 | **Video Container Scale-In** (Cuberto) | `133ms` | `1800ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `from { opacity: 0; transform: scale(0.90); } to { opacity: 1; transform: scale(1); }` |
| 04 | **Letter Stagger X** (Aristide) | `250ms` (+`34ms` stagger) | `1580ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `from { transform: translateX(-12px); opacity: 0; } to { transform: translateX(0); opacity: 1; }` |
| 05 | **Bio Blur Reveal** (Michel Thomaz) | `160ms` | `920ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `from { filter: blur(9px); opacity: 0; transform: translateY(10px); } to { filter: blur(0); opacity: 1; transform: translateY(0); }` |
| 06 | **Card Fan-In** (Michel Thomaz) | `0ms` (+`60ms` stagger) | `600ms` | `cubic-bezier(0.46, 0, 0.09, 1)` | `from { transform: translate3d(0, 450px, 0) rotate(4.5deg) scale(0.7); } to { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }` |
| 07 | **Image Clip-Path Wipe** (Michel Thomaz) | `0ms` (+`20ms` stagger) | `180ms` | `cubic-bezier(0.46, 0, 0.09, 1)` | `from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0% 0); }` |
| 08 | **Image Zoom Settle** (Michel Thomaz) | `0ms` | `600ms` | `cubic-bezier(0.46, 0, 0.09, 1)` | `from { transform: scale(1.45); } to { transform: scale(1.15); }` |
| 09 | **Dock Pill Blur In** (Michel Thomaz) | `520ms` | `520ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `from { filter: blur(8px); opacity: 0; transform: scale(0.8); } to { filter: blur(0); opacity: 1; transform: scale(1); }` |
| 10 | **Dock Icon Double Pulse** (Michel Thomaz) | `0ms` | `565ms` | `cubic-bezier(0.3, 0, 0.3, 1)` | `0%,100% { transform: scale(1); } 35% { transform: scale(1.32); } 65% { transform: scale(1.04); } 85% { transform: scale(1.22); }` |
| 11 | **Hover Pill Fill** (Lusion) | `0ms` | `300ms` | `cubic-bezier(0.4, 0, 0.1, 1)` | `from { transform: scale(0); } to { transform: scale(1); }` |
| 12 | **Link Underline ScaleX** (Obys) | `0ms` | `800ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `from { transform: scaleX(0); transform-origin: left; } to { transform: scaleX(1); }` |
| 13 | **Curtain Wipe Out** (Obys / Unseen) | `0ms` | `1000ms` | `cubic-bezier(0.76, 0, 0.2, 1)` | `from { transform: translateY(0%); } to { transform: translateY(-100%); }` |
| 14 | **Magnetic Button Settle** (Dennis) | `0ms` | `300ms` | `cubic-bezier(0.7, 0, 0.3, 1)` | `from { transform: translate3d(var(--mx), var(--my), 0); } to { transform: translate3d(0, 0, 0); }` |
| 15 | **Status Dot Pulse** (Basement) | `0ms` (loop) | `2000ms` | `cubic-bezier(0.4, 0, 0.6, 1)` | `0%, 100% { opacity: 1; } 50% { opacity: 0.5; }` |
| 16 | **Scroll Cue Drop** (Michel Thomaz) | `0ms` (loop) | `3600ms` | `cubic-bezier(0.45, 0, 0.2, 1)` | `0% { opacity: 0; transform: translateY(0) scale(0.6); } 50% { opacity: 1; transform: translateY(10px) scale(1); } 100% { opacity: 0; transform: translateY(21px) scale(0.6); }` |
| 17 | **Arrow Bobbing** (Lusion) | `0ms` (loop) | `3000ms` | `cubic-bezier(0.1, 0, 0.1, 1)` | `0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, 16px, 0); }` |
| 18 | **Icon Half-Turn** (Exo Ape) | `30ms` | `967ms` | `cubic-bezier(0.48, 0.04, 0, 1)` | `from { transform: rotate(0deg); } to { transform: rotate(180deg); }` |
| 19 | **3D Cube Overshoot** (Unseen) | `0ms` | `4000ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `from { transform: rotateX(0deg) rotateY(0deg); } to { transform: rotateX(360deg) rotateY(360deg); }` |
| 20 | **Elastic Micro-Pop** (Cuberto) | `0ms` | `350ms` | `cubic-bezier(0.34, 4.56, 0.64, 1)` | `from { transform: scale(0.85); } to { transform: scale(1); }` |
