// Laman Janji Theme 2: Midnight Botanical Glasshouse (5-Room Painted Scroll Cinema)
// Swinging wrought-iron double doors, rising golden candlelight embers, circular iris reveal,
// sequential timeline lighting, full EN/BM switching, personalized ?to=, RSVP, wishes, DuitNow copy, guest list export.

(() => {
  const EVENT_ISO = "2027-11-20T17:45:00+08:00";
  const STORE_KEY = "lj_theme2_rsvps_v2";
  const params = new URLSearchParams(window.location.search);
  const guest = (params.get("to") || "").trim();

  const COPY = {
    en: {
      music: "Music",
      musicPlay: "Play music",
      musicPause: "Pause music",
      scroll: "Scroll gently",
      scrollMore: "Continue the story",
      introScript: "An Evening Celebration",
      beatOne: ["As dusk softens the glass,", "two families gather."],
      beatTwo: ["Our doors open to", "an intimate candlelit night."],
      revealScript: "Together With Their Families",
      revealDate: "Saturday, 20 November 2027",
      guestPrefix: "Prepared for",
      r2Script: "With Joy & Gratitude",
      inviteLine:
        "Together with their families, Daniel Tan Wei Ming and Ong Mei Lin joyfully invite you to celebrate their marriage at a candlelit glasshouse dinner in Kuala Lumpur.",
      groomParents: "Parents of the Groom",
      brideParents: "Parents of the Bride",
      days: "Days",
      hours: "Hours",
      mins: "Minutes",
      secs: "Seconds",
      ringsCaption: "Vows & Keepsakes",
      storyTitle: "Two families, one candlelit table.",
      storyBody:
        "Join us as twilight falls over the glasshouse. We are keeping the evening warm, unhurried, and filled with good food and the people who shaped our story.",
      attireTitle: "Dress Code",
      attireNote: "Formal evening wear in obsidian black, deep emerald, warm ivory, or muted champagne.",
      scheduleTitle: "Order of the Evening",
      venueNote: "Complimentary valet parking at the Doraisamy drop-off porch.",
      saveDate: "Save Date",
      r5Script: "Save Us a Dance",
      rsvpCtaTitle: "We would love to save you a seat.",
      rsvpCtaSub: "Kindly confirm your attendance before 15 October 2027.",
      allWishes: "All Wishes",
      confirmRsvp: "Confirm RSVP",
      giftBtn: "DuitNow QR",
      contactsBtn: "Contacts",
      hostBtn: "Guest List",
      dockVenue: "Venue",
      dockRsvp: "RSVP",
      dockGift: "Gift",
      dockContact: "Contacts",
      rsvpHeading: "Confirm Attendance",
      lblName: "Full Name",
      lblStatus: "Attendance",
      optYes: "Attending with joy",
      optNo: "Unable to attend",
      lblPax: "Number of Guests",
      lblWish: "Wish for the Couple",
      rsvpSubmit: "Send RSVP",
      rsvpDoneTitle: "Thank you. Your reply is saved.",
      rsvpDoneBody: "We look forward to celebrating with you.",
      phName: "e.g. Sarah & Jason",
      phWish: "Share a short note or blessing...",
      paxUnitSingle: "Guest",
      paxUnitPlural: "Guests",
      waBtn: "Send via WhatsApp",
      againBtn: "Edit / Add Another",
      wishesHeading: "Guest Wishes",
      giftHeading: "Wedding Gift & DuitNow",
      giftNote:
        "Your presence means everything to us. For loved ones who wish to send a digital blessing, details are below.",
      qrCaption: "Real QR code placed here on live client invites",
      copyAcct: "Copy Account Number",
      copied: "Copied",
      contactsHeading: "Family Contacts",
      hostHeading: "Guest List Summary (Demo)",
      attending: "Attending",
      declined: "Declined",
      totalSeats: "Total Seats",
      exportBtn: "Download Guest List",
      schedule: [
        { time: "5:45 PM", title: "Guest Arrival", detail: "Welcome drinks and soft strings under the glass arch." },
        { time: "6:30 PM", title: "Vows & Ring Exchange", detail: "Candlelit ceremony with family and close friends." },
        { time: "7:30 PM", title: "Glasshouse Dinner", detail: "Four-course evening dinner and family toasts." },
        { time: "9:30 PM", title: "Portraits & Farewell", detail: "Evening portraits, dessert table, and music." },
      ],
    },
    bm: {
      music: "Muzik",
      musicPlay: "Mainkan muzik",
      musicPause: "Hentikan muzik",
      scroll: "Skrol perlahan",
      scrollMore: "Teruskan cerita",
      introScript: "Raikan Malam Indah",
      beatOne: ["Saat senja menyapa kaca,", "dua keluarga bertemu."],
      beatTwo: ["Pintu terbuka buat", "malam bercahaya lilin kami."],
      revealScript: "Bersama Kedua Keluarga",
      revealDate: "Sabtu, 20 November 2027",
      guestPrefix: "Khas buat",
      r2Script: "Dengan Penuh Syukur",
      inviteLine:
        "Bersama kedua-dua belah keluarga, Daniel Tan Wei Ming dan Ong Mei Lin dengan penuh gembira menjemput anda ke majlis makan malam perkahwinan kami di Kuala Lumpur.",
      groomParents: "Ibu Bapa Pengantin Lelaki",
      brideParents: "Ibu Bapa Pengantin Perempuan",
      days: "Hari",
      hours: "Jam",
      mins: "Minit",
      secs: "Saat",
      ringsCaption: "Janji & Kenangan",
      storyTitle: "Dua keluarga, satu meja bercahaya lilin.",
      storyBody:
        "Sertai kami sewaktu senja menyapa ruang kaca ini. Kami meraikan malam yang hangat, tenang, dan penuh kenangan bersama insan tersayang.",
      attireTitle: "Nota Pakaian",
      attireNote: "Pakaian formal malam dalam tona hitam obsidian, zamrud gelap, gading hangat, atau champagne lembut.",
      scheduleTitle: "Atur Cara Malam",
      venueNote: "Parkir valet percuma disediakan di pintu masuk Doraisamy.",
      saveDate: "Simpan Tarikh",
      r5Script: "Raikan Bersama Kami",
      rsvpCtaTitle: "Kami berbesar hati menyimpan kerusi buat anda.",
      rsvpCtaSub: "Mohon sahkan kehadiran sebelum 15 Oktober 2027.",
      allWishes: "Semua Ucapan",
      confirmRsvp: "Sahkan RSVP",
      giftBtn: "DuitNow QR",
      contactsBtn: "Hubungi",
      hostBtn: "Senarai Tetamu",
      dockVenue: "Lokasi",
      dockRsvp: "RSVP",
      dockGift: "Hadiah",
      dockContact: "Hubungi",
      rsvpHeading: "Pengesahan Kehadiran",
      lblName: "Nama Penuh",
      lblStatus: "Kehadiran",
      optYes: "Hadir",
      optNo: "Tidak dapat hadir",
      lblPax: "Bilangan Tetamu",
      lblWish: "Ucapan buat Pengantin",
      rsvpSubmit: "Hantar RSVP",
      rsvpDoneTitle: "Terima kasih. Jawapan anda telah disimpan.",
      rsvpDoneBody: "Kami tidak sabar meraikan malam ini bersama anda.",
      phName: "cth. Aisyah & Hakim",
      phWish: "Titipkan ucapan atau doa ringkas...",
      paxUnitSingle: "Tetamu",
      paxUnitPlural: "Tetamu",
      waBtn: "Hantar ke WhatsApp",
      againBtn: "Kemaskini / Tambah Lain",
      wishesHeading: "Ucapan Tetamu",
      giftHeading: "Hadiah & DuitNow",
      giftNote: "Kehadiran anda sudah cukup bermakna buat kami. Bagi yang ingin menitipkan hadiah digital, butiran tersedia di bawah.",
      qrCaption: "Kod QR sebenar diletakkan pada kad jemputan pelanggan",
      copyAcct: "Salin Nombor Akaun",
      copied: "Telah disalin",
      contactsHeading: "Hubungi Keluarga",
      hostHeading: "Ringkasan Senarai Tetamu (Demo)",
      attending: "Hadir",
      declined: "Tidak Hadir",
      totalSeats: "Jumlah Kerusi",
      exportBtn: "Muat Turun Senarai Tetamu",
      schedule: [
        { time: "5:45 PM", title: "Ketibaan Tetamu", detail: "Minuman selamat datang dan alunan muzik di ruang kaca." },
        { time: "6:30 PM", title: "Upacara & Cincin", detail: "Sesi penuh makna bersama keluarga dan sahabat rapat." },
        { time: "7:30 PM", title: "Makan Malam", detail: "Jamuan empat hidangan dan ucapan keluarga." },
        { time: "9:30 PM", title: "Potret & Penutup", detail: "Sesi bergambar, pencuci mulut, dan bersurai." },
      ],
    },
  };

  const DEFAULT_RSVPS = [
    { name: "Sarah & Jason", status: "attending", pax: 2, wish: "May your home always feel as warm as this evening." },
    { name: "Dr. Amir & Hannah", status: "attending", pax: 2, wish: "Wishing Daniel and Mei Lin a lifetime of kindness and laughter." },
    { name: "Michelle Chong", status: "declined", pax: 0, wish: "So sorry to miss dinner, sending all my love from Penang." },
  ];

  let lang = "en";
  const musicEl = document.getElementById("bg-audio");
  const soundBtn = document.getElementById("sound-toggle");
  const soundLbl = document.getElementById("sound-label");

  function setTwoLines(node, lines) {
    if (!node) return;
    node.textContent = "";
    node.appendChild(document.createTextNode(lines[0]));
    node.appendChild(document.createElement("br"));
    node.appendChild(document.createTextNode(lines[1]));
  }

  function loadRsvps() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      return Array.isArray(raw) && raw.length ? raw : [...DEFAULT_RSVPS];
    } catch {
      return [...DEFAULT_RSVPS];
    }
  }

  function saveRsvps(list) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(list));
    } catch {}
  }

  function renderSchedule() {
    const ol = document.getElementById("schedule-list");
    if (!ol) return;
    ol.textContent = "";
    COPY[lang].schedule.forEach((item) => {
      const li = document.createElement("li");
      li.className = "cinema-step";
      const tm = document.createElement("span");
      tm.className = "step-time";
      tm.textContent = item.time;
      const body = document.createElement("div");
      const ttl = document.createElement("strong");
      ttl.className = "step-title";
      ttl.textContent = item.title;
      const dtl = document.createElement("span");
      dtl.className = "step-detail";
      dtl.textContent = item.detail;
      body.appendChild(ttl);
      body.appendChild(dtl);
      li.appendChild(tm);
      li.appendChild(body);
      ol.appendChild(li);
    });
  }

  function renderRsvps() {
    const list = loadRsvps();
    const withWish = list.filter((r) => (r.wish || "").trim());
    const topWish = withWish[0];
    if (topWish) {
      document.getElementById("featured-wish-text").textContent = `"${topWish.wish}"`;
      document.getElementById("featured-wish-author").textContent = topWish.name;
    }

    const ul = document.getElementById("wishes-list");
    ul.textContent = "";
    withWish.forEach((r) => {
      const li = document.createElement("li");
      const s = document.createElement("strong");
      s.textContent = r.name;
      const p = document.createElement("p");
      p.textContent = r.wish;
      li.appendChild(s);
      li.appendChild(p);
      ul.appendChild(li);
    });

    const att = list.filter((r) => r.status === "attending");
    const dec = list.filter((r) => r.status === "declined");
    const seats = att.reduce((acc, r) => acc + Number(r.pax || 0), 0);
    document.getElementById("stat-attending").textContent = String(att.length);
    document.getElementById("stat-declined").textContent = String(dec.length);
    document.getElementById("stat-seats").textContent = String(seats);

    const rows = document.getElementById("host-rows");
    rows.textContent = "";
    list.forEach((r) => {
      const li = document.createElement("li");
      const n = document.createElement("span");
      n.textContent = r.name;
      const st = document.createElement("strong");
      st.textContent = r.status === "attending" ? `${r.pax} pax` : "No";
      li.appendChild(n);
      li.appendChild(st);
      rows.appendChild(li);
    });
  }

  function applyLang(next) {
    lang = next;
    const c = COPY[lang];
    document.documentElement.lang = lang === "bm" ? "ms" : "en";
    document.documentElement.dataset.lang = lang;
    document.querySelectorAll(".lang-link").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));

    if (soundLbl) soundLbl.textContent = c.music;
    if (soundBtn) {
      const lbl = musicEl && !musicEl.paused ? c.musicPause : c.musicPlay;
      soundBtn.setAttribute("aria-label", lbl);
      soundBtn.setAttribute("title", lbl);
    }

    document.getElementById("intro-script").textContent = c.introScript;
    setTwoLines(document.getElementById("beat-one"), c.beatOne);
    setTwoLines(document.getElementById("beat-two"), c.beatTwo);
    document.getElementById("reveal-script").textContent = c.revealScript;
    document.getElementById("reveal-date").textContent = c.revealDate;
    const gEl = document.getElementById("reveal-guest");
    if (guest) {
      gEl.textContent = `${c.guestPrefix} ${guest}`;
      gEl.hidden = false;
    } else {
      gEl.hidden = true;
    }

    document.getElementById("r2-script").textContent = c.r2Script;
    document.getElementById("invite-line").textContent = c.inviteLine;
    document.getElementById("groom-parents-label").textContent = c.groomParents;
    document.getElementById("bride-parents-label").textContent = c.brideParents;
    document.getElementById("cd-days-lbl").textContent = c.days;
    document.getElementById("cd-hours-lbl").textContent = c.hours;
    document.getElementById("cd-mins-lbl").textContent = c.mins;
    document.getElementById("cd-secs-lbl").textContent = c.secs;

    document.getElementById("rings-caption").textContent = c.ringsCaption;
    document.getElementById("story-title").textContent = c.storyTitle;
    document.getElementById("story-body").textContent = c.storyBody;
    document.getElementById("attire-title").textContent = c.attireTitle;
    document.getElementById("attire-note").textContent = c.attireNote;

    document.getElementById("schedule-title").textContent = c.scheduleTitle;
    document.getElementById("venue-note").textContent = c.venueNote;
    document.getElementById("btn-calendar").textContent = c.saveDate;

    document.getElementById("r5-script").textContent = c.r5Script;
    document.getElementById("rsvp-cta-title").textContent = c.rsvpCtaTitle;
    document.getElementById("rsvp-cta-sub").textContent = c.rsvpCtaSub;
    document.getElementById("wishes-open-btn").textContent = c.allWishes;
    document.getElementById("open-rsvp").textContent = c.confirmRsvp;
    document.getElementById("open-gift").textContent = c.giftBtn;
    document.getElementById("open-contacts").textContent = c.contactsBtn;
    document.getElementById("open-host").textContent = c.hostBtn;

    document.getElementById("dock-venue").textContent = c.dockVenue;
    document.getElementById("dock-rsvp").textContent = c.dockRsvp;
    document.getElementById("dock-gift").textContent = c.dockGift;
    document.getElementById("dock-contact").textContent = c.dockContact;

    document.getElementById("rsvp-title").textContent = c.rsvpHeading;
    document.getElementById("lbl-name").textContent = c.lblName;
    document.getElementById("lbl-status").textContent = c.lblStatus;
    document.getElementById("opt-yes").textContent = c.optYes;
    document.getElementById("opt-no").textContent = c.optNo;
    document.getElementById("lbl-pax").textContent = c.lblPax;
    document.getElementById("lbl-wish").textContent = c.lblWish;
    document.getElementById("rsvp-submit").textContent = c.rsvpSubmit;
    document.getElementById("rsvp-done-title").textContent = c.rsvpDoneTitle;
    document.getElementById("rsvp-done-body").textContent = c.rsvpDoneBody;
    document.getElementById("rsvp-name").placeholder = c.phName;
    document.getElementById("rsvp-wish").placeholder = c.phWish;
    Array.from(document.getElementById("rsvp-pax").options).forEach((o) => {
      const n = Number(o.value);
      o.textContent = `${n} ${n === 1 ? c.paxUnitSingle : c.paxUnitPlural}`;
    });
    document.getElementById("rsvp-wa").textContent = c.waBtn;
    document.getElementById("rsvp-again").textContent = c.againBtn;

    document.getElementById("wishes-dialog-title").textContent = c.wishesHeading;
    document.getElementById("gift-title").textContent = c.giftHeading;
    document.getElementById("gift-note").textContent = c.giftNote;
    document.getElementById("qr-caption").textContent = c.qrCaption;
    document.getElementById("copy-acct-btn").textContent = c.copyAcct;
    document.getElementById("contacts-title").textContent = c.contactsHeading;
    document.getElementById("host-title").textContent = c.hostHeading;
    document.getElementById("stat-attending-lbl").textContent = c.attending;
    document.getElementById("stat-declined-lbl").textContent = c.declined;
    document.getElementById("stat-seats-lbl").textContent = c.totalSeats;
    document.getElementById("export-csv-btn").textContent = c.exportBtn;

    renderSchedule();
    applyProgress(lastProgress);
  }

  document.querySelectorAll(".lang-link").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  // Audio toggle with smooth fade
  let fadeRaf = null;
  function fadeTo(target, ms, done) {
    if (!musicEl) return;
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const start = musicEl.volume;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      musicEl.volume = Math.max(0, Math.min(1, start + (target - start) * p));
      if (p < 1) fadeRaf = requestAnimationFrame(step);
      else if (done) done();
    };
    fadeRaf = requestAnimationFrame(step);
  }

  if (soundBtn && musicEl) {
    musicEl.volume = 0;
    soundBtn.addEventListener("click", () => {
      if (musicEl.paused) {
        musicEl.play().then(() => {
          soundBtn.classList.add("is-playing");
          soundBtn.setAttribute("aria-pressed", "true");
          soundBtn.setAttribute("aria-label", COPY[lang].musicPause);
          fadeTo(0.6, 1200);
        }).catch(() => {});
      } else {
        soundBtn.classList.remove("is-playing");
        soundBtn.setAttribute("aria-pressed", "false");
        soundBtn.setAttribute("aria-label", COPY[lang].musicPlay);
        fadeTo(0, 380, () => musicEl.pause());
      }
    });
  }

  // Rising Golden Candlelight Embers (distinct particle system from Theme 1 petals)
  const eCanvas = document.getElementById("ember-canvas");
  const eCtx = eCanvas.getContext("2d");
  const rand = (s) => {
    const x = Math.sin(s * 9173 + 41291) * 195321;
    return x - Math.floor(x);
  };
  const EMBERS = Array.from({ length: 44 }, (_, i) => ({
    sx: 0.28 + rand(i + 1) * 0.44,
    sy: 0.42 + rand(i + 2) * 0.42,
    driftX: (rand(i + 3) - 0.5) * 0.34,
    riseY: 0.32 + rand(i + 4) * 0.52,
    r: 1.6 + rand(i + 5) * 3.8,
    sway: 10 + rand(i + 6) * 26,
    freq: 1.4 + rand(i + 7) * 2.4,
    delay: rand(i + 8) * 0.34,
    warm: rand(i + 9),
  }));

  function resizeEmbers() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    eCanvas.width = Math.floor(w * dpr);
    eCanvas.height = Math.floor(h * dpr);
    eCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeEmbers();
  window.addEventListener("resize", resizeEmbers, { passive: true });

  function drawEmbers(phase) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    eCtx.clearRect(0, 0, w, h);
    if (phase <= 0.01 || phase >= 0.99) return;
    for (const em of EMBERS) {
      const local = Math.max(0, Math.min(1, (phase - em.delay * 0.7) / 0.76));
      if (local <= 0 || local >= 1) continue;
      const ease = 1 - Math.pow(1 - local, 2);
      const alpha = Math.sin(local * Math.PI) * (0.55 + em.warm * 0.4);
      const x = (em.sx + em.driftX * ease) * w + Math.sin(local * Math.PI * em.freq) * em.sway;
      const y = (em.sy - em.riseY * ease) * h;
      const rad = em.r * (0.8 + Math.sin(local * Math.PI) * 0.85);
      const g = eCtx.createRadialGradient(x, y, 0, x, y, rad * 4.2);
      g.addColorStop(0, `rgba(255, 224, 152, ${alpha.toFixed(3)})`);
      g.addColorStop(0.35, `rgba(218, 168, 86, ${(alpha * 0.45).toFixed(3)})`);
      g.addColorStop(1, "rgba(218, 168, 86, 0)");
      eCtx.fillStyle = g;
      eCtx.beginPath();
      eCtx.arc(x, y, rad * 4.2, 0, Math.PI * 2);
      eCtx.fill();
    }
  }

  // 5-Room Pinned Scroll Cinema Controller
  const el = {
    header: document.getElementById("site-header"),
    dock: document.getElementById("quick-dock"),
    dots: Array.from(document.querySelectorAll("#chapter-dots button")),
    r1: document.getElementById("room-1"),
    r2: document.getElementById("room-2"),
    r3: document.getElementById("room-3"),
    r4: document.getElementById("room-4"),
    r5: document.getElementById("room-5"),
    r2In: document.getElementById("room-2-inner"),
    r3In: document.getElementById("room-3-inner"),
    r3Photo: document.getElementById("rings-photo-wrap"),
    r4Bg: document.getElementById("room-4-bg"),
    r4In: document.getElementById("room-4-inner"),
    r5In: document.getElementById("room-5-inner"),
    veil: document.getElementById("twilight-veil"),
    intro: document.getElementById("intro-title"),
    cue: document.getElementById("scroll-cue"),
    scrollLbl: document.getElementById("scroll-label"),
    gateWrap: document.getElementById("gate-wrap"),
    gateBox: document.getElementById("gate-canvas-box"),
    leftDoor: document.getElementById("door-left"),
    rightDoor: document.getElementById("door-right"),
    shadeL: document.getElementById("door-shade-left"),
    shadeR: document.getElementById("door-shade-right"),
    courtyard: document.getElementById("courtyard-wrap"),
    bloom: document.getElementById("candle-bloom"),
    reveal: document.getElementById("reveal-card"),
    beatOne: document.getElementById("beat-one"),
    beatTwo: document.getElementById("beat-two"),
  };

  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function setVis(node, op) {
    if (!node) return;
    node.style.opacity = op.toFixed(3);
    node.style.visibility = op > 0.01 ? "visible" : "hidden";
    node.classList.toggle("is-active", op > 0.55);
  }

  let lastProgress = 0;
  const ROOM_TARGETS = [0.0, 0.56, 0.695, 0.855, 0.96];

  function applyProgress(pRaw) {
    const p = clamp01(pRaw);
    lastProgress = p;

    // ROOM 1 (0.00 -> 0.48)
    const r1 = clamp01(p / 0.48);
    const r1Exit = easeInOut(clamp01((p - 0.468) / 0.068));

    const introOut = easeOut(clamp01((r1 - 0.03) / 0.14));
    el.intro.style.opacity = (1 - introOut).toFixed(3);
    el.intro.style.transform = `translate3d(0, ${(-28 * introOut).toFixed(1)}px, 0) scale(${(1 - 0.05 * introOut).toFixed(3)})`;
    el.veil.style.opacity = (1 - easeOut(clamp01((r1 - 0.02) / 0.24))).toFixed(3);

    const b1In = easeOut(clamp01((r1 - 0.16) / 0.06));
    const b1Out = easeOut(clamp01((r1 - 0.31) / 0.05));
    el.beatOne.style.opacity = Math.max(0, b1In * (1 - b1Out)).toFixed(3);
    el.beatOne.style.transform = `translate3d(-50%, calc(-50% + ${((1 - b1In) * 18 - b1Out * 16).toFixed(1)}px), 0)`;

    const b2In = easeOut(clamp01((r1 - 0.49) / 0.06));
    const b2Out = easeOut(clamp01((r1 - 0.65) / 0.06));
    el.beatTwo.style.opacity = Math.max(0, b2In * (1 - b2Out)).toFixed(3);
    el.beatTwo.style.transform = `translate3d(-50%, calc(-50% + ${((1 - b2In) * 18 - b2Out * 16).toFixed(1)}px), 0)`;

    // Wrought-iron double doors swing open & camera glides through into candlelit glasshouse
    const gateBloom = easeOut(clamp01(r1 / 0.32));
    const walkThrough = easeInOut(clamp01((r1 - 0.64) / 0.32));
    const gateScale = 1.0 + gateBloom * 0.03 + walkThrough * 1.72;
    const gateOp = (0.76 + gateBloom * 0.24) * (1 - easeInOut(clamp01((r1 - 0.8) / 0.16)));
    el.gateWrap.style.opacity = gateOp.toFixed(3);
    el.gateBox.style.transform = `translate3d(-50%, 0, 0) scale(${gateScale.toFixed(3)})`;

    const swing = easeInOut(clamp01((r1 - 0.36) / 0.32));
    const deg = swing * 112;
    el.leftDoor.style.transform = `rotateY(${(-deg).toFixed(1)}deg)`;
    el.rightDoor.style.transform = `rotateY(${deg.toFixed(1)}deg)`;
    el.shadeL.style.opacity = Math.min(1, swing * 0.72).toFixed(3);
    el.shadeR.style.opacity = Math.min(1, swing * 0.72).toFixed(3);
    const doorFade = 1 - clamp01((swing - 0.84) / 0.16);
    el.leftDoor.style.opacity = doorFade.toFixed(3);
    el.rightDoor.style.opacity = doorFade.toFixed(3);

    drawEmbers(clamp01((r1 - 0.36) / 0.52));

    const courtOp = easeOut(clamp01((r1 - 0.35) / 0.2));
    const courtScale = 1.0 + easeOut(clamp01((r1 - 0.35) / 0.65)) * 0.06 + r1Exit * 0.2;
    el.courtyard.style.opacity = courtOp.toFixed(3);
    el.courtyard.style.transform = `scale(${courtScale.toFixed(3)})`;

    const textIn = easeOut(clamp01((r1 - 0.78) / 0.16));
    const textOp = textIn * (1 - easeOut(clamp01((p - 0.468) / 0.045)));
    el.reveal.style.opacity = textOp.toFixed(3);
    el.reveal.style.transform = `translate3d(-50%, ${((1 - textIn) * 22 - r1Exit * 26).toFixed(1)}px, 0)`;

    el.bloom.style.opacity = r1Exit.toFixed(3);
    setVis(el.r1, 1 - easeOut(clamp01((p - 0.51) / 0.04)));

    if (p < 0.07) {
      el.scrollLbl.textContent = COPY[lang].scroll;
      el.cue.style.opacity = (1 - clamp01(p / 0.06)).toFixed(3);
    } else if (p > 0.415 && p < 0.5) {
      el.scrollLbl.textContent = COPY[lang].scrollMore;
      const inC = easeOut(clamp01((p - 0.415) / 0.035));
      const outC = 1 - clamp01((p - 0.475) / 0.025);
      el.cue.style.opacity = (inC * outC).toFixed(3);
    } else {
      el.cue.style.opacity = "0";
    }

    // ROOM 2 (0.495 -> 0.645)
    const r2In = easeOut(clamp01((p - 0.495) / 0.052));
    const r2Out = easeInOut(clamp01((p - 0.596) / 0.036));
    setVis(el.r2, Math.max(0, r2In * (1 - r2Out)));
    el.r2In.style.opacity = (1 - easeInOut(clamp01((p - 0.592) / 0.026))).toFixed(3);
    el.r2In.style.transform = `translate3d(0, ${((1 - r2In) * 28 - r2Out * 24).toFixed(1)}px, 0) scale(${(0.97 + r2In * 0.03).toFixed(3)})`;

    // ROOM 3 CIRCULAR IRIS (0.615 -> 0.775)
    const r3Iris = easeInOut(clamp01((p - 0.615) / 0.052));
    const r3Out = easeInOut(clamp01((p - 0.742) / 0.036));
    const r3Op = r3Iris > 0.005 ? Math.max(0, 1 - r3Out) : 0;
    el.r3.style.opacity = r3Op.toFixed(3);
    el.r3.style.visibility = r3Op > 0.01 ? "visible" : "hidden";
    el.r3.style.clipPath = `circle(${(r3Iris * 145).toFixed(1)}% at 50% 54%)`;
    el.r3.classList.toggle("is-active", r3Iris > 0.5 && r3Out < 0.45);
    const r3Local = clamp01((p - 0.635) / 0.11);
    const r3TIn = easeOut(clamp01((p - 0.642) / 0.038));
    const r3TOut = easeInOut(clamp01((p - 0.72) / 0.026));
    el.r3In.style.opacity = Math.max(0, r3TIn * (1 - r3TOut)).toFixed(3);
    el.r3In.style.transform = `translate3d(0, ${((1 - r3TIn) * 24 - r3TOut * 18).toFixed(1)}px, 0)`;
    el.r3Photo.style.transform = `translate3d(0, ${(16 - r3Local * 28).toFixed(1)}px, 0) scale(${(1.05 - r3Local * 0.05).toFixed(3)})`;

    // ROOM 4 TWILIGHT BANQUET (0.738 -> 0.908)
    const r4In = easeInOut(clamp01((p - 0.738) / 0.038));
    const r4Out = easeInOut(clamp01((p - 0.872) / 0.036));
    setVis(el.r4, Math.max(0, r4In * (1 - r4Out)));
    const r4Local = clamp01((p - 0.74) / 0.165);
    el.r4Bg.style.transform = `scale(${(1.1 - r4Local * 0.08).toFixed(3)}) translate3d(0, ${(14 - r4Local * 26).toFixed(1)}px, 0)`;
    const r4TIn = easeOut(clamp01((p - 0.754) / 0.03));
    const r4TOut = easeInOut(clamp01((p - 0.858) / 0.024));
    el.r4In.style.opacity = Math.max(0, r4TIn * (1 - r4TOut)).toFixed(3);
    el.r4In.style.transform = `translate3d(0, ${((1 - r4TIn) * 22 - r4TOut * 18).toFixed(1)}px, 0)`;

    const steps = document.querySelectorAll("#schedule-list .cinema-step");
    if (steps.length) {
      const idx = Math.max(0, Math.min(steps.length - 1, Math.floor((p - 0.77) / 0.02)));
      steps.forEach((step, i) => {
        step.classList.toggle("is-lit", p >= 0.766 && i <= idx);
        step.classList.toggle("is-current", p >= 0.766 && i === idx);
      });
    }

    // ROOM 5 WARM IVORY PAPER FINALE (0.872 -> 1.00)
    const r5In = easeOut(clamp01((p - 0.872) / 0.042));
    setVis(el.r5, r5In);
    const r5TIn = easeOut(clamp01((p - 0.888) / 0.034));
    el.r5In.style.opacity = r5TIn.toFixed(3);
    el.r5In.style.transform = `translate3d(0, ${((1 - r5TIn) * 24).toFixed(1)}px, 0)`;

    const isPaper = p >= 0.892;
    el.header.classList.toggle("is-paper", isPaper);
    el.dock.classList.toggle("is-visible", p >= 0.495);
    el.dock.classList.toggle("is-paper", isPaper);

    let active = 0;
    if (p >= 0.885) active = 4;
    else if (p >= 0.75) active = 3;
    else if (p >= 0.625) active = 2;
    else if (p >= 0.495) active = 1;
    el.dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === active);
      d.classList.toggle("is-paper", isPaper);
    });
  }

  function maxScroll() {
    const tr = document.getElementById("cinema-track");
    return Math.max(1, tr.offsetHeight - window.innerHeight);
  }

  function jumpToRoom(idx) {
    window.scrollTo({ top: maxScroll() * ROOM_TARGETS[idx], behavior: "smooth" });
  }

  el.dots.forEach((d) => d.addEventListener("click", () => jumpToRoom(Number(d.dataset.room))));
  document.getElementById("dock-venue").addEventListener("click", () => jumpToRoom(3));

  let tick = false;
  window.addEventListener(
    "scroll",
    () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        applyProgress(window.scrollY / maxScroll());
        tick = false;
      });
    },
    { passive: true }
  );

  // Live countdown
  function tickCountdown() {
    const diff = Math.max(0, new Date(EVENT_ISO).getTime() - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cd-days").textContent = String(d).padStart(3, "0");
    document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // Calendar .ics download
  document.getElementById("btn-calendar").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Laman Janji//Wedding Invite//EN",
      "BEGIN:VEVENT",
      "DTSTART:20271120T094500Z",
      "DTEND:20271120T140000Z",
      "SUMMARY:Wedding of Daniel & Mei Lin",
      "LOCATION:Slate at The Row, 44 Jalan Doraisamy, 50300 Kuala Lumpur",
      "DESCRIPTION:Candlelit Glasshouse Wedding Dinner",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "daniel-mei-lin-wedding.ics";
    a.click();
  });

  // Dialogs
  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = document.getElementById(btn.dataset.open);
      if (dlg && typeof dlg.showModal === "function") dlg.showModal();
    });
  });
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = document.getElementById(btn.dataset.close);
      if (dlg) dlg.close();
    });
  });
  document.querySelectorAll("dialog.lj-dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // RSVP form
  const statusSel = document.getElementById("rsvp-status");
  const paxField = document.getElementById("pax-field");
  statusSel.addEventListener("change", () => {
    paxField.hidden = statusSel.value !== "attending";
  });

  document.getElementById("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvp-name").value.trim();
    if (!name) return;
    const status = statusSel.value;
    const pax = status === "attending" ? Number(document.getElementById("rsvp-pax").value) : 0;
    const wish = document.getElementById("rsvp-wish").value.trim();
    const list = loadRsvps();
    list.unshift({ name, status, pax, wish });
    saveRsvps(list);
    renderRsvps();

    const msg = encodeURIComponent(
      `RSVP for Daniel & Mei Lin\nName: ${name}\nStatus: ${status === "attending" ? "Attending" : "Unable to attend"}${pax ? `\nGuests: ${pax}` : ""}${wish ? `\nWish: ${wish}` : ""}`
    );
    document.getElementById("rsvp-wa").href = `https://wa.me/60138897520?text=${msg}`;
    document.getElementById("rsvp-form").hidden = true;
    document.getElementById("rsvp-done").hidden = false;
  });

  document.getElementById("rsvp-again").addEventListener("click", () => {
    document.getElementById("rsvp-form").reset();
    document.getElementById("rsvp-form").hidden = false;
    document.getElementById("rsvp-done").hidden = true;
    paxField.hidden = false;
  });

  // DuitNow copy
  document.getElementById("copy-acct-btn").addEventListener("click", async () => {
    const btn = document.getElementById("copy-acct-btn");
    try {
      await navigator.clipboard.writeText("114088204419");
      btn.textContent = COPY[lang].copied;
      setTimeout(() => (btn.textContent = COPY[lang].copyAcct), 1800);
    } catch {}
  });

  // CSV export
  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const rows = [["Name", "Status", "Pax", "Wish"]];
    loadRsvps().forEach((r) => rows.push([r.name, r.status, String(r.pax), (r.wish || "").replace(/"/g, '""')]));
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "guest-list.csv";
    a.click();
  });

  renderRsvps();
  applyLang("en");
  applyProgress(0);
})();
