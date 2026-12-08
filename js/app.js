/* =========================================================
   Bober – Polnisch lernen · App-Logik
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- Hilfsfunktionen ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  const DAY = 86400000;
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dayOffset = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };

  const PUNCT_RE = /[.,!?;:„“”"'()«»…–—]/g;
  const norm = (s) => String(s).toLowerCase().replace(PUNCT_RE, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  const DIA = { ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z', ä: 'a', ö: 'o', ü: 'u', ß: 'ss' };
  const plain = (s) => s.replace(/[ąćęłńóśźżäöüß]/g, (c) => DIA[c]);
  const tokens = (s) => String(s).split(/\s+/).map((t) => t.replace(/^[„“"'(«]+|[.,!?;:„“”"')»…]+$/g, '')).filter(Boolean);
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const similarity = (a, b) => { const x = plain(norm(a)), y = plain(norm(b)); return 1 - lev(x, y) / Math.max(x.length, y.length, 1); };

  /* ---------------- Kursdaten aufbereiten ---------------- */
  const UNITS = [];
  COURSE.forEach((sec, si) => sec.units.forEach((u) => { u.section = si; u.index = UNITS.length; UNITS.push(u); }));
  const WORDS = new Map();
  UNITS.forEach((u) => u.words.forEach(([pl, de, em]) => { if (!WORDS.has(pl)) WORDS.set(pl, { t: 'w', pl, de, em, unit: u.id }); }));
  const LOOKUP = new Map();
  WORDS.forEach((w) => LOOKUP.set(w.pl.toLowerCase(), w));
  const UNIT_BY_ID = Object.fromEntries(UNITS.map((u) => [u.id, u]));
  const wordItems = (u) => u.words.map(([pl]) => WORDS.get(pl));
  const sentItems = (u) => u.sentences.map(([pl, de]) => ({ t: 's', pl, de, unit: u.id }));
  const ALL_SENTS = UNITS.flatMap(sentItems);
  const hasImg = (em) => em && !/⃣|🔟/.test(em);

  function sentenceKeys(pl) {
    const n = ' ' + norm(pl) + ' ';
    const keys = [];
    WORDS.forEach((w) => { if (n.includes(' ' + norm(w.pl) + ' ')) keys.push(w.pl); });
    return keys;
  }

  const LEVELS = 5, LESSONS_PER_LEVEL = 3;
  const INTERVALS = [0, 0.5, 1, 3, 7, 14, 30]; // Tage je Stärke 0..6
  const HEART_MS = 30 * 60 * 1000, MAX_HEARTS = 5;
  const MASCOT = boberSvg(64);

  /* ---------------- Zustand ---------------- */
  const KEY = 'bober-state-v1', OLD_KEY = 'krok-state-v1';
  const defaults = () => ({
    created: Date.now(), onboarded: false,
    xp: 0, daily: {}, goal: 20,
    streak: 0, bestStreak: 0, lastDay: null,
    hearts: MAX_HEARTS, heartsTs: Date.now(),
    units: {}, words: {}, mistakes: [],
    stats: { lessons: 0, perfect: 0, answers: 0, correct: 0, seconds: 0, spoken: 0, reviews: 0 },
    ach: {},
    settings: { sound: true, hearts: true, listen: true, speak: true, rate: 0.9, voice: '', theme: 'auto', unlockAll: false }
  });
  let state = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY));
      if (raw && typeof raw === 'object') {
        const d = defaults();
        return { ...d, ...raw, stats: { ...d.stats, ...raw.stats }, settings: { ...d.settings, ...raw.settings } };
      }
    } catch (e) { /* ignore */ }
    return defaults();
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* voll */ } };
  const S = () => state.settings;
  const temp = { listenOffUntil: 0, speakOffUntil: 0 };

  const unitProg = (u) => state.units[u.id] || { level: 0, lesson: 0 };
  const isUnlocked = (u) => S().unlockAll || u.index === 0 || unitProg(UNITS[u.index - 1]).level >= 1 || unitProg(u).level > 0 || unitProg(u).lesson > 0 || !!unitProg(u).opened;
  const learnedWords = () => Object.keys(state.words).filter((k) => WORDS.has(k));
  const todayXp = () => state.daily[dayKey()] || 0;
  function currentStreak() {
    if (state.lastDay === dayKey() || state.lastDay === dayOffset(-1)) return state.streak;
    return 0;
  }
  function refreshHearts() {
    if (state.hearts >= MAX_HEARTS) { state.hearts = MAX_HEARTS; state.heartsTs = Date.now(); return; }
    const now = Date.now();
    while (state.hearts < MAX_HEARTS && now - state.heartsTs >= HEART_MS) { state.hearts++; state.heartsTs += HEART_MS; }
    if (state.hearts >= MAX_HEARTS) state.heartsTs = now;
  }
  function levelInfo(xp = state.xp) {
    let lvl = 1, need = 100, rest = xp;
    while (rest >= need) { rest -= need; lvl++; need = 100 + (lvl - 1) * 50; }
    return { lvl, rest, need };
  }

  function touchWord(pl, ok, soft) {
    if (!WORDS.has(pl)) return;
    const w = state.words[pl] || (state.words[pl] = { s: 0, due: 0, seen: 0, right: 0, wrong: 0 });
    w.seen++;
    if (ok) { w.right++; w.s = Math.min(6, w.s + (soft ? 0.5 : 1)); }
    else { w.wrong++; w.s = Math.max(0, w.s - (soft ? 1 : 2)); }
    w.due = Date.now() + INTERVALS[Math.floor(w.s)] * DAY;
  }
  function addMistake(item) {
    if (!item) return;
    state.mistakes = state.mistakes.filter((m) => m.pl !== item.pl);
    state.mistakes.unshift({ t: item.t, pl: item.pl, de: item.de, unit: item.unit });
    state.mistakes = state.mistakes.slice(0, 60);
  }
  function addXp(n) {
    state.xp += n;
    const k = dayKey();
    state.daily[k] = (state.daily[k] || 0) + n;
    let streakUp = false;
    if (state.lastDay !== k) {
      state.streak = state.lastDay === dayOffset(-1) ? state.streak + 1 : 1;
      state.lastDay = k; streakUp = true;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
    }
    return streakUp;
  }

  /* ---------------- Audio: Sprachausgabe & Effekte ---------------- */
  let voices = [];
  const hasTTS = 'speechSynthesis' in window;
  function loadVoices() { if (hasTTS) voices = speechSynthesis.getVoices(); }
  if (hasTTS) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (currentView === 'settings') render(); }; }
  const plVoices = () => voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith('pl'));
  function plVoice() {
    const list = plVoices();
    if (!list.length) return null;
    if (S().voice) { const f = list.find((v) => v.name === S().voice); if (f) return f; }
    return list.find((v) => /natural|online|neural/i.test(v.name)) || list.find((v) => /google/i.test(v.name)) || list[0];
  }
  const canListen = () => hasTTS && !!plVoice() && S().listen && Date.now() > temp.listenOffUntil;
  function say(text, slow) {
    if (!hasTTS) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pl-PL';
    const v = plVoice(); if (v) u.voice = v;
    u.rate = slow ? 0.55 : S().rate;
    speechSynthesis.speak(u);
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canSpeak = () => !!SR && S().speak && Date.now() > temp.speakOffUntil;

  let actx = null;
  function tone(freq, start, dur, type = 'sine', vol = 0.18) {
    const t = actx.currentTime + start;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function sfx(kind) {
    if (!S().sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (kind === 'ok') { tone(660, 0, 0.15); tone(990, 0.09, 0.25); }
      else if (kind === 'bad') { tone(220, 0, 0.18, 'triangle', 0.2); tone(180, 0.12, 0.28, 'triangle', 0.2); }
      else if (kind === 'tap') { tone(520, 0, 0.06, 'sine', 0.08); }
      else if (kind === 'done') { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.35)); }
    } catch (e) { /* kein Audio */ }
  }

  /* ---------------- UI-Grundgerüst ---------------- */
  const viewEl = $('#view'), topEl = $('#topbar'), lessonEl = $('#lesson'), modalEl = $('#modal'), toastEl = $('#toast');
  let currentView = 'learn';
  let openUnit = -1;

  function toast(msg, ms = 2600) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => { toastEl.hidden = true; }, ms);
  }
  function showModal(html) {
    modalEl.innerHTML = `<div class="modal" role="dialog"><button class="x" data-close aria-label="Schließen">✕</button>${html}</div>`;
    modalEl.hidden = false;
  }
  const closeModal = () => { modalEl.hidden = true; modalEl.innerHTML = ''; };
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl || e.target.closest('[data-close]')) closeModal();
    const sp = e.target.closest('[data-say]'); if (sp) say(sp.dataset.say);
  });

  function applyTheme() {
    const t = S().theme;
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.dataset.theme = t;
  }

  function renderTop() {
    refreshHearts();
    const g = state.goal, tx = todayXp(), pct = Math.min(100, (tx / g) * 100), st = currentStreak();
    topEl.innerHTML = `
      <div class="goal-mini" title="Tagesziel">🎯 <div class="bar ${tx >= g ? 'green' : ''}"><i style="width:${pct}%"></i></div><span>${tx}/${g} XP</span></div>
      <button class="stat-pill streak ${st ? '' : 'off'}" data-act="streak" title="Tage in Folge"><span class="ico">🔥</span>${st}</button>
      <button class="stat-pill xp" data-act="xp" title="Erfahrungspunkte"><span class="ico">⭐</span>${state.xp}</button>
      <button class="stat-pill hearts" data-act="hearts" title="Herzen"><span class="ico">❤️</span>${S().hearts ? state.hearts : '∞'}</button>`;
  }
  topEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'streak') showModal(`<h2>🔥 ${currentStreak()} Tage in Folge</h2><p>Lerne jeden Tag mindestens eine Lektion, um deine Serie zu halten.</p><p class="muted">Längste Serie: <b>${state.bestStreak}</b> Tage</p>`);
    if (a === 'xp') { const li = levelInfo(); showModal(`<h2>⭐ Level ${li.lvl}</h2><p>${state.xp} XP insgesamt · heute ${todayXp()} XP</p><div class="bar"><i style="width:${(li.rest / li.need) * 100}%"></i></div><p class="muted small">Noch ${li.need - li.rest} XP bis Level ${li.lvl + 1}</p>`); }
    if (a === 'hearts') heartsModal();
  });
  function heartsModal() {
    refreshHearts();
    if (!S().hearts) return showModal(`<h2>💗 Herzen sind aus</h2><p>Du kannst unbegrenzt Fehler machen. Herzen lassen sich in den Einstellungen wieder einschalten.</p>`);
    const mins = state.hearts < MAX_HEARTS ? Math.ceil((HEART_MS - (Date.now() - state.heartsTs)) / 60000) : 0;
    showModal(`<h2>❤️ ${state.hearts} von ${MAX_HEARTS} Herzen</h2>
      <p>Jeder Fehler in einer Lektion kostet ein Herz. Alle 30 Minuten kommt eins zurück.</p>
      ${mins ? `<p class="muted">Nächstes Herz in ${mins} Min.</p>` : ''}
      <p>Mit einer <b>Wiederholung</b> unter „Üben" verdienst du sofort ein Herz zurück.</p>
      <button class="btn block blue" data-close id="goPractice">Üben, um Herzen zu verdienen</button>`);
    $('#goPractice').onclick = () => { closeModal(); startReview(true); };
  }

  $('#nav').addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]'); if (!b) return;
    currentView = b.dataset.view; openUnit = -1; render(); window.scrollTo(0, 0);
  });

  function render() {
    applyTheme();
    renderTop();
    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === currentView));
    viewEl.onclick = null;
    if (!state.onboarded) return renderOnboarding();
    ({ learn: renderLearn, practice: renderPractice, words: renderWords, alphabet: renderAlphabet, profile: renderProfile, settings: renderSettings }[currentView] || renderLearn)();
  }

  /* ---------------- Onboarding ---------------- */
  function renderOnboarding() {
    let goal = state.goal, level = 'new';
    const draw = () => {
      viewEl.innerHTML = `
      <div class="onboard">
        <div class="result-art">${wycinankaSvg(190)}<div class="rb">${boberSvg(120)}</div></div>
        <h1 class="page-title">Cześć! Ich bin Bober.</h1>
        <p class="page-sub">Ich bin ein polnischer Biber (<i>bóbr</i>) und bringe dir Polnisch bei – krok po kroku, Schritt für Schritt.</p>
        <div class="card" style="text-align:left">
          <b>Wie viel möchtest du täglich lernen?</b>
          <div class="goal-opts">
            ${[[10, 'Locker', '5 Min.'], [20, 'Normal', '10 Min.'], [30, 'Ernsthaft', '15 Min.'], [50, 'Intensiv', '20+ Min.']].map(([v, n, t]) =>
              `<button class="goal-opt ${goal === v ? 'on' : ''}" data-goal="${v}"><span>${n}</span><span>${t} · ${v} XP</span></button>`).join('')}
          </div>
          <b>Wie gut kannst du schon Polnisch?</b>
          <div class="goal-opts">
            <button class="goal-opt ${level === 'new' ? 'on' : ''}" data-lvl="new"><span>🌱 Ich fange bei null an</span></button>
            <button class="goal-opt ${level === 'some' ? 'on' : ''}" data-lvl="some"><span>🌿 Ich kann schon etwas – alles freischalten</span></button>
          </div>
        </div>
        <p></p>
        <button class="btn block" id="obGo">Los geht's!</button>
      </div>`;
      $$('[data-goal]', viewEl).forEach((b) => b.onclick = () => { goal = +b.dataset.goal; draw(); });
      $$('[data-lvl]', viewEl).forEach((b) => b.onclick = () => { level = b.dataset.lvl; draw(); });
      $('#obGo').onclick = () => {
        state.goal = goal; state.settings.unlockAll = level === 'some'; state.onboarded = true; save();
        currentView = 'learn'; render();
        if (!plVoice() && hasTTS) setTimeout(() => toast('Tipp: Für die Aussprache eine polnische Stimme installieren (siehe Einstellungen).', 5000), 600);
      };
    };
    draw();
  }

  /* ---------------- Lernpfad ---------------- */
  const OFFS = [0, 70, 105, 70, 0, -70, -105, -70];
  function frontierIndex() {
    for (const u of UNITS) if (isUnlocked(u) && unitProg(u).level < LEVELS) return u.index;
    return -1;
  }
  function ringSvg(frac, color) {
    const r = 51, c = 2 * Math.PI * r;
    return `<svg class="node-ring" viewBox="0 0 124 124"><circle cx="62" cy="62" r="${r}" stroke="var(--line)"/><circle cx="62" cy="62" r="${r}" stroke="${color}" stroke-dasharray="${c * frac} ${c}" stroke-linecap="round" transform="rotate(-90 62 62)"/></svg>`;
  }
  function renderLearn() {
    const front = frontierIndex();
    let html = '';
    COURSE.forEach((sec, si) => {
      const secUnlocked = sec.units.some(isUnlocked);
      const city = SECTION_CITIES[si % SECTION_CITIES.length];
      if (si > 0) html += '<div class="pasiaki" aria-hidden="true"></div>';
      html += `<div class="section-banner ${secUnlocked ? '' : 'locked'}" style="background-color:${sec.color};background-image:${wycinankaPattern()}"><span class="sb-ico">${sec.icon}</span><div class="grow"><h2>${esc(sec.title)}</h2><p>${esc(sec.desc)}</p></div><div class="sb-city" title="${esc(city.de)}"><span>${city.icon}</span>${esc(city.city)}</div></div><div class="path">`;
      sec.units.forEach((u, i) => {
        const p = unitProg(u), un = isUnlocked(u), done = p.level >= LEVELS;
        const frac = done ? 1 : (p.level * LESSONS_PER_LEVEL + p.lesson) / (LEVELS * LESSONS_PER_LEVEL);
        const cls = done ? 'done' : un ? '' : 'locked';
        html += `<div class="unit-node ${openUnit === u.index ? 'open' : ''}" style="transform:translateX(${OFFS[i % OFFS.length]}px)" data-unit="${u.index}">
          ${u.index === front && openUnit !== u.index ? `<div class="node-start">${p.level || p.lesson ? 'Weiter' : 'Start'}</div>` : ''}
          <button class="node-btn ${cls}" data-open="${u.index}" aria-label="${esc(u.title)}">${u.icon}${un && !done ? ringSvg(frac, 'var(--gold)') : ''}</button>
          <div class="node-label">${esc(u.title)}</div>
          <div class="node-level">${done ? '👑 Gemeistert' : un ? `Stufe ${p.level + 1}/${LEVELS}` : '🔒'}</div>
          ${openUnit === u.index ? popoverHtml(u) : ''}
        </div>`;
      });
      html += '</div>';
    });
    const totalDone = UNITS.filter((u) => unitProg(u).level >= LEVELS).length;
    viewEl.innerHTML = `${learnHeader()}<p class="muted small" style="text-align:center;margin:0 0 14px">${totalDone} von ${UNITS.length} Einheiten gemeistert · ${learnedWords().length} Wörter gelernt</p>${html}
      <div class="path-end">${wycinankaSvg(120)}<p><b>Koniec trasy!</b> – Ende des Weges. Gratulacje!</p></div>`;
    bindLearn();
  }
  function dayIndex() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / DAY); }
  function learnHeader() {
    const [pl, de] = BOBER_GREETINGS[(dayIndex() + new Date().getHours()) % BOBER_GREETINGS.length];
    const all = [...WORDS.values()];
    const w = all[(dayIndex() * 7) % all.length];
    const fact = CIEKAWOSTKI[dayIndex() % CIEKAWOSTKI.length];
    return `<div class="hero">
      <div class="flag-stripe"></div>
      <div class="hero-row">
        <div class="hero-bober">${boberSvg(92)}</div>
        <div class="bubble hero-bubble"><div><b>${esc(pl)}</b><div class="muted small">${esc(de)}</div></div></div>
      </div>
      <div class="hero-skyline">${skylineSvg()}</div>
    </div>
    <div class="daily-grid">
      <div class="card daily"><div class="daily-k">🗓️ Słowo dnia · Wort des Tages</div>
        <div class="row"><span style="font-size:34px">${w.em || ''}</span><div class="grow"><b style="font-size:20px">${esc(w.pl)}</b><div class="muted">${esc(w.de)}</div></div><button class="speak-btn" data-say="${esc(w.pl)}">🔊</button></div></div>
      <div class="card daily"><div class="daily-k">💡 Ciekawostka · Wissenswertes</div><div class="small">${fact}</div></div>
    </div>`;
  }
  function popoverHtml(u) {
    const p = unitProg(u), un = isUnlocked(u), done = p.level >= LEVELS;
    if (!un) return `<div class="popover locked"><h3>${esc(u.title)}</h3><p>Schließe zuerst Stufe 1 der vorherigen Einheit ab, um diese freizuschalten.</p><div class="pop-links"><button data-tips="${u.index}">💡 Tipps ansehen</button><button data-unlock="${u.index}">🔓 Trotzdem öffnen</button></div></div>`;
    return `<div class="popover ${done ? 'done' : ''}">
      <h3>${esc(u.title)}</h3>
      <p>${done ? 'Gemeistert! Übe weiter, um fit zu bleiben.' : `Stufe ${p.level + 1} von ${LEVELS} · Lektion ${p.lesson + 1} von ${LESSONS_PER_LEVEL}`}</p>
      <button class="btn" data-start="${u.index}">${done ? 'Üben +5 XP' : `Starten +${10 + p.level * 2} XP`}</button>
      <div class="pop-links"><button data-tips="${u.index}">💡 Tipps</button><button data-wlist="${u.index}">📖 Wörter</button></div>
    </div>`;
  }
  function bindLearn() {
    viewEl.onclick = (e) => {
      const sy = e.target.closest('[data-say]'); if (sy) { say(sy.dataset.say); return; }
      const o = e.target.closest('[data-open]');
      if (o) { const i = +o.dataset.open; openUnit = openUnit === i ? -1 : i; sfx('tap'); renderLearn(); return; }
      const s = e.target.closest('[data-start]'); if (s) return startUnitLesson(UNITS[+s.dataset.start]);
      const t = e.target.closest('[data-tips]'); if (t) return showTips(UNITS[+t.dataset.tips]);
      const w = e.target.closest('[data-wlist]'); if (w) return showUnitWords(UNITS[+w.dataset.wlist]);
      const ul = e.target.closest('[data-unlock]');
      if (ul) { const u = UNITS[+ul.dataset.unlock]; state.units[u.id] = { level: 0, lesson: 0, ...state.units[u.id] }; state.units[u.id].opened = true; save(); startUnitLesson(u); return; }
      if (!e.target.closest('.popover') && openUnit !== -1) { openUnit = -1; renderLearn(); }
    };
  }
  function showTips(u) {
    showModal(`<h2>${u.icon} ${esc(u.title)} – Tipps</h2><div class="tip-content">${u.tip || '<p>Keine Tipps vorhanden.</p>'}</div>
      <h3 style="margin-top:20px">Schlüsselsätze</h3>
      ${u.sentences.slice(0, 5).map(([pl, de]) => `<div class="word-row"><button class="speak-btn" data-say="${esc(pl)}">🔊</button><div class="grow"><div class="pl">${esc(pl)}</div><div class="de">${esc(de)}</div></div></div>`).join('')}`);
  }
  function showUnitWords(u) {
    showModal(`<h2>${u.icon} ${esc(u.title)} – Wörter</h2><div class="word-list">${u.words.map(([pl, de, em]) => wordRow(WORDS.get(pl))).join('')}</div>`);
  }
  function wordRow(w) {
    const st = state.words[w.pl];
    const s = st ? Math.round(st.s) : 0;
    return `<div class="word-row"><span class="em">${w.em || ''}</span><div class="grow"><div class="pl">${esc(w.pl)}</div><div class="de">${esc(w.de)}</div></div>
      <div class="strength" title="Stärke ${s}/6">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${st && s >= i ? 'on' : ''}"></i>`).join('')}</div>
      <button class="speak-btn" data-say="${esc(w.pl)}" aria-label="Anhören">🔊</button></div>`;
  }

  /* ---------------- Übungsgeneratoren ---------------- */
  function otherWords(item, n, field, preferUnit) {
    const pool = preferUnit ? wordItems(UNIT_BY_ID[item.unit]) : [];
    const seenVals = new Set([norm(item[field])]);
    const out = [];
    for (const w of shuffle(pool).concat(shuffle([...WORDS.values()]))) {
      if (out.length >= n) break;
      const v = norm(w[field]);
      if (seenVals.has(v)) continue;
      seenVals.add(v); out.push(w);
    }
    return out;
  }
  function distractorTokens(target, lang, n, unitId) {
    const tset = new Set(tokens(target).map((t) => t.toLowerCase()));
    const field = lang === 'pl' ? 'pl' : 'de';
    const pools = [ALL_SENTS.filter((s) => s.unit === unitId), ALL_SENTS];
    const out = [], used = new Set();
    for (const pool of pools) {
      for (const s of shuffle(pool)) {
        for (const tk of shuffle(tokens(s[field]))) {
          const k = tk.toLowerCase();
          if (tset.has(k) || used.has(k)) continue;
          used.add(k); out.push(tk);
          if (out.length >= n) return out;
        }
      }
    }
    return out;
  }

  const GEN = {
    intro: (w) => ({ type: 'intro', item: w, noCheck: true, keys: [w.pl] }),
    chooseDe2Pl: (w) => {
      const opts = shuffle([w, ...otherWords(w, 3, 'pl', true)]);
      return { type: 'choose', mode: 'de2pl', item: w, options: opts, img: opts.every((o) => hasImg(o.em)), keys: [w.pl] };
    },
    choosePl2De: (w) => ({ type: 'choose', mode: 'pl2de', item: w, options: shuffle([w, ...otherWords(w, 3, 'de', true)]), keys: [w.pl] }),
    listenChoose: (w) => canListen() ? { type: 'choose', mode: 'listen', item: w, options: shuffle([w, ...otherWords(w, 3, 'pl', true)]), keys: [w.pl] } : GEN.choosePl2De(w),
    match: (ws) => ({ type: 'match', items: ws.slice(0, 5), noCheck: true, keys: ws.map((w) => w.pl) }),
    buildDe: (s) => ({ type: 'build', lang: 'de', item: s, bank: shuffle([...tokens(s.de), ...distractorTokens(s.de, 'de', 3, s.unit)]), keys: sentenceKeys(s.pl) }),
    buildPl: (s) => ({ type: 'build', lang: 'pl', item: s, bank: shuffle([...tokens(s.pl), ...distractorTokens(s.pl, 'pl', 3, s.unit)]), keys: sentenceKeys(s.pl) }),
    listenBuild: (s) => canListen() ? { type: 'build', lang: 'pl', listen: true, item: s, bank: shuffle([...tokens(s.pl), ...distractorTokens(s.pl, 'pl', 3, s.unit)]), keys: sentenceKeys(s.pl) } : GEN.buildPl(s),
    typePl: (it) => ({ type: 'type', item: it, keys: it.t === 'w' ? [it.pl] : sentenceKeys(it.pl) }),
    listenType: (it) => canListen() ? { type: 'type', listen: true, item: it, keys: it.t === 'w' ? [it.pl] : sentenceKeys(it.pl) } : (it.t === 's' ? GEN.buildPl(it) : GEN.typePl(it)),
    fillBlank: (s) => {
      const toks = tokens(s.pl);
      const u = UNIT_BY_ID[s.unit];
      const unitSingles = u.words.map(([pl]) => pl).filter((p) => !p.includes(' '));
      let idxs = toks.map((t, i) => (unitSingles.some((p) => p.toLowerCase() === t.toLowerCase()) ? i : -1)).filter((i) => i >= 0);
      if (!idxs.length) idxs = toks.map((t, i) => (LOOKUP.has(t.toLowerCase()) && t.length > 2 ? i : -1)).filter((i) => i >= 0);
      if (!idxs.length) return GEN.buildPl(s);
      const bi = rand(idxs), answer = toks[bi];
      const others = shuffle(unitSingles.filter((p) => p.toLowerCase() !== answer.toLowerCase())).slice(0, 3);
      if (others.length < 3) others.push(...otherWords(LOOKUP.get(answer.toLowerCase()) || { pl: answer, de: '', unit: s.unit }, 3 - others.length, 'pl', false).map((w) => w.pl));
      return { type: 'fill', item: s, toks, blank: bi, answer, options: shuffle([answer, ...others]), keys: sentenceKeys(s.pl) };
    },
    speak: (it) => canSpeak() ? { type: 'speak', item: it, keys: it.t === 'w' ? [it.pl] : sentenceKeys(it.pl) } : (it.t === 's' ? GEN.buildPl(it) : GEN.typePl(it))
  };

  // zyklischer Ziehbeutel, damit alles drankommt
  function bag(arr) { let b = []; return () => { if (!b.length) b = shuffle(arr); return b.pop(); }; }

  const LEVEL_MIX = {
    1: [['chooseDe2Pl', 'w', 2], ['choosePl2De', 'w', 1], ['listenChoose', 'w', 1], ['buildDe', 's', 3], ['buildPl', 's', 2], ['fillBlank', 's', 2], ['match', 'm', 1]],
    2: [['typePl', 'w', 3], ['buildPl', 's', 3], ['fillBlank', 's', 2], ['listenBuild', 's', 2], ['choosePl2De', 'w', 1], ['match', 'm', 1]],
    3: [['listenType', 'w', 2], ['typePl', 'w', 2], ['typePl', 's', 2], ['buildPl', 's', 2], ['speak', 's', 2], ['listenBuild', 's', 1], ['fillBlank', 's', 1]],
    4: [['typePl', 's', 3], ['listenType', 's', 3], ['speak', 's', 2], ['typePl', 'w', 2], ['buildPl', 's', 2]]
  };
  function mixExercises(mix, words, sents) {
    const wb = bag(words), sb = bag(sents), out = [];
    mix.forEach(([g, kind, n]) => {
      for (let i = 0; i < n; i++) {
        if (kind === 'm') { if (words.length >= 4) out.push(GEN.match(sample(words, 5))); }
        else if (kind === 'w' && words.length) out.push(GEN[g](wb()));
        else if (kind === 's' && sents.length) out.push(GEN[g](sb()));
      }
    });
    return shuffle(out);
  }

  function buildUnitLesson(u) {
    const p = unitProg(u);
    const words = wordItems(u), sents = sentItems(u);
    if (p.level >= LEVELS) return mixExercises(LEVEL_MIX[rand([2, 3, 4])], words, sents).slice(0, 12);
    if (p.level === 0) {
      const chunk = Math.ceil(words.length / LESSONS_PER_LEVEL);
      const focus = words.slice(p.lesson * chunk, (p.lesson + 1) * chunk);
      const prev = words.slice(0, p.lesson * chunk);
      const intros = focus.filter((w) => !state.words[w.pl]).map(GEN.intro);
      const practice = [];
      focus.forEach((w) => { practice.push(GEN.chooseDe2Pl(w)); practice.push(rand([GEN.choosePl2De, GEN.listenChoose])(w)); });
      if (focus.length + prev.length >= 4) practice.push(GEN.match(sample([...focus, ...prev], 5)));
      const knownSents = sents.filter((s) => sentenceKeys(s.pl).some((k) => focus.concat(prev).some((w) => w.pl === k)));
      sample(knownSents.length ? knownSents : sents, p.lesson === 0 ? 1 : 2).forEach((s) => practice.push(GEN.buildDe(s)));
      return [...intros, ...shuffle(practice).slice(0, 11)];
    }
    return mixExercises(LEVEL_MIX[p.level], words, sents).slice(0, 13);
  }

  /* ---------------- Lektion: Start-Varianten ---------------- */
  function heartsGate() {
    refreshHearts();
    if (S().hearts && state.hearts <= 0) { heartsModal(); return false; }
    return true;
  }
  function startUnitLesson(u) {
    if (!heartsGate()) return;
    openUnit = -1;
    const done = unitProg(u).level >= LEVELS;
    startLesson({ kind: done ? 'unitPractice' : 'unit', unit: u, exercises: buildUnitLesson(u), hearts: !done });
  }
  function learnedItems() {
    return learnedWords().map((k) => WORDS.get(k));
  }
  function startedSentences() {
    return UNITS.filter((u) => unitProg(u).level >= 1).flatMap(sentItems);
  }
  function startReview(forHeart) {
    const learned = learnedItems();
    if (learned.length < 4) return toast('Lerne zuerst ein paar Wörter in einer Lektion.');
    const now = Date.now();
    const due = learned.filter((w) => state.words[w.pl].due <= now).sort((a, b) => state.words[a.pl].s - state.words[b.pl].s);
    const weak = [...learned].sort((a, b) => state.words[a.pl].s - state.words[b.pl].s);
    const pick = [...new Set([...due, ...weak])].slice(0, 10);
    const ex = pick.map((w) => rand([GEN.chooseDe2Pl, GEN.choosePl2De, GEN.typePl, GEN.listenChoose, GEN.typePl])(w));
    if (pick.length >= 5) ex.push(GEN.match(sample(pick, 5)));
    const ss = startedSentences();
    sample(ss, 3).forEach((s) => ex.push(rand([GEN.buildPl, GEN.fillBlank, GEN.typePl])(s)));
    startLesson({ kind: 'review', title: 'Wiederholung', exercises: shuffle(ex), hearts: false, heart: forHeart !== false });
  }
  function startMistakes() {
    if (!state.mistakes.length) return toast('Keine Fehler zum Üben – super! 🎉');
    const ex = state.mistakes.slice(0, 12).map((m) => {
      const item = m.t === 'w' ? WORDS.get(m.pl) : { t: 's', pl: m.pl, de: m.de, unit: m.unit };
      if (!item) return null;
      const e = m.t === 'w' ? rand([GEN.typePl, GEN.chooseDe2Pl])(item) : rand([GEN.buildPl, GEN.typePl])(item);
      e.fromMistake = true; return e;
    }).filter(Boolean);
    startLesson({ kind: 'mistakes', title: 'Fehler üben', exercises: ex, hearts: false, heart: true });
  }
  function startListening() {
    if (!canListen()) return toast('Keine polnische Stimme verfügbar oder Hörübungen ausgeschaltet.');
    const learned = learnedItems();
    if (learned.length < 4) return toast('Lerne zuerst ein paar Wörter.');
    const ex = [];
    sample(learned, 5).forEach((w) => ex.push(rand([GEN.listenChoose, GEN.listenType])(w)));
    const ss = startedSentences();
    sample(ss.length ? ss : [], 5).forEach((s) => ex.push(rand([GEN.listenBuild, GEN.listenType])(s)));
    startLesson({ kind: 'listen', title: 'Hörtraining', exercises: shuffle(ex), hearts: false });
  }
  function startSpeaking() {
    if (!SR) return toast('Spracherkennung wird von diesem Browser nicht unterstützt (Chrome oder Edge verwenden).');
    if (!S().speak) return toast('Sprechübungen sind in den Einstellungen ausgeschaltet.');
    const learned = learnedItems();
    if (learned.length < 4) return toast('Lerne zuerst ein paar Wörter.');
    const ss = startedSentences();
    const items = [...sample(learned, 4), ...sample(ss, 6)];
    startLesson({ kind: 'speak', title: 'Sprechtraining', exercises: shuffle(items.map(GEN.speak)), hearts: false });
  }
  function startSpeed() {
    const learned = learnedItems();
    if (learned.length < 8) return toast('Für die Blitzrunde brauchst du mindestens 8 gelernte Wörter.');
    const ex = [];
    for (let i = 0; i < 40; i++) {
      const w = rand(learned);
      ex.push(i % 6 === 5 ? GEN.match(sample(learned, 5)) : rand([GEN.chooseDe2Pl, GEN.choosePl2De])(w));
    }
    ex.forEach((e) => { e.img = false; });
    startLesson({ kind: 'speed', title: 'Blitzrunde', exercises: ex, hearts: false, timer: 90 });
  }
  function startTwister(i) {
    const [pl, de] = TONGUE_TWISTERS[i];
    const item = { t: 's', pl, de, unit: 'greet' };
    if (!canSpeak()) { say(pl); return toast('Zum Nachsprechen wird Chrome oder Edge mit Mikrofon benötigt.'); }
    startLesson({ kind: 'speak', title: 'Zungenbrecher', exercises: [GEN.speak(item)], hearts: false });
  }

  /* ---------------- Übungsdarstellung ---------------- */
  function hintText(pl) {
    return pl.split(' ').map((tok) => {
      const k = tok.replace(/^[„“"'(«]+|[.,!?;:„“”"')»…]+$/g, '').toLowerCase();
      const w = LOOKUP.get(k);
      return w ? `<span class="hint-word" data-hint="${esc(w.de)}">${esc(tok)}</span>` : esc(tok);
    }).join(' ');
  }
  const audioBtn = (text) => `<button class="inline-audio" data-say="${esc(text)}" aria-label="Anhören">🔊</button>`;
  const PL_KEYS = ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'];

  const EX = {
    intro: {
      render: (ex) => `<div class="ex-kicker">✨ Neues Wort</div>
        <div class="card intro-card"><div class="em">${ex.item.em || '📝'}</div>
        <div class="pl">${esc(ex.item.pl)} ${audioBtn(ex.item.pl)}</div>
        <div class="de">${esc(ex.item.de)}</div></div>`,
      bind: (ex, root, c) => { c.ready(true); if (canListen()) setTimeout(() => say(ex.item.pl), 250); }
    },

    choose: {
      render: (ex) => {
        let head;
        if (ex.mode === 'de2pl') head = `<div class="ex-title">Wie sagt man „${esc(ex.item.de)}"?</div>`;
        else if (ex.mode === 'pl2de') head = `<div class="ex-title">Was bedeutet das?</div><div class="prompt-bubble"><span class="mascot">${MASCOT}</span><div class="bubble">${canListen() ? audioBtn(ex.item.pl) : ''}<span>${esc(ex.item.pl)}</span></div></div>`;
        else head = `<div class="ex-title">Was hörst du?</div><div class="audio-big"><button class="audio-btn" data-say="${esc(ex.item.pl)}">🔊</button><button class="audio-btn slow" data-say-slow="${esc(ex.item.pl)}">🐢</button></div>`;
        const field = ex.mode === 'pl2de' ? 'de' : 'pl';
        const opts = ex.options.map((o, i) => ex.img && ex.mode === 'de2pl'
          ? `<button class="choice img" data-k="${i + 1}" data-i="${i}"><span class="em">${o.em}</span><span>${esc(o.pl)}</span></button>`
          : `<button class="choice" data-k="${i + 1}" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o[field])}</span></button>`).join('');
        return `<div class="ex-kicker">${ex.mode === 'listen' ? '🎧 Hören' : '🧩 Auswählen'}</div>${head}<div class="choices ${ex.img && ex.mode === 'de2pl' ? 'cols-2' : ''}">${opts}</div>`;
      },
      bind: (ex, root, c) => {
        if (ex.mode !== 'de2pl' && canListen()) setTimeout(() => say(ex.item.pl), 250);
        $$('.choice', root).forEach((b) => b.onclick = () => {
          if (c.locked()) return;
          $$('.choice', root).forEach((x) => x.classList.remove('sel'));
          b.classList.add('sel'); c.ui.sel = +b.dataset.i; c.ready(true);
          const o = ex.options[c.ui.sel];
          if (ex.mode !== 'pl2de' && canListen()) say(o.pl); else sfx('tap');
        });
      },
      check: (ex, ui) => {
        const ok = ex.options[ui.sel] === ex.item;
        return { ok, solution: ex.mode === 'pl2de' ? ex.item.de : ex.item.pl, meaning: ex.mode === 'listen' ? `${ex.item.pl} = ${ex.item.de}` : '' };
      },
      reveal: (ex, root, r, ui) => {
        const cs = $$('.choice', root);
        cs.forEach((b, i) => { if (ex.options[i] === ex.item) b.classList.add('correct'); });
        if (!r.ok && cs[ui.sel]) cs[ui.sel].classList.add('incorrect');
      }
    },

    match: {
      render: (ex) => {
        const L = shuffle(ex.items), R = shuffle(ex.items);
        return `<div class="ex-kicker">🔗 Paare</div><div class="ex-title">Finde die Paare</div>
        <div class="pairs"><div class="col">${L.map((w) => `<button class="pair-btn" data-side="l" data-id="${esc(w.pl)}">${esc(w.pl)}</button>`).join('')}</div>
        <div class="col">${R.map((w) => `<button class="pair-btn" data-side="r" data-id="${esc(w.pl)}">${esc(w.de)}</button>`).join('')}</div></div>`;
      },
      bind: (ex, root, c) => {
        let sel = { l: null, r: null }, matched = 0;
        ex._bad = new Set();
        $$('.pair-btn', root).forEach((b) => b.onclick = () => {
          const side = b.dataset.side;
          if (side === 'l' && canListen()) say(b.dataset.id); else sfx('tap');
          if (sel[side]) sel[side].classList.remove('sel');
          sel[side] = b; b.classList.add('sel');
          if (sel.l && sel.r) {
            const a = sel.l, d = sel.r;
            if (a.dataset.id === d.dataset.id) {
              a.classList.remove('sel'); d.classList.remove('sel'); a.classList.add('ok'); d.classList.add('ok');
              matched++;
              if (matched === ex.items.length) setTimeout(() => c.autoResult({ ok: true, solution: '', note: 'Alle Paare gefunden!' }), 250);
            } else {
              ex._bad.add(a.dataset.id);
              [a, d].forEach((x) => { x.classList.remove('sel'); x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 400); });
              sfx('bad');
            }
            sel = { l: null, r: null };
          }
        });
      }
    },

    build: {
      render: (ex) => {
        const prompt = ex.listen
          ? `<div class="audio-big"><button class="audio-btn" data-say="${esc(ex.item.pl)}">🔊</button><button class="audio-btn slow" data-say-slow="${esc(ex.item.pl)}">🐢</button></div>`
          : `<div class="prompt-bubble"><span class="mascot">${MASCOT}</span><div class="bubble">${ex.lang === 'de' ? (canListen() ? audioBtn(ex.item.pl) : '') + `<span>${hintText(ex.item.pl)}</span>` : `<span>${esc(ex.item.de)}</span>`}</div></div>`;
        return `<div class="ex-kicker">${ex.listen ? '🎧 Hören' : '🧱 Satzbau'}</div>
          <div class="ex-title">${ex.listen ? 'Tippe, was du hörst' : ex.lang === 'de' ? 'Übersetze diesen Satz' : 'Übersetze ins Polnische'}</div>
          ${prompt}
          <div class="answer-line" id="ansLine"></div><div class="answer-line" style="border:none;min-height:8px;padding:0"></div>
          <div class="bank" id="bank">${ex.bank.map((t, i) => `<button class="wtile" data-t="${i}">${esc(t)}</button>`).join('')}</div>`;
      },
      bind: (ex, root, c) => {
        if ((ex.lang === 'de' || ex.listen) && canListen()) setTimeout(() => say(ex.item.pl), 250);
        c.ui.picked = [];
        const line = $('#ansLine', root);
        const redraw = () => {
          line.innerHTML = c.ui.picked.map((i) => `<button class="wtile" data-a="${i}">${esc(ex.bank[i])}</button>`).join('');
          $$('#bank .wtile', root).forEach((b) => b.classList.toggle('used', c.ui.picked.includes(+b.dataset.t)));
          c.ready(c.ui.picked.length > 0);
        };
        root.addEventListener('click', (e) => {
          if (c.locked()) return;
          const t = e.target.closest('#bank .wtile');
          if (t && !t.classList.contains('used')) { c.ui.picked.push(+t.dataset.t); if (ex.lang === 'pl' && canListen() && !ex.listen) say(ex.bank[+t.dataset.t]); else sfx('tap'); redraw(); return; }
          const a = e.target.closest('#ansLine .wtile');
          if (a) { c.ui.picked = c.ui.picked.filter((i) => i !== +a.dataset.a); sfx('tap'); redraw(); }
        });
      },
      check: (ex, ui) => {
        const target = ex.lang === 'de' ? ex.item.de : ex.item.pl;
        const given = ui.picked.map((i) => ex.bank[i]).join(' ');
        const ok = norm(given) === norm(target);
        return { ok, solution: target, meaning: ex.listen || ex.lang === 'pl' ? `„${ex.item.pl}" = ${ex.item.de}` : '' };
      }
    },

    type: {
      render: (ex) => {
        const prompt = ex.listen
          ? `<div class="audio-big"><button class="audio-btn" data-say="${esc(ex.item.pl)}">🔊</button><button class="audio-btn slow" data-say-slow="${esc(ex.item.pl)}">🐢</button></div>`
          : `<div class="prompt-bubble"><span class="mascot">${MASCOT}</span><div class="bubble">${ex.item.em && hasImg(ex.item.em) ? `<span style="font-size:28px">${ex.item.em}</span>` : ''}<span>${esc(ex.item.de)}</span></div></div>`;
        return `<div class="ex-kicker">${ex.listen ? '🎧 Diktat' : '⌨️ Schreiben'}</div>
          <div class="ex-title">${ex.listen ? 'Schreibe, was du hörst' : 'Schreibe auf Polnisch'}</div>
          ${prompt}
          <textarea class="type-area" id="typeIn" placeholder="Auf Polnisch schreiben …" autocomplete="off" autocapitalize="off" spellcheck="false" lang="pl"></textarea>
          <div class="pl-keys">${PL_KEYS.map((k) => `<button data-key="${k}">${k}</button>`).join('')}</div>`;
      },
      bind: (ex, root, c) => {
        if (ex.listen) setTimeout(() => say(ex.item.pl), 250);
        const ta = $('#typeIn', root);
        setTimeout(() => ta.focus(), 50);
        ta.oninput = () => { c.ui.text = ta.value; c.ready(ta.value.trim().length > 0); };
        $$('[data-key]', root).forEach((b) => b.onclick = (e) => {
          e.preventDefault();
          const s = ta.selectionStart ?? ta.value.length, en = ta.selectionEnd ?? ta.value.length;
          ta.value = ta.value.slice(0, s) + b.dataset.key + ta.value.slice(en);
          ta.focus(); ta.setSelectionRange(s + 1, s + 1); ta.oninput();
        });
      },
      check: (ex, ui) => checkTyped(ui.text || '', ex.item.pl, ex.item)
    },

    fill: {
      render: (ex) => `<div class="ex-kicker">✏️ Lückentext</div><div class="ex-title">Fülle die Lücke</div>
        <div class="muted">${esc(ex.item.de)}</div>
        <div class="sentence-blank">${ex.toks.map((t, i) => i === ex.blank ? `<span class="blank-slot" id="slot">&nbsp;</span>` : esc(t)).join(' ')}</div>
        <div class="choices cols-2">${ex.options.map((o, i) => `<button class="choice" data-k="${i + 1}" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`,
      bind: (ex, root, c) => {
        $$('.choice', root).forEach((b) => b.onclick = () => {
          if (c.locked()) return;
          $$('.choice', root).forEach((x) => x.classList.remove('sel'));
          b.classList.add('sel'); c.ui.sel = +b.dataset.i; c.ready(true);
          $('#slot', root).textContent = ex.options[c.ui.sel]; sfx('tap');
        });
      },
      check: (ex, ui) => ({ ok: ex.options[ui.sel].toLowerCase() === ex.answer.toLowerCase(), solution: ex.item.pl }),
      reveal: (ex, root, r, ui) => {
        const cs = $$('.choice', root);
        cs.forEach((b, i) => { if (ex.options[i].toLowerCase() === ex.answer.toLowerCase()) b.classList.add('correct'); });
        if (!r.ok && cs[ui.sel]) cs[ui.sel].classList.add('incorrect');
        if (canListen()) say(ex.item.pl);
      }
    },

    speak: {
      render: (ex) => `<div class="ex-kicker">🎙️ Sprechen</div><div class="ex-title">Sprich nach</div>
        <div class="prompt-bubble"><span class="mascot">${MASCOT}</span><div class="bubble">${canListen() ? audioBtn(ex.item.pl) : ''}<span>${hintText(ex.item.pl)}</span></div></div>
        <div class="muted" style="text-align:center">${esc(ex.item.de)}</div>
        <button class="mic-btn" id="micBtn" aria-label="Aufnahme starten">🎤</button>
        <div class="heard" id="heard">Tippe auf das Mikrofon und sprich.</div>`,
      bind: (ex, root, c) => {
        if (canListen()) setTimeout(() => say(ex.item.pl), 250);
        const btn = $('#micBtn', root), heard = $('#heard', root);
        let rec = null, best = '';
        btn.onclick = () => {
          if (c.locked()) return;
          if (rec) { rec.stop(); return; }
          if (hasTTS) speechSynthesis.cancel();
          rec = new SR(); rec.lang = 'pl-PL'; rec.interimResults = true; rec.maxAlternatives = 3;
          best = '';
          btn.classList.add('rec'); heard.textContent = 'Ich höre zu …';
          rec.onresult = (e) => {
            let txt = '';
            for (const r of e.results) {
              let cand = r[0].transcript;
              for (let a = 1; a < r.length; a++) if (similarity(r[a].transcript, ex.item.pl) > similarity(cand, ex.item.pl)) cand = r[a].transcript;
              txt += cand;
            }
            best = txt; heard.textContent = '„' + txt + '"';
          };
          rec.onerror = (e) => {
            if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { heard.textContent = 'Kein Mikrofonzugriff. Sprechübungen werden übersprungen.'; temp.speakOffUntil = Date.now() + 3600000; }
            else if (e.error === 'no-speech') heard.textContent = 'Nichts gehört – versuch es nochmal.';
            else heard.textContent = 'Fehler: ' + e.error;
          };
          rec.onend = () => {
            btn.classList.remove('rec'); rec = null;
            if (best) { c.ui.text = best; c.ready(true); c.check(); }
          };
          try { rec.start(); } catch (err) { btn.classList.remove('rec'); rec = null; }
        };
      },
      check: (ex, ui) => {
        const sim = similarity(ui.text || '', ex.item.pl);
        if (sim >= 0.72) state.stats.spoken++;
        return { ok: sim >= 0.72, solution: ex.item.pl, note: `Übereinstimmung: ${Math.round(sim * 100)} %`, soft: true };
      },
      skippable: true
    }
  };

  function checkTyped(input, target, item) {
    const alts = target.split('|');
    const n = norm(input);
    for (const a of alts) if (n === norm(a)) return { ok: true, solution: a };
    for (const a of alts) if (plain(n) === plain(norm(a))) return { ok: true, solution: a, note: `Achte auf die Sonderzeichen: ${a}` };
    for (const a of alts) {
      const t = norm(a);
      if (t.length >= 5 && lev(plain(n), plain(t)) <= (t.length > 14 ? 2 : 1)) return { ok: true, solution: a, note: `Kleiner Tippfehler – richtig ist: ${a}` };
    }
    return { ok: false, solution: alts[0], meaning: item && item.t === 's' ? item.de : '' };
  }

  /* ---------------- Lektions-Steuerung ---------------- */
  let LS = null; // laufende Lektion

  function startLesson(cfg) {
    const exercises = (cfg.exercises || []).filter(Boolean);
    if (!exercises.length) return toast('Keine Übungen verfügbar.');
    if (hasTTS) speechSynthesis.cancel();
    LS = {
      ...cfg, queue: exercises, pos: 0, done: 0, total: exercises.length,
      right: 0, wrong: 0, start: Date.now(), phase: 'idle', ui: {}, isReady: false,
      timeLeft: cfg.timer || 0, timerId: null
    };
    lessonEl.hidden = false;
    document.body.style.overflow = 'hidden';
    lessonEl.innerHTML = `
      <div class="lesson-top"><button class="close" id="lsClose" aria-label="Lektion beenden">✕</button>
        <div class="bar"><i id="lsBar" style="width:0%"></i></div>
        <div class="lesson-hearts" id="lsHearts"></div></div>
      <div class="lesson-body" id="lsBody"></div>
      <div class="lesson-foot" id="lsFoot"></div>`;
    $('#lsClose').onclick = confirmQuit;
    lessonEl.onclick = (e) => {
      const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say); return; }
      const sl = e.target.closest('[data-say-slow]'); if (sl) { say(sl.dataset.saySlow, true); return; }
      const h = e.target.closest('.hint-word'); if (h) { $$('.hint-word.show', lessonEl).forEach((x) => x !== h && x.classList.remove('show')); h.classList.toggle('show'); }
    };
    if (LS.timer) {
      LS.timerId = setInterval(() => {
        if (!LS) return;
        LS.timeLeft--; updateLessonTop();
        if (LS.timeLeft <= 0) { clearInterval(LS.timerId); finishLesson(); }
      }, 1000);
    }
    showExercise();
  }

  const ctl = {
    ui: {},
    ready(b) { LS.isReady = b; const cb = $('#lsCheck'); if (cb) cb.disabled = !b; },
    locked: () => !LS || LS.phase !== 'idle',
    check: () => doCheck(),
    autoResult: (r) => { if (LS && LS.phase === 'idle') applyResult(LS.queue[LS.pos], r); }
  };

  function updateLessonTop() {
    if (!LS) return;
    $('#lsBar').style.width = (LS.timer ? (LS.timeLeft / LS.timer) * 100 : (LS.done / LS.total) * 100) + '%';
    const h = $('#lsHearts');
    if (LS.timer) h.innerHTML = `⏱️ ${LS.timeLeft}s`;
    else if (LS.hearts && S().hearts) h.innerHTML = `❤️ ${state.hearts}`;
    else h.innerHTML = `<span class="chip">${esc(LS.title || 'Übung')}</span>`;
  }

  function showExercise() {
    const ex = LS.queue[LS.pos];
    LS.phase = 'idle'; LS.isReady = false;
    ctl.ui = {}; LS.ui = ctl.ui;
    const body = $('#lsBody');
    const fresh = body.cloneNode(false); body.replaceWith(fresh); // alte Listener entfernen
    fresh.innerHTML = `<div class="ex">${EX[ex.type].render(ex)}</div>`;
    fresh.scrollTop = 0;
    EX[ex.type].bind(ex, fresh, ctl);
    renderFoot();
    updateLessonTop();
  }

  function renderFoot(r) {
    const foot = $('#lsFoot');
    const ex = LS.queue[LS.pos];
    if (!r) {
      foot.className = 'lesson-foot';
      const skip = (EX[ex.type].skippable || ex.listen || (ex.type === 'choose' && ex.mode === 'listen'))
        ? `<button class="btn ghost" id="lsSkip">${ex.type === 'speak' ? 'Kann gerade nicht sprechen' : 'Kann gerade nicht hören'}</button>` : '';
      const label = ex.noCheck ? (ex.type === 'match' ? 'Weiter' : 'Weiter') : 'Prüfen';
      foot.innerHTML = `<div class="foot-inner"><div class="fb">${skip}</div><button class="btn green" id="lsCheck" ${ex.type === 'intro' ? '' : 'disabled'}>${label}</button></div>`;
      if (ex.type === 'match') $('#lsCheck').style.visibility = 'hidden';
      $('#lsCheck').onclick = doCheck;
      const sk = $('#lsSkip');
      if (sk) sk.onclick = () => {
        if (ex.type === 'speak') temp.speakOffUntil = Date.now() + 3600000; else temp.listenOffUntil = Date.now() + 3600000;
        toast(ex.type === 'speak' ? 'Sprechübungen für 1 Stunde pausiert.' : 'Hörübungen für 1 Stunde pausiert.');
        LS.done++; nextExercise();
      };
      return;
    }
    const praise = rand(['Super!', 'Richtig!', 'Klasse!', 'Świetnie!', 'Brawo!', 'Toll gemacht!', 'Dobrze!']);
    foot.className = 'lesson-foot ' + (r.ok ? 'ok' : 'bad');
    const lines = [];
    if (!r.ok && r.solution) lines.push(`<div class="fb-text"><b>Richtige Lösung:</b> ${esc(r.solution)}</div>`);
    if (r.note) lines.push(`<div class="fb-text">${esc(r.note)}</div>`);
    if (r.meaning) lines.push(`<div class="fb-text">${esc(r.meaning)}</div>`);
    foot.innerHTML = `<div class="foot-inner"><div class="fb-badge">${r.ok ? '✅' : '❌'}</div><div class="fb">
      <div class="fb-title">${r.ok ? praise : 'Leider falsch'} ${r.solution && canListen() ? audioBtn(r.solution) : ''}</div>${lines.join('')}</div>
      <button class="btn ${r.ok ? 'green' : 'wrong'}" id="lsNext">Weiter</button></div>`;
    $('#lsNext').onclick = nextExercise;
    $('#lsNext').focus({ preventScroll: true });
  }

  function doCheck() {
    if (!LS || LS.phase !== 'idle') return;
    const ex = LS.queue[LS.pos];
    if (ex.type === 'intro') {
      if (!state.words[ex.item.pl]) state.words[ex.item.pl] = { s: 0, due: Date.now(), seen: 0, right: 0, wrong: 0 };
      LS.done++; return nextExercise();
    }
    if (ex.noCheck || !LS.isReady) return;
    applyResult(ex, EX[ex.type].check(ex, ctl.ui));
  }

  function applyResult(ex, r) {
    LS.phase = r.ok ? 'ok' : 'bad';
    const isSentence = ex.item && ex.item.t === 's';
    if (ex.type === 'match') {
      ex.keys.forEach((k) => touchWord(k, !ex._bad.has(k)));
      ex._bad.forEach((k) => addMistake(WORDS.get(k)));
    } else {
      ex.keys.forEach((k) => touchWord(k, r.ok, isSentence || r.soft));
    }
    state.stats.answers++;
    if (r.ok) {
      state.stats.correct++; LS.right++; LS.done++; sfx('ok');
      if (ex.fromMistake) state.mistakes = state.mistakes.filter((m) => m.pl !== ex.item.pl);
    } else {
      LS.wrong++; sfx('bad');
      if (ex.item) addMistake(ex.item);
      if (!ex._re && !LS.timer) { const copy = { ...ex, _re: true }; LS.queue.push(regen(copy)); }
      else LS.done++;
      if (LS.hearts && S().hearts && ex.type !== 'speak') { refreshHearts(); if (state.hearts === MAX_HEARTS) state.heartsTs = Date.now(); state.hearts = Math.max(0, state.hearts - 1); }
    }
    save();
    const h = EX[ex.type];
    if (h.reveal) h.reveal(ex, $('#lsBody'), r, ctl.ui);
    renderFoot(r);
    updateLessonTop();
  }
  // Wiederholte Übung: Optionen neu mischen
  function regen(ex) {
    if (ex.options) ex.options = shuffle(ex.options);
    if (ex.bank) ex.bank = shuffle(ex.bank);
    return ex;
  }

  function nextExercise() {
    if (!LS) return;
    if (LS.hearts && S().hearts && state.hearts <= 0) return failLesson();
    LS.pos++;
    if (LS.pos >= LS.queue.length) return finishLesson();
    showExercise();
  }

  function confirmQuit() {
    if (LS && LS.pos === 0 && LS.phase === 'idle') return closeLesson();
    showModal(`<h2>Wirklich aufhören?</h2><p>Dein Fortschritt in dieser Lektion geht verloren.</p>
      <div class="row" style="margin-top:16px"><button class="btn green grow" data-close>Weiterlernen</button><button class="btn ghost grow" id="quitYes">Beenden</button></div>`);
    $('#quitYes').onclick = () => { closeModal(); closeLesson(); };
  }
  function closeLesson() {
    if (LS && LS.timerId) clearInterval(LS.timerId);
    LS = null;
    if (hasTTS) speechSynthesis.cancel();
    lessonEl.hidden = true; lessonEl.innerHTML = '';
    document.body.style.overflow = '';
    render();
  }

  function failLesson() {
    if (LS.timerId) clearInterval(LS.timerId);
    $('#lsBody').innerHTML = `<div class="result"><div class="big">${boberSvg(120, 'sad')}</div><h2 style="color:var(--wrong)">Keine Herzen mehr</h2>
      <p class="muted">Kein Problem – Fehler gehören dazu! Wiederhole bekannte Wörter, um ein Herz zurückzubekommen, oder warte 30 Minuten.</p></div>`;
    $('#lsFoot').className = 'lesson-foot';
    $('#lsFoot').innerHTML = `<div class="foot-inner"><button class="btn ghost" id="fQuit">Beenden</button><div class="grow"></div><button class="btn blue" id="fPractice">Herz verdienen</button></div>`;
    $('#fQuit').onclick = closeLesson;
    $('#fPractice').onclick = () => { closeLesson(); startReview(true); };
  }

  function finishLesson() {
    if (LS.timerId) clearInterval(LS.timerId);
    const secs = Math.round((Date.now() - LS.start) / 1000);
    const answered = LS.right + LS.wrong;
    const acc = answered ? Math.round((LS.right / answered) * 100) : 100;
    let xp = 10, extra = [];
    if (LS.kind === 'unit') {
      const u = LS.unit, p = { ...unitProg(u) };
      xp = 10 + p.level * 2;
      if (LS.wrong === 0) { xp += 5; extra.push('Fehlerfrei-Bonus +5'); state.stats.perfect++; }
      p.lesson++;
      if (p.lesson >= LESSONS_PER_LEVEL) { p.level++; p.lesson = 0; extra.push(p.level >= LEVELS ? `👑 „${u.title}" gemeistert!` : `Stufe ${p.level + 1} freigeschaltet!`); }
      state.units[u.id] = p;
    } else if (LS.kind === 'unitPractice') xp = 5;
    else if (LS.kind === 'speed') { xp = Math.max(1, LS.right); extra.push(`${LS.right} richtige Antworten in ${LS.timer} Sekunden`); }
    else if (LS.kind === 'review' || LS.kind === 'mistakes') { xp = 10; state.stats.reviews++; }
    if (LS.heart && S().hearts && state.hearts < MAX_HEARTS) { state.hearts++; extra.push('❤️ +1 Herz'); }
    const goalBefore = todayXp() >= state.goal;
    const streakUp = addXp(xp);
    state.stats.lessons++;
    state.stats.seconds += secs;
    if (streakUp) extra.push(`🔥 Serie: ${state.streak} ${state.streak === 1 ? 'Tag' : 'Tage'}`);
    if (!goalBefore && todayXp() >= state.goal) extra.push('🎯 Tagesziel erreicht!');
    const newAch = checkAchievements();
    save();
    sfx('done');
    const big = LS.wrong === 0 ? '🏆' : acc >= 80 ? '🎉' : '💪';
    $('#lsBar').style.width = '100%';
    if (LS.wrong === 0 || acc >= 80) confetti();
    $('#lsBody').innerHTML = `<div class="result"><div class="result-art">${wycinankaSvg(180)}<div class="rb">${boberSvg(110)}</div><span class="rbadge">${big}</span></div>
      <h2>${LS.kind === 'speed' ? 'Zeit abgelaufen!' : LS.wrong === 0 ? 'Perfekt!' : 'Lektion geschafft!'}</h2>
      <div class="result-stats">
        <div class="rstat"><div class="h">XP</div><div class="v">⭐ ${xp}</div></div>
        <div class="rstat green"><div class="h">Genauigkeit</div><div class="v">🎯 ${acc}%</div></div>
        <div class="rstat blue"><div class="h">Zeit</div><div class="v">⏱️ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div></div>
      </div>
      ${extra.map((x) => `<div class="chip" style="font-size:15px;padding:8px 14px">${esc(x)}</div>`).join('')}
      ${newAch.map((a) => `<div class="card row" style="text-align:left"><span style="font-size:34px">${a.icon}</span><div><b>Erfolg freigeschaltet: ${esc(a.name)}</b><div class="muted small">${esc(a.desc)}</div></div></div>`).join('')}
    </div>`;
    $('#lsFoot').className = 'lesson-foot';
    $('#lsFoot').innerHTML = `<div class="foot-inner"><div class="fb"></div><button class="btn green" id="lsEnd">Weiter</button></div>`;
    $('#lsEnd').onclick = closeLesson;
    $('#lsEnd').focus({ preventScroll: true });
    LS.phase = 'end';
  }

  function confetti() {
    const box = document.createElement('div');
    box.className = 'confetti';
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = i % 2 ? '#d7263d' : '#ffffff';
      p.style.animationDelay = Math.random() * 0.6 + 's';
      p.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(p);
    }
    lessonEl.appendChild(box);
    setTimeout(() => box.remove(), 3600);
  }

  document.addEventListener('keydown', (e) => {
    if (!modalEl.hidden && e.key === 'Escape') return closeModal();
    if (!LS) return;
    if (e.key === 'Escape') return confirmQuit();
    if (!modalEl.hidden) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      if (LS.phase === 'idle') doCheck();
      else if (LS.phase === 'ok' || LS.phase === 'bad') nextExercise();
      else if (LS.phase === 'end') closeLesson();
      return;
    }
    if (LS.phase === 'idle' && /^[1-9]$/.test(e.key) && e.target.id !== 'typeIn') {
      const b = $(`#lsBody [data-k="${e.key}"]`); if (b) b.click();
    }
  });

  /* ---------------- Erfolge ---------------- */
  const ACHIEVEMENTS = [
    { id: 'first', icon: '👣', name: 'Erster Schritt', desc: 'Schließe deine erste Lektion ab.', test: () => state.stats.lessons >= 1 },
    { id: 'l10', icon: '📘', name: 'Fleißig', desc: 'Schließe 10 Lektionen ab.', test: () => state.stats.lessons >= 10 },
    { id: 'l50', icon: '📚', name: 'Bücherwurm', desc: 'Schließe 50 Lektionen ab.', test: () => state.stats.lessons >= 50 },
    { id: 'l150', icon: '🎓', name: 'Profi', desc: 'Schließe 150 Lektionen ab.', test: () => state.stats.lessons >= 150 },
    { id: 's3', icon: '🔥', name: 'Am Ball', desc: '3 Tage in Folge lernen.', test: () => state.bestStreak >= 3 },
    { id: 's7', icon: '🌟', name: 'Eine Woche', desc: '7 Tage in Folge lernen.', test: () => state.bestStreak >= 7 },
    { id: 's30', icon: '💎', name: 'Unaufhaltsam', desc: '30 Tage in Folge lernen.', test: () => state.bestStreak >= 30 },
    { id: 'w50', icon: '🧠', name: 'Wortschatz 50', desc: 'Lerne 50 Wörter.', test: () => learnedWords().length >= 50 },
    { id: 'w150', icon: '🗃️', name: 'Wortschatz 150', desc: 'Lerne 150 Wörter.', test: () => learnedWords().length >= 150 },
    { id: 'w300', icon: '🏛️', name: 'Wortschatz 300', desc: 'Lerne 300 Wörter.', test: () => learnedWords().length >= 300 },
    { id: 'p5', icon: '🎯', name: 'Scharfschütze', desc: '5 fehlerfreie Lektionen.', test: () => state.stats.perfect >= 5 },
    { id: 'crown', icon: '👑', name: 'Krone', desc: 'Meistere eine Einheit vollständig.', test: () => UNITS.some((u) => unitProg(u).level >= LEVELS) },
    { id: 'sec1', icon: '🌱', name: 'Grundlagen', desc: 'Schließe jede Einheit in Abschnitt 1 mindestens bis Stufe 2 ab.', test: () => COURSE[0].units.every((u) => unitProg(u).level >= 1) },
    { id: 'xp1000', icon: '⭐', name: 'Tausender', desc: 'Sammle 1000 XP.', test: () => state.xp >= 1000 },
    { id: 'talk', icon: '🎙️', name: 'Plaudertasche', desc: 'Sprich 10 Sätze richtig nach.', test: () => state.stats.spoken >= 10 },
    { id: 'rev', icon: '🔁', name: 'Wiederholer', desc: 'Schließe 10 Wiederholungen ab.', test: () => state.stats.reviews >= 10 }
  ];
  function checkAchievements() {
    const out = [];
    ACHIEVEMENTS.forEach((a) => { if (!state.ach[a.id] && a.test()) { state.ach[a.id] = Date.now(); out.push(a); } });
    return out;
  }

  /* ---------------- Ansicht: Üben ---------------- */
  function renderPractice() {
    const learned = learnedItems();
    const due = learned.filter((w) => state.words[w.pl].due <= Date.now()).length;
    const tiles = [
      ['review', '🔁', 'Wiederholung', learned.length < 4 ? 'Noch keine Wörter gelernt' : `${due} Wörter fällig · bringt +1 ❤️`, learned.length >= 4],
      ['mistakes', '🩹', 'Fehler üben', state.mistakes.length ? `${state.mistakes.length} Fehler zum Üben` : 'Keine offenen Fehler', state.mistakes.length > 0],
      ['listen', '🎧', 'Hörtraining', canListen() ? 'Verstehen & Diktat' : 'Polnische Stimme fehlt', canListen() && learned.length >= 4],
      ['speak', '🎙️', 'Sprechtraining', SR ? 'Nachsprechen mit Spracherkennung' : 'Nur in Chrome/Edge', !!SR && learned.length >= 4],
      ['speed', '⚡', 'Blitzrunde', '90 Sekunden – so viele wie möglich', learned.length >= 8]
    ];
    viewEl.innerHTML = `<h1 class="page-title">Üben</h1><p class="page-sub">Festige, was du gelernt hast. Wörter werden nach dem Prinzip der verteilten Wiederholung fällig.</p>
      <div class="tile-grid">${tiles.map(([id, ic, t, d, on]) => `<button class="practice-tile ${on ? '' : 'disabled'}" data-p="${id}"><span class="pt-ico">${ic}</span><b>${t}</b><span>${d}</span></button>`).join('')}</div>
      <h2 class="section-title">Einheiten wiederholen</h2>
      <div class="card">${UNITS.filter((u) => unitProg(u).level >= 1).map((u) => `<div class="word-row"><span class="em">${u.icon}</span><div class="grow"><div class="pl">${esc(u.title)}</div><div class="de">${unitProg(u).level >= LEVELS ? '👑 Gemeistert' : `Stufe ${unitProg(u).level + 1}/${LEVELS}`}</div></div><button class="btn ghost" data-up="${u.index}" style="min-height:40px;padding:8px 14px">Üben</button></div>`).join('') || '<div class="empty"><div class="em">🌱</div>Schließe die erste Stufe einer Einheit ab, um sie hier zu wiederholen.</div>'}</div>`;
    viewEl.onclick = (e) => {
      const p = e.target.closest('[data-p]');
      if (p) return ({ review: () => startReview(true), mistakes: startMistakes, listen: startListening, speak: startSpeaking, speed: startSpeed })[p.dataset.p]();
      const up = e.target.closest('[data-up]');
      if (up) { const u = UNITS[+up.dataset.up]; startLesson({ kind: 'unitPractice', unit: u, title: u.title, exercises: mixExercises(LEVEL_MIX[Math.min(4, Math.max(1, unitProg(u).level))], wordItems(u), sentItems(u)).slice(0, 12), hearts: false }); }
    };
  }

  /* ---------------- Ansicht: Vokabeln ---------------- */
  let wordFilter = 'learned', wordQuery = '';
  function renderWords() {
    const learned = new Set(learnedWords());
    viewEl.innerHTML = `<h1 class="page-title">Vokabeln</h1><p class="page-sub">${learned.size} von ${WORDS.size} Wörtern gelernt. Die Balken zeigen, wie gut du ein Wort kannst.</p>
      <div class="row" style="flex-wrap:wrap;margin-bottom:14px">
        <input class="input grow" id="wq" placeholder="Suchen (Polnisch oder Deutsch) …" value="${esc(wordQuery)}" style="min-width:200px">
        <div class="seg">${[['learned', 'Gelernt'], ['weak', 'Schwach'], ['all', 'Alle']].map(([k, n]) => `<button class="${wordFilter === k ? 'on' : ''}" data-f="${k}">${n}</button>`).join('')}</div>
      </div><div id="wlist"></div>`;
    const draw = () => {
      const q = plain(wordQuery.toLowerCase().trim());
      let html = '';
      UNITS.forEach((u) => {
        const ws = wordItems(u).filter((w) => {
          if (wordFilter === 'learned' && !learned.has(w.pl)) return false;
          if (wordFilter === 'weak' && !(learned.has(w.pl) && state.words[w.pl].s < 3)) return false;
          if (q && !plain(w.pl.toLowerCase()).includes(q) && !plain(w.de.toLowerCase()).includes(q)) return false;
          return true;
        });
        if (ws.length) html += `<h2 class="section-title">${u.icon} ${esc(u.title)}</h2><div class="card word-list">${ws.map(wordRow).join('')}</div>`;
      });
      $('#wlist').innerHTML = html || `<div class="empty"><div class="em">📭</div>${wordFilter === 'learned' && !learned.size ? 'Starte eine Lektion, um deine ersten Wörter zu lernen.' : 'Nichts gefunden.'}</div>`;
    };
    draw();
    $('#wq').oninput = (e) => { wordQuery = e.target.value; draw(); };
    viewEl.onclick = (e) => {
      const f = e.target.closest('[data-f]'); if (f) { wordFilter = f.dataset.f; renderWords(); return; }
      const s = e.target.closest('[data-say]'); if (s) say(s.dataset.say);
    };
  }

  /* ---------------- Ansicht: Aussprache ---------------- */
  function renderAlphabet() {
    viewEl.innerHTML = `<h1 class="page-title">Aussprache</h1>
      <p class="page-sub">Polnisch wird fast so gesprochen, wie es geschrieben wird. Tippe auf eine Karte, um das Beispielwort zu hören.</p>
      ${!canListen() ? `<div class="card" style="border-color:var(--gold)">🔇 <b>Keine polnische Stimme gefunden.</b> <span class="muted">Unter Windows: Einstellungen → Zeit und Sprache → Sprache → „Polnisch" hinzufügen (mit Sprachausgabe). In Microsoft Edge sind polnische Online-Stimmen bereits enthalten.</span></div><p></p>` : ''}
      <div class="card"><b>🎯 Die goldene Regel:</b> Betont wird (fast) immer die <b>vorletzte Silbe</b>: Pol-<b>ska</b>, dzię-<b>ku</b>-ję, War-<b>sza</b>-wa.</div>
      <h2 class="section-title">Buchstaben & Laute</h2>
      <div class="alpha-grid">${ALPHABET.map(([l, s, ex, de]) => `<button class="alpha-card" data-say="${esc(ex)}"><div class="letter">${esc(l)}</div><div class="sound">${esc(s)}</div><div class="ex">🔊 ${esc(ex)} <span class="muted small">– ${esc(de)}</span></div></button>`).join('')}</div>
      <h2 class="section-title">Weich vs. hart</h2>
      <div class="card tip-content"><table>
        <tr><th>hart</th><th>weich</th><th>Beispiel</th></tr>
        <tr><td>sz</td><td>ś / si</td><td><button class="link-btn" data-say="szyja">szyja</button> – <button class="link-btn" data-say="siano">siano</button></td></tr>
        <tr><td>cz</td><td>ć / ci</td><td><button class="link-btn" data-say="czas">czas</button> – <button class="link-btn" data-say="ciasto">ciasto</button></td></tr>
        <tr><td>ż / rz</td><td>ź / zi</td><td><button class="link-btn" data-say="żona">żona</button> – <button class="link-btn" data-say="zima">zima</button></td></tr>
        <tr><td>dż</td><td>dź / dzi</td><td><button class="link-btn" data-say="dżem">dżem</button> – <button class="link-btn" data-say="dzień">dzień</button></td></tr>
      </table><p class="muted small">Harte Laute sprichst du mit zurückgezogener Zunge, weiche mit der Zunge am Gaumen (fast wie ein „i" dahinter).</p></div>
      <h2 class="section-title">Zungenbrecher</h2>
      <div class="card">${TONGUE_TWISTERS.map(([pl, de], i) => `<div class="word-row"><button class="speak-btn" data-say="${esc(pl)}">🔊</button><div class="grow"><div class="pl">${esc(pl)}</div><div class="de">${esc(de)}</div></div><button class="btn ghost" data-tw="${i}" style="min-height:40px;padding:8px 12px">🎙️</button></div>`).join('')}</div>`;
    viewEl.onclick = (e) => {
      const s = e.target.closest('[data-say]'); if (s) { if (!canListen() && hasTTS && !plVoice()) toast('Keine polnische Stimme installiert.'); say(s.dataset.say); return; }
      const t = e.target.closest('[data-tw]'); if (t) startTwister(+t.dataset.tw);
    };
  }

  /* ---------------- Ansicht: Profil ---------------- */
  function renderProfile() {
    const li = levelInfo();
    const st = state.stats;
    const acc = st.answers ? Math.round((st.correct / st.answers) * 100) : 0;
    const crowns = UNITS.reduce((a, u) => a + unitProg(u).level, 0);
    const days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ k: dayKey(d), l: d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', ''), today: i === 0 }); }
    const max = Math.max(state.goal, ...days.map((d) => state.daily[d.k] || 0));
    viewEl.innerHTML = `<h1 class="page-title">Profil</h1>
      <div class="card row"><div style="font-size:54px">${MASCOT}</div><div class="grow"><b style="font-size:20px">Level ${li.lvl}</b>
        <div class="bar" style="margin:8px 0"><i style="width:${(li.rest / li.need) * 100}%"></i></div>
        <div class="muted small">${li.rest} / ${li.need} XP bis Level ${li.lvl + 1} · dabei seit ${new Date(state.created).toLocaleDateString('de-DE')}</div></div></div>
      <h2 class="section-title">Statistik</h2>
      <div class="stat-grid">
        <div class="stat-box"><span class="sico">🔥</span><div><b>${currentStreak()}</b><span>Tage Serie (Rekord ${state.bestStreak})</span></div></div>
        <div class="stat-box"><span class="sico">⭐</span><div><b>${state.xp}</b><span>XP gesamt</span></div></div>
        <div class="stat-box"><span class="sico">📖</span><div><b>${learnedWords().length}</b><span>Wörter gelernt</span></div></div>
        <div class="stat-box"><span class="sico">👑</span><div><b>${crowns}/${UNITS.length * LEVELS}</b><span>Stufen abgeschlossen</span></div></div>
        <div class="stat-box"><span class="sico">✅</span><div><b>${st.lessons}</b><span>Lektionen</span></div></div>
        <div class="stat-box"><span class="sico">🎯</span><div><b>${acc}%</b><span>Genauigkeit</span></div></div>
        <div class="stat-box"><span class="sico">⏱️</span><div><b>${Math.round(st.seconds / 60)} Min.</b><span>Lernzeit</span></div></div>
        <div class="stat-box"><span class="sico">🎙️</span><div><b>${st.spoken}</b><span>Sätze gesprochen</span></div></div>
      </div>
      <h2 class="section-title">Diese Woche</h2>
      <div class="card"><div class="week-chart">${days.map((d) => { const v = state.daily[d.k] || 0; return `<div class="col ${d.today ? 'today' : ''}"><em>${v || ''}</em><i style="height:${(v / max) * 100}%"></i><small>${d.l}</small></div>`; }).join('')}</div>
      <p class="muted small" style="margin-bottom:0">Tagesziel: ${state.goal} XP</p></div>
      <h2 class="section-title">Erfolge (${Object.keys(state.ach).length}/${ACHIEVEMENTS.length})</h2>
      <div class="card">${ACHIEVEMENTS.map((a) => `<div class="ach ${state.ach[a.id] ? '' : 'locked'}"><div class="ach-ico">${a.icon}</div><div class="grow"><b>${esc(a.name)}</b><span class="muted small">${esc(a.desc)}</span></div>${state.ach[a.id] ? '✅' : ''}</div>`).join('')}</div>`;
    viewEl.onclick = null;
  }

  /* ---------------- Ansicht: Einstellungen ---------------- */
  function renderSettings() {
    const s = S();
    const vs = plVoices();
    const tg = (key, label, sub) => `<div class="setting-row"><div class="lbl"><b>${label}</b><small>${sub}</small></div><label class="toggle"><input type="checkbox" data-set="${key}" ${s[key] ? 'checked' : ''}><span></span></label></div>`;
    viewEl.innerHTML = `<h1 class="page-title">Einstellungen</h1>
      <div class="card">
        <div class="setting-row"><div class="lbl"><b>Tagesziel</b><small>XP pro Tag</small></div><div class="seg">${[10, 20, 30, 50].map((g) => `<button class="${state.goal === g ? 'on' : ''}" data-goal="${g}">${g}</button>`).join('')}</div></div>
        ${tg('sound', 'Soundeffekte', 'Töne bei richtigen und falschen Antworten')}
        ${tg('hearts', 'Herzen', 'Fehler in Lektionen kosten Herzen')}
        ${tg('listen', 'Hörübungen', 'Übungen mit Sprachausgabe')}
        ${tg('speak', 'Sprechübungen', SR ? 'Nachsprechen mit Mikrofon' : 'Von diesem Browser nicht unterstützt')}
        ${tg('unlockAll', 'Alle Einheiten freischalten', 'Frei durch den Kurs springen')}
        <div class="setting-row"><div class="lbl"><b>Design</b><small>Hell, dunkel oder wie das System</small></div><div class="seg">${[['auto', 'Auto'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([k, n]) => `<button class="${s.theme === k ? 'on' : ''}" data-theme="${k}">${n}</button>`).join('')}</div></div>
      </div>
      <h2 class="section-title">Sprachausgabe</h2>
      <div class="card">
        ${!hasTTS ? '<p>Dein Browser unterstützt keine Sprachausgabe.</p>' : vs.length ? `
        <div class="setting-row"><div class="lbl"><b>Stimme</b><small>${vs.length} polnische Stimme(n) gefunden</small></div>
          <select class="input" id="voiceSel" style="max-width:220px"><option value="">Automatisch</option>${vs.map((v) => `<option ${s.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>
        <div class="setting-row"><div class="lbl"><b>Sprechtempo</b></div><div class="seg">${[[0.7, 'Langsam'], [0.9, 'Normal'], [1.05, 'Schnell']].map(([r, n]) => `<button class="${s.rate === r ? 'on' : ''}" data-rate="${r}">${n}</button>`).join('')}</div></div>
        <div class="setting-row"><div class="lbl"><b>Test</b><small>„Dzień dobry! Jak się masz?"</small></div><button class="btn blue" id="ttsTest" style="min-height:40px">🔊 Anhören</button></div>`
        : `<p><b>🔇 Keine polnische Stimme gefunden.</b></p><p class="muted">Hörübungen werden dann automatisch durch andere Übungen ersetzt. So bekommst du eine Stimme:</p>
          <ul class="muted"><li><b>Microsoft Edge</b> bringt polnische Online-Stimmen mit – App einfach in Edge öffnen.</li><li><b>Windows:</b> Einstellungen → Zeit und Sprache → Sprache & Region → Sprache hinzufügen → „Polski" (mit Sprachausgabe). Danach Browser neu starten.</li><li><b>iPhone / iPad:</b> Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Polnisch → Stimme laden (z. B. „Zosia"). Danach die App neu öffnen.</li><li><b>Android:</b> Einstellungen → Sprachausgabe → Google-Sprachausgabe → Polnisch installieren.</li></ul>`}
      </div>
      <h2 class="section-title">Daten</h2>
      <div class="card">
        <div class="setting-row"><div class="lbl"><b>Fortschritt sichern</b><small>Als Datei herunterladen</small></div><button class="btn ghost" id="exp" style="min-height:40px">Exportieren</button></div>
        <div class="setting-row"><div class="lbl"><b>Fortschritt laden</b><small>Aus einer Sicherungsdatei</small></div><button class="btn ghost" id="imp" style="min-height:40px">Importieren</button><input type="file" id="impFile" accept="application/json" hidden></div>
        <div class="setting-row"><div class="lbl"><b>Zurücksetzen</b><small>Löscht deinen gesamten Fortschritt</small></div><button class="btn wrong" id="reset" style="min-height:40px">Zurücksetzen</button></div>
      </div>
      <p class="muted small" style="text-align:center;margin-top:24px">Bober · ${UNITS.length} Einheiten · ${WORDS.size} Wörter · ${ALL_SENTS.length} Sätze · Daten bleiben lokal in deinem Browser.</p>`;

    viewEl.onclick = (e) => {
      const g = e.target.closest('[data-goal]'); if (g) { state.goal = +g.dataset.goal; save(); render(); return; }
      const t = e.target.closest('[data-theme]'); if (t) { s.theme = t.dataset.theme; save(); render(); return; }
      const r = e.target.closest('[data-rate]'); if (r) { s.rate = +r.dataset.rate; save(); render(); say('Dzień dobry!'); return; }
    };
    $$('[data-set]', viewEl).forEach((c) => c.onchange = () => {
      s[c.dataset.set] = c.checked;
      if (c.dataset.set === 'listen') temp.listenOffUntil = 0;
      if (c.dataset.set === 'speak') temp.speakOffUntil = 0;
      save(); renderTop();
    });
    const vsel = $('#voiceSel'); if (vsel) vsel.onchange = () => { s.voice = vsel.value; save(); say('Dzień dobry!'); };
    const tt = $('#ttsTest'); if (tt) tt.onclick = () => say('Dzień dobry! Jak się masz?');
    $('#exp').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bober-fortschritt-${dayKey()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $('#imp').onclick = () => $('#impFile').click();
    $('#impFile').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (typeof data !== 'object' || typeof data.xp !== 'number') throw new Error('Ungültig');
        const d = defaults();
        state = { ...d, ...data, stats: { ...d.stats, ...data.stats }, settings: { ...d.settings, ...data.settings } };
        save(); render(); toast('Fortschritt geladen ✔');
      } catch (err) { toast('Die Datei konnte nicht gelesen werden.'); }
    };
    $('#reset').onclick = () => {
      showModal(`<h2>Alles zurücksetzen?</h2><p>XP, Serie, gelernte Wörter und Einheiten-Fortschritt werden gelöscht. Das kann nicht rückgängig gemacht werden.</p>
        <div class="row" style="margin-top:16px"><button class="btn ghost grow" data-close>Abbrechen</button><button class="btn wrong grow" id="resetYes">Ja, zurücksetzen</button></div>`);
      $('#resetYes').onclick = () => { state = defaults(); save(); closeModal(); currentView = 'learn'; render(); };
    };
  }

  /* ---------------- Start ---------------- */
  $('#brandMark').innerHTML = boberSvg(34);
  // iOS erlaubt Sprachausgabe/Audio erst nach einer Berührung: einmalig freischalten
  document.addEventListener('pointerdown', function unlock() {
    document.removeEventListener('pointerdown', unlock);
    try { if (hasTTS) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) { /* egal */ }
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { /* egal */ }
  });
  if (/[?&]debug\b/.test(location.search)) window.__bober = { get LS() { return LS; }, get state() { return state; }, UNITS, save, render };
  render();
  setInterval(() => { if (!LS) renderTop(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !LS) renderTop(); });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
