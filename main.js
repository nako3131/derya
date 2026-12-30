// Main controller for "Derya — Bir Affetme Hikayesi"

// DOM references
const canvas = document.getElementById('stage');
const sceneCodeEl = document.getElementById('sceneCode');
const scenePhaseEl = document.getElementById('scenePhase');
const zoomReadoutEl = document.getElementById('zoomReadout');
const statusDotEl = document.getElementById('statusDot');
const captionBox = document.getElementById('storyCaption');
const captionTextEl = document.getElementById('captionText');
const captionHintEl = document.getElementById('captionHint');
const zoomDock = document.getElementById('zoomDock');
const zoomSlider = document.getElementById('zoomSlider');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomTipEl = document.getElementById('zoomTip');
const milestones = Array.from(document.querySelectorAll('.milestone'));
const storyNav = document.getElementById('storyNav');
const stepDots = Array.from(document.querySelectorAll('.dot'));
const nextSceneBtn = document.getElementById('nextSceneBtn');
const codeToggleBtn = document.getElementById('codeToggleBtn');
const audioToggleBtn = document.getElementById('audioToggleBtn');
const photosToggleBtn = document.getElementById('photosToggleBtn');
const polaroids = Array.from(document.querySelectorAll('.polaroid'));
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCap = document.getElementById('lightboxCap');
const lightboxClose = document.getElementById('lightboxClose');
const codeFilenameEl = document.getElementById('codeFilename');
const codeLinesEl = document.getElementById('codeLines');

// Envelope & letter DOM
const envelopeOverlay = document.getElementById('envelopeOverlay');
const envelopeStage = document.getElementById('envelopeStage');
const envelopeCard = document.getElementById('envelopeCard');
const backFromEnvelopeBtn = document.getElementById('backFromEnvelopeBtn');
const letterCard = document.getElementById('letterCard');
const choiceArena = document.getElementById('choiceArena');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const pleaMessageEl = document.getElementById('pleaMessage');
const noCounterEl = document.getElementById('noCounter');

// Ending DOM
const endingBanner = document.getElementById('endingBanner');
const endingTitleEl = document.getElementById('endingTitle');
const endingSubtitleEl = document.getElementById('endingSubtitle');
const replayBtn = document.getElementById('replayBtn');
const reconsiderBtn = document.getElementById('reconsiderBtn');

// Engines
const renderer = new StoryRenderer(canvas);
const audio = new StoryAudio();

// Application State
const state = {
  time: 0,
  sceneTime: 0,
  scene: 0,           // 0: Ayrılık, 1: Gün Batımı, 2: Buket -> DERYA -> Mutlu Boyut -> Zarf
  mode: 'story',      // 'story' | 'envelope' | 'ending-yes' | 'ending-no'
  zoom: 1.0,
  targetZoom: 1.0,
  envelopeOpen: false,
  noAttempts: 0,
  lastNoTriggerAt: 0,
  codeKey: '',
};

const PLEA_MESSAGES = [
  'Emin misin sevgilim? Bir kez daha düşün...',
  'Hayıra basmana gönlüm razı değil :(',
  'Baksana çiçeklerin içinde bile senin adın yazıyor...',
  'Gün batımında hâlâ birbirimizi özlemiyor muyduk?',
  'Lütfen gitme Derya...',
  'Gerçekten mi? Kalbim sıkıştı...',
  'O mutlu boyuta birlikte dönelim ne olur...',
  'Son birkaç şansım kaldı, lütfen affet...',
  'Tamam... bu sefer kaçmayacağım. Gerçekten Hayır mı?',
];

