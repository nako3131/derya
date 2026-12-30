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
const zoomCtaBtn = document.getElementById('zoomCtaBtn');
const zoomSlider = document.getElementById('zoomSlider');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomTipEl = document.getElementById('zoomTip');
const milestones = Array.from(document.querySelectorAll('.milestone'));
const storyNav = document.getElementById('storyNav');
const stepDots = Array.from(document.querySelectorAll('.dot'));
const prevSceneBtn = document.getElementById('prevSceneBtn');
const nextSceneBtn = document.getElementById('nextSceneBtn');
const sceneTransition = document.getElementById('sceneTransition');
const transitionChapterEl = document.getElementById('transitionChapter');
const transitionTitleEl = document.getElementById('transitionTitle');
const audioToggleBtn = document.getElementById('audioToggleBtn');
const photosToggleBtn = document.getElementById('photosToggleBtn');
const polaroids = Array.from(document.querySelectorAll('.polaroid'));
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCap = document.getElementById('lightboxCap');
const lightboxClose = document.getElementById('lightboxClose');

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
  scene: 0,           // 0: Beş Gün, 1: Dokuz Ay & Ayrılık, 2: Gün Batımı (Sevgi & Öfke), 3: Buket -> DERYA -> Mutlu Boyut -> Zarf
  mode: 'story',      // 'story' | 'envelope' | 'ending-yes' | 'ending-no'
  zoom: 1.0,
  targetZoom: 1.0,
  slowGlide: false,
  envelopeOpen: false,
  noAttempts: 0,
  lastNoTriggerAt: 0,
  codeKey: '',
  transitioning: false,
};

const CHAPTER_CARDS = [
  { num: 'BÖLÜM I', title: 'Beş Gün ve Sonsuz İzler' },
  { num: 'BÖLÜM II', title: '1 Yıl 13 Günlük Ayrılık ve Yalanlar' },
  { num: 'BÖLÜM III', title: '1 Yıl 13 Gün Sonra: Sevgi ve Öfke' },
  { num: 'BÖLÜM IV', title: 'Suskunluğu Bozan Buket' },
];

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
  fivedays: {
    file: '01_bes_gun.py',
    html: `<span class="kw">def</span> <span class="fn">hikaye_baslar</span>(erkek, derya):
    <span class="fn">birlikte_buyu</span>(erkek, derya, sevgi=<span class="num">∞</span>)
    <span class="kw">return</span> <span class="fn">bulusma</span>(gun=<span class="num">5</span>, iz=<span class="str">"ömürlük"</span>)  <span class="cm"># hiç unutulmadı</span>`,
  },
  separation: {
    file: '02_dokuz_ay.py',
    html: `<span class="kw">for</span> ay <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="num">10</span>):
    <span class="fn">kendine_yalan_soyle</span>(<span class="str">"özlemiyorum"</span>)
    <span class="cm"># başka insanlar girdi ama geçmiş hiç gitmedi...</span>`,
  },
  sunset: {
    file: '03_dokuz_ay_sonra.py',
    html: `<span class="kw">def</span> <span class="fn">yeniden_karsilasma</span>(sevgi, ofke):
    <span class="kw">if</span> sevgi &gt; <span class="num">0</span> <span class="kw">and</span> ofke &gt; <span class="num">0</span>:
        <span class="kw">return</span> <span class="fn">suskunluk</span>(<span class="str">"özlüyorlar ama konuşamıyorlar"</span>)`,
  },
  bouquet: {
    file: '04_buket.py',
    html: `<span class="kw">def</span> <span class="fn">suskunlugu_boz</span>(buket, kelime=<span class="str">"DERYA"</span>):
    buket.<span class="fn">yagmurla_ac</span>(lale=<span class="num">16</span>, her_piksel=kelime)
    <span class="cm"># yaklaştırdıkça her pikselin DERYA olduğunu gör...</span>`,
  },
  derya: {
    file: '04_her_piksel_derya.py',
    html: `<span class="kw">for</span> px <span class="kw">in</span> buket.<span class="fn">tum_yapraklar</span>(zoom=<span class="num">3.2</span>):
    px.<span class="fn">yaz</span>(<span class="str">"DERYA"</span>)  <span class="cm"># dokuz ay geçse de tek isim</span>
<span class="cm"># daha çok yakınlaştır → mutlu boyuta geç</span>`,
  },
  happy: {
    file: '05_mutlu_boyut.py',
    html: `<span class="kw">def</span> <span class="fn">mutlu_boyut</span>(erkek, derya):
    ofke, mesafe = <span class="num">0</span>, <span class="num">0</span>
    <span class="kw">return</span> <span class="fn">el_ele</span>(erkek, derya, huzur=<span class="num">∞</span>)  <span class="cm"># daha yakınlaştır → zarf</span>`,
  },
  envelope: {
    file: '06_zarf.py',
    html: `<span class="kw">def</span> <span class="fn">mektup</span>(soru=<span class="str">"Beni affeder misin sevgilim?"</span>):
    <span class="kw">if</span> cevap == <span class="str">"Evet"</span>: <span class="kw">return</span> <span class="fn">saril</span>(erkek, derya)
    <span class="kw">elif</span> hayir_deneme &lt; <span class="num">10</span>: buton.<span class="fn">kac</span>()
    <span class="kw">else</span>: <span class="kw">return</span> erkek.<span class="fn">birakma_saril</span>(derya, <span class="str">"ruh eşimsin ♥"</span>)`,
  },
  yes: {
    file: 'final_sarilma.py',
    html: `<span class="fn">saril</span>(erkek, derya, sicaklik=<span class="num">1.0</span>)
gokyuzu.<span class="fn">yaz</span>(<span class="str">"DERYA ♥"</span>)  <span class="cm"># 9 aylık suskunluk bitti</span>`,
  },
  no: {
    file: 'final_ruh_esi.py',
    html: `<span class="cm"># 10 kere Hayır desen de seni bırakmam!</span>
erkek.<span class="fn">sikica_saril</span>(derya, birak=<span class="kw">False</span>)
<span class="fn">soyle</span>(<span class="str">"Sen benim ruh eşimsin Derya ♥"</span>)`,
  },
};

