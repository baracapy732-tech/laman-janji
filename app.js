/* ==========================================================================
   Laman Janji Flagship v2 - "The Living Invitation"
   Pure GPU-Composited Interactive Engine (Zero Heavy Shaders, Locked 60fps)
   ========================================================================== */
(function () {
  "use strict";

  const cfg = window.COUPLE_CONFIG;
  if (!cfg) return;

  const params = new URLSearchParams(window.location.search);
  const guestTo = (params.get("to") || "").trim();
  const isNikahVip = (params.get("tier") || "").toLowerCase() === "nikah";
  let lang = (params.get("lang") || cfg.defaultLang || "bm").toLowerCase() === "en" ? "en" : "bm";

  const unlockedSeals = new Set();
  const storyPhotos = [
    "assets/editorial/v9-sabah-coast.webp",
    "assets/editorial/v9-tablescape.webp",
    "assets/editorial/v9-hero-arch.webp"
  ];

  // =========================================================================
  // BILINGUAL DICTIONARY (BM / EN)
  // =========================================================================
  const I18N = {
    bm: {
      gateKicker: "WALIMATULURUS · KOTA KINABALU",
      recipientLabel: "Jemputan Khas Buat",
      recipientDefault: "Tetamu Yang Dihormati",
      holdShort: "TAHAN",
      sealInstruction: "Tekan & tahan untuk masuk",
      sealHolding: "Teruskan menahan...",
      quickOpen: "atau ketik untuk buka terus",
      menuLabel: "Pantas",
      heroEyebrow: "Dengan Penuh Kesyukuran",
      hostsIntro: "Dengan segala hormatnya kami",
      togetherWith: "bersama",
      inviteLine: "menjemput tuan/puan ke majlis walimatulurus puteri dan putera kami",
      dateLabel: "Tarikh",
      venueLabel: "Lokasi",
      hijriNote: "*Tarikh Hijrah tertakluk kepada rukyah dan hisab rasmi.",
      ctaRsvp: "Sahkan Kehadiran",
      ctaMap: "Terokai Peta SICC",
      cdDays: "Hari",
      cdHours: "Jam",
      cdMins: "Minit",
      cdSecs: "Saat",
      storyEyebrow: "Kisah Kami · Boleh Disentuh",
      storyTitle: "Tiga Lembaran Menuju SICC",
      storyHint: "Seret atau ketik kad foto di bawah untuk menyelak setiap bab.",
      sealPromptStory: "Selak untuk buka Mohor 2",
      sealUnlockedStory: "Mohor 2 Dibuka",
      schedEyebrow: "Atur Cara Majlis",
      schedTitle: "Tentatif Hari Bahagia",
      nikahBanner: "Jemputan VIP: Termasuk Majlis Akad Nikah (09:00 AM)",
      saveCalendar: "Simpan ke Kalendar (.ics)",
      saveCalendarShort: "Simpan Kalendar",
      attireEyebrow: "Kod Pemakaian",
      attireTitle: "Rona Lembut & Busana Tradisi",
      attireDesc: "Baju Melayu, Baju Kurung, Batik, atau busana formal moden. Ketik mana-mana rona di bawah untuk padanan inspirasi.",
      attireAvoid: "Mohon elakkan warna putih gading, ivory, atau putih polos yang dikhaskan buat pengantin perempuan.",
      mapEyebrow: "Peta Interaktif · Tanjung Lipat",
      mapTitle: "Terokai SICC Kota Kinabalu",
      mapHint: "Seret peta pesisir atau ketik setiap mercu tanda untuk panduan parkir, surau, drop-off, dan hotel.",
      dragMapHint: "Seret peta untuk meneroka",
      pinBallroom: "Grand Ballroom",
      pinDropoff: "Drop-Off Aras 3",
      pinSurau: "Surau Aras 2",
      pinParking: "Parkir 2 Aras",
      pinHotels: "Hotel Berdekatan",
      copyGrab: "Salin Alamat Grab",
      rsvpEyebrow: "Pengesahan Kehadiran & Pas Digital",
      rsvpTitle: "Simpan Tempat & Pas Kenangan Anda",
      rsvpSub: "Sahkan sebelum 3 April 2027. Jawapan anda akan dilipat menjadi pas jemputan peribadi.",
      lblName: "Nama Penuh",
      lblAttend: "Kehadiran",
      optAttend: "Hadir, Insya-Allah",
      optDecline: "Maaf, Tidak Dapat Hadir",
      lblGuests: "Bilangan Tetamu",
      lblSide: "Pihak Keluarga",
      optBride: "Keluarga Farah (Pengantin Perempuan)",
      optGroom: "Keluarga Denial (Pengantin Lelaki)",
      lblBaby: "Kerusi Bayi (High Chair)",
      optNo: "Tidak Perlu",
      optYes: "Ya, Sediakan 1 Kerusi Bayi",
      lblWish: "Ucapan & Doa Buat Mempelai (Pilihan)",
      btnSubmitRsvp: "Lipat & Cipta Pas Jemputan Saya",
      passGuestFor: "Dikhaskan Buat",
      passTierLbl: "Sesi",
      flipToBack: "Ketik untuk balikkan",
      flipToFront: "Ketik untuk kembali ke hadapan",
      waConfirm: "Hantar Pengesahan WhatsApp",
      editRsvp: "Kemaskini RSVP",
      wishesEyebrow: "Buku Ucapan & Doa",
      wishesTitle: "Titipan Doa Keluarga & Sahabat",
      salamEyebrow: "Tanda Ingatan (Pilihan)",
      salamHeading: "Salam Kaut Digital · DuitNow",
      salamNote: "Kehadiran dan doa restu anda sudah amat bermakna. Ruangan ini disediakan sekadar memudahkan tetamu yang ingin berkongsi tanda ingatan.",
      bankLbl: "Bank",
      accNameLbl: "Nama",
      accNumLbl: "No. Akaun",
      copyAcc: "Salin No. Akaun", downloadQr: "Muat Turun QR", toastQrSaved: "Imej QR dimuat turun ke peranti anda.",
      drawerEyebrow: "Panduan Pantas",
      drawerTitle: "Akses Cepat Tetamu",
      jumpSched: "Atur Cara",
      jumpRsvp: "RSVP & Pas",
      contactsTitle: "Hubungi Keluarga & Penyelaras",
      faqTitle: "Soalan Lazim SICC",
      errName: "Sila masukkan nama penuh anda terlebih dahulu.",
      toastCopiedGrab: "Alamat SICC disalin untuk Grab.",
      toastCopiedAcc: "Nombor akaun disalin.",
      toastCalendar: "Fail kalendar (.ics) telah dimuat turun.",
      toastAllSeals: "Keempat-empat Mohor Kenangan telah dibuka!",
      justNow: "Baru sahaja",
      statusAttend: "HADIR",
      statusDecline: "TIDAK HADIR",
      guestsWord: "Tetamu"
    },
    en: {
      gateKicker: "WEDDING INVITATION · KOTA KINABALU",
      recipientLabel: "Specially Invited",
      recipientDefault: "Honoured Guest",
      holdShort: "HOLD",
      sealInstruction: "Press & hold to enter",
      sealHolding: "Keep holding...",
      quickOpen: "or tap to open directly",
      menuLabel: "Quick",
      heroEyebrow: "With Gratitude & Joy",
      hostsIntro: "With warm hearts and blessings",
      togetherWith: "together with",
      inviteLine: "cordially invite you to celebrate the union of our daughter and son",
      dateLabel: "Date",
      venueLabel: "Venue",
      hijriNote: "*Hijri date is subject to official moonsighting (rukyah & hisab).",
      ctaRsvp: "Confirm Attendance",
      ctaMap: "Explore SICC Map",
      cdDays: "Days",
      cdHours: "Hours",
      cdMins: "Mins",
      cdSecs: "Secs",
      storyEyebrow: "Our Story · Interactive Stack",
      storyTitle: "Three Chapters to SICC",
      storyHint: "Drag, flick, or tap the photo cards below to turn through each chapter.",
      sealPromptStory: "Turn a card to unlock Seal 2",
      sealUnlockedStory: "Seal 2 Unlocked",
      schedEyebrow: "Order of Events",
      schedTitle: "Wedding Day Schedule",
      nikahBanner: "VIP Invitation: Includes Private Akad Nikah (09:00 AM)",
      saveCalendar: "Save to Calendar (.ics)",
      saveCalendarShort: "Save Calendar",
      attireEyebrow: "Dress Code",
      attireTitle: "Soft Tones & Traditional Formal",
      attireDesc: "Baju Melayu, Baju Kurung, Batik, or modern formal wear. Tap any fabric swatch below for colour inspiration.",
      attireAvoid: "Kindly avoid ivory, off-white, or pure white, which are reserved for the bride.",
      mapEyebrow: "Interactive Map · Tanjung Lipat",
      mapTitle: "Explore SICC Kota Kinabalu",
      mapHint: "Drag the coastal map or tap each landmark for parking, surau, drop-off, and nearby hotels.",
      dragMapHint: "Drag map to explore",
      pinBallroom: "Grand Ballroom",
      pinDropoff: "Level 3 Drop-Off",
      pinSurau: "Level 2 Surau",
      pinParking: "Covered Parking",
      pinHotels: "Nearby Hotels",
      copyGrab: "Copy Grab Address",
      rsvpEyebrow: "RSVP & Digital Keepsake Pass",
      rsvpTitle: "Reserve Your Seat & Keepsake Pass",
      rsvpSub: "Please respond before 3 April 2027. Your reply folds into a personalized wedding pass.",
      lblName: "Full Name",
      lblAttend: "Attendance",
      optAttend: "Joyfully Attending",
      optDecline: "Regretfully Unable to Attend",
      lblGuests: "Number of Guests",
      lblSide: "Family Side",
      optBride: "Farah's Family (Bride)",
      optGroom: "Denial's Family (Groom)",
      lblBaby: "Baby High Chair",
      optNo: "Not Needed",
      optYes: "Yes, Reserve 1 High Chair",
      lblWish: "Blessings & Wishes for the Couple (Optional)",
      btnSubmitRsvp: "Fold & Create My Keepsake Pass",
      passGuestFor: "Prepared For",
      passTierLbl: "Session",
      flipToBack: "Tap to flip over",
      flipToFront: "Tap to flip back",
      waConfirm: "Send WhatsApp Confirmation",
      editRsvp: "Update RSVP",
      wishesEyebrow: "Guestbook & Prayers",
      wishesTitle: "Wishes from Family & Friends",
      salamEyebrow: "Token of Love (Optional)",
      salamHeading: "Digital Salam Kaut · DuitNow",
      salamNote: "Your presence and prayers mean everything to us. This space is shared simply for guests who wish to send a token.",
      bankLbl: "Bank",
      accNameLbl: "Account Name",
      accNumLbl: "Account No.",
      copyAcc: "Copy Account No.", downloadQr: "Download QR Image", toastQrSaved: "QR image downloaded to your device.",
      drawerEyebrow: "Quick Guide",
      drawerTitle: "Guest Concierge",
      jumpSched: "Schedule",
      jumpRsvp: "RSVP & Pass",
      contactsTitle: "Family & Coordinator Contacts",
      faqTitle: "SICC Guest FAQs",
      errName: "Please enter your full name first.",
      toastCopiedGrab: "SICC address copied for Grab.",
      toastCopiedAcc: "Account number copied.",
      toastCalendar: "Calendar file (.ics) downloaded.",
      toastAllSeals: "All 4 Keepsake Seals unlocked!",
      justNow: "Just now",
      statusAttend: "ATTENDING",
      statusDecline: "UNABLE TO ATTEND",
      guestsWord: "Guests"
    }
  };

  const LANDMARKS = {
    ballroom: {
      x: 452, y: 254,
      kicker: { bm: "MERCU TANDA 01 · DEWAN UTAMA", en: "LANDMARK 01 · MAIN HALL" },
      title: { bm: "Grand Ballroom, SICC", en: "Grand Ballroom, SICC" },
      body: {
        bm: "Tanjung Lipat, Jalan Tun Fuad Stephens, 88400 Kota Kinabalu. Ketibaan tetamu bermula 11:30 pagi hingga 4:00 petang.",
        en: "Tanjung Lipat, Jalan Tun Fuad Stephens, 88400 Kota Kinabalu. Guest reception runs from 11:30 AM to 4:00 PM."
      }
    },
    dropoff: {
      x: 445, y: 316,
      kicker: { bm: "MERCU TANDA 02 · AKSES MESRA WARGA EMAS", en: "LANDMARK 02 · STEP-FREE ACCESS" },
      title: { bm: "Drop-Off Utama Aras 3", en: "Level 3 Main Entrance Drop-Off" },
      body: {
        bm: "Laluan turun tetamu tanpa tangga di pintu utama Aras 3, sesuai untuk warga emas, kerusi roda, dan kereta sorong bayi.",
        en: "Step-free main entrance drop-off at Level 3, ideal for elderly guests, wheelchairs, and baby strollers."
      }
    },
    surau: {
      x: 382, y: 264,
      kicker: { bm: "MERCU TANDA 03 · KEMUDAHAN SOLAT", en: "LANDMARK 03 · PRAYER ROOMS" },
      title: { bm: "Surau Lelaki & Wanita (Aras 2)", en: "Male & Female Surau (Level 2)" },
      body: {
        bm: "Ruang solat berasingan yang selesa di Aras 2 SICC. Waktu Zohor di Kota Kinabalu pada pertengahan April sekitar 12:20 tengah hari.",
        en: "Comfortable separate prayer rooms on Level 2 of SICC. Zohor prayer in Kota Kinabalu in mid-April is around 12:20 PM."
      }
    },
    parking: {
      x: 328, y: 329,
      kicker: { bm: "MERCU TANDA 04 · PARKIR BERBUMBUNG", en: "LANDMARK 04 · COVERED PARKING" },
      title: { bm: "Parkir Berbumbung 2 Aras (Tanpa Tunai)", en: "2-Level Covered Parking (Cashless)" },
      body: {
        bm: "Sistem tanpa tiket dan tanpa tunai (kad debit/kredit sahaja). 15 minit pertama percuma, kadar maksimum RM3.78 sehari. Pejabat parkir di Aras 1, Tiang E18.",
        en: "Ticketless and cashless (debit/credit card only). First 15 minutes free, capped at RM3.78 per day. Parking office at Level 1, Pillar E18."
      }
    },
    hotels: {
      x: 724, y: 410,
      kicker: { bm: "MERCU TANDA 05 · PENGINAPAN BERDEKATAN", en: "LANDMARK 05 · NEARBY STAYS" },
      title: { bm: "4 Hotel Berdekatan SICC (4–8 Minit)", en: "4 Nearby Hotels (4–8 Min Drive)" },
      body: {
        bm: "Mercure KK City Centre (1.2 km) · Grandis Hotels Suria Sabah (1.3 km) · The Jesselton Hotel (1.6 km) · Hyatt Regency Kinabalu (1.7 km).",
        en: "Mercure KK City Centre (1.2 km) · Grandis Hotels Suria Sabah (1.3 km) · The Jesselton Hotel (1.6 km) · Hyatt Regency Kinabalu (1.7 km)."
      }
    }
  };

  // =========================================================================
  // HELPERS: TOAST, SEALS, MUSIC
  // =========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  function unlockSeal(num) {
    if (unlockedSeals.has(num)) return;
    unlockedSeals.add(num);
    const dot = document.querySelector(`.k-seal[data-seal="${num}"]`);
    if (dot) dot.classList.add("unlocked");
    if (unlockedSeals.size === 4) {
      showToast(I18N[lang].toastAllSeals);
    }
  }

  const bgmAudio = document.getElementById("bgmAudio");
  const musicToggle = document.getElementById("musicToggle");
  let musicPlaying = false;

  function setMusicState(play) {
    if (!bgmAudio || !musicToggle) return;
    if (play) {
      bgmAudio.volume = 0.25;
      const p = bgmAudio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          musicPlaying = true;
          musicToggle.setAttribute("aria-pressed", "true");
        }).catch(() => {
          musicPlaying = false;
          musicToggle.setAttribute("aria-pressed", "false");
        });
      }
    } else {
      bgmAudio.pause();
      musicPlaying = false;
      musicToggle.setAttribute("aria-pressed", "false");
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => setMusicState(!musicPlaying));
  }

  // =========================================================================
  // ACT 1: PRESS-AND-HOLD WAX SEAL GATE
  // =========================================================================
  const sealGate = document.getElementById("sealGate");
  const waxSealBtn = document.getElementById("waxSealBtn");
  const sealRing = document.getElementById("sealRing");
  const gateBloom = document.getElementById("gateBloom");
  const sealInstruction = document.getElementById("sealInstruction");
  const quickOpenBtn = document.getElementById("quickOpenBtn");
  const RING_CIRC = 333.01;
  const HOLD_MS = 1050;

  let isGateOpen = false;
  let holdStart = 0;
  let holdRaf = 0;
  let isHolding = false;

  function openInvitation() {
    if (isGateOpen) return;
    isGateOpen = true;
    cancelAnimationFrame(holdRaf);
    if (sealRing) sealRing.style.strokeDashoffset = "0";
    if (sealGate) sealGate.classList.add("is-opening");
    document.body.classList.remove("gate-locked");
    unlockSeal(1);
    setMusicState(true);

    setTimeout(() => {
      if (sealGate) sealGate.classList.add("is-gone");
      triggerVisibleReveals();
    }, 850);
  }

  function updateHoldFrame(now) {
    if (!isHolding || isGateOpen) return;
    const elapsed = now - holdStart;
    const ratio = Math.min(1, elapsed / HOLD_MS);
    if (sealRing) sealRing.style.strokeDashoffset = String(RING_CIRC * (1 - ratio));
    if (gateBloom) {
      gateBloom.style.opacity = String(0.2 + ratio * 0.8);
      gateBloom.style.transform = `scale(${0.65 + ratio * 0.7})`;
    }
    if (ratio >= 1) {
      openInvitation();
      return;
    }
    holdRaf = requestAnimationFrame(updateHoldFrame);
  }

  function startHold(e) {
    if (isGateOpen) return;
    if (e && e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    if (e && e.type === "keydown") e.preventDefault();
    if (isHolding) return;
    isHolding = true;
    holdStart = performance.now();
    waxSealBtn.classList.add("is-holding");
    if (sealInstruction) sealInstruction.textContent = I18N[lang].sealHolding;
    holdRaf = requestAnimationFrame(updateHoldFrame);
  }

  function stopHold() {
    if (!isHolding || isGateOpen) return;
    isHolding = false;
    cancelAnimationFrame(holdRaf);
    waxSealBtn.classList.remove("is-holding");
    if (sealRing) sealRing.style.strokeDashoffset = String(RING_CIRC);
    if (gateBloom) {
      gateBloom.style.opacity = "0";
      gateBloom.style.transform = "scale(0.6)";
    }
    if (sealInstruction) sealInstruction.textContent = I18N[lang].sealInstruction;
  }

  if (waxSealBtn) {
    waxSealBtn.addEventListener("pointerdown", startHold);
    window.addEventListener("pointerup", stopHold);
    window.addEventListener("pointercancel", stopHold);
    waxSealBtn.addEventListener("keydown", startHold);
    waxSealBtn.addEventListener("keyup", stopHold);
  }

  if (quickOpenBtn) {
    quickOpenBtn.addEventListener("click", openInvitation);
  }

  // =========================================================================
  // PERSONALIZED RECIPIENT (?to=) & COUNTDOWN
  // =========================================================================
  const recipientDisplay = document.getElementById("recipientNameDisplay");
  const guestNameInput = document.getElementById("guestName");
  const heroGuestPill = document.getElementById("heroGuestPill");

  function syncRecipient() {
    if (recipientDisplay) {
      recipientDisplay.textContent = guestTo || I18N[lang].recipientDefault;
    }
    if (guestTo && guestNameInput && !guestNameInput.value) {
      guestNameInput.value = guestTo;
    }
    if (guestTo && heroGuestPill) {
      heroGuestPill.textContent = lang === "bm" ? `Jemputan Khas · ${guestTo}` : `Specially For · ${guestTo}`;
    } else if (heroGuestPill) {
      heroGuestPill.textContent = I18N[lang].heroEyebrow;
    }
  }

  const targetTime = new Date(isNikahVip ? cfg.nikahStartISO : cfg.receptionStartISO).getTime();
  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("cdDays", String(d).padStart(3, "0"));
    set("cdHours", String(h).padStart(2, "0"));
    set("cdMins", String(m).padStart(2, "0"));
    set("cdSecs", String(s).padStart(2, "0"));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================================
  // ACT 2B: PLAYABLE STORY STACK (DRAG / FLICK / TAP)
  // =========================================================================
  const storyDeck = document.getElementById("storyDeck");
  const storyIndexLabel = document.getElementById("storyIndexLabel");
  const storySealBadge = document.getElementById("storySealBadge");
  let storyOrder = [0, 1, 2];

  function renderStoryDeck() {
    if (!storyDeck) return;
    storyDeck.textContent = "";
    const total = storyOrder.length;

    // Render back-to-front so top card is last in DOM
    for (let i = total - 1; i >= 0; i--) {
      const idx = storyOrder[i];
      const item = cfg.story[idx];
      const card = document.createElement("article");
      card.className = "story-card";
      card.dataset.depth = String(i);

      const scale = 1 - i * 0.045;
      const translateY = i * 14;
      const rotate = i === 0 ? 0 : (i === 1 ? 2.2 : -2.2);
      card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      card.style.opacity = String(1 - i * 0.14);
      card.style.zIndex = String(total - i);

      const img = document.createElement("img");
      img.className = "story-card-photo";
      img.src = storyPhotos[idx % storyPhotos.length];
      img.alt = item.title[lang];

      const body = document.createElement("div");
      body.className = "story-card-body";

      const yr = document.createElement("span");
      yr.className = "story-year";
      yr.textContent = item.year;

      const h3 = document.createElement("h3");
      h3.className = "story-card-title";
      h3.textContent = item.title[lang];

      const p = document.createElement("p");
      p.className = "story-card-text";
      p.textContent = item.body[lang];

      body.append(yr, h3, p);
      card.append(img, body);

      if (i === 0) attachCardDrag(card);
      storyDeck.appendChild(card);
    }

    if (storyIndexLabel) {
      storyIndexLabel.textContent = `0${storyOrder[0] + 1} / 0${total}`;
    }
    if (storySealBadge) {
      storySealBadge.textContent = unlockedSeals.has(2) ? I18N[lang].sealUnlockedStory : I18N[lang].sealPromptStory;
    }
  }

  function advanceStory(dir) {
    if (dir >= 0) {
      storyOrder.push(storyOrder.shift());
    } else {
      storyOrder.unshift(storyOrder.pop());
    }
    unlockSeal(2);
    renderStoryDeck();
  }

  function attachCardDrag(card) {
    let startX = 0;
    let dx = 0;
    let dragging = false;

    card.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      dx = 0;
      card.classList.add("is-dragging");
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      const rot = dx * 0.055;
      card.style.transform = `translate3d(${dx}px, ${Math.abs(dx) * 0.05}px, 0) rotate(${rot}deg)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("is-dragging");
      if (Math.abs(dx) > 75) {
        const flyDir = dx > 0 ? 1 : -1;
        card.style.transition = "transform 0.35s ease, opacity 0.35s ease";
        card.style.transform = `translate3d(${flyDir * 380}px, 24px, 0) rotate(${flyDir * 16}deg)`;
        card.style.opacity = "0";
        setTimeout(() => advanceStory(1), 240);
      } else if (Math.abs(dx) < 8) {
        advanceStory(1);
      } else {
        card.style.transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
      }
    };

    card.addEventListener("pointerup", endDrag);
    card.addEventListener("pointercancel", endDrag);
  }

  const storyPrev = document.getElementById("storyPrev");
  const storyNext = document.getElementById("storyNext");
  if (storyPrev) storyPrev.addEventListener("click", () => advanceStory(-1));
  if (storyNext) storyNext.addEventListener("click", () => advanceStory(1));

  // =========================================================================
  // ACT 2C: SCHEDULE, ATTIRE SWATCHES & CALENDAR (.ICS)
  // =========================================================================
  const timelineList = document.getElementById("timelineList");
  const nikahTierBanner = document.getElementById("nikahTierBanner");
  const swatchRow = document.getElementById("swatchRow");
  const swatchReadout = document.getElementById("swatchReadout");
  let activeSwatchIdx = 0;

  function renderScheduleAndAttire() {
    if (nikahTierBanner) {
      nikahTierBanner.classList.toggle("hidden", !isNikahVip);
    }
    if (timelineList) {
      timelineList.textContent = "";
      const items = isNikahVip ? [...cfg.scheduleNikah, ...cfg.scheduleReception] : cfg.scheduleReception;
      items.forEach((ev) => {
        const li = document.createElement("li");
        li.className = "timeline-item";
        const t = document.createElement("p");
        t.className = "timeline-time";
        t.textContent = ev.time;
        const h = document.createElement("h3");
        h.className = "timeline-title";
        h.textContent = ev.title[lang];
        const d = document.createElement("p");
        d.className = "timeline-desc";
        d.textContent = ev.desc[lang];
        li.append(t, h, d);
        timelineList.appendChild(li);
      });
    }

    if (swatchRow && swatchReadout) {
      swatchRow.textContent = "";
      cfg.dressCodeSwatches.forEach((sw, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "swatch-btn" + (idx === activeSwatchIdx ? " active" : "");
        btn.style.backgroundColor = sw.hex;
        btn.setAttribute("aria-label", sw[lang]);
        btn.addEventListener("click", () => {
          activeSwatchIdx = idx;
          renderScheduleAndAttire();
        });
        swatchRow.appendChild(btn);
      });
      const current = cfg.dressCodeSwatches[activeSwatchIdx];
      swatchReadout.textContent = `${current.bm} · ${current.en}`;
    }
  }

  function downloadICS() {
    const startUtc = isNikahVip ? "20270417T013000Z" : "20270417T033000Z";
    const endUtc = "20270417T080000Z";
    const summary = `Walimatulurus ${cfg.coupleShort.bride} & ${cfg.coupleShort.groom}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Laman Janji//Wedding Invite//EN",
      "BEGIN:VEVENT",
      `DTSTART:${startUtc}`,
      `DTEND:${endUtc}`,
      `SUMMARY:${summary}`,
      `LOCATION:${cfg.venue.name}, ${cfg.venue.address}`,
      `DESCRIPTION:${cfg.coupleFull.bride} & ${cfg.coupleFull.groom} (${cfg.hashtag})`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Farah-Denial-SICC-2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(I18N[lang].toastCalendar);
  }

  const downloadIcsBtn = document.getElementById("downloadIcsBtn");
  const passIcsBtn = document.getElementById("passIcsBtn");
  if (downloadIcsBtn) downloadIcsBtn.addEventListener("click", downloadICS);
  if (passIcsBtn) passIcsBtn.addEventListener("click", downloadICS);

  // =========================================================================
  // ACT 3: PLAYABLE SICC & TANJUNG LIPAT MINI-MAP
  // =========================================================================
  const mapViewport = document.getElementById("mapViewport");
  const mapCanvas = document.getElementById("mapCanvas");
  const mapPills = document.getElementById("mapPills");
  const mapPins = Array.from(document.querySelectorAll(".map-pin"));
  let activePinKey = "ballroom";
  let panX = 0;
  let panY = 0;

  function clampPan(x, y) {
    if (!mapViewport) return { x: 0, y: 0 };
    const vw = mapViewport.clientWidth || 360;
    const vh = mapViewport.clientHeight || 360;
    const minX = Math.min(0, vw - 900);
    const minY = Math.min(0, vh - 540);
    return {
      x: Math.max(minX, Math.min(0, x)),
      y: Math.max(minY, Math.min(0, y))
    };
  }

  function applyMapTransform() {
    if (mapCanvas) {
      mapCanvas.style.transform = `translate3d(${panX}px, ${panY}px, 0)`;
    }
  }

  function focusLandmark(key, userTriggered) {
    const lm = LANDMARKS[key];
    if (!lm) return;
    activePinKey = key;

    if (mapViewport) {
      const vw = mapViewport.clientWidth || 360;
      const vh = mapViewport.clientHeight || 360;
      const clamped = clampPan(vw / 2 - lm.x, vh / 2 - lm.y);
      panX = clamped.x;
      panY = clamped.y;
      applyMapTransform();
    }

    mapPins.forEach((p) => p.classList.toggle("active", p.dataset.pin === key));
    if (mapPills) {
      Array.from(mapPills.children).forEach((b) => b.classList.toggle("active", b.dataset.pin === key));
    }

    const kicker = document.getElementById("mapInfoKicker");
    const title = document.getElementById("mapInfoTitle");
    const body = document.getElementById("mapInfoBody");
    if (kicker) kicker.textContent = lm.kicker[lang];
    if (title) title.textContent = lm.title[lang];
    if (body) body.textContent = lm.body[lang];

    if (userTriggered) unlockSeal(3);
  }

  function renderMapPills() {
    if (!mapPills) return;
    mapPills.textContent = "";
    const order = [
      { key: "ballroom", i18n: "pinBallroom" },
      { key: "dropoff", i18n: "pinDropoff" },
      { key: "surau", i18n: "pinSurau" },
      { key: "parking", i18n: "pinParking" },
      { key: "hotels", i18n: "pinHotels" }
    ];
    order.forEach((o) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-pill" + (o.key === activePinKey ? " active" : "");
      btn.dataset.pin = o.key;
      btn.textContent = I18N[lang][o.i18n];
      btn.addEventListener("click", () => focusLandmark(o.key, true));
      mapPills.appendChild(btn);
    });
  }

  mapPins.forEach((pin) => {
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      focusLandmark(pin.dataset.pin, true);
    });
  });

  if (mapViewport) {
    let isPanning = false;
    let startPX = 0;
    let startPY = 0;
    let origX = 0;
    let origY = 0;

    mapViewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".map-pin")) return;
      isPanning = true;
      startPX = e.clientX;
      startPY = e.clientY;
      origX = panX;
      origY = panY;
      mapViewport.classList.add("is-panning");
      mapViewport.setPointerCapture(e.pointerId);
    });

    mapViewport.addEventListener("pointermove", (e) => {
      if (!isPanning) return;
      const clamped = clampPan(origX + (e.clientX - startPX), origY + (e.clientY - startPY));
      panX = clamped.x;
      panY = clamped.y;
      applyMapTransform();
    });

    const stopPan = () => {
      if (!isPanning) return;
      isPanning = false;
      mapViewport.classList.remove("is-panning");
      unlockSeal(3);
    };
    mapViewport.addEventListener("pointerup", stopPan);
    mapViewport.addEventListener("pointercancel", stopPan);
  }

  // Venue Links & Grab Copy
  const wazeLink = document.getElementById("wazeLink");
  const gmapsLink = document.getElementById("gmapsLink");
  const drawerWaze = document.getElementById("drawerWaze");
  const drawerGmaps = document.getElementById("drawerGmaps");
  if (wazeLink) wazeLink.href = cfg.venue.wazeUrl;
  if (gmapsLink) gmapsLink.href = cfg.venue.googleMapsUrl;
  if (drawerWaze) drawerWaze.href = cfg.venue.wazeUrl;
  if (drawerGmaps) drawerGmaps.href = cfg.venue.googleMapsUrl;

  const copyGrabBtn = document.getElementById("copyGrabBtn");
  if (copyGrabBtn) {
    copyGrabBtn.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(cfg.venue.grabAddress).catch(() => {});
      }
      showToast(I18N[lang].toastCopiedGrab);
    });
  }

  // =========================================================================
  // ACT 4: FOLDING KEEPSAKE RSVP PASS (ORIGAMI FINALE)
  // =========================================================================
  const rsvpForm = document.getElementById("rsvpForm");
  const rsvpError = document.getElementById("rsvpError");
  const attendanceSel = document.getElementById("attendance");
  const guestCountGroup = document.getElementById("guestCountGroup");
  const keepsakePassWrap = document.getElementById("keepsakePassWrap");
  const passCard = document.getElementById("passCard");
  const editRsvpBtn = document.getElementById("editRsvpBtn");
  let lastSubmitTs = 0;

  if (attendanceSel && guestCountGroup) {
    attendanceSel.addEventListener("change", () => {
      guestCountGroup.style.opacity = attendanceSel.value === "tidak" ? "0.45" : "1";
    });
  }

  if (passCard) {
    passCard.addEventListener("click", () => passCard.classList.toggle("is-flipped"));
    passCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        passCard.classList.toggle("is-flipped");
      }
    });
  }

  if (editRsvpBtn) {
    editRsvpBtn.addEventListener("click", () => {
      if (keepsakePassWrap) keepsakePassWrap.classList.add("hidden");
      if (rsvpForm) {
        rsvpForm.classList.remove("hidden", "is-folding");
      }
    });
  }

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Honeypot & throttle guard
      const hp = document.getElementById("websiteField");
      if (hp && hp.value.trim() !== "") return;
      if (Date.now() - lastSubmitTs < 1500) return;

      const name = (document.getElementById("guestName").value || "").trim();
      if (!name) {
        if (rsvpError) {
          rsvpError.textContent = I18N[lang].errName;
          rsvpError.classList.remove("hidden");
        }
        return;
      }
      if (rsvpError) rsvpError.classList.add("hidden");
      lastSubmitTs = Date.now();

      const attend = document.getElementById("attendance").value;
      const count = document.getElementById("guestCount").value;
      const side = document.getElementById("familySide").value;
      const baby = document.getElementById("babyChair").value;
      const wish = (document.getElementById("guestWish").value || "").trim();

      // Populate Personalized Foil Pass
      document.getElementById("passGuestName").textContent = name;
      document.getElementById("passStatusBadge").textContent =
        attend === "hadir" ? I18N[lang].statusAttend : I18N[lang].statusDecline;
      document.getElementById("passMetaLine").textContent =
        attend === "hadir"
          ? `${count} ${I18N[lang].guestsWord} · Grand Ballroom, SICC`
          : `Grand Ballroom, SICC · Kota Kinabalu`;
      document.getElementById("passTierVal").textContent = isNikahVip
        ? "09:00 AM · Nikah & Resepsi"
        : "11:30 AM · Resepsi";

      const waMsg = encodeURIComponent(
        `Assalamualaikum, saya ${name} mengesahkan RSVP majlis Farah & Denial (17 April 2027, SICC): ${
          attend === "hadir" ? `Hadir (${count} tetamu)` : "Tidak dapat hadir"
        }${baby === "ya" ? ", perlukan 1 kerusi bayi" : ""}.${wish ? ` Ucapan: ${wish}` : ""}`
      );
      document.getElementById("waConfirmBtn").href = `https://wa.me/${cfg.rsvpWhatsappPhone}?text=${waMsg}`;

      // Append Wish Safely via textContent (Zero XSS)
      if (wish) {
        wishesData.unshift({
          name,
          side,
          message: wish,
          dateLabel: I18N[lang].justNow
        });
        renderWishes();
      }

      // 3D Fold-to-Keepsake Pass Choreography
      rsvpForm.classList.add("is-folding");
      setTimeout(() => {
        rsvpForm.classList.add("hidden");
        if (passCard) passCard.classList.remove("is-flipped");
        if (keepsakePassWrap) keepsakePassWrap.classList.remove("hidden");
        unlockSeal(4);
      }, 420);
    });
  }

  // =========================================================================
  // ACT 5: WISHES WALL, SALAM KAUT & QUICK CONCIERGE DRAWER
  // =========================================================================
  const wishesData = [...cfg.initialWishes];
  const wishesGrid = document.getElementById("wishesGrid");

  function renderWishes() {
    if (!wishesGrid) return;
    wishesGrid.textContent = "";
    wishesData.forEach((w) => {
      const card = document.createElement("article");
      card.className = "wish-card";
      const msg = document.createElement("p");
      msg.className = "wish-message";
      msg.textContent = `“${w.message}”`;
      const foot = document.createElement("div");
      foot.className = "wish-foot";
      const author = document.createElement("span");
      author.className = "wish-author";
      author.textContent = w.name;
      const dt = document.createElement("span");
      dt.textContent = w.dateLabel;
      foot.append(author, dt);
      card.append(msg, foot);
      wishesGrid.appendChild(card);
    });
  }

  // Salam Kaut Expandable
  const salamToggle = document.getElementById("salamToggle");
  const salamPanel = document.getElementById("salamPanel");
  const copyAccBtn = document.getElementById("copyAccBtn");

  if (salamToggle && salamPanel) {
    salamToggle.addEventListener("click", () => {
      const open = salamToggle.getAttribute("aria-expanded") === "true";
      salamToggle.setAttribute("aria-expanded", String(!open));
      salamPanel.classList.toggle("hidden", open);
    });
  }
  if (copyAccBtn) {
    copyAccBtn.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(cfg.salamKaut.accountNumber.replace(/\s+/g, "")).catch(() => {});
      }
      showToast(I18N[lang].toastCopiedAcc);
    });
  }

  // Concierge Drawer
  const menuToggle = document.getElementById("menuToggle");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const conciergeDrawer = document.getElementById("conciergeDrawer");

  function setDrawer(open) {
    if (!conciergeDrawer || !drawerBackdrop || !menuToggle) return;
    conciergeDrawer.classList.toggle("is-open", open);
    conciergeDrawer.setAttribute("aria-hidden", String(!open));
    drawerBackdrop.classList.toggle("hidden", !open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle) menuToggle.addEventListener("click", () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".drawer-jump").forEach((el) => {
    el.addEventListener("click", () => setDrawer(false));
  });

  function renderDrawerLists() {
    const contactList = document.getElementById("contactList");
    if (contactList) {
      contactList.textContent = "";
      cfg.contacts.forEach((c) => {
        const li = document.createElement("li");
        li.className = "contact-row";
        const info = document.createElement("div");
        const nm = document.createElement("p");
        nm.className = "contact-name";
        nm.textContent = c.name;
        const rl = document.createElement("p");
        rl.className = "contact-role";
        rl.textContent = c.role[lang];
        info.append(nm, rl);
        const wa = document.createElement("a");
        wa.className = "contact-wa";
        wa.href = `https://wa.me/${c.phone}`;
        wa.target = "_blank";
        wa.rel = "noopener noreferrer";
        wa.textContent = "WhatsApp";
        li.append(info, wa);
        contactList.appendChild(li);
      });
    }

    const faqList = document.getElementById("faqList");
    if (faqList) {
      faqList.textContent = "";
      cfg.faqs.forEach((f) => {
        const det = document.createElement("details");
        det.className = "faq-item";
        const sum = document.createElement("summary");
        sum.textContent = f.q[lang];
        const p = document.createElement("p");
        p.textContent = f.a[lang];
        det.append(sum, p);
        faqList.appendChild(det);
      });
    }
  }

  // =========================================================================
  // LANGUAGE SWITCH & STATIC CONFIG POPULATION
  // =========================================================================
  const langToggle = document.getElementById("langToggle");

  function applyLanguage() {
    document.documentElement.lang = lang === "bm" ? "ms" : "en";
    if (langToggle) langToggle.textContent = lang === "bm" ? "EN" : "BM";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });

    document.getElementById("heroDateMain").textContent = cfg.dateDisplay[lang];
    document.getElementById("heroHijri").textContent = `${cfg.hijriDate[lang]}*`;
    document.getElementById("gateDateLine").textContent = `${cfg.dateDisplay[lang]} · SICC Kota Kinabalu`;

    document.getElementById("quranArabic").textContent = cfg.quran.arabic;
    document.getElementById("quranTrans").textContent = `“${cfg.quran[lang]}”`;
    document.getElementById("quranSource").textContent = cfg.quran.source;

    document.getElementById("passDoaArabic").textContent = cfg.doa.arabic;
    document.getElementById("passDoaRumi").textContent = cfg.doa.rumi;
    document.getElementById("passDoaTrans").textContent = cfg.doa[lang];
    document.getElementById("passDoaSource").textContent = cfg.doa.source;

    document.getElementById("salamBank").textContent = cfg.salamKaut.bankName;
    document.getElementById("salamAccName").textContent = cfg.salamKaut.accountName;
    document.getElementById("salamAccNum").textContent = cfg.salamKaut.accountNumber;

    syncRecipient();
    renderStoryDeck();
    renderScheduleAndAttire();
    renderMapPills();
    focusLandmark(activePinKey, false);
    renderWishes();
    renderDrawerLists();
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      lang = lang === "bm" ? "en" : "bm";
      applyLanguage();
    });
  }

  // =========================================================================
  // INTERSECTION OBSERVER REVEALS
  // =========================================================================
  const revealEls = Array.from(document.querySelectorAll(".reveal-up"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));

  function triggerVisibleReveals() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("in-view");
      }
    });
  }

  // Boot Initial Render
  applyLanguage();
  window.addEventListener("resize", () => focusLandmark(activePinKey, false));
})();
