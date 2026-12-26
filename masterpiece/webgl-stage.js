(function () {
  const canvas = document.getElementById('webglStage');
  const asciiEl = document.getElementById('asciiOverlay');
  const rotReadout = document.getElementById('rotReadout');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 7.2);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 5, 6);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xff4d00, 4.0, 22);
  rimLight.position.set(-4, -3, 4);
  scene.add(rimLight);

  const ambient = new THREE.AmbientLight(0x8892b0, 0.9);
  scene.add(ambient);

  const geometries = [
    new THREE.TorusKnotGeometry(1.35, 0.38, 160, 28),
    new THREE.IcosahedronGeometry(1.75, 1),
    new THREE.TorusGeometry(1.55, 0.44, 24, 96)
  ];

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xf0f1fa,
    metalness: 0.72,
    roughness: 0.22,
    wireframe: false
  });

  const coreMesh = new THREE.Mesh(geometries[0], coreMat);
  rootGroup.add(coreMesh);

  // 24 orbiting faceted shards
  const shards = [];
  const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xff4d00,
    metalness: 0.5,
    roughness: 0.3
  });
  for (let i = 0; i < 24; i++) {
    const m = new THREE.Mesh(shardGeo, shardMat);
    const angle = (i / 24) * Math.PI * 2;
    const radius = 2.4 + (i % 3) * 0.35;
    const y = ((i % 5) - 2) * 0.42;
    m.userData = { angle, radius, y, baseRadius: radius };
    m.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    rootGroup.add(m);
    shards.push(m);
  }

  // 240 instanced particles
  const pCount = 240;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const r = 3.1 + Math.random() * 2.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pPos[i * 3 + 2] = r * Math.cos(phi);
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x9aa0b4, size: 0.045, transparent: true, opacity: 0.75 });
  const points = new THREE.Points(pGeo, pMat);
  rootGroup.add(points);

  const state = {
    rotX: 0.25,
    rotY: 0.4,
    targetRotX: 0.25,
    targetRotY: 0.4,
    zoom: 7.2,
    targetZoom: 7.2,
    exploded: false,
    morphIdx: 0,
    wireframe: false,
    dragging: false,
    lastX: 0,
    lastY: 0
  };

  window.__HERO_ROT__ = { x: state.rotX, y: state.rotY, zoom: state.zoom, exploded: false, morphed: 0, wireframe: false };

  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.targetRotY += dx * 0.0085;
    state.targetRotX += dy * 0.0065;
  });

  const endDrag = () => { state.dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.HeroStage = {
    toggleExplode() {
      state.exploded = !state.exploded;
      return state.exploded;
    },
    cycleMorph() {
      state.morphIdx = (state.morphIdx + 1) % geometries.length;
      coreMesh.geometry = geometries[state.morphIdx];
      return state.morphIdx;
    },
    toggleWireframe() {
      state.wireframe = !state.wireframe;
      coreMat.wireframe = state.wireframe;
      return state.wireframe;
    },
    zoomBy(delta) {
      state.targetZoom = Math.max(4.2, Math.min(11.5, state.targetZoom + delta));
    },
    reset360() {
      state.targetRotX = 0.25;
      state.targetRotY = 0.4;
      state.targetZoom = 7.2;
      state.exploded = false;
      state.wireframe = false;
      coreMat.wireframe = false;
      state.morphIdx = 0;
      coreMesh.geometry = geometries[0];
    },
    setThemeColors(theme) {
      if (theme === 'light') {
        coreMat.color.setHex(0x1b1d24);
        shardMat.color.setHex(0xe04400);
        rimLight.color.setHex(0xe04400);
        pMat.color.setHex(0x4b4f5c);
      } else if (theme === 'ascii') {
        coreMat.color.setHex(0x00ff66);
        shardMat.color.setHex(0x00ff66);
        rimLight.color.setHex(0x00ff66);
        pMat.color.setHex(0x00aa44);
      } else if (theme === 'deathnote') {
        coreMat.color.setHex(0xe8dfc8);
        shardMat.color.setHex(0xc81d25);
        rimLight.color.setHex(0xc81d25);
        pMat.color.setHex(0xa69b84);
      } else {
        coreMat.color.setHex(0xf0f1fa);
        shardMat.color.setHex(0xff4d00);
        rimLight.color.setHex(0xff4d00);
        pMat.color.setHex(0x9aa0b4);
      }
    }
  };

  // Offscreen sampler for live ASCII 3D mode
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = 96;
  sampleCanvas.height = 42;
  const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  const ramp = ' .:-=+*#%@';

  function renderAsciiFrame() {
    if (!asciiEl || document.documentElement.getAttribute('data-theme') !== 'ascii') return;
    sampleCtx.clearRect(0, 0, 96, 42);
    sampleCtx.drawImage(canvas, 0, 0, 96, 42);
    const data = sampleCtx.getImageData(0, 0, 96, 42).data;
    let out = '';
    for (let y = 0; y < 42; y++) {
      for (let x = 0; x < 96; x++) {
        const idx = (y * 96 + x) * 4;
        const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
        const ch = ramp[Math.min(ramp.length - 1, Math.floor(lum * ramp.length))];
        out += ch;
      }
      out += '\n';
    }
    asciiEl.textContent = out;
  }

  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame++;
    if (!state.dragging) state.targetRotY += 0.0025;

    state.rotX += (state.targetRotX - state.rotX) * 0.1;
    state.rotY += (state.targetRotY - state.rotY) * 0.1;
    state.zoom += (state.targetZoom - state.zoom) * 0.1;

    rootGroup.rotation.x = state.rotX;
    rootGroup.rotation.y = state.rotY;
    camera.position.z = state.zoom;

    const targetScale = state.exploded ? 1.72 : 1.0;
    shards.forEach((s, i) => {
      const r = s.userData.baseRadius * targetScale;
      const a = s.userData.angle + frame * 0.004;
      s.position.x += (Math.cos(a) * r - s.position.x) * 0.08;
      s.position.z += (Math.sin(a) * r - s.position.z) * 0.08;
      s.rotation.x += 0.02;
      s.rotation.y += 0.015;
    });

    window.__HERO_ROT__ = {
      x: Number(state.rotX.toFixed(3)),
      y: Number(state.rotY.toFixed(3)),
      zoom: Number(state.zoom.toFixed(2)),
      exploded: state.exploded,
      morphed: state.morphIdx,
      wireframe: state.wireframe
    };

    if (rotReadout && frame % 4 === 0) {
      rotReadout.textContent = `X:${state.rotX.toFixed(2)} Y:${state.rotY.toFixed(2)}`;
    }

    renderer.render(scene, camera);
    if (frame % 2 === 0) renderAsciiFrame();
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
