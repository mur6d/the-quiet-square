'use strict';
const ending = page === 'endgames',
  training = page === 'trainer',
  home = page === 'index';
const mode = query.get('mode'),
  memory = training && mode === 'memory',
  familyMode = training && mode === 'family';
const bookId = training ? query.get('book') : null;
const personal = bookId ? Book.all().find((x) => x.id === bookId) : null;
const bookPool = personal ? Book.all().filter((x) => x.side === personal.side) : [];
const fi = Number(query.get('family') || 0),
  li = personal ? bookPool.findIndex((x) => x.id === bookId) : Number(query.get('line') || 0);
const family = training
  ? bookId
    ? personal && {
        name: 'My repertoire',
        lines: bookPool.map((x) => {
          const source = Book.origin(x.san);
          return [escapeText(x.name), source ? families[source.fi].lines[source.li][1] : '', x.san];
        }),
      }
    : families[fi]
  : null;
if (training && (!family?.lines?.[li] || (mode === 'trap' && !family.lines[li][3]))) {
  location.replace(bookId ? 'repertoire.html' : 'openings.html');
  throw new Error('Unknown opening');
}
const lines = training
  ? family.lines.map(([name, note, san, trap], index) => ({
      name,
      note,
      tokens: san.split(' '),
      trap,
      index,
    }))
  : [];
const course = ending ? lessons : [];
let recalling = false,
  alternative = null;
let lesson,
  studyIndex,
  steps,
  labels,
  side,
  orientation,
  game,
  startFen,
  phase,
  review = null,
  moves = [],
  startBotAt = 0;
let replyTimer,
  modalTimer,
  epoch = 0,
  botChoice = null,
  manualHint = null,
  evalScore = null,
  auto = false,
  wrong = '',
  result = '',
  errors = 0,
  recorded = false,
  sessionInfo = '',
  selectedLine,
  chosenReply = '',
  showArrows = prefs.arrows,
  botFault = false;
let clockLimit = 0,
  clocks = {},
  clockStamp = 0;
const passed = stored('endgames-v2', {});
const missedMoves = new Set();
const resumeKey = 'opening-resume-v1';
// Save only the active line. History browsing and engine previews never replace it.
function rememberOpening() {
  if (!training || review !== null || Coach.preview) return;
  const index = selectedLine.index;
  const data = {
    book: personal ? bookPool[index].id : null,
    family: fi,
    line: index,
    side,
    mode: memory ? 'memory' : familyMode ? 'family' : mode === 'trap' ? 'trap' : 'study',
    lineSan: labels.join(' '),
    played: moves.map((m) => m.san),
    phase,
    startBotAt,
    errors,
    missed: [...missedMoves],
    recorded,
    finished: !!result,
  };
  save(resumeKey, JSON.stringify(data));
}
function resumeOpening() {
  const last = stored(resumeKey, null);
  if (
    !last ||
    last.side !== side ||
    last.book !== (personal?.id || null) ||
    (!personal && (last.family !== fi || last.line !== li)) ||
    last.lineSan !== labels.join(' ') ||
    last.mode !== mode ||
    !Array.isArray(last.played) ||
    last.played.length > 1500 ||
    !['guide', 'bot', 'complete'].includes(last.phase)
  )
    return false;
  if (last.phase !== 'bot' && !last.played.every((m, i) => labels[i] === m)) return false;
  if (last.phase === 'guide' && last.played.length >= labels.length) return false;
  if (last.phase === 'complete' && last.played.length !== labels.length) return false;
  const replay = new Chess(),
    history = [];
  try {
    for (const san of last.played) history.push(replay.move(san, { strict: true }));
  } catch {
    return false;
  }
  game = replay;
  moves = history;
  phase = last.phase;
  result = terminal();
  startBotAt = Math.min(moves.length, Math.max(0, Number(last.startBotAt) || 0));
  errors = Number(last.errors) || 0;
  if (Array.isArray(last.missed))
    for (const i of last.missed) if (Number.isInteger(i)) missedMoves.add(i);
  recorded = !!last.recorded;
  return true;
}
const library = `<aside id="catalog" class="catalog surface">
 <button id="browse" aria-expanded="false">${icon('book-open', 16)} Browse endgames ${icon('chevron-down', 16)}</button>
 <div class="catalogHeading"><h2>Endgames</h2><small id="count"></small></div>
 <label class="search">${icon('search', 16)}<input type="search" id="find" placeholder="Search lessons" aria-label="Search lessons"></label>
 <select id="themes" aria-label="Filter by theme"><option value="">All themes</option>${ending ? [...new Set(course.map((x) => x.group))].map((x) => `<option>${x}</option>`).join('') : ''}</select>
 <div class="lessonList scroll" id="lessonList"></div>
</aside>`;
$('app').className =
  'workspace ' + (ending ? 'withCatalog' : training ? 'withCatalog trainingDesk' : '');
