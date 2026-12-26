(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Intro Flash Preloader (6 covers -> reveal)
  const introVeil = document.getElementById("introVeil");
  const introImg = document.getElementById("introImg");
  const frames = [
    "assets/card-01-koi.png",
    "assets/card-02-godri.png",
    "assets/card-03-pulsehook.png",
    "assets/card-04-minecraft.png",
    "assets/card-05-culling.png",
    "assets/card-06-sql.png",
  ];

  function finishIntro() {
    root.classList.remove("is-intro");
    introVeil?.classList.add("is-done");
  }

  if (reduced) {
    finishIntro();
  } else {
    let idx = 0;
    const flashTimer = setInterval(() => {
      idx += 1;
      if (idx < frames.length && introImg) {
        introImg.src = frames[idx];
      } else {
        clearInterval(flashTimer);
        finishIntro();
      }
    }, 110);
    introVeil?.addEventListener("click", () => { clearInterval(flashTimer); finishIntro(); });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !introVeil?.classList.contains("is-done")) {
        clearInterval(flashTimer);
        finishIntro();
      }
    });
  }

  // 2. Theme Toggles (Light <-> Dark, plus Matrix [M])
  document.getElementById("themeBtn")?.addEventListener("click", () => {
    const cur = root.getAttribute("data-theme");
    root.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
  });
  function toggleMatrix() {
    const cur = root.getAttribute("data-theme");
    root.setAttribute("data-theme", cur === "matrix" ? "dark" : "matrix");
  }
  document.getElementById("matrixBtn")?.addEventListener("click", toggleMatrix);
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m") toggleMatrix();
  });

  // 3. Connect Tray & Copy Email
  const connectBtn = document.getElementById("connectBtn");
  const connectTray = document.getElementById("connectTray");
  connectBtn?.addEventListener("click", () => {
    if (!connectTray) return;
    connectTray.hidden = !connectTray.hidden;
    connectBtn.setAttribute("aria-expanded", String(!connectTray.hidden));
  });
  document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("godrineto@gmail.com"); } catch (_) {}
  });

  // 4. Horizontal Rail (wheel + drag + keyboard)
  const railTrack = document.getElementById("railTrack");
  const railBar = document.getElementById("railBar");
  const homeView = document.getElementById("homeView");
  let targetX = 0;
  let currentX = 0;

  function maxRail() {
    return Math.max(0, (railTrack?.scrollWidth || 0) - window.innerWidth + 32);
  }

  window.addEventListener("wheel", (e) => {
    if (homeView?.hidden) return;
    targetX = Math.max(0, Math.min(maxRail(), targetX + e.deltaY * 1.1));
  }, { passive: true });

  window.addEventListener("keydown", (e) => {
    if (homeView?.hidden) return;
    if (e.key === "ArrowRight") targetX = Math.min(maxRail(), targetX + 404);
    if (e.key === "ArrowLeft") targetX = Math.max(0, targetX - 404);
  });

  let isDown = false;
  let startX = 0;
  let startTarget = 0;
  railTrack?.addEventListener("pointerdown", (e) => {
    isDown = true;
    startX = e.clientX;
    startTarget = targetX;
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    targetX = Math.max(0, Math.min(maxRail(), startTarget - (e.clientX - startX)));
  });
  window.addEventListener("pointerup", () => { isDown = false; });

  function tick() {
    currentX += (targetX - currentX) * 0.085;
    if (railTrack) railTrack.style.transform = `translate3d(${-currentX}px, 0, 0)`;
    if (railBar) {
      const m = maxRail();
      const pct = m > 0 ? (currentX / m) * 450 : 0;
      railBar.style.transform = `translateX(${pct}%)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // 5. Case Studies Split-Screen
  const CASES = {
    koi: {
      cat: "INTERACTIVE PHYSICS · KOI-ASCII",
      title: "CARPAS ASCII",
      desc: "665-line ASCII water & fish physics simulator with supersampling (SS=2), Bayer 4x4 dithering, 2D wave equation and interactive feeding.",
      specs: ["665 lines pure JS", "2D Wave Eq.", "5 Presets"],
      repo: "https://github.com/DanielGodriNeto/koi-ascii",
      img: "assets/card-01-koi.png",
      liveIframe: "koi-real.html",
      chapters: [
        { n: "/01", t: "Physics & Steering", p: "14-point spine per fish with body-to-body collision, boids schooling and food queue." },
        { n: "/02", t: "Try It Live", p: "Click anywhere inside the simulator on the right to feed the Koi school." },
      ],
    },
    godri: {
      cat: "SYSTEMS · RUST",
      title: "GODRI BROWSER",
      desc: "Native desktop browser built in Rust with dual-engine architecture (Chromium + Servo), vector chrome and 1,600+ automated tests.",
      specs: ["Rust Native UI", "1,600+ tests", "Dual Engine"],
      repo: "https://github.com/DanielGodriNeto/godri",
      img: "assets/card-02-godri.png",
      chapters: [
        { n: "/01", t: "Architecture", p: "Unified native chrome and IPC layer across Chromium and Servo." },
        { n: "/02", t: "Verification", p: "Over 1,600 automated tests covering tabs, profiles, and stability." },
      ],
    },
    pulsehook: {
      cat: "FASTAPI · PG16",
      title: "PULSEHOOK API",
      desc: "Webhook ingestion behind Nginx TLS 1.3 with Alembic migrations, CTE analytics and AWS OIDC.",
      specs: ["113.4× speedup", "92.37% coverage", "50k EXPLAIN ANALYZE"],
      repo: "https://github.com/DanielGodriNeto/pulsehook-api",
      img: "assets/card-03-pulsehook.png",
      chapters: [
        { n: "/01", t: "Query Tuning", p: "Measured 113.4× speedup on 50k rows using PostgreSQL 16 CTEs and indexes." },
        { n: "/02", t: "Deployment", p: "Automated CI/CD with AWS OIDC and strict test coverage." },
      ],
    },
    minecraft: {
      cat: "AI AGENT · 71/100",
      title: "MINECRAFT AGENT",
      desc: "Scripted autonomous bot with 14 skills and A/B evaluation from unseen starting spawns.",
      specs: ["71/100 runs", "95% CI 62–80%", "14 skills"],
      repo: "https://github.com/DanielGodriNeto/minecraft-agent",
      img: "assets/card-04-minecraft.png",
      chapters: [
        { n: "/01", t: "Evaluation", p: "Tested across 100 unseen spawns on Easy difficulty, one base world." },
        { n: "/02", t: "Honest Limits", p: "Explicitly reports confidence intervals and environment boundaries." },
      ],
    },
    culling: {
      cat: "GRAPHICS · SODIUM",
      title: "GODRI-CULLING",
      desc: "GPU-driven terrain culling add-on for Sodium focused on frame-time stability.",
      specs: ["GPU Culling", "Sodium Add-on", "Frame-Time"],
      repo: "https://github.com/DanielGodriNeto/Godri-Culling",
      img: "assets/card-05-culling.png",
      chapters: [
        { n: "/01", t: "Visibility", p: "Moves occlusion decisions to GPU compute passes." },
        { n: "/02", t: "Stability", p: "Designed to smooth 1% low frame times under heavy chunk loads." },
      ],
    },
    sql: {
      cat: "WASM · SQLITE",
      title: "SQL WASM JUDGE",
      desc: "Zero-leak SQL study vault with 60k-row SQLite :memory: benchmark and in-browser sql.js WASM judge.",
      specs: ["76.8× W1", "17/17 pytest", "sql.js WASM"],
      repo: "https://github.com/DanielGodriNeto/HackerRank-SQL-Basic",
      img: "assets/card-06-sql.png",
      chapters: [
        { n: "/01", t: "Benchmark", p: "60k-row synthetic benchmark verified via EXPLAIN QUERY PLAN." },
        { n: "/02", t: "In-Browser Judge", p: "Runs SQLite directly in WebAssembly with zero backend." },
      ],
    },
  };

  const caseView = document.getElementById("caseView");
  const dockCloseWrap = document.getElementById("dockCloseWrap");
  const caseImg = document.getElementById("caseImg");
  const ribbedVeil = document.getElementById("ribbedVeil");
  const koiFrame = document.getElementById("koiFrame");

  function openCase(key) {
    const d = CASES[key];
    if (!d || !caseView || !homeView) return;
    document.getElementById("caseCat").textContent = d.cat;
    document.getElementById("caseTitle").textContent = d.title;
    document.getElementById("caseDesc").textContent = d.desc;
    document.getElementById("caseRepo").href = d.repo;
    document.getElementById("caseSpecs").innerHTML = d.specs.map((s) => `<span>${s}</span>`).join("");
    document.getElementById("caseChapters").innerHTML = d.chapters
      .map((c) => `<div class="chapter-box"><span class="chapter-num">${c.n}</span><h3>${c.t}</h3><p>${c.p}</p></div>`)
      .join("");
    document.getElementById("moreBgTitle").textContent = d.title.split(" ")[0];

    if (d.liveIframe && koiFrame && caseImg && ribbedVeil) {
      caseImg.hidden = true;
      ribbedVeil.hidden = true;
      koiFrame.src = d.liveIframe;
      koiFrame.hidden = false;
    } else if (koiFrame && caseImg && ribbedVeil) {
      koiFrame.hidden = true;
      koiFrame.src = "";
      caseImg.src = d.img;
      caseImg.alt = d.title;
      caseImg.hidden = false;
      ribbedVeil.hidden = false;
    }

    const others = Object.entries(CASES).filter(([k]) => k !== key).slice(0, 3);
    const moreGrid = document.getElementById("moreGrid");
    moreGrid.innerHTML = others
      .map(([k, v]) => `<div class="more-card" data-open="${k}"><img src="${v.img}" alt="${v.title}" width="910" height="1140" /><h4>${v.title}</h4></div>`)
      .join("");
    moreGrid.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openCase(el.dataset.open));
    });

    homeView.hidden = true;
    caseView.hidden = false;
    if (dockCloseWrap) dockCloseWrap.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeCase() {
    if (!caseView || !homeView) return;
    caseView.hidden = true;
    homeView.hidden = false;
    if (dockCloseWrap) dockCloseWrap.hidden = true;
    if (koiFrame) { koiFrame.src = ""; koiFrame.hidden = true; }
  }

  document.querySelectorAll(".feature-tile[data-case]").forEach((t) => {
    t.addEventListener("click", () => openCase(t.dataset.case));
  });
  document.getElementById("dockClose")?.addEventListener("click", closeCase);
  document.getElementById("dockWork")?.addEventListener("click", closeCase);
  document.getElementById("brandHome")?.addEventListener("click", closeCase);

  // 6. About Dialog
  const aboutDialog = document.getElementById("aboutDialog");
  document.getElementById("dockAbout")?.addEventListener("click", () => aboutDialog?.showModal());
  document.getElementById("aboutClose")?.addEventListener("click", () => aboutDialog?.close());
})();
