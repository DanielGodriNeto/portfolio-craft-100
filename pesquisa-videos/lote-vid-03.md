# Lote de Pesquisa de Vídeos #03 — WebGL, Three.js, Shaders, 3D Interativo & Direção de Arte (#21–#30)

### #21 — How to Create Shader Transitions with React Three Fiber and Lygia — Wawa Sensei (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEoNeex-_h9WuFAGzBssV97Xeq-i-FRdsiodGQvn2f1xT7aXKYuHj1-VKFIAwTw6PZ9QIzjuCjlrp9H0i4lj_n7rld4wdEBD6nFvqCL2VWWnhN47UQi5MSAClz5xczMEZML)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Uso de Render Targets (`WebGLRenderTarget`) para capturar cenas 3D em texturas separadas e aplicar transições suaves via custom fragment shaders, integrando a biblioteca de shaders modular Lygia para efeitos de distorção, dissolve e wipes orgânicos sem reescrever funções matemáticas do zero.
- **Aplicação Direta no `NEO-KOI v2`:** Implementar transições fluidas entre seções ou modos de visualização (ex.: transição entre a cena principal da carpa e o showcase de projetos) usando Render Targets com shaders de ondulação aquática.

### #22 — How to create animated shaders with three.js (React Three Fiber & Leva) — Wawa Sensei (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFFeuYsBLSfTih-l1Tu4mgEFetGWO_ow1RCs_qXH8zuKkb6S4dMYxS-7bJEfWj5wkZKlw6fJYOZ_UXPcGf31Ni6hMirSwytbp1RhCGpxSeyTA76cQMnfOG8Oi-4BoKbULXZ)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Estruturação de shaders GLSL customizados (`vertexShader` e `fragmentShader`), criação de padrões animados (strips/disks) baseados em `uTime` e coordenadas UV, e exposição de `uniforms` em tempo real com `Leva` para calibragem visual rápida de cores, velocidade e frequência.
- **Aplicação Direta no `NEO-KOI v2`:** Criar superfícies reativas e padrões luminosos neon (como anéis de energia ou reflexos na água) com `uniforms` ajustáveis durante o desenvolvimento para refinar a direção de arte cyberpunk/orgânica.

### #23 — Three.js Post Processing Tutorial | Easy & Quick for Beginners — SimonDev (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFpsv8yiUFfVN74fPX5-BFNsOlcHp6M4arrtXxKDJ2qBPmOjYie9YEpj7AZsYEyyB0ArHps5FQBKcoMwXL_8Q-XBMwubHf-aEouv8Rshh9_6xBbnPKKqjWjlyEycUTbgyXD)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Arquitetura do pipeline de pós-processamento no Three.js usando `EffectComposer`, `RenderPass` e `ShaderPass`. Demonstração prática de encadeamento de passes (como Bloom e Glitch) e criação de passes customizados em screen-space para alterar contraste, aberração cromática e vinheta.
- **Aplicação Direta no `NEO-KOI v2`:** Configurar o pipeline de pós-processamento para dar o brilho neon característico (`UnrealBloomPass`) às escamas e partículas da carpa, mantendo a nitidez do texto e da UI.

### #24 — Three.js + WebGPU Post-Processing Effects — Robot Bobby (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFlB08yIvanF1KQ6VHwntv59bLvmZKE0H3F5tRx2yJ09Nz5c6rMYMBqxDLheCuePpdWkBwaRtun5Yetju0mRqhkzrqTgkKX_OLuaMoLgV1d4OsKNVV96i3JIfwar3Ooh5IN)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Abordagem moderna de pós-processamento utilizando o renderer WebGPU do Three.js e TSL (Three.js Shading Language), mostrando como compor nós de efeitos em cadeia com melhor performance e menor overhead de CPU/GPU em comparação ao pipeline legado.
- **Aplicação Direta no `NEO-KOI v2`:** Avaliar e estruturar efeitos de pós-processamento compatíveis com TSL/WebGPU (ou fallback WebGL2) para garantir 60 FPS estáveis mesmo com múltiplos efeitos de glow e distorção ativos.

### #25 — Customize ThreeJS Materials With Shaders — Visionary 3D (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGHu66ZQeQuIXHE2zvTBx8RPqP6DNsqohFOwZwAPcBHwnU5YnQ8LbAjJAd--8M2DFNSZodjIivIORU0nZEw6SupVUDdSeu8E126Kic7L18yY_DfF7kYJK1gHg3KTBtXoeJ8)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Técnica de injeção de trechos GLSL (`onBeforeCompile`) para estender materiais padrão PBR do Three.js (`MeshStandardMaterial`, `MeshPhysicalMaterial`) sem perder iluminação, sombras e reflexos nativos, adicionando uniforms e defines customizados.
- **Aplicação Direta no `NEO-KOI v2`:** Estender o material PBR da carpa ou do ambiente aquático para adicionar ondas de vértices (nado orgânico) e emissão Fresnel neon mantendo a interação realista com as luzes da cena.