$('app').innerHTML = `${ending ? library : training ? Coach.markup : ''}
<section class="arena">
 <div class="player" id="north"></div>
 <div class="boardBox">
 <div id="evaluation" role="img" aria-label="Evaluation pending" hidden><div id="whiteAdv"></div><span id="number"></span></div>
 <div class="board" id="board" role="group" aria-label="Chessboard"></div>
 </div>
 <div class="player" id="south"></div>
</section>
<aside id="desk" class="surface">
 <div id="identity"></div>
 <div id="prompt" aria-live="polite"></div>
 <div id="extra"></div>
 <div class="record"><div id="recordHead"></div><div class="scroll" id="history"></div></div>
 <div class="transport">${bubble('first', 'chevrons-left', 'Starting position')}${bubble('previous', 'chevron-left', 'Previous move')}${bubble('next', 'chevron-right', 'Next move')}${bubble('live', 'chevrons-right', 'Latest position')}<span></span>${bubble('undo', 'undo-2', 'Undo turn')}${bubble('flip', 'flip-vertical-2', 'Flip board')}</div>
 <div id="actions"></div>
</aside>`;
const board = new Board($('board'), canPlay, attempt);
function elementAction(host, fn) {
  $(host).addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]');
    if (b && !b.disabled) fn(b.dataset.action, b);
  });
}
function action(id, label, i, style = '') {
  return `<button data-action="${id}" class="${style}">${i ? icon(i, 16) : ''}${label}</button>`;
}
function listLessons(scroll = false) {
  const q = $('find').value.trim().toLowerCase(),
    filter = $('themes').value;
  const items = course
    .map((l, i) => ({ ...l, i }))
    .filter(
      (l) =>
        (!filter || filter === l.group) &&
        [l.title, l.group, l.goal, l.level].join(' ').toLowerCase().includes(q),
    );
  $('count').textContent = items.length + ' lessons';
  let group = '';
  $('lessonList').innerHTML =
    items
      .map((l) => {
        const heading = group !== l.group ? `<h3>${l.group}</h3>` : '';
        group = l.group;
        return (
          heading +
          `<button data-action="${l.i}" class="course ${l.i === studyIndex ? 'selected' : ''}" ${l.i === studyIndex ? 'aria-current="true"' : ''}>
   <span class="num ${passed[l.id] ? 'passed' : ''}">${passed[l.id] ? icon('check', 15) : String(l.i + 1).padStart(2, '0')}</span>
   <span>${l.title}<small>${l.rows.length} moves · ${passed[l.id] === 'recalled' ? 'Recalled' : l.level}</small></span></button>`
        );
      })
      .join('') || '<p class="muted">No matching lessons</p>';
  if (scroll) reveal($('lessonList'), $('lessonList').querySelector('.selected'));
}
function reveal(host, el) {
  if (!el) return;
  const box = host.getBoundingClientRect(),
    item = el.getBoundingClientRect();
  if (item.bottom > box.bottom) host.scrollTop += item.bottom - box.bottom + 5;
  else if (item.top < box.top) host.scrollTop -= box.top - item.top + 5;
}
if (ending) {
  $('find').oninput = $('themes').onchange = () => listLessons();
  $('browse').onclick = () => {
    const open = $('catalog').classList.toggle('expanded');
    $('browse').setAttribute('aria-expanded', open);
    if (open) listLessons(true);
  };
  elementAction('lessonList', (idx) => {
    $('catalog').classList.remove('expanded');
    $('browse').setAttribute('aria-expanded', 'false');
    start(Number(idx));
  });
}
function cancel() {
  epoch++;
  if (training) Coach.reset();
  clearTimeout(replyTimer);
  clearTimeout(modalTimer);
  engine.cancel();
  botChoice = manualHint = alternative = null;
  botFault = false;
  chosenReply = '';
}
function start(index = studyIndex || 0, practice = false, hide = false, resume = false) {
  recalling = ending && hide;
  cancel();
  modal.close();
  auto = false;
  wrong = result = sessionInfo = '';
  recorded = false;
  review = null;
  errors = 0;
  missedMoves.clear();
  startBotAt = 0;
  evalScore = null;
  moves = [];
  studyIndex = index;
  lesson = course[index];
  if (ending) {
    game = new Chess(lesson.fen);
    side = game.turn();
    labels = [];
    steps = [];
    const sample = new Chess(lesson.fen);
    for (const [pair, why] of lesson.rows)
      for (const san of pair.split(' ')) {
        const mv = sample.move(san);
        labels.push(mv.san);
        steps.push({ mv, why });
      }
    phase = practice ? 'bot' : 'guide';
    listLessons(true);
    try {
      history.replaceState(null, '', '#' + lesson.id);
    } catch {}
  } else {
    game = new Chess();
    side = home
      ? read('play-color') === 'b'
        ? 'b'
        : 'w'
      : personal?.side || (query.get('side') === 'b' ? 'b' : 'w');
    phase = home ? (read('opponent') === 'local' ? 'local' : 'bot') : practice ? 'bot' : 'guide';
    selectedLine = lines[li];
    labels = selectedLine?.tokens || [];
  }
  orientation = side;
  startFen = game.fen();
  clockLimit = home ? [0, 3, 5, 10, 15].find((n) => n === Number(read('time'))) || 0 : 0;
  clocks = { w: clockLimit * 60000, b: clockLimit * 60000 };
  clockStamp = 0;
  if (resume && training) resumeOpening();
  refresh();
  advance();
}
function candidates() {
  return (familyMode ? lines : [lines[li]]).filter((l) => moves.every((m, i) => l.tokens[i] === m.san));
}
function choices() {
  if (phase !== 'guide') return [];
  if (ending) return steps[moves.length] ? [steps[moves.length].mv.san] : [];
  return [
    ...new Set(
      candidates()
        .map((l) => l.tokens[moves.length])
        .filter(Boolean),
    ),
  ];
}
function currentMove() {
  if (phase !== 'guide' || review !== null || game.turn() !== side) return null;
  if (ending) return steps[moves.length]?.mv;
  const list = choices();
  if (list.length !== 1) return null;
  return new Chess(game.fen()).move(list[0]);
}
function canPlay() {
  return (
    !result &&
    !auto &&
    !(training && Coach.preview) &&
    review === null &&
    (phase === 'local' || ((phase === 'guide' || phase === 'bot') && game.turn() === side))
  );
}
function attempt(m, drag) {
  if (!canPlay()) return;
  if (phase === 'guide' && !choices().includes(m.san)) {
    errors++;
    if (memory) {
      missedMoves.add(moves.length);
      rememberOpening();
    }
    alternative = m;
    wrong =
      ending && lesson.id === 'wrong' && m.san === 'Kc8' && moves.length === 4
        ? 'Kc8 allows a8=Q+ immediately. Block the promotion square instead.'
        : memory || recalling
          ? m.san + ' is outside the example. Try again.'
          : m.san + ' is legal. You can try it against the bot.';
    if (!memory && !recalling) manualHint = currentMove();
    panel();
    paintArrow();
    return;
  }
  commit(m, drag);
}
function terminal() {
  if (game.isCheckmate()) return 'Checkmate · ' + sideName(other(game.turn())) + ' wins';
  if (game.isStalemate()) return 'Draw · Stalemate';
  if (game.isInsufficientMaterial()) return 'Draw · Insufficient material';
  if (game.isThreefoldRepetition()) return 'Draw · Threefold repetition';
  if (game.isDrawByFiftyMoves()) return 'Draw · Fifty moves';
  return '';
}
function commit(input, drag = false) {
  if (result || review !== null) return;
  if (tick()) return;
  const guided = phase === 'guide';
  const m = game.move(input);
  moves.push(m);
  // A score belongs to the position before the move, including when the bot replies.
  evalScore = null;
  cancel();
  wrong = '';
  if (clockLimit) clockStamp = performance.now();
  if (guided && training) {
    const matches = candidates();
    selectedLine =
      matches.find((row) => row.index === selectedLine.index && row.tokens.length > moves.length) ||
      matches.find((row) => row.tokens.length > moves.length) ||
      matches[0];
    labels = selectedLine.tokens;
  }
  result = terminal();
  if (guided && !choices().length) {
    phase = 'complete';
    auto = false;
    if (memory && !recorded) {
      const days = saveSession(
        personal ? Book.progressKey(personal) : fi + ':' + li + ':' + side,
        errors,
        moves.filter((m) => m.color === side).length,
        missedMoves.size,
      );
      recorded = true;
      sessionInfo = `${errors} ${errors === 1 ? 'mistake' : 'mistakes'} · Review in ${days} ${days === 1 ? 'day' : 'days'}`;
    }
    if (ending) {
      passed[lesson.id] = recalling && !errors ? 'recalled' : passed[lesson.id] || 'guided';
      save('endgames-v2', JSON.stringify(passed));
      listLessons();
    }
  }
  if (result) auto = false;
  chime(!!m.captured, !!result || phase === 'complete');
  refresh(!drag);
  advance();
  if (ending && result && prefs.popup)
    modalTimer = setTimeout(() => {
      if (!result || modal.open || review !== null) return;
      showDialog(
        result,
        `<p>${phase === 'complete' ? lesson.finish : lesson.title}</p><button id="again" class="primary fill">Try again</button>`,
      );
      $('again').onclick = () => start(studyIndex, phase === 'bot');
    }, timing().glide + 200);
}
function schedule(san) {
  clearTimeout(replyTimer);
  const guard = epoch;
  chosenReply = san;
  replyTimer = setTimeout(
    () => {
      if (guard === epoch && review === null && !result) commit(san);
    },
    auto && game.turn() === side ? Math.round(timing().wait * 4.8) : timing().wait,
  );
}
function advance() {
  if (result || review !== null || phase === 'complete') return;
  if (phase === 'guide') {
    const list = choices();
    if (game.turn() === side && !auto) return;
    if (list.length === 1) schedule(list[0]);
    else if (chosenReply) schedule(chosenReply);
    return;
  }
  if (phase === 'bot' || phase === 'local') analyze();
}
function analyze(hint = false) {
  const respond = phase === 'bot' && game.turn() !== side;
  if (!respond && !prefs.eval && !hint && !(training && Coach.enabled)) return;
  const guard = epoch,
    started = performance.now(),
    sourceFen = game.fen(),
    color = game.turn();
  const command =
    'position fen ' + startFen + (moves.length ? ' moves ' + moves.map((m) => m.lan).join(' ') : '');
  engine.search(
    command,
    respond ? prefs.strength : 'analysis',
    (answer) => {
      if (guard !== epoch || review !== null || result || sourceFen !== game.fen()) return;
      const move = answer && game.moves({ verbose: true }).find((m) => m.lan === answer.uci);
      if (!move) {
        if (training && !respond && Coach.enabled) {
          Coach.receive(null, sourceFen);
          return;
        }
        botFault = true;
        panel();
        return;
      }
      botChoice = move;
      if (answer.score)
        evalScore = { kind: answer.score.kind, value: answer.score.value * (color === 'w' ? 1 : -1) };
      updateEvaluation();
      if (training && !respond) Coach.receive(answer, sourceFen);
      if (respond) {
        replyTimer = setTimeout(
          () => {
            if (epoch === guard && review === null && !result && game.fen() === sourceFen) commit(move);
          },
          Math.max(0, timing().wait - (performance.now() - started)),
        );
      } else if (hint) {
        manualHint = move;
        panel();
        paintArrow();
      }
    },
    training && !respond && Coach.enabled ? Math.min(3, game.moves().length) : 1,
  );
}
function updateEvaluation() {
  const live = review === null && ['bot', 'local'].includes(phase);
  $('evaluation').hidden = !(prefs.eval && live);
  if (!live) return;
  let score = evalScore,
    tag = '…',
    pct = 50;
  if (result) {
    pct = result.includes('White wins') ? 100 : result.includes('Black wins') ? 0 : 50;
    tag = pct === 50 ? '½' : pct === 100 ? '1–0' : '0–1';
  } else if (score) {
    const n = score.value;
    tag =
      (n > 0 ? '+' : n < 0 ? '−' : '') +
      (score.kind === 'mate' ? 'M' + Math.abs(n) : Math.abs(n / 100).toFixed(1));
    pct = score.kind === 'mate' ? (n > 0 ? 99 : 1) : 50 + 47 * Math.tanh(n / 450);
  }
  $('number').textContent = tag;
  $('evaluation').classList.toggle('reversed', orientation === 'b');
  $('whiteAdv').style.height = pct + '%';
  $('evaluation').setAttribute('aria-label', 'White evaluation ' + tag);
  $('evaluation').title = 'White evaluation · ' + tag;
}
function tick() {
  if (!clockLimit || result || !clockStamp) return false;
  const now = performance.now(),
    s = game.turn();
  clocks[s] = Math.max(0, clocks[s] - (now - clockStamp));
  clockStamp = now;
  updateClocks();
  if (clocks[s] > 0) return false;
  result = 'Time · ' + sideName(other(s)) + ' wins';
  cancel();
  modal.close();
  review = null;
  refresh();
  return true;
}
function updateClocks() {
  for (const color of ['w', 'b']) {
    const c = $('clock-' + color);
    if (!c) continue;
    const sec = Math.ceil(clocks[color] / 1000);
    c.textContent =
      String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }
}
if (home) setInterval(tick, 200);
function player(color, shown) {
  const mine = color === side,
    local = phase === 'local',
    bot = phase === 'bot' && !mine;
  const name = local ? sideName(color) : mine ? 'You' : bot ? 'Stockfish' : 'Opponent';
  const caption = local ? 'Local' : bot ? settings.strength[1][prefs.strength] : sideName(color);
  return `<span class="avatar ${color}">${pieceMarkup(color + 'k')}</span><b>${name}</b><span class="caption">${caption}</span>
 <span class="stretch"></span>${color === shown.turn() && (!result || review !== null) ? `<span class="turn">${review !== null ? sideName(shown.turn()) + ' to move' : shown.inCheck() ? 'Check' : local ? 'To move' : mine ? 'Your move' : phase === 'complete' ? '' : bot ? 'Thinking' : 'Reply'}</span>` : ''}
 ${clockLimit ? `<span class="clock" id="clock-${color}"></span>` : ''}`;
}
function refresh(animated = false) {
  const shown = review === null ? game : new Chess(review ? moves[review - 1].after : startFen);
  const last = moves[(review ?? moves.length) - 1];
  board.draw(shown, orientation, last, animated);
  $('north').innerHTML = player(other(orientation), shown);
  $('south').innerHTML = player(orientation, shown);
  updateClocks();
  updateEvaluation();
  panel();
  paintArrow();
  record();
  if (training) {
    Coach.sync(shown);
    rememberOpening();
  }
}
function paintArrow() {
  const guided = showArrows && phase === 'guide' && !memory && !recalling ? currentMove() : null;
  board.arrow(review === null && !result ? manualHint || guided : null);
}

