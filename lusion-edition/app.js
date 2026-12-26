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
  }, 40);

  // 2. 4-Theme Cycle (LIGHT -> DARK -> ASCII -> DEATH NOTE)
  const themes = ["light", "dark", "ascii", "deathnote"];
  const labels = { light: "LIGHT", dark: "DARK", ascii: "ASCII", deathnote: "DEATH NOTE" };
  let tIdx = 0;
  const themeName = document.getElementById("themeName");
  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    if (themeName) themeName.textContent = labels[next] || next.toUpperCase();
  }
  document.getElementById("themeCycleBtn")?.addEventListener("click", () => {
    tIdx = (tIdx + 1) % themes.length;
    applyTheme(themes[tIdx]);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m" && document.activeElement?.tagName !== "INPUT") {
      tIdx = (tIdx + 1) % themes.length;
      applyTheme(themes[tIdx]);
    }
    if (e.key === "Escape") {
      document.getElementById("caseModal").hidden = true;
      document.getElementById("menuOverlay").hidden = true;
    }
  });

  // Death Note DEV NOTE interactive strike
  const dnForm = document.getElementById("dnForm");
  const dnInput = document.getElementById("dnInput");
  const dnList = document.getElementById("dnList");
  dnForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = dnInput?.value.trim();
    if (!val || !dnList) return;
    const li = document.createElement("li");
    li.textContent = val;
    dnList.prepend(li);
    dnInput.value = "";
  });

  // 3. Sound Wave + Web Audio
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
        const y = 8 + Math.sin(x * 0.35 + t * 0.01) * (soundOn ? 5 : 0);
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

  // 4. Letter-Roll Hover
  document.querySelectorAll(".roll-title[data-title]").forEach((el) => {
    const txt = el.dataset.title || "";
    el.innerHTML = `<span class="arrow">→</span>` + txt
      .split("")
      .map((ch, i) => ch === " " ? " " : `<span class="roll-char"><span style="transition-delay:${i * 18}ms">${ch}<br>${ch}</span></span>`)
      .join("");
  });

  // 5. Custom Cursor
  const cursor = document.getElementById("cursorPill");
  window.addEventListener("pointermove", (e) => {
    if (cursor) cursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
  });
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointerenter", () => cursor?.classList.add("is-active"));
    card.addEventListener("pointerleave", () => cursor?.classList.remove("is-active"));
  });

  // 6. Lenis + GSAP ScrollTrigger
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

  // 7. Menu & Interactive Case Study Modal with Live Demos
  const menuOverlay = document.getElementById("menuOverlay");
  document.getElementById("menuBtn")?.addEventListener("click", () => { if (menuOverlay) menuOverlay.hidden = false; });
  document.getElementById("menuClose")?.addEventListener("click", () => { if (menuOverlay) menuOverlay.hidden = true; });
  document.querySelectorAll(".menu-link").forEach((a) => a.addEventListener("click", () => { if (menuOverlay) menuOverlay.hidden = true; }));

  const CASES = {
    culling: {
      cat: "GRAPHICS · SODIUM", title: "GODRI-CULLING",
      desc: "GPU-driven terrain culling add-on for Sodium focused on frame-time stability.",
      specs: ["GPU Culling", "Sodium Add-on"], repo: "https://github.com/DanielGodriNeto/Godri-Culling", img: "assets/gpu-terrain.jpg",
      demoHtml: `<div><strong>Interactive Culling Toggle:</strong></div><button type="button" id="btnCull">Culling: ON (1,420 chunks)</button>`,
      bindDemo: () => {
        let on = true;
        document.getElementById("btnCull")?.addEventListener("click", (e) => {
          on = !on;
          e.target.textContent = on ? "Culling: ON (1,420 chunks)" : "Culling: OFF (4,890 chunks)";
        });
      },
    },
    godri: {
      cat: "SYSTEMS · RUST", title: "GODRI BROWSER",
      desc: "Native desktop browser built in Rust with dual-engine architecture (Chromium + Servo) and 1,600+ automated tests.",
      specs: ["Rust Native UI", "1,600+ tests"], repo: "https://github.com/DanielGodriNeto/godri", img: "assets/ecos-da-vanguarda-cover.png",
      demoHtml: `<div><strong>Engine Switcher:</strong></div><button type="button" id="btnEng">Active: Chromium (1,612 tests)</button>`,
      bindDemo: () => {
        let ch = true;
        document.getElementById("btnEng")?.addEventListener("click", (e) => {
          ch = !ch;
          e.target.textContent = ch ? "Active: Chromium (1,612 tests)" : "Active: Servo (experimental)";
        });
      },
    },
    jokenpo: {
      cat: "PLAYABLE UI · NODE", title: "JOKENPO ENGINE",
      desc: "5-mode playable terminal game with shared Node-tested rule engine.",
      specs: ["5 Modes", "Node Tested"], repo: "https://github.com/DanielGodriNeto/PjBL-RA1-Jokenpo", img: "assets/jokenpo.png",
      demoHtml: `<div><strong>Play Live:</strong> <span id="jkRes">Choose a move</span></div><button type="button" data-jk="Rock">Rock</button><button type="button" data-jk="Paper">Paper</button><button type="button" data-jk="Scissors">Scissors</button>`,
      bindDemo: () => {
        const moves = ["Rock", "Paper", "Scissors"];
        document.querySelectorAll("[data-jk]").forEach((b) => b.addEventListener("click", () => {
          const cpu = moves[Math.floor(Math.random() * 3)];
          const me = b.dataset.jk;
          const out = me === cpu ? "Draw" : ((me === "Rock" && cpu === "Scissors") || (me === "Paper" && cpu === "Rock") || (me === "Scissors" && cpu === "Paper")) ? "You Win" : "CPU Wins";
          document.getElementById("jkRes").textContent = `${me} vs ${cpu} → ${out}`;
        }));
      },
    },
    pulsehook: {
      cat: "FASTAPI · PG16", title: "PULSEHOOK API",
      desc: "Webhook ingestion behind Nginx TLS 1.3 with Alembic migrations, CTE analytics and AWS OIDC.",
      specs: ["113.4× speedup", "92.37% cov"], repo: "https://github.com/DanielGodriNeto/pulsehook-api", img: "assets/projects.png",
      demoHtml: `<div><strong>EXPLAIN ANALYZE (50k rows):</strong> <span id="phRes">42.1 ms (Unindexed)</span></div><button type="button" id="btnPh">Run CTE + Index</button>`,
      bindDemo: () => {
        document.getElementById("btnPh")?.addEventListener("click", () => {
          document.getElementById("phRes").textContent = "0.37 ms (113.4× faster)";
        });
      },
    },
    minecraft: {
      cat: "AI AGENT · 71/100", title: "MINECRAFT AGENT",
      desc: "Scripted autonomous bot with 14 skills and A/B evaluation from unseen starting spawns.",
      specs: ["71/100 runs", "95% CI 62–80%"], repo: "https://github.com/DanielGodriNeto/minecraft-agent", img: "assets/proof.png",
      demoHtml: `<div><strong>A/B Eval Simulator:</strong> <span id="mcRes">71 / 100 diamonds</span></div><button type="button" id="btnMc">Simulate 100 Runs</button>`,
      bindDemo: () => {
        document.getElementById("btnMc")?.addEventListener("click", () => {
          const n = 65 + Math.floor(Math.random() * 13);
          document.getElementById("mcRes").textContent = `${n} / 100 diamonds (within 95% CI 62–80%)`;
        });
      },
    },
    overreact: {
      cat: "QUANT · 54 TESTS", title: "OVERREACT LAB",
      desc: "Pre-registered trading-hypothesis lab with Bonferroni correction and daily bootstrap.",
      specs: ["54 tests", "+1.36% sim avg"], repo: "https://github.com/DanielGodriNeto/overreact", img: "assets/hero.png",
      demoHtml: `<div><strong>Honest Limit Toggle:</strong> <span id="ovRes">+1.36% avg (293 trades)</span></div><button type="button" id="btnOv">Remove Top 3 Days</button>`,
      bindDemo: () => {
        let full = true;
        document.getElementById("btnOv")?.addEventListener("click", (e) => {
          full = !full;
          document.getElementById("ovRes").textContent = full ? "+1.36% avg (293 trades)" : "~0.00% (indistinguishable from zero)";
          e.target.textContent = full ? "Remove Top 3 Days" : "Restore Full Sample";
        });
      },
    },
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
      document.getElementById("cmDemo").innerHTML = d.demoHtml;
      d.bindDemo();
      modal.hidden = false;
    });
  });
  document.getElementById("cmClose")?.addEventListener("click", () => { if (modal) modal.hidden = true; });
})();
