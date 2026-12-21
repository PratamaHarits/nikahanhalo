/* =========================================================
   KONFIGURASI UNDANGAN
   Edit file ini saja untuk mengganti isi undangan.
   Semua gambar / video / musik taruh di folder /assets
   ========================================================= */
const CONFIG = {
  /* ---------- Umum ---------- */
  timezone: "Asia/Jakarta", // dipakai untuk menampilkan tanggal
  coverLabel: "The Wedding of",
  heroLabel: "Kami Mengundang Bapak/Ibu/Saudara/i",
  tagline: "Two hearts, one beautiful story",

  /* ---------- Data Mempelai ---------- */
  bride: {
    nickname: "Loli",
    role: "Mempelai Wanita",
    fullName: "Loli Pratiwi, S.T",
    parents: "Putri Bungsu dari Bapak Erwan Efendi & Ibu Idrawati",
    photo: "assets/images/bride.jpeg",
    instagram: "@loliprtw",
  },
  groom: {
    nickname: "Harits",
    role: "Mempelai Pria",
    fullName: "Muhammad Harits Pratama, S.Kom, M.Kom",
    parents: "Putra Tunggal dari Bapak Ramadhanus & Ibu Suciati Sulaiman",
    photo: "assets/images/groom.jpeg",
    instagram: "@pratama_rits",
  },

  /* ---------- Cover (halaman amplop) ---------- */
  cover: {
    backgroundType: "image", // "image" atau "video"
    image: "assets/images/cover-prewedding.jpeg",
    video: "assets/video/cover.mp4",
    letterPhoto: "assets/images/cover-prewedding.jpeg", // foto di dalam surat
  },

  /* ---------- Foto Hero (3 foto di bagian atas) ---------- */
  // Kosongkan "" untuk memakai foto mempelai / cover otomatis
  heroPhotos: {
    left: "assets/images/bride.jpeg",
    center: "assets/images/cover-prewedding.jpeg",
    right: "assets/images/groom.jpeg",
  },
  closingPhoto: "assets/images/gallery-1.jpg", // latar penutup

  heroQuote:
    "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.",
  heroQuoteSource: "QS. Ar-Rum : 21",

  /* ---------- Tanggal Acara ---------- */
  // Format ISO + zona waktu. WIB = +07:00, WITA = +08:00, WIT = +09:00
  weddingDate: "2027-07-04T08:00:00+07:00",
  weddingEnd: "2027-07-04T16:00:00+07:00", // untuk tombol "Simpan ke Kalender"

  /* ---------- Rangkaian Acara ---------- */
  events: [
    {
      title: "Akad Nikah",
      dateText: "Minggu, 04 Juli 2027",
      timeText: "08.00 WIB - 10.00 WIB",
      place: "Gedung UIN Lubuk Lintah Padang",
      address:
        "Jl. Prof. Mahmud Yunus Lubuk Lintah, Anduring, Kec. Kuranji, Kota Padang, Sumatera Barat",
      mapUrl: "https://maps.app.goo.gl/QR9fQMayJVJ9EM9P9",
    },
    {
      title: "Resepsi Pernikahan",
      dateText: "Minggu, 04 Juli 2027",
      timeText: "11.00 WIB - 16.00 WIB",
      place: "Gedung UIN Lubuk Lintah Padang",
      address:
        "Jl. Prof. Mahmud Yunus Lubuk Lintah, Anduring, Kec. Kuranji, Kota Padang, Sumatera Barat",
      mapUrl: "https://maps.app.goo.gl/QR9fQMayJVJ9EM9P9",
    },
  ],

  /* ---------- Kisah Cinta (photo opsional) ---------- */
  story: [
    {
      year: "2025",
      title: "Titik Temu",
      photo: "assets/images/gallery-2.JPG",
      text: "Setiap buku memiliki lembar pertama, dan lembar pertama buku kami tertulis pada tahun 2025. Dengan harapan memulai perjalanan baru, takdir mempertemukan kami di sebuah stasiun kereta. Siapa sangka, di tengah riuh langkah penumpang dan kereta yang datang silih berganti, tersimpan sebuah pertemuan yang kelak menjadi titik temu dua hati.",
    },
    {
      year: "2026",
      title: "Niat yang Baik",
      photo: "assets/images/gallery-3.jpeg",
      text: "Di hangatnya suasana Idulfitri, kami memantapkan hati untuk melangkah ke arah yang lebih pasti. Dengan bekal ridha Allah SWT dan niat yang tulus, kami memberanikan diri bersilaturahmi kepada kedua orang tua. Alhamdulillah, niat baik itu disambut dengan baik, dan terjalinlah silaturahmi yang lebih luas antara dua keluarga.",
    },
    {
      year: "2027",
      title: "Dua Keluarga Bertemu",
      photo: "assets/images/gallery-4.jpeg",
      text: "Pada Sabtu, 9 Januari 2027, keluarga besar kami berkumpul dengan satu maksud dan tujuan. Bukan sekadar pertemuan dua keluarga, melainkan penyatuan doa, harapan, dan restu untuk mengiringi langkah kami menuju ikatan yang lebih sakral.",
    },
    {
      year: "2027",
      title: "Separuh Agama",
      photo: "assets/images/gallery-5.JPG",
      text: "Dua perjalanan yang dahulu berjalan sendiri, kini memilih melangkah seiring dalam satu tujuan dan satu doa. Hari ini bukan akhir sebuah kisah cinta, melainkan awal janji untuk saling menjaga, mengasihi, dan menyempurnakan separuh agama.",
    },
  ],

  /* ---------- Galeri ----------
     Jumlah foto paling rapi jika kelipatan 6 (6, 12, 18 ...) */
  gallery: [
    "assets/images/gallery-1.jpg",
    "assets/images/gallery-2.JPG",
    "assets/images/gallery-3.jpeg",
    "assets/images/gallery-4.jpeg",
    "assets/images/gallery-5.JPG",
    "assets/images/gallery-6.JPG",
  ],

  /* ---------- Video Prewedding (opsional) ---------- */
  video: {
    enabled: true,
    type: "local", // "local" atau "youtube"
    src: "assets/video/fotoboth-selfietime-desember-2026.mp4",
    poster: "assets/images/video-poster.jpg",
    youtubeId: "",
  },

  /* ---------- Musik Latar ---------- */
  music: {
    enabled: true,
    src: "assets/music/Nothings-Gonna-Change-My-Love-for-You-George-Benson-saxophone-cover.mp3",
    volume: 0.6,
  },

  /* ---------- Amplop Digital / Hadiah ---------- */
  gift: {
    enabled: true,
    accounts: [
      { bank: "NAGARI", number: "1234567890", name: "Loli Pratiwi" },
      { bank: "NAGARI", number: "1234567891", name: "Muhammad Harits Pratama" },
    ],
    address:
      "Jalan Alai Timur No. 23a, RT.1/RW.9, Alai Parak Kopi, Padang Utara, Kota Padang, Sumatera Barat",
  },

  /* ---------- RSVP & Buku Tamu (Supabase) ----------
     invitationId: isi nama unik per undangan agar ucapan tidak tercampur
     dengan undangan lain yang memakai database yang sama.
     Jika diisi, tabel harus punya kolom invitation_id (lihat README.md). */
  supabase: {
    url: "https://ysbzttvvlgxbpdwtyiny.supabase.co",
    key: "sb_publishable_JKEtIHVZQqx_92KP2QaxeA_N11olR1p",
    table: "konfirmasi_kehadiran",
    invitationId: "",
    limit: 100,
  },

  /* ---------- Penutup ---------- */
  closing:
    "Merupakan kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai. Terima kasih atas segala doa dan kehadirannya.",
  hashtag: "#nikahanhalo",
};
