# 06 — Pesquisa Reddit (`last30days` + Subreddits): Como Fazer Web Design com IA Sem Parecer "AI Slop"

> Fontes: execução real de `last30days.py` (`12` threads Reddit / `676` upvotes / `517` comments, `4` vídeos YouTube, `9` TikToks, `12` stories HN, `5` itens GitHub) + buscas direcionadas em `r/webdev`, `r/web_design`, `r/Frontend`, `r/vibecoding`, `r/UXDesign` e `r/ClaudeAI`.

---

## 1. O Consenso Brutal do Reddit sobre Design com IA
1. **O padrão default da IA é "AI slop":** Tailwind genérico, blocos shadcn crus, caixas cinza-escuras, fonte `Inter`, gradientes roxo/azul, hero centralizado e grids simétricos de 3 colunas.
2. **Design e Código precisam ser separados:** Quando você deixa o LLM inventar o layout enquanto escreve código, ele sempre cai no mesmo template.
3. **Referência visual vem ANTES do prompt:** Designers no `r/webdesign` e `r/UXDesign` travam tokens (3 cores exatas em hex, 2 fontes no máximo, espaçamento) ou aprovam uma tela no **Figma / Stitch / v0** antes de gerar código.
4. **Prompt negativo explícito funciona:** Proibir literalmente no prompt: *"Sem shadcn default, sem Inter/Roboto, sem grid simétrico de 3 cards, sem gradiente roxo/azul, sem hero centralizado genérico."*

## 2. Workflows Mais Citados nos Subreddits (2025/2026)
- **Pipeline Híbrido (Figma/Stitch → v0/React → Cursor/Claude):**
  - *Figma* guarda tokens e estrutura; *Stitch / v0* valida protótipos e estados reais; *Cursor / Claude* implementa seção por seção com commits frequentes.
- **Quebrar a simetria + Espaço Negativo:**
  - Usar assimetria intencional, imagens com bleed/overlap, tipografia editorial contrastante (`Instrument Serif` / `Newsreader` + `Space Grotesk` / `Spline Sans`), e cortes impiedosos de excesso.
- **Uma dobra por vez + Checkpoints no Git:**
  - Nunca pedir o site inteiro num prompt só. Fazer Hero → aprovar visualmente → só então fazer Work.
- **Realidade sobre conteúdo:**
  - Recrutadores gastam 10–30 segundos na 1ª dobra. Se o site esconde quem você é atrás de um canvas pesado ou gimmicks, ele falha.

## 3. Registro da Execução do `last30days.py`
- Comando executado: `python -I last30days.py "how people do web design with AI reddit webdev frontend portfolios" --emit=compact`
- Cobertura retornada: `Reddit (12 threads, 676 upvotes, 517 comments)`, `YouTube (4)`, `TikTok (9)`, `Hacker News (12)`, `GitHub (5)`.
