(() => {
  const root = document.documentElement;

  // 1. Preloader 000 -> 100
  const preloader = document.getElementById("preloader");
  const preCount = document.getElementById("preloaderCount");
  const preBar = document.getElementById("preloaderBar");
  let pct = 0;
  const preTimer = setInterval(() => {
    pct = Math.min(100, pct + 20);
    if (preCount) preCount.textContent = String(pct).padStart(3, "0");
    if (preBar) preBar.style.width = `${pct}%`;
    if (pct >= 100) {
      clearInterval(preTimer);
      root.classList.remove("is-loading");
      preloader?.classList.add("is-done");
    }
  }, 45);

  // 2. Theme Cycle (LIGHT -> DARK -> MATRIX)
  const themes = ["light", "dark", "matrix"];
  let tIdx = 0;
  const themeName = document.getElementById("themeName");
  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    if (themeName) themeName.textContent = next.toUpperCase();
  }
  document.getElementById("themeCycleBtn")?.addEventListener("click", () => {
    tIdx = (tIdx + 1) % themes.length;
    applyTheme(themes[tIdx]);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m") {
      tIdx = (tIdx + 1) % themes.length;
      applyTheme(themes[tIdx]);
    }
    if (e.key === "Escape") {
      document.getElementById("caseModal").hidden = true;
      document.getElementById("menuOverlay").hidden = true;
    }
  });

  // 3. Sound Wave Canvas + Optional Web Audio
  const soundBtn = document.getElementById("soundBtn");
  const soundLabel = document.getElementById("soundLabel");
  const waveCv = document.getElementById("soundWave");
  const wCtx = waveCv?.getContext("2d");
  let soundOn = false;
  let audioCtx = null;

  function drawWave(t) {
    if (wCtx && waveCv) {
      wCtx.clearRect(0, 0, waveCv.width, waveCv.height);
      wCtx.strokeStyle = getComputedStyle(root).getPropertyValue("--fg").trim() || "#111";
      wCtx.lineWidth = 1.5;
      wCtx.beginPath();
      for (let x = 0; x <= waveCv.width; x += 2) {
        const amp = soundOn ? 5 : 0;
        const y = 8 + Math.sin(x * 0.35 + t * 0.01) * amp;
        if (x === 0) wCtx.moveTo(x, y);
        else wCtx.lineTo(x, y);
      }
      wCtx.stroke();
    }
    requestAnimationFrame(drawWave);
  }
  requestAnimationFrame(drawWave);

  soundBtn?.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    if (soundLabel) soundLabel.textContent = soundOn ? "SOUND ON" : "SOUND OFF";
    if (soundOn && !audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = 110;
      gain.gain.value = 0.015;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
    } else if (audioCtx) {
      if (soundOn) audioCtx.resume();
      else audioCtx.suspend();
    }
  });

  // 4. Letter-Roll Hover Setup (Lusion-style)
  document.querySelectorAll(".roll-title[data-title]").forEach((el) => {
    const txt = el.dataset.title || "";
    el.innerHTML = `<span class="arrow">→</span>` + txt
      .split("")
      .map((ch, i) => ch === " " ? " " : `<span class="roll-char"><span style="transition-delay:${i * 18}ms">${ch}<br>${ch}</span></span>`)
      .join("");
  });

  // 5. Custom Cursor [VIEW CASE]
  const cursor = document.getElementById("cursorPill");
  window.addEventListener("pointermove", (e) => {
    if (cursor) cursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
  });
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointerenter", () => cursor?.classList.add("is-active"));
    card.addEventListener("pointerleave", () => cursor?.classList.remove("is-active"));
  });

  // 6. Lenis + GSAP ScrollTrigger (Velocity Skew + Scrub)
  if (window.Lenis && window.gsap && window.ScrollTrigger) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      const skew = Math.max(-2.5, Math.min(2.5, e.velocity * 0.06));
      gsap.to(".project-card", { skewY: skew, duration: 0.2, overwrite: true });
    });
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo("#scrubLeft", { x: -160 }, { x: 0, scrollTrigger: { trigger: "#koi-stage", scrub: true } });
    gsap.fromTo("#scrubRight", { x: 160 }, { x: 0, scrollTrigger: { trigger: "#koi-stage", scrub: true } });
  }

  // 7. Menu & Case Modal
  const menuOverlay = document.getElementById("menuOverlay");
  document.getElementById("menuBtn")?.addEventListener("click", () => { if (menuOverlay) menuOverlay.hidden = false; });
  document.getElementById("menuClose")?.addEventListener("click", () => { if (menuOverlay) menuOverlay.hidden = true; });
  document.querySelectorAll(".menu-link").forEach((a) => a.addEventListener("click", () => { if (menuOverlay) menuOverlay.hidden = true; }));

  const CASES = {
    culling: { cat: "GRAPHICS · SODIUM", title: "GODRI-CULLING", desc: "GPU-driven terrain culling add-on for Sodium focused on frame-time stability.", specs: ["GPU Culling", "Sodium Add-on"], repo: "https://github.com/DanielGodriNeto/Godri-Culling", img: "assets/gpu-terrain.jpg" },
    godri: { cat: "SYSTEMS · RUST", title: "GODRI BROWSER", desc: "Native desktop browser built in Rust with dual-engine architecture (Chromium + Servo) and 1,600+ automated tests.", specs: ["Rust Native UI", "1,600+ tests"], repo: "https://github.com/DanielGodriNeto/godri", img: "assets/ecos-da-vanguarda-cover.png" },
    jokenpo: { cat: "PLAYABLE UI · NODE", title: "JOKENPO ENGINE", desc: "5-mode playable terminal game with shared Node-tested rule engine.", specs: ["5 Modes", "Node Tested"], repo: "https://github.com/DanielGodriNeto/PjBL-RA1-Jokenpo", img: "assets/jokenpo.png" },
    pulsehook: { cat: "FASTAPI · PG16", title: "PULSEHOOK API", desc: "Webhook ingestion behind Nginx TLS 1.3 with Alembic migrations, CTE analytics and AWS OIDC.", specs: ["113.4× speedup", "92.37% cov"], repo: "https://github.com/DanielGodriNeto/pulsehook-api", img: "assets/projects.png" },
    minecraft: { cat: "AI AGENT · 71/100", title: "MINECRAFT AGENT", desc: "Scripted autonomous bot with 14 skills and A/B evaluation from unseen starting spawns.", specs: ["71/100 runs", "95% CI 62–80%"], repo: "https://github.com/DanielGodriNeto/minecraft-agent", img: "assets/proof.png" },
    overreact: { cat: "QUANT · 54 TESTS", title: "OVERREACT LAB", desc: "Pre-registered trading-hypothesis lab with Bonferroni correction and daily bootstrap.", specs: ["54 tests", "+1.36% sim avg"], repo: "https://github.com/DanielGodriNeto/overreact", img: "assets/hero.png" },
  };

  const modal = document.getElementById("caseModal");
  document.querySelectorAll(".project-card[data-case]").forEach((card) => {
    card.addEventListener("click", () => {
      const d = CASES[card.dataset.case];
      if (!d || !modal) return;
      document.getElementById("cmCat").textContent = d.cat;
      document.getElementById("cmTitle").textContent = d.title;
      document.getElementById("cmDesc").textContent = d.desc;
      document.getElementById("cmRepo").href = d.repo;
      document.getElementById("cmImg").src = d.img;
      document.getElementById("cmSpecs").innerHTML = d.specs.map((s) => `<span>${s}</span>`).join("");
      modal.hidden = false;
    });
  });
  document.getElementById("cmClose")?.addEventListener("click", () => { if (modal) modal.hidden = true; });
})();
