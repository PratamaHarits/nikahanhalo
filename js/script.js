/* =========================================================
   LOGIKA UNDANGAN - biasanya tidak perlu diubah.
   Semua isi diatur lewat js/config.js
   ========================================================= */

/* ---------- Koneksi Supabase ---------- */

const SUPABASE_URL = "https://ysbzttvvlgxbpdwtyiny.supabase.co";

const SUPABASE_KEY = "sb_publishable_JKEtIHVZQqx_92KP2QaxeA_N11olR1p";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

(function () {
  "use strict";
  const C = CONFIG;
  const $ = (id) => document.getElementById(id);
  const setText = (id, val) => {
    const el = $(id);
    if (el) el.textContent = val;
  };
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[m],
    );

  const wedding = new Date(C.weddingDate);
  const dateLong = wedding.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  /* ---------- Nama tamu dari URL: ?to=Nama+Tamu ---------- */
  const guest = new URLSearchParams(location.search).get("to");
  if (guest) setText("guestName", guest);
  const rsvpName = $("rsvpName");
  if (guest && rsvpName) rsvpName.value = guest;

  /* ---------- Isi data dasar ---------- */
  setText("coverBride", C.bride.nickname);
  setText("coverGroom", C.groom.nickname);
  setText("coverDate", dateLong);
  setText("heroDate", dateLong);
  setText("letterDate", dateLong);
  setText(
    "sealText",
    // (C.bride.nickname[0] || "") + "&" + (C.groom.nickname[0] || ""),
    (C.groom.nickname[0] || "") + (C.bride.nickname[0] || ""),
  );
  document
    .querySelectorAll(".brideName")
    .forEach((e) => (e.textContent = C.bride.nickname));
  document
    .querySelectorAll(".groomName")
    .forEach((e) => (e.textContent = C.groom.nickname));
  setText("heroQuote", '"' + C.heroQuote + '"');
  setText("heroQuoteSource", C.heroQuoteSource);
  setText("brideFull", C.bride.fullName);
  setText("groomFull", C.groom.fullName);
  setText("brideParents", C.bride.parents);
  setText("groomParents", C.groom.parents);
  $("bridePhoto").src = C.bride.photo;
  $("groomPhoto").src = C.groom.photo;
  [
    ["brideIg", C.bride.instagram],
    ["groomIg", C.groom.instagram],
  ].forEach(([id, ig]) => {
    const a = $(id);
    if (!ig) {
      a.style.display = "none";
      return;
    }
    a.textContent = ig;
    a.href = "https://instagram.com/" + ig.replace("@", "");
  });
  setText("closingText", C.closing);
  if (C.coverLabel) setText("coverLabel", C.coverLabel);
  if (C.heroLabel) setText("heroLabel", C.heroLabel);
  setText("proverb", C.proverb || "");
  setText("brideRole", C.bride.role || "");
  setText("groomRole", C.groom.role || "");
  setText("hashtag", C.hashtag);
  document.title =
    "Undangan Pernikahan " + C.bride.nickname + " & " + C.groom.nickname;

  /* ---------- Latar cover (gambar atau video) ---------- */
  const coverBg = $("coverBg");
  if (C.cover.backgroundType === "video") {
    const v = document.createElement("video");
    v.src = C.cover.video;
    v.autoplay = true;
    v.loop = true;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    coverBg.appendChild(v);
  } else {
    coverBg.style.backgroundImage = 'url("' + C.cover.image + '")';
  }

  /* ---------- Acara ---------- */
  $("eventsWrap").innerHTML = C.events
    .map(
      (e) => `
    <div class="event-card reveal">
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.dateText)}</p>
      <p>${esc(e.timeText)}</p>
      <p class="place">${esc(e.place)}</p>
      <p class="addr">${esc(e.address)}</p>
      <a class="btn small" href="${esc(e.mapUrl)}" target="_blank" rel="noopener">&#128205; Lihat Lokasi</a>
    </div>`,
    )
    .join("");

  /* ---------- Kisah ---------- */
  $("timeline").innerHTML = C.story
    .map(
      (s) => `
    <div class="tl-item reveal">
      <span class="tl-year">${esc(s.year)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
    </div>`,
    )
    .join("");

  /* ---------- Galeri: slideshow + lightbox ---------- */
  const photos = C.gallery || [];
  const slider = $("slider"),
    slidesEl = $("slides"),
    thumbsEl = $("slThumbs");
  const bar = $("slBar"),
    countEl = $("slCount"),
    playBtn = $("slPlay");
  const interval = Math.max(1500, C.galleryInterval || 4000);
  let idx = 0,
    slides = [],
    thumbs = [];
  let hovering = false,
    dragging = false,
    inView = false,
    lbOpen = false;
  let userPaused = C.galleryAutoplay === false;

  const lb = $("lightbox"),
    lbImg = $("lbImg");
  let lbIndex = 0;
  const showLb = (i) => {
    lbIndex = (i + photos.length) % photos.length;
    lbImg.src = photos[lbIndex];
    lb.classList.add("open");
    lbOpen = true;
    syncPause();
  };
  const closeLb = () => {
    lb.classList.remove("open");
    lbOpen = false;
    syncPause();
  };
  lb.querySelector(".lb-close").onclick = closeLb;
  lb.querySelector(".lb-prev").onclick = () => showLb(lbIndex - 1);
  lb.querySelector(".lb-next").onclick = () => showLb(lbIndex + 1);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });

  // Slideshow berhenti sementara saat disentuh / di-hover, di luar layar, atau lightbox terbuka
  function syncPause() {
    slider.classList.toggle(
      "paused",
      hovering || dragging || !inView || lbOpen || document.hidden,
    );
  }
  function renderPlay() {
    const auto = !userPaused && photos.length > 1;
    slider.classList.toggle("autoplay", auto);
    playBtn.innerHTML = userPaused ? "&#9654;" : "&#10074;&#10074;";
    playBtn.setAttribute("aria-pressed", String(!userPaused));
    restartBar();
  }
  function restartBar() {
    bar.style.animation = "none";
    void bar.offsetWidth; // paksa reflow agar animasi mulai dari awal
    bar.style.animation = "";
  }
  function go(i) {
    idx = (i + photos.length) % photos.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === idx));
    thumbs.forEach((t, k) => {
      t.classList.toggle("active", k === idx);
      if (k === idx) {
        thumbsEl.scrollTo({
          left: t.offsetLeft - (thumbsEl.clientWidth - t.clientWidth) / 2,
          behavior: "smooth",
        });
      }
    });
    countEl.textContent = idx + 1 + " / " + photos.length;
    restartBar();
  }

  if (!photos.length) {
    $("gallery").remove();
  } else {
    slidesEl.innerHTML = photos
      .map(
        (src, i) =>
          `<figure class="slide"><img src="${esc(src)}" alt="Foto galeri ${i + 1}" draggable="false"${i ? ' loading="lazy"' : ""}></figure>`,
      )
      .join("");
    thumbsEl.innerHTML = photos
      .map(
        (src, i) =>
          `<button type="button" data-i="${i}" aria-label="Lihat foto ${i + 1}"><img src="${esc(src)}" alt="" loading="lazy" draggable="false"></button>`,
      )
      .join("");
    slides = [...slidesEl.children];
    thumbs = [...thumbsEl.children];
    slider.style.setProperty("--iv", interval + "ms");
    slider.style.setProperty("--kb", interval + 1200 + "ms");
    if (photos.length < 2) slider.classList.add("single");

    go(0);
    renderPlay();
    syncPause();

    // Foto berikutnya otomatis ketika bilah progres selesai
    bar.addEventListener("animationend", () => go(idx + 1));

    slider.querySelector(".sl-prev").onclick = () => go(idx - 1);
    slider.querySelector(".sl-next").onclick = () => go(idx + 1);
    playBtn.onclick = () => {
      userPaused = !userPaused;
      renderPlay();
    };
    thumbsEl.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) go(+b.dataset.i);
    });
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") go(idx - 1);
      if (e.key === "ArrowRight") go(idx + 1);
    });

    // Geser jari / mouse; ketuk foto = layar penuh
    let sx = 0,
      moved = false;
    slider.addEventListener("mouseenter", () => {
      hovering = true;
      syncPause();
    });
    slider.addEventListener("mouseleave", () => {
      hovering = false;
      syncPause();
    });
    slider.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".sl-btn, .sl-play")) return;
      sx = e.clientX;
      moved = false;
      dragging = true;
      syncPause();
    });
    slider.addEventListener("pointermove", (e) => {
      if (dragging && Math.abs(e.clientX - sx) > 8) moved = true;
    });
    slider.addEventListener("pointerup", (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      syncPause();
    });
    slider.addEventListener("pointercancel", () => {
      dragging = false;
      syncPause();
    });
    slidesEl.addEventListener("click", () => {
      if (!moved) showLb(idx);
    });

    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        syncPause();
      },
      { threshold: 0.35 },
    ).observe(slider);
    document.addEventListener("visibilitychange", syncPause);
  }

  /* ---------- Video prewedding ---------- */
  // const videoSec = $("videoSec");
  // if (!C.video.enabled) {
  //   videoSec.remove();
  // } else if (C.video.type === "youtube" && C.video.youtubeId) {
  //   $("videoBox").innerHTML =
  //     `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(C.video.youtubeId)}?rel=0" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  // } else {
  //   $("videoBox").innerHTML =
  //     `<video controls playsinline preload="metadata" poster="${esc(C.video.poster || "")}" src="${esc(C.video.src)}"></video>`;
  // }
  /* ---------- Video prewedding ---------- */
  const videoSec = $("videoSec");

  if (!C.video.enabled) {
    videoSec.remove();
  } else if (C.video.type === "youtube" && C.video.youtubeId) {
    $("videoBox").innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${encodeURIComponent(C.video.youtubeId)}?autoplay=1&mute=1&rel=0"
      title="Video Prewedding"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen
      loading="lazy">
    </iframe>
  `;
  } else {
    $("videoBox").innerHTML = `
    <video
      controls
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      poster="${esc(C.video.poster || "")}"
      src="${esc(C.video.src)}">
    </video>
  `;
  }

  /* ---------- Hadiah ---------- */
  const giftSec = $("gift");
  if (!C.gift.enabled) {
    giftSec.remove();
  } else {
    let html = C.gift.accounts
      .map(
        (a) => `
      <div class="gift-card reveal">
        <h4>${esc(a.bank)}</h4>
        <div class="num">${esc(a.number)}</div>
        <p>a.n. ${esc(a.name)}</p>
        <button class="btn small copy-btn" data-num="${esc(a.number)}">Salin Nomor</button>
      </div>`,
      )
      .join("");
    if (C.gift.address) {
      html += `
      <div class="gift-card reveal">
        <h4>Kirim Hadiah</h4>
        <p>${esc(C.gift.address)}</p>
        <button class="btn small copy-btn" data-num="${esc(C.gift.address)}">Salin Alamat</button>
      </div>`;
    }
    $("giftWrap").innerHTML = html;
    $("giftWrap").addEventListener("click", (e) => {
      const b = e.target.closest(".copy-btn");
      if (!b) return;
      const text = b.dataset.num;
      const done = () => toast("Berhasil disalin");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(done, () => fallbackCopy(text, done));
      } else fallbackCopy(text, done);
    });
  }

  function fallbackCopy(text, cb) {
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    try {
      document.execCommand("copy");
      cb();
    } catch (_) {}
    t.remove();
  }

  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2000);
  }

  /* ---------- Simpan ke kalender (Google Calendar) ---------- */
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const end = new Date(wedding.getTime() + 4 * 3600 * 1000);
  $("saveDate").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent(
      "Pernikahan " + C.bride.nickname + " & " + C.groom.nickname,
    ) +
    "&dates=" +
    fmt(wedding) +
    "/" +
    fmt(end) +
    "&location=" +
    encodeURIComponent(
      C.events[0] ? C.events[0].place + ", " + C.events[0].address : "",
    );

  /* ---------- Countdown ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    const diff = wedding - new Date();
    if (diff <= 0) {
      $("countdownBox").innerHTML =
        '<p class="script big">Hari bahagia telah tiba</p>';
      return clearInterval(timer);
    }
    $("cdDays").textContent = pad(Math.floor(diff / 864e5));
    $("cdHours").textContent = pad(Math.floor(diff / 36e5) % 24);
    $("cdMins").textContent = pad(Math.floor(diff / 6e4) % 60);
    $("cdSecs").textContent = pad(Math.floor(diff / 1e3) % 60);
  }
  const timer = setInterval(tick, 1000);
  tick();

  /* ---------- RSVP dan Buku Tamu menggunakan Supabase ---------- */

  const guestbookList = $("guestbookList");
  const rsvpForm = $("rsvpForm");

  // Format tanggal dari database
  function formatTanggal(tanggal) {
    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  // Menampilkan ucapan dari Supabase
  async function loadGuestbook() {
    guestbookList.innerHTML = '<p class="guestbook-empty">Memuat ucapan...</p>';

    const { data, error } = await supabaseClient
      .from("konfirmasi_kehadiran")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal mengambil data:", error);

      guestbookList.innerHTML =
        '<p class="guestbook-empty">Ucapan belum dapat dimuat. Silakan coba kembali.</p>';

      return;
    }

    if (!data || data.length === 0) {
      guestbookList.innerHTML =
        '<p class="guestbook-empty">Jadilah yang pertama menyampaikan ucapan dan doa.</p>';

      return;
    }

    guestbookList.innerHTML = data
      .map(
        (entry) => `
        <article class="guestbook-entry">
          <div class="guestbook-avatar">
            ${esc((entry.nama || "?").trim().charAt(0).toUpperCase())}
          </div>

          <div class="guestbook-entry-body">
            <div class="guestbook-entry-top">
              <strong>${esc(entry.nama)}</strong>
              <span>${esc(formatTanggal(entry.created_at))}</span>
            </div>

            <span class="guestbook-status">
              ${esc(entry.status)}
            </span>

            <p>${esc(
              entry.ucapan ||
                "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
            )}</p>
          </div>

          <span class="guestbook-sparkle">✦</span>
        </article>
      `,
      )
      .join("");
  }

  // Mengirim RSVP dan ucapan ke Supabase
  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = $("rsvpName").value.trim();
    const status = $("rsvpStatus").value;
    const message = $("rsvpMsg").value.trim();

    if (!name) {
      toast("Silakan masukkan nama Anda");
      return;
    }

    if (name.length < 2 || name.length > 100) {
      toast("Nama harus terdiri dari 2 sampai 100 karakter");
      return;
    }

    if (message.length > 1000) {
      toast("Ucapan maksimal 1000 karakter");
      return;
    }

    const submitButton = rsvpForm.querySelector('button[type="submit"]');

    const buttonText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Mengirim...";

    try {
      const { error } = await supabaseClient
        .from("konfirmasi_kehadiran")
        .insert([
          {
            nama: name,
            status: status,
            ucapan: message,
          },
        ]);

      if (error) {
        console.error("Gagal menyimpan RSVP:", error);
        toast("Gagal mengirim konfirmasi. Silakan coba kembali.");
        return;
      }

      // Muat ulang daftar ucapan dari database
      await loadGuestbook();

      // Kosongkan formulir
      rsvpForm.reset();

      if (guest) {
        $("rsvpName").value = guest;
      }

      toast("Konfirmasi dan ucapan berhasil dikirim!");

      guestbookList.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    } catch (error) {
      console.error("Kesalahan koneksi Supabase:", error);
      toast("Koneksi bermasalah. Silakan coba kembali.");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = buttonText;
    }
  });

  // Tampilkan ucapan saat halaman dibuka
  loadGuestbook();

  /* ---------- Musik ---------- */
  const audio = $("bgMusic"),
    musicBtn = $("musicBtn");
  if (C.music.enabled) {
    audio.src = C.music.src;
    audio.volume = C.music.volume;
  }
  const setPlaying = (p) => musicBtn.classList.toggle("playing", p);
  musicBtn.addEventListener("click", () => {
    if (audio.paused)
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    else {
      audio.pause();
      setPlaying(false);
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) {
      audio.pause();
      setPlaying(false);
      audio._auto = true;
    } else if (!document.hidden && audio._auto) {
      audio._auto = false;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  });

  /* ---------- Buka undangan (animasi amplop) ---------- */
  let opened = false;
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function openInvitation() {
    if (opened) return;
    opened = true;
    const cover = $("cover");
    cover.classList.add("opening"); // tutup amplop terbuka, surat naik

    // Musik harus dimulai langsung dari klik pengguna
    if (C.music.enabled) {
      musicBtn.classList.remove("hidden");
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
    $("main").classList.remove("hidden");
    $("bottomNav").classList.remove("hidden");

    // Setelah animasi amplop selesai, cover memudar dan isi undangan terlihat
    setTimeout(
      () => {
        cover.classList.add("open");
        document.body.classList.remove("locked");
        window.scrollTo(0, 0);
        initReveal();
        setTimeout(() => {
          cover.style.display = "none";
        }, 1100);
      },
      reduceMotion ? 150 : 2300,
    );
  }
  $("openBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    openInvitation();
  });
  $("envelope").addEventListener("click", openInvitation);

  /* ---------- Animasi scroll + menu aktif ---------- */
  function initReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("show");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const links = document.querySelectorAll(".bottom-nav a");
    const sections = [...links].map((a) =>
      document.querySelector(a.getAttribute("href")),
    );
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((l) =>
              l.classList.toggle(
                "active",
                l.getAttribute("href") === "#" + en.target.id,
              ),
            );
          }
        });
      },
      { threshold: 0.5 },
    );
    sections.forEach((s) => s && so.observe(s));
  }
})();
