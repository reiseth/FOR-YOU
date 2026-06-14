/* ══════════════════════════════════════════════════════════
   LOVE LETTER — script.js
   All interactions, animations, and dynamic content
   ══════════════════════════════════════════════════════════ */

'use strict';

// ── Correct PIN ──
const CORRECT_PIN = '143';

// ══════════════════════════════════════════════════════════
//  CONTENT DATA
// ══════════════════════════════════════════════════════════

/** 30 sweet love letter messages (typed one by one) */
const MESSAGES = [
  "You have the kind of smile that can brighten even the darkest day. ✨",
  "Your kindness, your laughter, and your beautiful heart make you truly special. 💕",
  "Every conversation with you becomes my favorite part of the day. 🌸",
  "You are prettier than you realize and more amazing than you think. 💖",
  "You make ordinary moments feel absolutely magical. 🌟",
  "If happiness had a face, it would look a little like yours. 😊",
  "I may not always find the perfect words, but I hope you know how much I appreciate you. 💌",
  "Your eyes carry a universe of beauty that words can barely describe. 🌌",
  "You are one of the best things that ever happened in this world. 🌷",
  "Thank you for existing and making this world a more beautiful place. 🌎",
  "The way you care for others is one of the most beautiful things about you. 💝",
  "Your laughter is the sweetest melody I've ever heard. 🎶",
  "You carry grace and light wherever you go. 🌙",
  "There is something absolutely magical about the way you see the world. 🔮",
  "Your presence is a gift not everyone deserves but everyone needs. 🎁",
  "You are strong in all the ways that matter most. 💪🌸",
  "Every little thing you do has so much love in it. 💗",
  "Your heart is a garden where kindness blooms endlessly. 🌺",
  "You deserve to be loved in the most beautiful and gentle way possible. 🕊️",
  "There is a softness in you that makes the whole world feel safer. 🤍",
  "You are someone's reason to smile without even trying. 😌💕",
  "The world is undeniably better because you're in it. 🌍✨",
  "Your warmth reaches people even before your words do. 🌻",
  "You are rare — and rare things are always precious. 💎",
  "Everything about you — your voice, your spirit, your glow — is unforgettable. 🌠",
  "You inspire people to be better just by being yourself. 🌈",
  "In a world full of noise, your kindness is music. 🎵",
  "Your beauty is not just what people see, it's what they feel in your presence. 🌷",
  "You are loved more than you know, more than words can say. 💞",
  "And in case no one told you today — you are absolutely wonderful. 🌟💌"
];

/** 10 compliment cards */
const COMPLIMENTS = [
  { emoji: '🌸', label: 'Beautiful'     },
  { emoji: '🌟', label: 'Cute'          },
  { emoji: '🕊️', label: 'Kind'          },
  { emoji: '🌷', label: 'Lovely'        },
  { emoji: '📚', label: 'Smart'         },
  { emoji: '✨', label: 'Amazing'       },
  { emoji: '💎', label: 'Gorgeous'      },
  { emoji: '💖', label: 'Precious'      },
  { emoji: '🌈', label: 'Wonderful'     },
  { emoji: '🔑', label: 'Irreplaceable' },
];

