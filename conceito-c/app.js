(() => {
  const PROJECTS = {
    "gpu-terrain": {
      tag: "01 · COMPUTE SHADERS",
      title: "GPU Terrain Engine",
      img: "assets/gpu-terrain.jpg",
      desc: "Motor procedural de terreno em tempo real com erosão hidráulica, LOD adaptativo e iluminação atmosférica calculada diretamente na GPU.",
      specs: [
        ["RENDER", "60 FPS estáveis"],
        ["PIPELINE", "WebGPU / GLSL"],
        ["ARQUITETURA", "Quadtree LOD"],
        ["ANO", "2025"],
      ],
    },
    "ecos-vanguarda": {
      tag: "02 · NARRATIVA & ÁUDIO",
      title: "Ecos da Vanguarda",
      img: "assets/ecos-da-vanguarda-cover.png",
      desc: "Experiência editorial interativa que combina síntese sonora espacial, tipografia cinética e direção de arte cinematográfica.",
      specs: [
        ["ÁUDIO", "Web Audio API"],
        ["DIREÇÃO", "Editorial Split"],
        ["INTERAÇÃO", "Scroll + Teclado"],
        ["ANO", "2025"],
      ],
    },
    jokenpo: {
      tag: "03 · VISÃO COMPUTACIONAL",
      title: "Jokenpô Arena",
      img: "assets/jokenpo.png",
      desc: "Jogo reativo por gestos em tempo real com detecção de mão via webcam, feedback tátil visual e baixa latência.",
      specs: [
        ["DETECÇÃO", "MediaPipe Hands"],
        ["LATÊNCIA", "< 16 ms"],
        ["INTERFACE", "Canvas + DOM"],
        ["ANO", "2024"],
      ],
    },
  };

  // 1. Preloader 000 -> 100
  const preloader = document.getElementById("preloader");
  const counterEl = document.getElementById("preloader-counter");
  let progress = 0;
  const tick = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 11) + 4);
    counterEl.textContent = String(progress).padStart(3, "0");
    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => preloader.classList.add("is-done"), 220);
    }
  }, 45);

  // 2. Lenis + GSAP ScrollTrigger + Scrollbar customizada
  const thumb = document.getElementById("scroll-thumb");
  const pctEl = document.getElementById("scroll-pct");

  if (window.Lenis && window.gsap) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on("scroll", ScrollTrigger.update);
    }
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (thumb) thumb.style.transform = `translateY(${ratio * 112}px)`;
    if (pctEl) pctEl.textContent = `${String(Math.round(ratio * 100)).padStart(2, "0")}%`;
  });

  // 3. Seletor de modo Vertical / Horizontal / Grid
  const stage = document.getElementById("works-stage");
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      stage.classList.remove("mode-vertical", "mode-horizontal", "mode-grid");
      stage.classList.add(`mode-${btn.dataset.mode}`);
    });
  });

  // 4. Case Study Split-Screen Overlay
  const overlay = document.getElementById("case-overlay");
  const closeBtn = document.getElementById("case-close");
  const caseImg = document.getElementById("case-img");
  const caseTag = document.getElementById("case-tag");
  const caseTitle = document.getElementById("case-title");
  const caseDesc = document.getElementById("case-desc");
  const caseSpecs = document.getElementById("case-specs");

  function openCase(id) {
    const data = PROJECTS[id];
    if (!data) return;
    caseImg.src = data.img;
    caseImg.alt = data.title;
    caseTag.textContent = data.tag;
    caseTitle.textContent = data.title;
    caseDesc.textContent = data.desc;
    caseSpecs.innerHTML = data.specs
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
  }

  function closeCase() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-project]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openCase(el.dataset.project);
    });
  });
  closeBtn.addEventListener("click", closeCase);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCase();
  });

  // 5. Áudio sutil opcional (Web Audio API)
  const audioBtn = document.getElementById("audio-toggle");
  const audioLabel = document.getElementById("audio-label");
  let audioCtx = null;
  let osc = null;
  let gain = null;

  audioBtn.addEventListener("click", () => {
    const active = audioBtn.getAttribute("aria-pressed") === "true";
    if (!active) {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        osc = audioCtx.createOscillator();
        gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = 110;
        gain.gain.value = 0.018;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
      } else if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      audioBtn.setAttribute("aria-pressed", "true");
      audioLabel.textContent = "SOM: ON";
    } else {
      if (audioCtx) audioCtx.suspend();
      audioBtn.setAttribute("aria-pressed", "false");
      audioLabel.textContent = "SOM: OFF";
    }
  });
})();
