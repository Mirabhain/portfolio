/* Tindakan bila objek disentuh + kandungan halaman (dialog). */
window.WeddingUI = (() => {
  const D = window.WEDDING;
  const $ = s => document.querySelector(s);
  const el = (tag, textContent, cls) => { const e = document.createElement(tag); e.textContent = textContent; if (cls) e.className = cls; return e; };

  /* Isi maklumat daripada wedding-data.js */
  const names = `${D.bride.short} & ${D.groom.short}`;
  document.title = `Walimatulurus ${names}`;
  const values = {
    names, brideFull: D.bride.full, groomFull: D.groom.full, brideParents: D.bride.parents, groomParents: D.groom.parents,
    intro: D.intro, date: D.dateText, time: D.timeText, venue: D.venue, address: D.address, deadline: D.rsvp.deadline
  };
  document.querySelectorAll('[data-f]').forEach(n => { n.textContent = values[n.dataset.f]; });
  D.ceremony.forEach(([t, what]) => $('#ceremony').append(el('dt', t), el('dd', what)));
  D.photos.couple.forEach(src => { const i = document.createElement('img'); i.src = src; i.alt = names; $('#photos').append(i); });
  document.querySelectorAll('.maps-link').forEach(a => { a.href = D.mapsUrl; });
  for (let i = 1; i <= D.rsvp.maxGuests; i++) $('#guests').append(el('option', i));

  const tick = () => {
    let s = Math.max(0, Math.floor((new Date(D.date) - Date.now()) / 1000));
    const parts = [[86400, 'hari'], [3600, 'jam'], [60, 'minit'], [1, 'saat']];
    $('#countdown').replaceChildren(...parts.map(([n, label]) => {
      const b = el('div', ''); b.append(el('b', Math.floor(s / n)), el('small', label)); s %= n; return b;
    }));
  };
  tick(); setInterval(tick, 1000);

  const open = id => {
    const d = $('#dlg-' + id);
    if (!d || d.open) return;
    if (id === 'mirror') $('#mirrorImg').src = WeddingScene.mirrorPhoto();
    d.showModal(); d.scrollTop = 0;
  };
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => open(b.dataset.open)));
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('.close')) d.close();
  }));

  /* ---------- RSVP ---------- */
  $('#attend').addEventListener('change', e => { $('#guestRow').hidden = e.target.value !== 'Hadir'; });
  $('#rsvpForm').addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (data.attend !== 'Hadir') data.guests = 0;
    const msg = $('#rsvpMsg'), { whatsapp, endpoint } = D.rsvp;
    const summary = `RSVP ${names}\nNama: ${data.name}\nKehadiran: ${data.attend}\nBilangan: ${data.guests}`;
    if (endpoint) {
      msg.textContent = 'Menghantar...';
      try {
        // no-cors: sesuai untuk Google Apps Script; respons tidak boleh dibaca
        await fetch(endpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
        msg.textContent = 'Terima kasih, jawapan anda telah dihantar.';
      } catch { msg.textContent = 'Tidak berjaya dihantar. Sila cuba lagi.'; }
    } else if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener');
      msg.textContent = 'Tekan "Send" di WhatsApp untuk hantar jawapan anda.';
    } else {
      msg.textContent = 'Mod demo: jawapan ini belum dihantar kepada sesiapa.';
    }
  });

  /* ---------- Lagu (hanya jika ada) ---------- */
  if (D.music) {
    const audio = new Audio(D.music), btn = $('#music');
    audio.loop = true; btn.hidden = false;
    btn.onclick = () => (audio.paused ? audio.play().catch(() => { btn.textContent = 'Lagu tiada'; }) : audio.pause());
    audio.onplay = () => { btn.textContent = '❚❚ Lagu'; };
    audio.onpause = () => { btn.textContent = '♪ Lagu'; };
  }
  return { open };
})();
