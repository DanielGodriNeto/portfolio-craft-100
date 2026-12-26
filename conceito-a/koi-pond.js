(() => {
  const canvas = document.getElementById('koi-pond');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mode = 'koi'; // 'koi' | 'matrix'

  const KOI_CHARS = ['.', ':', '~', '-', '≈', '░', '▒', '▓', '█'];
  const MATRIX_CHARS = ['0', '1', 'ｱ', 'ｲ', 'ｳ', 'ｴ', 'ｵ', 'ｶ', 'ｷ', 'ｸ'];

  const ripples = [];
  const pellets = [];
  const petals = [];
  const kois = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createKoi(index) {
    const angle = Math.random() * Math.PI * 2;
    const segments = [];
    const segCount = 14;
    const x = Math.random() * width;
    const y = Math.random() * height;
    for (let i = 0; i < segCount; i++) {
      segments.push({ x: x - Math.cos(angle) * i * 7, y: y - Math.sin(angle) * i * 7 });
    }
    return {
      id: index,
      x,
      y,
      angle,
      speed: 1.05 + Math.random() * 0.55,
      baseSpeed: 1.05 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      scale: 0.88 + Math.random() * 0.38,
      segments,
      spotSeed: (index * 37) % 10
    };
  }

  function createPetal() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.28 + Math.random() * 0.35,
      vy: 0.12 + Math.random() * 0.2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.02,
      size: 4 + Math.random() * 4
    };
  }

  function initEntities() {
    kois.length = 0;
    petals.length = 0;
    for (let i = 0; i < 6; i++) kois.push(createKoi(i));
    for (let i = 0; i < 22; i++) petals.push(createPetal());
  }

  function spawnFood(x, y) {
    pellets.push({ x, y, life: 1.0, radius: 3.5 });
    ripples.push({ x, y, r: 4, maxR: 95, alpha: 0.75 });
  }

  canvas.addEventListener('pointerdown', (e) => {
    spawnFood(e.clientX, e.clientY);
  });

  function updateKoi(koi, t) {
    let targetAngle = koi.angle + Math.sin(t * 0.0012 + koi.phase) * 0.018;
    let targetSpeed = koi.baseSpeed;

    // Seek nearest food pellet
    let nearest = null;
    let minDist = 360;
    for (let i = 0; i < pellets.length; i++) {
      const p = pellets[i];
      const dx = p.x - koi.x;
      const dy = p.y - koi.y;
      const dist = Math.hypot(dx, dy);
      if (dist < minDist) {
        minDist = dist;
        nearest = p;
      }
    }

    if (nearest) {
      const desired = Math.atan2(nearest.y - koi.y, nearest.x - koi.x);
      let diff = desired - koi.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      targetAngle = koi.angle + diff * 0.09;
      targetSpeed = koi.baseSpeed * 1.85;

      if (minDist < 18) {
        nearest.life = 0;
        ripples.push({ x: nearest.x, y: nearest.y, r: 3, maxR: 60, alpha: 0.65 });
      }
    }

    koi.angle = targetAngle;
    koi.speed += (targetSpeed - koi.speed) * 0.08;

    // Current drift
    koi.x += Math.cos(koi.angle) * koi.speed + 0.14;
    koi.y += Math.sin(koi.angle) * koi.speed + Math.sin(t * 0.0007 + koi.x * 0.003) * 0.12;

    // Wrap around screen
    const margin = 80;
    if (koi.x < -margin) koi.x = width + margin;
    if (koi.x > width + margin) koi.x = -margin;
    if (koi.y < -margin) koi.y = height + margin;
    if (koi.y > height + margin) koi.y = -margin;

    // Update articulated spine segments
    koi.segments[0].x = koi.x;
    koi.segments[0].y = koi.y;
    const segLen = 7.5 * koi.scale;

    for (let i = 1; i < koi.segments.length; i++) {
      const prev = koi.segments[i - 1];
      const curr = koi.segments[i];
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const dist = Math.hypot(dx, dy) || 1;
      const sway = Math.sin(t * 0.008 - i * 0.55 + koi.phase) * (i * 0.16);
      const nx = dx / dist;
      const ny = dy / dist;
      curr.x = prev.x + nx * segLen - ny * sway;
      curr.y = prev.y + ny * segLen + nx * sway;
    }
  }

  function drawWaterField(t) {
    const step = 36;
    ctx.font = '11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const chars = mode === 'matrix' ? MATRIX_CHARS : KOI_CHARS;
    const baseColor = mode === 'matrix' ? 'rgba(0, 255, 102, 0.13)' : 'rgba(244, 239, 230, 0.08)';
    ctx.fillStyle = baseColor;

    for (let y = 18; y < height; y += step) {
      for (let x = 18; x < width; x += step) {
        const wave = Math.sin(x * 0.012 + t * 0.0014) + Math.cos(y * 0.014 - t * 0.0011);
        const idx = Math.floor(((wave + 2) / 4) * (chars.length - 1));
        ctx.fillText(chars[Math.max(0, Math.min(chars.length - 1, idx))], x, y);
      }
    }
  }

  function drawKoi(koi) {
    const segs = koi.segments;
    for (let i = segs.length - 1; i >= 0; i--) {
      const s = segs[i];
      const tNorm = i / (segs.length - 1);
      const radius = (1 - tNorm * 0.72) * 10.5 * koi.scale;

      const isKohakuRed =
        mode === 'koi' &&
        ((i >= 2 && i <= 4) || (i >= 7 && i <= 9 && koi.spotSeed % 2 === 0));

      if (mode === 'matrix') {
        ctx.fillStyle = i === 0 ? '#d4ffe4' : `rgba(0, 255, 102, ${0.9 - tNorm * 0.55})`;
      } else {
        ctx.fillStyle = isKohakuRed ? '#e8412c' : '#f4efe6';
      }

      ctx.beginPath();
      ctx.arc(s.x, s.y, Math.max(2, radius), 0, Math.PI * 2);
      ctx.fill();

      if (i % 2 === 0) {
        ctx.fillStyle = mode === 'matrix' ? '#021208' : 'rgba(7, 11, 13, 0.55)';
        ctx.font = `${Math.max(8, Math.round(radius * 1.1))}px "IBM Plex Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const glyph = mode === 'matrix' ? MATRIX_CHARS[(i + koi.id) % MATRIX_CHARS.length] : (isKohakuRed ? '▓' : '▒');
        ctx.fillText(glyph, s.x, s.y);
      }
    }
  }

  function frame(t) {
    ctx.clearRect(0, 0, width, height);

    drawWaterField(t);

    // Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 1.35;
      rp.alpha *= 0.965;
      ctx.strokeStyle =
        mode === 'matrix'
          ? `rgba(0, 255, 102, ${rp.alpha})`
          : `rgba(244, 239, 230, ${rp.alpha * 0.7})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();

      if (rp.r > rp.maxR || rp.alpha < 0.03) {
        ripples.splice(i, 1);
      }
    }

    // Food pellets
    for (let i = pellets.length - 1; i >= 0; i--) {
      const p = pellets[i];
      p.life -= 0.0025;
      if (p.life <= 0) {
        pellets.splice(i, 1);
        continue;
      }
      ctx.fillStyle = mode === 'matrix' ? '#00ff66' : '#e8412c';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Petals
    for (let i = 0; i < petals.length; i++) {
      const pt = petals[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.rot += pt.vrot;
      if (pt.x > width + 20) pt.x = -20;
      if (pt.y > height + 20) pt.y = -20;

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = mode === 'matrix' ? 'rgba(0, 255, 102, 0.45)' : 'rgba(232, 65, 44, 0.55)';
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size, pt.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Kois
    for (let i = 0; i < kois.length; i++) {
      updateKoi(kois[i], t);
      drawKoi(kois[i]);
    }

    requestAnimationFrame(frame);
  }

  window.setPondMode = (nextMode) => {
    mode = nextMode === 'matrix' ? 'matrix' : 'koi';
  };

  window.addEventListener('resize', resize);
  resize();
  initEntities();
  requestAnimationFrame(frame);
})();
