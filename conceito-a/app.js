(() => {
  const PROJECTS = [
    {
      index: '01',
      tag: 'BROWSER ENGINE / RUST',
      title: 'Godri Browser',
      metric: 'Custom Engine',
      subtitle: 'Navegador autoral construído do zero com pipeline próprio de parsing, layout e rasterização.',
      image: 'assets/gpu-terrain.jpg',
      body: [
        'Arquitetura modular separando lexer/parser HTML-CSS, árvore de layout e compositor de frames sem depender de Chromium ou WebKit.',
        'Foco em previsibilidade de memória, renderização determinística e depuração visual de caixas e camadas.'
      ],
      metrics: [
        { val: '0 deps', lbl: 'Engine Web' },
        { val: '60 FPS', lbl: 'Compositor' },
        { val: 'Rust', lbl: 'Core' }
      ],
      stack: ['Rust', 'HTML/CSS Parser', 'Layout Engine', '2D Rasterizer']
    },
    {
      index: '02',
      tag: 'BACKEND / INFRA',
      title: 'PulseHook API',
      metric: '113.4× Faster',
      subtitle: 'Ingestão e roteamento de webhooks de alta vazão com fila resiliente e latência sub-milissegundo.',
      image: 'assets/ecos-da-vanguarda-cover.png',
      body: [
        'Reescrita do pipeline de despacho e serialização eliminando gargalos de I/O bloqueante e alocações redundantes.',
        'Alcançou ganho medido de 113.4× em throughput sob carga concorrente com entrega garantida e backoff exponencial.'
      ],
      metrics: [
        { val: '113.4×', lbl: 'Speedup' },
        { val: '< 1 ms', lbl: 'Latência p95' },
        { val: 'Zero-Loss', lbl: 'Retry Queue' }
      ],
      stack: ['Node.js / Rust', 'Async I/O', 'Webhooks', 'Benchmarking']
    },
    {
      index: '03',
      tag: 'AI AGENTS / GAMEPLAY',
      title: 'Minecraft Agent',
      metric: '71/100 Score',
      subtitle: 'Agente autônomo capaz de planejar, coletar recursos e sobreviver em ambiente voxel dinâmico.',
      image: 'assets/jokenpo.png',
      body: [
        'Combina percepção espacial em tempo real com árvore de decisão e memória de curto prazo para tarefas multi-etapa.',
        'Validado em bateria de benchmarks de autonomia atingindo 71/100 em cenários de progressão completa.'
      ],
      metrics: [
        { val: '71/100', lbl: 'Benchmark' },
        { val: 'Real-Time', lbl: 'Pathfinding' },
        { val: 'Multi-Step', lbl: 'Planner' }
      ],
      stack: ['TypeScript', 'Mineflayer', 'Behavior Tree', 'LLM Planner']
    },
    {
      index: '04',
      tag: 'TESTING / QUALITY',
      title: 'Overreact',
      metric: '54 Tests Pass',
      subtitle: 'Biblioteca e suíte reativa enxuta com foco em previsibilidade de estado e cobertura integral.',
      image: 'assets/gpu-terrain.jpg',
      body: [
        'Implementação minimalista de reatividade fine-grained sem overhead de Virtual DOM.',
        'Suíte automatizada com 54 testes cobrindo ciclos de efeito, batching, cleanup e edge cases de concorrência.'
      ],
      metrics: [
        { val: '54/54', lbl: 'Testes' },
        { val: '0 KB', lbl: 'Deps Externas' },
        { val: 'Fine-Grained', lbl: 'Signals' }
      ],
      stack: ['TypeScript', 'Signals', 'Vitest', 'State Graph']
    },
    {
      index: '05',
      tag: 'GRAPHICS / GPU',
      title: 'Godri-Culling',
      metric: 'Frustum + Occlusion',
      subtitle: 'Sistema de culling espacial para reduzir draw calls em cenas densas de terreno e instâncias.',
      image: 'assets/gpu-terrain.jpg',
      body: [
        'Descarta geometria fora do frustum e blocos ocluídos antes do estágio de rasterização.',
        'Projetado para manter frame budget estável mesmo com milhares de objetos ativos na cena.'
      ],
      metrics: [
        { val: 'Spatial', lbl: 'BVH / Grid' },
        { val: '60+ FPS', lbl: 'Frame Budget' },
        { val: 'GPU-Ready', lbl: 'Pipeline' }
      ],
      stack: ['WebGPU / GLSL', 'Frustum Culling', 'Spatial Hash', 'Math 3D']
    },
    {
      index: '06',
      tag: 'DATA / WEBASSEMBLY',
      title: 'SQL WASM',
      metric: '76.8× Speedup',
      subtitle: 'Motor de consultas analíticas rodando localmente no navegador via WebAssembly.',
      image: 'assets/ecos-da-vanguarda-cover.png',
      body: [
        'Execução vetorizada em memória linear WASM evitando serialização JSON repetida entre JS e worker.',
        'Atingiu 76.8× de aceleração em agregações e filtros sobre datasets locais diretamente no cliente.'
      ],
      metrics: [
        { val: '76.8×', lbl: 'Speedup' },
        { val: 'WASM', lbl: 'Runtime' },
        { val: 'Client-Side', lbl: 'Zero Server' }
      ],
      stack: ['WebAssembly', 'SQL Engine', 'Linear Memory', 'Web Workers']
    }
  ];

  const belt = document.getElementById('track-belt');
  const overlay = document.getElementById('case-overlay');
  const backdrop = document.getElementById('case-backdrop');
  const closeBtn = document.getElementById('case-close');
  const modeToggle = document.getElementById('mode-toggle');
  const modeLabel = document.getElementById('mode-label');
  const clockEl = document.getElementById('brt-clock');

  let currentMode = 'koi';
  let scrollX = 0;
  let targetScrollX = 0;
  const CARD_STEP = 392; // 360px card + 32px gap
  const LOOP_WIDTH = PROJECTS.length * CARD_STEP;

  function renderCards() {
    const doubled = [...PROJECTS, ...PROJECTS];
    belt.innerHTML = doubled
      .map(
        (p, idx) => `
      <article class="project-card" data-project-idx="${idx % PROJECTS.length}" tabindex="0" role="button" aria-label="Abrir ${p.title}">
        <div class="card-media">
          <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div class="card-media-fallback" style="display:none;">${p.tag}</div>
        </div>
        <div class="card-body">
          <div>
            <div class="card-top">
              <span>${p.index} · ${p.tag}</span>
              <span class="card-metric-pill">${p.metric}</span>
            </div>
            <h3 class="card-title">${p.title}</h3>
          </div>
          <p class="card-desc">${p.subtitle}</p>
          <div class="card-cta">
            <span>ABRIR CASE STUDY</span>
            <span>→</span>
          </div>
        </div>
      </article>`
      )
      .join('');

    belt.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => {
        const i = Number(card.dataset.projectIdx);
        openCase(PROJECTS[i]);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const i = Number(card.dataset.projectIdx);
          openCase(PROJECTS[i]);
        }
      });
    });
  }

  function openCase(project) {
    document.getElementById('case-index').textContent = project.index;
    document.getElementById('case-tag').textContent = project.tag;
    document.getElementById('case-title').textContent = project.title;
    document.getElementById('case-subtitle').textContent = project.subtitle;

    const img = document.getElementById('case-img');
    img.src = project.image;
    img.alt = project.title;

    document.getElementById('case-body').innerHTML = project.body.map((p) => `<p>${p}</p>`).join('');
    document.getElementById('case-metrics').innerHTML = project.metrics
      .map(
        (m) => `
      <div class="metric-box">
        <div class="metric-val">${m.val}</div>
        <div class="metric-lbl">${m.lbl}</div>
      </div>`
      )
      .join('');

    document.getElementById('case-stack').innerHTML = project.stack
      .map((s) => `<span class="stack-pill">${s}</span>`)
      .join('');

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeCase() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function toggleMode() {
    currentMode = currentMode === 'koi' ? 'matrix' : 'koi';
    document.body.setAttribute('data-mode', currentMode);
    modeLabel.textContent = currentMode === 'matrix' ? 'MATRIX [M]' : 'SHINJUKU KOI';
    modeToggle.setAttribute('aria-pressed', String(currentMode === 'matrix'));
    if (typeof window.setPondMode === 'function') {
      window.setPondMode(currentMode);
    }
  }

  function updateClock() {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(now);
    clockEl.textContent = formatted;
  }

  window.addEventListener(
    'wheel',
    (e) => {
      if (overlay.classList.contains('is-open')) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      targetScrollX += delta * 1.1;
    },
    { passive: false }
  );

  function animateBelt() {
    scrollX += (targetScrollX - scrollX) * 0.1;
    const wrapped = ((scrollX % LOOP_WIDTH) + LOOP_WIDTH) % LOOP_WIDTH;
    belt.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
    requestAnimationFrame(animateBelt);
  }

  modeToggle.addEventListener('click', toggleMode);
  closeBtn.addEventListener('click', closeCase);
  backdrop.addEventListener('click', closeCase);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeCase();
    } else if ((e.key === 'm' || e.key === 'M') && !overlay.classList.contains('is-open')) {
      toggleMode();
    }
  });

  renderCards();
  updateClock();
  setInterval(updateClock, 1000);
  requestAnimationFrame(animateBelt);
})();