function record() {
  const host = $('history'),
    limit = review ?? moves.length,
    guide = phase === 'guide' && !memory && !recalling;
  const total = guide ? labels.length : moves.length,
    offset = startFen.split(' ')[1] === 'b' ? 1 : 0;
  const rounds = Math.ceil((moves.length + offset) / 2);
  $('recordHead').innerHTML =
    `<span>${guide ? 'Lesson moves' : 'Move history'}</span><small>${moves.length ? rounds + (rounds === 1 ? ' move' : ' moves') : ''}</small>`;
  let html = '';
  for (let i = 0; i < total + offset && total; i += 2) {
    html += `<div class="moveRow"><small>${i / 2 + 1}.</small>`;
    for (const j of [i - offset, i - offset + 1]) {
      const m = moves[j];
      html += m
        ? `<button data-action="${j + 1}" class="${j + 1 === limit ? 'here' : ''}">${m.san}</button>`
        : `<span class="${guide && j === moves.length && j < total ? 'coming' : ''}">${j < 0 ? '…' : guide ? labels[j] || '' : ''}</span>`;
    }
    html += '</div>';
  }
  host.innerHTML =
    html ||
    `<div class="empty">${icon('route', 22)}${memory ? 'Play your first move' : 'No moves yet'}</div>`;
  reveal(host, host.querySelector(review === null ? '.coming' : '.here') || host.querySelector('.here'));
  $('first').disabled = $('previous').disabled = !limit;
  $('live').disabled = $('next').disabled = review === null;
  $('undo').disabled =
    !moves.length ||
    review !== null ||
    (phase === 'bot' && moves.length <= startBotAt + (moves[startBotAt]?.color !== side ? 1 : 0)) ||
    (phase === 'guide' && moves.length === 1 && side === 'b' && training);
}
const botLevel = () =>
  `<label class="compact">Bot level<select id="level">${options(settings.strength[1], prefs.strength)}</select></label>`;
