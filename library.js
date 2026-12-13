'use strict';
const recall = page === 'memory',
  favoriteKey = 'favorite-lines-v1',
  stars = new Set(stored(favoriteKey, [])),
  stats = memProgress();
let f = Number(query.get('family')) || 0,
  l = Number(query.get('line')) || 0,
  librarySide = query.get('side') === 'b' ? 'b' : 'w',
  tab = 'All',
  firstMove = '',
  position = 0;
if (!families[f]?.lines[l]) f = l = 0;
const idFor = (fi, li) => families[fi].name + '::' + families[fi].lines[li][0];
const status = (fi, li) => stats[fi + ':' + li + ':' + librarySide];
const isDue = (s) => s?.dueAt <= Date.now();
const linesCount = families.reduce((n, x) => n + x.lines.length, 0);
const startMoves = ['e4', 'd4', 'c4', 'Nf3', 'f4'];
$('app').className = 'libraryPage';
$('app').innerHTML = `<div class="libraryTitle">
 <div><div class="eyebrow">${recall ? 'Spaced repetition' : families.length + ' families · ' + linesCount + ' lines'}</div>
 <h1>${recall ? 'Memory practice' : 'Openings'}</h1></div>
 <div class="tools" id="summary"></div></div>
 <div class="libraryGrid"><aside class="surface catalog">
 <label class="search">${icon('search', 17)}<input type="search" id="search" aria-label="Search openings" placeholder="Opening, move or ECO"></label>
 <div class="quick" id="quick">${startMoves.map((x) => `<button>${x}</button>`).join('')}</div>
 <div class="segment" id="tabs">${(recall ? ['All', 'Due', 'Studied'] : ['All', 'Saved', 'Traps']).map((x) => `<button>${x}</button>`).join('')}</div>
 <div id="families" class="scroll"></div></aside>
 <section class="surface lines" id="lines"></section><aside class="surface inspect" id="inspect"></aside></div>`;