### #26 — Learn Three.js from Scratch: Crash Course Tutorial — Chris Courses (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFPKzjhPcsDO3IheOBEdq_7ksWyuzM3Gvb-bFyemvJ0W3GzCswtgNXTCoUxsbEux6iruucKGU5sBoxnA_8-aeUAdbt7d1Z43XcC9uxJCBB2VTw8q5TdFehK_Uv09YUBTbM=)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Integração limpa entre cena 3D Three.js, raycasting para interações de hover do mouse em geometrias customizadas, transições de câmera com GSAP e sobreposição responsiva de interface HTML/CSS sobre o canvas WebGL.
- **Aplicação Direta no `NEO-KOI v2`:** Estruturar a camada de interação mouse/raycaster para que elementos 3D respondam ao cursor com feedback visual imediato e sincronizar transições de câmera com GSAP ao navegar pelo portfólio.

### #27 — Three.js 3D Game Tutorial: In-Depth Course for All Levels — Chris Courses (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEAT4FVItawPINngYvAjA-2VvUiN2FXSYT4E_-7qWlT-hxMfKZVPhcorEoLJg3UtymioGBWZyEXG38AvGIpyGizAHgwYQ8d5PSrlwm2VW1QYm3SuaqKrC1XjLL-PqNgi84=)
- **Tipo:** Tutorial Técnico
- **Dicas Valiosas & Técnicas Extraídas:** Arquitetura de loop de animação (`requestAnimationFrame`) com física básica, detecção de colisão, gerenciamento de sombras (`PCFSoftShadowMap`), iluminação direcional/ambiente e organização modular de entidades 3D.
- **Aplicação Direta no `NEO-KOI v2`:** Organizar o loop de atualização de entidades (partículas, cardumes/elementos flutuantes e limites de câmera) com delta-time consistente e sombras suaves sem quedas de frame.

### #28 — I Built an Awwwards-Level 3D Website (Three.js + GSAP) — YouTube (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFYLhooCWceqOh83BQNH70-afwy75H7WYCHNmXl72H9LABMGLGqvuMe98K-DfOrpsk1-Sc2LOFoZHJtIr86qHRlG_htqiG2EqoZfQrQF1eMlG1kZ4gG8tL_vPb4yH77WvPc)
- **Tipo:** Breakdown Awwwards
- **Dicas Valiosas & Técnicas Extraídas:** Coreografia de animações baseadas em scroll (ScrollTrigger + GSAP) acopladas à câmera e objetos 3D do Three.js, além de técnicas de direção de arte para integrar tipografia editorial de alto impacto com o canvas em tela cheia.
- **Aplicação Direta no `NEO-KOI v2`:** Sincronizar a jornada de scroll do usuário com movimentos cinematográficos de câmera ao redor da carpa e revelar blocos de conteúdo com timing preciso.

### #29 — Build an Awwwards Winning 3D Website | Next.js, Three.js, GSAP — YouTube (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEe_DZcAYBX1MjLzeXpDp-GBuxr-aZb0WhvJ9VWfmAtSz-yPJPWs9nuVMmy11hg8IsP2V8ByKLbwamxaRvLLjybBs6TEvYnJlkLFVkA08hzcQd_RiY2i06prw72Lp0w_ob1)
- **Tipo:** Breakdown Awwwards
- **Dicas Valiosas & Técnicas Extraídas:** Construção de hero sections 3D de alto impacto, uso de shaders customizados para atmosfera e transições de iluminação (ex.: blend dia/noite ou mudança de humor cromático) integrados em stack moderna Next.js + Three.js + GSAP.
- **Aplicação Direta no `NEO-KOI v2`:** Aplicar transições dinâmicas de paleta e iluminação na cena 3D conforme o usuário avança pelas seções do portfólio (do modo imersivo escuro ao destaque de projetos).

### #30 — [Part 1] Remaking a 3D Awwward Website with Three.js — YouTube (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHTvTorBK-Z1jDyyoJz51neP18VDgnNasNsqv68bdTnd5I5_mppKOPNv7y__HPsYzHRMq57bf4wmyqW2o_2EyeuVFQS6mcy9fm4-WCVXRZkCq1OWlQz69_NVNQUPuyY7X3x)
- **Tipo:** Breakdown Awwwards
- **Dicas Valiosas & Técnicas Extraídas:** Engenharia reversa modular de sites premiados no Awwwards, focando em mapeamento de texturas, composição de geometrias de cena, controle de proporção e fidelidade visual entre referência e implementação WebGL.
- **Aplicação Direta no `NEO-KOI v2`:** Adotar a abordagem modular de decompor a cena em camadas independentes (fundo atmosférico, sujeito principal, partículas de primeiro plano e overlay tipográfico) para facilitar polimento e performance.
