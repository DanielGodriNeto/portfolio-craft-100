# Frente 09 — Auditoria Profunda dos Ativos Reais do Daniel (`#081`–`#090`)

Documento gerado a partir da leitura integral de `C:\Users\Mancato\Documents\Github\koi-ascii\index.html` (665 linhas), `C:\Users\Mancato\Documents\Github\Resume-Portifolio-Vagas\README.md` e medição direta de resolução/`aspect-ratio` via Python (`PIL.Image`) em `assets/img/` e `docs/img/`.

---

## `#081` — Física Real, Presets, CRT, Comida e Cardume de `koi-ascii`

Arquivo auditado: `C:\Users\Mancato\Documents\Github\koi-ascii\index.html` (665 linhas, HTML/CSS/JS puro, zero dependências externas).

### 1. Arquitetura de Renderização & Pipeline ASCII
- **Supersampling (`SS = 2`)**: desenha o corpo e as manchas em `bodyC` (`cols*2 × rows*2`) e as sombras em `shadowC`, ambos com `globalCompositeOperation = 'lighter'` sobre fundo `#000` (usando canais RGB separados: **R** = volume do corpo, **G** = manchas, **B** = olhos).
- **Rampa & Dithering**: `RAMP = ' .:-=+*#%@'` com matriz de Bayer 4×4 (`BY`) para quebrar faixas de luminância.
- **Detecção de Borda Direcional**: para `0.05 < lum < 0.7` com gradiente `mg > 0.28`, substitui o glifo por `'-'`, `'\\'`, `'|'` ou `'/'` conforme o ângulo do contorno.
- **Sombras (`drawShadows`)**: mapa de sombra 1px/célula (`shA`), ampliado com `imageSmoothingEnabled` e `ctx.filter = blur(k * 2.5 * cw * dpr)`.
- **Água 2D (`waterStep`)**: equação de onda 2D com laplaciano isotrópico de 9 pontos (`A = 0.45`), amortecimento `D` dependente do tamanho do mapa e do slider `Ondas`, com wrap toroidal (`mod`).

### 2. Física Real das Carpas
- **Esqueleto**: `N = 14` pontos por carpa (`RADII` de 14 raios escalados por `1.2`, `L0` proporcional à menor dimensão da tela).
- **Ondulação Lateral (`spinePoints`)**: senoide progressiva ao longo do corpo (`amp = f.L * 0.7 * (0.1 + (i/(N-1))^1.5)`), modulada por `f.burst` (rajada de nado + planeio).
- **Colisão Corpo-a-Corpo**: 2 iterações por frame entre todos os pares de pontos `(i, j)` de carpas diferentes (`m = (RADII[i]*f.L + RADII[j]*g.L)/3 * 1.05`), impedindo que corpos se atravessem.
- **Espaço Pessoal (`personal`)**: repulsão suave `(1 - bd/R)^2 * 5` nos pontos `[0, 3, 6, 9, 13]` e redução de velocidade (`slow`) quando há vizinho à frente.
- **Correnteza (`current`)**: gradiente espacial de `Hh` empurra a cabeça (`h.x -= gx * 9 * dt * 6`) e vitórias-régias (`pads`).
- **Inércia & Suavização (`smooth`)**: interpolação de vetor de desejo (`dvx/dvy`), velocidade angular (`f.om`) e velocidade linear (`f.sp`), além de abertura dinâmica das nadadeiras peitorais/pélvicas conforme curva (`f.tn`) e freio (`brake`).

### 3. Cardumes, Comida, Cursor e Efeitos
- **Cardume (`school`)**: boids com grupos de ~4 carpas (`sc: fish.length >> 2`) que se alinham e convergem de longe (`60 * L0`), além de alinhamento/separação local (`NR = 18 * L0`, `SR = 10 * L0`).
- **Comida (`food` + `queue`)**: clique joga 3 grãos (`o` / `°`) com impulso `kick(x, y, 9)` e `plop(.6)`. Com `queue` ativo (`assignFood`), cada grão recebe um dono único; após comer, a carpa fica satisfeita por `6–12s` (`f.full`).
- **Cursor**: parado atrai e faz as carpas orbitarem (`d < 30 * L0`); rápido (`cur.v > 50`) assusta (`f.scare = 0.8`) e gera esteira contínua na água.
- **Presets (`PRESETS`)**:
  1. `Kohaku (branca e vermelha)`: `['#f4efe6', '#e8412c', '#0b1d2a']`
  2. `Ogon (dourada)`: `['#f2c14e', '#fff2b8', '#0b1d2a']`
  3. `Showa (escura e laranja)`: `['#2b2b33', '#ff7a1a', '#cfe3ee']`
  4. `Neon azul`: `['#38d9ff', '#ff4fd8', '#06101a']`
  5. `Jade`: `['#7be0a5', '#f7f3c6', '#0a1f1a']`