function setCodeSnippet(key) {
  state.codeKey = key;
}

function setCaption(text, hint = '') {
  if (captionTextEl.textContent === text && captionHintEl.textContent === hint) return;
  captionTextEl.textContent = text;
  captionHintEl.textContent = hint;
  captionBox.classList.remove('reveal');
  void captionBox.offsetWidth;
  captionBox.classList.add('reveal');
}

function transitionToScene(index, showCurtain = true) {
  if (!showCurtain) {
    applyScene(index);
    return;
  }
  if (state.transitioning) return;
  state.transitioning = true;
  const card = CHAPTER_CARDS[index] || { num: 'BÖLÜM', title: '' };
  transitionChapterEl.textContent = card.num;
  transitionTitleEl.textContent = card.title;
  sceneTransition.classList.add('active');
  audio.playSoftChime(440 + index * 55);

  setTimeout(() => {
    applyScene(index);
  }, 440);

  setTimeout(() => {
    sceneTransition.classList.remove('active');
    state.transitioning = false;
  }, 1150);
}

function applyScene(index) {
  state.scene = index;
  state.sceneTime = 0;
  state.mode = 'story';
  state.envelopeOpen = false;
  envelopeOverlay.classList.add('hidden');
  endingBanner.classList.add('hidden');
  captionBox.classList.remove('hidden');

  document.body.classList.remove('mobile-hide-photos');
  stepDots.forEach((d, i) => d.classList.toggle('active', i === index));
  prevSceneBtn.classList.toggle('hidden', index === 0);

  if (index === 0) {
    state.zoom = 1.0;
    state.targetZoom = 1.0;
    zoomDock.classList.add('hidden');
    storyNav.classList.remove('hidden');
    nextSceneBtn.textContent = 'Ayrılık günlerine geç →';
    sceneCodeEl.textContent = 'SCENE 01 / 06';
    scenePhaseEl.textContent = 'beş gün · sonsuz izler';
    statusDotEl.style.background = '#f5c97b';
    setCaption(
      'Birbirlerini çok sevmelerine rağmen defalarca kırdılar, ayrıldılar ve hep yeniden döndüler... Birlikte büyüdüler; sadece beş gün süren o yüz yüze buluşma bile unutulmayacak anılara dönüştü.',
      'Hikayeye devam etmek için aşağıya tıkla'
    );
    setCodeSnippet('fivedays');
    audio.setMood('sunset');
  } else if (index === 1) {
    state.zoom = 1.0;
    state.targetZoom = 1.0;
    zoomDock.classList.add('hidden');
    storyNav.classList.remove('hidden');
    nextSceneBtn.textContent = '1 yıl 13 gün sonraya geç →';
    sceneCodeEl.textContent = 'SCENE 02 / 06';
    scenePhaseEl.textContent = '1 yıl 13 gün · ayrılık';
    statusDotEl.style.background = '#7aa7ff';
    setCaption(
      'Ayrıldıklarında ikisi de çok özledi ama kabullenmek yerine kendi kendilerine yalan söylediler... Başka insanlar girdi hayatlarına, 1 yıl 13 gün geçti ama geçmiş hiç gitmedi.',
      '1 yıl 13 günlük ayrılığın ardından yeniden karşılaştılar...'
    );
    setCodeSnippet('separation');
    audio.setMood('sad');
  } else if (index === 2) {
    state.zoom = 1.0;
    state.targetZoom = 1.0;
    zoomDock.classList.add('hidden');
    storyNav.classList.remove('hidden');
    nextSceneBtn.textContent = 'Çiçek buketine geç →';
    sceneCodeEl.textContent = 'SCENE 03 / 06';
    scenePhaseEl.textContent = 'gün batımı · sevgi ve öfke';
    statusDotEl.style.background = '#f5a26b';
    setCaption(
      '1 yıl 13 gün sonra yeniden karşılaştıklarında sevginin yanında büyük bir öfke de vardı... Şimdi ikisi de özlüyor ama yaşananlar yüzünden konuşamıyor, bir araya gelemiyorlar.',
      'Suskunluğu bozmak için şimdi ona bir buket uzatıyor...'
    );
    setCodeSnippet('sunset');
    audio.setMood('sunset');
  } else if (index === 3) {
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

  // On compact phones, give the bouquet stage 100% unobstructed vertical space in Chapter 4
  document.body.classList.toggle('mobile-hide-photos', state.scene === 3);

  if (state.mode !== 'story' || state.scene !== 3) return;

  if (z < 2.15) {
    sceneCodeEl.textContent = 'SCENE 04 / 06';
    scenePhaseEl.textContent = 'suskunluğu bozan buket';
    statusDotEl.style.background = '#ff6b9d';
    setCaption(
      'Işıklardan doğup açılan bir buket... 1 yıl 13 gündür söyleyemediği tek bir cümle saklı her yaprağında.',
      '↓ Aşağıdaki "Yakınlaştır" butonuna bas ya da iki parmakla büyüt ↓'
    );
    zoomCtaBtn.textContent = '🔍 Buketi Yavaşça Yakınlaştır →';
    zoomTipEl.textContent = 'Butona dokun, iki parmakla büyüt ya da çubuğu kaydır';
    setCodeSnippet('bouquet');
    audio.setMood('bouquet');
  } else if (z < 4.55) {
    sceneCodeEl.textContent = 'SCENE 04 / 06';
    scenePhaseEl.textContent = 'DERYA SENİ SEVİYORUM';
    statusDotEl.style.background = '#ffd166';
    setCaption(
      'Buketin her bir çiçeğinde, her bir yaprağında “DERYA SENİ SEVİYORUM” yazıyor...',
      '↓ Daha da yakınlaştır — bambaşka bir boyuta geç ↓'
    );
    zoomCtaBtn.textContent = '✦ Daha Çok Yakınlaştır (Mutlu Boyut) →';
    zoomTipEl.textContent = 'Devam etmek için tekrar dokun veya yakınlaştır';
    setCodeSnippet('derya');
    audio.setMood('bouquet');
  } else if (z < 10.95) {
    sceneCodeEl.textContent = 'SCENE 05 / 06';
    scenePhaseEl.textContent = 'mutlu boyut';
    statusDotEl.style.background = '#b892ff';
    setCaption(
      'Öfkenin, yalanların ve 1 yıl 13 günlük sessizliğin hiç olmadığı o boyut... İkisinin yeniden mutlu olduğu yer.',
      '↓ Son kez yakınlaştır — sana bir zarf bekliyor ↓'
    );
    zoomCtaBtn.textContent = '✉ Zarfı Açmak İçin Yakınlaştır →';
    zoomTipEl.textContent = 'Zarfı açmak için butona dokun veya sonuna kadar yakınlaştır';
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

  sceneCodeEl.textContent = 'SCENE 06 / 06';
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
  endingSubtitleEl.textContent = '1 yıl 13 günlük suskunluk bitti, tüm kırgınlıklar sıkıca sarılınca eridi...';
  reconsiderBtn.classList.add('hidden');
  endingBanner.classList.remove('hidden');
  document.body.classList.add('mobile-hide-photos');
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
  document.body.classList.add('mobile-hide-photos');
}

// ── Event Listeners ────────────────────────────────────────────────────────

// Scene navigation with smooth chapter transitions
nextSceneBtn.addEventListener('click', () => {
  if (state.scene < 3) {
    transitionToScene(state.scene + 1, true);
  }
});

prevSceneBtn.addEventListener('click', () => {
  if (state.scene > 0) {
    transitionToScene(state.scene - 1, true);
  }
});

stepDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.dataset.scene);
    if (idx !== state.scene) {
      transitionToScene(idx, true);
    }
  });
});

