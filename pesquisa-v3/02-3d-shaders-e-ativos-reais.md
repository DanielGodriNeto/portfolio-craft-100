# 02 — 3D Real, Shaders & Ativos de Verdade (Sem Primitivas de Tutorial)

## 1. Regra de Ouro
**Nunca** tente esculpir um objeto 3D complexo escrevendo `THREE.TorusKnotGeometry` ou `OctahedronGeometry` no código. IA escrevendo geometria procedural no braço sempre parece tutorial de 2018.

## 2. Alternativas Profissionais Reais
1. **Spline (`@splinetool/react-spline`):**
   - Crie ou remixe uma cena interativa real na comunidade do Spline e incorpore no React com suporte nativo a hover, click e câmera.
2. **Modelos `.glb` Reais + `GLTFLoader` + HDRI (`@react-three/drei`):**
   - Baixe modelos CC0 do **Sketchfab** ou **Poly Pizza** (ex.: carpa 3D real, portal Torii, máscara Oni, teclado mecânico) e ilumine com `<Environment preset="studio" />` ou HDRI real + `MeshTransmissionMaterial` (vidro/jade real).
3. **Unicorn Studio / ShaderGradient:**
   - Para fundos WebGL atmosféricos e fluidos sem escrever 300 linhas de GLSL do zero.
4. **O Seu Ativo Real (`koi-clean.html`):**
   - O simulador de carpas de 665 linhas já tem física real, comida ao clicar, pétalas e correnteza. Ele pode ser o **palco principal** (1ª dobra) em vez de ficar escondido na 2ª seção competindo com um pretzel 3D.