- **CRT (`crtPass`)**: buffer `ghostC` do frame anterior (`globalAlpha = 0.3 * k`) + blur horizontal/suave (`blur(3 * dpr)px`, `globalAlpha = 0.7 * k`).
- **Extras**: ciclo dia/noite de `150s` (`sunAt`) com vagalumes à noite, chuva, pétalas, sapo/libélula na vitória-régia, som procedural via WebAudio (ruído marrom + `plop`), exportação PNG, cópia ASCII e compartilhamento via `#s=base64`.

---

## `#082` & `#083` — Inventário de Projetos Reais, Métricas e Limites Honestos

Fonte: `C:\Users\Mancato\Documents\Github\Resume-Portifolio-Vagas\README.md`.

| Projeto | O que é | Métricas Reais | Limites Honestos | Repo |
|---|---|---|---|---|
| **PulseHook API** | REST API FastAPI + PostgreSQL 16 atrás de Nginx TLS 1.3, Alembic, CTE analytics & AWS OIDC | `92.37%` cobertura de testes; `EXPLAIN ANALYZE` em 50k linhas (`113.4x` speedup) | Benchmark sintético local de 50k linhas | [pulsehook-api](https://github.com/DanielGodriNeto/pulsehook-api) |
| **Minecraft Diamond Agent** | Bot scriptado (14 skills) + sistema de avaliação A/B | `71/100` runs obtiveram diamante de pontos iniciais inéditos | Dificuldade Easy, um único mundo base, IC 95% `62–80%` | [minecraft-agent](https://github.com/DanielGodriNeto/minecraft-agent) |
| **Overreact** | Lab de hipóteses de trading pré-registradas (Bonferroni em 2 variantes, bootstrap por dia) | `+1.36%` ganho médio por trade em `293` trades de teste; `54` testes automatizados | Apenas simulação; sem os 3 melhores dias, resultado é indistinguível de zero; testes validam código, não lucratividade | [overreact](https://github.com/DanielGodriNeto/overreact) |
| **Local AI Agent** | Agente de voz local para Windows com testes em CI | `12` arquivos de teste | Testes validam comportamento esperado do código | [local-ai-agent](https://github.com/DanielGodriNeto/local-ai-agent) |
| **CS2 Trade-Up Scanner** | Scanner read-only de preços + demo didática de ML no navegador | Demo funcional in-browser | Read-only; foco didático | [cs2-trade-calculator](https://github.com/DanielGodriNeto/cs2-trade-calculator) |
| **Godri-Culling** | Add-on de terrain culling GPU-driven para Sodium | Add-on funcional para Sodium | Sem métrica comparativa de FPS publicada no README | [Godri-Culling](https://github.com/DanielGodriNeto/Godri-Culling) |
| **Lead-generation pipeline** | Sites demo para negócios locais com trava de segurança simulation-first | Trava simulation-first ativa | Código privado | — (privado) |
| **Jokenpô** | Pedra-papel-tesoura com 5 modos jogável na página | `5` modos; lógica compartilhada (`jokenpo-rules.js`) e testada via Node (`tests/jokenpo-logic.test.js`) | Projeto acadêmico (PjBL-RA1) | [PjBL-RA1-Jokenpo](https://github.com/DanielGodriNeto/PjBL-RA1-Jokenpo) |
| **AI Fluency Study Vault** | Notas do curso Anthropic Claude Academy, quiz oficial, flashcards e app Blueprint Mono | `13` lições; `33` cards Anki | Material de estudo pessoal | [AI-Fluency-Framework-Foundations](https://github.com/DanielGodriNeto/AI-Fluency-Framework-Foundations) |
| **HackerRank SQL (Basic) Vault** | Vault Zero-Leak (ID `FD42FBE736E7`): 6 módulos Obsidian, 12 desafios, benchmark SQLite e juiz WASM | `17/17` pytest; benchmark `:memory:` 60k linhas (`76.8x` W1 / `8.5x` W3 via `EXPLAIN QUERY PLAN`); `sql.js` WASM | Benchmark sintético em memória | [HackerRank-SQL-Basic](https://github.com/DanielGodriNeto/HackerRank-SQL-Basic) |
| **TAU Introduction to Playwright** | Credencial TAU (ID `cdc03542`): 8 módulos Obsidian, POM TypeScript estrito (`DashboardPage`) e Release UI | `8/8` specs Playwright passando; `1.90x` speedup (4 workers vs 1); UI de `26` questões | Executado contra mock app local do PulseHook | [TAU-Introduction-to-Playwright](https://github.com/DanielGodriNeto/TAU-Introduction-to-Playwright) |
| **Prêmios acadêmicos** | Liderança em projetos de disciplina | `1º` e `2º` lugares liderando ambas as equipes | Disciplina da PUCPR, não competição aberta | — |

---

## `#084` & `#090` — Dossier de Ativos de Imagem & Gaps para `455×570` (`AR = 0.798`)

Medição executada via `PIL.Image` em `Resume-Portifolio-Vagas`:

| Arquivo | Resolução (`W×H`) | `aspect-ratio` | Desvio vs `0.798` | `2x HD` (`>=910×1140`) | Status / Gap |
|---|---|---|---|---|---|
| `assets/img/create-godri-icon.png` | `32×32` | `1.000` | `25.3%` | Não | Ícone pequeno (uso apenas favicon/badge) |
| `assets/img/create-mod-icon.webp` | `96×96` | `1.000` | `25.3%` | Não | Ícone de mod |
| `assets/img/ecos-da-vanguarda-cover.png` | `858×475` | `1.806` | `126.3%` | Não | Landscape; incompatível com card vertical `455×570` |
| `assets/img/gpu-terrain.jpg` | `1600×900` | `1.778` | `122.7%` | Não (altura `900 < 1140`) | 16:9; exige crop/captura vertical dedicada |
| `assets/img/og.png` | `1200×630` | `1.905` | `138.6%` | Não | Exclusivo Open Graph (`1.905`) |
| `docs/img/hero.png` | `1920×1200` | `1.600` | `100.4%` | Sim (área), mas landscape | Screenshot do site atual; não serve para card `0.798` |
| `docs/img/jokenpo.png` | `1800×1502` | `1.198` | `50.1%` | Sim (área), mas `1.198` | Precisa captura vertical `910×1140` |
| `docs/img/mobile.png` | `780×1688` | `0.462` | `42.1%` | Não (largura `780 < 910`) | Muito estreito (`0.462`) |
| `docs/img/projects.png` | `1920×1200` | `1.600` | `100.4%` | Sim (área), mas landscape | Screenshot de lista antiga |
| `docs/img/proof.png` | `1920×1200` | `1.600` | `100.4%` | Sim (área), mas landscape | Screenshot de métricas antigas |

**Diagnóstico de Gap (`#084`)**: **0 de 10 imagens** atuais atendem ao formato retrato `455×570` (`AR = 0.798`, `2x = 910×1140`). Todas as capturas de projetos para os cards do novo portfólio precisam ser geradas do zero em viewport `910×1140` (ou `1365×1710` em 3x).

---

## `#085` — Direitos e Licenças
- **`koi-ascii`**: código autoral próprio (HTML/CSS/JS puro, zero bibliotecas externas).
- **`Resume-Portifolio-Vagas`**: HTML/CSS/JS puro; antes de incorporar fontes (ex.: `JetBrains Mono`, `Instrument Serif`, `Noto Sans JP`) ou bibliotecas externas, validar licença (OFL / MIT) e self-hosting ou CDN oficial.

---

## `#086` — Identidade Verbal do Daniel
- **Tom**: direto, técnico, objetivo, sem adjetivos vazios ("revolucionário", "apaixonado", "disruptivo").
- **Assinatura**: engenharia com rigor mensurável — todo número vem acompanhado do seu limite honesto (IC 95%, tamanho de amostra, ambiente sintético vs produção).
- **Idiomas**: PT / EN / 日本語 com equivalência semântica real (sem tradução literal robótica).

---

## `#087` — Links Reais Mapeados (do `README.md`)
- **Live site**: `https://resume-portifolio-vagas-ebd126.gitlab.io/`
- **GitHub**: `https://github.com/DanielGodriNeto`
- **LinkedIn**: `https://www.linkedin.com/in/danielgodrineto/`
- **Email**: `mailto:godrineto@gmail.com`
*(Nota: validação de HTTP 200 ao vivo deve ser executada na etapa de verificação de deploy/links).*

---

## `#088` — Onde o `koi-ascii` Brilha Sem Poluir
- **Não usar** como background atrás de texto corrido ou cards de leitura (gera ruído visual e compete com tipografia).
- **Usar** em dois lugares de alto impacto:
  1. **Seção/Case Study interativo dedicado** (ou drawer/modal "Lab: Koi ASCII") com os presets reais (`Kohaku`, `Jade`, `Showa`) e interação de comida/susto.
  2. **Camada sutil opcional** (toggle explícito no rodapé/header, desligado por padrão ou restrito à faixa do hero com opacidade controlada e `prefers-reduced-motion` respeitado).

---

## `#089` — Diretriz Visual: Koi + Japão + Matrix + Neo (Sem Clichê)
- **O que evitar**: chuva de caracteres verdes neon (`#00ff00`) sobre preto puro, gradientes roxo-azul, glassmorphism genérico, kanjis decorativos aleatórios.
- **Diretriz Editorial**:
  - **Japão (Wabi-Sabi / Sumi-e)**: espaço negativo generoso (`ma`), tipografia nítida com acento japonês funcional (toggle `日本語`, termos reais), paleta inspirada nos presets reais do `koi-ascii` — papel/off-white `#f4efe6` ou abismo `#0b1d2a`, carmim `Kohaku` `#e8412c` como único acento quente, `Jade` `#7be0a5` para estados positivos/verificados.
  - **Matrix + Neo (Terminal / Precisão)**: grade monoespaçada visível apenas em metadados, métricas, logs de benchmark (`EXPLAIN ANALYZE`, `pytest`, `Playwright`) e na mecânica ASCII real do `koi-ascii` (dithering de Bayer + rampa ` .:-=+*#%@`), com efeito CRT opcional sutil (`crtPass`), nunca exagerado.
