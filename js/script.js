/* =========================================================
   LOGIKA UNDANGAN - biasanya tidak perlu diubah.
   Semua isi diatur lewat js/config.js
   ========================================================= */
(function () {
  "use strict";
  const C = CONFIG;
  const $ = (id) => document.getElementById(id);
  const setText = (id, val) => {
    const el = $(id);
    if (el) el.textContent = val;
  };
  const esc = (s) =>
    String(s ?? "").replace(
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
  const rand = (a, b) => a + Math.random() * (b - a);
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "#");

  /* ---------- Foto gagal dimuat -> tampilkan latar cantik ---------- */
  document.addEventListener(
    "error",
    (e) => {
      const t = e.target;
      if (t && t.tagName === "IMG") {
        const h = t.closest(".ph");
        if (h) h.classList.add("noimg");
      }
    },
    true,
  );

  /* ---------- Bunga dekoratif ---------- */
  const svgUse = (cls, id) =>
    `<svg class="f ${cls}"><use href="#${id}"/></svg>`;
  const CLUSTER = [
    svgUse("fl1", "leaf"),
    svgUse("fl2", "leaf"),
    svgUse("fl3", "leaf"),
    svgUse("fr1", "rose"),
    svgUse("fr2", "rose"),
    svgUse("fd1", "daisy"),
    svgUse("fb1", "berry"),
    svgUse("fs1", "sparkle"),
    svgUse("fs2", "sparkle"),
  ].join("");
  const MINI = [
    svgUse("ml1", "leaf"),
    svgUse("ml2", "leaf"),
    svgUse("mr1", "rose"),
    svgUse("md1", "daisy"),
    svgUse("mb1", "berry"),
  ].join("");
  const DIVIDER =
    '<i></i><svg class="dv s"><use href="#sparkle"/></svg><svg class="dv l"><use href="#leaf"/></svg>' +
    '<svg class="dv r"><use href="#rose"/></svg><svg class="dv b"><use href="#berry"/></svg>' +
    '<svg class="dv r"><use href="#rose"/></svg><svg class="dv l flip"><use href="#leaf"/></svg>' +
    '<svg class="dv s"><use href="#sparkle"/></svg><i></i>';
  document.querySelectorAll(".flora").forEach((el) => (el.innerHTML = CLUSTER));
  document.querySelectorAll(".mini").forEach((el) => (el.innerHTML = MINI));
  document
    .querySelectorAll(".divider")
    .forEach((el) => (el.innerHTML = DIVIDER));

  /* ---------- Kelopak jatuh ---------- */
  const petalLayer = $("petalLayer");
  if (petalLayer && !reduceMotion) {
    const cols = ["#f4768b", "#ffc2cc", "#fff", "#c9dcb0", "#e8566f"];
    const n = window.innerWidth < 600 ? 12 : 20;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const s = rand(10, 22);
      p.style.cssText =
        `left:${rand(0, 100)}%;width:${s}px;height:${s}px;color:${cols[i % cols.length]};` +
        `--dx:${rand(-120, 120)}px;--rot:${rand(300, 720)}deg;` +
        `animation-duration:${rand(11, 22)}s;animation-delay:${-rand(0, 22)}s`;
      p.innerHTML = '<svg><use href="#petal"/></svg>';
      petalLayer.appendChild(p);
    }
  }

  /* ---------- Kilau di cover ---------- */
  const tw = $("coverTwinkles");
  if (tw) {
    for (let i = 0; i < 16; i++) {
      const s = rand(8, 20);
      const el = document.createElement("span");
      el.className = "tw";
      el.style.cssText = `left:${rand(2, 96)}%;top:${rand(2, 96)}%;width:${s}px;height:${s}px;animation-delay:${-rand(0, 4)}s;animation-duration:${rand(2.4, 4.6)}s`;
      el.innerHTML = '<svg><use href="#sparkle"/></svg>';
      tw.appendChild(el);
    }
  }

  /* ---------- Tanggal ---------- */
  const wedding = new Date(C.weddingDate);
  const weddingEnd = C.weddingEnd
    ? new Date(C.weddingEnd)
    : new Date(wedding.getTime() + 4 * 3600 * 1000);
  const dateLong = wedding.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: C.timezone || "Asia/Jakarta",
  });

  /* ---------- Nama tamu dari URL: ?to=Nama+Tamu ---------- */
  const guest = (new URLSearchParams(location.search).get("to") || "").slice(
    0,
    80,
  );
  if (guest) setText("guestName", guest);
  const rsvpName = $("rsvpName");
  if (guest && rsvpName) rsvpName.value = guest;

  /* ---------- Isi data dasar ---------- */
  const bn = C.bride.nickname,
    gn = C.groom.nickname;
  setText("coverBride", bn);
  setText("coverGroom", gn);
  setText("coverDate", dateLong);
  setText("heroDate", dateLong);
  setText("letterDate", dateLong);
  setText("sealText", (gn[0] || "") + (bn[0] || ""));
  document.querySelectorAll(".brideName").forEach((e) => (e.textContent = bn));
  document.querySelectorAll(".groomName").forEach((e) => (e.textContent = gn));
  setText("heroQuote", '"' + C.heroQuote + '"');
  setText("heroQuoteSource", C.heroQuoteSource);
  setText("brideFull", C.bride.fullName);
  setText("groomFull", C.groom.fullName);
  setText("brideParents", C.bride.parents);
  setText("groomParents", C.groom.parents);
  setText("brideRole", C.bride.role || "");
  setText("groomRole", C.groom.role || "");
  setText("closingText", C.closing);
  setText("hashtag", C.hashtag);
  setText("tagline", C.tagline || "");
  if (C.coverLabel) setText("coverLabel", C.coverLabel);
  if (C.heroLabel) setText("heroLabel", C.heroLabel);
  document.title = "Undangan Pernikahan " + bn + " & " + gn;

  /* ---------- Foto ---------- */
  const hp = C.heroPhotos || {};
  $("bridePhoto").src = C.bride.photo;
  $("groomPhoto").src = C.groom.photo;
  $("heroLeft").src = hp.left || C.bride.photo;
  $("heroRight").src = hp.right || C.groom.photo;
  $("heroCenter").src = hp.center || C.cover.image;
  $("letterPhoto").src = C.cover.letterPhoto || C.cover.image;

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

  /* ---------- Latar cover ---------- */
  const coverBg = $("coverBg");
  if (C.cover.backgroundType === "video") {
    const v = document.createElement("video");
    v.src = C.cover.video;
    v.autoplay = v.loop = v.muted = v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.addEventListener("error", () => coverBg.classList.add("noimg"));
    coverBg.appendChild(v);
  } else {
    const probe = new Image();
    probe.onerror = () => {
      coverBg.style.removeProperty("background-image");
      coverBg.classList.add("noimg");
    };
    probe.src = C.cover.image;
    coverBg.style.backgroundImage = 'url("' + C.cover.image + '")';
  }
  const closingBg = $("closingBg");
  if (C.closingPhoto) {
    const probe = new Image();
    probe.onerror = () => {
      closingBg.style.removeProperty("background-image");
      closingBg.classList.add("noimg");
    };
    probe.src = C.closingPhoto;
    closingBg.style.backgroundImage = 'url("' + C.closingPhoto + '")';
  }

  /* ---------- Acara ---------- */
  $("eventsWrap").innerHTML = C.events
    .map(
      (e, i) => `
    <div class="event-card reveal" style="--d:${i * 0.12}s">
      <div class="ev-ic"><svg><use href="#${i % 2 ? "daisy" : "rose"}"/></svg></div>
      <h3>${esc(e.title)}</h3>
      <p class="ev-date">${esc(e.dateText)}</p>
      <p class="ev-time">${esc(e.timeText)}</p>
      <p class="place">${esc(e.place)}</p>
      <p class="addr">${esc(e.address)}</p>
      <a class="btn small" href="${esc(safeUrl(e.mapUrl))}" target="_blank" rel="noopener">Lihat Lokasi</a>
    </div>`,
    )
    .join("");

  /* ---------- Kisah ---------- */
  $("timeline").innerHTML = C.story
    .map(
      (s) => `
    <div class="tl-item reveal">
      ${s.photo ? `<div class="tl-photo ph"><img src="${esc(s.photo)}" alt="${esc(s.title)}" loading="lazy" decoding="async"></div>` : ""}
      <div class="tl-body">
        <span class="tl-year">${esc(s.year)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </div>
    </div>`,
    )
    .join("");

  /* ---------- Galeri: mosaik + pita foto + lightbox ---------- */
  const photos = C.gallery || [];
  if (!photos.length) {
    $("gallery").remove();
    $("marquee").remove();
  } else {
    $("mosaic").innerHTML = photos
      .map(
        (src, i) =>
          `<figure class="tile ph${i % 6 === 0 ? " big" : ""}" data-i="${i}" tabindex="0" role="button" aria-label="Perbesar foto ${i + 1}"><img src="${esc(src)}" alt="Foto galeri ${i + 1}" loading="lazy" decoding="async" draggable="false"></figure>`,
      )
      .join("");
    const strip = photos
      .map(
        (src, i) =>
          `<figure class="mq ph${i % 2 ? " alt" : ""}"><img src="${esc(src)}" alt="" loading="lazy" decoding="async" draggable="false"></figure>`,
      )
      .join("");
    $("marquee").innerHTML = `<div class="track">${strip}${strip}</div>`;
  }

  const lb = $("lightbox"),
    lbImg = $("lbImg");
  let lbIndex = 0;
  const showLb = (i) => {
    lbIndex = (i + photos.length) % photos.length;
    lbImg.src = photos[lbIndex];
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  };
  const closeLb = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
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
  const mosaic = $("mosaic");
  if (mosaic) {
    const pick = (e) => {
      const t = e.target.closest(".tile");
      if (t) showLb(+t.dataset.i);
    };
    mosaic.addEventListener("click", pick);
    mosaic.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick(e);
      }
    });
  }
  // geser jari di lightbox
  let lx = 0;
  lb.addEventListener("pointerdown", (e) => (lx = e.clientX));
  lb.addEventListener("pointerup", (e) => {
    const dx = e.clientX - lx;
    if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
  });

  /* ---------- Video ---------- */
  const videoSec = $("videoSec");
  if (!C.video.enabled) {
    videoSec.remove();
  } else if (C.video.type === "youtube" && C.video.youtubeId) {
    $("videoBox").innerHTML =
      `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(C.video.youtubeId)}?rel=0" title="Video Prewedding" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  } else {
    $("videoBox").innerHTML =
      `<video controls muted loop playsinline preload="metadata" poster="${esc(C.video.poster || "")}" src="${esc(C.video.src)}"></video>`;
    const vid = $("videoBox").querySelector("video");
    // putar otomatis (tanpa suara) hanya saat terlihat di layar
    new IntersectionObserver(
      (en) => {
        if (en[0].isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      },
      { threshold: 0.5 },
    ).observe(vid);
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
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard
          .writeText(text)
          .then(done, () => fallbackCopy(text, done));
      else fallbackCopy(text, done);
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
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Simpan ke kalender ---------- */
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  $("saveDate").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent("Pernikahan " + bn + " & " + gn) +
    "&dates=" +
    fmt(wedding) +
    "/" +
    fmt(weddingEnd) +
    "&location=" +
    encodeURIComponent(
      C.events[0] ? C.events[0].place + ", " + C.events[0].address : "",
    );

  /* ---------- Countdown ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  let timer = null;
  function tick() {
    const diff = wedding - new Date();
    if (diff <= 0) {
      $("countdownBox").innerHTML =
        '<p class="script big gold-text">Hari bahagia telah tiba</p>';
      clearInterval(timer);
      return;
    }
    $("cdDays").textContent = pad(Math.floor(diff / 864e5));
    $("cdHours").textContent = pad(Math.floor(diff / 36e5) % 24);
    $("cdMins").textContent = pad(Math.floor(diff / 6e4) % 60);
    $("cdSecs").textContent = pad(Math.floor(diff / 1e3) % 60);
  }
  timer = setInterval(tick, 1000);
  tick();

  /* ---------- RSVP & Buku Tamu (Supabase, aman bila CDN gagal) ---------- */
  const S = C.supabase || {};
  let sb = null;
  try {
    if (window.supabase && S.url && S.key)
      sb = window.supabase.createClient(S.url, S.key);
  } catch (err) {
    console.warn("Supabase tidak dapat diinisialisasi:", err);
  }
  const guestbookList = $("guestbookList");
  const rsvpForm = $("rsvpForm");
  const fmtTgl = (t) =>
    new Date(t).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  const emptyMsg = (t) =>
    (guestbookList.innerHTML = `<p class="guestbook-empty">${t}</p>`);

  async function loadGuestbook() {
    if (!sb) return emptyMsg("Ucapan belum dapat dimuat saat ini.");
    emptyMsg("Memuat ucapan...");
    let q = sb
      .from(S.table || "konfirmasi_kehadiran")
      .select("nama,status,ucapan,created_at")
      .order("created_at", { ascending: false })
      .limit(S.limit || 100);
    if (S.invitationId) q = q.eq("invitation_id", S.invitationId);
    const { data, error } = await q;
    if (error) {
      console.error("Gagal mengambil data:", error);
      return emptyMsg("Ucapan belum dapat dimuat. Silakan coba kembali.");
    }
    if (!data || !data.length)
      return emptyMsg("Jadilah yang pertama menyampaikan ucapan dan doa.");
    guestbookList.innerHTML = data
      .map(
        (en) => `
        <article class="guestbook-entry">
          <div class="guestbook-avatar">${esc((en.nama || "?").trim().charAt(0).toUpperCase())}</div>
          <div class="guestbook-entry-body">
            <div class="guestbook-entry-top"><strong>${esc(en.nama)}</strong><span>${esc(fmtTgl(en.created_at))}</span></div>
            <span class="guestbook-status">${esc(en.status)}</span>
            <p>${esc(en.ucapan || "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.")}</p>
          </div>
        </article>`,
      )
      .join("");
  }

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("rsvpName").value.trim();
    const status = $("rsvpStatus").value;
    const message = $("rsvpMsg").value.trim();
    if (!name) return toast("Silakan masukkan nama Anda");
    if (name.length < 2 || name.length > 100)
      return toast("Nama harus 2 sampai 100 karakter");
    if (message.length > 1000) return toast("Ucapan maksimal 1000 karakter");
    if (!sb)
      return toast(
        "Layanan konfirmasi belum tersedia. Silakan coba lagi nanti.",
      );

    const btn = rsvpForm.querySelector('button[type="submit"]');
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Mengirim...";
    try {
      const row = { nama: name, status, ucapan: message };
      if (S.invitationId) row.invitation_id = S.invitationId;
      const { error } = await sb
        .from(S.table || "konfirmasi_kehadiran")
        .insert([row]);
      if (error) {
        console.error("Gagal menyimpan RSVP:", error);
        toast("Gagal mengirim konfirmasi. Silakan coba kembali.");
        return;
      }
      await loadGuestbook();
      rsvpForm.reset();
      if (guest) $("rsvpName").value = guest;
      toast("Konfirmasi dan ucapan berhasil dikirim!");
      guestbookList.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      console.error("Kesalahan koneksi:", err);
      toast("Koneksi bermasalah. Silakan coba kembali.");
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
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

  /* ---------- Konfeti & kelopak saat amplop dibuka ---------- */
  function burst(x, y, count) {
    if (reduceMotion || !document.body.animate) return;
    const cols = [
      "#d6304f",
      "#f4768b",
      "#ffd3da",
      "#8aa66f",
      "#c9dcb0",
      "#e8c76f",
      "#fff",
    ];
    const reach = window.innerWidth < 600 ? 190 : 340;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      const kind = ["rect", "dot", "petal"][i % 3];
      s.className = "confetti " + kind;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.background = cols[Math.floor(Math.random() * cols.length)];
      document.body.appendChild(s);
      const a = rand(0, Math.PI * 2),
        d = rand(70, reach);
      const dx = Math.cos(a) * d,
        dy = Math.sin(a) * d - 90,
        rot = rand(-540, 540);
      s.animate(
        [
          { transform: "translate(0,0) rotate(0) scale(.3)", opacity: 1 },
          {
            transform: `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(1)`,
            opacity: 1,
            offset: 0.45,
          },
          {
            transform: `translate(${dx * 1.15}px,${dy + 300}px) rotate(${rot * 2}deg) scale(.9)`,
            opacity: 0,
          },
        ],
        {
          duration: rand(1700, 2700),
          easing: "cubic-bezier(.2,.7,.3,1)",
          fill: "forwards",
        },
      ).onfinish = () => s.remove();
    }
  }

  /* ---------- Buka undangan ---------- */
  let opened = false;
  function openInvitation() {
    if (opened) return;
    opened = true;
    const cover = $("cover");
    cover.classList.add("opening");
    const r = $("openBtn").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 50);

    if (C.music.enabled) {
      musicBtn.classList.remove("hidden");
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
    $("main").classList.remove("hidden");
    $("bottomNav").classList.remove("hidden");

    if (!reduceMotion)
      setTimeout(() => burst(innerWidth / 2, innerHeight * 0.35, 60), 1500);
    setTimeout(
      () => {
        cover.classList.add("open");
        document.body.classList.remove("locked");
        window.scrollTo(0, 0);
        initReveal();
        setTimeout(() => (cover.style.display = "none"), 1300);
      },
      reduceMotion ? 150 : 3000,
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
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("show");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const links = document.querySelectorAll(".bottom-nav a");
    const so = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting)
            links.forEach((l) =>
              l.classList.toggle(
                "active",
                l.getAttribute("href") === "#" + en.target.id,
              ),
            );
        }),
      { threshold: 0.4 },
    );
    links.forEach((a) => {
      const s = document.querySelector(a.getAttribute("href"));
      if (s) so.observe(s);
    });
  }
})();
