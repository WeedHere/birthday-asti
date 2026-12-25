'use strict';

/* =========================================================
   CONFIG: SEMUA YANG PERLU KAMU EDIT ADA DI SINI
   ========================================================= */
const CONFIG = {
  // Volume musik, 0 sampai 1. File lagunya: assets/music/birthday.mp3
  musicVolume: 0.5,

  // Bagian 2: kalimat yang muncul setiap kali tombol NO kabur
  noMessages: [
    'Eits, nggak boleh pilih ini!',
    'Yakin nih? Coba pikir lagi.',
    'Hmmm, salah tombol kayaknya.',
    'Aku tahu kamu sebenarnya mau YES.',
    'Tombolnya aja nggak setuju, lho.',
    'Masih usaha juga? Gigih banget.',
    'Dikejar terus, tombolnya capek.',
    'Udah, YES aja. Dia nungguin dari tadi.',
  ],
  yesMessage: 'YUP! Jawabannya kamu, Cayangg! Jangan GR dulu, tapi emang iya. 😭❤️',

  // Bagian 3: teks setelah lilin padam
  cakeTitle: 'Happy Birthday, Cayangg Asti!',
  cakeText: 'Semoga yang tadi kamu minta pelan-pelan jadi nyata.',

  // Bagian 4: foto. Taruh file di assets/images/ dengan nama yang sama,
  // lalu ganti caption sesuai ceritanya.
  photos: [
    { file: 'cover.jpg',  caption: 'Halaman pertama dari cerita kita' },
    { file: 'photo1.jpg', caption: 'Senyum yang bikin aku lupa mau ngomong apa' },
    { file: 'photo2.jpg', caption: 'Gemesnya nggak pakai izin' },
    { file: 'photo3.jpg', caption: 'Hari biasa yang jadi istimewa' },
    { file: 'photo4.jpg', caption: 'Mau lagi yang kayak gini' },
    { file: 'final.jpg',  caption: 'Dan masih banyak halaman berikutnya' },
  ],
  placeholderText: 'Fotonya menyusul, ya',

  // Bagian 5: kuis. "untuk" menentukan hasil akhir: 'asti', 'dimas', atau 'berdua'.
  quiz: {
    questions: [
      {
        text: 'Siapa yang paling sering ngambek?',
        options: [
          { text: 'Asti, tapi ngambeknya lucu', untuk: 'asti', reply: 'Lucu sih, tapi Dimas tetap deg-degan.' },
          { text: 'Dimas, diam-diam', untuk: 'dimas', reply: 'Ketahuan juga akhirnya.' },
          { text: 'Gantian, sesuai jadwal', untuk: 'berdua', reply: 'Adil dan terorganisir.' },
        ],
      },
      {
        text: 'Siapa yang paling manja?',
        options: [
          { text: 'Aku dong, kan lagi ulang tahun', untuk: 'asti', reply: 'Hari ini sah. Besok juga boleh.' },
          { text: 'Dimas, cuma gengsi ngaku', untuk: 'dimas', reply: 'Tolong jangan disebar ya.' },
          { text: 'Dua-duanya, nggak ada yang waras', untuk: 'berdua', reply: 'Makanya cocok.' },
        ],
      },
      {
        text: 'Siapa yang paling sering bilang kangen?',
        options: [
          { text: 'Asti, walau baru ketemu', untuk: 'asti', reply: 'Terus bilang ya, Dimas suka dengarnya.' },
          { text: 'Dimas, tiap lima menit', untuk: 'dimas', reply: 'Lima menit itu lama, tahu.' },
          { text: 'Barengan, terus ketawa sendiri', untuk: 'berdua', reply: 'Kangennya sinkron.' },
        ],
      },
      {
        text: 'Siapa yang paling susah disuruh tidur?',
        options: [
          { text: 'Asti, "bentar lagi" terus', untuk: 'asti', reply: 'Bentar laginya sampai jam berapa?' },
          { text: 'Dimas, sok kuat begadang', untuk: 'dimas', reply: 'Besoknya ngantuk, pura-pura nggak.' },
          { text: 'Berdua, saling nyuruh tapi sama-sama melek', untuk: 'berdua', reply: 'Tim "kamu duluan deh".' },
        ],
      },
      {
        text: 'Siapa yang paling beruntung punya pasangan seperti ini?',
        options: [
          { text: 'Dimas, jelas banget', untuk: 'dimas', reply: 'Setuju seratus persen.' },
          { text: 'Aku, tapi jangan bilang Dimas', untuk: 'asti', reply: 'Telat, Dimas sudah senyum-senyum.' },
          { text: 'Kita berdua', untuk: 'berdua', reply: 'Jawaban paling manis hari ini.' },
        ],
      },
    ],
    results: {
      asti:   { title: 'Kamu pemeran utamanya', text: 'Ngambeknya, manjanya, kangennya, semuanya kamu. Dan Dimas nggak mau menukar satu pun dari itu dengan apa pun.' },
      dimas:  { title: 'Dimas ketahuan', text: 'Ternyata Dimas yang paling banyak tingkah. Terima kasih ya sudah sabar dan tetap memilih dia setiap hari.' },
      berdua: { title: 'Memang sepaket', text: 'Hampir semuanya kalian lakukan berdua. Mungkin memang begitu caranya dua orang jadi rumah untuk satu sama lain.' },
    },
  },

  // Bagian 6: isi surat. Baris kosong = paragraf baru.
  letterSpeed: 34, // milidetik per huruf, makin kecil makin cepat
  letter: `Happy birthday, Asti Nurbayanti.

Hari ini adalah hari spesial karena seseorang yang sangat berarti buat aku bertambah usia.

Terima kasih sudah hadir dalam hidup Dimas. Aku mungkin nggak selalu sempurna, tapi aku ingin terus belajar menjadi seseorang yang bisa membuat kamu bahagia.

Semoga semua hal baik selalu datang ke hidup kamu.

I love you, Cayangg. ❤️`,

  // Bagian 7: kupon. icon: heart, date, treat, kiss, atau star
  coupons: [
    { icon: 'heart', title: 'Unlimited hugs', text: 'Peluk kapan saja, tanpa antre.', claimed: 'Peluknya aktif seumur hidup. Tinggal rentangkan tangan.' },
    { icon: 'date',  title: 'One special date', text: 'Satu hari penuh, kamu yang pilih tempatnya.', claimed: 'Pilih tanggalnya, Dimas yang urus sisanya. Dandan yang cantik, eh, sudah dari sananya.' },
    { icon: 'treat', title: 'One free treat', text: 'Jajan apa pun yang lagi kamu pengin.', claimed: 'Jajan apa aja, Dimas yang bayar. Nambah? Boleh, pura-pura nggak lihat.' },
    { icon: 'kiss',  title: 'Unlimited kisses', text: 'Stok aman, nggak bakal habis.', claimed: 'Cup! Yang ini baru pembukaan, sisanya diantar langsung.' },
    { icon: 'star',  title: 'Your wish is my command', text: 'Satu permintaan, langsung dikerjakan.', claimed: 'Siap, Tuan Putri! Sebutkan satu permintaan, Dimas nggak boleh nolak.' },
  ],
};

