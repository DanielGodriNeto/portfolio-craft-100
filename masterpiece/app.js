(function () {
  // 1. Preloader
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  let count = 0;
  const tick = setInterval(() => {
    count = Math.min(100, count + 12);
    if (preloaderCount) preloaderCount.textContent = String(count).padStart(3, '0');
    if (count >= 100) {
      clearInterval(tick);
      if (preloader) preloader.classList.add('is-done');
    }
  }, 45);

  // 2. Lenis + GSAP ScrollTrigger
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.reveal-line', {
      y: 36,
      opacity: 0,
      duration: 0.9,
      stagger: 0.09,
      delay: 0.42,
      ease: 'power4.out'
    });
    gsap.from('.hero-bio, .hero-hud', {
      y: 20,
      opacity: 0,
      duration: 0.85,
      delay: 0.65,
      ease: 'power3.out'
    });
    gsap.fromTo(
      '#koiFrameWrap',
      { scale: 0.94 },
      {
        scale: 1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#koiSection', start: 'top 80%', end: 'top 25%', scrub: true }
      }
    );
  }

  // Marquee & Chapter Rail
  const marqueeTrack = document.getElementById('marqueeTrack');
  let mx = 0;
  function animateMarquee() {
    const half = marqueeTrack ? marqueeTrack.scrollWidth / 2 : 1200;
    const vel = lenis ? Math.abs(lenis.velocity || 0) * 0.12 : 0;
    mx -= 0.75 + Math.min(vel, 4);
    if (half > 0 && mx <= -half) mx += half;
    if (marqueeTrack) marqueeTrack.style.transform = `translate3d(${mx}px, 0, 0)`;
    requestAnimationFrame(animateMarquee);
  }
  animateMarquee();

  const railProgress = document.getElementById('railProgress');
  const railLinks = Array.from(document.querySelectorAll('.rail-link'));
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (railProgress) railProgress.style.height = `${pct.toFixed(1)}%`;

    railLinks.forEach((link) => {
      const id = link.getAttribute('data-chapter');
      const sec = document.getElementById(id);
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      link.classList.toggle('is-active', rect.top <= 240 && rect.bottom >= 240);
    });
  }, { passive: true });

  // 3. Audio Synth (Opt-in)
  let audioEnabled = false;
  let audioCtx = null;
  const audioToggle = document.getElementById('audioToggle');
  function playTick(freq = 520) {
    if (!audioEnabled) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  }
  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      audioToggle.textContent = audioEnabled ? 'AUDIO: ON' : 'AUDIO: OFF';
      audioToggle.setAttribute('aria-pressed', String(audioEnabled));
      playTick(660);
    });
  }

  // 4. Theme Switcher
  const themeBtns = Array.from(document.querySelectorAll('[data-theme-btn]'));
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-theme-btn') === theme));
    if (window.HeroStage) window.HeroStage.setThemeColors(theme);
    playTick(440);
  }
  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setTheme(btn.getAttribute('data-theme-btn')));
  });

  // 5. 3D HUD Controls
  const btnExplode = document.getElementById('btnExplode');
  const btnMorph = document.getElementById('btnMorph');
  const btnWire = document.getElementById('btnWire');
  const btnZoomIn = document.getElementById('btnZoomIn');
  const btnZoomOut = document.getElementById('btnZoomOut');
  const btnReset360 = document.getElementById('btnReset360');

  if (btnExplode) btnExplode.addEventListener('click', () => {
    const on = window.HeroStage && window.HeroStage.toggleExplode();
    btnExplode.classList.toggle('is-active', Boolean(on));
    playTick(580);
  });
  if (btnMorph) btnMorph.addEventListener('click', () => {
    window.HeroStage && window.HeroStage.cycleMorph();
    playTick(620);
  });
  if (btnWire) btnWire.addEventListener('click', () => {
    const on = window.HeroStage && window.HeroStage.toggleWireframe();
    btnWire.classList.toggle('is-active', Boolean(on));
    playTick(500);
  });
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => window.HeroStage && window.HeroStage.zoomBy(-0.8));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => window.HeroStage && window.HeroStage.zoomBy(0.8));
  if (btnReset360) btnReset360.addEventListener('click', () => {
    window.HeroStage && window.HeroStage.reset360();
    btnExplode && btnExplode.classList.remove('is-active');
    btnWire && btnWire.classList.remove('is-active');
  });

  // 6. Layout Switcher & Floating List Preview
  const workGrid = document.getElementById('workGrid');
  const lsBtns = Array.from(document.querySelectorAll('.ls-btn'));
  const carouselControls = document.getElementById('carouselControls');
  const listPreview = document.getElementById('listPreview');
  const cards = Array.from(document.querySelectorAll('.project-card'));

  lsBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const layout = btn.getAttribute('data-layout');
      if (workGrid) workGrid.setAttribute('data-layout', layout);
      lsBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (carouselControls) carouselControls.hidden = layout !== 'carousel';
      if (listPreview && layout !== 'list') listPreview.classList.remove('is-visible');
    });
  });

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (!workGrid || workGrid.getAttribute('data-layout') !== 'list' || !listPreview) return;
      listPreview.src = card.getAttribute('data-img') || '';
      listPreview.style.left = `${e.clientX + 20}px`;
      listPreview.style.top = `${e.clientY - 20}px`;
      listPreview.classList.add('is-visible');
    });
    card.addEventListener('mouseleave', () => {
      if (listPreview) listPreview.classList.remove('is-visible');
    });
    card.addEventListener('click', () => {
      const slug = card.getAttribute('data-case');
      if (slug) location.hash = `#/case/${slug}`;
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const slug = card.getAttribute('data-case');
        if (slug) location.hash = `#/case/${slug}`;
      }
    });
  });

  const carPrev = document.getElementById('carPrev');
  const carNext = document.getElementById('carNext');
  if (carPrev) carPrev.addEventListener('click', () => workGrid && workGrid.scrollBy({ left: -460, behavior: 'smooth' }));
  if (carNext) carNext.addEventListener('click', () => workGrid && workGrid.scrollBy({ left: 460, behavior: 'smooth' }));

  // 7. Case Modal + Hash Routing + 6 Playable Demos
  const CASES = {
    godri: {
      tag: '01 / RUST SYSTEMS',
      title: 'Godri Browser',
      img: 'assets/plate-godri.svg',
      summary: 'Dual-engine browser combining Chromium and Servo behind a native Rust UI shell.',
      limits: 'Measured: 1,600+ automated unit/integration tests. Limit: Servo engine experimental on complex WebGL2 apps.',
      repo: 'https://github.com/DanielGodriNeto',
      renderDemo(el) {
        el.innerHTML = `
          <div class="demo-row">
            <button type="button" class="hud-btn is-active" data-eng="chromium">CHROMIUM ENGINE</button>
            <button type="button" class="hud-btn" data-eng="servo">SERVO RUST ENGINE</button>
          </div>
          <div id="godriStatus" class="mono-label">Active: Chromium · 1,600+ tests passing · Sandbox: Strict</div>
          <div class="demo-bar"><span style="width:94%"></span></div>
        `;
        el.querySelectorAll('[data-eng]').forEach((b) => {
          b.addEventListener('click', () => {
            el.querySelectorAll('[data-eng]').forEach((x) => x.classList.remove('is-active'));
            b.classList.add('is-active');
            const eng = b.getAttribute('data-eng');
            el.querySelector('#godriStatus').textContent = eng === 'servo'
              ? 'Active: Servo (Rust) · Parallel layout · Memory -38%'
              : 'Active: Chromium · 1,600+ tests passing · Sandbox: Strict';
          });
        });
      }
    },
    pulsehook: {
      tag: '02 / BACKEND & SQL',
      title: 'PulseHook API',
      img: 'assets/plate-pulsehook.svg',
      summary: 'High-throughput webhook ingestion & delivery service built with FastAPI, PostgreSQL 16, and Nginx TLS 1.3.',
      limits: 'Measured: 92.37% test coverage & 113.4× speedup on 50,000 rows (EXPLAIN ANALYZE).',
      repo: 'https://github.com/DanielGodriNeto',
      renderDemo(el) {
        el.innerHTML = `
          <div class="demo-row">
            <button type="button" class="hud-btn" data-idx="seq">SEQ SCAN (NO INDEX)</button>
            <button type="button" class="hud-btn is-active" data-idx="btree">B-TREE COMPOSITE INDEX</button>
          </div>
          <div id="phStat" class="mono-label">Execution: 0.42 ms · 113.4× faster on 50k rows</div>
          <div class="demo-bar"><span id="phBar" style="width:4%"></span></div>
        `;
        el.querySelectorAll('[data-idx]').forEach((b) => {
          b.addEventListener('click', () => {
            el.querySelectorAll('[data-idx]').forEach((x) => x.classList.remove('is-active'));
            b.classList.add('is-active');
            const isSeq = b.getAttribute('data-idx') === 'seq';
            el.querySelector('#phStat').textContent = isSeq
              ? 'Execution: 47.63 ms · Full table Seq Scan (50,000 rows)'
              : 'Execution: 0.42 ms · 113.4× faster on 50k rows';
            el.querySelector('#phBar').style.width = isSeq ? '96%' : '4%';
          });
        });
      }
    },
    minecraft: {
      tag: '03 / AI AGENT',
      title: 'Minecraft Diamond Agent',
      img: 'assets/plate-minecraft.svg',
      summary: 'Autonomous 14-skill state-machine agent navigating unseen spawns to mine diamond.',
      limits: 'Measured: 71/100 runs with diamond (Easy, 1 base world, 95% CI 62–80%).',
      repo: 'https://github.com/DanielGodriNeto',
      renderDemo(el) {
        const skills = ['01 Gather Wood', '04 Stone Pickaxe', '08 Smelt Iron', '12 Branch Mine Y=-58', '14 Diamond Acquired'];
        let step = 0;
        el.innerHTML = `
          <div class="demo-row">
            <button type="button" id="mcStep" class="hud-btn">ADVANCE SKILL</button>
            <span id="mcOut" class="mono-label">${skills[0]}</span>
          </div>
          <div class="demo-bar"><span id="mcBar" style="width:20%"></span></div>
        `;
        el.querySelector('#mcStep').addEventListener('click', () => {
          step = (step + 1) % skills.length;
          el.querySelector('#mcOut').textContent = skills[step];
          el.querySelector('#mcBar').style.width = `${(step + 1) * 20}%`;
        });
      }
    },
    culling: {
      tag: '04 / GRAPHICS',
      title: 'Godri-Culling',
      img: 'assets/gpu-terrain.jpg',
      summary: 'GPU-driven terrain frustum and occlusion culling add-on for Sodium.',
      limits: 'Measured: Reduces draw calls on dense chunk vistas without CPU stall.',
      repo: 'https://github.com/DanielGodriNeto',
      renderDemo(el) {
        let on = true;
        el.innerHTML = `
          <div class="demo-row">
            <button type="button" id="cullToggle" class="hud-btn is-active">GPU CULLING: ON</button>
            <span id="cullStat" class="mono-label">Draw Calls: 412 · Culled: 74%</span>
          </div>
        `;
        el.querySelector('#cullToggle').addEventListener('click', (e) => {
          on = !on;
          e.target.textContent = on ? 'GPU CULLING: ON' : 'GPU CULLING: OFF';
          e.target.classList.toggle('is-active', on);
          el.querySelector('#cullStat').textContent = on
            ? 'Draw Calls: 412 · Culled: 74%'
            : 'Draw Calls: 1,580 · Culled: 0%';
        });
      }
    },
    overreact: {
      tag: '05 / QUANT LAB',
      title: 'Overreact',
      img: 'assets/plate-overreact.svg',
      summary: 'Quantitative backtesting lab with strict statistical boundary reporting.',
      limits: 'Measured: 54 tests, +1.36% avg gain across 293 simulated trades. Limit: indistinguishable from zero without top 3 days.',
      repo: 'https://github.com/DanielGodriNeto',
      renderDemo(el) {
        let includeTop = true;
        el.innerHTML = `
          <div class="demo-row">
            <button type="button" id="ovToggle" class="hud-btn is-active">INCLUDE TOP 3 DAYS</button>
            <span id="ovStat" class="mono-label">Mean Return: +1.36% (293 trades)</span>
          </div>
        `;
        el.querySelector('#ovToggle').addEventListener('click', (e) => {
          includeTop = !includeTop;
          e.target.textContent = includeTop ? 'INCLUDE TOP 3 DAYS' : 'EXCLUDE TOP 3 DAYS';
          e.target.classList.toggle('is-active', includeTop);
          el.querySelector('#ovStat').textContent = includeTop
            ? 'Mean Return: +1.36% (293 trades)'
            : 'Mean Return: ~0.00% (statistically indistinguishable from zero)';
        });
      }
    },
    jokenpo: {
      tag: '06 / PLAYABLE & WASM',
      title: 'Jokenpô & SQL WASM',
      img: 'assets/jokenpo.png',
      summary: '5-mode Jokenpô engine in browser + 17/17 pytest & 60k-row SQLite benchmark (76.8× W1).',
      limits: 'Measured: 17/17 pytest passing; 60,000 rows in SQLite :memory:.',
      repo: 'https://github.com/DanielGodriNeto',
      renderDemo(el) {
        const moves = ['ROCK', 'PAPER', 'SCISSORS'];
        let wins = 0;
        el.innerHTML = `
          <div class="demo-row">
            <button type="button" class="hud-btn" data-mv="ROCK">ROCK</button>
            <button type="button" class="hud-btn" data-mv="PAPER">PAPER</button>
            <button type="button" class="hud-btn" data-mv="SCISSORS">SCISSORS</button>
          </div>
          <div id="jkOut" class="mono-label">Pick a move · Wins: 0</div>
        `;
        el.querySelectorAll('[data-mv]').forEach((b) => {
          b.addEventListener('click', () => {
            const p = b.getAttribute('data-mv');
            const cpu = moves[Math.floor(Math.random() * 3)];
            const win = (p === 'ROCK' && cpu === 'SCISSORS') || (p === 'PAPER' && cpu === 'ROCK') || (p === 'SCISSORS' && cpu === 'PAPER');
            if (win) wins++;
            const res = p === cpu ? 'DRAW' : win ? 'WIN' : 'LOSS';
            el.querySelector('#jkOut').textContent = `You: ${p} vs CPU: ${cpu} -> ${res} · Wins: ${wins}`;
          });
        });
      }
    }
  };

  const caseModal = document.getElementById('caseModal');
  const menuDrawer = document.getElementById('menuDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const cmClose = document.getElementById('cmClose');

  function syncHash() {
    const h = location.hash || '';
    if (h.startsWith('#/case/')) {
      const slug = h.slice(7);
      const data = CASES[slug];
      if (data && caseModal) {
        document.getElementById('cmTag').textContent = data.tag;
        document.getElementById('cmTitle').textContent = data.title;
        document.getElementById('cmImg').src = data.img;
        document.getElementById('cmSummary').textContent = data.summary;
        document.getElementById('cmLimits').textContent = data.limits;
        document.getElementById('cmRepo').href = data.repo;
        data.renderDemo(document.getElementById('cmDemo'));
        caseModal.hidden = false;
        if (menuDrawer) menuDrawer.hidden = true;
        return;
      }
    }
    if (h === '#/menu') {
      if (menuDrawer) menuDrawer.hidden = false;
      if (caseModal) caseModal.hidden = true;
      return;
    }
    if (caseModal) caseModal.hidden = true;
    if (menuDrawer) menuDrawer.hidden = true;
  }

  window.addEventListener('hashchange', syncHash);
  syncHash();

  function closeOverlays() {
    if (location.hash.startsWith('#/')) {
      history.back();
    } else {
      if (caseModal) caseModal.hidden = true;
      if (menuDrawer) menuDrawer.hidden = true;
    }
  }

  if (menuToggle) menuToggle.addEventListener('click', () => { location.hash = '#/menu'; });
  if (menuClose) menuClose.addEventListener('click', closeOverlays);
  if (cmClose) cmClose.addEventListener('click', closeOverlays);
  document.querySelectorAll('[data-close-modal], [data-close-menu]').forEach((el) => {
    el.addEventListener('click', closeOverlays);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (!caseModal.hidden || !menuDrawer.hidden)) closeOverlays();
  });

  // 8. Death Note (DEV NOTE)
  const devNoteForm = document.getElementById('devNoteForm');
  const devNoteInput = document.getElementById('devNoteInput');
  const devNoteList = document.getElementById('devNoteList');
  if (devNoteForm && devNoteInput && devNoteList) {
    devNoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = devNoteInput.value.trim();
      if (!val) return;
      const li = document.createElement('li');
      li.className = 'is-struck';
      const n = String(devNoteList.children.length + 1).padStart(2, '0');
      li.innerHTML = `<span>${n}. ${val.replace(/[<>&]/g, '')}</span><em>STRUCK (40s)</em>`;
      devNoteList.appendChild(li);
      devNoteInput.value = '';
      playTick(320);
    });
  }

  // 9. Interactive Terminal
  const termForm = document.getElementById('termForm');
  const termInput = document.getElementById('termInput');
  const termOutput = document.getElementById('termOutput');
  function appendTerm(text) {
    if (!termOutput) return;
    const div = document.createElement('div');
    div.className = 'term-line';
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }
  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = termInput.value.trim();
      if (!raw) return;
      appendTerm(`$ ${raw}`);
      const parts = raw.toLowerCase().split(/\s+/);
      const cmd = parts[0];
      if (cmd === 'help') {
        appendTerm('Commands: help | whoami | projects | theme <dark|light|ascii|deathnote> | open <slug> | explode | morph | clear');
      } else if (cmd === 'whoami') {
        appendTerm('Daniel Godri Neto — CS @ PUCPR, Curitiba. Rust, FastAPI, PostgreSQL 16, AI Agents.');
      } else if (cmd === 'projects') {
        appendTerm('godri | pulsehook | minecraft | culling | overreact | jokenpo');
      } else if (cmd === 'theme' && parts[1] && ['dark', 'light', 'ascii', 'deathnote'].includes(parts[1])) {
        setTheme(parts[1]);
        appendTerm(`Theme switched to ${parts[1]}.`);
      } else if (cmd === 'open' && parts[1] && CASES[parts[1]]) {
        location.hash = `#/case/${parts[1]}`;
        appendTerm(`Opening case: ${parts[1]}`);
      } else if (cmd === 'explode') {
        window.HeroStage && window.HeroStage.toggleExplode();
        appendTerm('Toggled 3D explosion.');
      } else if (cmd === 'morph') {
        window.HeroStage && window.HeroStage.cycleMorph();
        appendTerm('Cycled 3D geometry.');
      } else if (cmd === 'clear') {
        if (termOutput) termOutput.innerHTML = '';
      } else {
        appendTerm(`Unknown command: ${cmd}. Type "help".`);
      }
      termInput.value = '';
    });
  }

  // 10. Clocks & Footer
  function updateClocks() {
    const str = new Date().toLocaleTimeString('en-GB', { timeZone: 'America/Sao_Paulo', hour12: false });
    const c1 = document.getElementById('footerClock');
    const c2 = document.getElementById('menuClock');
    if (c1) c1.textContent = str;
    if (c2) c2.textContent = str;
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard && navigator.clipboard.writeText('daniel@godri.dev');
      copyEmailBtn.textContent = 'COPIED: daniel@godri.dev';
      setTimeout(() => { copyEmailBtn.textContent = 'COPY EMAIL (daniel@godri.dev)'; }, 1800);
    });
  }

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
