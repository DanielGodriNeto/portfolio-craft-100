// Cena 3D Cyber-Shinjuku em Three.js
(function () {
  const canvas = document.getElementById('shinjuku-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05070a, 0.045);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1.4, 7.5);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Iluminação Neon (#e8412c vermelha / #00ff66 verde)
  scene.add(new THREE.AmbientLight(0x101820, 1.2));
  const redLight = new THREE.PointLight(0xe8412c, 3.2, 22);
  redLight.position.set(-4.5, 3.5, 3);
  scene.add(redLight);

  const greenLight = new THREE.PointLight(0x00ff66, 2.8, 22);
  greenLight.position.set(4.5, 2.2, 4);
  scene.add(greenLight);

  // Grade Cyber-Shinjuku no chão
  const grid = new THREE.GridHelper(48, 48, 0x00ff66, 0x0c2418);
  grid.position.y = -2.2;
  scene.add(grid);

  // Monolito / Monitor CRT 3D central
  const monolithGroup = new THREE.Group();
  const bodyGeo = new THREE.BoxGeometry(2.8, 2.1, 1.5);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x0d1218,
    roughness: 0.35,
    metalness: 0.75
  });
  const crtBody = new THREE.Mesh(bodyGeo, bodyMat);
  monolithGroup.add(crtBody);

  const screenGeo = new THREE.PlaneGeometry(2.35, 1.65);
  const screenMat = new THREE.MeshBasicMaterial({
    color: 0x00ff66,
    wireframe: true,
    transparent: true,
    opacity: 0.32
  });
  const crtScreen = new THREE.Mesh(screenGeo, screenMat);
  crtScreen.position.z = 0.76;
  monolithGroup.add(crtScreen);

  const frameGeo = new THREE.EdgesGeometry(bodyGeo);
  const frameMat = new THREE.LineBasicMaterial({ color: 0xe8412c });
  const crtFrame = new THREE.LineSegments(frameGeo, frameMat);
  monolithGroup.add(crtFrame);

  monolithGroup.position.set(0, 0.2, -1.2);
  scene.add(monolithGroup);

  // Partículas Matrix 3D
  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 1] = Math.random() * 14 - 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x00ff66,
    size: 0.08,
    transparent: true,
    opacity: 0.75
  });
  const matrixPoints = new THREE.Points(particleGeo, particleMat);
  scene.add(matrixPoints);

  // Órbita suave pelo mouse
  let targetX = 0;
  let targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2.2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 1.1;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // API global para controle via terminal
  window.ShinjukuScene = {
    matrixEnabled: true,
    toggleMatrix() {
      this.matrixEnabled = !this.matrixEnabled;
      matrixPoints.visible = this.matrixEnabled;
      return this.matrixEnabled;
    }
  };

  function animate() {
    requestAnimationFrame(animate);

    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (1.4 - targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0.2, -1.2);

    monolithGroup.rotation.y += 0.0025;
    monolithGroup.position.y = 0.2 + Math.sin(Date.now() * 0.0015) * 0.12;

    if (window.ShinjukuScene.matrixEnabled) {
      const pos = particleGeo.attributes.position.array;
      for (let i = 1; i < pos.length; i += 3) {
        pos[i] -= 0.035;
        if (pos[i] < -2.2) pos[i] = 12;
      }
      particleGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  animate();
})();