const CODE_SNIPPETS = {
  separation: {
    file: '01_ayrilik.py',
    html: `<span class="kw">def</span> <span class="fn">ayrilik</span>(erkek, derya):
    erkek.<span class="fn">uzaklas</span>(huzun=<span class="num">1.0</span>, geri_bak=<span class="kw">True</span>)
    derya.<span class="fn">agla</span>(gozyasi=<span class="str">"yağmur gibi"</span>)  <span class="cm"># kalpler hâlâ bağlı...</span>`,
  },
  sunset: {
    file: '02_gun_batimi.py',
    html: `<span class="kw">def</span> <span class="fn">gun_batimi</span>(ufuk):
    <span class="kw">if</span> erkek.<span class="fn">gor</span>(derya) <span class="kw">and</span> derya.<span class="fn">gor</span>(erkek):
        <span class="kw">return</span> <span class="fn">ozlem</span>(<span class="str">"hâlâ birbirimizi özlüyoruz"</span>)`,
  },
  bouquet: {
    file: '03_buket.py',
    html: `<span class="kw">def</span> <span class="fn">affettir</span>(buket, kelime=<span class="str">"DERYA"</span>):
    buket.<span class="fn">her_piksele_dok</span>(kelime, lale=<span class="num">16</span>)
    <span class="cm"># yaklaştırdıkça her pikselin DERYA olduğunu gör...</span>`,
  },
  derya: {
    file: '03_her_piksel_derya.py',
    html: `<span class="kw">for</span> px <span class="kw">in</span> buket.<span class="fn">tum_yapraklar</span>(zoom=<span class="num">3.2</span>):
    px.<span class="fn">yaz</span>(<span class="str">"DERYA"</span>)  <span class="cm"># her yaprak, sap ve fiyonk DERYA!</span>
<span class="cm"># daha çok yakınlaştır → mutlu boyuta geç</span>`,
  },
  happy: {
    file: '04_mutlu_boyut.py',
    html: `<span class="kw">def</span> <span class="fn">mutlu_boyut</span>(erkek, derya):
    gokyuzu = <span class="fn">aurora</span>(yildiz=<span class="num">180</span>, fener=<span class="num">18</span>)
    <span class="kw">return</span> <span class="fn">el_ele</span>(erkek, derya, huzur=<span class="num">∞</span>)  <span class="cm"># biraz daha yakınlaştır → zarf</span>`,
  },
  envelope: {
    file: '05_zarf.py',
    html: `<span class="kw">def</span> <span class="fn">mektup</span>(soru=<span class="str">"Beni affeder misin sevgilim?"</span>):
    <span class="kw">if</span> cevap == <span class="str">"Evet"</span>: <span class="kw">return</span> <span class="fn">saril</span>(erkek, derya)
    <span class="kw">elif</span> hayir_deneme &lt; <span class="num">10</span>: buton.<span class="fn">kac</span>()
    <span class="kw">else</span>: <span class="kw">return</span> erkek.<span class="fn">birakma_saril</span>(derya, <span class="str">"ruh eşimsin ♥"</span>)`,
  },
  yes: {
    file: 'final_sarilma.py',
    html: `<span class="fn">saril</span>(erkek, derya, sicaklik=<span class="num">1.0</span>)
gokyuzu.<span class="fn">yaz</span>(<span class="str">"DERYA ♥"</span>)  <span class="cm"># sonsuza dek mutlu</span>`,
  },
  no: {
    file: 'final_ruh_esi.py',
    html: `<span class="cm"># 10 kere Hayır desen de seni bırakmam!</span>
erkek.<span class="fn">sikica_saril</span>(derya, birak=<span class="kw">False</span>)
<span class="fn">soyle</span>(<span class="str">"Sen benim ruh eşimsin Derya ♥"</span>)`,
  },
};

function setCodeSnippet(key) {
  if (state.codeKey === key) return;
  state.codeKey = key;
  const snip = CODE_SNIPPETS[key];
  if (!snip) return;
  codeFilenameEl.textContent = snip.file;
  codeLinesEl.innerHTML = snip.html;
}

function setCaption(text, hint = '') {
  if (captionTextEl.textContent === text && captionHintEl.textContent === hint) return;
  captionTextEl.textContent = text;
  captionHintEl.textContent = hint;
}

