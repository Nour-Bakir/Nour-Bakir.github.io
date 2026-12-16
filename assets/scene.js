// 3D hero render: a drive board (PCB, MOSFET stage, heatsink) driving an induction motor.
// Built from primitives so it stays crisp and lightweight. Illustrative, not a CAD export.
(function () {
  const canvas = document.getElementById('hero3d');
  if (!canvas || !window.THREE) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 4.2, 9.5);
  camera.lookAt(0, 0.4, 0);

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -6; key.shadow.camera.right = 6;
  key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
  scene.add(key);
  const rim = new THREE.PointLight(0x58a6ff, 1.4, 20);
  rim.position.set(-5, 3, -3);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);

  const mat = (color, opts = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5, metalness: 0.2 }, opts));
  const add = (geo, material, x, y, z, parent = world) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // PCB board
  const pcbMat = mat(0x0f3b2c, { roughness: 0.7, metalness: 0.05 });
  add(new THREE.BoxGeometry(5.6, 0.14, 3.6), pcbMat, -0.4, 0, 0);

  // Copper traces
  const copper = mat(0xc98a4b, { roughness: 0.3, metalness: 0.8 });
  const traces = [
    [-2.9, 0.09, 0, 0.12, 0.02, 1.6],
    [-1.3, 0.09, -0.9, 2.0, 0.02, 0.12],
    [0.9, 0.09, 0.8, 1.8, 0.02, 0.12],
    [1.9, 0.09, -0.6, 0.12, 0.02, 1.4],
    [-0.4, 0.09, 1.2, 3.2, 0.02, 0.12]
  ];
  traces.forEach(([x, y, z, w, h, d]) => add(new THREE.BoxGeometry(w, h, d), copper, x, y, z));

  // Chips (controller, gate drivers, bus capacitors)
  const chipMat = mat(0x12161c, { roughness: 0.35, metalness: 0.3 });
  add(new THREE.BoxGeometry(0.9, 0.22, 0.9), chipMat, -1.6, 0.18, -0.6);  // MCU
  add(new THREE.BoxGeometry(0.5, 0.18, 0.5), chipMat, -0.2, 0.16, -0.9);  // gate driver
  add(new THREE.BoxGeometry(0.5, 0.18, 0.5), chipMat, -0.2, 0.16, -0.3);  // gate driver
  const capMat = mat(0x2d6cdf, { roughness: 0.4, metalness: 0.1 });
  [-1.0, -0.6].forEach((x) => {
    const cap = add(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 24), capMat, x + 1.5, 0.35, 0.9);
    cap.rotation.z = 0;
  });

  // MOSFET / heatsink stage
  const alu = mat(0xb8c2cc, { roughness: 0.35, metalness: 0.85 });
  for (let i = 0; i < 6; i++) {
    add(new THREE.BoxGeometry(1.2, 0.9, 0.08), alu, 1.9, 0.6, -1.0 + i * 0.16);
  }
  add(new THREE.BoxGeometry(1.4, 0.1, 1.1), alu, 1.9, 0.12, -0.45);
  const mosfetMat = mat(0x0b0d10, { roughness: 0.4, metalness: 0.2 });
  add(new THREE.BoxGeometry(0.5, 0.35, 0.4), mosfetMat, 1.9, 0.3, 0.4);

  // Status LED (pulses)
  const led = add(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshStandardMaterial({ color: 0x3fb950, emissive: 0x3fb950, emissiveIntensity: 1.2 }), -2.4, 0.2, 1.2);

  // Motor (induction motor body + shaft + coil rings), on the right side
  const motor = new THREE.Group();
  motor.position.set(4.6, 0.85, 0.4);
  motor.rotation.z = Math.PI / 2;
  world.add(motor);
  const housing = mat(0xdfe6ee, { roughness: 0.3, metalness: 0.7 });
  add(new THREE.CylinderGeometry(0.9, 0.9, 2.4, 48), housing, 0, 0, 0, motor);
  const finMat = mat(0xa9b4c0, { roughness: 0.4, metalness: 0.8 });
  for (let i = 0; i < 9; i++) {
    add(new THREE.TorusGeometry(0.95, 0.04, 8, 48), finMat, 0, -1.05 + i * 0.26, 0, motor).rotation.set(Math.PI / 2, 0, 0);
  }
  const shaft = add(new THREE.CylinderGeometry(0.16, 0.16, 1.3, 24), mat(0x8a939e, { metalness: 0.9, roughness: 0.25 }), 0, 1.75, 0, motor);
  shaft.rotation.z = 0;
  const coilMat = copper;
  [-0.6, 0, 0.6].forEach((y) => add(new THREE.TorusGeometry(0.62, 0.07, 10, 40), coilMat, 0, y, 0, motor).rotation.set(Math.PI / 2, 0, 0));

  // Cable from board to motor
  const cableMat = mat(0x1b1f26, { roughness: 0.8 });
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.4, 0.2, 0.4),
    new THREE.Vector3(3.2, 0.2, 1.8),
    new THREE.Vector3(3.6, 0.1, 2.2),
    new THREE.Vector3(4.2, 0.0, 1.8),
    new THREE.Vector3(3.8, 0.2, 0.9)
  ]), 40, 0.06, 8, false), cableMat);
  cable.castShadow = true;
  world.add(cable);

  // Floor shadow
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.18 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.9;
  floor.receiveShadow = true;
  scene.add(floor);

  world.position.set(-0.6, 0, 0);
  world.rotation.y = -0.35;

  // Sizing
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Subtle pointer parallax
  let tx = 0, ty = 0, cx = 0, cy = 0;
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 0.4;
  });
  canvas.parentElement.addEventListener('pointerleave', () => { tx = 0; ty = 0; });

  let visible = true;
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(canvas);

  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const t = clock.getElapsedTime();
    cx += (tx - cx) * 0.05;
    cy += (ty - cy) * 0.05;
    world.rotation.y = -0.35 + (reduceMotion ? 0 : Math.sin(t * 0.25) * 0.25) + cx;
    world.rotation.x = cy * 0.4;
    world.position.y = reduceMotion ? 0 : Math.sin(t * 0.8) * 0.08;
    motor.rotateY(reduceMotion ? 0 : 0.02);
    led.material.emissiveIntensity = 0.6 + Math.sin(t * 3) * 0.6;
    renderer.render(scene, camera);
  }
  tick();
})();
