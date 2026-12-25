/* Mira Banafee Portfolio: vanilla JS, no dependencies. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  $('#yr').textContent = new Date().getFullYear();

  /* ---------- Lightbox Gallery ---------- */
  const box = $('#lightbox');

  const openBox = sources => {
    const gallery = box.querySelector('.lightbox-gallery');
    gallery.innerHTML = '';

    const images = Array.isArray(sources) ? sources : [sources];

    images.forEach((src, index) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Image ${index + 1}`;
      gallery.append(img);
    });

    box.showModal();
  };

  box.addEventListener('click', e => {
    if (e.target === box) box.close();
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  const observeReveals = root =>
    $$('.reveal, .reveal-stagger', root).forEach(el => io.observe(el));

  observeReveals(document);

  /* ---------- Header: hide on scroll down, highlight current section ---------- */
  const header = $('.top');
  let lastY = scrollY;

  addEventListener('scroll', () => {
    const y = scrollY;
    header.classList.toggle('hide', y > lastY && y > 260);
    lastY = y;
  }, { passive: true });

  const links = $$('.menu a');

  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;

      links.forEach(a =>
        a.classList.toggle(
          'on',
          a.getAttribute('href') === '#' + e.target.id
        )
      );
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  $$('main section[id]').forEach(s => secIO.observe(s));

  /* ---------- Hero: portrait tilt + rose parallax ---------- */
  const hero = $('#hero');
  const portrait = $('.portrait');
  const rose = $('.rose');

  if (!reduce && matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;

      portrait.style.transform =
        `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    });

    hero.addEventListener('pointerleave', () => {
      portrait.style.transform = '';
    });
  }

  let ticking = false;

  addEventListener('scroll', () => {
    if (ticking || reduce) return;

    ticking = true;

    requestAnimationFrame(() => {
      const y = Math.min(scrollY, innerHeight);

      rose.style.transform = `translateY(${y * 0.18}px)`;
      portrait.style.marginTop = `${y * -0.06}px`;

      ticking = false;
    });
  }, { passive: true });

  /* ---------- 3D Works carousel (drag / arrows / keys) ---------- */
  const works = [
    'freepalestine',
    '1',
    '2',
    '3',
    'tenten2-3',
    'tenten3',
    'tenten6-2',
    'merdeka'
    
  ];

  const ring = $('#ring');
  const carousel = $('#carousel');

  const N = works.length;
  const step = 360 / N;

  let radius = 330;
  let target = 0;
  let current = 0;
  let dragging = false;
  let moved = 0;
  let startX = 0;
  let startT = 0;

  const items = works.map((name, i) => {
    const d = document.createElement('div');

    d.className = 'item';
    d.innerHTML =
      `<img src="img/${name}.png" alt="Work ${i + 1}" draggable="false">`;

    d.dataset.src = `img/${name}.png`;

    ring.append(d);

    return d;
  });

  const layout = () => {
    const small = innerWidth < 560;

    radius = small ? 250 : innerWidth < 900 ? 300 : 340;

    items.forEach((d, i) => {
      d.style.transform =
        `rotateY(${i * step}deg) translateZ(${radius}px)`;
    });
  };

  layout();
  addEventListener('resize', layout);

  const mod = (a, m) => ((a % m) + m) % m;

  const activeIndex = () =>
    mod(Math.round(target / step), N);

  const updateCount = () => {
    $('#cCount').textContent = `${activeIndex() + 1} / ${N}`;
  };

  const goTo = k => {
    target = (Math.round(target / step) + k) * step;
    updateCount();
  };

  const snap = () => {
    const k = Math.round(target / step);
    target = k * step;
    updateCount();
  };

  const frame = () => {
    current += (target - current) * (reduce ? 1 : 0.09);

    if (Math.abs(target - current) < 0.01) {
      current = target;
    }

    ring.style.transform = `rotateY(${-current}deg)`;

    items.forEach((d, i) => {
      let rel = mod(i * step - current + 180, 360) - 180;
      const f = Math.cos(rel * Math.PI / 180);

      d.style.opacity =
        (0.3 + 0.7 * Math.max(0, f)).toFixed(3);
    });

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
  updateCount();

  $('#cPrev').onclick = () => goTo(-1);
  $('#cNext').onclick = () => goTo(1);

  carousel.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') {
      goTo(-1);
      e.preventDefault();
    }

    if (e.key === 'ArrowRight') {
      goTo(1);
      e.preventDefault();
    }
  });

  carousel.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;

    dragging = true;
    moved = 0;
    startX = e.clientX;
    startT = target;

    carousel.setPointerCapture(e.pointerId);
  });

  carousel.addEventListener('pointermove', e => {
    if (!dragging) return;

    const dx = e.clientX - startX;

    moved = Math.max(moved, Math.abs(dx));
    target = startT - dx * 0.25;
    current = target;

    updateCount();
  });

  const endDrag = e => {
    if (!dragging) return;

    dragging = false;

    if (moved < 6) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const item = el && el.closest && el.closest('.item');

      if (item) {
        const idx = items.indexOf(item);
        const front = mod(Math.round(target / step), N);

        if (idx === front) {
          openBox(item.dataset.src);
        } else {
          target =
            (Math.round(target / step) +
            mod(idx - front + N / 2, N) - N / 2) * step;

          updateCount();
        }

        return;
      }
    }

    snap();
  };

  carousel.addEventListener('pointerup', endDrag);

  carousel.addEventListener('pointercancel', () => {
    dragging = false;
    snap();
  });

  /* ---------- Design grid with category tabs ---------- */
  const grid = $('#grid');

  const renderGrid = (set, n, label) => {
    grid.innerHTML = '';

    for (let i = 1; i <= n; i++) {
      const src = `img/${set}${i}.jpg`;

      const c = document.createElement('button');
      c.className = 'card';

      c.innerHTML = `
        <img src="${src}" alt="${label} ${i}" loading="lazy">
        <span>${label} ${i}</span>
      `;

      c.onclick = () => openBox(src);

      if (!reduce) {
        c.onpointermove = e => {
          const r = c.getBoundingClientRect();

          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;

          c.style.transform =
            `rotateY(${x * 20}deg) rotateX(${-y * 20}deg) translateY(-6px)`;
        };

        c.onpointerleave = () => {
          c.style.transform = '';
        };
      }

      grid.append(c);
    }
  };

  $$('.tab').forEach(t => {
    t.addEventListener('click', () => {
      $$('.tab').forEach(x =>
        x.classList.toggle('on', x === t)
      );

      renderGrid(
        t.dataset.set,
        +t.dataset.n,
        t.dataset.label
      );
    });
  });

  const first = $('.tab.on');

  renderGrid(
    first.dataset.set,
    +first.dataset.n,
    first.dataset.label
  );

  /* ---------- Experience grid: multiple images per product ---------- */

  const exp = $('#experienceGrid');


