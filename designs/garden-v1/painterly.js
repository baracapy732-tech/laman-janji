(() => {
  const params = new URLSearchParams(window.location.search);
  const guest = (params.get('to') || '').trim();
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COPY = {
    bm: {
      date: 'Sabtu, 14 Ogos 2027',
      hijri: '11 Rabiulawal 1449H',
      scroll: 'Skrol perlahan',
      scrollMore: 'Teruskan perjalanan',
      guestPrefix: 'Khas buat',
      beatOne: ['Dengan restu Ilahi,', 'dua keluarga bersatu.'],
      beatTwo: ['Pintu terbuka buat', 'insan kami kasihi.'],
      loading: 'Membuka gerbang...',
      loadingAria: 'Memuatkan kad jemputan',
      musicShort: 'Muzik',
      musicPlay: 'Mainkan muzik',
      musicPause: 'Hentikan muzik',
    },
    en: {
      date: 'Saturday, 14 August 2027',
      hijri: '11 Rabiulawal 1449 AH',
      scroll: 'Scroll gently',
      scrollMore: 'Continue the story',
      guestPrefix: 'Prepared for',
      beatOne: ['By His grace,', 'two families unite.'],
      beatTwo: ['Our doors open to', 'those we hold dear.'],
      loading: 'Opening the gate...',
      loadingAria: 'Loading invitation',
      musicShort: 'Music',
      musicPlay: 'Play music',
      musicPause: 'Pause music',
    },
  };

  let currentLang = 'bm';
  const musicEl = document.getElementById('bg-music');
  const soundBtn = document.getElementById('sound-toggle');
  const soundLabel = document.getElementById('sound-label');
  let fadeRaf = null;

  function syncSoundUi(isPlaying) {
    if (!soundBtn) return;
    soundBtn.classList.toggle('is-playing', isPlaying);
    const lbl = isPlaying ? COPY[currentLang].musicPause : COPY[currentLang].musicPlay;
    soundBtn.setAttribute('aria-label', lbl);
    soundBtn.setAttribute('title', lbl);
    if (soundLabel) soundLabel.textContent = COPY[currentLang].musicShort;
  }

  function fadeVolume(target, durationMs, onDone) {
    if (!musicEl) return;
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const startVol = musicEl.volume;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      musicEl.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * t));
      if (t < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  if (soundBtn && musicEl) {
    musicEl.volume = 0;
    soundBtn.addEventListener('click', () => {
      if (musicEl.paused) {
        musicEl.play().then(() => {
          syncSoundUi(true);
          fadeVolume(0.55, 1300);
        }).catch(() => {
          syncSoundUi(false);
        });
      } else {
        syncSoundUi(false);
        fadeVolume(0, 420, () => {
          musicEl.pause();
        });
      }
    });
  }

  function setTwoLines(node, lines) {
    if (!node) return;
    node.textContent = '';
    node.appendChild(document.createTextNode(lines[0]));
    node.appendChild(document.createElement('br'));
    node.appendChild(document.createTextNode(lines[1]));
  }

  function setLanguage(l) {
    currentLang = l;
    document.documentElement.lang = l === 'bm' ? 'ms' : 'en';
    document.documentElement.dataset.lang = l;
    document.querySelectorAll('.lang-link').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === l);
    });
    document.getElementById('reveal-date').textContent = COPY[l].date;
    document.getElementById('reveal-hijri').textContent = COPY[l].hijri;
    document.getElementById('scroll-label').textContent = COPY[l].scroll;
    setTwoLines(document.getElementById('beat-one'), COPY[l].beatOne);
    setTwoLines(document.getElementById('beat-two'), COPY[l].beatTwo);
    const lCap = document.getElementById('calm-loader-caption');
    const lProg = document.getElementById('calm-progress');
    if (lCap) lCap.textContent = COPY[l].loading;
    if (lProg) lProg.setAttribute('aria-label', COPY[l].loadingAria);
    syncSoundUi(Boolean(musicEl && !musicEl.paused));
    const gEl = document.getElementById('reveal-guest');
    if (guest) {
      gEl.textContent = `${COPY[l].guestPrefix} ${guest}`;
      gEl.hidden = false;
    }
    document.dispatchEvent(new CustomEvent('kertas:lang', { detail: l }));
  }
  document.querySelectorAll('.lang-link').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage('bm');

  // Preload 12 real hand painted orchid, jasmine, rose petal, and eucalyptus sprites
  const sprites = Array.from({ length: 12 }, (_, i) => {
    const img = new Image();
    img.src = `../../assets/painterly/petals/p_${String(i).padStart(2, '0')}.webp`;
    return img;
  });

  function rand(seed) {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  const PETALS = Array.from({ length: 32 }, (_, i) => {
    const spriteIdx = i < 14 ? 6 + (i % 3) : i % 12;
    const angle = (rand(i + 1) - 0.5) * Math.PI * 1.45;
    const dist = 0.34 + rand(i + 2) * 0.62;
    const depth = 0.45 + rand(i + 3) * 0.95;
    return {
      spriteIdx,
      sx: 0.5 + (rand(i + 4) - 0.5) * 0.24,
      sy: 0.46 + (rand(i + 5) - 0.5) * 0.26,
      dx: Math.sin(angle) * dist * 1.15,
      dy: (rand(i + 6) - 0.35) * 0.72 + 0.16,
      rot0: rand(i + 7) * Math.PI * 2,
      spin: (rand(i + 8) - 0.5) * 4.2,
      baseSize: (26 + rand(i + 9) * 34) * depth,
      swayAmp: 12 + rand(i + 10) * 24,
      swayFreq: 2 + rand(i + 11) * 2.5,
      delay: rand(i + 12) * 0.28,
      depth,
    };
  });

  const pCanvas = document.getElementById('petal-canvas');
  const pCtx = pCanvas.getContext('2d');

  function resizePetals() {
    const rect = pCanvas.getBoundingClientRect();
    const w = Math.max(1, rect.width || window.innerWidth);
    const h = Math.max(1, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pCanvas.width = Math.max(1, Math.floor(w * dpr));
    pCanvas.height = Math.max(1, Math.floor(h * dpr));
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizePetals();
  window.addEventListener('resize', resizePetals, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resizePetals, { passive: true });
  }

  function drawFlyingFlowers(phase) {
    const rect = pCanvas.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || window.innerHeight;
    pCtx.clearRect(0, 0, w, h);
    if (phase <= 0.01 || phase >= 0.99) return;

    const unit = Math.min(1.22, Math.min(w, h) / 420);
    for (const pt of PETALS) {
      const img = sprites[pt.spriteIdx];
      if (!img || !img.complete || img.naturalWidth === 0) continue;

      const local = Math.max(0, Math.min(1, (phase - pt.delay * 0.7) / 0.78));
      if (local <= 0 || local >= 1) continue;

      const ease = 1 - Math.pow(1 - local, 2.2);
      const alpha = Math.sin(Math.pow(local, 0.85) * Math.PI);
      const x = (pt.sx + pt.dx * ease) * w + Math.sin(local * Math.PI * pt.swayFreq) * pt.swayAmp;
      const y = (pt.sy + pt.dy * ease) * h;
      const size = pt.baseSize * unit * (0.55 + ease * 0.75);
      const ratio = img.naturalHeight / img.naturalWidth;
      const rot = pt.rot0 + pt.spin * local;

      pCtx.save();
      pCtx.globalAlpha = Math.min(1, alpha * 1.15);
      pCtx.translate(x, y);
      pCtx.rotate(rot);
      pCtx.drawImage(img, -size * 0.5, -size * ratio * 0.5, size, size * ratio);
      pCtx.restore();
    }
  }

  const el = {
    topBar: document.getElementById('top-bar'),
    dock: document.getElementById('quick-dock'),
    dots: Array.from(document.querySelectorAll('#chapter-dots button')),
    r1: document.getElementById('room-1'),
    r2: document.getElementById('room-2'),
    r3: document.getElementById('room-3'),
    r4: document.getElementById('room-4'),
    r5: document.getElementById('room-5'),
    r2In: document.getElementById('room-2-inner'),
    r3In: document.getElementById('room-3-inner'),
    r3Photo: document.getElementById('doa-photo-wrap'),
    r4Bg: document.getElementById('room-4-bg'),
    r4In: document.getElementById('room-4-inner'),
    r5In: document.getElementById('room-5-inner'),
    veil: document.getElementById('morning-veil'),
    intro: document.getElementById('intro-title'),
    cue: document.getElementById('scroll-cue'),
    scrollLbl: document.getElementById('scroll-label'),
    fill: null,
    gateWrap: document.getElementById('gate-wrap'),
    gateBox: document.getElementById('gate-canvas-box'),
    leftDoor: document.getElementById('door-left'),
    rightDoor: document.getElementById('door-right'),
    shadeL: document.getElementById('door-shade-left'),
    shadeR: document.getElementById('door-shade-right'),
    garlandL: document.getElementById('garland-left'),
    garlandR: document.getElementById('garland-right'),
    pelamin: document.getElementById('pelamin-wrap'),
    bloom: document.getElementById('sunlight-bloom'),
    reveal: document.getElementById('reveal-card'),
    beatOne: document.getElementById('beat-one'),
    beatTwo: document.getElementById('beat-two'),
    calmLoader: document.getElementById('calm-loader'),
    calmProgress: document.getElementById('calm-progress'),
    calmProgressRing: document.getElementById('calm-progress-ring'),
    calmProgressNum: document.getElementById('calm-progress-num'),
  };

  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function setRoomVisibility(roomEl, op) {
    if (!roomEl) return;
    const vis = op > 0.01;
    roomEl.style.opacity = op.toFixed(3);
    roomEl.style.visibility = vis ? 'visible' : 'hidden';
    roomEl.classList.toggle('is-active', op > 0.55);
  }

  let lastProgress = 0;

  // Room anchors (global scroll progress 0.00 to 1.00 across 1200vh continuous film)
  const ROOM_TARGETS = [0.0, 0.56, 0.695, 0.855, 0.96];

  function applyProgress(pRaw) {
    const p = clamp01(pRaw);
    lastProgress = p;

    // ================== ROOM 1 (0.00 to 0.48 -> maps to locked r1 = 0..1) ==================
    const r1 = clamp01(p / 0.48);
    const r1Exit = easeInOut(clamp01((p - 0.468) / 0.068));

    const introOut = easeOut(clamp01((r1 - 0.03) / 0.14));
    el.intro.style.opacity = (1 - introOut).toFixed(3);
    el.intro.style.transform = `translate3d(0, ${(-32 * introOut).toFixed(1)}px, 0) scale(${(1 - 0.05 * introOut).toFixed(3)})`;
    el.veil.style.opacity = (1 - easeOut(clamp01((r1 - 0.02) / 0.25))).toFixed(3);

    // Calm Beat 1 & Beat 2 inside the locked painted Malay arch
    const b1In = easeOut(clamp01((r1 - 0.18) / 0.06));
    const b1Out = easeOut(clamp01((r1 - 0.32) / 0.05));
    const b1Op = Math.max(0, b1In * (1 - b1Out));
    const b1Y = (1 - b1In) * 18 - b1Out * 16;
    el.beatOne.style.opacity = b1Op.toFixed(3);
    el.beatOne.style.transform = `translate3d(-50%, calc(-50% + ${b1Y.toFixed(1)}px), 0)`;

    const b2In = easeOut(clamp01((r1 - 0.50) / 0.06));
    const b2Out = easeOut(clamp01((r1 - 0.66) / 0.06));
    const b2Op = Math.max(0, b2In * (1 - b2Out));
    const b2Y = (1 - b2In) * 18 - b2Out * 16;
    el.beatTwo.style.opacity = b2Op.toFixed(3);
    el.beatTwo.style.transform = `translate3d(-50%, calc(-50% + ${b2Y.toFixed(1)}px), 0)`;

    // Corner garlands sweep in and part softly
    const garlandIn = easeOut(clamp01((r1 - 0.02) / 0.30));
    const garlandPart = easeInOut(clamp01((r1 - 0.70) / 0.30));
    const gShiftX = (1 - garlandIn) * 65 + garlandPart * 28 + r1Exit * 40;
    const gShiftY = (1 - garlandIn) * 45 + garlandPart * 18 + r1Exit * 24;
    const gScale = 0.72 + garlandIn * 0.28 + garlandPart * 0.08;
    const gOp = (0.35 + garlandIn * 0.65) * (1 - garlandPart * 0.42) * (1 - r1Exit);
    el.garlandL.style.opacity = gOp.toFixed(3);
    el.garlandL.style.transform = `translate3d(${(-gShiftX).toFixed(1)}px, ${(-gShiftY).toFixed(1)}px, 0) rotate(${(-10 + garlandIn * 10).toFixed(1)}deg) scale(${gScale.toFixed(3)})`;
    el.garlandR.style.opacity = gOp.toFixed(3);
    el.garlandR.style.transform = `translate3d(${gShiftX.toFixed(1)}px, ${(-gShiftY).toFixed(1)}px, 0) rotate(${(10 - garlandIn * 10).toFixed(1)}deg) scale(${gScale.toFixed(3)})`;

    // Carved Malay double doors swing open in 3D and glide past camera
    const gateBloom = easeOut(clamp01(r1 / 0.32));
    const walkThrough = easeInOut(clamp01((r1 - 0.66) / 0.32));
    const gateScale = 1.0 + gateBloom * 0.03 + walkThrough * 1.62;
    const gateOp = (0.52 + gateBloom * 0.48) * (1 - easeInOut(clamp01((r1 - 0.80) / 0.16)));
    el.gateWrap.style.opacity = gateOp.toFixed(3);
    el.gateBox.style.transform = `translate3d(-50%, 0, 0) scale(${gateScale.toFixed(3)})`;

    const swing = easeInOut(clamp01((r1 - 0.38) / 0.30));
    const deg = swing * 112;
    el.leftDoor.style.transform = `rotateY(${(-deg).toFixed(1)}deg)`;
    el.rightDoor.style.transform = `rotateY(${deg.toFixed(1)}deg)`;
    el.shadeL.style.opacity = Math.min(1, swing * 0.78).toFixed(3);
    el.shadeR.style.opacity = Math.min(1, swing * 0.78).toFixed(3);
    const doorFade = 1 - clamp01((swing - 0.84) / 0.16);
    el.leftDoor.style.opacity = doorFade.toFixed(3);
    el.rightDoor.style.opacity = doorFade.toFixed(3);

    const petalPhase = clamp01((r1 - 0.38) / 0.46);
    drawFlyingFlowers(petalPhase);

    // Sunlit glasshouse zooms softly forward as Room 1 melts into sunlit cream Room 2
    const pelOp = easeOut(clamp01((r1 - 0.36) / 0.22));
    const pelScale = 1.0 + easeOut(clamp01((r1 - 0.36) / 0.64)) * 0.06 + r1Exit * 0.22;
    el.pelamin.style.opacity = pelOp.toFixed(3);
    el.pelamin.style.transform = `scale(${pelScale.toFixed(3)})`;

    // Haziq & Adriana details lift out gently as warm morning sunlight blooms over the window
    const textIn = easeOut(clamp01((r1 - 0.80) / 0.16));
    const textOp = textIn * (1 - easeOut(clamp01((p - 0.468) / 0.045)));
    const textY = (1 - textIn) * 22 - r1Exit * 28;
    el.reveal.style.opacity = textOp.toFixed(3);
    el.reveal.style.transform = `translate3d(-50%, ${textY.toFixed(1)}px, 0)`;

    el.bloom.style.opacity = r1Exit.toFixed(3);
    setRoomVisibility(el.r1, 1 - easeOut(clamp01((p - 0.51) / 0.04)));

    // Contextual scroll prompt on Room 1 only
    if (p < 0.07) {
      if (el.scrollLbl) el.scrollLbl.textContent = COPY[currentLang].scroll;
      el.cue.style.opacity = (1 - clamp01(p / 0.06)).toFixed(3);
    } else if (p > 0.415 && p < 0.50) {
      if (el.scrollLbl) el.scrollLbl.textContent = COPY[currentLang].scrollMore;
      const inCue = easeOut(clamp01((p - 0.415) / 0.035));
      const outCue = 1 - clamp01((p - 0.475) / 0.025);
      el.cue.style.opacity = (inCue * outCue).toFixed(3);
    } else {
      el.cue.style.opacity = '0';
    }

    // ================== ROOM 2: SALAM, PARENTS & COUNTDOWN (0.495 to 0.645) ==================
    const r2In = easeOut(clamp01((p - 0.495) / 0.052));
    const r2Out = easeInOut(clamp01((p - 0.596) / 0.036));
    const r2Op = Math.max(0, r2In * (1 - r2Out));
    setRoomVisibility(el.r2, r2Op);
    const r2Y = (1 - r2In) * 28 - r2Out * 24;
    if (el.r2In) {
      el.r2In.style.opacity = (1 - easeInOut(clamp01((p - 0.592) / 0.026))).toFixed(3);
      el.r2In.style.transform = `translate3d(0, ${r2Y.toFixed(1)}px, 0) scale(${(0.97 + r2In * 0.03).toFixed(3)})`;
    }

    // ================== ROOM 3: DEEP SAGE APERTURE (0.615 to 0.775) ==================
    const r3Iris = easeInOut(clamp01((p - 0.615) / 0.052));
    const r3Out = easeInOut(clamp01((p - 0.742) / 0.036));
    const r3Op = r3Iris > 0.005 ? Math.max(0, 1 - r3Out) : 0;
    if (el.r3) {
      el.r3.style.opacity = r3Op.toFixed(3);
      el.r3.style.visibility = r3Op > 0.01 ? 'visible' : 'hidden';
      el.r3.style.clipPath = `circle(${(r3Iris * 145).toFixed(1)}% at 50% 54%)`;
      el.r3.classList.toggle('is-active', r3Iris > 0.5 && r3Out < 0.45);
    }
    const r3Local = clamp01((p - 0.635) / 0.11);
    if (el.r3In) {
      const r3TextIn = easeOut(clamp01((p - 0.642) / 0.038));
      const r3TextOut = easeInOut(clamp01((p - 0.720) / 0.026));
      el.r3In.style.opacity = Math.max(0, r3TextIn * (1 - r3TextOut)).toFixed(3);
      el.r3In.style.transform = `translate3d(0, ${((1 - r3TextIn) * 24 - r3TextOut * 18).toFixed(1)}px, 0)`;
    }
    if (el.r3Photo) {
      el.r3Photo.style.transform = `translate3d(0, ${(16 - r3Local * 30).toFixed(1)}px, 0) scale(${(1.05 - r3Local * 0.05).toFixed(3)})`;
    }

    // ================== ROOM 4: EVENING GLASSHOUSE SCHEDULE & VENUE (0.740 to 0.908) ==================
    const r4In = easeInOut(clamp01((p - 0.738) / 0.038));
    const r4Out = easeInOut(clamp01((p - 0.872) / 0.036));
    const r4Op = Math.max(0, r4In * (1 - r4Out));
    setRoomVisibility(el.r4, r4Op);
    const r4Local = clamp01((p - 0.740) / 0.165);
    if (el.r4Bg) {
      el.r4Bg.style.transform = `scale(${(1.10 - r4Local * 0.08).toFixed(3)}) translate3d(0, ${(12 - r4Local * 24).toFixed(1)}px, 0)`;
    }
    if (el.r4In) {
      const r4TextIn = easeOut(clamp01((p - 0.754) / 0.030));
      const r4TextOut = easeInOut(clamp01((p - 0.858) / 0.024));
      el.r4In.style.opacity = Math.max(0, r4TextIn * (1 - r4TextOut)).toFixed(3);
      el.r4In.style.transform = `translate3d(0, ${((1 - r4TextIn) * 22 - r4TextOut * 18).toFixed(1)}px, 0)`;
    }

    // Sequentially light up each of the 4 schedule steps as you scroll through Room 4
    const steps = document.querySelectorAll('#schedule-list .cinema-step');
    if (steps.length > 0) {
      const idxFloat = (p - 0.770) / 0.020;
      const activeIdx = Math.max(0, Math.min(steps.length - 1, Math.floor(idxFloat)));
      steps.forEach((step, i) => {
        step.classList.toggle('is-lit', p >= 0.766 && i <= activeIdx);
        step.classList.toggle('is-current', p >= 0.766 && i === activeIdx);
      });
    }

    // ================== ROOM 5: IVORY FINALE · ATTIRE, WISHES & ACTIONS (0.872 to 1.00) ==================
    const r5In = easeOut(clamp01((p - 0.872) / 0.042));
    setRoomVisibility(el.r5, r5In);
    if (el.r5In) {
      const r5TextIn = easeOut(clamp01((p - 0.888) / 0.034));
      el.r5In.style.opacity = r5TextIn.toFixed(3);
      el.r5In.style.transform = `translate3d(0, ${((1 - r5TextIn) * 24).toFixed(1)}px, 0)`;
    }

    // Adaptive header ink: ivory & champagne gold over dark sage/evening Rooms 3 & 4
    const isDarkRoom = p >= 0.642 && p <= 0.892;
    if (el.topBar) el.topBar.classList.toggle('is-dark', isDarkRoom);
    if (el.dock) {
      el.dock.classList.toggle('is-visible', p >= 0.495);
      el.dock.classList.toggle('is-dark', isDarkRoom);
    }

    // Chapter dots state
    let activeChapter = 0;
    if (p >= 0.885) activeChapter = 4;
    else if (p >= 0.750) activeChapter = 3;
    else if (p >= 0.625) activeChapter = 2;
    else if (p >= 0.495) activeChapter = 1;
    el.dots.forEach((d, idx) => {
      d.classList.toggle('is-active', idx === activeChapter);
      d.classList.toggle('is-dark', isDarkRoom);
    });
  }

  // Gold loading ring tracking real WebP image loads
  let loaderManual = false;
  let loaderTimer = null;

  function setLoaderPct(pct) {
    if (!el.calmProgress || !el.calmProgressNum) return;
    const val = Math.round(Math.max(0, Math.min(100, pct)));
    el.calmProgress.value = val;
    el.calmProgress.setAttribute('aria-valuetext', `${val}%`);
    el.calmProgressNum.textContent = String(val);
    if (el.calmProgressRing) {
      el.calmProgressRing.style.setProperty('--ring-value', String(val));
    }
  }

  function hideCalmLoader() {
    if (!el.calmLoader || el.calmLoader.hidden) return;
    el.calmLoader.classList.add('is-leaving');
    if (loaderTimer) window.clearTimeout(loaderTimer);
    loaderTimer = window.setTimeout(() => {
      el.calmLoader.hidden = true;
      el.calmLoader.classList.remove('is-leaving');
    }, 560);
  }

  if (!prefersReduced && el.calmLoader && el.calmProgress) {
    el.calmLoader.hidden = false;
    setLoaderPct(0);

    const domImgs = Array.from(document.querySelectorAll('.pelamin-img, .gate-frame-img, .door-leaf img, #garland-left, #garland-right'));
    const allAssets = [...domImgs, ...sprites];
    const total = Math.max(1, allAssets.length);
    let loaded = 0;

    function markAssetDone() {
      loaded = Math.min(total, loaded + 1);
    }

    allAssets.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        markAssetDone();
      } else {
        img.addEventListener('load', markAssetDone, { once: true });
        img.addEventListener('error', markAssetDone, { once: true });
      }
    });

    const startTs = performance.now();
    const minDuration = 1000;
    function tickLoader(now) {
      if (loaderManual || el.calmLoader.hidden || el.calmLoader.classList.contains('is-leaving')) return;
      const realRatio = loaded / total;
      const timeRatio = Math.min(1, (now - startTs) / minDuration);
      const shown = Math.min(realRatio, timeRatio) * 100;
      setLoaderPct(shown);
      if (realRatio >= 1 && timeRatio >= 1) {
        setLoaderPct(100);
        loaderTimer = window.setTimeout(hideCalmLoader, 160);
        return;
      }
      if (now - startTs > 4200) {
        setLoaderPct(100);
        hideCalmLoader();
        return;
      }
      requestAnimationFrame(tickLoader);
    }
    requestAnimationFrame(tickLoader);
  }

  sprites.forEach((img) => {
    img.addEventListener('load', () => {
      const r1 = clamp01(lastProgress / 0.48);
      if (r1 >= 0.34 && r1 <= 0.92) {
        drawFlyingFlowers(clamp01((r1 - 0.38) / 0.46));
      }
    });
  });

  function scrollToProgress(targetP) {
    const track = document.getElementById('cinema-track');
    const stage = document.getElementById('cinema-stage');
    const stageH = (stage && stage.offsetHeight) || window.innerHeight;
    const max = Math.max(1, track.offsetHeight - stageH);
    const y = Math.round(clamp01(targetP) * max);
    if (window.__KERTAS_LENIS__) {
      window.__KERTAS_LENIS__.scrollTo(y, { duration: 1.05 });
    } else {
      window.scrollTo({ top: y, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }

  el.dots.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.room) || 0;
      scrollToProgress(ROOM_TARGETS[idx] ?? 0);
    });
  });

  window.__KERTAS_PAINTERLY__ = {
    setProgress: (p) => applyProgress(p),
    scrollToProgress,
    scrollToRoom: (idx) => scrollToProgress(ROOM_TARGETS[idx] ?? 0),
    setLoader: (pct) => {
      if (!el.calmLoader) return;
      loaderManual = true;
      if (loaderTimer) window.clearTimeout(loaderTimer);
      el.calmLoader.hidden = false;
      el.calmLoader.classList.remove('is-leaving');
      setLoaderPct(pct);
    },
    hideLoader: () => {
      if (!el.calmLoader) return;
      loaderManual = true;
      if (loaderTimer) window.clearTimeout(loaderTimer);
      el.calmLoader.hidden = true;
      el.calmLoader.classList.remove('is-leaving');
    },
    ready: true,
  };

  if (prefersReduced) {
    return;
  }

  function readProgress() {
    const track = document.getElementById('cinema-track');
    const stage = document.getElementById('cinema-stage');
    const stageH = (stage && stage.offsetHeight) || window.innerHeight;
    const max = Math.max(1, track.offsetHeight - stageH);
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    return clamp01(y / max);
  }

  // Native silky touch scrolling on phones/tablets; damped Lenis on desktop mouse wheel
  const isTouchDevice =
    window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  let smoothP = readProgress();
  if (window.Lenis && !isTouchDevice) {
    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__KERTAS_LENIS__ = lenis;
    function raf(t) {
      lenis.raf(t);
      const target = readProgress();
      smoothP += (target - smoothP) * 0.14;
      applyProgress(smoothP);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  } else {
    function loop() {
      const target = readProgress();
      smoothP += (target - smoothP) * 0.2;
      applyProgress(smoothP);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  applyProgress(0);
})();
