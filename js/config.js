/* =========================================================
   KONFIGURASI UNDANGAN
   Edit file ini saja untuk mengganti isi undangan.
   Semua gambar / video / musik taruh di folder /assets
   ========================================================= */
const CONFIG = {
  /* ---------- Tulisan pembuka (kosongkan "" untuk memakai bawaan) ---------- */
  coverLabel: "Undangan Baralek",
  heroLabel: "Kami Mangundang Anda",
  proverb:
    "Adat basandi syarak, syarak basandi Kitabullah. Syarak mangato, adat mamakai.",

  /* ---------- Data Mempelai ---------- */
  bride: {
    nickname: "Loli",
    role: "Anak Daro",
    fullName: "Loli Pratiwi, S.T",
    parents: "Putri Bungsu dari Bapak Erwan Efendi & Ibu Idrawati",
    photo: "assets/images/bride.jpeg",
    instagram: "@loliprtw",
  },
  groom: {
    nickname: "Harits",
    role: "Marapulai",
    fullName: "Muhammad Harits Pratama, S.Kom, M.Kom",
    parents: "Putra Tunggal dari Bapak Ramadhanus & Ibu Suciati Sulaiman",
    photo: "assets/images/groom.jpeg",
    instagram: "@pratama_rits",
  },

  /* ---------- Cover & Hero ---------- */
  cover: {
    // Pilih "image" atau "video" untuk latar halaman pembuka
    backgroundType: "image",
    image: "assets/images/cover-prewedding.jpeg",
    video: "assets/video/cover.mp4",
  },
  heroQuote:
    "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.",
  heroQuoteSource: "QS. Ar-Rum : 21",

  /* ---------- Tanggal Acara ---------- */
  // Format: "YYYY-MM-DDTHH:MM:SS" (waktu setempat)
  weddingDate: "2027-07-04T08:00:00",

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
      title: "Baralek (Resepsi)",
      dateText: "Minggu, 04 Juli 2027",
      timeText: "11.00 WIB - 16.00 WIB",
      place: "Gedung UIN Lubuk Lintah Padang",
      address:
        "Jl. Prof. Mahmud Yunus Lubuk Lintah, Anduring, Kec. Kuranji, Kota Padang, Sumatera Barat",
      mapUrl: "https://maps.app.goo.gl/QR9fQMayJVJ9EM9P9",
    },
  ],

  /* ---------- Kisah Cinta ---------- */
  story: [
    {
      year: "2025",
      title: "Titik Temu",
      text: "Setiap buku memiliki lembar, dan lembaran pertama di buku ini tertulis pada tahun 2025. Di Kota ini kota yang kental akan adat budanyanya, dengan harapan menyambung hidup dan memulai perjalanan baru, takdir mempertemukan kami di sebuah stasiun kereta. Siapa sangka, di riuh langkah penumpang dan kereta yang datang silih berganti, tersirat sebuah pertemuan yang kelak menjadi titik temu dua hati. Sebuah perjumpaan sederhana yang tanpa kami sadari, menjadi awal dari cerita yang begitu istimewa.",
    },
    {
      year: "2026",
      title: "Niat yang Baik",
      text: "Dalam hangatnya suasana Idulfitri, konon katanya adalah hari yang penuh keberkahan dan kebahagiaan, kami memantapkan hati untuk melangkah ke arah yang lebih pasti. Dengan bekal ridha Allah SWT dan niat yang tulus, kami memberanikan diri untuk bersilaturahmi kepada kedua orang tua. Alhamdulillah, niat yang baik juga diterima dengan baik. Dari pertemuan ini, terjalinlah silaturahmi yang lebih luas, mempertemukan dua keluarga dalam doa, harapan, dan restu untuk perjalanan kami selanjutnya.",
    },
    {
      year: "2027",
      title: "Syarak Mangato, Adat Mamakai",
      text: "Adat basandi syarak, syarak basandi Kitabullah. Syarak mangato, adat mamakai. Falsafah luhur Minang inilah yang kami pegang dalam  niat baik kami. Pada hari Sabtu, tepatnya pada tanggal 9 Januari 2027, sebuah hari yang kelak akan selalu kami kenang, keluarga besar kami berkumpul dengan maksud dan tujuan yang sama. Bukan sekadar pertemuan dua keluarga, melainkan penyatuan doa, harapan, serta restu untuk mengiringi langkah kami menuju ikatan yang lebih sakral. Karena bagi kami, cinta bukan hanya tentang dua hati, tetapi juga tentang restu dan doa dari keluarga.",
    },
    {
      year: "2027",
      title: "Separuh Agama",
      text: "Buku ini tidak akan kami tutup, justru pada hari ini kami menuliskan kisah bersama pada lembar buku kami. Dua perjalanan yang dahulu berjalan sendiri, kini memilih untuk melangkah seiring, dalam satu tujuan dan satu doa. Di hari yang penuh kebahagiaan ini, dan dengan segala kerendahan hati, kami memohon ridha Allah SWT agar senantiasa melimpahkan keberkahan dalam perjalanan kami. Sebab hari ini bukanlah akhir dari sebuah kisah cinta, melainkan awal dari janji untuk saling menjaga, mengasihi, dan menyempurnakan separuh agama.",
    },
  ],

  /* ---------- Galeri (tambah / hapus sesuai kebutuhan) ---------- */
  galleryAutoplay: true, // true = foto berganti otomatis
  galleryInterval: 4000, // jeda tiap foto (milidetik)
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
    // Pakai salah satu: file lokal atau YouTube
    type: "local", // "local" atau "youtube"
    src: "assets/video/fotoboth-selfietime-desember-2026.mp4", // jika type = "local"
    poster: "assets/images/video-poster.jpg",
    youtubeId: "", // jika type = "youtube", isi ID video, contoh: "dQw4w9WgXcQ"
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

  /* ---------- RSVP via WhatsApp ---------- */
  rsvp: {
    // Nomor tujuan tanpa tanda +, diawali 62
    whatsappNumber: "6281234567890",
  },

  /* ---------- Penutup ---------- */
  closing:
    "Dengan hormat, kami mangundang Bapak/Ibu/Saudara/i untuak hadir pado acara baralek kami. Kehadiran jo doa restu Bapak/Ibu/Saudara/i adolah kebahagiaan bagi kami. Tarimo kasih.",
  hashtag: "#NikahanHalo",
};
