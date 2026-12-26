# Auditoria & Comparativo — Mockup v1 (`NEO-KOI`)

## 1. Portfólio Antigo vs. Mockup v1 (`measure_deep.py`)

| Métrica | Portfólio Antigo (`Resume-Portifolio-Vagas`) | Mockup v1 (`NEO-KOI`) | Ganho |
| :--- | :--- | :--- | :--- |
| **HTML** | `71.6 KB` | `9.5 KB` | **7.5× mais leve** |
| **Palavras na Home** | `2.016` (PT) / `4.714` (DOM) | `318` | **6.3×–14.8× mais enxuto** |
| **Tempo de Scan (500 wpm)** | `4,03 min` (PT) / `9,43 min` (DOM) | `38 s` | **Dentro da janela de recrutador** |
| **Tempo de Leitura (200 wpm)** | `10,08 min` (PT) | `95 s` | **6.4× mais rápido** |
| **Load local** | — | `77 ms` | HTTP 200 instantâneo |
| **Acento & Tema** | `#000` sem acento | `#FF2E3B` (Neo-Tokyo) / `#00FF66` (Matrix) | Hierarquia clara + toggle `[M]` |
| **Tipografia mínima** | `10px–11px` | `12px` | Zero micro-texto ilegível |
| **Raios (`border-radius`)** | `0px` sem tokens | `--r-sm: 6px`, `--r-md: 12px`, `--r-lg: 20px`, `--r-pill: 9999px` | Geometria consistente |

## 2. Verificação Real no Navegador
- **Console JS:** `0` erros.
- **Rede:** `7/7` requisições HTTP `200` (zero `404`).
- **Temas:** `NEO-TOKYO` (`#FF2E3B`) e `MATRIX` (`#00FF66`) alternam ao vivo via botão e tecla `M`.
- **Neo-Koi Lab:** terminal interativo respondeu `stack` e comandos rápidos; slider de carpas Koi funcional.
- **Mobile (`390×844`):** `0` elementos com overflow horizontal (`374.67px <= 390px`).
