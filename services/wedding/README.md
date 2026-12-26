# Kad jemputan 3D (perkhidmatan bawah portfolio Mira Banafee)

## Pasang
Salin folder `services/` ke dalam folder portfolio (sebelah index.html). Fail portfolio tidak diubah.

## Buka
- Di komputer: double-click `services/wedding/index.html`, atau guna Live Server.
- Online: https://domain-anda/services/wedding/
- Versi ringan (tanpa 3D): tambah `?lite=1`

## Ubah suai
- Maklumat majlis, lagu, gambar, warna kereta: `js/wedding-data.js`
- Kedudukan objek (mobile/desktop): `LAYOUT` dalam `js/main.js`
- Sudut kamera semasa scroll: `js/scroll-animation.js`
- Bentuk objek 3D: fungsi `build*` dalam `js/scene.js`
- Warna halaman: `:root` dalam `css/wedding.css`

## RSVP
Tanpa `rsvp.whatsapp` atau `rsvp.endpoint`, borang dalam mod demo: jawapan tidak disimpan.

## Pautan dari portfolio (pilihan, tambah sendiri bila sedia)
    <a class="btn btn-small" href="services/wedding/">Kad Kahwin 3D</a>

Three.js r160 (lesen MIT) disertakan dalam `js/vendor/`. Font daripada Google Fonts.
