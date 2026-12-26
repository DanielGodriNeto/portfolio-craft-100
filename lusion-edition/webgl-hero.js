(() => {
  const stage = document.getElementById("webglStage");
  const canvas = document.getElementById("threeHero");
  const asciiPre = document.getElementById("asciiHero");
  const readout = document.getElementById("orbitReadout");
  if (!canvas || !stage || !window.THREE) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
  camera.position.z = 7.2;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const amb = new THREE.AmbientLight(0xffffff, 0.8);
  const key = new THREE.DirectionalLight(0xffffff, 2.5);
  key.position.set(4, 5, 6);
  const rim = new THREE.PointLight(0x0016ec, 5, 25);
  rim.position.set(-4, -3, 4);
  scene.add(amb, key, rim);

  const group = new THREE.Group();
  scene.add(group);

  const matCore = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.72, roughness: 0.2 });
  const matAccent = new THREE.MeshStandardMaterial({ color: 0x0016ec, metalness: 0.55, roughness: 0.22 });
  const matWire = new THREE.MeshBasicMaterial({ color: 0x0016ec, wireframe: true, transparent: true, opacity: 0.28 });

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, 0.38, 120, 18), matAccent);
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.35, 1), matWire);
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.03, 12, 80), matCore);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.025, 12, 80), matAccent);
  ring1.rotation.x = Math.PI / 3;
  ring2.rotation.y = Math.PI / 4;
  group.add(knot, cage, ring1, ring2);

  const pCount = 400;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i += 1) pPos[i] = (Math.random() - 0.5) * 14;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.65 });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let velX = 0.003;
  let velY = 0.0015;
  let pulse = 0;
  window.__HERO_ROT__ = { x: 0, y: 0 };

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, input, form")) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    pulse = 0.14;
    stage.setPointerCapture?.(e.pointerId);
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    group.rotation.y += dx * 0.012;
    group.rotation.x += dy * 0.012;
    velX = dx * 0.006;
    velY = dy * 0.006;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener("pointerup", () => { dragging = false; });

  document.getElementById("btnZoomIn")?.addEventListener("click", () => { camera.position.z = Math.max(4.2, camera.position.z - 0.8); });
  document.getElementById("btnZoomOut")?.addEventListener("click", () => { camera.position.z = Math.min(11, camera.position.z + 0.8); });
  document.getElementById("btnReset3d")?.addEventListener("click", () => {
    group.rotation.set(0, 0, 0);
    camera.position.z = 7.2;
    velX = 0.003;
    velY = 0.0015;
  });
  document.getElementById("btnWire3d")?.addEventListener("click", (e) => {
    matAccent.wireframe = !matAccent.wireframe;
    e.target.textContent = matAccent.wireframe ? "SOLID" : "WIREFRAME";
  });

  window.addEventListener("resize", () => {
    const w = canvas.clientWidth;
    const h = Math.max(1, canvas.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });

  function syncTheme() {
    const t = document.documentElement.getAttribute("data-theme");
    const col = t === "deathnote" ? 0xb80f1a : t === "ascii" ? 0x00ff66 : t === "dark" ? 0xff2e3b : 0x0016ec;
    matAccent.color.setHex(col);
    matWire.color.setHex(col);
    rim.color.setHex(col);
  }
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  syncTheme();

  const sampleCv = document.createElement("canvas");
  sampleCv.width = 96;
  sampleCv.height = 36;
  const sCtx = sampleCv.getContext("2d", { willReadFrequently: true });
  const RAMP = " .:-=+*#%@";

  function renderAscii() {
    if (!asciiPre || document.documentElement.getAttribute("data-theme") !== "ascii") return;
    sCtx.drawImage(canvas, 0, 0, 96, 36);
    const data = sCtx.getImageData(0, 0, 96, 36).data;
    let out = "";
    for (let y = 0; y < 36; y += 1) {
      for (let x = 0; x < 96; x += 1) {
        const i = (y * 96 + x) * 4;
        const lum = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
        out += RAMP[Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))];
      }
      out += "\n";
    }
    asciiPre.textContent = out;
  }

  let frameCount = 0;
  function animate() {
    requestAnimationFrame(animate);
    if (!dragging) {
      group.rotation.y += velX;
      group.rotation.x += velY;
      velX = velX * 0.95 + 0.003 * 0.05;
      velY = velY * 0.95 + 0.0015 * 0.05;
    }
    pulse *= 0.9;
    const s = 1 + pulse;
    knot.scale.set(s, s, s);
    ring1.rotation.z += 0.006;
    ring2.rotation.x -= 0.005;
    particles.rotation.y -= 0.001;
    window.__HERO_ROT__ = { x: group.rotation.x, y: group.rotation.y };
    if (readout) {
      const degY = Math.round(((group.rotation.y * 180) / Math.PI) % 360 + 360) % 360;
      const degX = Math.round(((group.rotation.x * 180) / Math.PI) % 360 + 360) % 360;
      readout.textContent = `ROT ${String(degY).padStart(3, "0")}° / ${String(degX).padStart(3, "0")}°`;
    }
    renderer.render(scene, camera);
    frameCount += 1;
    if (frameCount % 2 === 0) renderAscii();
  }
  requestAnimationFrame(animate);
})();
