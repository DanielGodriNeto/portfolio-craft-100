(() => {
  const canvas = document.getElementById("threeHero");
  if (!canvas || !window.THREE) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
  camera.position.z = 7.5;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const amb = new THREE.AmbientLight(0xffffff, 0.7);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 5, 6);
  const rim = new THREE.PointLight(0x0016ec, 4, 20);
  rim.position.set(-4, -3, 4);
  scene.add(amb, key, rim);

  const group = new THREE.Group();
  scene.add(group);

  const matMain = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.65, roughness: 0.22 });
  const matAccent = new THREE.MeshStandardMaterial({ color: 0x0016ec, metalness: 0.5, roughness: 0.25 });

  // Lusion-inspired intersecting 3D cross/jack sculptures
  for (let i = 0; i < 6; i += 1) {
    const sub = new THREE.Group();
    const g1 = new THREE.BoxGeometry(1.1, 0.28, 0.28);
    const g2 = new THREE.BoxGeometry(0.28, 1.1, 0.28);
    const g3 = new THREE.BoxGeometry(0.28, 0.28, 1.1);
    const m = i % 2 === 0 ? matAccent : matMain;
    sub.add(new THREE.Mesh(g1, m), new THREE.Mesh(g2, m), new THREE.Mesh(g3, m));
    const ang = (i / 6) * Math.PI * 2;
    sub.position.set(Math.cos(ang) * 2.1, Math.sin(ang) * 1.1, (i % 3 - 1) * 0.8);
    sub.rotation.set(i * 0.5, i * 0.8, 0);
    group.add(sub);
  }

  let mx = 0;
  let my = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    const w = canvas.clientWidth;
    const h = Math.max(1, canvas.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });

  function syncThemeColor() {
    const t = document.documentElement.getAttribute("data-theme");
    const col = t === "matrix" ? 0x00ff66 : t === "dark" ? 0xff2e3b : 0x0016ec;
    matAccent.color.setHex(col);
    rim.color.setHex(col);
  }

  const obs = new MutationObserver(syncThemeColor);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function animate(t) {
    requestAnimationFrame(animate);
    group.rotation.y += (mx * 0.6 - group.rotation.y) * 0.04;
    group.rotation.x += (-my * 0.4 - group.rotation.x) * 0.04;
    group.children.forEach((c, idx) => {
      c.rotation.x += 0.004 + idx * 0.001;
      c.rotation.y += 0.005;
    });
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
})();
