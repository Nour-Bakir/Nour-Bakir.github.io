// Interactive 3D viewer for the motor controller PCB.
// Source: EasyEDA 3D export (OBJ). Converted to assets/pcb/board.bin.gz + board.json
// (quantised positions, OBJ normals, material colours, one entry per connected part).
// The OBJ has no component names, so parts are identified by number, size and position.
(function () {
  const stage = document.getElementById('pcbStage');
  const canvas = document.getElementById('pcb3d');
  if (!canvas || !('DecompressionStream' in window)) return;

  const tip = document.getElementById('pcbTip');
  const nameEl = document.getElementById('pcbName');
  const descEl = document.getElementById('pcbDesc');
  const statsEl = document.getElementById('pcbStats');
  const autoEl = document.getElementById('pcbAuto');
  const resetEl = document.getElementById('pcbReset');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- renderer / scene ----------
  // Three.js is only fetched when the viewer is about to be visible
  function loadThree() {
    if (window.THREE) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      el.onload = resolve;
      el.onerror = reject;
      document.head.appendChild(el);
    });
  }

  function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
  let dist = 17;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 0.85));
  const sun = new THREE.DirectionalLight(0xffffff, 1.0);
  sun.position.set(6, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 60 });
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);
  const DEFAULT_ROT = { x: 0.15, y: -0.35 };
  world.rotation.set(DEFAULT_ROT.x, DEFAULT_ROT.y, 0);

  // ---------- load + decode ----------
  async function loadModel() {
    const [meta, gzBuf] = await Promise.all([
      fetch('assets/pcb/board.json').then((r) => r.json()),
      fetch('assets/pcb/board.bin.gz').then((r) => r.arrayBuffer())
    ]);
    const stream = new Blob([gzBuf]).stream().pipeThrough(new DecompressionStream('gzip'));
    const blob = await new Response(stream).arrayBuffer();
    return { meta, blob };
  }

  // Procedural solder-mask texture with copper traces and pads (keeps the model light)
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

  function buildBoard(meta, blob) {
    const n = meta.vertexCount;
    const q = new Uint16Array(blob, 0, n * 3);
    const nq = new Int8Array(blob, n * 6, n * 3);
    const cq = new Uint8Array(blob, n * 9, n * 3);
    const idx = new Uint32Array(blob, n * 12, meta.indexCount);

    const [mnX, mnY, mnZ] = meta.bboxMin;
    const [szX, szY, szZ] = meta.bboxSize;
    const S = 1 / 20;                                   // 20 mm per scene unit
    // Board top sits at Z = 0 in the export, so the board lies flat in the scene.
    const cx = mnX + szX / 2, cy = mnY + szY / 2;

    const pos = new Float32Array(n * 3);
    const nrm = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const X = mnX + (q[i * 3] / 65535) * szX;
      const Y = mnY + (q[i * 3 + 1] / 65535) * szY;
      const Z = mnZ + (q[i * 3 + 2] / 65535) * szZ;
      // export Z-up -> scene Y-up; flip Y so the board reads correctly from above
      pos[i * 3] = (X - cx) * S;
      pos[i * 3 + 1] = Z * S;
      pos[i * 3 + 2] = -(Y - cy) * S;
      nrm[i * 3] = nq[i * 3] / 127;
      nrm[i * 3 + 1] = nq[i * 3 + 2] / 127;
      nrm[i * 3 + 2] = -nq[i * 3 + 1] / 127;
      col[i * 3] = cq[i * 3] / 255;
      col[i * 3 + 1] = cq[i * 3 + 1] / 255;
      col[i * 3 + 2] = cq[i * 3 + 2] / 255;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeBoundingSphere();

    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.12 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    world.add(mesh);

    // Board plate from the stored board bounds
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xb59b52, metalness: 0.6, roughness: 0.4 });
    const topMat = new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.55, metalness: 0.05 });
    const underMat = new THREE.MeshStandardMaterial({ color: 0x0a2f5e, roughness: 0.6 });
    const [bx0, by0, bz0] = meta.boardMin, [bx1, by1, bz1] = meta.boardMax;
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry((bx1 - bx0) * S, (bz1 - bz0) * S, (by1 - by0) * S),
      [edgeMat, edgeMat, topMat, underMat, edgeMat, edgeMat]
    );
    plate.position.set(((bx0 + bx1) / 2 - cx) * S, ((bz0 + bz1) / 2) * S, -((by0 + by1) / 2 - cy) * S);
    plate.receiveShadow = true;
    world.add(plate);

    // Per-part data in scene space (for hover/click)
    const parts = meta.parts.filter((p) => p.kind === 'component').map((p) => {
      const a = [p.min[0] - cx, p.min[2], -(p.max[1] - cy)];
      const b = [p.max[0] - cx, p.max[2], -(p.min[1] - cy)];
      const box = new THREE.Box3(
        new THREE.Vector3(Math.min(a[0], b[0]) * S, Math.min(a[1], b[1]) * S, Math.min(a[2], b[2]) * S),
        new THREE.Vector3(Math.max(a[0], b[0]) * S, Math.max(a[1], b[1]) * S, Math.max(a[2], b[2]) * S)
      );
      return { ...p, box };
    });

    // Highlight overlay: same geometry, drawn only for the selected part's triangles
    const hiGeo = new THREE.BufferGeometry();
    hiGeo.setAttribute('position', geo.attributes.position);
    hiGeo.setAttribute('normal', geo.attributes.normal);
    hiGeo.setIndex(geo.index);
    const hiMat = new THREE.MeshStandardMaterial({
      color: 0x58a6ff, emissive: 0x2a5bd7, emissiveIntensity: 0.6,
      transparent: true, opacity: 0.55, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    const hiMesh = new THREE.Mesh(hiGeo, hiMat);
    hiMesh.visible = false;
    world.add(hiMesh);

    return { mesh, hiMesh, parts, pos, idx, cx, cy, S };
  }

  // ---------- picking ----------
  const ray = new THREE.Ray();
  const inv = new THREE.Matrix4();
  const tmpV = new THREE.Vector3();
  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3();

  // Returns the nearest part hit by the pointer ray, or null.
  function pickPart(model, mouseNdc) {
    const raycaster = pickPart.rc || (pickPart.rc = new THREE.Raycaster());
    raycaster.setFromCamera(mouseNdc, camera);
    inv.copy(world.matrixWorld).invert();
    ray.copy(raycaster.ray).applyMatrix4(inv);

    // 1) cheap box culling, nearest first
    const cands = [];
    for (const p of model.parts) {
      tmpV.set(0, 0, 0);
      const hit = ray.intersectBox(p.box, tmpV);
      if (hit) cands.push({ p, t: ray.origin.distanceTo(hit) });
    }
    cands.sort((a, b) => a.t - b.t);

    // 2) exact triangle test; stop once no remaining box can be closer
    let best = null, bestT = Infinity;
    for (const c of cands) {
      if (c.t > bestT) break;
      const { p } = c;
      for (let i = p.idxStart; i < p.idxStart + p.idxCount; i += 3) {
        const a = model.idx[i] * 3, b = model.idx[i + 1] * 3, d = model.idx[i + 2] * 3;
        vA.set(model.pos[a], model.pos[a + 1], model.pos[a + 2]);
        vB.set(model.pos[b], model.pos[b + 1], model.pos[b + 2]);
        vC.set(model.pos[d], model.pos[d + 1], model.pos[d + 2]);
        const h = ray.intersectTriangle(vA, vB, vC, true, tmpV);
        if (h) {
          const t = ray.origin.distanceTo(h);
          if (t < bestT) { bestT = t; best = p; }
        }
      }
    }
    return best;
  }

  // ---------- selection / hover ----------
  let model = null;
  let hovered = null, selected = null;

  function fmt(n) { return n.toFixed(1); }
  function describe(p) {
    const size = [p.max[0] - p.min[0], p.max[1] - p.min[1], p.max[2] - p.min[2]];
    return {
      title: p.family,
      size: `${fmt(size[0])} × ${fmt(size[1])} × ${fmt(size[2])} mm`,
      at: `X ${fmt(p.min[0])}…${fmt(p.max[0])} · Y ${fmt(p.min[1])}…${fmt(p.max[1])} mm`
    };
  }
  function setSelected(p) {
    selected = p;
    if (!p) {
      model.hiMesh.visible = false;
      nameEl.textContent = 'Nothing selected';
      descEl.textContent = 'Click any part on the board to see its size and position.';
      statsEl.innerHTML = '';
      return;
    }
    model.hiMesh.geometry.setDrawRange(p.idxStart, p.idxCount);
    model.hiMesh.visible = true;
    const d = describe(p);
    nameEl.textContent = d.title;
    descEl.textContent = `Part ${p.id} · ${d.size} · ${d.at}`;
    const row = (k, v) => (v ? `<div class="flex justify-between gap-4 py-1.5 border-b" style="border-color: var(--line);"><span>${k}</span><span class="text-right" style="color: var(--text);">${v}</span></div>` : '');
    statsEl.innerHTML = [
      row('Designators', p.designators),
      row('Value', p.value),
      row('Part number', p.mpn),
      row('Footprint', p.footprint),
      row('Qty in family', p.qty)
    ].join('');
  }

  // ---------- input ----------
  let dragging = false, moved = 0, startX = 0, startY = 0, lastX = 0, lastY = 0, velY = 0;
  const mouse = new THREE.Vector2(9, 9);

  function toNdc(e) {
    const r = canvas.getBoundingClientRect();
    return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }

  let hoverPending = false;
  function scheduleHover() {
    if (hoverPending) return;
    hoverPending = true;
    requestAnimationFrame(() => {
      hoverPending = false;
      if (!model || dragging) return;
      const p = pickPart(model, mouse);
      if (p !== hovered) {
        hovered = p;
        if (p) {
          tip.textContent = `${p.family} · ${p.designators || ''}`;
          tip.classList.remove('hidden');
          canvas.style.cursor = 'pointer';
        } else {
          tip.classList.add('hidden');
          canvas.style.cursor = 'grab';
        }
      }
    });
  }

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = 0;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', (e) => {
    mouse.copy(toNdc(e));
    tip.style.left = (e.clientX - canvas.getBoundingClientRect().left + 14) + 'px';
    tip.style.top = (e.clientY - canvas.getBoundingClientRect().top - 30) + 'px';
    if (dragging) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      moved += Math.abs(dx) + Math.abs(dy);
      velY = dx * 0.004;
      world.rotation.y += velY;
      world.rotation.x = Math.min(1.2, Math.max(-0.3, world.rotation.x + dy * 0.004));
      lastX = e.clientX;
      lastY = e.clientY;
    } else {
      scheduleHover();
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    dragging = false;
    canvas.style.cursor = hovered ? 'pointer' : 'grab';
    if (moved < 5 && model) {
      const p = pickPart(model, toNdc(e));
      if (p) setSelected(p === selected ? null : p);
      else setSelected(null);
    }
  });
  canvas.addEventListener('pointerleave', () => {
    mouse.set(9, 9);
    hovered = null;
    tip.classList.add('hidden');
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    dist = Math.min(30, Math.max(9, dist + e.deltaY * 0.01));
  }, { passive: false });

  resetEl.addEventListener('click', () => {
    world.rotation.set(DEFAULT_ROT.x, DEFAULT_ROT.y, 0);
    velY = 0;
    dist = 17;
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
  function tick() {
    requestAnimationFrame(tick);
    if (!dragging) {
      world.rotation.y += velY;
      velY *= 0.92;
      if (autoEl.checked && !reduceMotion) world.rotation.y += 0.004;
    }
    camera.position.set(0, dist * 0.62, dist * 0.78);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  // ---------- start ----------
  nameEl.textContent = 'Loading board…';
  loadModel()
    .then(({ meta, blob }) => {
      model = buildBoard(meta, blob);
      model.materials = Object.fromEntries(meta.materials.map((m) => [m.name, m]));
      nameEl.textContent = 'Nothing selected';
      const n = meta.parts.filter((p) => p.kind === 'component').length;
      descEl.textContent = `Click a component to see its BOM details. ${n} components identified; copper and other non-component geometry is not selectable.`;
      tick();
    })
    .catch(() => {
      nameEl.textContent = 'Model unavailable';
      descEl.textContent = 'The 3D board data could not be loaded. The renders below still show the design.';
    });
  }

  const lazyIO = new IntersectionObserver((en) => {
    if (!en[0].isIntersecting) return;
    lazyIO.disconnect();
    loadThree().then(init).catch(() => {
      nameEl.textContent = 'Model unavailable';
    });
  }, { rootMargin: '300px' });
  lazyIO.observe(stage);
})();