/* =========================================================
   ALAT BANTU
   ========================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const random = (min, max) => min + Math.random() * (max - min);

/** Membuat elemen: el('p', { class: 'x', text: 'halo' }, anak1, anak2) */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'text') node.textContent = value;
    else if (key === 'on') for (const [type, fn] of Object.entries(value)) node.addEventListener(type, fn);
    else node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function svgUse(id, className) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', `#${id}`);
  svg.append(use);
  return svg;
}

const toast = (() => {
  let timer;
  const show = (message) => {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(show.hide, 3000);
  };
  show.hide = () => $('#toast').classList.remove('is-on');
  return show;
})();

/* =========================================================
   PROGRES (localStorage)
   ========================================================= */
const Store = (() => {
  const KEY = 'birthday-cayangg-asti';
  const defaults = { step: 0, opened: false, saidYes: false, candlesOut: false, answers: [], claimed: [], musicOff: false };
  let state = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === 'object') state = { ...defaults, ...saved };
  } catch { /* penyimpanan diblokir: website tetap jalan tanpa simpan progres */ }

  // Buang data yang rusak atau tidak cocok lagi dengan CONFIG
  const list = (value) => (Array.isArray(value) ? value : []);
  const { questions } = CONFIG.quiz;
  const firstInvalid = list(state.answers).findIndex((choice, i) => !questions[i]?.options[choice]);
  state.answers = firstInvalid < 0 ? list(state.answers) : state.answers.slice(0, firstInvalid);
  state.claimed = [...new Set(list(state.claimed))].filter((i) => Number.isInteger(i) && CONFIG.coupons[i]);

  return {
    get: (key) => state[key],
    set(key, value) {
      state[key] = value;
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* abaikan */ }
    },
    clear() {
      try { localStorage.removeItem(KEY); } catch { /* abaikan */ }
    },
  };
})();

