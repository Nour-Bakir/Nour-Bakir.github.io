// Interactive 3D model of the motor controller PCB (EasyEDA design, 2-layer, FR-4).
// Component positions are traced from the EasyEDA 3D renders, so they are close, not exact.
// Drag to rotate, scroll to zoom, hover to highlight, click to inspect.
(function () {
  const stage = document.getElementById('pcbStage');
  const canvas = document.getElementById('pcb3d');
  if (!canvas || !window.THREE) return;

  const tip = document.getElementById('pcbTip');
  const nameEl = document.getElementById('pcbName');
  const descEl = document.getElementById('pcbDesc');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  let dist = 15;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(5, 12, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);
  const DEFAULT_ROT = { x: 0.35, y: -0.25 };
  world.rotation.set(DEFAULT_ROT.x, DEFAULT_ROT.y, 0);

  // ---------- board ----------
  const BW = 10, BD = 8, BT = 0.16;
  const Y0 = BT / 2;

  function boardTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 820;
    const g = c.getContext('2d');
    g.fillStyle = '#0c3b75';
    g.fillRect(0, 0, 1024, 820);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.strokeStyle = '#2f7fd1';
    g.lineCap = 'round';
    for (let i = 0; i < 90; i++) {
      let x = rnd() * 1024, y = rnd() * 820;
      g.lineWidth = 2 + rnd() * 3;
      g.beginPath();
      g.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        if (rnd() < 0.5) x += (rnd() - 0.5) * 260; else y += (rnd() - 0.5) * 260;
        x = Math.min(1000, Math.max(24, x));
        y = Math.min(796, Math.max(24, y));
        g.lineTo(x, y);
      }
      g.stroke();
    }
    g.fillStyle = '#d8b25a';
    for (let i = 0; i < 160; i++) { g.beginPath(); g.arc(rnd() * 1024, rnd() * 820, 4, 0, Math.PI * 2); g.fill(); }
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }

  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xb59b52, metalness: 0.6, roughness: 0.4 });
  const topMat = new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.55, metalness: 0.05 });
  const underMat = new THREE.MeshStandardMaterial({ color: 0x0a2f5e, roughness: 0.6 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(BW, BT, BD), [edgeMat, edgeMat, topMat, underMat, edgeMat, edgeMat]);
  board.receiveShadow = true;
  world.add(board);

  // ---------- helpers ----------
  // Map EasyEDA screenshot pixels (1058x690 reference area) to board units.
  const toX = (x) => ((x - 540) / 1058) * BW;
  const toZ = (y) => ((y - 495) / 690) * BD;

  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5, metalness: 0.15 }, o));
  function addBox(parent, w, h, d, color, x = 0, y = 0, z = 0, o) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, o));
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function addCyl(parent, r, h, color, x = 0, y = 0, z = 0, o) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), mat(color, o));
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  }

  const parts = [];
  // Creates one selectable component. build(g) adds meshes with origin on the board surface.
  function part(name, desc, px, py, build) {
    const g = new THREE.Group();
    g.userData.info = { name, desc };
    build(g);
    g.position.set(toX(px), Y0, toZ(py));
    world.add(g);
    parts.push(g);
    return g;
  }

  // ---------- components (positions from the renders) ----------
  part('AC terminal block', 'Screw terminal block with an orange cover for incoming AC power.', 425, 130, (g) => {
    addBox(g, 2.2, 0.7, 0.9, 0x1c1c1e, 0, 0.35, 0);
    addBox(g, 2.2, 0.12, 0.9, 0xc0620f, 0, 0.76, 0, { roughness: 0.4 });
  });
  part('Bridge rectifier (SKBPC1510)', 'Bridge rectifier, silk-screened SKBPC1510. Converts AC to DC.', 435, 225, (g) => {
    addBox(g, 1.2, 0.5, 1.0, 0x17181b, 0, 0.25, 0, { roughness: 0.35 });
    addBox(g, 0.5, 0.02, 0.5, 0xc9ccd1, 0, 0.52, 0, { metalness: 0.7 });
  });
  part('Power switch', 'Panel-mount switch on the board input side.', 625, 160, (g) => {
    addBox(g, 0.8, 0.4, 0.8, 0x2a2d33, 0, 0.2, 0);
    addBox(g, 0.5, 0.25, 0.4, 0xc9ccd1, 0, 0.5, 0, { metalness: 0.6 });
  });
  part('Bulk electrolytic capacitor', 'Large electrolytic capacitor for DC bus energy storage and ripple smoothing.', 780, 120, (g) => {
    addCyl(g, 0.65, 1.5, 0x5a1f1f, 0, 0.75, 0, { roughness: 0.4 });
    addCyl(g, 0.6, 0.02, 0xbfc5cc, 0, 1.52, 0, { metalness: 0.7 });
  });
  part('ESP32 controller module', 'ESP32 module used as the board microcontroller, with its USB port.', 165, 290, (g) => {
    addBox(g, 1.6, 0.14, 2.4, 0x1c1c1e, 0, 0.1, 0);
    addBox(g, 1.0, 0.12, 0.9, 0xc9ccd1, 0, 0.23, -0.4, { metalness: 0.5 });
    [-0.7, 0.7].forEach((x) => addBox(g, 0.12, 0.14, 2.3, 0x222426, x, 0.1, 0));
  });
  part('USB port', 'USB connector for programming and power.', 165, 392, (g) => {
    addBox(g, 0.6, 0.22, 0.3, 0xb7bdc5, 0, 0.11, 0, { metalness: 0.7 });
  });
  part('Large power module', 'Large black power component on the main power path (module or relay).', 350, 625, (g) => {
    addBox(g, 2.6, 0.9, 1.6, 0x2b2e33, 0, 0.45, 0, { roughness: 0.6 });
  });
  part('Output terminal block', 'Screw terminal block with an orange cover for the motor output.', 500, 770, (g) => {
    addBox(g, 1.8, 0.7, 0.9, 0x1c1c1e, 0, 0.35, 0);
    addBox(g, 1.8, 0.12, 0.9, 0xc0620f, 0, 0.76, 0, { roughness: 0.4 });
  });
  part('Yellow power component', 'Yellow component (inductor or relay) on the power path.', 975, 410, (g) => {
    addBox(g, 1.0, 0.8, 0.9, 0xd9a520, 0, 0.4, 0, { roughness: 0.4 });
  });

  const film = [[925, 190], [935, 250], [945, 300], [975, 510], [980, 575], [1000, 680]];
  film.forEach(([x, y]) => part('Film capacitor', 'Cyan film capacitor for filtering and decoupling.', x, y, (g) => {
    addCyl(g, 0.35, 0.55, 0x1fb6d8, 0, 0.28, 0, { roughness: 0.35 });
  }));

  const mosfets = [[815, 250], [823, 320], [830, 390], [838, 460], [846, 530], [854, 600], [862, 670]];
  mosfets.forEach(([x, y]) => part('Power MOSFET (TO-220)', 'TO-220 power transistor in the switching stage, on a metal tab for heat spreading.', x, y, (g) => {
    addBox(g, 0.5, 0.6, 0.45, 0x1a1a1a, 0, 0.3, 0, { roughness: 0.4 });
    addBox(g, 0.5, 0.4, 0.08, 0xb7bdc5, 0, 0.4, -0.27, { metalness: 0.7 });
  }));

  const dips = [[615, 350], [615, 430], [615, 520], [615, 610], [620, 690], [625, 770], [390, 360], [385, 490], [175, 555], [540, 330], [545, 420], [545, 500], [545, 580]];
  dips.forEach(([x, y]) => part('DIP IC', 'DIP package integrated circuit (gate driver or op-amp type).', x, y, (g) => {
    addBox(g, 0.5, 0.3, 0.9, 0x111214, 0, 0.15, 0, { roughness: 0.4 });
  }));

  const resistors = [[330, 345], [330, 372], [480, 362], [480, 390], [470, 485], [480, 512], [680, 280], [690, 350], [690, 420], [690, 500], [690, 580], [690, 665], [690, 755], [313, 465], [247, 517], [128, 705], [148, 755], [120, 535], [975, 640]];
  resistors.forEach(([x, y]) => part('Resistor', 'Through-hole resistor with colour bands.', x, y, (g) => {
    const body = addCyl(g, 0.07, 0.45, 0xd8c3a0, 0, 0.09, 0, { roughness: 0.6 });
    body.rotation.z = Math.PI / 2;
    [-0.12, -0.04, 0.04].forEach((bx) => addBox(g, 0.03, 0.16, 0.16, 0x2fbf71, bx, 0.09, 0, { roughness: 0.4 }));
  }));

  part('Tactile switch', 'Tactile push-button for user input.', 80, 710, (g) => {
    addBox(g, 0.45, 0.25, 0.45, 0x222426, 0, 0.12, 0);
    addBox(g, 0.2, 0.1, 0.2, 0x8a939e, 0, 0.3, 0, { metalness: 0.6 });
  });
  part('Tactile switch', 'Tactile push-button for user input.', 75, 765, (g) => {
    addBox(g, 0.45, 0.25, 0.45, 0x222426, 0, 0.12, 0);
    addBox(g, 0.2, 0.1, 0.2, 0x8a939e, 0, 0.3, 0, { metalness: 0.6 });
  });
  part('Slide switch', 'Small slide switch for mode selection.', 90, 640, (g) => {
    addBox(g, 0.4, 0.3, 0.6, 0x2a2d33, 0, 0.15, 0);
  });
  [[130, 185], [228, 175]].forEach(([x, y]) => part('Pin header', 'Pin header for connecting the controller module.', x, y, (g) => {
    addBox(g, 0.25, 0.35, 1.5, 0x18191c, 0, 0.18, 0);
  }));

  // ---------- highlight + pick ----------
  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2(9, 9);
  let hovered = null, selected = null;

  function groupOf(obj) {
    let o = obj;
    while (o && !o.userData.info) o = o.parent;
    return o;
  }
  function setGlow(g, on) {
    if (!g) return;
    g.traverse((o) => {
      if (o.isMesh && o.material && o.material.emissive) o.material.emissive.setHex(on ? 0x2a5bd7 : 0x000000);
    });
  }
  function showInfo(info) {
    nameEl.textContent = info ? info.name : 'Nothing selected';
    descEl.textContent = info ? info.desc : 'Click a component on the board to see what it does in this design.';
  }

  // ---------- input ----------
  let dragging = false, startX = 0, startY = 0, lastX = 0, lastY = 0, velY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    tip.style.left = (e.clientX - r.left + 14) + 'px';
    tip.style.top = (e.clientY - r.top - 30) + 'px';
    if (dragging) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      velY = dx * 0.004;
      world.rotation.y += velY;
      world.rotation.x = Math.min(1.1, Math.max(-0.2, world.rotation.x + dy * 0.004));
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    dragging = false;
    canvas.style.cursor = hovered ? 'pointer' : 'grab';
    if (Math.hypot(e.clientX - startX, e.clientY - startY) < 6) pick();
  });
  canvas.addEventListener('pointerleave', () => {
    mouse.set(9, 9);
    tip.classList.add('hidden');
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    dist = Math.min(22, Math.max(8, dist + e.deltaY * 0.01));
  }, { passive: false });

  function pick() {
    if (!hovered) {
      setGlow(selected, false);
      selected = null;
      showInfo(null);
      return;
    }
    if (selected !== hovered) setGlow(selected, false);
    selected = hovered;
    setGlow(selected, true);
    showInfo(selected.userData.info);
  }

  // ---------- controls ----------
  const autoEl = document.getElementById('pcbAuto');
  const resetEl = document.getElementById('pcbReset');
  resetEl.addEventListener('click', () => {
    world.rotation.set(DEFAULT_ROT.x, DEFAULT_ROT.y, 0);
    velY = 0;
    dist = 15;
  });

  // ---------- sizing ----------
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // ---------- loop ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick() {
    requestAnimationFrame(tick);

    if (!dragging) {
      world.rotation.y += velY;
      velY *= 0.92;
      if (autoEl.checked && !reduceMotion) world.rotation.y += 0.004;
    }

    camera.position.set(0, dist * 0.62, dist * 0.78);
    camera.lookAt(0, 0, 0);

    ray.setFromCamera(mouse, camera);
    const hits = ray.intersectObjects(parts, true);
    const target = hits.length ? groupOf(hits[0].object) : null;

    if (target !== hovered) {
      if (hovered !== selected) setGlow(hovered, false);
      hovered = target;
      if (hovered && hovered !== selected) setGlow(hovered, true);
      canvas.style.cursor = hovered ? 'pointer' : (dragging ? 'grabbing' : 'grab');
      if (hovered) {
        tip.textContent = hovered.userData.info.name;
        tip.classList.remove('hidden');
      } else {
        tip.classList.add('hidden');
      }
    }

    renderer.render(scene, camera);
  }
  tick();
})();
