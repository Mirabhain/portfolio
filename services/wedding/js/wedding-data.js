/* SEMUA maklumat majlis ada di sini. Edit fail ni sahaja; logik tak perlu disentuh. */
window.WEDDING = {
  bride: { short: 'Siti', full: 'Siti Nurul Amirah', parents: 'Encik Ahmad & Puan Aminah (contoh)' },
  groom: { short: 'Amir', full: 'Muhammad Amir', parents: 'Encik Razak & Puan Rohana (contoh)' },

  date: '2027-06-12T11:00:00+08:00',          // tarikh + masa untuk countdown
  dateText: 'Sabtu, 12 Jun 2027',
  timeText: '11.00 pagi - 4.00 petang',
  venue: 'Dewan Seri Contoh',
  address: 'Jalan Contoh, 25000 Kuantan, Pahang',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kuantan+Pahang',

  intro: 'Dengan penuh kesyukuran, kami menjemput anda meraikan permulaan perjalanan kami sebagai suami isteri.',
  ceremony: [
    ['11.00 pagi', 'Kehadiran tetamu'],
    ['12.30 tengah hari', 'Ketibaan pengantin'],
    ['4.00 petang', 'Majlis bersurai']
  ],

  rsvp: {
    deadline: 'Sila jawab sebelum 29 Mei 2027',
    maxGuests: 5,
    whatsapp: '',   // cth '60123456789' : jawapan dihantar melalui WhatsApp
    endpoint: ''    // ATAU URL Google Apps Script / server untuk simpan jawapan
  },

  music: '',        // cth 'assets/music/lagu.mp3' (kosong = tiada butang lagu)
  photos: {
    mirror: '',     // cth 'assets/images/mirror.jpg' (nisbah 3:1) ganti lukisan sementara
    couple: []      // cth ['assets/images/1.jpg','assets/images/2.jpg']
  },

  carColor: '#8fb4d6'
};
