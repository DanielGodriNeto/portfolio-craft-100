(() => {
  const root = document.documentElement;

  // 1. Preloader 000 -> 100
  const preloader = document.getElementById("preloader");
  const preCount = document.getElementById("preloaderCount");
  const preBar = document.getElementById("preloaderBar");
  let pct = 0;
  const preTimer = setInterval(() => {
    pct = Math.min(100, pct + 14);
    if (preCount) preCount.textContent = String(pct).padStart(3, "0");
    if (preBar) preBar.style.width = `${pct}%`;
    if (pct >= 100) {
      clearInterval(preTimer);
      root.classList.remove("is-loading");
      if (preloader) preloader.classList.add("is-done");
    }
  }, 45);

  // 2. Live Clock (Curitiba BRT)
  const clockEl = document.getElementById("liveClock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = `BRT ${now.toTimeString().slice(0, 8)}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 3. Theme Toggle (NEO-TOKYO <-> MATRIX) + M shortcut
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const telMode = document.getElementById("telMode");

  function setTheme(next) {
    root.setAttribute("data-theme", next);
    const isMatrix = next === "matrix";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(isMatrix));
    if (themeLabel) themeLabel.textContent = isMatrix ? "MATRIX" : "NEO-TOKYO";
    if (telMode) telMode.textContent = isMatrix ? "MATRIX" : "NEO-TOKYO";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      setTheme((root.getAttribute("data-theme") || "neo-tokyo") === "neo-tokyo" ? "matrix" : "neo-tokyo");
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m" && document.activeElement?.tagName !== "INPUT") {
      setTheme((root.getAttribute("data-theme") || "neo-tokyo") === "neo-tokyo" ? "matrix" : "neo-tokyo");
    }
    if (e.key === "Escape") closeOverlay();
  });

  // 4. Telemetry + Scroll Progress + Scrub Background
  const telCoord = document.getElementById("telCoord");
  const telScroll = document.getElementById("telScroll");
  const scrollBar = document.getElementById("scrollProgress");
  const scrubBg = document.getElementById("scrubBg");
  const cursorPill = document.getElementById("cursorPill");

  window.addEventListener("pointermove", (e) => {
    if (telCoord) telCoord.textContent = `${String(Math.round(e.clientX)).padStart(3, "0")}, ${String(Math.round(e.clientY)).padStart(3, "0")}`;
    if (cursorPill) {
      cursorPill.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
    }
  });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    const p = Math.round(ratio * 100);
    if (scrollBar) scrollBar.style.width = `${p}%`;
    if (telScroll) telScroll.textContent = `${String(p).padStart(2, "0")}%`;
    if (scrubBg) scrubBg.style.transform = `translate3d(${-ratio * 320}px, -50%, 0)`;
  }, { passive: true });

  // 5. Horizontal Gallery Nav + Custom Cursor [INSPECT]
  const track = document.getElementById("galleryTrack");
  const prevBtn = document.getElementById("galPrev");
  const nextBtn = document.getElementById("galNext");
  const counterEl = document.getElementById("galCounter");

  if (prevBtn && track) prevBtn.addEventListener("click", () => track.scrollBy({ left: -380, behavior: "smooth" }));
  if (nextBtn && track) nextBtn.addEventListener("click", () => track.scrollBy({ left: 380, behavior: "smooth" }));
  if (track && counterEl) {
    track.addEventListener("scroll", () => {
      const idx = Math.min(6, Math.max(1, Math.round(track.scrollLeft / 380) + 1));
      counterEl.textContent = `0${idx} / 06`;
    }, { passive: true });
  }

  // 6. Split-Screen Case Study Overlay
  const cases = {
    godri: {
      index: "01 / 06 · RUST DESKTOP",
      title: "Godri Browser",
      summary: "Native desktop browser built in Rust with dual-engine architecture (Chromium + Servo), custom vector chrome and 1,600+ automated tests.",
      metrics: ["1,600+ tests", "Dual Engine", "Rust Native UI"],
      url: "https://github.com/DanielGodriNeto/godri",
      visual: "RUST // SERVO",
    },
    pulsehook: {
      index: "02 / 06 · FASTAPI + PG16",
      title: "PulseHook API",
      summary: "High-throughput webhook ingestion behind Nginx TLS 1.3 with Alembic migrations, CTE analytics and AWS OIDC.",
      metrics: ["113.4× speedup", "92.37% coverage", "50k EXPLAIN ANALYZE"],
      url: "https://github.com/DanielGodriNeto/pulsehook-api",
      visual: "113.4× CTE",
    },
    minecraft: {
      index: "03 / 06 · AI AGENT",
      title: "Minecraft Diamond Agent",
      summary: "Scripted autonomous bot with 14 skills and an A/B evaluation harness tested from unseen starting spawns.",
      metrics: ["71/100 runs", "95% CI 62–80%", "14 skills"],
      url: "https://github.com/DanielGodriNeto/minecraft-agent",
      visual: "71 / 100",
    },
    overreact: {
      index: "04 / 06 · QUANT LAB",
      title: "Overreact",
      summary: "Pre-registered trading-hypothesis lab with Bonferroni correction over 2 variants and daily bootstrap.",
      metrics: ["54 tests", "+1.36% sim avg", "293 trades"],
      url: "https://github.com/DanielGodriNeto/overreact",
      visual: "QUANT // LAB",
    },
    culling: {
      index: "05 / 06 · GRAPHICS",
      title: "Godri-Culling",
      summary: "GPU-driven terrain culling add-on for Sodium focused on frame-time stability.",
      metrics: ["GPU Culling", "Sodium Add-on", "Frame-Time"],
      url: "https://github.com/DanielGodriNeto/Godri-Culling",
      visual: "GPU // CULL",
    },
    sql: {
      index: "06 / 06 · WASM + SQLITE",
      title: "HackerRank SQL & WASM Judge",
      summary: "Zero-leak SQL study vault with 60k-row SQLite :memory: benchmark and in-browser sql.js WASM judge.",
      metrics: ["76.8× W1", "17/17 pytest", "sql.js WASM"],
      url: "https://github.com/DanielGodriNeto/HackerRank-SQL-Basic",
      visual: "76.8× SQL",
    },
  };

  const overlay = document.getElementById("caseOverlay");
  const ovClose = document.getElementById("ovClose");

  function openOverlay(key) {
    const data = cases[key];
    if (!data || !overlay) return;
    document.getElementById("ovIndex").textContent = data.index;
    document.getElementById("ovTitle").textContent = data.title;
    document.getElementById("ovSummary").textContent = data.summary;
    document.getElementById("ovLink").href = data.url;
    document.getElementById("ovVisual").textContent = data.visual;
    const mBox = document.getElementById("ovMetrics");
    mBox.innerHTML = data.metrics.map((m) => `<span>${m}</span>`).join("");
    overlay.hidden = false;
  }

  function closeOverlay() {
    if (overlay) overlay.hidden = true;
  }

  if (ovClose) ovClose.addEventListener("click", closeOverlay);

  document.querySelectorAll(".case-card[data-case]").forEach((card) => {
    card.addEventListener("click", () => openOverlay(card.dataset.case));
    card.addEventListener("pointerenter", () => cursorPill?.classList.add("is-active"));
    card.addEventListener("pointerleave", () => cursorPill?.classList.remove("is-active"));
  });

  // 7. Lab Sliders + Terminal
  const koiCount = document.getElementById("koiCount");
  const koiCountVal = document.getElementById("koiCountVal");
  const koiSpeed = document.getElementById("koiSpeed");
  const koiSpeedVal = document.getElementById("koiSpeedVal");

  if (koiCount) {
    koiCount.addEventListener("input", () => {
      const v = parseInt(koiCount.value, 10);
      if (window.NEO_KOI) window.NEO_KOI.count = v;
      if (koiCountVal) koiCountVal.textContent = String(v);
    });
  }

  if (koiSpeed) {
    koiSpeed.addEventListener("input", () => {
      const v = parseFloat(koiSpeed.value);
      if (window.NEO_KOI) window.NEO_KOI.speed = v;
      if (koiSpeedVal) koiSpeedVal.textContent = `${v.toFixed(1)}×`;
    });
  }

  const termForm = document.getElementById("terminalForm");
  const termInput = document.getElementById("terminalInput");
  const termOut = document.getElementById("terminalOut");
  const cmds = {
    help: "Commands: help, stack, koi, matrix, clear",
    stack: "Rust · Python (FastAPI) · PostgreSQL 16 · TypeScript · Playwright · Canvas/WebGL",
    koi: "Theme set to NEO-TOKYO (#FF2E3B).",
    matrix: "Theme set to MATRIX (#00FF66).",
  };

  function runCmd(raw) {
    const c = raw.trim().toLowerCase();
    if (!c || !termOut) return;
    if (c === "clear") { termOut.innerHTML = ""; return; }
    if (c === "koi") setTheme("neo-tokyo");
    if (c === "matrix") setTheme("matrix");
    const d1 = document.createElement("div");
    d1.innerHTML = `<span class="accent-text">koi@shinjuku:~$</span> ${c}`;
    const d2 = document.createElement("div");
    d2.textContent = cmds[c] || `Unknown: ${c}. Type 'help'.`;
    termOut.append(d1, d2);
    termOut.scrollTop = termOut.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCmd(termInput.value);
      termInput.value = "";
    });
  }

  document.querySelectorAll(".chip[data-cmd]").forEach((b) => {
    b.addEventListener("click", () => runCmd(b.dataset.cmd || ""));
  });
})();
