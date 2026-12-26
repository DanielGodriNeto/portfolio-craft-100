(() => {
  const canvas = document.getElementById("koiCanvas");
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  window.NEO_KOI = { count: 5, speed: 1.0 };

  const ripples = [];
  window.addEventListener("pointerdown", (e) => {
    ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.7 });
  });

  const drops = Array.from({ length: 36 }, (_, i) => ({
    x: (i / 36) * w,
    y: Math.random() * h,
    v: 0.8 + Math.random() * 1.3,
    ch: "アイウエオカキクケコ01鯉"[i % 13],
  }));

  const kois = Array.from({ length: 10 }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    angle: Math.random() * Math.PI * 2,
    baseSpeed: 0.9 + (i % 3) * 0.3,
    scale: 0.85 + (i % 3) * 0.22,
    phase: i * 1.1,
  }));

  function drawKoi(k, t, isMatrix) {
    const segs = 10;
    const len = 6.5 * k.scale;
    const mainColor = isMatrix ? "#00ff66" : "#ff2e3b";
    const subColor = isMatrix ? "rgba(0, 255, 102, 0.35)" : "rgba(244, 242, 236, 0.85)";

    ctx.save();
    for (let s = segs - 1; s >= 0; s -= 1) {
      const wave = Math.sin(t * 0.006 + k.phase - s * 0.45) * (s * 0.9);
      const sx = k.x - Math.cos(k.angle) * s * len + Math.cos(k.angle + Math.PI / 2) * wave;
      const sy = k.y - Math.sin(k.angle) * s * len + Math.sin(k.angle + Math.PI / 2) * wave;
      const radius = Math.max(1.8, (1 - s / segs) * 9.5 * k.scale);

      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fillStyle = s % 3 === 0 ? subColor : mainColor;
      ctx.globalAlpha = 0.72 - s * 0.04;
      ctx.fill();
    }
    ctx.restore();
  }

  function frame(t) {
    const isMatrix = document.documentElement.getAttribute("data-theme") === "matrix";
    ctx.fillStyle = "rgba(5, 5, 7, 0.22)";
    ctx.fillRect(0, 0, w, h);

    // Subtle Katakana matrix rain
    ctx.font = "12px JetBrains Mono, monospace";
    ctx.fillStyle = isMatrix ? "rgba(0, 255, 102, 0.24)" : "rgba(255, 46, 59, 0.12)";
    drops.forEach((d) => {
      ctx.fillText(d.ch, d.x, d.y);
      d.y += d.v * (isMatrix ? 2.0 : 1.0);
      if (d.y > h) {
        d.y = -12;
        d.x = Math.random() * w;
      }
    });

    // Water ripples
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const rp = ripples[i];
      rp.r += 2.6;
      rp.alpha *= 0.96;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = isMatrix ? `rgba(0, 255, 102, ${rp.alpha})` : `rgba(255, 46, 59, ${rp.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      if (rp.alpha < 0.03) ripples.splice(i, 1);
    }

    // Articulated Koi
    const count = Math.min(kois.length, window.NEO_KOI.count);
    for (let i = 0; i < count; i += 1) {
      const k = kois[i];
      k.angle += Math.sin(t * 0.001 + i) * 0.014;
      const spd = k.baseSpeed * window.NEO_KOI.speed;
      k.x += Math.cos(k.angle) * spd;
      k.y += Math.sin(k.angle) * spd;
      if (k.x < -60) k.x = w + 60;
      if (k.x > w + 60) k.x = -60;
      if (k.y < -60) k.y = h + 60;
      if (k.y > h + 60) k.y = -60;
      drawKoi(k, t, isMatrix);
    }

    if (!document.hidden) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
