(() => {
  const root = document.documentElement;

  // 1. Theme Toggle (Light <-> Dark)
  const themeBtn = document.getElementById("themeBtn");
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
  });

  // 2. Connect Tray
  const connectBtn = document.getElementById("connectBtn");
  const connectTray = document.getElementById("connectTray");
  connectBtn?.addEventListener("click", () => {
    if (connectTray) connectTray.hidden = !connectTray.hidden;
  });

  // 3. Infinite-feel Horizontal Scroll on Home (wheel -> horizontal lerp)
  const railTrack = document.getElementById("railTrack");
  const homeView = document.getElementById("homeView");
  let targetX = 0;
  let currentX = 0;

  window.addEventListener("wheel", (e) => {
    if (homeView?.hidden) return;
    const maxScroll = Math.max(0, (railTrack?.scrollWidth || 0) - window.innerWidth + 72);
    targetX = Math.max(0, Math.min(maxScroll, targetX + e.deltaY * 1.1));
  }, { passive: true });

  function animateRail() {
    currentX += (targetX - currentX) * 0.085;
    if (railTrack) {
      railTrack.style.transform = `translate3d(${-currentX}px, 0, 0)`;
    }
    requestAnimationFrame(animateRail);
  }
  requestAnimationFrame(animateRail);

  // 4. Case Studies Data
  const CASES = {
    godri: {
      cat: "SYSTEMS · RUST",
      title: "GODRI BROWSER",
      desc: "Native desktop browser built in Rust with dual-engine architecture (Chromium + Servo), vector chrome and 1,600+ automated tests.",
      specs: ["Rust Native UI", "1,600+ tests", "Dual Engine"],
      repo: "https://github.com/DanielGodriNeto/godri",
      img: "assets/ecos-da-vanguarda-cover.png",
      chapters: [
        { n: "/01", t: "Architecture", p: "Separated rendering engines behind a unified native chrome and IPC layer." },
        { n: "/02", t: "Verification", p: "Over 1,600 automated tests covering tabs, profiles, and memory stability." },
      ],
    },
    culling: {
      cat: "GRAPHICS · SODIUM",
      title: "GODRI-CULLING",
      desc: "GPU-driven terrain culling add-on for Sodium focused on frame-time stability in dense voxel scenes.",
      specs: ["GPU Culling", "Sodium Add-on", "Frame-Time"],
      repo: "https://github.com/DanielGodriNeto/Godri-Culling",
      img: "assets/gpu-terrain.jpg",
      chapters: [
        { n: "/01", t: "Visibility", p: "Moves occlusion decisions to GPU compute passes to cut draw overhead." },
        { n: "/02", t: "Stability", p: "Designed to smooth 1% low frame times under heavy chunk loads." },
      ],
    },
    jokenpo: {
      cat: "PLAYABLE UI · NODE",
      title: "JOKENPO ENGINE",
      desc: "5-mode playable terminal game with a shared rule engine tested in Node.",
      specs: ["5 Modes", "Node Tested", "Zero Deps"],
      repo: "https://github.com/DanielGodriNeto/PjBL-RA1-Jokenpo",
      img: "assets/jokenpo.png",
      chapters: [
        { n: "/01", t: "Shared Logic", p: "Single rule module shared between the browser UI and automated Node tests." },
        { n: "/02", t: "Interaction", p: "Keyboard-first terminal flow with instant state feedback." },
      ],
    },
    pulsehook: {
      cat: "FASTAPI · PG16",
      title: "PULSEHOOK API",
      desc: "Webhook ingestion behind Nginx TLS 1.3 with Alembic migrations, CTE analytics and AWS OIDC.",
      specs: ["113.4× speedup", "92.37% coverage", "50k EXPLAIN ANALYZE"],
      repo: "https://github.com/DanielGodriNeto/pulsehook-api",
      img: "assets/projects.png",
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
      img: "assets/proof.png",
      chapters: [
        { n: "/01", t: "Evaluation", p: "Tested across 100 unseen spawns on Easy difficulty, one base world." },
        { n: "/02", t: "Honest Limits", p: "Explicitly reports confidence intervals and environment boundaries." },
      ],
    },
    overreact: {
      cat: "QUANT · 54 TESTS",
      title: "OVERREACT LAB",
      desc: "Pre-registered trading-hypothesis lab with Bonferroni correction and daily bootstrap.",
      specs: ["54 tests", "+1.36% sim avg", "293 trades"],
      repo: "https://github.com/DanielGodriNeto/overreact",
      img: "assets/hero.png",
      chapters: [
        { n: "/01", t: "Methodology", p: "Hypotheses registered before backtesting to prevent p-hacking." },
        { n: "/02", t: "Caveat", p: "Simulation only; without the 3 best days, return is indistinguishable from zero." },
      ],
    },
  };

  const caseView = document.getElementById("caseView");
  const dockClose = document.getElementById("dockClose");
  const dockWork = document.getElementById("dockWork");

  function openCase(key) {
    const d = CASES[key];
    if (!d || !caseView || !homeView) return;
    document.getElementById("caseCat").textContent = d.cat;
    document.getElementById("caseTitle").textContent = d.title;
    document.getElementById("caseDesc").textContent = d.desc;
    document.getElementById("caseRepo").href = d.repo;
    const img = document.getElementById("caseImg");
    img.src = d.img;
    img.alt = d.title;
    document.getElementById("caseSpecs").innerHTML = d.specs.map((s) => `<span>${s}</span>`).join("");
    document.getElementById("caseChapters").innerHTML = d.chapters
      .map((c) => `<div class="chapter-box"><span class="chapter-num">${c.n}</span><h3>${c.t}</h3><p>${c.p}</p></div>`)
      .join("");
    document.getElementById("moreBgTitle").textContent = d.title.split(" ")[0];

    const others = Object.entries(CASES).filter(([k]) => k !== key).slice(0, 3);
    const moreGrid = document.getElementById("moreGrid");
    moreGrid.innerHTML = others
      .map(([k, v]) => `<div class="more-card" data-open="${k}"><img src="${v.img}" alt="${v.title}" /><h4>${v.title}</h4></div>`)
      .join("");
    moreGrid.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openCase(el.dataset.open));
    });

    homeView.hidden = true;
    caseView.hidden = false;
    if (dockClose) dockClose.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeCase() {
    if (!caseView || !homeView) return;
    caseView.hidden = true;
    homeView.hidden = false;
    if (dockClose) dockClose.hidden = true;
  }

  document.querySelectorAll(".feature-tile[data-case]").forEach((tile) => {
    tile.addEventListener("click", () => openCase(tile.dataset.case));
  });
  dockClose?.addEventListener("click", closeCase);
  dockWork?.addEventListener("click", closeCase);

  // 5. About Dialog
  const aboutDialog = document.getElementById("aboutDialog");
  document.getElementById("dockAbout")?.addEventListener("click", () => aboutDialog?.showModal());
  document.getElementById("aboutClose")?.addEventListener("click", () => aboutDialog?.close());
})();
