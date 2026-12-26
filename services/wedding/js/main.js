/* Renderer, susun atur mobile/desktop, sentuhan dan loop animasi. */
(() => {
  const canvas = document.getElementById('scene');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
  const lite = () => document.body.classList.add('lite');

  /* Versi ringan: index.html?lite=1, memori rendah, atau tiada WebGL */
  if (/[?&]lite=1/.test(location.search) || (navigator.deviceMemory || 8) <= 2 || !window.THREE) return lite();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch { return lite(); }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lite(); });

  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));
  renderer.shadowMap.enabled = !lowPower;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const S = WeddingScene;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#bcdcee');
  scene.fog = new THREE.Fog('#cfe4ea', 28, 100);
  scene.add(new THREE.HemisphereLight('#eef6ff', '#7d6f55', 1.9));
  const sun = new THREE.DirectionalLight('#fff0d8', 2.2);
  sun.position.set(-3, 7, 3); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0005;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(55, 1, .05, 160);

  const drive = S.buildWorld(scene, lowPower);
  const couple = S.buildCouple(), steering = S.buildSteering();
  scene.add(S.buildCar(), couple, steering);
  const items = { mirror: S.buildMirror(), screen: S.buildScreen(), phone: S.buildPhone(), card: S.buildCard() };
  Object.entries(items).forEach(([id, g]) => { g.userData.id = id; scene.add(g); });

  /* Kedudukan objek [x,y,z,skala]: telefon (kiri), skrin (tengah), kad, stereng (KANAN) */
  const LAYOUT = {
    wide: { mirror: [0, 1.54, -.83, 1], screen: [0, 1.12, -.78, 1], phone: [-.55, 1.15, -.78, 1], card: [.46, 1.13, -.86, 1], wheel: [.52, .83, -.6, 1] },
    tall: { mirror: [0, 1.55, -.83, 1.05], screen: [0, 1.11, -.8, .95], phone: [-.29, .84, -.64, .95], card: [.24, .85, -.66, 1], wheel: [.47, .66, -.55, .82] }
  };
  let portrait = false;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight, aspect = w / h;
    portrait = aspect < .9;
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
    // pastikan lebar dashboard sentiasa muat
    const halfTan = portrait ? .34 / aspect : Math.max(.5, .82 / aspect);
    camera.fov = Math.min(82, THREE.MathUtils.radToDeg(2 * Math.atan(halfTan)));
    camera.updateProjectionMatrix();
    const l = LAYOUT[portrait ? 'tall' : 'wide'];
    Object.entries({ ...items, wheel: steering }).forEach(([k, g]) => {
      const [x, y, z, s] = l[k]; g.position.set(x, y, z); g.scale.setScalar(s);
    });
  };
  addEventListener('resize', resize);
  resize();
  document.fonts && document.fonts.ready.then(S.redraw);

  /* ---------- Sentuh / klik objek 3D ---------- */
  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let progress = 0;
  const pick = e => {
    if (progress > .06) return null;
    const r = canvas.getBoundingClientRect();
    pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(Object.values(items), true)[0];
    let o = hit && hit.object;
    while (o && !o.userData.id) o = o.parent;
    return o && o.userData.id;
  };
  canvas.addEventListener('click', e => { const id = pick(e); if (id) WeddingUI.open(id); });
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = pick(e) ? 'pointer' : ''; });

  /* Label di bawah setiap objek (juga boleh ditekan dan guna keyboard) */
  const tags = [...document.querySelectorAll('.tag')];
  const drop = { mirror: .11, screen: .18, phone: .21, card: .14 };
  const v = new THREE.Vector3();
  const placeTags = () => tags.forEach(t => {
    const g = items[t.dataset.open];
    v.copy(g.position); v.y -= drop[t.dataset.open] * g.scale.y; v.project(camera);
    t.style.left = `${(v.x + 1) / 2 * canvas.clientWidth}px`;
    t.style.top = `${(1 - v.y) / 2 * canvas.clientHeight}px`;
  });

  let visible = true, travel = 0, last = performance.now();
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(document.getElementById('journey'));
  renderer.setAnimationLoop(now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!visible || document.querySelector('dialog[open]')) return;   // jimat bateri
    progress = WeddingScroll.progress();
    if (!reduce) travel += dt * (progress > .3 ? 3.5 : .8);
    drive(travel + progress * 45);
    WeddingScroll.camera(progress, portrait, camera);
    camera.updateMatrixWorld();
    couple.visible = progress > .17;
    document.body.classList.toggle('moved', progress > .06);
    document.body.classList.toggle('arrived', progress > .72);
    placeTags();
    renderer.render(scene, camera);
  });
})();