/** 50 reasons you're amazing */
const REASONS = [
  "Your smile lights up every room you enter",
  "You never fail to make someone feel seen",
  "Your laugh is genuinely contagious",
  "You have an incredible sense of empathy",
  "You always find the silver lining",
  "Your creativity knows no bounds",
  "You make people feel comfortable instantly",
  "Your kindness is effortless and real",
  "You remember the little things that matter",
  "You give the best advice, always",
  "Your resilience is quietly inspiring",
  "You choose love over anger, always",
  "You have a heart big enough for everyone",
  "You make hard days feel survivable",
  "Your taste in everything is impeccable",
  "You stand up for what's right",
  "Your dedication to the people you love is fierce",
  "You make ordinary days feel special",
  "You are curious and always learning",
  "Your inner glow is brighter than any star",
  "You have a unique and irreplaceable spirit",
  "You never stop trying, no matter what",
  "Your voice carries warmth in every word",
  "You see beauty in the smallest things",
  "You are unapologetically yourself, and that's rare",
  "You inspire others without even realizing it",
  "Your presence calms every storm",
  "You love deeply and genuinely",
  "You make friendship feel like home",
  "Your patience is something to admire",
  "You celebrate other people's wins sincerely",
  "You know how to listen, truly listen",
  "You carry grace under pressure",
  "Your thoughtfulness never goes unnoticed",
  "You have the most wonderful eyes",
  "You bring out the best in people",
  "Your courage is quiet but powerful",
  "You always show up when it counts",
  "You have a rare combination of strength and softness",
  "Your honesty is a gift in itself",
  "You make the world warmer just by being in it",
  "You dream big and believe in others' dreams too",
  "You are someone's favorite person without trying",
  "Your energy is magnetic and uplifting",
  "You turn problems into possibilities",
  "You have a way of making people feel loved",
  "You are living proof that good people exist",
  "Your story is still being written, and it's beautiful",
  "You matter more than words can ever say",
  "You are, simply, one of a kind ❤️",
];

/** Slideshow content (emoji + caption) */
const SLIDES = [
  { emoji: '🐶', caption: 'Little fluff balls make everything better' },
  { emoji: '🐱', caption: 'Soft, cozy, and oh-so-cute' },
  { emoji: '🐾', caption: 'Tiny paws, giant hearts' },
  { emoji: '🐶💛', caption: 'Golden Retriever energy: pure joy' },
  { emoji: '🐱💤', caption: 'Sleeping kittens = ultimate peace' },
  { emoji: '❤️🐾', caption: 'Love shapes are everywhere' },
  { emoji: '🐶🐱', caption: 'Best friends come in all forms' },
  { emoji: '🌸', caption: 'Soft things for a soft heart' },
];

/** Gallery polaroids */
const GALLERY = [
  { emoji: '🐶', label: 'Fluffy golden pup', rot: '-3deg' },
  { emoji: '🐱', label: 'Sleepy kitten',      rot:  '2deg' },
  { emoji: '🐾', label: 'Heart paws',          rot: '-1deg' },
  { emoji: '🦮', label: 'Golden Retriever',    rot:  '3deg' },
  { emoji: '😺', label: 'Fluffy cat',          rot: '-4deg' },
  { emoji: '🐶❤️', label: 'Puppy love',        rot:  '2deg' },
  { emoji: '🐈', label: 'Tiny tabby',          rot: '-2deg' },
  { emoji: '🐕', label: 'Good boy',            rot:  '4deg' },
];

/** Memory lane timeline */
const MEMORIES = [
  { date: 'Once upon a time…',       title: 'The Day I First Noticed You',     desc: 'Something in the air shifted. The world got a little brighter.' },
  { date: 'A little later…',         title: 'Our First Real Conversation',      desc: 'You talked and I completely forgot how time worked.' },
  { date: 'Somewhere in between…',   title: 'The Moment I Realized',            desc: 'That having you around made everything feel lighter.' },
  { date: 'On a quiet afternoon…',   title: 'You Made Me Laugh',                desc: 'And I thought — I could listen to that laugh forever.' },
  { date: 'Every single day…',       title: 'You Show Up',                      desc: 'With kindness, with warmth, and with that unmistakable glow.' },
  { date: 'Right now, today…',       title: 'Im Grateful',                     desc: 'For every small moment, every kind word, every smile you share.' },
];

// ══════════════════════════════════════════════════════════
//  PIN LOCK
// ══════════════════════════════════════════════════════════

let pinValue = '';

/**
 * Update the PIN dot indicators
 */
function updateDots() {
  [1, 2, 3].forEach((i) => {
    const dot = document.getElementById(`d${i}`);
    dot.classList.toggle('filled', pinValue.length >= i);
  });
}