/* =========================================================
   LANGIT: hati, bintang, dan confetti dalam satu canvas
   ========================================================= */
const Sky = (() => {
  const canvas = $('#sky');
  const ctx = canvas.getContext('2d');
  const COLORS = ['#f4b9c5', '#d98797', '#b04d62', '#f8dc93', '#fffdfb'];
  const HEART = new Path2D('M0 -3C-2 -8 -10 -8 -10 -1C-10 4 -4 7 0 11C4 7 10 4 10 -1C10 -8 2 -8 0 -3Z');
  const STAR = new Path2D('M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10Z');
  let particles = [];
  let ambient = null;       // { every, kinds }
  let untilSpawn = 0;
  let last = 0;
  let frame = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function add(kind, props) {
    particles.push({
      kind, x: 0, y: 0, vx: 0, vy: 0, gravity: 0, size: 1, age: 0, life: 5, alpha: 1,
      angle: random(-0.3, 0.3), spin: 0, sway: random(0, 6),
      color: COLORS[Math.floor(random(0, COLORS.length))], ...props,
    });
  }

  function spawnAmbient() {
    const kind = ambient.kinds[Math.floor(random(0, ambient.kinds.length))];
    if (kind === 'star') {
      add('star', { ambient: true, x: random(0, innerWidth), y: random(60, innerHeight), size: random(0.4, 0.9), life: 2.4, color: '#f8dc93', alpha: 0.9 });
    } else {
      add('heart', { ambient: true, x: random(0, innerWidth), y: innerHeight + 20, vy: random(-55, -30), size: random(0.5, 1.2), life: 16, alpha: 0.5, color: COLORS[Math.floor(random(0, 2))] });
    }
  }

  function draw(p) {
    // Muncul dan menghilang dengan halus
    const fade = Math.min(1, p.age / 0.25, (p.life - p.age) / 0.7);
    ctx.save();
    ctx.globalAlpha = Math.max(0, fade) * p.alpha;
    ctx.translate(p.x + (p.gravity ? 0 : Math.sin(p.age * 1.3 + p.sway) * 14), p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.scale(p.size, p.size);
    if (p.kind === 'confetti') {
      ctx.scale(1, Math.cos(p.age * 7 + p.sway));
      ctx.fillRect(-5, -3, 10, 6);
    } else {
      ctx.fill(p.kind === 'star' ? STAR : HEART);
    }
    ctx.restore();
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (ambient && (untilSpawn -= dt) <= 0) {
      untilSpawn = ambient.every;
      spawnAmbient();
    }
    particles = particles.filter((p) => p.age < p.life && p.y > -40 && p.y < innerHeight + 60);
    for (const p of particles) {
      p.age += dt;
      p.vy += p.gravity * dt;
      if (p.gravity) p.vx *= 1 - 0.9 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.angle += p.spin * dt;
      draw(p);
    }
    // Hiasan latar tetap di belakang teks; hanya semburan yang tampil di depan
    canvas.classList.toggle('is-front', particles.some((p) => !p.ambient));
    frame = ambient || particles.length ? requestAnimationFrame(tick) : 0;
  }

  function start() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  resize();
  addEventListener('resize', resize);

  return {
    /** Hiasan pelan di latar. every = jeda detik antar-partikel */
    setAmbient(options) {
      ambient = reducedMotion.matches ? null : options;
      if (ambient) start();
    },
    /** Hapus sisa semburan saat pindah bagian */
    clearBursts() { particles = particles.filter((p) => p.ambient); },
    /** Semburan dari tengah sebuah elemen */
    burst(target, { kinds = ['heart'], count = 24, power = 340 } = {}) {
      if (reducedMotion.matches) return;
      const box = target.getBoundingClientRect();
      for (let i = 0; i < count; i++) {
        const angle = random(-Math.PI * 0.95, -Math.PI * 0.05);
        const speed = random(0.35, 1) * power;
        add(kinds[i % kinds.length], {
          x: box.left + box.width / 2, y: box.top + box.height / 2,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          gravity: 420, spin: random(-4, 4), size: random(0.6, 1.3), life: random(1.8, 3.2),
        });
      }
      start();
    },
    /** Hujan confetti dari atas layar */
    rain(count = 110) {
      if (reducedMotion.matches) return;
      for (let i = 0; i < count; i++) {
        add(i % 6 === 0 ? 'heart' : 'confetti', {
          x: random(0, innerWidth), y: random(-38, 0), vx: random(-40, 40), vy: random(20, 260),
          gravity: 55, spin: random(-3, 3), size: random(0.7, 1.3), life: random(4, 7),
        });
      }
      start();
    },
  };
})();

/* =========================================================
   MUSIK: hanya mulai setelah ada klik dari pengguna
   ========================================================= */
const Music = (() => {
  const audio = $('#music');
  const button = $('#btn-music');

  function render() {
    const on = !audio.paused;
    const label = on ? 'Jeda musik' : 'Putar musik';
    button.setAttribute('aria-pressed', on);
    button.setAttribute('aria-label', label);
    button.title = label;
    $('use', button).setAttribute('href', on ? '#i-pause' : '#i-music');
  }

  async function play({ quiet = false } = {}) {
    audio.volume = CONFIG.musicVolume;
    try {
      await audio.play();
    } catch (error) {
      if (!quiet && error.name !== 'AbortError') toast('Musiknya belum bisa diputar.');
    }
  }

  return {
    init() {
      audio.addEventListener('play', render);
      audio.addEventListener('pause', render);
      button.addEventListener('click', () => {
        const turnOn = audio.paused;
        Store.set('musicOff', !turnOn);
        if (turnOn) play(); else audio.pause();
      });
      // Kunjungan yang dilanjutkan: musik menyala lagi pada ketukan pertama
      document.addEventListener('click', () => { if (Store.get('opened')) this.playUnlessOff(); }, { once: true });
    },
    /** Putar, kecuali pengguna pernah menekan jeda */
    playUnlessOff() {
      if (audio.paused && !Store.get('musicOff')) play({ quiet: true });
    },
  };
})();

/* =========================================================
   FOTO: kalau file belum ada, tampilkan placeholder
   ========================================================= */
function createPhoto({ file, caption }) {
  const image = el('img', { alt: caption, decoding: 'async' });
  image.addEventListener('error', () => {
    image.replaceWith(el('div', { class: 'placeholder' },
      svgUse('bow', 'bow'), el('span', { text: CONFIG.placeholderText })));
  }, { once: true });
  image.src = `assets/images/${file}`;
  return image;
}

/* =========================================================
   DIALOG: tutup lewat tombol, klik di luar, atau Esc
   ========================================================= */
function initDialogs() {
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', (event) => {
      const box = dialog.getBoundingClientRect();
      const outside = event.target === dialog && (event.clientX < box.left || event.clientX > box.right
        || event.clientY < box.top || event.clientY > box.bottom);
      if (outside || event.target.closest('[data-close]')) dialog.close();
    });
  }
  $('#btn-reset').addEventListener('click', () => $('#reset-dialog').showModal());
  $('#btn-reset-yes').addEventListener('click', () => {
    Store.clear();
    location.reload();
  });
}

