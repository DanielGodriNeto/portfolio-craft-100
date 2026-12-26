(() => {
  const root = document.documentElement;

  // 1. Preloader 000 -> 100
  const preloader = document.getElementById("preloader");
  const preCount = document.getElementById("preloaderCount");
  const preBar = document.getElementById("preloaderBar");
  let pct = 0;
  const preTimer = setInterval(() => {
    pct = Math.min(100, pct + 16);
    if (preCount) preCount.textContent = String(pct).padStart(3, "0");
    if (preBar) preBar.style.width = `${pct}%`;
    if (pct >= 100) {
      clearInterval(preTimer);
      root.classList.remove("is-loading");
      if (preloader) preloader.classList.add("is-done");
    }
  }, 40);

  // 2. Live Clock (BRT)
  const clockEl = document.getElementById("liveClock");
  const tickClock = () => { if (clockEl) clockEl.textContent = `BRT ${new Date().toTimeString().slice(0, 8)}`; };
  tickClock();
  setInterval(tickClock, 1000);

  // 3. Theme Toggle (SHINJUKU KOI <-> MATRIX)
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  function setTheme(next) {
    root.setAttribute("data-theme", next);
    const isM = next === "matrix";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(isM));
    if (themeLabel) themeLabel.textContent = isM ? "MATRIX" : "SHINJUKU KOI";
  }
  themeBtn?.addEventListener("click", () => setTheme((root.getAttribute("data-theme") || "neo-tokyo") === "neo-tokyo" ? "matrix" : "neo-tokyo"));
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m" && document.activeElement?.tagName !== "INPUT") {
      setTheme((root.getAttribute("data-theme") || "neo-tokyo") === "neo-tokyo" ? "matrix" : "neo-tokyo");
    }
    if (e.key === "Escape") closeOverlay();
  });

  // 4. Lenis + GSAP ScrollTrigger
  if (window.Lenis && window.gsap && window.ScrollTrigger) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    gsap.registerPlugin(ScrollTrigger);

    const track = document.getElementById("hTrack");
    if (track && window.innerWidth > 900) {
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: "#work",
          pin: true,
          scrub: 1,
          end: () => `+=${dist()}`,
          onUpdate: (self) => {
            const idx = Math.min(6, Math.max(1, Math.round(self.progress * 5) + 1));
            const wc = document.getElementById("workCounter");
            if (wc) wc.textContent = `0${idx} / 06`;
          },
        },
      });
    }

    gsap.to("#scrubBg", {
      x: -360,
      ease: "none",
      scrollTrigger: { trigger: "#proof", scrub: true },
    });
  }

  // 5. Telemetry + Custom Rail + Cursor
  const telCoord = document.getElementById("telCoord");
  const telScroll = document.getElementById("telScroll");
  const railThumb = document.getElementById("railThumb");
  const cursorPill = document.getElementById("cursorPill");

  window.addEventListener("pointermove", (e) => {
    if (telCoord) telCoord.textContent = `${String(Math.round(e.clientX)).padStart(3, "0")}, ${String(Math.round(e.clientY)).padStart(3, "0")}`;
    if (cursorPill) cursorPill.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
  });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const r = max > 0 ? window.scrollY / max : 0;
    if (telScroll) telScroll.textContent = `${String(Math.round(r * 100)).padStart(2, "0")}%`;
    if (railThumb) railThumb.style.transform = `translateY(${r * 300}%)`;
  }, { passive: true });

  // 6. Split-Screen Overlay
  const cases = {
    culling: { index: "01 / 06 · GRAPHICS", title: "Godri-Culling", summary: "GPU-driven terrain culling add-on for Sodium focused on frame-time stability.", metrics: ["GPU Culling", "Sodium Add-on"], url: "https://github.com/DanielGodriNeto/Godri-Culling", visual: "GPU // CULL" },
    godri: { index: "02 / 06 · RUST DESKTOP", title: "Godri Browser", summary: "Native desktop browser built in Rust with dual-engine architecture (Chromium + Servo) and 1,600+ tests.", metrics: ["1,600+ tests", "Dual Engine", "Rust UI"], url: "https://github.com/DanielGodriNeto/godri", visual: "RUST // SERVO" },
    jokenpo: { index: "03 / 06 · PLAYABLE UI", title: "Jokenpô Engine", summary: "5-mode playable terminal game with shared Node-tested rule engine.", metrics: ["5 Modes", "Node Tested"], url: "https://github.com/DanielGodriNeto/PjBL-RA1-Jokenpo", visual: "JOKENPO // 05" },
    pulsehook: { index: "04 / 06 · FASTAPI + PG16", title: "PulseHook API", summary: "Webhook ingestion behind Nginx TLS 1.3 with Alembic migrations, CTE analytics and AWS OIDC.", metrics: ["113.4× speedup", "92.37% cov"], url: "https://github.com/DanielGodriNeto/pulsehook-api", visual: "113.4× CTE" },
    minecraft: { index: "05 / 06 · AI AGENT", title: "Minecraft Diamond Agent", summary: "Scripted autonomous bot with 14 skills and A/B evaluation from unseen spawns.", metrics: ["71/100 runs", "95% CI 62–80%"], url: "https://github.com/DanielGodriNeto/minecraft-agent", visual: "71 / 100" },
    sql: { index: "06 / 06 · WASM + SQLITE", title: "SQL WASM Judge", summary: "60k-row SQLite :memory: benchmark and in-browser sql.js WASM judge.", metrics: ["76.8× W1", "17/17 pytest"], url: "https://github.com/DanielGodriNeto/HackerRank-SQL-Basic", visual: "76.8× SQL" },
  };

  const overlay = document.getElementById("caseOverlay");
  function openOverlay(k) {
    const d = cases[k];
    if (!d || !overlay) return;
    document.getElementById("ovIndex").textContent = d.index;
    document.getElementById("ovTitle").textContent = d.title;
    document.getElementById("ovSummary").textContent = d.summary;
    document.getElementById("ovLink").href = d.url;
    document.getElementById("ovVisual").textContent = d.visual;
    document.getElementById("ovMetrics").innerHTML = d.metrics.map((m) => `<span>${m}</span>`).join("");
    overlay.hidden = false;
  }
  function closeOverlay() { if (overlay) overlay.hidden = true; }
  document.getElementById("ovClose")?.addEventListener("click", closeOverlay);
  document.querySelectorAll(".case-card[data-case]").forEach((c) => {
    c.addEventListener("click", () => openOverlay(c.dataset.case));
    c.addEventListener("pointerenter", () => cursorPill?.classList.add("is-active"));
    c.addEventListener("pointerleave", () => cursorPill?.classList.remove("is-active"));
  });

  // 7. Koi Lab Controls & Terminal
  const koiCount = document.getElementById("koiCount");
  const koiCountVal = document.getElementById("koiCountVal");
  koiCount?.addEventListener("input", () => {
    const v = parseInt(koiCount.value, 10);
    if (window.KOI_LAB) window.KOI_LAB.count = v;
    if (koiCountVal) koiCountVal.textContent = String(v);
  });
  document.getElementById("chkPetals")?.addEventListener("change", (e) => { if (window.KOI_LAB) window.KOI_LAB.petals = e.target.checked; });
  document.getElementById("chkCrt")?.addEventListener("change", (e) => document.getElementById("crtLayer")?.classList.toggle("is-off", !e.target.checked));
  document.getElementById("chkRain")?.addEventListener("change", (e) => { if (window.KOI_LAB) window.KOI_LAB.rain = e.target.checked; });

  const termForm = document.getElementById("terminalForm");
  const termInput = document.getElementById("terminalInput");
  const termOut = document.getElementById("terminalOut");
  const cmds = {
    help: "Commands: help, stack, koi, matrix, clear",
    stack: "Rust · Python (FastAPI) · PostgreSQL 16 · TypeScript · Playwright · Lenis + GSAP",
    koi: "Theme set to SHINJUKU KOI (#E8412C).",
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
  termForm?.addEventListener("submit", (e) => { e.preventDefault(); runCmd(termInput.value); termInput.value = ""; });
  document.querySelectorAll(".chip[data-cmd]").forEach((b) => b.addEventListener("click", () => runCmd(b.dataset.cmd || "")));
})();
