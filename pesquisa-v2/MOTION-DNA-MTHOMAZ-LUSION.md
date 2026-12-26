# Motion DNA Real: `mthomaz.com` & `lusion.co`

> Tokens reais de easing, durações e efeitos extraídos diretamente das folhas de estilo via `tools/extract_motion_dna.py`.

## 1. Curvas `cubic-bezier` Dominantes (`mthomaz.com`)
1. `cubic-bezier(.22, 1, .36, 1)` — **42 ocorrências** (assinatura principal: entrada rápida, desaceleração longa e sedosa — *easeOutExpo*).
2. `cubic-bezier(.16, 1, .3, 1)` — **28 ocorrências** (transições de layout, dock e reveals).
3. `cubic-bezier(.2, .7, .2, 1)` — **12 ocorrências** (hovers e micro-estados).
4. `cubic-bezier(.34, 1.56, .64, 1)` — **4 ocorrências** (*spring overshoot* sutil para botões/ícones).

## 2. Receita Pronta de Tokens para o `NEO-KOI v2`
```css
:root {
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-dock: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --dur-fast: 180ms;
  --dur-med: 480ms;
  --dur-reveal: 850ms;
}
```