/* =========================================================
   BAGIAN-BAGIAN
   Setiap bagian: init() sekali di awal, enter()/leave() opsional.
   ========================================================= */

/* ---------- 1. Amplop pembuka ---------- */
const Welcome = {
  id: 's-welcome',
  openedAt: -Infinity,
  init() {
    $('#btn-open').addEventListener('click', () => {
      if (!Store.get('opened')) this.open();
      // Klik ganda tidak boleh melewati animasi amplop
      else if (reducedMotion.matches || performance.now() - this.openedAt > 1000) Nav.next();
    });
    $('#env-welcome').addEventListener('click', () => { if (!Store.get('opened')) this.open(); });
    if (Store.get('opened')) this.render();
  },
  open() {
    Store.set('opened', true);
    this.openedAt = performance.now();
    this.render();
    Music.playUnlessOff();
    Sky.burst($('#env-welcome'), { kinds: ['heart', 'heart', 'star'], count: 30 });
    Nav.render();
  },
  render() {
    $('#welcome').classList.add('is-open');
    $('#env-welcome').classList.add('is-open');
    $('#welcome-hint').textContent = 'Masih ada tujuh kejutan lagi di dalam.';
    $('#btn-open').textContent = 'Masuk, yuk';
  },
};

/* ---------- 2. YES / NO ---------- */
const Ask = {
  id: 's-ask',
  attempts: 0,
  lastDodge: 0,
  init() {
    const no = $('#btn-no');
    // Sentuhan & klik mouse
    no.addEventListener('pointerdown', (event) => { event.preventDefault(); this.dodge(event); });
    // Keyboard (Enter/Spasi) menghasilkan click dengan detail 0
    no.addEventListener('click', (event) => { if (event.detail === 0) this.dodge(); });
    // Mouse yang mendekat
    $('#stage').addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse' && !Store.get('saidYes') && Nav.current() === this && this.isNear(event, 46)) this.dodge(event);
    });
    addEventListener('resize', () => this.goHome());
    $('#btn-yes').addEventListener('click', () => {
      Store.set('saidYes', true);
      this.render();
      Sky.burst($('#btn-yes'), { count: 40, power: 460 });
      Nav.render();
    });
    if (Store.get('saidYes')) this.render();
  },
  leave() { this.goHome(); },
  render() {
    $('#ask').classList.add('is-yes');
    $('#ask-reply').textContent = CONFIG.yesMessage;
    $('#btn-yes').style.setProperty('--grow', 1);
  },
  goHome() {
    $('#btn-no').style.setProperty('--x', '0px');
    $('#btn-no').style.setProperty('--y', '0px');
  },
  isNear({ clientX, clientY }, distance) {
    const box = $('#btn-no').getBoundingClientRect();
    const dx = Math.max(box.left - clientX, 0, clientX - box.right);
    const dy = Math.max(box.top - clientY, 0, clientY - box.bottom);
    return Math.hypot(dx, dy) < distance;
  },
  dodge(pointer) {
    const now = performance.now();
    if (now - this.lastDodge < 260) return;
    this.lastDodge = now;

    $('#ask-reply').textContent = CONFIG.noMessages[this.attempts % CONFIG.noMessages.length];
    this.attempts += 1;
    $('#btn-yes').style.setProperty('--grow', Math.min(1 + this.attempts * 0.05, 1.3));

    const spot = this.findSpot(pointer);
    const home = $('#no-slot').getBoundingClientRect();
    $('#btn-no').style.setProperty('--x', `${spot.x - home.left}px`);
    $('#btn-no').style.setProperty('--y', `${spot.y - home.top}px`);
  },
  /** Cari posisi di dalam layar yang jauh dari pointer dan tidak menutupi YES / teks */
  findSpot(pointer) {
    const margin = 16;
    const { offsetWidth: width, offsetHeight: height } = $('#btn-no');
    const stage = $('#stage').getBoundingClientRect();
    const area = {
      left: margin,
      right: document.documentElement.clientWidth - width - margin,
      top: Math.max(stage.top, 0) + margin,
      bottom: Math.min(stage.bottom, innerHeight) - height - margin,
    };
    const blocked = ['#btn-yes', '#ask-reply', '#t-ask'].map((selector) => $(selector).getBoundingClientRect());
    const now = $('#btn-no').getBoundingClientRect();
    const from = pointer ? { x: pointer.clientX, y: pointer.clientY } : { x: now.left + width / 2, y: now.top + height / 2 };

    let best = null;
    for (let i = 0; i < 60; i++) {
      const x = random(area.left, Math.max(area.left, area.right));
      const y = random(area.top, Math.max(area.top, area.bottom));
      const overlaps = blocked.filter((b) => x < b.right + 14 && x + width > b.left - 14 && y < b.bottom + 14 && y + height > b.top - 14);
      const distance = Math.hypot(x + width / 2 - from.x, y + height / 2 - from.y);
      const score = Math.min(distance, 190) + random(0, 40)
        - overlaps.length * 300 - (overlaps.includes(blocked[0]) ? 1000 : 0);
      if (!best || score > best.score) best = { x, y, score };
    }
    return best;
  },
};