/**
 * Handle a keypad button press
 */
function handleKey(btn) {
  const num    = btn.dataset.num;
  const action = btn.dataset.action;

  if (num !== undefined && pinValue.length < 3) {
    pinValue += num;
    updateDots();
    // Animate pressed key
    btn.style.transform = 'scale(0.9)';
    setTimeout(() => (btn.style.transform = ''), 120);

    if (pinValue.length === 3) {
      setTimeout(checkPin, 300);
    }
  }

  if (action === 'clear') {
    pinValue = '';
    updateDots();
    document.getElementById('pinError').textContent = '';
  }

  if (action === 'submit' && pinValue.length === 3) {
    checkPin();
  }
}

/**
 * Validate entered PIN
 */
function checkPin() {
  if (pinValue === CORRECT_PIN) {
    document.getElementById('pinError').textContent = '';
    transitionToEnvelope();
  } else {
    const err = document.getElementById('pinError');
    err.textContent = 'Oops! Wrong PIN, my love. Try again ❤️';
    // Shake the card
    const card = document.querySelector('.lock-card');
    card.style.animation = 'none';
    card.style.transform = 'translateX(-6px)';
    setTimeout(() => {
      card.style.transform = 'translateX(6px)';
      setTimeout(() => {
        card.style.transform = '';
        card.style.animation = '';
      }, 100);
    }, 100);
    pinValue = '';
    updateDots();
  }
}

// ══════════════════════════════════════════════════════════
//  SCREEN TRANSITIONS
// ══════════════════════════════════════════════════════════

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    // Scroll to top for main content
    if (id === 'mainContent') window.scrollTo(0, 0);
  }
}

/** Unlock → envelope screen with heart burst */
function transitionToEnvelope() {
  burstHearts(document.getElementById('lockScreen'));
  setTimeout(() => {
    showScreen('envelopeScreen');
    document.getElementById('floatControls').classList.add('visible');
  }, 800);
}

/** Envelope → main content */
function transitionToMain() {
  burstHearts(document.getElementById('envelopeScreen'));
  setTimeout(() => {
    showScreen('mainContent');
    initMainContent();
  }, 700);
}

// ══════════════════════════════════════════════════════════
//  ENVELOPE ANIMATION
// ══════════════════════════════════════════════════════════

let envelopeOpened = false;

document.getElementById('openEnvBtn').addEventListener('click', () => {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const env = document.getElementById('envelope');
  env.classList.add('open');

  // After animation completes, go to main
  setTimeout(transitionToMain, 1800);
});

// ══════════════════════════════════════════════════════════
//  MAIN CONTENT — BUILD
// ══════════════════════════════════════════════════════════

let mainInitialized = false;

function initMainContent() {
  if (mainInitialized) return;
  mainInitialized = true;

  buildHeroSparkles();
  buildMessages();
  buildComplimentCards();
  buildReasons();
  buildGallery();
  buildSlideshow();
  buildTimeline();
  buildEndHearts();
}

/** Sparkles in the hero section */
function buildHeroSparkles() {
  const container = document.getElementById('heroSparkles');
  const sparkles  = ['✦', '✧', '★', '✩', '🌸', '💫'];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.textContent = sparkles[i % sparkles.length];
    s.style.left = `${Math.random() * 100}%`;
    s.style.top  = `${Math.random() * 100}%`;
    s.style.animationDelay    = `${Math.random() * 3}s`;
    s.style.animationDuration = `${2 + Math.random() * 2}s`;
    s.style.fontSize = `${0.8 + Math.random() * 0.8}rem`;
    container.appendChild(s);
  }
}

/** Type messages one by one with staggered animation */
function buildMessages() {
  const body = document.getElementById('letterBody');
  MESSAGES.forEach((msg, i) => {
    const div = document.createElement('div');
    div.className = 'message-line';
    div.textContent = msg;
    div.style.animationDelay = `${0.3 + i * 0.4}s`;
    body.appendChild(div);
  });
}