function visible() {
  const q = $('search').value.toLowerCase().trim();
  return families
    .map((fam, i) => {
      const familyMatch = (fam.name + ' ' + fam.eco).toLowerCase().includes(q);
      const ids = fam.lines.flatMap(([title, note, moves, trap], j) => {
        const key = idFor(i, j),
          s = status(i, j);
        if (
          (tab === 'Due' && !isDue(s)) ||
          (tab === 'Studied' && !s?.sessions) ||
          (tab === 'Saved' && !stars.has(key)) ||
          (tab === 'Traps' && !trap)
        )
          return [];
        if (firstMove && moves.split(' ')[0] !== firstMove) return [];
        const searchMove = startMoves.find((m) => m.toLowerCase() === q);
        const match = searchMove
          ? moves.split(' ')[0] === searchMove
          : familyMatch || title.toLowerCase().includes(q) || moves.toLowerCase().startsWith(q);
        return match ? [j] : [];
      });
      return { fam, i, ids };
    })
    .filter((x) => x.ids.length);
}
function render() {
  const rows = visible(),
    row = rows.find((x) => x.i === f) || rows[0];
  if (row) {
    if (f !== row.i || !row.ids.includes(l)) {
      position = 0;
      l = row.ids[0];
    }
    f = row.i;
  }
  document
    .querySelectorAll('#quick button,#tabs button')
    .forEach((b) =>
      b.setAttribute('aria-pressed', b.textContent === tab || b.textContent === firstMove),
    );
  const all = families.flatMap((x, i) => x.lines.map((_, j) => status(i, j)));
  $('summary').innerHTML =
    `${recall ? `<span class="stat">${all.filter((s) => s?.sessions).length} studied · ${all.filter(isDue).length} due</span>` : ''}
 <div class="segment"><button data-side="w" aria-pressed="${librarySide === 'w'}"><i class="disc w"></i>White</button><button data-side="b" aria-pressed="${librarySide === 'b'}"><i class="disc b"></i>Black</button></div>`;
  $('families').innerHTML =
    rows
      .map(
        ({ fam, i, ids }) =>
          `<button data-family="${i}" class="family ${i === f ? 'selected' : ''}"><span>${fam.name}</span><small>${ids.length}</small></button>`,
      )
      .join('') || '<p>No matches</p>';
  $('inspect').hidden = !row;
  if (!row) {
    $('lines').innerHTML =
      `<h2>${tab === 'Due' ? 'No reviews due' : 'No matching lines'}</h2><p>${tab === 'Saved' ? 'Star a variation to save it here.' : 'Try a different filter or side.'}</p><button id="clear">Show all</button>`;
    $('clear').onclick = () => {
      tab = 'All';
      firstMove = $('search').value = '';
      render();
    };
    return;
  }
  const family = families[f];
  $('lines').innerHTML = `<div class="eyebrow">ECO ${family.eco}</div><h2>${family.name}</h2>
 <p>${family.note}</p>
 <div class="lineHeading"><small>${row.ids.length} ${row.ids.length === 1 ? 'variation' : 'variations'}</small>
 ${!recall && tab === 'All' && family.lines.length > 1 ? `<a href="trainer.html?family=${f}&line=${l}&side=${librarySide}&mode=family">${icon('route', 15)}Train family</a>` : ''}</div>
 <div class="variationList scroll">${row.ids
   .map((j) => {
     const [name, note, san, trap] = family.lines[j],
       saved = stars.has(idFor(f, j)),
       s = status(f, j);
     return `<div class="variation ${j === l ? 'selected' : ''} ${s?.sessions ? 'studied' : ''}"><button class="choose" data-line="${j}"><b>${name}</b>
   <small>${Math.ceil(san.split(' ').length / 2)} moves${trap ? ' · Trap' : ''}${s?.sessions ? (isDue(s) ? ' · Due now' : ' · Studied') : ''}</small></button>
   <button class="icon star" data-star="${j}" aria-pressed="${saved}" aria-label="${saved ? 'Unsave' : 'Save'} ${escapeText(name)}">${icon('star', 17)}</button></div>`;
   })
   .join('')}</div>`;
  inspect();
  const selected = $('families').querySelector('.selected');
  if (selected && $('families').scrollHeight > $('families').clientHeight) {
    const box = $('families').getBoundingClientRect(),
      b = selected.getBoundingClientRect();
    if (b.top < box.top || b.bottom > box.bottom) $('families').scrollTop += b.top - box.top;
  }
}
function inspect() {
  const [title, note, san, trap, trapSide] = families[f].lines[l],
    tokens = san.split(' '),
    s = status(f, l),
    color = trap && !recall ? trapSide : librarySide;
  const pos = recall ? 0 : Math.min(position || tokens.length, tokens.length);
  const game = new Chess();
  for (let i = 0; i < pos; i++) game.move(tokens[i]);
  const board = game.board().flat();
  if (color === 'b') board.reverse();
  const url = `trainer.html?family=${f}&line=${l}&side=${color}`;
  const progress = recall
    ? s?.sessions
      ? `${s.sessions} sessions · ${s.lastMistakes} mistakes last time · ${isDue(s) ? 'Due now' : 'Review in ' + Math.ceil((s.dueAt - Date.now()) / 86400000) + 'd'}`
      : 'New line'
    : '';
  $('inspect').innerHTML =
    `<div class="eyebrow">${recall ? 'Recall as ' : trap ? 'Trap as ' : 'Study as '}${sideName(color)}</div><h2>${title}</h2>
 <div class="diagram" aria-label="Position after ${pos} half-moves">${board.map((p, j) => `<span class="${(Math.floor(j / 8) + j) % 2 ? 'dark' : 'light'}">${p ? pieceMarkup(p.color + p.type) : ''}</span>`).join('')}</div>
 ${recall ? `<p>${progress}</p>` : `<div class="notation scroll">${tokens.map((m, i) => `<button data-ply="${i + 1}" class="${pos === i + 1 ? 'here' : ''}">${i % 2 === 0 ? Math.floor(i / 2 + 1) + '. ' : ''}${m}</button>`).join('')}</div><p>${note}</p>`}
 <a class="button primary" href="${url}${recall ? '&mode=memory' : trap ? '&mode=trap' : ''}">${recall ? 'Start recall' : trap ? 'Practice trap' : 'Study line'}${icon('arrow-right', 16)}</a>
 ${!recall && !game.isGameOver() ? `<a class="button" href="${url}&mode=continue&ply=${pos}">${icon('bot', 17)} Play this position</a>` : ''}
 <div class="bookBar">${Book.button(color, san)}${recall ? '' : `<button data-plan title="View plan" aria-label="View plan">${icon('lightbulb', 17)} Plan</button>`}</div>`;
  const token = $('inspect').querySelector('.here');
  if (token) token.parentElement.scrollTop = token.offsetTop - token.parentElement.offsetTop - 25;
}
$('search').oninput = () => {
  firstMove = '';
  render();
};
$('quick').onclick = (e) => {
  if (e.target.tagName === 'BUTTON') {
    firstMove = firstMove === e.target.textContent ? '' : e.target.textContent;
    $('search').value = '';
    render();
  }
};
$('tabs').onclick = (e) => {
  if (e.target.tagName === 'BUTTON') {
    tab = e.target.textContent;
    render();
  }
};
$('summary').onclick = (e) => {
  const b = e.target.closest('[data-side]');
  if (b) {
    librarySide = b.dataset.side;
    render();
  }
};
$('families').onclick = (e) => {
  const b = e.target.closest('[data-family]');
  if (b) {
    f = Number(b.dataset.family);
    l = position = 0;
    render();
  }
};
$('lines').onclick = (e) => {
  const b = e.target.closest('[data-line]'),
    star = e.target.closest('[data-star]');
  if (b) {
    l = Number(b.dataset.line);
    position = 0;
    render();
    if (innerWidth <= 760)
      $('inspect').scrollIntoView({ block: 'nearest', behavior: motion.matches ? 'instant' : 'smooth' });
  }
  if (star) {
    const key = idFor(f, Number(star.dataset.star));
    if (stars.has(key)) stars.delete(key);
    else stars.add(key);
    save(favoriteKey, JSON.stringify([...stars]));
    render();
  }
};
$('inspect').onclick = (e) => {
  const [name, , san, trap, trapSide] = families[f].lines[l];
  const color = trap && !recall ? trapSide : librarySide;
  const add = e.target.closest('[data-add-book]');
  if (add) {
    Book.add(add, color, name, san);
    return;
  }
  if (e.target.closest('[data-plan]')) {
    showDialog(
      name,
      `${planDiagram(san, color, Book.find(color, san)?.note)}<a class="button primary fill" href="trainer.html?family=${f}&line=${l}&side=${color}&mode=${trap ? 'trap' : 'continue'}">${trap ? 'Practice trap' : 'Play this position'} ${icon('arrow-right', 16)}</a>`,
    );
    return;
  }
  const token = e.target.closest('[data-ply]');
  if (token) {
    position = Number(token.dataset.ply);
    inspect();
  }
};
document.addEventListener('preference', () => {
  if (!$('inspect').hidden) inspect();
});
render();