/* ---------- 3. Kue ulang tahun ---------- */
const Cake = {
  id: 's-cake',
  timers: [],
  init() {
    this.before = { title: $('#t-cake').textContent, text: $('#cake-text').textContent };
    const pearls = $('#cake-pearls');
    for (let x = 62; x <= 298; x += 14.75) {
      const pearl = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pearl.setAttribute('cx', x);
      pearl.setAttribute('cy', 294);
      pearl.setAttribute('r', 6.5);
      pearls.append(pearl);
    }
    $('#btn-blow').addEventListener('click', () => {
      const out = !Store.get('candlesOut');
      Store.set('candlesOut', out);
      this.render();
      this.cancelCelebration();
      if (out) this.celebrate();
      Nav.render();
    });
    if (Store.get('candlesOut')) this.render();
  },
  render() {
    const out = Store.get('candlesOut');
    $('#cake').classList.toggle('is-out', out);
    $('#t-cake').textContent = out ? CONFIG.cakeTitle : this.before.title;
    $('#cake-text').textContent = out ? CONFIG.cakeText : this.before.text;
    $('#btn-blow').textContent = out ? 'Nyalakan lagi' : 'Tiup lilinnya';
  },
  leave() { this.cancelCelebration(); },
  cancelCelebration() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  },
  celebrate() {
    const art = $('.cake__art');
    this.timers = [setTimeout(() => {
      Sky.rain();
      Sky.burst(art, { kinds: ['heart', 'confetti', 'star'], count: 60, power: 560 });
    }, 550), setTimeout(() => Sky.burst(art, { count: 26, power: 480 }), 1300)];
  },
};