/** Compliment floating cards */
function buildComplimentCards() {
  const grid = document.getElementById('complimentCards');
  COMPLIMENTS.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'comp-card';
    card.style.setProperty('--delay', `${i * 0.3}s`);
    card.innerHTML = `<div class="card-emoji">${c.emoji}</div>
                      <div class="card-label">${c.label}</div>`;
    grid.appendChild(card);
  });
}

/** 50 reasons grid */
function buildReasons() {
  const grid = document.getElementById('reasonsGrid');
  REASONS.forEach((r, i) => {
    const item = document.createElement('div');
    item.className = 'reason-item';
    item.innerHTML = `<span class="reason-num">${String(i + 1).padStart(2, '0')}</span>
                      <span>${r}</span>`;
    grid.appendChild(item);
  });
}

/** Polaroid gallery */
function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  GALLERY.forEach((g, i) => {
    const pol = document.createElement('div');
    pol.className = 'polaroid';
    pol.style.setProperty('--rot', g.rot);
    pol.style.setProperty('--delay', `${i * 0.4}s`);
    pol.innerHTML = `
      <div style="width:100%;height:160px;display:flex;align-items:center;
                  justify-content:center;font-size:4.5rem;background:
                  linear-gradient(135deg,#fff0fa,#fce7f3);border-radius:2px;">
        ${g.emoji}
      </div>
      <div class="polaroid-label">${g.label}</div>`;
    grid.appendChild(pol);
  });
}

// ── Slideshow ──
let slideIdx = 0;
let slideTimer;

function buildSlideshow() {
  const container = document.getElementById('slideshow');
  const dotsEl    = document.getElementById('slideDots');

  SLIDES.forEach((s, i) => {
    // Slide
    const slide = document.createElement('div');
    slide.className = 'slide' + (i === 0 ? ' active' : '');
    slide.innerHTML = `<span>${s.emoji}</span>
                       <div class="slide-caption">${s.caption}</div>`;
    container.appendChild(slide);

    // Dot
    const dot = document.createElement('div');
    dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => gotoSlide(i));
    dotsEl.appendChild(dot);
  });

  startSlideTimer();

  document.getElementById('slidePrev').addEventListener('click', () => {
    gotoSlide((slideIdx - 1 + SLIDES.length) % SLIDES.length);
    restartSlideTimer();
  });
  document.getElementById('slideNext').addEventListener('click', () => {
    gotoSlide((slideIdx + 1) % SLIDES.length);
    restartSlideTimer();
  });
}

function gotoSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.slide-dot');
  slides[slideIdx].classList.remove('active');
  dots[slideIdx].classList.remove('active');
  slideIdx = idx;
  slides[slideIdx].classList.add('active');
  dots[slideIdx].classList.add('active');
}

function startSlideTimer()   { slideTimer = setInterval(() => gotoSlide((slideIdx + 1) % SLIDES.length), 3500); }
function restartSlideTimer() { clearInterval(slideTimer); startSlideTimer(); }

/** Memory Lane timeline */
function buildTimeline() {
  const tl = document.getElementById('timeline');
  MEMORIES.forEach((m) => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `<div class="tl-date">${m.date}</div>
                      <div class="tl-title">${m.title}</div>
                      <div class="tl-desc">${m.desc}</div>`;
    tl.appendChild(item);
  });
}

/** End section floating hearts */
function buildEndHearts() {
  const container = document.getElementById('endHearts');
  ['❤️', '💕', '💖', '💗', '💝', '🌸', '✨', '💞'].forEach((h, i) => {
    const el = document.createElement('span');
    el.className = 'end-h';
    el.textContent = h;
    el.style.setProperty('--d', `${i * 0.3}s`);
    container.appendChild(el);
  });
}

// ══════════════════════════════════════════════════════════
//  BACKGROUND CANVAS (stars + floating hearts + roses)
// ══════════════════════════════════════════════════════════

