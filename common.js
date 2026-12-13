'use strict';
const $ = (id) => document.getElementById(id);
const page = document.body.dataset.page,
  query = new URLSearchParams(location.search);
const activePage =
  page === 'trainer'
    ? query.has('book')
      ? 'repertoire'
      : query.get('mode') === 'memory'
        ? 'memory'
        : 'openings'
    : page;
const sideName = (side) => (side === 'b' ? 'Black' : 'White'),
  other = (side) => (side === 'w' ? 'b' : 'w');
const pieceNames = { k: 'king', q: 'queen', r: 'rook', n: 'knight', b: 'bishop', p: 'pawn' };
const icon = (name, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${artwork[name]}</svg>`;
const bubble = (id, name, tip) =>
  `<button class="icon" id="${id}" aria-label="${tip}" title="${tip}">${icon(name)}</button>`;
const escapeText = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const options = (items, chosen) =>
  Object.entries(items)
    .map(
      ([id, name]) =>
        `<option value="${id}" ${id === String(chosen) ? 'selected' : ''}>${escapeText(name)}</option>`,
    )
    .join('');
function read(key, fallback = '') {
  try {
    return localStorage.getItem('quiet-square-' + key) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, v) {
  try {
    localStorage.setItem('quiet-square-' + key, v);
  } catch {}
}
function stored(key, fallback) {
  try {
    return JSON.parse(read(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
const settings = {
  board: [
    'Board color',
    {
      forest: 'Sage',
      walnut: 'Walnut',
      blue: 'Ocean',
      grey: 'Slate',
      rose: 'Rose',
      purple: 'Lavender',
      maple: 'Maple',
    },
  ],
  pieces: [
    'Pieces',
    { cburnett: 'Classic', merida: 'Book · Merida', chessnut: 'Chessnut', unicode: 'Symbols' },
  ],
  'move-sound': [
    'Move sound',
    { wood: 'Wood', soft: 'Soft', classic: 'Classic', glass: 'Glass', arcade: 'Arcade' },
  ],
  speed: ['Animation', { balanced: 'Balanced', quick: 'Quick', slow: 'Slow' }],
  strength: ['Bot level', { club: 'Club', easy: 'Casual', expert: 'Expert' }],
};
const prefs = {};
for (const [key, [, values]] of Object.entries(settings))
  prefs[key] = Object.hasOwn(values, read(key)) ? read(key) : Object.keys(values)[0];
prefs.sound = read('sound', 'on') !== 'off';
prefs.eval = read('evaluation', 'on') === 'on';
prefs.popup = read('endgame-popups') === 'on';
prefs.arrows = read('arrows', 'on') !== 'off';
document.body.dataset.theme = prefs.board;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function timing() {
  const [glide, wait] = { quick: [160, 340], balanced: [285, 740], slow: [500, 1250] }[prefs.speed];
  return { glide: motion.matches ? 0 : glide, wait };
}
function pieceMarkup(code) {
  const [color, type] = code;
  if (prefs.pieces === 'unicode')
    return `<span class="glyph ${color}">${{ k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }[type]}</span>`;
  return `<img alt="" draggable="false" src="assets/pieces/${prefs.pieces}/${color}${type.toUpperCase()}.svg">`;
}
const pages = [
  ['home', 'house', 'Home', 'index'],
  ['index', 'swords', 'Play', 'play'],
  ['openings', 'book-open', 'Openings'],
  ['repertoire', 'library-big', 'Repertoire'],
  ['memory', 'brain', 'Memory'],
  ['endgames', 'graduation-cap', 'Endgames'],
];
$('top').innerHTML = `<div class="bar">
<a href="index.html" class="brand"><span class="logo"><img src="assets/pieces/cburnett/wN.svg" alt=""></span>The Quiet Square</a>
<nav aria-label="Main">${pages.map(([id, i, label, file = id]) => `<a href="${file}.html" aria-label="${label}" ${activePage === id ? 'aria-current="page"' : ''}>${icon(i, 17)}<span>${label}</span></a>`).join('')}</nav>
<div class="tools">${bubble('feedback', 'feedback', 'Report an issue')}${bubble('sound', 'volume-2', 'Sound')}${bubble('settings', 'settings-2', 'Settings')}</div></div>`;
function soundButton() {
  $('sound').innerHTML = icon(prefs.sound ? 'volume-2' : 'volume-x');
  $('sound').title = prefs.sound ? 'Mute sound' : 'Enable sound';
  $('sound').setAttribute('aria-pressed', prefs.sound);
}
soundButton();
let audio;
function unlock() {
  if (!prefs.sound || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  } catch {}
}
document.addEventListener('pointerdown', unlock, { passive: true });
function chime(capture = false, finish = false) {
  if (!prefs.sound || !audio) return;
  const [freq, len, wave] = {
    wood: [460, 0.083, 'sine'],
    classic: [770, 0.065, 'triangle'],
    soft: [360, 0.076, 'sine'],
    glass: [1080, 0.23, 'sine'],
    arcade: [545, 0.11, 'square'],
  }[prefs['move-sound']];
  const tone = (f, t, d, v) => {
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.type = wave;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * (finish || len > 0.15 ? 1 : 0.43), t + d * 0.64);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + d + 0.01);
  };
  const t = audio.currentTime;
  tone(freq * (capture ? 0.75 : 1), t, len, wave === 'square' ? 0.025 : 0.115);
  if (capture || finish)
    tone(freq * (finish ? 1.5 : 0.66), t + (finish ? 0.115 : 0.045), finish ? 0.23 : len, 0.055);
}
$('sound').onclick = () => {
  prefs.sound = !prefs.sound;
  save('sound', prefs.sound ? 'on' : 'off');
  soundButton();
  unlock();
  chime();
};
const modal = $('modal');
function showDialog(title, html, locked = false) {
  if (modal.open) modal.close();
  modal.innerHTML = `<div class="dialogHead"><h2 id="dialogLabel">${title}</h2>${bubble('close', 'x', 'Close')}</div>${html}`;
  modal.setAttribute('aria-labelledby', 'dialogLabel');
  $('close').onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal && !locked) {
      const b = modal.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
        modal.close();
    }
  };
  modal.showModal();
}
const toggle = (key, label) =>
  `<label class="setting">${label}<input type="checkbox" role="switch" data-pref="${key}" ${prefs[key] ? 'checked' : ''}></label>`;
$('settings').onclick = () => {
  showDialog(
    'Settings',
    Object.entries(settings)
      .map(
        ([k, [label, values]]) =>
          `<label class="setting">${label}<select data-pref="${k}">${options(values, prefs[k])}</select></label>`,
      )
      .join('') +
      toggle('eval', 'Evaluation bar') +
      toggle('arrows', 'Guided arrows') +
      toggle('popup', 'Endgame result popups') +
      `<button id="done" class="primary fill">Done</button>`,
  );
  $('done').onclick = () => modal.close();
  modal.querySelectorAll('[data-pref]').forEach(
    (el) =>
      (el.onchange = () => {
        const key = el.dataset.pref;
        const value = el.type === 'checkbox' ? el.checked : el.value;
        prefs[key] = value;
        save(
          { eval: 'evaluation', popup: 'endgame-popups' }[key] || key,
          typeof value === 'boolean' ? (value ? 'on' : 'off') : value,
        );
        document.body.dataset.theme = prefs.board;
        if (key === 'move-sound') chime();
        document.dispatchEvent(new CustomEvent('preference', { detail: key }));
      }),
  );
};
const memKey = 'memory-progress-v1',
  memProgress = () => stored(memKey, {});
function saveSession(key, errors, decisions, missed) {
  const data = memProgress(),
    before = data[key] || {},
    streak = errors ? 0 : (before.streak || 0) + 1;
  const days = [1, 1, 3, 7, 14][Math.min(4, streak)],
    now = Date.now();
  data[key] = {
    sessions: (before.sessions || 0) + 1,
    attempts: (before.attempts || 0) + decisions,
    correct: (before.correct || 0) + Math.max(0, decisions - missed),
    streak,
    bestStreak: Math.max(before.bestStreak || 0, streak),
    lastMistakes: errors,
    lastCompleted: now,
    dueAt: now + days * 86400000,
  };
  save(memKey, JSON.stringify(data));
  return days;
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener(
    'load',
    () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}),
    { once: true },
  );
}

// Reports stay in the browser until the player explicitly shares the draft.
function projectURL() {
  const host = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if (!host) return '';
  const slug = location.pathname.split('/')[1];
  const repo = slug && !slug.endsWith('.html') ? slug : location.hostname;
  return /^[a-z0-9][\w.-]*$/i.test(repo) ? 'https://github.com/' + host[1] + '/' + repo : '';
}
function aboutStudio() {
  const repo = projectURL();
  showDialog(
    'The Quiet Square',
    `<div class="homeAbout">
  <p>Version 16 · Public beta</p>
  <h3>Offline practice</h3><p>Lessons and Stockfish run in your browser. Load the app once online to cache it, or extract the complete download and open index.html.</p>
  <h3>Your data</h3><p>This app saves progress in this browser. Clearing site data removes it. Repertoire → Backup exports saved lines, their notes and their review schedules.</p>
  <h3>Credits</h3><p>Stockfish.js 17.1, chess.js, Lucide, Fontsource and the Cburnett, Merida and Chessnut artists. Guidance follows selected examples. Engine suggestions can differ.</p>
  <div class="creditLinks"><a href="THIRD_PARTY.md" target="_blank" rel="noopener">Credits and sources</a><a href="LICENSE" target="_blank" rel="noopener">GPLv3</a><a href="https://github.com/nmrugg/stockfish.js/tree/602fd7e1a571a2be71f242942db90483731f2a1f" target="_blank" rel="noopener">Stockfish source</a>${repo ? `<a href="${repo}" target="_blank" rel="noopener">GitHub</a>` : ''}</div>
 </div>`,
  );
}
function reportIssue() {
  const repo = projectURL();
  const screen = page === 'trainer' ? 'Training' : pages.find((row) => row[0] === page)?.[2] || 'Studio';
  let context = screen;
  if (page === 'trainer' && !personal)
    context +=
      ' · ' +
      family.name +
      ' · ' +
      family.lines[selectedLine.index][0] +
      ' · ' +
      sideName(side) +
      ' · ' +
      (review ?? moves.length) +
      ' half-moves';
  if (page === 'endgames')
    context += ' · ' + lesson.title + ' · ' + (review ?? moves.length) + ' half-moves';
  if ((page === 'openings' || page === 'memory') && !$('inspect').hidden)
    context += ' · ' + families[f].name + ' · ' + families[f].lines[l][0];
  const stamp = 'The Quiet Square v16 beta · ' + context;
  showDialog(
    'Report an issue',
    `<div class="bookForm reportForm">
 <p id="reportContext">${escapeText(stamp)}</p>
 <label>Topic<select id="reportKind"><option>Incorrect line or explanation</option><option>Board or move</option><option>Stockfish</option><option>Layout</option><option>Other feedback</option></select></label>
 <label>What happened?<textarea id="reportDetail" rows="4" maxlength="1500" placeholder="What did you try and what did you expect?"></textarea></label>
 <p>${repo ? 'Review your draft on GitHub before posting.' : 'Copy or download this draft to share with the developer.'} No private notes or saved games are attached.</p>
 <div class="row"><button id="copyReport" class="primary">Copy report</button><button id="downloadReport">Download text</button></div>
 ${repo ? '<button id="githubReport">Open draft on GitHub ' + icon('arrow-up-right', 15) + '</button>' : ''}
 <p role="status" id="reportState"></p></div>`,
  );
  const report = () => $('reportKind').value + '\n' + stamp + '\n\n' + $('reportDetail').value.trim();
  const check = () => {
    if ($('reportDetail').value.trim()) return true;
    $('reportState').textContent = 'Add a short description first.';
    $('reportDetail').focus();
    return false;
  };
  $('copyReport').onclick = async () => {
    if (!check()) return;
    const state = $('reportState');
    try {
      await navigator.clipboard.writeText(report());
      state.textContent = 'Report copied.';
    } catch {
      const field = document.createElement('textarea');
      field.value = report();
      state.replaceChildren(field);
      field.select();
      if (document.execCommand('copy')) state.textContent = 'Report copied.';
    }
  };
  $('downloadReport').onclick = () => {
    if (!check()) return;
    const url = URL.createObjectURL(new Blob([report()], { type: 'text/plain;charset=utf-8' })),
      a = document.createElement('a');
    a.href = url;
    a.download = 'quiet-square-feedback.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  if (repo)
    $('githubReport').onclick = () => {
      if (!check()) return;
      const params = new URLSearchParams({
        title: screen + ' · ' + $('reportKind').value,
        body: report(),
      });
      window.open(repo + '/issues/new?' + params, '_blank', 'noopener,noreferrer');
    };
}
$('feedback').onclick = reportIssue;
