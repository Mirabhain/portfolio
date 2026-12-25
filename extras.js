/* Rose petal jatuh + butang lagu (piring hitam). Letak selepas script.js. */
(() => {
  const SONG = 'music/lagu.mp3';   // tukar kalau nama file lagu lain

  const css = document.createElement('style');
  css.textContent = `
    .petals{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:40}
    .petal{position:absolute;top:-60px;animation:fall linear infinite}
    .petal img{display:block;width:100%;animation:flutter ease-in-out infinite alternate}
    @keyframes fall{to{transform:translate3d(var(--drift),calc(100vh + 120px),0)}}
    @keyframes flutter{from{transform:rotate(-40deg) rotateY(0)}to{transform:rotate(60deg) rotateY(70deg)}}
    .vinyl{position:fixed;right:20px;bottom:20px;width:76px;height:76px;padding:0;border:0;
      border-radius:50%;background:none;cursor:pointer;z-index:50;filter:drop-shadow(0 6px 12px rgba(0,0,0,.3))}
    .vinyl img{display:block;width:100%;border-radius:50%;animation:spin 5s linear infinite paused}
    .vinyl.playing img{animation-play-state:running}
    .vinyl span{position:absolute;right:0;bottom:0;width:26px;height:26px;border-radius:50%;
      background:#8b1e24;color:#fff;font:13px/26px sans-serif;text-align:center}
    @keyframes spin{to{transform:rotate(360deg)}}
    @media (prefers-reduced-motion:reduce){.petals{display:none}.vinyl img{animation:none}}
  `;
  document.head.append(css);

  /* ---------- Petal ---------- */
  const layer = document.createElement('div');
  layer.className = 'petals';
  layer.setAttribute('aria-hidden', 'true');
  const rand = (a, b) => a + Math.random() * (b - a);
  const total = innerWidth < 560 ? 10 : 18;   // bilangan petal
  for (let i = 0; i < total; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    const time = rand(9, 18);                 // saat untuk jatuh
    p.style.cssText = `left:${rand(0, 100)}%;width:${rand(18, 36)}px;` +
      `animation-duration:${time}s;animation-delay:${-rand(0, time)}s;--drift:${rand(-160, 160)}px`;
    p.innerHTML = `<img src="img/petal.png" alt="" style="animation-duration:${rand(2, 5)}s">`;
    layer.append(p);
  }
  document.body.append(layer);

  /* ---------- Lagu ---------- */
  const audio = new Audio(SONG);
  audio.loop = true;
  audio.volume = 0.5;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'vinyl';
  btn.innerHTML = `<img src="img/vinyl.png" alt=""><span>▶</span>`;
  const icon = btn.querySelector('span');
  const set = on => {
    btn.classList.toggle('playing', on);
    icon.textContent = on ? '❚❚' : '▶';
    btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  };
  set(false);
  btn.onclick = () => {
    if (audio.paused) audio.play().catch(() => alert('Lagu tak jumpa. Check file ' + SONG));
    else audio.pause();
  };
  audio.addEventListener('play', () => set(true));
  audio.addEventListener('pause', () => set(false));
  document.body.append(btn);
})();
