(() => {
  const cv = document.getElementById("koiAsciiCanvas");
  if (!cv) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = cv.getContext("2d");
  let W = (cv.width = window.innerWidth);
  let H = (cv.height = window.innerHeight);

  window.addEventListener("resize", () => {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
  });

  window.KOI_LAB = {
    count: 9,
    petals: true,
    crt: true,
    rain: false,
  };

  const GLYPHS = ["@", "#", "S", "%", "?", "*", "+", ";", ":", ",", "."];
  const KATAKANA = "アイウエオカキクケコ01鯉";
  const foods = [];
  const ripples = [];

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button, input, dialog, .case-overlay")) return;
    foods.push({ x: e.clientX, y: e.clientY, life: 1 });
    ripples.push({ x: e.clientX, y: e.clientY, r: 6, a: 0.75 });
  });

  const kois = Array.from({ length: 16 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    ang: Math.random() * Math.PI * 2,
    spd: 0.85 + (i % 4) * 0.25,
    sz: 0.85 + (i % 3) * 0.22,
    ph: i * 1.3,
  }));

  const petals = Array.from({ length: 24 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: 0.25 + Math.random() * 0.4,
    vy: 0.35 + Math.random() * 0.45,
    rot: Math.random() * Math.PI,
  }));

  const drops = Array.from({ length: 28 }, (_, i) => ({
    x: (i / 28) * W,
    y: Math.random() * H,
    v: 1.4 + Math.random() * 1.8,
    ch: KATAKANA[i % KATAKANA.length],
  }));

  function drawAsciiKoi(k, t, isMatrix) {
    const segs = 11;
    const step = 7.5 * k.sz;
    const bodyCol = isMatrix ? "#00ff66" : "#f4efe6";
    const spotCol = isMatrix ? "#88ffbb" : "#e8412c";

    ctx.font = `${Math.round(12 * k.sz)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let s = segs - 1; s >= 0; s -= 1) {
      const wave = Math.sin(t * 0.0055 + k.ph - s * 0.45) * (s * 1.05);
      const sx = k.x - Math.cos(k.ang) * s * step + Math.cos(k.ang + Math.PI / 2) * wave;
      const sy = k.y - Math.sin(k.ang) * s * step + Math.sin(k.ang + Math.PI / 2) * wave;
      const g = GLYPHS[Math.min(GLYPHS.length - 1, s)];
      ctx.globalAlpha = Math.max(0.18, 0.85 - s * 0.06);
      ctx.fillStyle = s % 3 === 1 ? spotCol : bodyCol;
      ctx.fillText(g, sx, sy);
    }
    ctx.globalAlpha = 1;
  }

  function loop(t) {
    const isMatrix = document.documentElement.getAttribute("data-theme") === "matrix";
    ctx.fillStyle = isMatrix ? "rgba(4, 8, 6, 0.28)" : "rgba(5, 5, 7, 0.26)";
    ctx.fillRect(0, 0, W, H);

    // Food pellets
    for (let i = foods.length - 1; i >= 0; i -= 1) {
      const f = foods[i];
      ctx.fillStyle = isMatrix ? "#00ff66" : "#e8412c";
      ctx.beginPath();
      ctx.arc(f.x, f.y, 3, 0, Math.PI * 2);
      ctx.fill();
      f.life -= 0.0025;
      if (f.life <= 0) foods.splice(i, 1);
    }

    // Ripples
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const r = ripples[i];
      r.r += 2.4;
      r.a *= 0.96;
      ctx.strokeStyle = isMatrix ? `rgba(0,255,102,${r.a})` : `rgba(232,65,44,${r.a})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
      if (r.a < 0.03) ripples.splice(i, 1);
    }

    // Koi steering toward food or gentle current
    const count = Math.min(kois.length, window.KOI_LAB.count);
    for (let i = 0; i < count; i += 1) {
      const k = kois[i];
      if (foods.length > 0) {
        const target = foods[0];
        const desired = Math.atan2(target.y - k.y, target.x - k.x);
        const diff = Math.atan2(Math.sin(desired - k.ang), Math.cos(desired - k.ang));
        k.ang += diff * 0.035;
      } else {
        k.ang += Math.sin(t * 0.001 + i) * 0.015;
      }
      k.x += Math.cos(k.ang) * k.spd;
      k.y += Math.sin(k.ang) * k.spd;
      if (k.x < -60) k.x = W + 60;
      if (k.x > W + 60) k.x = -60;
      if (k.y < -60) k.y = H + 60;
      if (k.y > H + 60) k.y = -60;
      drawAsciiKoi(k, t, isMatrix);
    }

    // Petals
    if (window.KOI_LAB.petals) {
      ctx.fillStyle = isMatrix ? "rgba(0, 255, 102, 0.25)" : "rgba(255, 183, 197, 0.35)";
      petals.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > W + 10) p.x = -10;
        if (p.y > H + 10) p.y = -10;
        ctx.fillRect(p.x, p.y, 4, 2);
      });
    }

    // Matrix rain (active in Matrix theme or when rain toggle is on)
    if (isMatrix || window.KOI_LAB.rain) {
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = isMatrix ? "rgba(0, 255, 102, 0.22)" : "rgba(232, 65, 44, 0.14)";
      drops.forEach((d) => {
        ctx.fillText(d.ch, d.x, d.y);
        d.y += d.v;
        if (d.y > H) {
          d.y = -12;
          d.x = Math.random() * W;
        }
      });
    }

    if (!document.hidden) requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
