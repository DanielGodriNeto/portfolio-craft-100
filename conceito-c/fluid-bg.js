(() => {
  const canvas = document.getElementById("fluid-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const mouse = { x: w * 0.5, y: h * 0.5, vx: 0, vy: 0, speed: 0 };
  const drops = [];
  const glyphs = "鯉墨流影01MATRIX";

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", (e) => {
    mouse.vx = e.clientX - mouse.x;
    mouse.vy = e.clientY - mouse.y;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.speed = Math.min(48, Math.hypot(mouse.vx, mouse.vy));

    const count = mouse.speed > 14 ? 3 : 1;
    for (let i = 0; i < count; i++) {
      drops.push({
        x: mouse.x + (Math.random() - 0.5) * 20,
        y: mouse.y + (Math.random() - 0.5) * 20,
        vx: mouse.vx * 0.14 + (Math.random() - 0.5) * 1.4,
        vy: mouse.vy * 0.14 + Math.random() * 1.6,
        radius: 14 + mouse.speed * 0.85,
        life: 1,
        char: glyphs[Math.floor(Math.random() * glyphs.length)],
        isMatrix: Math.random() < 0.28,
      });
    }
    if (drops.length > 110) drops.splice(0, drops.length - 110);
  });

  function render() {
    ctx.fillStyle = "rgba(10, 10, 11, 0.16)";
    ctx.fillRect(0, 0, w, h);

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.x += d.vx;
      d.y += d.vy;
      d.vx *= 0.96;
      d.vy *= 0.96;
      d.life -= 0.018;

      if (d.life <= 0) {
        drops.splice(i, 1);
        continue;
      }

      if (d.isMatrix) {
        ctx.font = "12px 'IBM Plex Mono', monospace";
        ctx.fillStyle = `rgba(45, 224, 139, ${d.life * 0.45})`;
        ctx.fillText(d.char, d.x, d.y);
      } else {
        const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.radius);
        grad.addColorStop(0, `rgba(201, 59, 43, ${d.life * 0.12})`);
        grad.addColorStop(0.55, `rgba(243, 241, 236, ${d.life * 0.05})`);
        grad.addColorStop(1, "rgba(10, 10, 11, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(render);
  }

  render();
})();
