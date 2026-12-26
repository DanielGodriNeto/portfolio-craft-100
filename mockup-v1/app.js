(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Theme toggle (Neo-Tokyo <-> Matrix) + shortcut M
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  function setTheme(next) {
    root.setAttribute("data-theme", next);
    const isMatrix = next === "matrix";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(isMatrix));
    if (themeLabel) themeLabel.textContent = isMatrix ? "MATRIX" : "NEO-TOKYO";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "neo-tokyo";
      setTheme(current === "neo-tokyo" ? "matrix" : "neo-tokyo");
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m" && document.activeElement?.tagName !== "INPUT") {
      const current = root.getAttribute("data-theme") || "neo-tokyo";
      setTheme(current === "neo-tokyo" ? "matrix" : "neo-tokyo");
    }
  });

  // 2. Scroll progress bar
  const scrollBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!scrollBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // 3. Spotlight mouse tracking
  document.querySelectorAll(".spotlight").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 4. Matrix decode effect on Hero title
  const heroTitle = document.getElementById("heroDecode");
  if (heroTitle && !reducedMotion) {
    const target = heroTitle.getAttribute("data-text") || heroTitle.textContent;
    const glyphs = "アイウエオカキクケコ01鯉構造";
    let frame = 0;
    const timer = setInterval(() => {
      frame += 1;
      heroTitle.textContent = target
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < frame * 1.8) return ch;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");
      if (frame * 1.8 >= target.length) {
        heroTitle.textContent = target;
        clearInterval(timer);
      }
    }, 24);
  }

  // 5. Count-up on Proof numbers
  const nums = document.querySelectorAll(".proof-num[data-count]");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const end = parseFloat(el.dataset.count || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const dur = 750;
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${(end * eased).toFixed(decimals)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach((n) => io.observe(n));
  }

  // 6. Neo-Koi + Matrix Canvas
  const canvas = document.getElementById("neoKoiCanvas");
  const koiSlider = document.getElementById("koiCount");
  const koiCountVal = document.getElementById("koiCountVal");
  let koiTargetCount = 5;

  if (koiSlider && koiCountVal) {
    koiSlider.addEventListener("input", () => {
      koiTargetCount = parseInt(koiSlider.value, 10);
      koiCountVal.textContent = String(koiTargetCount);
    });
  }

  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const drops = Array.from({ length: 42 }, (_, i) => ({
      x: (i / 42) * w,
      y: Math.random() * h,
      speed: 0.7 + Math.random() * 1.4,
      char: "アイウエオカキクケコ01"[i % 12],
    }));

    const kois = Array.from({ length: 10 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      angle: Math.random() * Math.PI * 2,
      speed: 0.8 + (i % 3) * 0.35,
      size: 16 + (i % 3) * 5,
    }));

    function draw() {
      const isMatrix = root.getAttribute("data-theme") === "matrix";
      ctx.fillStyle = "rgba(7, 8, 10, 0.22)";
      ctx.fillRect(0, 0, w, h);

      // Subtle Matrix Katakana rain
      ctx.font = "12px JetBrains Mono, monospace";
      ctx.fillStyle = isMatrix ? "rgba(0, 255, 102, 0.26)" : "rgba(255, 46, 59, 0.14)";
      drops.forEach((d) => {
        ctx.fillText(d.char, d.x, d.y);
        d.y += d.speed * (isMatrix ? 2.1 : 1.0);
        if (d.y > h) {
          d.y = -12;
          d.x = Math.random() * w;
        }
      });

      // Koi fish paths
      for (let i = 0; i < koiTargetCount; i += 1) {
        const k = kois[i];
        k.angle += Math.sin(performance.now() * 0.001 + i) * 0.018;
        k.x += Math.cos(k.angle) * k.speed;
        k.y += Math.sin(k.angle) * k.speed;
        if (k.x < -40) k.x = w + 40;
        if (k.x > w + 40) k.x = -40;
        if (k.y < -40) k.y = h + 40;
        if (k.y > h + 40) k.y = -40;

        ctx.save();
        ctx.translate(k.x, k.y);
        ctx.rotate(k.angle);
        ctx.fillStyle = isMatrix ? "rgba(0, 255, 102, 0.45)" : "rgba(255, 46, 59, 0.55)";
        ctx.beginPath();
        ctx.ellipse(0, 0, k.size, k.size * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!document.hidden) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // 7. Interactive Neo-Koi Terminal
  const termForm = document.getElementById("terminalForm");
  const termInput = document.getElementById("terminalInput");
  const termOut = document.getElementById("terminalOutput");

  const commands = {
    help: "Available: help, stack, projects, koi, matrix, contact, clear",
    stack: "Rust · Python (FastAPI) · PostgreSQL 16 · TypeScript · Playwright · WebGL/Canvas",
    projects: "Godri Browser (Rust), PulseHook API (113.4x), Minecraft Agent (71/100), Overreact, Godri-Culling, SQL WASM",
    koi: "Switched to NEO-TOKYO mode (#FF2E3B Koi Vermilion).",
    matrix: "Switched to MATRIX mode (#00FF66 Neo Phosphor).",
    contact: "GitHub: github.com/DanielGodriNeto | Email: godrineto@gmail.com",
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !termOut) return;
    if (cmd === "clear") {
      termOut.innerHTML = "";
      return;
    }
    if (cmd === "koi") setTheme("neo-tokyo");
    if (cmd === "matrix") setTheme("matrix");

    const promptLine = document.createElement("div");
    promptLine.className = "term-line";
    promptLine.innerHTML = `<span class="term-accent">neo-koi@curitiba:~$</span> ${cmd}`;
    termOut.appendChild(promptLine);

    const replyLine = document.createElement("div");
    replyLine.className = "term-line";
    replyLine.textContent = commands[cmd] || `Unknown command: ${cmd}. Type 'help'.`;
    termOut.appendChild(replyLine);
    termOut.scrollTop = termOut.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = "";
    });
  }

  document.querySelectorAll(".chip[data-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => runCommand(btn.dataset.cmd || ""));
  });
})();
