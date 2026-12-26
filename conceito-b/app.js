// SHINJUKU-OS // Boot, Web Audio API, Cartridges & Terminal
(function () {
  const PROJECTS = [
    {
      id: 'godri-browser',
      name: 'Godri Browser',
      metric: 'Rust + Servo/WebRender',
      image: '../assets/gpu-terrain.jpg',
      desc: 'Navegador experimental focado em renderização acelerada por GPU e pipeline de layout determinístico.',
      stack: ['Rust', 'WGPU', 'WebRender', 'Systems']
    },
    {
      id: 'pulsehook',
      name: 'PulseHook API',
      metric: '113.4× throughput',
      image: '../assets/ecos-da-vanguarda-cover.png',
      desc: 'Motor de ingestão e roteamento de webhooks de alta vazão com backpressure e zero-copy parsing.',
      stack: ['Go', 'Redis', 'HTTP/2', 'Benchmarks']
    },
    {
      id: 'minecraft-agent',
      name: 'Minecraft Agent',
      metric: '71/100 score',
      image: '../assets/jokenpo.png',
      desc: 'Agente autônomo em ambiente voxel com planejamento hierárquico e execução de tarefas multi-etapa.',
      stack: ['Python', 'RL / Planning', 'Mineflayer', 'AI']
    },
    {
      id: 'overreact',
      name: 'Overreact',
      metric: '54 tests passing',
      image: '../assets/gpu-terrain.jpg',
      desc: 'Reconciliador reativo minimalista com suite completa de 54 testes cobrindo scheduler e hooks.',
      stack: ['TypeScript', 'Virtual DOM', 'Vitest']
    },
    {
      id: 'godri-culling',
      name: 'Godri-Culling',
      metric: 'Occlusion Pipeline',
      image: '../assets/gpu-terrain.jpg',
      desc: 'Sistema de frustum e occlusion culling em tempo real para terrenos massivos na GPU.',
      stack: ['Rust', 'Compute Shaders', '3D Math']
    },
    {
      id: 'sql-wasm',
      name: 'SQL WASM',
      metric: '76.8× speedup',
      image: '../assets/ecos-da-vanguarda-cover.png',
      desc: 'Engine SQL compilada para WebAssembly com execução vetorizada local no navegador.',
      stack: ['C++ / Rust', 'WebAssembly', 'SIMD']
    }
  ];

  // Web Audio API (mutado por padrão)
  let soundEnabled = false;
  let audioCtx = null;

  function playBeep(freq = 640, duration = 0.045, type = 'square') {
    if (!soundEnabled) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  // Boot Sequence
  const bootScreen = document.getElementById('boot-screen');
  const bootLog = document.getElementById('boot-log');
  const bootBar = document.getElementById('boot-bar');
  const osShell = document.getElementById('os-shell');

  const bootLines = [
    '[OK] Initializing Cyber-Shinjuku WebGL2 context...',
    '[OK] Mounting CRT scanline & phosphor shaders...',
    '[OK] Loading 6 project cartridges from /dev/nvme0n1...',
    '[OK] Starting TTY0 interactive shell...',
    '[READY] Welcome, Daniel Mancato.'
  ];

  let step = 0;
  const bootTimer = setInterval(() => {
    if (step < bootLines.length) {
      bootLog.textContent += bootLines[step] + '\n';
      bootBar.style.width = `${((step + 1) / bootLines.length) * 100}%`;
      step++;
    } else {
      clearInterval(bootTimer);
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        osShell.classList.remove('hidden');
        printTerm('SHINJUKU-OS v3.1 online. Digite "help" para comandos.', 'sys');
      }, 280);
    }
  }, 190);

  // Clock
  const clockEl = document.getElementById('sys-clock');
  setInterval(() => {
    clockEl.textContent = new Date().toLocaleTimeString('pt-BR', { hour12: false });
  }, 1000);

  // Buttons
  const btnSound = document.getElementById('btn-sound');
  btnSound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btnSound.textContent = `SOUND: ${soundEnabled ? 'ON' : 'OFF'}`;
    btnSound.classList.toggle('active', soundEnabled);
    btnSound.setAttribute('aria-pressed', String(soundEnabled));
    if (soundEnabled) playBeep(880, 0.06);
  });

  const btnMatrix = document.getElementById('btn-matrix');
  btnMatrix.addEventListener('click', () => {
    const active = window.ShinjukuScene ? window.ShinjukuScene.toggleMatrix() : true;
    btnMatrix.textContent = `MATRIX: ${active ? 'ON' : 'OFF'}`;
    playBeep(520, 0.05);
  });

  // Render Cartridges
  const cartList = document.getElementById('cartridge-list');
  const vpTitle = document.getElementById('viewport-title');
  const vpMetric = document.getElementById('viewport-metric');
  const vpBody = document.getElementById('viewport-body');

  function openProject(proj) {
    playBeep(740, 0.05);
    document.querySelectorAll('.cartridge').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === proj.id);
    });
    vpTitle.textContent = `CRT_MONITOR // ${proj.name.toUpperCase()}`;
    vpMetric.textContent = proj.metric;
    vpBody.innerHTML = `
      <img class="proj-cover" src="${proj.image}" alt="${proj.name}" />
      <div class="proj-head">
        <h2>${proj.name}</h2>
        <span class="proj-badge">${proj.metric}</span>
      </div>
      <p class="proj-desc">${proj.desc}</p>
      <div class="proj-stack">
        ${proj.stack.map((s) => `<span class="stack-pill">${s}</span>`).join('')}
      </div>
    `;
  }

  PROJECTS.forEach((proj, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cartridge';
    btn.dataset.id = proj.id;
    btn.innerHTML = `
      <div class="cart-id">SLOT_0${idx + 1} // ${proj.id}</div>
      <div class="cart-name">${proj.name}</div>
      <div class="cart-metric">${proj.metric}</div>
    `;
    btn.addEventListener('click', () => openProject(proj));
    cartList.appendChild(btn);
  });

  // Terminal
  const termOut = document.getElementById('term-output');
  const termForm = document.getElementById('term-form');
  const termInput = document.getElementById('term-input');

  function printTerm(text, cls = 'sys') {
    const line = document.createElement('div');
    line.className = `term-line ${cls}`;
    line.textContent = text;
    termOut.appendChild(line);
    termOut.scrollTop = termOut.scrollHeight;
  }

  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    printTerm(`mancato@shinjuku:~$ ${raw}`, 'cmd');
    termInput.value = '';
    playBeep(600, 0.035);

    const [cmd, ...args] = raw.toLowerCase().split(/\s+/);
    if (cmd === 'help') {
      printTerm('Comandos: help | ls | open <proj> | koi | matrix | clear');
    } else if (cmd === 'ls') {
      PROJECTS.forEach((p) => printTerm(`- ${p.id} (${p.metric})`));
    } else if (cmd === 'open') {
      const q = args.join('-');
      const found = PROJECTS.find((p) => p.id.includes(q) || p.name.toLowerCase().includes(args.join(' ')));
      if (found) {
        openProject(found);
        printTerm(`Cartucho "${found.name}" carregado no CRT.`);
      } else {
        printTerm(`Projeto não encontrado: "${args.join(' ')}". Use "ls".`, 'err');
      }
    } else if (cmd === 'koi') {
      printTerm('><(((º>  Koi cybernética nadando nos canais de Shinjuku.');
    } else if (cmd === 'matrix') {
      const active = window.ShinjukuScene ? window.ShinjukuScene.toggleMatrix() : true;
      btnMatrix.textContent = `MATRIX: ${active ? 'ON' : 'OFF'}`;
      printTerm(`Partículas Matrix: ${active ? 'ON' : 'OFF'}`);
    } else if (cmd === 'clear') {
      termOut.innerHTML = '';
    } else {
      printTerm(`Comando desconhecido: ${cmd}. Digite "help".`, 'err');
    }
  });
})();