/* ---------- 4. Galeri polaroid ---------- */
const Gallery = {
  id: 's-gallery',
  init() {
    const tilts = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.4];
    this.build = () => CONFIG.photos.forEach((photo, i) => {
      const button = el('button', { class: 'polaroid', type: 'button', style: `--tilt:${tilts[i % tilts.length]}deg`, on: { click: () => this.show(photo) } },
        el('span', { class: 'polaroid__photo' }, createPhoto(photo)),
        el('span', { class: 'polaroid__caption', text: photo.caption }));
      $('#gallery').append(el('li', {}, button));
    });
  },
  enter() { // foto baru diunduh saat galeri dibuka
    if (!$('#gallery').children.length) this.build();
  },
  show(photo) {
    $('#photo-frame').replaceChildren(createPhoto(photo));
    $('#photo-caption').textContent = photo.caption;
    $('#photo-dialog').showModal();
  },
};

/* ---------- 5. Kuis ---------- */
const Quiz = {
  id: 's-quiz',
  init() { this.render(); },
  render({ focus = false } = {}) {
    const answers = Store.get('answers');
    const { questions } = CONFIG.quiz;
    const view = answers.length >= questions.length ? this.resultView(answers) : this.questionView(answers.length);
    $('#quiz').replaceChildren(...view);
    if (focus) $('#quiz h3').focus({ preventScroll: true });
  },
  questionView(index) {
    const { questions } = CONFIG.quiz;
    const question = questions[index];
    const hearts = questions.map((_, i) => svgUse('i-heart', `icon${i <= index ? ' is-done' : ''}`));
    const reply = el('p', { class: 'quiz__reply', 'aria-live': 'polite' });
    const options = question.options.map((option, i) => el('button', {
      class: 'quiz__option', type: 'button', text: option.text,
      on: { click: (event) => this.pick(event.currentTarget, i, option, reply) },
    }));
    return [
      el('div', { class: 'quiz__count', role: 'img', 'aria-label': `Pertanyaan ${index + 1} dari ${questions.length}` }, ...hearts),
      el('h3', { text: question.text, tabindex: '-1' }),
      el('div', { class: 'quiz__options' }, ...options),
      reply,
    ];
  },
  pick(button, choice, option, reply) {
    for (const other of button.parentElement.children) other.disabled = true;
    button.classList.add('is-picked');
    reply.textContent = option.reply;
    Sky.burst(button, { count: 10, power: 240 });
    Store.set('answers', [...Store.get('answers'), choice]);

    const done = Store.get('answers').length >= CONFIG.quiz.questions.length;
    const next = el('button', {
      class: 'btn', type: 'button', text: done ? 'Lihat hasilnya' : 'Pertanyaan berikutnya',
      on: { click: () => {
        this.render({ focus: true });
        if (done) Sky.burst($('#quiz'), { kinds: ['heart', 'star'], count: 40, power: 460 });
        Nav.render();
      } },
    });
    reply.after(next);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  },
  resultView(answers) {
    const { questions, results } = CONFIG.quiz;
    const score = { asti: 0, dimas: 0, berdua: 0 };
    answers.forEach((choice, i) => {
      const option = questions[i]?.options[choice];
      if (option && option.untuk in score) score[option.untuk] += 1;
    });
    const top = Math.max(...Object.values(score));
    const winners = Object.keys(score).filter((key) => score[key] === top);
    const result = results[winners.length === 1 ? winners[0] : 'berdua']; // seri = berdua
    return [
      el('h3', { class: 'quiz__result', text: result.title, tabindex: '-1' }),
      el('p', { text: result.text }),
      el('button', { class: 'btn btn--ghost', type: 'button', text: 'Main lagi', on: { click: () => {
        Store.set('answers', []);
        this.render({ focus: true });
        Nav.render();
      } } }),
    ];
  },
};