function setScene(index) {
  state.scene = index;
  state.sceneTime = 0;
  state.mode = 'story';
  state.envelopeOpen = false;
  envelopeOverlay.classList.add('hidden');
  endingBanner.classList.add('hidden');
  captionBox.classList.remove('hidden');

  stepDots.forEach((d, i) => d.classList.toggle('active', i === index));

  if (index === 0) {
    state.zoom = 1.0;
    state.targetZoom = 1.0;
    zoomDock.classList.add('hidden');
    storyNav.classList.remove('hidden');
    nextSceneBtn.textContent = 'Gün batımına geç →';
    sceneCodeEl.textContent = 'SCENE 01 / 05';
    scenePhaseEl.textContent = 'ayrılık';
    statusDotEl.style.background = '#7aa7ff';
    setCaption(
      'Erkek hüzünlü bir şekilde ondan ayrılıp gitti... Kız arkasından uzun uzun ağladı.',
      'Sonraki sahneye geçmek için aşağıdan devam et'
    );
    setCodeSnippet('separation');
    audio.setMood('sad');
  } else if (index === 1) {
    state.zoom = 1.0;
    state.targetZoom = 1.0;
    zoomDock.classList.add('hidden');
    storyNav.classList.remove('hidden');
    nextSceneBtn.textContent = 'Çiçek buketine geç →';
    sceneCodeEl.textContent = 'SCENE 02 / 05';
    scenePhaseEl.textContent = 'gün batımı · özlem';
    statusDotEl.style.background = '#f5a26b';
    setCaption(
      'Akşam gün batımını izlerken gözleri birbirini buldu... Hâlâ birbirlerini çok özlediklerini fark ettiler.',
      'Şimdi kendini affettirmeye çalışıyor...'
    );
    setCodeSnippet('sunset');
    audio.setMood('sunset');
  } else if (index === 2) {
    state.zoom = 1.0;
    state.targetZoom = 1.0;
    zoomSlider.value = '1';
    zoomDock.classList.remove('hidden');
    storyNav.classList.add('hidden');
    updateZoomUI(1.0);
  }
}

function updateZoomUI(z) {
  zoomReadoutEl.textContent = `zoom ${z.toFixed(2)}×`;

  // Update active milestone pill
  let activeIdx = 0;
  if (z >= 10.6) activeIdx = 3;
  else if (z >= 5.3) activeIdx = 2;
  else if (z >= 2.2) activeIdx = 1;
  milestones.forEach((m, idx) => m.classList.toggle('active', idx === activeIdx));

  if (state.mode !== 'story' || state.scene !== 2) return;

  if (z < 2.15) {
    sceneCodeEl.textContent = 'SCENE 03 / 05';
    scenePhaseEl.textContent = 'çiçek buketi';
    statusDotEl.style.background = '#ff6b9d';
    setCaption(
      'Kendini affettirmek için ona bir buket çiçek uzattı...',
      'Çiçeklerin içine doğru yakınlaştır — gizli bir şey saklı'
    );
    zoomTipEl.textContent = 'Yakınlaştır (+ / tekerlek / kaydırıcı) → buketin içindeki gizli pikselleri gör';
    setCodeSnippet('bouquet');
    audio.setMood('bouquet');
  } else if (z < 4.55) {
    sceneCodeEl.textContent = 'SCENE 03 / 05';
    scenePhaseEl.textContent = 'buketin kalbi · DERYA';
    statusDotEl.style.background = '#ffd166';
    setCaption(
      'Buketin her bir yaprağı, her bir pikseli “DERYA” yazısından oluşuyor...',
      'Daha da yakınlaştır — yazının içinden ikinizin mutlu olduğu boyuta geç'
    );
    zoomTipEl.textContent = 'Yakınlaştırmaya devam et → başka bir boyuta geçiş yap';
    setCodeSnippet('derya');
    audio.setMood('bouquet');
  } else if (z < 10.95) {
    sceneCodeEl.textContent = 'SCENE 04 / 05';
    scenePhaseEl.textContent = 'mutlu boyut';
    statusDotEl.style.background = '#b892ff';
    setCaption(
      'Bambaşka bir boyut... İkisinin yıldızların altında yeniden mutlu olduğu o dünya.',
      'Daha da yakınlaştır — kalplerinin arasında bir zarf bekliyor'
    );
    zoomTipEl.textContent = 'Sonuna kadar yakınlaştır → gizli zarfı aç';
    setCodeSnippet('happy');
    audio.setMood('happy');
  } else {
    openEnvelopeStage();
  }
}