const bgCanvas = document.getElementById('bgCanvas');
const bgCtx    = bgCanvas.getContext('2d');
let   bgParticles = [];

function resizeBgCanvas() {
  bgCanvas.width  = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}

class BgParticle {
  constructor() { this.reset(); }
  reset() {
    this.x    = Math.random() * bgCanvas.width;
    this.y    = Math.random() * bgCanvas.height;
    this.type = Math.random() < 0.6 ? 'star' : (Math.random() < 0.6 ? 'heart' : 'rose');
    this.size = this.type === 'star' ? 1 + Math.random() * 2 : 10 + Math.random() * 14;
    this.vy   = -0.3 - Math.random() * 0.5;
    this.vx   = (Math.random() - 0.5) * 0.3;
    this.alpha= 0.3 + Math.random() * 0.6;
    this.twinkle = Math.random() * Math.PI * 2;
  }
  update() {
    this.y += this.vy;
    this.x += this.vx;
    this.twinkle += 0.05;
    if (this.y < -30) this.reset();
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha * (0.7 + 0.3 * Math.sin(this.twinkle));
    if (this.type === 'star') {
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--gold').trim() || '#FDE68A';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.type === 'heart') {
      ctx.font = `${this.size}px serif`;
      ctx.fillText('❤️', this.x, this.y);
    } else {
      ctx.font = `${this.size}px serif`;
      ctx.fillText('🌹', this.x, this.y);
    }
    ctx.restore();
  }
}

function initBgParticles() {
  bgParticles = [];
  for (let i = 0; i < 80; i++) bgParticles.push(new BgParticle());
}

function animateBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgParticles.forEach((p) => { p.update(); p.draw(bgCtx); });
  requestAnimationFrame(animateBg);
}

// ══════════════════════════════════════════════════════════
//  MOUSE TRAIL HEARTS
// ══════════════════════════════════════════════════════════

const trailContainer = document.getElementById('mouseTrail');
const TRAIL_HEARTS   = ['❤️', '💕', '💖', '✨', '🌸'];
let   lastTrail = 0;

document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastTrail < 80) return;
  lastTrail = now;

  const el = document.createElement('div');
  el.className = 'trail-heart';
  el.textContent = TRAIL_HEARTS[Math.floor(Math.random() * TRAIL_HEARTS.length)];
  el.style.left = `${e.clientX}px`;
  el.style.top  = `${e.clientY}px`;
  el.style.fontSize = `${0.8 + Math.random() * 0.7}rem`;
  trailContainer.appendChild(el);
  setTimeout(() => el.remove(), 1200);
});

// ══════════════════════════════════════════════════════════
//  BURST HEARTS (transition effect)
// ══════════════════════════════════════════════════════════

function burstHearts(container) {
  for (let i = 0; i < 20; i++) {
    const h = document.createElement('div');
    h.textContent = ['❤️', '💕', '💖', '✨'][Math.floor(Math.random() * 4)];
    h.style.cssText = `
      position:fixed;
      left:${20 + Math.random() * 60}%;
      top:${20 + Math.random() * 60}%;
      font-size:${1 + Math.random() * 1.5}rem;
      pointer-events:none;
      z-index:9999;
      animation:trailFade ${0.8 + Math.random() * 0.8}s ease forwards;
    `;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1600);
  }
}

// ══════════════════════════════════════════════════════════
//  SURPRISE BUTTON + FIREWORKS + CONFETTI
// ══════════════════════════════════════════════════════════

document.getElementById('surpriseBtn').addEventListener('click', () => {
  const overlay = document.getElementById('surpriseOverlay');
  overlay.classList.remove('hidden');
  launchConfetti();
  startFireworks();
});

document.getElementById('surpriseClose').addEventListener('click', () => {
  document.getElementById('surpriseOverlay').classList.add('hidden');
  stopFireworks();
  clearConfetti();
});

