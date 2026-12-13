'use strict';
const main = $('app');
main.className = 'homePage';
const features = [
  [0, 1, 7, 'w', 'Give up the b-pawn to draw the bishop away, then build a center with c3 and d4.'],
  [
    2,
    0,
    10,
    'b',
    'Play the Najdorf as Black. Decide how to challenge White’s center before the kingside attack arrives.',
  ],
  [5, 0, 3, 'w', 'Offer a wing pawn to pull Black’s d-pawn away from the center.'],
  [4, 1, 5, 'b', 'Challenge White’s space advantage in the Advance Variation.'],
];
let featureIndex = 0;
const colorDisc = (color) => `<i class="disc ${color}"></i>${sideName(color)}`;
function resumeCard() {
  const data = stored('opening-resume-v1', null);
  if (
    !data ||
    !['w', 'b'].includes(data.side) ||
    !['study', 'family', 'memory', 'trap'].includes(data.mode) ||
    !['guide', 'bot', 'complete'].includes(data.phase) ||
    !Array.isArray(data.played) ||
    data.played.length > 1500
  )
    return;
  const entry = data.book && Book.all().find((x) => x.id === data.book);
  const family = families[data.family],
    line = family?.lines[data.line];
  if (
    data.book
      ? !entry || entry.side !== data.side || entry.san !== data.lineSan
      : !line || line[2] !== data.lineSan
  )
    return;
  const base = entry
    ? Book.link(entry, data.mode)
    : `trainer.html?family=${data.family}&line=${data.line}&side=${data.side}&mode=${data.mode}`;
  const complete = data.phase === 'complete',
    live = data.phase === 'bot';
  const kind = live
    ? 'Stockfish'
    : data.mode === 'memory'
      ? 'Memory'
      : data.mode === 'family'
        ? 'Branches'
        : data.mode === 'trap'
          ? 'Trap'
          : 'Study';
  const count = data.played.length,
    number = Math.floor(count / 2) + 1;
  const next = count % 2 ? 'Black' : 'White';
  const description = data.finished
    ? 'Game over. Review the line or try it again.'
    : complete
      ? 'Line complete. Play the middlegame against Stockfish or repeat the opening.'
      : 'Move ' + number + ' · ' + next + ' to move';
  return {
    title: entry ? entry.name : line[0],
    subtitle: entry ? 'My repertoire' : family.name,
    side: data.side,
    description,
    kind,
    tokens: data.played,
    href: data.finished ? base : base + '&resume=1',
    action: data.finished
      ? 'Practice again'
      : complete
        ? 'View final position'
        : live
          ? 'Resume game'
          : data.mode === 'memory'
            ? 'Resume recall'
            : 'Resume study',
    again: !data.finished && count > 0 ? base : null,
  };
}
function diagram(tokens, color) {
  const g = new Chess();
  let last;
  for (const san of tokens) last = g.move(san, { strict: true });
  const cells = g.board().flat();
  if (color === 'b') cells.reverse();
  return `<div class="diagram homeBoard" aria-hidden="true">${cells
    .map((p, i) => {
      const index = color === 'w' ? i : 63 - i;
      const sq = 'abcdefgh'[index % 8] + (8 - Math.floor(index / 8));
      return `<span class="${(i + Math.floor(i / 8)) % 2 ? 'dark' : 'light'} ${last && (sq === last.from || sq === last.to) ? 'last' : ''}">${p ? pieceMarkup(p.color + p.type) : ''}</span>`;
    })
    .join('')}</div>`;
}
function feature() {
  let item = resumeCard(),
    board;
  if (item)
    try {
      board = diagram(item.tokens, item.side);
    } catch {
      item = null;
    }
  const returning = !!item;
  if (!item) {
    const [fi, li, ply, side, description] = features[featureIndex],
      family = families[fi],
      line = family.lines[li];
    item = {
      title: line[0],
      subtitle: family.name,
      side,
      description,
      kind: 'Guided study',
      href: `trainer.html?family=${fi}&line=${li}&side=${side}`,
      action: 'Study as ' + sideName(side),
    };
    board = diagram(line[2].split(' ').slice(0, ply), side);
  }
  $('feature').innerHTML = `<div class="featureCopy">
 <div class="featureType">${icon(returning ? 'rotate-ccw' : 'book-open', 16)} ${returning ? 'Continue learning' : 'Featured opening'}</div>
 <div class="featureName"><div class="featureSub">${escapeText(item.subtitle)}</div><h1>${escapeText(item.title)}</h1></div>
 <div class="featureMeta">${colorDisc(item.side)}<span></span>${item.kind}</div>
 <p>${item.description}</p>
 <div class="featureActions"><a class="button primary" id="continueStudy" href="${item.href}">${item.action}${icon('arrow-right', 17)}</a>
 ${returning ? (item.again ? `<a class="again" href="${item.again}">Restart</a>` : '') : `<div class="pickFeature">${bubble('prevFeature', 'chevron-left', 'Previous opening')}${bubble('nextFeature', 'chevron-right', 'Next opening')}</div>`}</div></div>
 <a href="${item.href}" class="featureBoard" aria-label="${item.action} · ${escapeText(item.title)}">${board}</a>`;
  if (!returning)
    for (const [id, delta] of [
      ['prevFeature', -1],
      ['nextFeature', 1],
    ])
      $(id).onclick = () => {
        featureIndex = (featureIndex + features.length + delta) % features.length;
        feature();
        $(id).focus({ preventScroll: true });
      };
}
function reviews() {
  const stats = memProgress(),
    items = new Map();
  const add = (key, label, group, side, href) => {
    const record = stats[key];
    if (record?.sessions > 0 && Number.isFinite(record.dueAt))
      items.set(key, { ...record, label, group, side, href });
  };
  for (const [i, f] of families.entries())
    for (const [j, l] of f.lines.entries())
      for (const side of ['w', 'b'])
        add(
          i + ':' + j + ':' + side,
          l[0],
          f.name,
          side,
          `trainer.html?family=${i}&line=${j}&side=${side}&mode=memory`,
        );
  for (const entry of Book.all())
    add(Book.progressKey(entry), entry.name, 'My repertoire', entry.side, Book.link(entry, 'memory'));
  return [...items.values()].sort((a, b) => a.dueAt - b.dueAt);
}
function reviewRows(items) {
  return items
    .map((x) => {
      const days = Math.ceil((x.dueAt - Date.now()) / 86400000);
      return `<a class="reviewRow" href="${x.href}"><i class="disc ${x.side}" aria-hidden="true"></i>
 <span><strong>${escapeText(x.label)}</strong><small>${escapeText(x.group)} · ${sideName(x.side)}</small></span>
 <small class="${days <= 0 ? 'dueNow' : ''}">${days <= 0 ? 'Due now' : days === 1 ? 'Within 24h' : 'In ' + days + ' days'}</small>${icon('chevron-right', 15)}</a>`;
    })
    .join('');
}
function dashboard() {
  const items = reviews(),
    now = Date.now(),
    due = items.filter((x) => x.dueAt <= now),
    mastered = items.filter((x) => x.streak >= 3);
  const sum = (key) => items.reduce((n, x) => n + (x[key] || 0), 0);
  const attempts = sum('attempts');
  const accuracy = attempts ? Math.round((100 * sum('correct')) / attempts) + '%' : '—';
  const scores = [
    [accuracy, 'Accuracy'],
    [mastered.length, 'Mastered'],
    [due.length, 'Due now'],
  ];
  $('dashboard').innerHTML =
    `<div class="homeHeading"><h2>Your progress</h2>${bubble('metrics', 'circle-help', 'How progress is measured')}</div>
 <div class="scores">${scores.map(([value, label]) => `<div><strong>${value}</strong><small>${label}</small></div>`).join('')}</div>
 <div class="homeHeading reviewHead"><h3>Next reviews</h3>${items.length > 2 ? '<button id="showReviews">View all ' + icon('arrow-up-right', 14) + '</button>' : ''}</div>
 ${items.length ? reviewRows(items.slice(0, 2)) : `<div class="firstReview"><p>Complete a line from memory to schedule your first review.</p><a href="memory.html">Choose a line ${icon('arrow-right', 15)}</a></div>`}`;
  $('metrics').onclick = () =>
    showDialog(
      'Your progress',
      `<div class="homeAbout"><h3>Recall accuracy</h3><p>Moves you found on the first try without hints, across completed recall sessions since v16. ${attempts ? sum('correct') + ' of ' + attempts + ' moves.' : 'Your first completed recall will set your accuracy.'}</p><h3>Mastered</h3><p>Three consecutive clean recalls of the same line and color. A missed move or hint resets the streak.</p><h3>Next reviews</h3><p>Review after 1, 3, 7 and then 14 days as your streak grows. A mistake brings the line back in a day. Your library and repertoire share progress for identical lines.</p></div>`,
    );
  if ($('showReviews'))
    $('showReviews').onclick = () =>
      showDialog('Review schedule', `<div class="scroll reviewList">${reviewRows(items)}</div>`);
}
function homeScreen() {
  const entries = Book.all(),
    passed = stored('endgames-v2', {}),
    studied = lessons.filter((x) => passed[x.id]).length;
  const modes = [
    [
      'openings',
      'book-open',
      'Openings',
      families.length + ' families · ' + families.reduce((n, f) => n + f.lines.length, 0) + ' lines',
    ],
    [
      'repertoire',
      'library-big',
      'Repertoire',
      entries.length
        ? entries.filter((x) => x.side === 'w').length +
          ' White · ' +
          entries.filter((x) => x.side === 'b').length +
          ' Black'
        : 'Build your own lines',
    ],
    ['memory', 'brain', 'Memory', 'Recall your moves'],
    [
      'endgames',
      'graduation-cap',
      'Endgames',
      studied ? studied + ' of ' + lessons.length + ' complete' : lessons.length + ' guided lessons',
    ],
    ['play', 'swords', 'Play', 'Stockfish or two players'],
  ];
  main.innerHTML = `<div class="homeGrid"><section class="surface" id="feature"></section><section class="surface" id="dashboard"></section></div>
 <h2 class="modeHeading">Training modes</h2>
 <section class="modeGrid">${modes.map(([file, art, title, info]) => `<a href="${file}.html" class="surface modeLink"><span class="modeIcon">${icon(art, 23)}</span>${icon('arrow-up-right', 16)}<h3>${title}</h3><small>${info}</small></a>`).join('')}</section>
 <footer class="homeFoot"><small>The Quiet Square · v16 beta</small><button id="about">About &amp; credits</button><button id="reportHome">${icon('feedback', 15)} Report an issue</button></footer>`;
  feature();
  dashboard();
  $('reportHome').onclick = () => $('feedback').click();
  $('about').onclick = aboutStudio;
}
homeScreen();
window.addEventListener('pageshow', (event) => {
  if (event.persisted) homeScreen();
});
window.addEventListener('storage', () => {
  if (!modal.open) homeScreen();
});
document.addEventListener('preference', feature);