function openEnvelopeStage() {
  if (state.mode === 'envelope') return;
  state.mode = 'envelope';
  state.envelopeOpen = false;
  state.noAttempts = 0;

  // Reset envelope & letter UI cleanly
  envelopeOverlay.classList.remove('hidden');
  envelopeStage.classList.remove('hidden');
  envelopeCard.classList.remove('opening');
  letterCard.classList.add('hidden');
  zoomDock.classList.add('hidden');
  captionBox.classList.add('hidden');

  resetChoiceButtons();

  sceneCodeEl.textContent = 'SCENE 05 / 05';
  scenePhaseEl.textContent = 'mühürlü zarf';
  zoomReadoutEl.textContent = 'zoom 11.50×';
  statusDotEl.style.background = '#f5c97b';
  setCodeSnippet('envelope');
  audio.setMood('envelope');
  audio.playSoftChime(523.25);
}

function resetChoiceButtons() {
  state.noAttempts = 0;
  noBtn.style.left = '72%';
  noBtn.style.top = '50%';
  noBtn.classList.remove('final-warning');
  noBtn.textContent = 'Hayır';
  yesBtn.style.transform = 'translate(-50%, -50%) scale(1)';
  pleaMessageEl.innerHTML = '&nbsp;';
  noCounterEl.classList.add('hidden');
  noCounterEl.textContent = '';
}

function openSealedLetter() {
  if (state.envelopeOpen) return;
  state.envelopeOpen = true;
  envelopeCard.classList.add('opening');
  audio.playSoftChime(659.25);

  setTimeout(() => {
    envelopeStage.classList.add('hidden');
    letterCard.classList.remove('hidden');
    scenePhaseEl.textContent = 'mektup · karar anı';
  }, 480);
}

