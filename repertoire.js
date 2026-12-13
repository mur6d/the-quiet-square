'use strict';
const initialEntry = Book.all().find((e) => e.id === query.get('book'));
let color =
  initialEntry?.side ||
  (query.get('side') === 'b'
    ? 'b'
    : query.get('side') === 'w'
      ? 'w'
      : read('book-side', 'w') === 'b'
        ? 'b'
        : 'w');
let orientation = color,
  selectedEntry = null,
  path = [],
  cursor = 0,
  draftName = '',
  draftNote = '',
  dirty = false,
  filter = 'all';
let position = new Chess();
const entries = () => Book.all().filter((e) => e.side === color);
const samePath = () => selectedEntry?.san === path.join(' ');
let reviewData = memProgress();
const progress = (entry) => reviewData[Book.progressKey(entry)];
const isDue = (entry) => progress(entry)?.dueAt <= Date.now();
const rowStatus = (entry) => (!progress(entry)?.sessions ? 'New' : isDue(entry) ? 'Due now' : 'Studied');
$('app').className = 'workspace withCatalog myBook';
$('app').innerHTML = `<aside class="surface bookShelf" id="shelf">
 <div class="catalogHeading"><h2>Repertoire</h2><button id="transfer" title="Back up or restore repertoire" aria-label="Back up or restore repertoire">${icon('arrow-up-down', 15)}<span>Backup</span></button></div>
 <div class="segment" id="sides"><button data-color="w"><i class="disc w"></i>White</button><button data-color="b"><i class="disc b"></i>Black</button></div>
 <label class="search">${icon('search', 16)}<input id="bookFind" type="search" placeholder="Name or moves" aria-label="Search repertoire"></label>
 <div id="bookStats"></div><div class="scroll" id="myLines"></div>
 <div class="bookTools"><button id="create">＋ New line</button><button id="import">${icon('corner-down-right', 15)}Paste PGN</button></div>
 <a class="button bookLink" href="openings.html" id="addFrom">${icon('library-big', 16)}Browse openings</a>
</aside>
<section class="arena">
 <div class="player" id="bookTop"></div>
 <div class="boardBox"><div class="board" id="board" role="group" aria-label="Repertoire board"></div></div>
 <div class="player" id="bookBottom"></div>
</section>
<aside class="surface bookEditor" id="desk">
 <div id="bookHead"></div>
 <div id="bookNote" class="scroll"></div>
 <div class="record"><div id="recordHead"></div><div id="history" class="scroll"></div></div>
 <div class="transport">${bubble('first', 'chevrons-left', 'Starting position')}${bubble('previous', 'chevron-left', 'Previous move')}${bubble('next', 'chevron-right', 'Next move')}${bubble('last', 'chevrons-right', 'Final position')}<span></span>${bubble('flip', 'flip-vertical-2', 'Flip board')}</div>
 <div id="branches"></div><div id="bookActions"></div>
</aside>`;
const editorBoard = new Board(
  $('board'),
  () => !position.isGameOver() && !modal.open,
  (m, drag) => {
    const next = path[cursor] === m.san;
    if (!next) {
      startBranch([...path.slice(0, cursor), m.san]);
    }
    chime(!!m.captured);
    seek(cursor + 1, !drag);
  },
);
function startBranch(tokens) {
  path = tokens;
  if (!dirty && selectedEntry) {
    draftName = selectedEntry.name.slice(0, 71) + ' · Branch';
    draftNote = '';
  }
  dirty = !samePath();
  if (!dirty) {
    draftName = selectedEntry.name;
    draftNote = selectedEntry.note;
  }
}
function renderShelf() {
  reviewData = memProgress();
  const q = $('bookFind').value.toLowerCase().trim(),
    rows = entries();
  const due = rows.filter(isDue).sort((a, b) => progress(a).dueAt - progress(b).dueAt);
  const visible = (filter === 'all' ? rows : due).filter((e) =>
    (e.name + ' ' + e.san + ' ' + (e.note || '')).toLowerCase().includes(q),
  );
  $('sides')
    .querySelectorAll('button')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.color === color));
  $('addFrom').href = 'openings.html?side=' + color;
  $('bookStats').innerHTML =
    `<button data-filter="all" aria-pressed="${filter === 'all'}">${rows.length} ${rows.length === 1 ? 'line' : 'lines'}</button><button data-filter="due" aria-pressed="${filter === 'due'}">${due.length} due</button>`;
  $('myLines').innerHTML =
    visible
      .map((entry) => {
        const count = Math.ceil(entry.san.split(' ').length / 2);
        return `<button data-entry="${entry.id}" class="myLine ${entry.id === selectedEntry?.id ? 'selected' : ''}"><strong>${escapeText(entry.name)}</strong><span>${escapeText(entry.san)}</span><small>${count} ${count === 1 ? 'move' : 'moves'} · <b class="${isDue(entry) ? 'due' : progress(entry)?.sessions ? 'studiedTag' : ''}">${rowStatus(entry)}</b></small></button>`;
      })
      .join('') ||
    (rows.length
      ? `<p class="emptyBook">${filter === 'due' ? 'No matching reviews.' : 'No matching lines.'}</p>`
      : `<div class="emptyBook">${icon('route', 27)}<strong>Your ${sideName(color)} repertoire</strong><p>Play both sides to build a line, or choose a starting point.</p><div class="starterList">${(color === 'w' ? [0, 5, 7] : [2, 4, 6]).map((fi) => `<a href="openings.html?family=${fi}&side=${color}">${families[fi].name} ${icon('chevron-right', 14)}</a>`).join('')}</div></div>`);
}
function loadEntry(entry, ply) {
  selectedEntry = entry || null;
  path = entry ? entry.san.split(' ') : [];
  dirty = false;
  draftName = entry?.name || '';
  draftNote = entry?.note || '';
  renderShelf();
  seek(ply ?? path.length);
  try {
    history.replaceState(null, '', '?side=' + color + (entry ? '&book=' + entry.id : ''));
  } catch {}
}
function seek(index, animate = false) {
  cursor = Math.max(0, Math.min(index, path.length));
  position = new Chess();
  let last;
  for (const token of path.slice(0, cursor)) last = position.move(token);
  editorBoard.draw(position, orientation, last, animate);
  const who = (side) =>
    `<span class="avatar ${side}">${pieceMarkup(side + 'k')}</span><b>${sideName(side)}</b><span class="caption">${side === color ? 'My side' : 'Opponent'}</span><span class="stretch"></span>${position.turn() === side && !position.isGameOver() ? '<span class="turn">To move</span>' : ''}`;
  $('bookTop').innerHTML = who(other(orientation));
  $('bookBottom').innerHTML = who(orientation);
  const saved = samePath(),
    entry = selectedEntry,
    stats = saved ? progress(entry) : null;
  $('bookHead').innerHTML =
    `<div class="eyebrow">${sideName(color)} · ${saved ? rowStatus(entry) : dirty ? 'Unsaved branch' : 'Line editor'}</div><div class="bookTitle"><h1>${escapeText(draftName || 'New line')}</h1>${saved ? bubble('edit', 'settings-2', 'Edit line and notes') : ''}</div>`;
  $('bookNote').innerHTML = draftNote
    ? escapeText(draftNote)
    : saved
      ? `<button id="writeNotes">＋ Add a note</button>`
      : 'Play both sides. Go back and choose another move to create a branch.';
  const canTrim = cursor >= (color === 'w' ? 1 : 2) && cursor < path.length;
  const showPlan = saved && openingPlan(entry.san, color);
  $('recordHead').innerHTML =
    `<span>Moves</span>${canTrim ? '<button id="trim" title="End this branch at the selected move">Trim to here</button>' : showPlan ? `<button id="bookPlan">${icon('lightbulb', 14)} ${entry.san.endsWith('#') ? 'Trap review' : 'Plan'}</button>` : ''}<small>${position.isCheckmate() ? 'Checkmate' : position.isDraw() ? 'Draw' : cursor + ' / ' + path.length}</small>`;
  $('history').innerHTML = path.length
    ? path
        .map(
          (t, i) =>
            `${i % 2 === 0 ? '<div class="moveRow"><small>' + (1 + i / 2) + '.</small>' : ''}<button data-step="${i + 1}" class="${cursor === i + 1 ? 'here' : ''}">${escapeText(t)}</button>${i % 2 === 1 || i === path.length - 1 ? '</div>' : ''}`,
        )
        .join('')
    : '<div class="empty">Waiting for the first move</div>';
  const focus = $('history').querySelector('.here');
  if (focus)
    $('history').scrollTop =
      focus.offsetTop - $('history').offsetTop - $('history').clientHeight / 2 + 14;
  $('first').disabled = $('previous').disabled = cursor === 0;
  $('next').disabled = $('last').disabled = cursor === path.length;
  const branches = new Map();
  for (const entry of entries()) {
    const san = entry.san.split(' ');
    if (!san[cursor] || !path.slice(0, cursor).every((m, i) => san[i] === m)) continue;
    const token = san[cursor];
    if (!branches.has(token)) branches.set(token, []);
    branches.get(token).push(entry);
  }
  $('branches').innerHTML = branches.size
    ? `<div class="eyebrow">${position.turn() === color ? 'My moves' : 'Replies'} · ${branches.size}</div><div class="branchPills scroll">${[...branches].map(([san, items]) => `<button data-stepin="${items[0].id}" title="${escapeText(items.map((x) => x.name).join(' / '))}" class="${path[cursor] === san ? 'selected' : ''}">${escapeText(san)}<small>${items.length}</small></button>`).join('')}</div>`
    : '';
  $('bookActions').innerHTML = saved
    ? `<div class="row"><a class="button" href="${Book.link(entry)}">${icon('book-open', 16)}Study</a><a class="button primary" href="${Book.link(entry, 'memory')}">${icon('brain', 16)}Recall</a></div>
 ${!position.isGameOver() ? `<a class="button fill" href="${Book.link(entry, 'continue')}&ply=${cursor}">${icon('bot', 16)}Play this position</a>` : ''}
 <div class="bookFoot">${entries().length > 1 ? `<a href="${Book.link(entry, 'family')}">${icon('route', 14)} Train branches</a>` : '<span></span>'}<button id="exportLine">Export PGN</button></div>`
    : `<button class="primary fill" id="saveLine" ${!path.length ? 'disabled' : ''}>${icon('bookmark', 16)}${entry ? 'Save as new branch' : 'Save line'}</button>
 ${dirty ? '<button class="fill" id="discard">Discard changes</button>' : ''}`;
  if (stats)
    $('bookHead')
      .querySelector('.eyebrow')
      .append(' · ' + stats.sessions + (stats.sessions === 1 ? ' session' : ' sessions'));
}