/* ---------- 6. Surat cinta ---------- */
const Letter = {
  id: 's-letter',
  isOpen: false,
  timer: 0,
  init() {
    $('#btn-letter').addEventListener('click', () => ($('#paper').hidden ? this.open() : this.close()));
    $('#env-letter').addEventListener('click', () => this.open());
    $('#btn-readall').addEventListener('click', () => this.showUpTo(Infinity));
    $('#paper-full').textContent = CONFIG.letter;
    this.letters = Array.from(CONFIG.letter); // aman untuk emoji
    this.typed = el('span');
    this.rest = el('span', { class: 'rest' });
    $('#paper-text').append(this.typed, this.rest);
  },
  leave() { if (this.isOpen) this.showUpTo(Infinity); },
  open() {
    if (this.isOpen) return;
    this.isOpen = true;
    $('#env-letter').classList.add('is-open');
    Sky.burst($('#env-letter'), { count: 22 });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.renderOpen(true);
      $('#stage').scrollTo({ top: 0 });
      this.showUpTo(reducedMotion.matches ? Infinity : 0);
    }, reducedMotion.matches ? 0 : 900);
  },
  close() {
    clearTimeout(this.timer);
    this.isOpen = false;
    $('#env-letter').classList.remove('is-open');
    this.renderOpen(false);
  },
  renderOpen(open) {
    $('#env-letter').hidden = open;
    $('#letter-hint').hidden = open;
    $('#paper').hidden = !open;
    $('#btn-letter').textContent = open ? 'Simpan suratnya' : 'Buka suratnya';
    $('#btn-letter').hidden = false;
    $('#btn-readall').hidden = true;
  },
  /** Tampilkan `count` huruf pertama lalu lanjut mengetik; Infinity = langsung semua */
  showUpTo(count) {
    clearTimeout(this.timer);
    if ($('#paper').hidden) this.renderOpen(true);
    const done = count >= this.letters.length;
    this.typed.textContent = this.letters.slice(0, count).join('');
    this.rest.textContent = done ? '' : this.letters.slice(count).join('');
    $('#btn-readall').hidden = done;
    $('#btn-letter').hidden = !done;
    if (done) return;
    const pause = { '\n': 6, '.': 9, ',': 5 }[this.letters[count - 1]] || 1;
    this.timer = setTimeout(() => this.showUpTo(count + 1), CONFIG.letterSpeed * pause);
  },
};

/* ---------- 7. Kupon hadiah ---------- */
const Coupons = {
  id: 's-coupons',
  init() {
    CONFIG.coupons.forEach((coupon, i) => {
      const text = el('span', { class: 'coupon__text' });
      const button = el('button', { class: 'coupon', type: 'button', on: { click: () => this.claim(button, i) } },
        el('span', { class: 'coupon__stub' }, svgUse(`i-${coupon.icon}`, 'icon')),
        el('span', { class: 'coupon__body', 'aria-live': 'polite' }, el('span', { class: 'coupon__title', text: coupon.title }), text),
        el('span', { class: 'coupon__stamp', text: 'Diklaim', 'aria-hidden': 'true' }));
      button.addEventListener('animationend', (event) => { // animasi terpanjang = ikon
        if (event.animationName === 'pop-in') button.classList.remove('is-claiming');
      });
      this.render(button, i);
      $('#coupons').append(el('li', {}, button));
    });
  },
  render(button, i) {
    const claimed = Store.get('claimed').includes(i);
    button.classList.toggle('is-claimed', claimed);
    $('.coupon__text', button).textContent = CONFIG.coupons[i][claimed ? 'claimed' : 'text'];
  },
  claim(button, i) {
    const claimed = Store.get('claimed');
    if (claimed.includes(i)) {
      toast('Yang ini sudah kamu klaim. Tinggal tagih ke Dimas!');
      return;
    }
    Store.set('claimed', [...claimed, i]);
    this.render(button, i);
    button.classList.add('is-claiming');
    Sky.burst(button, { kinds: ['heart', 'confetti', 'star'], count: 30, power: 380 });
    if (Store.get('claimed').length === CONFIG.coupons.length) toast('Semua kupon sudah jadi milik kamu!');
    Nav.render();
  },
};

