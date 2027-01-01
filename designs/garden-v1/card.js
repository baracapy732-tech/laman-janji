(() => {
  const DATA = window.KERTAS_DATA;
  if (!DATA) return;

  const STORAGE_KEY = 'kertas_walimatul_v7_rsvp';
  const params = new URLSearchParams(window.location.search);
  const guestParam = (params.get('to') || '').trim();
  const paxParam = Number(params.get('pax'));
  const maxPax =
    Number.isFinite(paxParam) && paxParam >= 1 && paxParam <= 10 ? Math.floor(paxParam) : 4;

  const $ = (id) => document.getElementById(id);
  let currentLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'bm';
  let attending = 'yes';
  let lastSaved = null;

  function loadStore() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.rsvps)) return parsed;
      }
    } catch (_) {
      // Ignore storage errors
    }
    return {
      rsvps: [
        {
          name: 'Aisyah & Hakim',
          status: 'yes',
          pax: 2,
          dietary: 'Hidangan Biasa (Halal)',
          wish: DATA.initialWishes[0].message,
          timestamp: DATA.initialWishes[0].timestamp,
        },
        {
          name: 'Ustaz Firdaus & Keluarga',
          status: 'yes',
          pax: 4,
          dietary: 'Hidangan Biasa (Halal)',
          wish: DATA.initialWishes[1].message,
          timestamp: DATA.initialWishes[1].timestamp,
        },
        {
          name: 'Dr. Farid Azlan',
          status: 'yes',
          pax: 1,
          dietary: 'Hidangan Biasa (Halal)',
          wish: DATA.initialWishes[2].message,
          timestamp: DATA.initialWishes[2].timestamp,
        },
      ],
    };
  }

  function saveStore(store) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // Ignore quota errors
    }
  }

  const store = loadStore();

  function setText(id, text) {
    const el = $(id);
    if (el) el.textContent = text;
  }

  function renderSchedule(l) {
    const list = $('schedule-list');
    if (!list) return;
    list.textContent = '';
    DATA.schedule.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'cinema-step';

      const time = document.createElement('span');
      time.className = 'step-time';
      time.textContent = item.time;

      const body = document.createElement('div');
      body.className = 'step-body';

      const h3 = document.createElement('h3');
      h3.textContent = item.title[l];

      const p = document.createElement('p');
      p.textContent = item.detail[l];

      body.appendChild(h3);
      body.appendChild(p);
      li.appendChild(time);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function renderPalette(l) {
    const row = $('palette-row');
    if (!row) return;
    row.textContent = '';
    DATA.dressPalette.forEach((sw) => {
      const item = document.createElement('div');
      item.className = 'swatch-item';

      const chip = document.createElement('span');
      chip.className = 'swatch-chip';
      chip.style.backgroundColor = sw.hex;
      chip.setAttribute('aria-hidden', 'true');

      const name = document.createElement('span');
      name.className = 'swatch-name';
      name.textContent = sw.name[l];

      item.appendChild(chip);
      item.appendChild(name);
      row.appendChild(item);
    });
  }

  function renderContacts(l) {
    const list = $('contacts-list');
    if (!list) return;
    list.textContent = '';
    DATA.contacts.forEach((ct) => {
      const li = document.createElement('li');
      li.className = 'contact-row';

      const info = document.createElement('div');
      info.className = 'contact-info';
      const nm = document.createElement('strong');
      nm.textContent = ct.name;
      const rl = document.createElement('span');
      rl.textContent = ct.role[l];
      info.appendChild(nm);
      info.appendChild(rl);

      const acts = document.createElement('div');
      acts.className = 'contact-actions';

      const wa = document.createElement('a');
      wa.className = 'btn-line';
      wa.href = `https://wa.me/${ct.phone}?text=${encodeURIComponent(
        l === 'bm'
          ? 'Assalamualaikum, saya ingin bertanya mengenai majlis Haziq & Adriana.'
          : 'Assalamualaikum, I have a question regarding Haziq & Adriana wedding.'
      )}`;
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      wa.textContent = 'WhatsApp';

      const call = document.createElement('a');
      call.className = 'btn-line btn-line-quiet';
      call.href = `tel:+${ct.phone}`;
      call.textContent = l === 'bm' ? 'Telefon' : 'Call';

      acts.appendChild(wa);
      acts.appendChild(call);
      li.appendChild(info);
      li.appendChild(acts);
      list.appendChild(li);
    });
  }

  function renderWishes() {
    const list = $('wishes-list');
    const withWish = store.rsvps.filter((r) => r.wish && r.wish.trim());
    const latest = withWish[withWish.length - 1];
    if (latest) {
      setText('featured-wish-text', `“${latest.wish}”`);
      setText('featured-wish-author', latest.name);
    }
    if (!list) return;
    list.textContent = '';
    withWish.slice().reverse().forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'wish-item';
      const q = document.createElement('p');
      q.className = 'wish-text';
      q.textContent = entry.wish;
      const meta = document.createElement('span');
      meta.className = 'wish-author';
      meta.textContent = entry.name;
      li.appendChild(q);
      li.appendChild(meta);
      list.appendChild(li);
    });
  }

  function renderHostLedger(l) {
    const c = DATA.copy[l];
    let attendingCount = 0;
    let declinedCount = 0;
    let totalPax = 0;
    const tbody = $('host-table-body');
    if (tbody) tbody.textContent = '';

    store.rsvps.forEach((r) => {
      const isYes = r.status === 'yes';
      if (isYes) {
        attendingCount += 1;
        totalPax += Number(r.pax) || 0;
      } else {
        declinedCount += 1;
      }
      if (tbody) {
        const tr = document.createElement('tr');
        [r.name, isYes ? c.hostAttending : c.hostDeclined, isYes ? String(r.pax) : '0', r.dietary || ''].forEach(
          (val) => {
            const td = document.createElement('td');
            td.textContent = val;
            tr.appendChild(td);
          }
        );
        tbody.appendChild(tr);
      }
    });

    setText('host-stat-attending', String(attendingCount));
    setText('host-stat-declined', String(declinedCount));
    setText('host-stat-pax', String(totalPax));
    setText('host-lbl-attending', c.hostAttending);
    setText('host-lbl-declined', c.hostDeclined);
    setText('host-lbl-pax', c.hostTotalPax);
  }

  function buildDietaryOptions(l) {
    const sel = $('rsvp-dietary');
    if (!sel) return;
    const prevIdx = Math.max(0, sel.selectedIndex);
    sel.textContent = '';
    DATA.copy[l].rsvpDietaryOptions.forEach((optText) => {
      const opt = document.createElement('option');
      opt.value = optText;
      opt.textContent = optText;
      sel.appendChild(opt);
    });
    sel.selectedIndex = Math.min(prevIdx, sel.options.length - 1);
  }

  function buildPaxOptions() {
    const sel = $('rsvp-pax');
    if (!sel) return;
    sel.textContent = '';
    for (let i = 1; i <= maxPax; i += 1) {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = String(i);
      sel.appendChild(opt);
    }
    sel.value = String(Math.min(2, maxPax));
  }

  function setCoupleParents(id, text) {
    const el = $(id);
    if (!el) return;
    const parts = String(text || '').split(' & ');
    el.textContent = '';
    if (parts.length === 2) {
      const a = document.createElement('span');
      a.className = 'parent-person';
      a.textContent = parts[0];
      const sep = document.createElement('span');
      sep.className = 'parent-sep';
      sep.textContent = ' & ';
      const b = document.createElement('span');
      b.className = 'parent-person';
      b.textContent = parts[1];
      el.appendChild(a);
      el.appendChild(sep);
      el.appendChild(b);
    } else {
      el.textContent = text;
    }
  }

  function applyCopy(l) {
    currentLang = l;
    const c = DATA.copy[l];

    setText('salam-heading', c.salamHeading);
    setText('salam-intro', c.salamIntro);
    setCoupleParents('groom-parents', DATA.couple.parents[l]);
    setCoupleParents('bride-parents', DATA.couple.brideParents[l]);
    setText('invite-verb', c.inviteVerb);
    setText('groom-full', DATA.couple.groomFull);
    setText('bride-full', DATA.couple.brideFull);

    setText('cd-lbl-days', c.countdownDays);
    setText('cd-lbl-hours', c.countdownHours);
    setText('cd-lbl-mins', c.countdownMins);
    setText('cd-lbl-secs', c.countdownSecs);

    setText('doa-photo-caption', DATA.moments[0].tag[l]);
    setText('doa-translation', c.doaTranslation);
    setText('doa-source', c.doaSource);
    setText('quote-line', c.quoteLine);

    setText('schedule-title', c.scheduleTitle);
    renderSchedule(l);

    setText('venue-name', DATA.venue.name);
    setText('venue-address', DATA.venue.address);
    setText('venue-parking', c.venueParking);
    setText('btn-waze', c.venueWaze);
    setText('btn-maps', c.venueMaps);
    setText('btn-ics', c.venueCal);

    setText('attire-title', c.dressTitle);
    setText('attire-note', c.dressNote);
    renderPalette(l);

    setText('wishes-open-btn', l === 'bm' ? 'Lihat Semua Ucapan' : 'Read All Wishes');
    setText('wishes-add-btn', l === 'bm' ? 'Tulis Ucapan & RSVP' : 'Leave a Wish & RSVP');
    setText('finale-gift-btn', 'DuitNow QR');
    setText('finale-contact-btn', c.contactsTitle);
    setText('host-open-btn', l === 'bm' ? 'Senarai Tetamu' : 'Host List');

    setText('contacts-title', c.contactsTitle);
    setText('contacts-sub', c.contactsSub);
    renderContacts(l);

    setText('rsvp-title', c.rsvpTitle);
    setText('rsvp-intro', c.rsvpIntro);
    setText('lbl-rsvp-name', c.rsvpName);
    setText('lbl-rsvp-status', c.rsvpStatus);
    setText('btn-status-yes', c.rsvpYes);
    setText('btn-status-no', c.rsvpNo);
    setText('lbl-rsvp-pax', c.rsvpPax);
    setText('lbl-rsvp-dietary', c.rsvpDietary);
    setText('lbl-rsvp-wish', c.rsvpWish);
    setText('rsvp-submit', c.rsvpSubmit);
    setText('rsvp-thanks-title', c.rsvpThanksTitle);
    setText('rsvp-thanks-body', c.rsvpThanksBody);
    setText('rsvp-wa-btn', c.rsvpWhatsApp);
    setText('rsvp-edit-btn', c.rsvpEdit);

    if ($('rsvp-name')) $('rsvp-name').placeholder = c.rsvpNamePlaceholder;
    if ($('rsvp-wish')) $('rsvp-wish').placeholder = c.rsvpWishPlaceholder;
    buildDietaryOptions(l);

    setText('gift-dialog-title', c.giftModalTitle);
    setText('gift-demo-note', c.giftDemoNote);
    setText('gift-qr-label', DATA.gift.duitNowLabel);
    setText('gift-dialog-bank', DATA.gift.bankName);
    setText('gift-dialog-acct', DATA.gift.accountNumber);
    setText('gift-copy-btn', c.giftCopyBtn);

    setText('wishes-title', c.wishesTitle);
    setText('host-dialog-title', c.hostLedgerTitle);
    setText('host-export-btn', c.hostExportBtn);
    setText('host-close-btn', c.hostClose);
    setText('gift-close-btn', c.hostClose);
    setText('contacts-close-btn', c.hostClose);
    setText('wishes-close-btn', c.hostClose);
    renderHostLedger(l);

    setText('footer-note', c.footerNote);
    setText('footer-cta', c.footerCta);

    setText('dock-venue', c.dockMap);
    setText('dock-rsvp', c.dockRsvp);
    setText('dock-gift', c.dockGift);
    setText('dock-contact', c.dockCall);
  }

  // Countdown ticker
  const targetMs = Date.parse(DATA.couple.dateISO);
  function tickCountdown() {
    const diff = Math.max(0, targetMs - Date.now());
    setText('cd-days', String(Math.floor(diff / 86400000)).padStart(2, '0'));
    setText('cd-hours', String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'));
    setText('cd-mins', String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'));
    setText('cd-secs', String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'));
  }

  function downloadIcs() {
    const v = DATA.venue;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Laman Janji//Walimatul Urus//MY',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:laman-janji-haziq-adriana-${v.calendarStartUTC}@lamanjanji.my`,
      `DTSTAMP:${v.calendarStartUTC}`,
      `DTSTART:${v.calendarStartUTC}`,
      `DTEND:${v.calendarEndUTC}`,
      `SUMMARY:${v.calendarTitle}`,
      `LOCATION:${v.name}, ${v.address}`,
      'DESCRIPTION:Majlis Akad Nikah dan Walimatul Urus Haziq & Adriana.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'walimatul-urus-haziq-adriana.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function csvCell(val) {
    let s = String(val ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  }

  function exportCsv() {
    const rows = [
      ['Name', 'Status', 'Pax', 'Dietary', 'Wish', 'Date'].map(csvCell).join(','),
      ...store.rsvps.map((r) =>
        [r.name, r.status, r.status === 'yes' ? r.pax : 0, r.dietary || '', r.wish || '', r.timestamp || '']
          .map(csvCell)
          .join(',')
      ),
    ];
    const blob = new Blob([rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'laman-janji-rsvp-guest-list.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function syncWaLink(entry) {
    const btn = $('rsvp-wa-btn');
    if (!btn || !entry) return;
    const statusWord =
      entry.status === 'yes'
        ? currentLang === 'bm'
          ? 'Hadir, InsyaAllah'
          : 'Attending, InsyaAllah'
        : currentLang === 'bm'
          ? 'Tidak Dapat Hadir'
          : 'Unable to Attend';
    const msg = [
      'Assalamualaikum, RSVP Walimatul Urus Haziq & Adriana:',
      `Nama: ${entry.name}`,
      `Status: ${statusWord}`,
      entry.status === 'yes' ? `Tetamu: ${entry.pax} (${entry.dietary})` : '',
      entry.wish ? `Ucapan: ${entry.wish}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    btn.href = `https://wa.me/${DATA.studio.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  // Dialog helpers
  function openModal(id) {
    const dlg = $(id);
    if (!dlg) return;
    if (id === 'host-dialog') renderHostLedger(currentLang);
    if (id === 'wishes-dialog') renderWishes();
    dlg.showModal();
  }

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = $(btn.dataset.closeDialog);
      if (dlg) dlg.close();
    });
  });

  if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        const r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          dlg.close();
        }
      });
    });
  }

  // Wire triggers across Room 5 & Quick Dock
  if ($('btn-waze')) $('btn-waze').href = DATA.venue.wazeUrl;
  if ($('btn-maps')) $('btn-maps').href = DATA.venue.googleMapsUrl;
  if ($('btn-ics')) $('btn-ics').addEventListener('click', downloadIcs);
  if ($('footer-cta')) {
    $('footer-cta').href = `https://wa.me/${DATA.studio.whatsappNumber}?text=${encodeURIComponent(
      'Hi Laman Janji, I love the Sunlit Garden design and want a live preview first (RM0 deposit, RM69 launch).'
    )}`;
  }

  if ($('finale-rsvp-btn')) $('finale-rsvp-btn').addEventListener('click', () => openModal('rsvp-dialog'));
  if ($('finale-gift-btn')) $('finale-gift-btn').addEventListener('click', () => openModal('gift-dialog'));
  if ($('finale-contact-btn')) $('finale-contact-btn').addEventListener('click', () => openModal('contacts-dialog'));
  if ($('wishes-open-btn')) $('wishes-open-btn').addEventListener('click', () => openModal('wishes-dialog'));
  if ($('host-open-btn')) $('host-open-btn').addEventListener('click', () => openModal('host-dialog'));
  if ($('host-export-btn')) $('host-export-btn').addEventListener('click', exportCsv);

  if ($('wishes-add-btn')) {
    $('wishes-add-btn').addEventListener('click', () => {
      $('wishes-dialog').close();
      openModal('rsvp-dialog');
    });
  }

  if ($('dock-venue')) {
    $('dock-venue').addEventListener('click', () => {
      if (window.__KERTAS_PAINTERLY__) window.__KERTAS_PAINTERLY__.scrollToRoom(3);
    });
  }
  if ($('dock-rsvp')) $('dock-rsvp').addEventListener('click', () => openModal('rsvp-dialog'));
  if ($('dock-gift')) $('dock-gift').addEventListener('click', () => openModal('gift-dialog'));
  if ($('dock-contact')) $('dock-contact').addEventListener('click', () => openModal('contacts-dialog'));

  // RSVP attendance toggle & submit
  const yesBtn = $('btn-status-yes');
  const noBtn = $('btn-status-no');
  function setAttendance(val) {
    attending = val;
    if (yesBtn) {
      yesBtn.classList.toggle('is-selected', val === 'yes');
      yesBtn.setAttribute('aria-pressed', val === 'yes' ? 'true' : 'false');
    }
    if (noBtn) {
      noBtn.classList.toggle('is-selected', val === 'no');
      noBtn.setAttribute('aria-pressed', val === 'no' ? 'true' : 'false');
    }
    if ($('pax-wrap')) $('pax-wrap').hidden = val !== 'yes';
    if ($('diet-wrap')) $('diet-wrap').hidden = val !== 'yes';
  }
  if (yesBtn) yesBtn.addEventListener('click', () => setAttendance('yes'));
  if (noBtn) noBtn.addEventListener('click', () => setAttendance('no'));

  const form = $('rsvp-form');
  const thanks = $('rsvp-thanks');
  if (form && thanks) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = ($('rsvp-name').value || '').trim();
      if (!nameVal) {
        $('rsvp-name').focus();
        return;
      }
      const entry = {
        name: nameVal,
        status: attending,
        pax: attending === 'yes' ? Number($('rsvp-pax').value) || 1 : 0,
        dietary: attending === 'yes' ? $('rsvp-dietary').value : '',
        wish: ($('rsvp-wish').value || '').trim(),
        timestamp: new Date().toISOString().slice(0, 10),
      };
      store.rsvps.push(entry);
      saveStore(store);
      lastSaved = entry;
      renderWishes();
      renderHostLedger(currentLang);
      syncWaLink(entry);
      form.hidden = true;
      thanks.hidden = false;
    });
  }
  if ($('rsvp-edit-btn') && form && thanks) {
    $('rsvp-edit-btn').addEventListener('click', () => {
      thanks.hidden = true;
      form.hidden = false;
      $('rsvp-name').focus();
    });
  }

  // Copy bank account number
  const copyBtn = $('gift-copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const acct = DATA.gift.accountNumber.replace(/\s+/g, '');
      const done = () => {
        copyBtn.textContent = DATA.copy[currentLang].giftCopied;
        window.setTimeout(() => {
          copyBtn.textContent = DATA.copy[currentLang].giftCopyBtn;
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(acct).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  document.addEventListener('kertas:lang', (e) => {
    const next = e.detail === 'en' ? 'en' : 'bm';
    applyCopy(next);
    if (lastSaved) syncWaLink(lastSaved);
  });

  buildPaxOptions();
  setAttendance('yes');
  if (guestParam && $('rsvp-name')) $('rsvp-name').value = guestParam;
  applyCopy(currentLang);
  renderWishes();
  tickCountdown();
  window.setInterval(tickCountdown, 1000);
})();