function guard(fn) {
  if (!dirty) {
    fn();
    return;
  }
  showDialog(
    'Discard this branch?',
    `<p>Your saved lines will stay in your repertoire.</p><div class="row confirm"><button id="keep">Keep editing</button><button id="drop">Discard</button></div>`,
  );
  $('keep').onclick = () => modal.close();
  $('drop').onclick = () => {
    modal.close();
    dirty = false;
    fn();
  };
}
function edit() {
  const original = samePath() ? selectedEntry : null;
  const last = path.slice(-4).join(' ');
  showDialog(
    original ? 'Edit line' : 'Save for ' + sideName(color),
    `<form class="bookForm" id="editForm"><label>Name<input id="name" maxlength="80" required placeholder="e.g. Italian against ...Bc5" value="${escapeText(draftName || last)}"></label>
 <label>Plan and notes<textarea id="notes" rows="5" maxlength="1200" placeholder="What am I aiming for after this line?">${escapeText(draftNote)}</textarea></label>
 <p class="warning" id="editError" role="alert"></p><button class="primary fill">Save ${original ? 'changes' : 'line'}</button>${original ? '<button type="button" id="remove">Remove from repertoire</button>' : ''}</form>`,
  );
  $('name').focus();
  if (!draftName) $('name').select();
  $('editForm').onsubmit = (e) => {
    e.preventDefault();
    try {
      const item = Book.put({
        id: original?.id,
        side: color,
        name: $('name').value,
        note: $('notes').value,
        san: path.join(' '),
      });
      modal.close();
      filter = 'all';
      $('bookFind').value = '';
      loadEntry(item, cursor);
    } catch (err) {
      $('editError').textContent = err.message;
    }
  };
  if (original)
    $('remove').onclick = () => {
      showDialog(
        'Remove this line?',
        `<p>${escapeText(original.name)} will be removed from your ${sideName(color)} repertoire.</p><div class="row confirm"><button id="keep">Cancel</button><button id="drop">Remove</button></div>`,
      );
      $('keep').onclick = () => modal.close();
      $('drop').onclick = () => {
        try {
          Book.remove(original.id);
          modal.close();
          loadEntry(entries()[0]);
        } catch (err) {
          $('drop').textContent = err.message;
        }
      };
    };
}
function pasteLine() {
  showDialog(
    'Paste a line',
    `<form class="bookForm" id="importForm"><label>PGN or moves<textarea id="pgn" rows="7" required maxlength="40000" placeholder="1. e4 e5 2. Nf3 Nc6 3. Bc4"></textarea></label><p>One game from the starting position. Only the main line is imported.</p><p class="warning" id="importError" role="alert"></p><button class="primary fill">Preview on board</button></form>`,
  );
  $('importForm').onsubmit = (e) => {
    e.preventDefault();
    try {
      const g = new Chess();
      g.loadPgn($('pgn').value.trim());
      const m = g.history({ verbose: true });
      if (!m.length || m[0].before !== new Chess().fen())
        throw Error('Use moves from the standard starting position.');
      if (m.length > 200) throw Error('Use up to 100 moves.');
      if (m.length < 2 && color === 'b') throw Error('Include Black’s first reply.');
      const tokens = g.history(),
        existing = Book.find(color, tokens.join(' '));
      modal.close();
      if (existing) {
        loadEntry(existing);
        return;
      }
      selectedEntry = null;
      path = tokens;
      draftName = (g.getHeaders().Opening || '').slice(0, 80);
      draftNote = (g.getComment() || '').slice(0, 1200);
      dirty = true;
      renderShelf();
      seek(path.length);
    } catch (err) {
      $('importError').textContent = 'Check the moves. ' + err.message.slice(0, 160);
    }
  };
}
function exportLine() {
  const g = new Chess();
  for (const token of path) g.move(token);
  g.setHeader('Opening', selectedEntry.name.replace(/["\\]/g, "'"));
  g.setHeader('Event', sideName(color) + ' repertoire');
  if (draftNote) g.setComment(draftNote.replace(/[{}]/g, ''));
  download(
    g.pgn(),
    'application/x-chess-pgn',
    (selectedEntry.name.replace(/[^\p{L}\p{N} -]/gu, '') || 'line') + '.pgn',
  );
}
function download(text, type, filename) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
$('transfer').onclick = () => {
  const rows = Book.all();
  showDialog(
    'Repertoire backup',
    `<div class="bookForm">
 <p>Save both colors, your notes and your review schedule in one file.</p>
 <button id="downloadBook" class="primary" ${rows.length ? '' : 'disabled'}>Download backup · ${rows.length} ${rows.length === 1 ? 'line' : 'lines'}</button>
 <p>Restore a previous backup to add missing lines. Existing lines and notes stay unchanged.</p>
 <input id="backupFile" type="file" hidden accept=".json,application/json">
 <button id="restoreBook">Choose backup to restore</button>
 <p role="status" id="backupState"></p></div>`,
  );
  $('downloadBook').onclick = () =>
    download(
      Book.backup(),
      'application/json',
      'Quiet-Square-' + new Date().toISOString().slice(0, 10) + '.json',
    );
  const restore = $('restoreBook'),
    status = $('backupState'),
    input = $('backupFile');
  restore.onclick = () => input.click();
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    status.textContent = 'Checking moves…';
    restore.disabled = true;
    try {
      const count = await Book.restore(file);
      status.textContent =
        count === 0
          ? 'All lines are already saved.'
          : count === 1
            ? 'Added 1 line.'
            : 'Added ' + count + ' lines.';
      if (count) {
        filter = 'all';
        $('bookFind').value = '';
        if (!dirty && !selectedEntry && entries().length) loadEntry(entries()[0]);
        else {
          renderShelf();
          seek(cursor);
        }
        if (status.isConnected) {
          $('downloadBook').disabled = false;
          $('downloadBook').textContent = 'Download backup · ' + Book.all().length + ' saved';
        }
      }
    } catch (e) {
      status.textContent = e instanceof SyntaxError ? 'Choose a valid repertoire backup.' : e.message;
    } finally {
      restore.disabled = false;
      input.value = '';
    }
  };
};
$('bookFind').oninput = renderShelf;
$('sides').onclick = (e) => {
  const side = e.target.closest('[data-color]')?.dataset.color;
  if (side && side !== color)
    guard(() => {
      orientation = color = side;
      save('book-side', color);
      filter = 'all';
      $('bookFind').value = '';
      loadEntry(entries()[0]);
    });
};
$('bookStats').onclick = (e) => {
  if (e.target.dataset.filter) {
    filter = e.target.dataset.filter;
    renderShelf();
  }
};
$('myLines').onclick = (e) => {
  const b = e.target.closest('[data-entry]');
  if (b) guard(() => loadEntry(entries().find((x) => x.id === b.dataset.entry)));
};
$('history').onclick = (e) => {
  const b = e.target.closest('[data-step]');
  if (b) seek(Number(b.dataset.step));
};
$('branches').onclick = (e) => {
  const b = e.target.closest('[data-stepin]');
  if (!b) return;
  const entry = entries().find((x) => x.id === b.dataset.stepin);
  if (!entry) return;
  if (path[cursor] === entry.san.split(' ')[cursor]) seek(cursor + 1, true);
  else guard(() => loadEntry(entry, cursor + 1));
};
$('desk').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (['saveLine', 'edit', 'writeNotes'].includes(b.id)) edit();
  if (b.id === 'discard') guard(() => loadEntry(selectedEntry));
  if (b.id === 'trim') {
    startBranch(path.slice(0, cursor));
    seek(cursor);
  }
  if (b.id === 'bookPlan')
    showDialog(escapeText(selectedEntry.name), planDiagram(selectedEntry.san, color, draftNote));
  if (b.id === 'exportLine') exportLine();
});
$('create').onclick = () => guard(() => loadEntry(null));
$('import').onclick = () => guard(pasteLine);
$('first').onclick = () => seek(0);
$('previous').onclick = () => seek(cursor - 1);
$('last').onclick = () => seek(path.length);
$('next').onclick = () => seek(cursor + 1, true);
$('flip').onclick = () => {
  orientation = other(orientation);
  seek(cursor);
};
document.addEventListener('keydown', (e) => {
  if (modal.open || e.altKey || e.metaKey || e.ctrlKey || e.target.closest('input,textarea,.cells'))
    return;
  if (e.key === 'ArrowLeft') $('previous').click();
  if (e.key === 'ArrowRight') $('next').click();
});
document.addEventListener('preference', () => seek(cursor));
window.addEventListener('beforeunload', (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = true;
  }
});
window.addEventListener('pageshow', (e) => {
  if (e.persisted && !dirty)
    loadEntry(entries().find((x) => x.id === selectedEntry?.id) || entries()[0], cursor);
});
loadEntry(initialEntry || entries()[0]);
