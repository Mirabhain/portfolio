/* Scroll: dalam kereta -> naik ke atas -> belakang kereta yang sedang bergerak. */
window.WeddingScroll = (() => {
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => t * t * (3 - 2 * t);
  const journey = document.getElementById('journey');
  return {
    /* 0 = atas halaman, 1 = hujung perjalanan */
    progress: () => clamp(-journey.getBoundingClientRect().top / Math.max(1, journey.offsetHeight - innerHeight)),
    camera(p, portrait, camera) {
      // Ubah nombor di sini untuk tukar sudut kamera: [x, y, z]
      const inside = portrait ? { pos: [0, 1.42, .72], look: [0, 1.06, -.9] } : { pos: [0, 1.4, .42], look: [0, 1.12, -.9] };
      const over = { pos: [0, 2.9, 2.2], look: [0, 1, -1.2] };
      const rear = portrait ? { pos: [0, 2.7, 7.6], look: [0, .9, -1] } : { pos: [1.1, 2.1, 5.6], look: [0, .85, -.6] };
      const a = ease(clamp((p - .08) / .27)), b = ease(clamp((p - .35) / .3));
      const mix = k => inside[k].map((v, i) => (v + (over[k][i] - v) * a) * (1 - b) + rear[k][i] * b);
      camera.position.set(...mix('pos')); camera.lookAt(...mix('look'));
    }
  };
})();
