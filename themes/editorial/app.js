// Laman Janji Theme 2: Candlelit Glasshouse Editorial
// Full EN/BM toggle, personalized ?to=&pax=, countdown, .ics save, RSVP, wishes, DuitNow copy, downloadable guest list.

(() => {
  const EVENT_ISO = "2027-11-20T18:00:00+08:00";
  const STORE_KEY = "lj_theme2_rsvps_v1";

  const COPY = {
    en: {
      music: "Music",
      musicOn: "Playing",
      openBtn: "View Invitation",
      heroDate: "Saturday, 20 November 2027",
      guestPrefix: "Prepared for",
      inviteLine:
        "Together with their families, Daniel Tan Wei Ming and Ong Mei Lin joyfully invite you to celebrate their marriage at an evening glasshouse dinner in Kuala Lumpur.",
      groomParents: "Parents of the Groom",
      brideParents: "Parents of the Bride",
      days: "Days",
      hours: "Hours",
      mins: "Minutes",
      secs: "Seconds",
      storyTitle: "Two families, one candlelit table.",
      storyBody:
        "Join us as twilight falls over the courtyard. We are keeping the evening intimate, unhurried, and full of good food, warm conversation, and the people who shaped our story.",
      attireTitle: "Dress Code",
      attireNote: "Formal evening wear in obsidian black, warm ivory, espresso, or muted champagne.",
      scheduleTitle: "Order of the Evening",
      venueNote: "Complimentary valet parking available at the Doraisamy drop-off porch.",
      saveDate: "Save Date",
      rsvpCtaTitle: "We would love to save you a seat.",
      rsvpCtaSub: "Kindly confirm your attendance before 15 October 2027.",
      confirmRsvp: "Confirm RSVP",
      giftBtn: "DuitNow Gift",
      contactsBtn: "Contacts",
      wishesTitle: "Guest Wishes",
      hostBtn: "Guest List (Host)",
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
        { time: "5:45 PM", title: "Guest Arrival", detail: "Welcome mocktails and string quartet inside the courtyard." },
        { time: "6:30 PM", title: "Vows & Ring Exchange", detail: "Candlelit ceremony witnessed by family and close friends." },
        { time: "7:30 PM", title: "Glasshouse Dinner", detail: "Four-course tasting menu and family toasts." },
        { time: "9:30 PM", title: "Portraits & Music", detail: "Evening portraits, dessert table, and farewells." },
      ],
    },
    bm: {
      music: "Muzik",
      musicOn: "Dimainkan",
      openBtn: "Lihat Jemputan",
      heroDate: "Sabtu, 20 November 2027",
      guestPrefix: "Khas buat",
      inviteLine:
        "Bersama kedua-dua belah keluarga, Daniel Tan Wei Ming dan Ong Mei Lin dengan penuh gembira menjemput anda ke majlis makan malam perkahwinan kami di Kuala Lumpur.",
      groomParents: "Ibu Bapa Pengantin Lelaki",
      brideParents: "Ibu Bapa Pengantin Perempuan",
      days: "Hari",
      hours: "Jam",
      mins: "Minit",
      secs: "Saat",
      storyTitle: "Dua keluarga, satu meja bercahaya lilin.",
      storyBody:
        "Sertai kami sewaktu senja menyapa halaman kaca ini. Kami meraikan malam yang hangat, tenang, dan penuh kenangan bersama insan tersayang.",
      attireTitle: "Nota Pakaian",
      attireNote: "Pakaian formal malam dalam tona hitam obsidian, gading hangat, espresso, atau champagne lembut.",
      scheduleTitle: "Atur Cara Malam",
      venueNote: "Parkir valet percuma disediakan di pintu masuk Doraisamy.",
      saveDate: "Simpan Tarikh",
      rsvpCtaTitle: "Kami berbesar hati menyimpan kerusi buat anda.",
      rsvpCtaSub: "Mohon sahkan kehadiran sebelum 15 Oktober 2027.",
      confirmRsvp: "Sahkan RSVP",
      giftBtn: "Hadiah DuitNow",
      contactsBtn: "Hubungi",
      wishesTitle: "Ucapan Tetamu",
      hostBtn: "Senarai Tetamu (Host)",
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
      phWish: "Tuliskan ucapan ringkas buat pengantin...",
      paxUnitSingle: "Tetamu",
      paxUnitPlural: "Tetamu",
      waBtn: "Hantar ke WhatsApp",
      againBtn: "Tambah / Ubah",
      giftHeading: "Hadiah & DuitNow",
      giftNote: "Kehadiran anda sudah amat bermakna buat kami. Bagi yang ingin menitipkan hadiah digital, maklumat tertera di bawah.",
      qrCaption: "Kod QR sebenar dimasukkan pada kad pelanggan",
      copyAcct: "Salin No. Akaun",
      copied: "Disalin",
      contactsHeading: "Hubungi Keluarga",
      hostHeading: "Ringkasan Tetamu (Demo)",
      attending: "Hadir",
      declined: "Tidak Hadir",
      totalSeats: "Jumlah Kerusi",
      exportBtn: "Muat Turun Senarai",
      schedule: [
        { time: "5:45 PM", title: "Ketibaan Tetamu", detail: "Minuman ringan dan alunan muzik di halaman." },
        { time: "6:30 PM", title: "Upacara & Cincin", detail: "Majlis ikrar disaksikan keluarga dan sahabat rapat." },
        { time: "7:30 PM", title: "Jamuan Makan Malam", detail: "Hidangan empat sajian dan ucapan keluarga." },
        { time: "9:30 PM", title: "Sesi Bergambar & Muzik", detail: "Gambar kenangan, pencuci mulut, dan bersurai." },
      ],
    },
  };

  const CONTACTS = [
    { name: "Mr. Richard Tan", role: { en: "Father of the Groom", bm: "Bapa Pengantin Lelaki" }, phone: "60100000011" },
    { name: "Ms. Michelle Ong", role: { en: "Sister of the Bride", bm: "Kakak Pengantin Perempuan" }, phone: "60100000012" },
    { name: "Kevin Lim", role: { en: "Event Coordinator", bm: "Penyelaras Majlis" }, phone: "60100000013" },
  ];

  const SEED_RSVPS = [
    { name: "Hui Min & Darren", status: "yes", pax: 2, wish: "So happy for you both! Counting down to November." },
    { name: "Aisyah & Hakim", status: "yes", pax: 2, wish: "Wishing Daniel and Mei Lin a lifetime of calm mornings and laughter." },
    { name: "Uncle Peter & Aunt Grace", status: "yes", pax: 2, wish: "Congratulations to both families. See you at Slate!" },
  ];

  let lang = "en";

  function loadRsvps() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return SEED_RSVPS.slice();
  }

  function saveRsvps(list) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderLang() {
    const t = COPY[lang];
    document.documentElement.lang = lang === "bm" ? "ms" : "en";
    document.documentElement.dataset.lang = lang;

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === lang);
    });

    const audio = document.getElementById("bg-audio");
    setText("music-label", audio && !audio.paused ? t.musicOn : t.music);
    setText("hero-open-btn", t.openBtn);
    setText("hero-date", t.heroDate);
    setText("invite-line", t.inviteLine);
    setText("groom-parents-label", t.groomParents);
    setText("bride-parents-label", t.brideParents);
    setText("cd-days-lbl", t.days);
    setText("cd-hours-lbl", t.hours);
    setText("cd-mins-lbl", t.mins);
    setText("cd-secs-lbl", t.secs);
    setText("story-title", t.storyTitle);
    setText("story-body", t.storyBody);
    setText("attire-title", t.attireTitle);
    setText("attire-note", t.attireNote);
    setText("schedule-title", t.scheduleTitle);
    setText("venue-note", t.venueNote);
    setText("btn-calendar", t.saveDate);
    setText("rsvp-cta-title", t.rsvpCtaTitle);
    setText("rsvp-cta-sub", t.rsvpCtaSub);
    setText("open-rsvp", t.confirmRsvp);
    setText("open-gift", t.giftBtn);
    setText("open-contacts", t.contactsBtn);
    setText("wishes-title", t.wishesTitle);
    setText("open-host", t.hostBtn);
    setText("dock-venue", t.dockVenue);
    setText("dock-rsvp", t.dockRsvp);
    setText("dock-gift", t.dockGift);
    setText("dock-contact", t.dockContact);
    setText("rsvp-heading", t.rsvpHeading);
    setText("lbl-name", t.lblName);
    setText("lbl-status", t.lblStatus);
    setText("lbl-pax", t.lblPax);
    setText("lbl-wish", t.lblWish);
    setText("rsvp-submit", t.rsvpSubmit);
    setText("rsvp-done-title", t.rsvpDoneTitle);
    setText("rsvp-done-body", t.rsvpDoneBody);
    setText("rsvp-wa-link", t.waBtn);
    setText("rsvp-again", t.againBtn);
    setText("gift-heading", t.giftHeading);
    setText("gift-note", t.giftNote);
    setText("qr-caption", t.qrCaption);
    setText("copy-acct", t.copyAcct);
    setText("contacts-heading", t.contactsHeading);
    setText("host-heading", t.hostHeading);
    setText("stat-yes-lbl", t.attending);
    setText("stat-no-lbl", t.declined);
    setText("stat-pax-lbl", t.totalSeats);
    setText("export-list", t.exportBtn);

    const statusSel = document.getElementById("rsvp-status");
    if (statusSel) {
      statusSel.options[0].text = t.optYes;
      statusSel.options[1].text = t.optNo;
    }
    const paxSel = document.getElementById("rsvp-pax");
    if (paxSel) {
      Array.from(paxSel.options).forEach((opt) => {
        const n = Number(opt.value);
        opt.text = `${n} ${n === 1 ? t.paxUnitSingle : t.paxUnitPlural}`;
      });
    }
    const nameIn = document.getElementById("rsvp-name");
    if (nameIn) nameIn.placeholder = t.phName;
    const wishIn = document.getElementById("rsvp-wish");
    if (wishIn) wishIn.placeholder = t.phWish;

    const sched = document.getElementById("schedule-list");
    if (sched) {
      sched.innerHTML = t.schedule
        .map(
          (item) => `<li><span class="tl-time">${item.time}</span><div><p class="tl-title">${item.title}</p><p class="tl-detail">${item.detail}</p></div></li>`
        )
        .join("");
    }

    const contacts = document.getElementById("contacts-list");
    if (contacts) {
      contacts.innerHTML = CONTACTS.map(
        (c) => `<li><div><p class="contact-name">${c.name}</p><p class="contact-role">${c.role[lang]}</p></div><a class="btn-outline-light" href="https://wa.me/${c.phone}" target="_blank" rel="noopener">WhatsApp</a></li>`
      ).join("");
    }

    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    const guestEl = document.getElementById("hero-guest");
    if (to && guestEl) {
      guestEl.textContent = `${t.guestPrefix} ${to}`;
      guestEl.hidden = false;
    }
  }

  function renderRsvpViews() {
    const list = loadRsvps();
    const wishesEl = document.getElementById("wishes-list");
    if (wishesEl) {
      wishesEl.innerHTML = list
        .filter((r) => r.wish && r.wish.trim())
        .slice()
        .reverse()
        .map((r) => `<li><p class="wish-msg">&ldquo;${escapeHtml(r.wish)}&rdquo;</p><p class="wish-meta">${escapeHtml(r.name)}</p></li>`)
        .join("");
    }

    let yes = 0;
    let no = 0;
    let seats = 0;
    const rowsEl = document.getElementById("host-rows");
    if (rowsEl) {
      rowsEl.innerHTML = list
        .map((r) => {
          const pax = Number(r.pax) || 1;
          if (r.status === "yes") {
            yes += 1;
            seats += pax;
          } else {
            no += 1;
          }
          return `<li><span>${escapeHtml(r.name)}</span><span>${r.status === "yes" ? `${pax} pax` : "No"}</span></li>`;
        })
        .join("");
    }
    setText("stat-yes", String(yes));
    setText("stat-no", String(no));
    setText("stat-pax", String(seats));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function tickCountdown() {
    const diff = Math.max(0, new Date(EVENT_ISO).getTime() - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    setText("cd-days", String(d));
    setText("cd-hours", String(h).padStart(2, "0"));
    setText("cd-mins", String(m).padStart(2, "0"));
    setText("cd-secs", String(s).padStart(2, "0"));
  }

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      renderLang();
    });
  });

  // Header scroll state
  const header = document.getElementById("site-header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Music toggle
  const musicBtn = document.getElementById("music-toggle");
  const bgAudio = document.getElementById("bg-audio");
  if (musicBtn && bgAudio) {
    musicBtn.addEventListener("click", async () => {
      try {
        if (bgAudio.paused) {
          await bgAudio.play();
          musicBtn.classList.add("is-playing");
          musicBtn.setAttribute("aria-pressed", "true");
        } else {
          bgAudio.pause();
          musicBtn.classList.remove("is-playing");
          musicBtn.setAttribute("aria-pressed", "false");
        }
        renderLang();
      } catch (_) {}
    });
  }

  // Reveal observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Dialog open/close
  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = document.getElementById(btn.dataset.open);
      if (dlg && typeof dlg.showModal === "function") dlg.showModal();
    });
  });
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = btn.closest("dialog");
      if (dlg) dlg.close();
    });
  });
  document.querySelectorAll("dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // RSVP form
  const form = document.getElementById("rsvp-form");
  const doneBox = document.getElementById("rsvp-done");
  const againBtn = document.getElementById("rsvp-again");
  if (form && doneBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rsvp-name").value.trim();
      const status = document.getElementById("rsvp-status").value;
      const pax = Number(document.getElementById("rsvp-pax").value) || 1;
      const wish = document.getElementById("rsvp-wish").value.trim();
      const list = loadRsvps();
      list.push({ name, status, pax, wish });
      saveRsvps(list);
      renderRsvpViews();
      const msg = encodeURIComponent(`Hi Daniel & Mei Lin, RSVP from ${name}: ${status === "yes" ? `Attending (${pax} pax)` : "Unable to attend"}${wish ? `. Wish: ${wish}` : ""}`);
      document.getElementById("rsvp-wa-link").href = `https://wa.me/60100000011?text=${msg}`;
      form.hidden = true;
      doneBox.hidden = false;
    });
  }
  if (againBtn && form && doneBox) {
    againBtn.addEventListener("click", () => {
      form.reset();
      form.hidden = false;
      doneBox.hidden = true;
    });
  }

  // Calendar .ics download
  const calBtn = document.getElementById("btn-calendar");
  if (calBtn) {
    calBtn.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Laman Janji//Wedding Invite//EN",
        "BEGIN:VEVENT",
        "UID:daniel-meilin-2027@lamanjanji",
        "DTSTAMP:20261227T000000Z",
        "DTSTART:20271120T094500Z",
        "DTEND:20271120T140000Z",
        "SUMMARY:Wedding of Daniel & Mei Lin",
        "LOCATION:Slate at The Row, 44 Jalan Doraisamy, 50300 Kuala Lumpur",
        "DESCRIPTION:Candlelit Glasshouse Dinner by Laman Janji",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "daniel-meilin-wedding.ics";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Copy DuitNow account
  const copyBtn = document.getElementById("copy-acct");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("514000000000");
        copyBtn.textContent = COPY[lang].copied;
        setTimeout(() => (copyBtn.textContent = COPY[lang].copyAcct), 1800);
      } catch (_) {}
    });
  }

  // Export guest list
  const expBtn = document.getElementById("export-list");
  if (expBtn) {
    expBtn.addEventListener("click", () => {
      const rows = [["Name", "Status", "Pax", "Wish"]];
      loadRsvps().forEach((r) => {
        rows.push([r.name, r.status, r.pax, (r.wish || "").replace(/[\r\n]+/g, " ")]);
      });
      const csv = rows.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "laman-janji-guest-list.csv";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  renderLang();
  renderRsvpViews();
  tickCountdown();
  setInterval(tickCountdown, 1000);
})();