/* ---------- 8. Kejutan terakhir ---------- */
const Final = {
  id: 's-final',
  init() { $('#btn-again').addEventListener('click', () => Nav.go(0)); },
  enter() {
    const frame = $('#final-frame');
    if (!frame.children.length) frame.append(createPhoto({ file: 'final.jpg', caption: 'Foto Cayangg Asti dan Dimas' }));
    Music.playUnlessOff();
  },
};

/* =========================================================
   NAVIGASI
   ========================================================= */
const Nav = {
  sections: [Welcome, Ask, Cake, Gallery, Quiz, Letter, Coupons, Final],
  index: 0,
  current() { return this.sections[this.index]; },
  init() {
    $('#btn-prev').addEventListener('click', () => this.go(this.index - 1));
    $('#btn-next').addEventListener('click', () => this.next());
    addEventListener('keydown', (event) => {
      if ($('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight' && !$('#dock').hidden) this.next();
      if (event.key === 'ArrowLeft') this.go(this.index - 1);
    });
    const saved = Number(Store.get('step'));
    const start = Store.get('opened') && this.sections[saved] ? saved : 0;
    this.go(start, { focus: false });
    if (start > 0) toast('Lanjut dari yang terakhir, ya.');
  },
  next() { this.go(this.index + 1); },
  go(target, { focus = true } = {}) {
    if (!this.sections[target]) return;
    this.current().leave?.();
    Sky.clearBursts();
    toast.hide();
    this.index = target;
    Store.set('step', target);
    for (const section of this.sections) $(`#${section.id}`).hidden = section !== this.current();
    document.body.classList.toggle('is-final', this.current() === Final);
    $('#stage').scrollTo({ top: 0 });
    this.current().enter?.();
    Sky.setAmbient(this.current() === Final
      ? { every: 0.4, kinds: ['heart', 'star', 'star'] }
      : { every: this.current() === Welcome ? 0.8 : 1.8, kinds: ['heart', 'heart', 'star'] });
    this.render();
    if (focus) $(`#${this.current().id} :is(h1, h2)`).focus({ preventScroll: true });
  },
  /** Bagian ini sudah selesai dimainkan? Kalau ya, tombol Lanjut ikut menyapa. */
  isReady() {
    switch (this.current()) {
      case Ask: return Store.get('saidYes');
      case Cake: return Store.get('candlesOut');
      case Quiz: return Store.get('answers').length >= CONFIG.quiz.questions.length;
      case Coupons: return Store.get('claimed').length >= CONFIG.coupons.length;
      default: return false;
    }
  },
  render() {
    const total = this.sections.length;
    const progress = $('#progress');
    progress.style.setProperty('--p', this.index / (total - 1));
    progress.setAttribute('aria-valuemax', total);
    progress.setAttribute('aria-valuenow', this.index + 1);
    $('#dock').hidden = this.current() === Welcome; // halaman pembuka cukup lewat amplop
    $('#dock-label').textContent = `${this.index + 1}/${total} ${$(`#${this.current().id}`).dataset.title}`;
    $('#btn-prev').disabled = this.index === 0;
    $('#btn-next').disabled = this.index === total - 1;
    $('#btn-next').classList.toggle('is-ready', Boolean(this.isReady()));
  },
};

/* =========================================================
   MULAI
   ========================================================= */
function hideLoader() {
  // Tunggu huruf siap, tapi jangan pernah lebih dari 2,5 detik
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.all([wait(800), Promise.race([fonts, wait(2500)])]).then(() => $('#loader').classList.add('is-done'));
}

initDialogs();
Music.init();
Nav.sections.forEach((section) => section.init());
Nav.init();
hideLoader();
