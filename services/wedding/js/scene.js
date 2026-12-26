/* Semua objek 3D (prototype daripada geometry Three.js). Untuk guna model sebenar, ganti
   fungsi buildMirror / buildScreen / buildPhone / buildCard / buildCar: kekalkan Group yang dipulangkan. */
window.WeddingScene = (() => {
  const D = window.WEDDING;
  const redraws = [];

  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .7 }, o));
  const add = (parent, geo, material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
  };
  const roundedShape = (w, h, r) => {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
  };
  const box = (w, h, d, r = .03) => {
    r = Math.min(r, w / 2.1, h / 2.1);
    const b = Math.min(r, d / 3);
    const g = new THREE.ExtrudeGeometry(roundedShape(w - b * 2, h - b * 2, r), { depth: d - b * 2, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 6 });
    g.center(); return g;
  };
  const tube = (pts, radius) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 40, radius, 10);

  /* Lukisan canvas: tekstur tanpa fail luar */
  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const run = () => { g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; };
    run(); redraws.push(run); t.userData.canvas = c; return t;
  };
  const text = (g, str, x, y, font, color) => { g.font = font; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const face = (parent, w, h, tex, x, y, z) => add(parent, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), x, y, z);

  /* ---------- Pantulan cermin: pandang mata, tanpa sentuhan ---------- */
  const drawMirror = (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#cfe0e6'); bg.addColorStop(1, '#eadfce');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const k = h / 300;
    const person = (side, bride) => {
      g.save(); g.translate(w / 2, 0); g.scale(side * k, k); g.translate(-450, 0);
      const skin = bride ? '#d9a886' : '#c48e6b';
      g.fillStyle = bride ? '#efe6d8' : '#1d1a19';        // tudung / rambut
      g.beginPath(); g.moveTo(0, 300); g.lineTo(0, 40); g.bezierCurveTo(90, -30, 310, -10, 325, 95);
      g.lineTo(bride ? 290 : 240, 300); g.fill();
      g.fillStyle = skin;                                 // profil muka
      g.beginPath(); g.moveTo(165, 75); g.bezierCurveTo(240, 45, 305, 65, 310, 120);
      g.quadraticCurveTo(308, 140, 316, 150); g.quadraticCurveTo(345, 190, 335, 200);
      g.quadraticCurveTo(322, 207, 312, 205); g.quadraticCurveTo(320, 228, 310, 236);
      g.quadraticCurveTo(322, 248, 308, 258); g.quadraticCurveTo(310, 292, 270, 300);
      g.lineTo(165, 300); g.bezierCurveTo(130, 220, 120, 100, 165, 75); g.fill();
      g.fillStyle = '#fbf7f2'; g.beginPath(); g.ellipse(272, 146, 19, 9, 0, 0, 7); g.fill();
      g.fillStyle = '#3a2318'; g.beginPath(); g.arc(282, 146, 8.5, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(285, 143, 2.4, 0, 7); g.fill();
      g.strokeStyle = '#231611'; g.lineCap = 'round'; g.lineWidth = bride ? 5 : 3;
      g.beginPath(); g.moveTo(250, 142); g.quadraticCurveTo(272, 130, 296, 140); g.stroke();
      g.lineWidth = bride ? 5 : 10; g.beginPath(); g.moveTo(240, 118); g.quadraticCurveTo(270, 105, 302, 117); g.stroke();
      if (bride) {
        const b = g.createRadialGradient(255, 192, 2, 255, 192, 45);
        b.addColorStop(0, 'rgba(208,72,92,.6)'); b.addColorStop(1, 'rgba(208,72,92,0)');
        g.fillStyle = b; g.fillRect(205, 145, 100, 95);
        g.fillStyle = '#efe6d8'; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(130, -10, 260, 20, 285, 80);
        g.bezierCurveTo(190, 70, 150, 130, 205, 300); g.lineTo(0, 300); g.fill();
      } else {
        g.fillStyle = '#111014'; g.beginPath(); g.moveTo(95, 82); g.quadraticCurveTo(105, 5, 215, 14);
        g.quadraticCurveTo(300, 22, 305, 72); g.quadraticCurveTo(200, 52, 95, 82); g.fill();
      }
      g.restore();
    };
    person(1, false); person(-1, true);   // lelaki kiri, perempuan kanan
  };
  const mirrorPhoto = () => {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 400;
    const g = c.getContext('2d'); drawMirror(g, 1200, 400);
    if (D.photos.mirror) return D.photos.mirror;
    return c.toDataURL();
  };

  function buildMirror() {
    const m = new THREE.Group();
    add(m, box(.58, .19, .05, .08), mat('#17181a', { metalness: .4, roughness: .35 }));
    const tex = canvasTex(900, 250, drawMirror);
    const pane = add(m, new THREE.ShapeGeometry(roundedShape(.54, .15, .065)), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, .027);
    const uv = pane.geometry.attributes.uv, p = pane.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / .54 + .5, p.getY(i) / .15 + .5);
    add(m, new THREE.CylinderGeometry(.014, .014, .1), mat('#17181a'), 0, .14, -.02);
    return m;
  }

  function buildScreen() {
    const s = new THREE.Group();
    add(s, box(.5, .31, .05), mat('#111214', { roughness: .25, metalness: .3 }));
    face(s, .46, .27, canvasTex(920, 540, (g, w, h) => {
      g.fillStyle = '#7c8a55'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fbf3e4'; g.fillRect(34, 30, w - 68, h - 60);
      g.strokeStyle = '#c99a4a'; g.lineWidth = 4; g.strokeRect(52, 48, w - 104, h - 96);
      const serif = "'Amarante', Georgia, serif";
      text(g, D.bride.short.toUpperCase(), w / 2, 150, `100px ${serif}`, '#8b1e45');
      text(g, 'LOVE', w / 2, 270, `58px ${serif}`, '#7c8a55');
      text(g, D.groom.short.toUpperCase(), w / 2, 390, `100px ${serif}`, '#8b1e45');
    }), 0, 0, .027);
    return s;
  }

  function buildPhone() {
    const ph = new THREE.Group();
    add(ph, box(.17, .33, .028, .03), mat('#1a1b1e', { metalness: .5, roughness: .3 }));
    face(ph, .15, .3, canvasTex(300, 600, (g, w, h) => {
      g.fillStyle = '#e8eadf'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#fff'; g.lineWidth = 16;
      for (let y = 130; y < h; y += 95) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y - 40); g.stroke(); }
      g.strokeStyle = '#2f6fd0'; g.lineWidth = 14; g.beginPath(); g.moveTo(150, 520); g.lineTo(150, 380); g.lineTo(215, 300); g.lineTo(195, 180); g.stroke();
      g.fillStyle = '#c0344c'; g.beginPath(); g.arc(195, 170, 24, 0, 7); g.fill();
      g.fillStyle = '#2b2b22'; g.fillRect(14, 14, w - 28, 90);
      text(g, D.venue, w / 2, 60, '600 25px Quicksand, sans-serif', '#fff');
    }), 0, 0, .0145);
    add(ph, box(.2, .05, .06), mat('#2a2b2e'), 0, -.14, 0);
    add(ph, new THREE.CylinderGeometry(.015, .02, .12), mat('#2a2b2e'), 0, -.2, -.02);
    return ph;
  }

  function buildCard() {
    const c = new THREE.Group();
    add(c, box(.27, .23, .008, .004), mat('#e9d8c4'), 0, 0, -.016).rotation.x = .12;
    add(c, box(.27, .23, .008, .004), mat('#f8efe0'), 0, 0, 0).rotation.x = -.06;
    const f = face(c, .25, .21, canvasTex(500, 420, (g, w, h) => {
      g.fillStyle = '#fbf3e4'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#a83254'; g.lineWidth = 6; g.strokeRect(20, 20, w - 40, h - 40);
      text(g, 'Jemputan', w / 2, 130, "64px 'Pinyon Script', cursive", '#7c8a55');
      text(g, 'RSVP', w / 2, 250, "96px 'Amarante', Georgia, serif", '#8b1e45');
      text(g, 'Sentuh untuk buka', w / 2, 345, '600 30px Quicksand, sans-serif', '#6b6a5a');
    }), 0, 0, .006);
    f.rotation.x = -.06;
    return c;
  }

  function buildSteering() {
    const s = new THREE.Group(), leather = mat('#4a2c22', { roughness: .45 });
    add(s, new THREE.TorusGeometry(.2, .024, 14, 48), leather);
    add(s, box(.37, .035, .025), mat('#1c1d20'));
    add(s, box(.035, .19, .025), mat('#1c1d20'), 0, -.095, 0);
    add(s, new THREE.CylinderGeometry(.06, .06, .04, 24), mat('#24252a')).rotation.x = Math.PI / 2;
    s.rotation.x = -.35;
    return s;
  }

  function buildCouple() {
    const c = new THREE.Group(), skin = mat('#c99572');
    const person = (x, bride) => {
      const p = new THREE.Group(); p.position.set(x, 0, .5);
      add(p, new THREE.CapsuleGeometry(.19, .32, 6, 16), mat(bride ? '#f3e9da' : '#2c3147'), 0, .88, 0).scale.z = .7;
      add(p, new THREE.SphereGeometry(.13, 24, 18), skin, 0, 1.36, 0);
      if (bride) {
        add(p, new THREE.SphereGeometry(.152, 24, 18), mat('#f6eee2'), 0, 1.375, .015);
        add(p, new THREE.CylinderGeometry(.11, .25, .48, 24, 1, true), mat('#f6eee2', { side: THREE.DoubleSide }), 0, 1.13, .07);
      } else {
        add(p, new THREE.SphereGeometry(.137, 24, 18, 0, 7, 0, 2.0), mat('#17120f'), 0, 1.368, .008);
        add(p, new THREE.CylinderGeometry(.1, .125, .11, 24), mat('#141318'), 0, 1.475, 0);
      }
      c.add(p);
    };
    person(.43, false); person(-.43, true);   // pemandu (kanan) = pengantin lelaki
    return c;
  }

  function buildCar() {
    const car = new THREE.Group();
    const paint = mat(D.carColor, { roughness: .28, metalness: .25 });
    const dark = mat('#2b2d31'), trim = mat('#c9ccd1', { metalness: .85, roughness: .25 });
    const leather = mat('#d8c3a5', { roughness: .55 });
    add(car, box(1.9, .12, 3), dark, 0, .36, -.3);                     // lantai
    [-1, 1].forEach(s => {
      add(car, box(.16, .5, 3.3, .07), paint, s * 1.02, .66, .05);      // pintu
      add(car, box(.05, .035, 2.4), trim, s * 1.02, .93, .15);
      add(car, box(.2, .12, .1, .05), paint, s * 1.16, 1.03, -1.0);     // side mirror
      [-1.8, 1.45].forEach(z => {
        add(car, new THREE.CylinderGeometry(.34, .34, .24, 28), mat('#151515'), s * .98, .34, z).rotation.z = Math.PI / 2;
        add(car, new THREE.CylinderGeometry(.17, .17, .25, 24), trim, s * .98, .34, z).rotation.z = Math.PI / 2;
      });
      add(car, box(.52, .85, .16, .08), leather, s * .45, .72, .84).rotation.x = .08;   // kerusi
      add(car, box(.52, .14, .55, .06), leather, s * .45, .5, .5);
      add(car, tube([[s * 1.0, .93, -1.2], [s * .93, 1.35, -1.0], [s * .84, 1.68, -.82]], .035), trim);
    });
    add(car, tube([[-.84, 1.68, -.82], [0, 1.72, -.82], [.84, 1.68, -.82]], .035), trim);  // atas cermin depan
    add(car, box(2.02, .3, .38, .1), dark, 0, .8, -1.0);                // dashboard
    add(car, box(2.04, .06, .46), mat('#3a3d43', { roughness: .9 }), 0, .96, -1.02);
    add(car, box(1.96, .025, .02), mat('#c99a4a', { metalness: .7, roughness: .3 }), 0, .87, -.8);
    [-.86, -.14, .14, .86].forEach(x => add(car, box(.14, .055, .03), trim, x, .8, -.8));
    add(car, box(.3, .22, .8, .06), dark, 0, .52, -.45);                // konsol tengah
    add(car, new THREE.SphereGeometry(.05, 16, 12), trim, 0, .7, -.45);
    add(car, box(1.96, .34, 1.45, .14), paint, 0, .72, -1.93);          // bonet depan
    add(car, box(2.0, .52, .95, .18), paint, 0, .68, 1.52);             // bonet belakang
    add(car, box(2.06, .1, .12, .05), trim, 0, .46, 2.04);              // bumper
    [-.78, .78].forEach(x => add(car, box(.16, .2, .05, .05), mat('#b3202c', { emissive: '#5a0a10' }), x, .73, 2.0));
    face(car, .9, .34, canvasTex(900, 340, (g, w, h) => {
      g.fillStyle = '#fbf6ec'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#a83254'; g.lineWidth = 8; g.strokeRect(18, 18, w - 36, h - 36);
      text(g, 'Just Married', w / 2, 135, "130px 'Pinyon Script', cursive", '#2b2b22');
      text(g, `${D.bride.short} & ${D.groom.short}`, w / 2, 260, "54px 'Amarante', Georgia, serif", '#8b1e45');
    }), 0, .72, 2.012);
    return car;
  }

  /* ---------- Jalan kampung: benda berulang supaya nampak kereta bergerak ---------- */
  function buildWorld(scene, lowPower) {
    const flat = (w, l, color, x, y) => { const m = add(scene, new THREE.PlaneGeometry(w, l), mat(color, { roughness: 1 }), x, y, -60); m.rotation.x = -Math.PI / 2; m.castShadow = false; };
    flat(240, 200, '#8fa463', 0, -.02); flat(7, 200, '#55575b', 1.2, 0);
    flat(.12, 200, '#e9e6da', -2.0, .005); flat(.12, 200, '#e9e6da', 4.4, .005);
    for (let i = 0; i < 9; i++) {                                       // bukit jauh
      const h = add(scene, new THREE.SphereGeometry(14, 24, 12), mat(i % 2 ? '#7f9c86' : '#91ab92', { roughness: 1 }), -64 + i * 16, -6, -85 - (i % 3) * 6);
      h.scale.y = .75 + (i % 3) * .2;
    }
    const moving = [], L = 84;
    const place = (obj, z) => { obj.userData.z = z; scene.add(obj); moving.push(obj); };
    for (let z = 0; z < L; z += 4) { const d = new THREE.Group(); add(d, new THREE.BoxGeometry(.12, .01, 1.8), mat('#f3efe2'), 2.9, .01, 0); place(d, z); }
    const palm = () => {
      const t = new THREE.Group();
      add(t, tube([[0, 0, 0], [.1, 1.6, 0], [.35, 3.2, 0]], .09), mat('#8a7457'));
      for (let i = 0; i < 7; i++) {
        const leaf = new THREE.Group(); leaf.position.set(.35, 3.2, 0); leaf.rotation.y = i * .9;
        const b = add(leaf, new THREE.SphereGeometry(.5, 10, 8), mat('#4f7a3a'), .7, -.12, 0);
        b.scale.set(1.7, .08, .36); b.rotation.z = -.35; t.add(leaf);
      }
      return t;
    };
    const bush = () => {
      const t = new THREE.Group();
      [0, 1, 2].forEach(i => add(t, new THREE.IcosahedronGeometry(.45 + i * .08, 1), mat(['#5f8441', '#6f9249', '#557a3d'][i], { flatShading: true }), i * .5 - .5, .35, (i % 2) * .3));
      return t;
    };
    const house = () => {                                               // rumah kampung
      const t = new THREE.Group(), wood = mat('#a5714a');
      [-1, 1].forEach(x => [-.7, .7].forEach(z => add(t, new THREE.BoxGeometry(.15, .7, .15), wood, x, .35, z)));
      add(t, new THREE.BoxGeometry(2.5, 1.2, 1.8), mat('#c7946a'), 0, 1.3, 0);
      const r = add(t, new THREE.ConeGeometry(2, 1, 4), mat('#8d3b32'), 0, 2.4, 0); r.rotation.y = Math.PI / 4; r.scale.z = .75;
      [-.7, .2].forEach(x => add(t, new THREE.BoxGeometry(.4, .5, .05), mat('#f3e3c3'), x, 1.35, .91));
      return t;
    };
    const step = lowPower ? 12 : 7;
    for (let z = 0, i = 0; z < L; z += step, i++) {
      const a = palm(); a.position.x = -4.2 - (i % 3); place(a, z);
      const b = i % 2 ? palm() : bush(); b.position.x = 6.4 + (i % 3) * .8; place(b, z + 3);
      const c = bush(); c.position.x = -3.1; place(c, z + 4);
    }
    [[-9, 10], [12, 38], [-11, 60]].forEach(([x, z]) => { const h = house(); h.position.x = x; h.rotation.y = x < 0 ? .7 : -.7; place(h, z); });
    return travel => moving.forEach(o => { o.position.z = ((o.userData.z + travel) % L) - L + 12; });
  }

  return { buildCar, buildMirror, buildScreen, buildPhone, buildCard, buildSteering, buildCouple, buildWorld, mirrorPhoto, redraw: () => redraws.forEach(f => f()) };
})();
