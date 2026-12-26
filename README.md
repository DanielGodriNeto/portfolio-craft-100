# portfolio-craft-100

Pesquisa empírica de **200+ portfólios reais** (100 gerais + 30 ultra-flashy + 100 classe `mthomaz.com`), análise de **30 vídeos** do YouTube, **14 prints reais** de benchmarks, extração de **Motion DNA** (`mthomaz.com` & `lusion.co`), crítica do portfólio antigo (`Resume-Portifolio-Vagas`), skill `portfolio-craft-audit` e o mockup **`mockup-v2` (`KOI // SHINJUKU-01`)**.

## Estrutura Organizada

- `mockup-v2/`: **Mockup final `KOI // SHINJUKU-01`** (`index.html`, `styles.css`, `koi-engine.js`, `app.js`, `DESIGN-DOC-V2.md`, `AUDIT-MOCKUP-V2.md`, `prints/`).
- `mockup-v1/`: Primeira iteração (`NEO-KOI` v1 + `AUDIT-MOCKUP-V1.md`).
- `pesquisa-v2/`: 100 portfólios classe `mthomaz.com` (`lote-v2-01..10.md`), `BENCHMARK-MTHOMAZ.md`, `MOTION-DNA-MTHOMAZ-LUSION.md`, `ESTUDO-VISUAL-PRATICO.md`, `FONTES-CURADORIA-30D.md` e `prints/` (14 PNGs).
- `pesquisa-videos/`: 30 vídeos (`lote-vid-01..03.md`) + `PLAYBOOK-30-VIDEOS.md`.
- `pesquisa/`: 100 portfólios iniciais (`lote-01..10.md`), `last30days-raw.txt`, `lote-11-flashy-30d.md`, `lote-12-sabor-extra.md`.
- `MEGA-GUIA-PORTFOLIO-ELITE.md`, `SABOR-E-EXTRA-110.md`, `MEGA-GUIA-V2-MTHOMAZ-CLASS.md`.
- `auditoria/`: `auditoria-antigo-raw.md` & `CRITICA-PORTFOLIO-ANTIGO.md`.
- `tools/`: `inspect_site.py`, `measure_deep.py`, `extract_motion_dna.py`, `fetch_yt_transcript.py`.
- `skill/SKILL.md`: cópia versionada da skill `portfolio-craft-audit`.

## Rodar o `mockup-v2` localmente

```powershell
cd mockup-v2
python -m http.server 8766
```
Abrir `http://127.0.0.1:8766/`.