function panel() {
  const guide = phase === 'guide',
    bot = phase === 'bot',
    done = phase === 'complete',
    list = choices(),
    myTurn = game.turn() === side;
  const section = ending
    ? lesson.group
    : home
      ? bot
        ? 'Play vs bot'
        : 'Local game'
      : memory
        ? 'Memory'
        : familyMode
          ? 'Branch practice'
          : mode === 'trap'
            ? 'Trap practice'
            : family.name;
  const title = ending ? lesson.title : home ? (bot ? 'Stockfish' : 'Two players') : selectedLine.name;
  const count = ending ? lesson.rows.length : Math.ceil((labels.length - (side === 'b' ? 1 : 0)) / 2);
  const played = moves.filter((m) => m.color === side).length;
  const idx = Math.floor(moves.length / 2),
    current = ending ? lesson.rows[idx] : null;
  $('identity').innerHTML =
    `<div class="eyebrow">${section}</div><h1>${title}</h1>${ending ? `<p class="goal">${lesson.goal}</p>` : training && !bot && !memory && selectedLine.note ? `<p class="goal">${selectedLine.note}</p>` : ''}
 ${guide || done ? `<div class="progress"><div style="width:${100 * Math.min(played / count, 1)}%"></div></div>` : ''}`;
  let heading = '',
    copy = '',
    kicker = '',
    extra = '',
    actions = '',
    style = '',
    meta = '';
  const restart = action('restart', 'Restart', 'rotate-ccw');
  const nextLesson = action('nextLesson', 'Next lesson', 'arrow-right', 'primary');
  const playBot = action('bot', 'Play from here', 'bot', 'primary');
  const practice = action('practice', 'Practice vs bot', 'bot', 'primary');
  const recallButton = action('recall', 'Recall', 'brain');
  const back = personal
    ? `<a class="button" href="repertoire.html?book=${personal.id}&side=${side}">${icon('arrow-left', 15)}Repertoire</a>`
    : `<a class="button" href="${memory ? 'memory' : 'openings'}.html?family=${fi}&line=${li}&side=${side}">${icon('arrow-left', 15)}${memory ? 'Change line' : 'Openings'}</a>`;
  if (training && Coach.preview) {
    const pv = Coach.preview;
    kicker = 'Stockfish preview';
    heading = 'Line ' + (pv.row + 1) + ' · ' + pv.index + ' / ' + pv.moves.length;
    copy = 'Your practice position is paused.';
    actions = action('endPV', 'Return to board', 'arrow-left', 'primary');
    extra =
      '<div class="row">' +
      action('savePV', 'Save branch', 'bookmark') +
      (pv.game.isGameOver() ? '' : action('playPV', 'Play vs bot', 'bot')) +
      '</div>';
  } else if (review !== null) {
    kicker = 'Review';
    heading = review ? 'After ' + moves[review - 1].san : 'Starting position';
    copy =
      ending && review <= steps.length && (phase !== 'bot' || review <= startBotAt)
        ? steps[Math.max(0, review - 1)].why
        : 'Use the arrows to step through the game.';
    actions = action('return', 'Return to live board', 'skip-forward', 'primary');
    if (!home && review < moves.length)
      extra = action('fromReview', 'Play this position vs bot', 'bot', 'fill');
  } else if (result || done) {
    style = 'success';
    kicker = done ? (ending ? 'Lesson complete' : 'Line complete') : 'Game over';
    heading = result || (ending ? 'Pawn promoted' : 'Ready for the middlegame');
    copy = done
      ? ending
        ? (recalling ? errors + ' mistakes or hints. ' : '') + lesson.finish
        : sessionInfo ||
          (result ? 'The line ends here.' : 'Keep your side and play the next moves against Stockfish.')
      : home
        ? ''
        : ending
          ? lesson.goal
          : '';
    if (!home) {
      if (done && !result)
        extra = ending ? '<div class="row">' + recallButton + playBot + '</div>' : botLevel() + playBot;
      else if (bot) extra = action('repeatBot', 'Replay vs bot', 'bot', 'primary fill');
      else if (ending) extra = '<div class="row">' + recallButton + practice + '</div>';
      actions = restart + (ending ? nextLesson : back);
    } else actions = action('new', 'New game', 'play', 'primary');
  } else if (botFault) {
    kicker = 'Engine';
    heading = 'Could not start Stockfish';
    copy = 'Try again or open the app with the local launcher.';
    actions =
      action('retry', 'Retry', 'refresh-cw', 'primary') + (home ? action('new', 'New game') : restart);
  } else if (guide) {
    kicker = `${memory || recalling ? 'Recall' : 'Step'} ${Math.min(count, played + (myTurn ? 1 : 0))} / ${count}`;
    if (myTurn) {
      const m = currentMove();
      heading =
        memory || recalling
          ? 'Your move'
          : list.length > 1
            ? 'Choose your move'
            : `${m.san} <small>${m.from} → ${m.to}</small>`;
      copy = recalling
        ? 'Find the next move as ' + sideName(side) + '.'
        : ending
          ? current[1]
          : memory
            ? 'Recall the next move as ' + sideName(side) + '.'
            : list.length > 1
              ? 'Play one of these moves to choose a branch.'
              : `${sideName(side)} · ${pieceNames[m.piece]} from ${m.from} to ${m.to}`;
      if (list.length > 1)
        extra = `<div class="choices">${list.map((s) => `<span>${s}</span>`).join('')}</div>`;
    } else {
      const choose = list.length > 1 && !chosenReply;
      heading = choose ? 'Choose a reply' : `${sideName(game.turn())} replies`;
      copy = choose
        ? 'Select the branch you want to study.'
        : memory
          ? 'Watch the board.'
          : `${chosenReply || list[0]}`;
      if (choose)
        extra = `<div class="choices scroll">${list
          .map((s) =>
            action(
              'branch-' + s,
              `<strong>${s}</strong> ${candidates()
                .filter((l) => l.tokens[moves.length] === s)
                .map((l) => l.name)
                .join(' / ')}`,
            ),
          )
          .join('')}</div>`;
    }
    if (ending) {
      const last = moves.at(-1);
      if (last && myTurn)
        meta = `<small class="lastReply">${sideName(last.color)} played <b>${last.san}</b></small>`;
      extra = recalling
        ? `<div class="row">${action('hint', 'Hint', 'lightbulb')}${action('learn', 'Show guide', 'book-open')}</div>`
        : `<div class="row lessonModes">${action('arrows', '', showArrows ? 'eye' : 'eye-off')}${action('watch', auto ? 'Pause' : 'Watch', auto ? 'pause' : 'play')}${recallButton}</div>`;
      actions = restart + action('bot', 'Play vs bot', 'bot', 'primary');
    } else {
      actions = restart + back;
      if (myTurn && !memory && list.length === 1)
        extra = action(
          'arrows',
          showArrows ? 'Hide arrow' : 'Show arrow',
          showArrows ? 'eye-off' : 'eye',
          'quiet',
        );
      if (myTurn && memory) extra = action('hint', 'Show hint', 'lightbulb', 'quiet');
    }
  } else {
    kicker = home
      ? clockLimit
        ? clockLimit + ' min'
        : 'Untimed'
      : ending
        ? 'Endgame practice'
        : 'Middlegame practice';
    heading =
      phase === 'local'
        ? sideName(game.turn()) + ' to move'
        : myTurn
          ? 'Your move'
          : 'Stockfish is thinking';
    if (game.inCheck()) heading += ' · Check';
    const last = moves.at(-1);
    copy = last
      ? `${sideName(last.color)} played ${last.san} · ${last.from} → ${last.to}`
      : bot
        ? 'You play ' + sideName(side)
        : 'White and Black share the board.';
    extra = (bot ? botLevel() : '') + action('hint', 'Hint', 'lightbulb', 'quiet');
    if (home) actions = action('new', 'New game', 'swords', 'primary');
    else
      actions =
        action('restart', ending ? 'Back to lesson' : 'Replay line', 'rotate-ccw') +
        action('repeatBot', 'Retry bot', 'bot');
  }
  const inPreview = training && Coach.preview;
  if (!inPreview && alternative && phase === 'guide' && !memory)
    extra += action('alternative', 'Try ' + alternative.san + ' vs bot', 'bot', 'quiet');
  if (!inPreview && manualHint && !wrong)
    copy = `${manualHint.san} · Move the ${pieceNames[manualHint.piece]} from ${manualHint.from} to ${manualHint.to}.`;
  $('prompt').className = style + (!inPreview && wrong ? ' warn' : '');
  $('prompt').innerHTML =
    `<div class="hintHead"><small>${kicker}</small>${meta}</div><strong>${heading}</strong>${copy ? `<p>${copy}</p>` : ''}${!inPreview && wrong ? `<p class="warning">${wrong}</p>` : ''}`;
  $('extra').innerHTML = extra;
  $('actions').innerHTML = actions;
  const eye = $('extra').querySelector('[data-action=arrows]');
  const hint = $('extra').querySelector('[data-action=hint]');
  if (hint) hint.disabled = !canPlay();
  if (eye) {
    eye.title = showArrows ? 'Hide move arrows' : 'Show move arrows';
    eye.setAttribute('aria-label', eye.title);
    eye.setAttribute('aria-pressed', showArrows);
  }
  if ($('level'))
    $('level').onchange = (e) => {
      prefs.strength = e.target.value;
      save('strength', prefs.strength);
      document.dispatchEvent(new CustomEvent('preference', { detail: 'strength' }));
    };
}
function preview(ply) {
  cancel();
  auto = false;
  wrong = '';
  review = ply >= moves.length ? null : Math.max(0, ply);
  refresh();
  if (review === null) advance();
}
function rewindTo(ply) {
  while (moves.length > ply) {
    game.undo();
    moves.pop();
  }
}
function undo() {
  if ($('undo').disabled) return;
  cancel();
  auto = false;
  wrong = result = '';
  evalScore = null;
  const local = phase === 'local',
    bot = phase === 'bot';
  const last = moves.findLastIndex((m) => local || m.color === side);
  if (last < 0) return;
  rewindTo(last);
  if (!bot && !local) phase = 'guide';
  if (phase === 'guide' && training) {
    selectedLine = candidates().find((l) => l.index === selectedLine.index) || candidates()[0];
    labels = selectedLine.tokens;
  }
  clockStamp = clockLimit && moves.length ? performance.now() : 0;
  refresh();
  advance();
}
function playFrom(ply) {
  cancel();
  auto = false;
  review = null;
  wrong = result = '';
  evalScore = null;
  rewindTo(ply);
  startBotAt = ply;
  phase = 'bot';
  refresh();
  advance();
}
function newGame() {
  const local = phase === 'local';
  showDialog(
    'New game',
    `<form id="setup">
 <label class="setting">Opponent<select id="opponent">${options({ bot: 'Stockfish', local: 'Two players' }, local ? 'local' : 'bot')}</select></label>
 <label class="setting" id="skillRow">Bot level<select id="difficulty">${options(settings.strength[1], prefs.strength)}</select></label>
 <label class="setting"><span id="sideLabel">Play as</span><select id="color">${options({ w: 'White', b: 'Black', random: 'Random' }, side)}</select></label>
 <label class="setting">Clock<select id="time">${options({ 0: 'Untimed', 3: '3 minutes', 5: '5 minutes', 10: '10 minutes', 15: '15 minutes' }, clockLimit)}</select></label>
 <button class="primary fill">Start game ${icon('arrow-right')}</button></form>`,
  );
  $('opponent').onchange = () => {
    $('skillRow').hidden = $('opponent').value === 'local';
    $('sideLabel').textContent = $('skillRow').hidden ? 'Bottom side' : 'Play as';
  };
  $('opponent').onchange();
  $('setup').onsubmit = (e) => {
    e.preventDefault();
    save('opponent', $('opponent').value);
    save('time', $('time').value);
    save(
      'play-color',
      $('color').value === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : $('color').value,
    );
    prefs.strength = $('difficulty').value;
    save('strength', prefs.strength);
    start();
  };
}
function operate(id) {
  if (id.startsWith('branch-') && choices().includes(id.slice(7))) {
    schedule(id.slice(7));
    panel();
    return;
  }
  switch (id) {
    case 'endPV':
      Coach.close();
      break;
    case 'playPV':
      Coach.play();
      break;
    case 'savePV':
      Coach.saveBranch();
      break;
    case 'new':
      newGame();
      break;
    case 'restart':
      start(studyIndex, false, recalling && phase !== 'bot');
      break;
    case 'recall':
      start(studyIndex, false, true);
      break;
    case 'learn':
      recalling = false;
      wrong = '';
      manualHint = null;
      refresh();
      break;
    case 'alternative': {
      if (!alternative || !canPlay()) return;
      const choice = alternative;
      cancel();
      phase = 'bot';
      startBotAt = moves.length;
      commit(choice);
      break;
    }
    case 'bot':
      playFrom(moves.length);
      break;
    case 'practice':
      start(studyIndex, true);
      break;
    case 'repeatBot':
      playFrom(startBotAt);
      break;
    case 'fromReview':
      playFrom(review);
      break;
    case 'retry':
      cancel();
      refresh();
      advance();
      break;
    case 'return':
      preview(moves.length);
      break;
    case 'nextLesson': {
      let items = [...$('lessonList').querySelectorAll('button')].map((b) => Number(b.dataset.action));
      if (items.length <= 1) {
        $('find').value = '';
        $('themes').value = '';
        items = course.map((_, i) => i);
      }
      start(items[(items.indexOf(studyIndex) + 1) % items.length]);
      break;
    }
    case 'hint':
      if (!canPlay()) return;
      if (phase === 'guide') {
        if (manualHint) return;
        manualHint = currentMove();
        if (memory || recalling) errors++;
        if (memory) {
          missedMoves.add(moves.length);
          rememberOpening();
        }
      } else if (botChoice) manualHint = botChoice;
      else analyze(true);
      wrong = '';
      panel();
      paintArrow();
      break;
    case 'watch':
      auto = !auto;
      wrong = '';
      alternative = null;
      manualHint = null;
      board.clear();
      clearTimeout(replyTimer);
      panel();
      paintArrow();
      advance();
      break;
    case 'arrows':
      showArrows = !showArrows;
      prefs.arrows = showArrows;
      save('arrows', showArrows ? 'on' : 'off');
      panel();
      paintArrow();
      break;
  }
}
for (const id of ['extra', 'actions']) elementAction(id, operate);
elementAction('history', (p) => preview(Number(p)));
$('first').onclick = () => preview(0);
$('previous').onclick = () => preview((review ?? moves.length) - 1);
$('next').onclick = () => preview((review ?? moves.length) + 1);
$('live').onclick = () => preview(moves.length);
$('undo').onclick = undo;
$('flip').onclick = () => {
  orientation = other(orientation);
  refresh();
};
document.addEventListener('keydown', (e) => {
  if (modal.open || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('select,input,.cells'))
    return;
  if (training && Coach.preview) {
    if (e.key === 'Escape') Coach.close();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') Coach.step(e.key === 'ArrowLeft' ? -1 : 1);
    return;
  }
  if (e.key === 'ArrowLeft') $('previous').click();
  if (e.key === 'ArrowRight') $('next').click();
});
document.addEventListener('preference', (e) => {
  if (e.detail === 'arrows') showArrows = prefs.arrows;
  if (['strength', 'eval'].includes(e.detail) && ['bot', 'local'].includes(phase)) {
    cancel();
    refresh();
    advance();
  } else refresh();
});
if (training) Coach.bind();
start(
  ending
    ? Math.max(
        0,
        course.findIndex((l) => l.id === location.hash.slice(1)),
      )
    : 0,
  false,
  false,
  query.get('resume') === '1',
);
if (training && mode === 'continue') {
  cancel();
  const limit = Math.min(
    labels.length,
    Math.max(0, query.has('ply') ? Number(query.get('ply')) || 0 : labels.length),
  );
  for (const san of labels.slice(0, limit)) moves.push(game.move(san));
  if (game.isGameOver()) {
    result = terminal();
    phase = 'complete';
    refresh();
  } else playFrom(moves.length);
}