/* ── Confetti ── */
function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#F9A8D4','#C084FC','#FDE68A','#EC4899','#A855F7','#FCD34D','#fff'];
  for (let i = 0; i < 120; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width  = `${6 + Math.random() * 8}px`;
    p.style.height = `${6 + Math.random() * 8}px`;
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    p.style.animationDuration = `${1.5 + Math.random() * 2.5}s`;
    p.style.animationDelay   = `${Math.random() * 0.8}s`;
    container.appendChild(p);
    setTimeout(() => p.remove(), 4000);
  }
}
function clearConfetti() {
  document.getElementById('confettiContainer').innerHTML = '';
}

/* ── Fireworks ── */
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx    = fwCanvas.getContext('2d');
let   fwParticles = [];
let   fwRunning   = false;
let   fwRaf;

class Firework {
  constructor() {
    const cx = fwCanvas.width  * (0.2 + Math.random() * 0.6);
    const cy = fwCanvas.height * (0.1 + Math.random() * 0.5);
    const count = 40 + Math.floor(Math.random() * 30);
    const color = `hsl(${Math.random() * 360},90%,70%)`;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = 3 + Math.random() * 4;
      fwParticles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
        size: 2 + Math.random() * 2,
      });
    }
  }
}

function startFireworks() {
  fwCanvas.width  = window.innerWidth;
  fwCanvas.height = window.innerHeight;
  fwRunning = true;
  fwParticles = [];

  // Launch several bursts
  for (let i = 0; i < 5; i++) setTimeout(() => new Firework(), i * 300);
  // Keep launching
  const launcher = setInterval(() => {
    if (!fwRunning) { clearInterval(launcher); return; }
    new Firework();
  }, 600);

  function loop() {
    if (!fwRunning) return;
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    fwParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1; // gravity
      p.alpha -= 0.018;
      fwCtx.globalAlpha = Math.max(0, p.alpha);
      fwCtx.fillStyle   = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
    });
    fwParticles = fwParticles.filter((p) => p.alpha > 0);
    fwRaf = requestAnimationFrame(loop);
  }
  loop();
}

function stopFireworks() {
  fwRunning = false;
  cancelAnimationFrame(fwRaf);
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwParticles = [];
}

// ══════════════════════════════════════════════════════════
//  DARK / LIGHT TOGGLE
// ══════════════════════════════════════════════════════════

const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

// ══════════════════════════════════════════════════════════
//  BACKGROUND MUSIC TOGGLE
// ══════════════════════════════════════════════════════════

const music    = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let   musicOn  = false;

musicBtn.addEventListener('click', () => {
  if (musicOn) {
    music.pause();
    musicBtn.textContent = '🎵';
  } else {
    music.volume = 0.25;
    music.play().catch(() => {});
    musicBtn.textContent = '🔇';
  }
  musicOn = !musicOn;
});

// ══════════════════════════════════════════════════════════
//  KEYPAD EVENT BINDING
// ══════════════════════════════════════════════════════════

document.querySelectorAll('.key').forEach((btn) => {
  btn.addEventListener('click', () => handleKey(btn));
});

// Also support hardware keyboard on PIN screen
document.addEventListener('keydown', (e) => {
  if (!document.getElementById('lockScreen').classList.contains('active')) return;
  if (/^[0-9]$/.test(e.key)) {
    const fakeBtn = { dataset: { num: e.key } };
    handleKey(fakeBtn);
  }
  if (e.key === 'Backspace') {
    const fakeBtn = { dataset: { action: 'clear' } };
    handleKey(fakeBtn);
  }
  if (e.key === 'Enter') {
    const fakeBtn = { dataset: { action: 'submit' } };
    handleKey(fakeBtn);
  }
});

// ══════════════════════════════════════════════════════════
//  INIT
// ══════════════════════════════════════════════════════════

window.addEventListener('resize', () => {
  resizeBgCanvas();
  if (fwRunning) {
    fwCanvas.width  = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
});

resizeBgCanvas();
initBgParticles();
animateBg();

// Start on lock screen
showScreen('lockScreen');