function dodgeNoButton() {
  const now = performance.now();
  if (now - state.lastNoTriggerAt < 260) return false;
  state.lastNoTriggerAt = now;

  state.noAttempts += 1;
  audio.playSoftChime(329.63 - state.noAttempts * 10);

  const arenaRect = choiceArena.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();

  const halfW = Math.max(btnRect.width / 2, 46);
  const halfH = Math.max(btnRect.height / 2, 22);
  const padX = halfW + 14;
  const padY = halfH + 10;
  const minX = padX;
  const maxX = Math.max(minX + 10, arenaRect.width - padX);
  const minY = padY;
  const maxY = Math.max(minY + 10, arenaRect.height - padY);

  const curX = noBtn.offsetLeft;
  const curY = noBtn.offsetTop;

  // Strict bounding-box exclusion around "Evet" button (accounting for future growth)
  const yesLeft = yesRect.left - arenaRect.left - 18;
  const yesRight = yesRect.right - arenaRect.left + 18;
  const yesTop = yesRect.top - arenaRect.top - 16;
  const yesBottom = yesRect.bottom - arenaRect.top + 16;
  const yesCx = (yesLeft + yesRight) / 2;
  const yesCy = (yesTop + yesBottom) / 2;

  let bestX = maxX;
  let bestY = minY;
  let bestScore = -1;

  for (let i = 0; i < 40; i++) {
    const cx = minX + Math.random() * (maxX - minX);
    const cy = minY + Math.random() * (maxY - minY);
    const overlapsYes =
      cx + halfW > yesLeft &&
      cx - halfW < yesRight &&
      cy + halfH > yesTop &&
      cy - halfH < yesBottom;
    if (overlapsYes) continue;

    const distCur = Math.hypot(cx - curX, cy - curY);
    const distYes = Math.hypot(cx - yesCx, cy - yesCy);
    const score = distCur + distYes * 0.45;
    if (score > bestScore) {
      bestScore = score;
      bestX = cx;
      bestY = cy;
    }
  }

  noBtn.style.left = `${(bestX / arenaRect.width) * 100}%`;
  noBtn.style.top = `${(bestY / arenaRect.height) * 100}%`;

  // Gently grow "Evet" button with each plea
  const yesScale = Math.min(1.24, 1 + state.noAttempts * 0.026);
  yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale.toFixed(2)})`;

  // Show heartfelt plea message & counter
  const msg = PLEA_MESSAGES[Math.min(state.noAttempts - 1, PLEA_MESSAGES.length - 1)];
  pleaMessageEl.textContent = msg;
  noCounterEl.classList.remove('hidden');
  noCounterEl.textContent = `Hayır denemesi: ${state.noAttempts} / 10`;

  if (state.noAttempts === 9) {
    noBtn.classList.add('final-warning');
    noBtn.textContent = 'Hayır...';
  }
  return true;
}

function triggerYesEnding() {
  state.mode = 'ending-yes';
  state.sceneTime = 0;
  envelopeOverlay.classList.add('hidden');
  zoomDock.classList.add('hidden');
  storyNav.classList.add('hidden');
  captionBox.classList.add('hidden');

  sceneCodeEl.textContent = 'FINAL ♥';
  scenePhaseEl.textContent = 'kavuşma · sarılma';
  statusDotEl.style.background = '#ff6b9d';
  zoomReadoutEl.textContent = 'DERYA ♥';
  setCodeSnippet('yes');
  audio.setMood('hug');
  audio.playSoftChime(783.99);
  renderer.triggerCelebrationBurst();

  endingTitleEl.textContent = 'İyi ki varsın sevgilim ♥';
  endingSubtitleEl.textContent = 'Ve sonunda tüm mesafeler bitti, sıkıca birbirlerine sarıldılar...';
  reconsiderBtn.classList.add('hidden');
  endingBanner.classList.remove('hidden');
}

function triggerNoEnding() {
  state.mode = 'ending-no';
  state.sceneTime = 0;
  envelopeOverlay.classList.add('hidden');
  zoomDock.classList.add('hidden');
  storyNav.classList.add('hidden');
  captionBox.classList.add('hidden');

  sceneCodeEl.textContent = 'FINAL · RUH EŞİ ♥';
  scenePhaseEl.textContent = 'bırakmam · ruh eşimsin';
  statusDotEl.style.background = '#ff6b9d';
  zoomReadoutEl.textContent = '10 / 10 ♥';
  setCodeSnippet('no');
  audio.setMood('hug');
  audio.playSoftChime(659.25);

  endingTitleEl.textContent = 'Hiçbir yere gidemezsin, sen benim ruh eşimsin ♥';
  endingSubtitleEl.textContent = '10 kere Hayır desen de seni bırakmaya hiç niyetim yok Derya\'m...';
  reconsiderBtn.classList.remove('hidden');
  endingBanner.classList.remove('hidden');
}

// ── Event Listeners ────────────────────────────────────────────────────────

// Scene navigation
nextSceneBtn.addEventListener('click', () => {
  if (state.scene < 2) {
    setScene(state.scene + 1);
  }
});

stepDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.dataset.scene);
    setScene(idx);
  });
});

// Zoom controls (slider, buttons, milestones, wheel, touch pinch)
function setTargetZoom(val) {
  if (state.scene !== 2 || state.mode !== 'story') return;
  state.targetZoom = Math.max(1.0, Math.min(12.0, val));
  zoomSlider.value = state.targetZoom.toFixed(2);
}

zoomSlider.addEventListener('input', (e) => {
  setTargetZoom(parseFloat(e.target.value));
});

zoomInBtn.addEventListener('click', () => {
  setTargetZoom(state.targetZoom + 1.15);
});

zoomOutBtn.addEventListener('click', () => {
  setTargetZoom(state.targetZoom - 1.15);
});

milestones.forEach((m) => {
  m.addEventListener('click', () => {
    const z = parseFloat(m.dataset.z);
    setTargetZoom(z);
  });
});

window.addEventListener(
  'wheel',
  (e) => {
    if (state.scene !== 2 || state.mode !== 'story') return;
    e.preventDefault();
    const delta = -e.deltaY * 0.0042;
    setTargetZoom(state.targetZoom + delta);
  },
  { passive: false }
);

// Touch pinch-to-zoom support on mobile
let pinchStartDist = null;
let pinchStartZoom = 1;

canvas.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length === 2 && state.scene === 2 && state.mode === 'story') {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist = Math.hypot(dx, dy);
      pinchStartZoom = state.targetZoom;
    }
  },
  { passive: true }
);

canvas.addEventListener(
  'touchmove',
  (e) => {
    if (e.touches.length === 2 && pinchStartDist && state.scene === 2 && state.mode === 'story') {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStartDist;
      setTargetZoom(pinchStartZoom + (ratio - 1) * 4.5);
    }
  },
  { passive: false }
);

canvas.addEventListener('touchend', () => {
  pinchStartDist = null;
});

// Envelope interactions
envelopeCard.addEventListener('click', openSealedLetter);
envelopeCard.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openSealedLetter();
  }
});

backFromEnvelopeBtn.addEventListener('click', () => {
  state.mode = 'story';
  envelopeOverlay.classList.add('hidden');
  zoomDock.classList.remove('hidden');
  captionBox.classList.remove('hidden');
  state.targetZoom = 7.2;
  state.zoom = 7.2;
  zoomSlider.value = '7.2';
  updateZoomUI(7.2);
});

// "Evet" & 10-attempt evasive "Hayır" interactions
yesBtn.addEventListener('click', triggerYesEnding);

noBtn.addEventListener('pointerenter', (e) => {
  // Desktop hover dodges on attempts 1..9
  if (e.pointerType === 'mouse' && state.noAttempts < 9) {
    dodgeNoButton();
  }
});

noBtn.addEventListener('pointerdown', (e) => {
  // Touch tap or direct click dodges on attempts 1..9
  if (state.noAttempts < 9) {
    e.preventDefault();
    dodgeNoButton();
  }
});

noBtn.addEventListener('click', (e) => {
  const sinceDodge = performance.now() - state.lastNoTriggerAt;
  if (state.noAttempts < 9) {
    e.preventDefault();
    dodgeNoButton();
    return;
  }
  // Ignore residual click fired from the exact same 9th hover/tap gesture
  if (sinceDodge < 320) {
    e.preventDefault();
    return;
  }
  // 10th attempt reached! Trigger sad separation ending
  state.noAttempts = 10;
  triggerNoEnding();
});

// Ending controls
replayBtn.addEventListener('click', () => {
  setScene(0);
});

reconsiderBtn.addEventListener('click', () => {
  endingBanner.classList.add('hidden');
  openEnvelopeStage();
  openSealedLetter();
});

// HUD toggles
codeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('code-collapsed');
  codeToggleBtn.classList.toggle('active', !document.body.classList.contains('code-collapsed'));
});
codeToggleBtn.classList.add('active');

audioToggleBtn.addEventListener('click', () => {
  const on = audio.toggle();
  audioToggleBtn.classList.toggle('active', on);
  audioToggleBtn.textContent = on ? '♫' : '♪';
});

// Polaroid memory photos toggle & lightbox preview
photosToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('photos-hidden');
  photosToggleBtn.classList.toggle('active', !document.body.classList.contains('photos-hidden'));
});

function closeLightbox() {
  photoLightbox.classList.add('hidden');
}

polaroids.forEach((card) => {
  card.addEventListener('click', () => {
    lightboxImg.src = card.dataset.src;
    lightboxCap.textContent = card.dataset.caption || '';
    photoLightbox.classList.remove('hidden');
    audio.playSoftChime(587.33);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
photoLightbox.addEventListener('click', (e) => {
  if (e.target === photoLightbox) closeLightbox();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// Keyboard shortcuts for convenience
window.addEventListener('keydown', (e) => {
  if (state.mode !== 'story') return;
  if (e.key === 'ArrowRight' && state.scene < 2) {
    setScene(state.scene + 1);
  } else if (e.key === 'ArrowLeft' && state.scene > 0) {
    setScene(state.scene - 1);
  } else if ((e.key === '+' || e.key === '=' || e.key === 'ArrowUp') && state.scene === 2) {
    setTargetZoom(state.targetZoom + 0.9);
  } else if ((e.key === '-' || e.key === 'ArrowDown') && state.scene === 2) {
    setTargetZoom(state.targetZoom - 0.9);
  }
});

window.addEventListener('resize', () => renderer.resize());

// ── Main Animation Loop ────────────────────────────────────────────────────
let lastTs = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;

  state.time += dt;
  state.sceneTime += dt;

  // Smooth spring interpolation for zoom
  if (state.scene === 2 && state.mode === 'story') {
    const prevZ = state.zoom;
    state.zoom += (state.targetZoom - state.zoom) * Math.min(1, dt * 7.5);
    if (Math.abs(state.zoom - prevZ) > 0.0005 || Math.abs(state.targetZoom - state.zoom) > 0.001) {
      updateZoomUI(state.zoom);
    }
  }

  renderer.render(state, dt);
  requestAnimationFrame(frame);
}

// Start on Scene 1 (Ayrılık)
setScene(0);
requestAnimationFrame(frame);