const experienceProducts = [
  {
    title: 'Product 1',
    cover: 'img/tenten1.png',
    images: [
      'img/tenten1.png',
      'img/tenten1-2.png',
      'img/tenten1-3.png'
    ]
  },
  {
    title: 'Product 2',
    cover: 'img/tenten2.png',
    images: [
      'img/tenten2.png',
      'img/tenten2-2.png',
      'img/tenten2-3.png',
      'img/tenten2-4.png',
      'img/tenten2-5.png',
      'img/tenten2-6.png',
      'img/tenten2-7.png'
    ]
  },
  {
    title: 'Product 3',
    cover: 'img/tenten3.png',
    images: [
      'img/tenten3.png',
      'img/tenten3-2.png',
      'img/tenten3-3.png',
      'img/tenten3-4.png'
    ]
  },
  {
    title: 'Product 4',
    cover: 'img/tenten4.png',
    images: [
      'img/tenten4.png',
      'img/tenten4-2.png',
      'img/tenten4-3.png',
      'img/tenten4-4.png'
    ]
  },
  {
    title: 'Product 5',
    cover: 'img/tenten5.png',
    images: [
      'img/tenten5.png',
      'img/tenten5-2.png',
      'img/tenten5-3.png',
      'img/tenten5-4.png',
      'img/tenten5-5.png'
    ]
  },
  {
    title: 'Product 6',
    cover: 'img/tenten6.png',
    images: [
      'img/tenten6.png',
      'img/tenten6-2.png',
      'img/tenten6-3.png',
      'img/tenten6-4.png'
    ]
  },
  {
    title: 'Product 7',
    cover: 'img/tenten7.png',
      images: [
      'img/tenten7.png',
      'img/tenten7-2.png',
      'img/tenten7-3.png',
      'img/tenten7-4.png'
    ]
  }
];


  /* ---------- Experience carousel controls ---------- */

  const expPrev = $('#expPrev');
  const expNext = $('#expNext');

  expPrev.addEventListener('click', () => {
  exp.scrollBy({
    left: -exp.clientWidth * 0.8,
    behavior: 'smooth'
  });
  });

  expNext.addEventListener('click', () => {
  exp.scrollBy({
    left: exp.clientWidth * 0.8,
    behavior: 'smooth'
  });
  });

  experienceProducts.forEach(product => {
      
    const c = document.createElement('button');

    c.className = 'card';

    c.innerHTML = `
      <img src="${product.cover}"
           alt="${product.title}"
           loading="lazy">

      <span>
        ${product.title} · ${product.images.length} images
      </span>
    `;

    c.onclick = () => openBox(product.images);

    exp.append(c);
  });

  /* ---------- Slides: 3D deck ---------- */
  const deck = $('#deck');
  const no = $('#no');

  const demoHTML = [
    `
      <div class="demo demo-title">
        <p>Golden Scroll Studio</p>
        <h4>Service Resume</h4>
      </div>
    `,

    `
      <div class="demo demo-photo">
        <img src="img/resumeposter.jpg" alt="">
        <div class="txt">
          <h4>Price Listings</h4>
          <p>
            Professional resume design to help your skills
            and experience stand out.
          </p>
        </div>
      </div>
    `,

    `
      <div class="demo demo-stats">
        <p>Let's Connect</p>
        <h4>Find Me Online</h4>

        <div class="kpis">
          <div class="kpi">
            <img src="img/qr.jfif" alt="Contact QR Code">
          </div>
        </div>
      </div>
    `
  ];

  const slides = [];

  const addSlide = el => {
    el.classList.add('slide');
    deck.append(el);
    slides.push(el);
  };

  let now = 0;

  const show = k => {
    if (!slides.length) return;

    const n = slides.length;
    const next = (k + n) % n;

    slides.forEach((s, i) => {
      s.classList.remove('prev');
      s.classList.toggle('on', i === next);

      if (i !== next && i === now) {
        s.classList.add('prev');
      }
    });

    now = next;
    no.textContent = `${now + 1} / ${n}`;
  };

  const probe = i => new Promise(res => {
    const im = new Image();

    im.alt = `Slide ${i}`;

    im.onload = () => res(im);
    im.onerror = () => res(null);

    im.src = `slides/slide${i}.jpg`;
  });

  (async () => {
    let i = 1;
    let found = 0;

    for (;;) {
      const im = await probe(i);

      if (!im) break;

      addSlide(im);
      found++;
      i++;

      if (i > 60) break;
    }

    if (!found) {
      deck.innerHTML = '';

      $('#cap').textContent =
        'Sample slides for illustration. My real slides replace these.';

      demoHTML.forEach(html => {
        const w = document.createElement('div');

        w.innerHTML = html;
        addSlide(w.firstElementChild);
      });
    }

    show(0);
  })();

  $('#prev').onclick = () => show(now - 1);
  $('#next').onclick = () => show(now + 1);

  let deckVisible = false;

  new IntersectionObserver(es => {
    deckVisible = es[0].isIntersecting;
  }, { threshold: 0.4 }).observe(deck);

  addEventListener('keydown', e => {
    if (!deckVisible) return;

    if (e.key === 'ArrowLeft') show(now - 1);
    if (e.key === 'ArrowRight') show(now + 1);
  });

  /* ---------- Swipe on the deck ---------- */
  let sx = null;

  deck.addEventListener('pointerdown', e => {
    sx = e.clientX;
  });

  deck.addEventListener('pointerup', e => {
    if (sx === null) return;

    const dx = e.clientX - sx;
    sx = null;

    if (Math.abs(dx) > 50) {
      show(now + (dx < 0 ? 1 : -1));
    }
  });

  /* ---------- Contact button ---------- */
  // Mailto link is handled by HTML.

})();