// Zoom controls (slider, buttons, milestones, wheel, touch pinch)
function setTargetZoom(val, slow = false) {
  if (state.scene !== 3 || state.mode !== 'story') return;
  state.slowGlide = slow;
  state.targetZoom = Math.max(1.0, Math.min(12.0, val));
  if (!slow) {
    zoomSlider.value = state.targetZoom.toFixed(2);
  }
}

zoomCtaBtn.addEventListener('click', () => {
  if (state.zoom < 2.3) setTargetZoom(3.2, true);
  else if (state.zoom < 5.2) setTargetZoom(7.2, true);
  else setTargetZoom(11.5, true);
});

zoomSlider.addEventListener('input', (e) => {
  setTargetZoom(parseFloat(e.target.value), false);
});

zoomInBtn.addEventListener('click', () => {
  setTargetZoom(state.targetZoom + 1.15, true);
});

zoomOutBtn.addEventListener('click', () => {
  setTargetZoom(state.targetZoom - 1.15, true);
});

milestones.forEach((m) => {
  m.addEventListener('click', () => {
    const z = parseFloat(m.dataset.z);
    setTargetZoom(z, true);
  });
});

window.addEventListener(
  'wheel',
  (e) => {
    if (state.scene !== 3 || state.mode !== 'story') return;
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
    if (e.touches.length === 2 && state.scene === 3 && state.mode === 'story') {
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
    if (e.touches.length === 2 && pinchStartDist && state.scene === 3 && state.mode === 'story') {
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
  transitionToScene(0, true);
});

reconsiderBtn.addEventListener('click', () => {
  endingBanner.classList.add('hidden');
  openEnvelopeStage();
  openSealedLetter();
});

// HUD toggles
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
  if (e.key === 'ArrowRight' && state.scene < 3) {
    transitionToScene(state.scene + 1, true);
  } else if (e.key === 'ArrowLeft' && state.scene > 0) {
    transitionToScene(state.scene - 1, true);
  } else if ((e.key === '+' || e.key === '=' || e.key === 'ArrowUp') && state.scene === 3) {
    setTargetZoom(state.targetZoom + 0.9);
  } else if ((e.key === '-' || e.key === 'ArrowDown') && state.scene === 3) {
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

  // Smooth cinematic slow-glide when button/milestone clicked; snappy response on manual pinch/wheel/drag!
  if (state.scene === 3 && state.mode === 'story') {
    const prevZ = state.zoom;
    const speed = state.slowGlide ? 1.35 : 7.5;
    state.zoom += (state.targetZoom - state.zoom) * Math.min(1, dt * speed);
    if (Math.abs(state.targetZoom - state.zoom) < 0.015) {
      state.zoom = state.targetZoom;
      state.slowGlide = false;
    }
    if (state.slowGlide) {
      zoomSlider.value = state.zoom.toFixed(2);
    }
    if (Math.abs(state.zoom - prevZ) > 0.0005 || Math.abs(state.targetZoom - state.zoom) > 0.001) {
      updateZoomUI(state.zoom);
    }
  }

  renderer.render(state, dt);
  requestAnimationFrame(frame);
}

// Start on Chapter 1 (Beş Gün ve Sonsuz İzler) with gentle intro
applyScene(0);
requestAnimationFrame(frame);
