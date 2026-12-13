'use strict';
// A line keeps its own identity when renamed. Library copies share their recall history.
const Book = (() => {
  const key = 'repertoire-v1';
  const readAll = () => {
    const rows = stored(key, []);
    return Array.isArray(rows)
      ? rows.filter(
          (x) =>
            x &&
            /^[a-z0-9-]+$/.test(x.id) &&
            ['w', 'b'].includes(x.side) &&
            typeof x.name === 'string' &&
            typeof x.san === 'string' &&
            x.san.length <= 3200,
        )
      : [];
  };
  function persist(rows) {
    try {
      localStorage.setItem('quiet-square-' + key, JSON.stringify(rows));
    } catch {
      throw new Error(
        'The browser could not save this line. Check available storage or export your lines.',
      );
    }
  }
  const find = (side, san) => readAll().find((x) => x.side === side && x.san === san);
  const originals = new Map();
  for (const [fi, f] of families.entries()) {
    for (const [li, [, , san]] of f.lines.entries()) {
      if (!originals.has(san)) originals.set(san, { fi, li });
    }
  }
  const origin = (san) => originals.get(san) || null;

  function validate({ side, name, san, note = '' }) {
    if (
      typeof name !== 'string' ||
      typeof note !== 'string' ||
      typeof san !== 'string' ||
      san.length > 3200
    )
      throw new Error('Invalid line data.');
    name = name.trim().slice(0, 80);
    note = note.trim().slice(0, 1200);
    if (!name) throw new Error('Give this line a name.');
    if (!san || !['w', 'b'].includes(side)) throw new Error('Play a move before saving.');
    const game = new Chess(),
      tokens = san.split(' ');
    if (tokens.length > 200) throw new Error('Use the first 100 moves or fewer.');
    for (const token of tokens) {
      if (game.isGameOver()) throw new Error('The game has already ended.');
      if (game.move(token, { strict: true }).san !== token) throw new Error('Invalid notation.');
    }
    if (side === 'b' && tokens.length < 2) throw new Error('Add Black’s first reply before saving.');
    return { name, note, side, san };
  }
  function put({ id, ...line }) {
    const { side, name, san, note } = validate(line);
    const rows = readAll(),
      index = rows.findIndex((x) => x.id === id);
    if (rows.some((x) => x.side === side && x.san === san && x.id !== id))
      throw new Error('This line is already in your ' + sideName(side) + ' repertoire.');
    if (id && index < 0) throw new Error('This line was removed in another tab. Save a new line.');
    if (id && rows[index].san !== san) throw new Error('Save the new moves as a branch.');
    const entry = { id: id || crypto.randomUUID(), name, note, side, san };
    if (index < 0) rows.unshift(entry);
    else rows[index] = entry;
    persist(rows);
    return entry;
  }
  function progressKey(entry) {
    const ref = origin(entry.san);
    return ref ? ref.fi + ':' + ref.li + ':' + entry.side : 'book:' + entry.id + ':' + entry.side;
  }
  function link(entry, mode = 'study') {
    return `trainer.html?book=${entry.id}&side=${entry.side}&mode=${mode}`;
  }
  function button(side, san) {
    const saved = find(side, san);
    return saved
      ? `<a class="button bookLink savedLine" href="repertoire.html?book=${saved.id}&side=${side}">${icon('check', 16)}In ${sideName(side)} repertoire ${icon('arrow-up-right', 14)}</a>`
      : `<button class="bookLink" data-add-book title="Save the full variation for ${sideName(side)}">${icon('bookmark', 16)}Add to repertoire</button>`;
  }
  function add(button, side, name, san) {
    try {
      if (!find(side, san)) put({ side, name, san });
      button.outerHTML = Book.button(side, san);
    } catch (e) {
      showDialog('Could not save', `<p>${escapeText(e.message)}</p>`);
    }
  }
  function backup() {
    const history = memProgress();
    const lines = readAll().map(({ id, side, san, name, note }) => ({
      side,
      san,
      name,
      note,
      review: history[progressKey({ id, side, san })],
    }));
    return JSON.stringify({ format: 'quiet-square-repertoire', version: 1, lines }, null, 2);
  }
  async function restore(file) {
    if (file.size > 16 * 1024 * 1024) throw Error('This file is too large to be a repertoire backup.');
    const data = JSON.parse(await file.text());
    if (data?.format !== 'quiet-square-repertoire' || data.version !== 1 || !Array.isArray(data.lines))
      throw Error('Choose a Quiet Square repertoire backup.');
    // Rebuild IDs and verify every game before writing anything to browser storage.
    const incoming = [];
    for (const raw of data.lines) {
      const entry = { ...validate(raw), id: crypto.randomUUID() };
      let review;
      if (raw.review) {
        review = {};
        for (const key of [
          'sessions',
          'attempts',
          'correct',
          'streak',
          'bestStreak',
          'lastMistakes',
          'lastCompleted',
          'dueAt',
        ]) {
          const value = raw.review[key] ?? 0;
          if (!Number.isSafeInteger(value) || value < 0) throw Error('Invalid review information.');
          review[key] = value;
        }
      }
      if (review && review.correct > review.attempts) throw Error('Invalid review accuracy.');
      incoming.push({ entry, review });
      if (incoming.length % 10 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
    }
    const rows = readAll(),
      reviews = memProgress();
    const seen = new Set(rows.map((row) => row.side + ' ' + row.san));
    let added = 0;
    for (const { entry, review } of incoming) {
      const key = entry.side + ' ' + entry.san;
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push(entry);
      added++;
      const id = progressKey(entry);
      if (review && !reviews[id]) reviews[id] = review;
    }
    if (added) {
      persist(rows);
      try {
        localStorage.setItem('quiet-square-' + memKey, JSON.stringify(reviews));
      } catch {
        throw Error('The lines were saved, but there was no space for the review schedule.');
      }
    }
    return added;
  }
  return {
    all: readAll,
    find,
    origin,
    put,
    backup,
    restore,
    remove: (id) => persist(readAll().filter((x) => x.id !== id)),
    progressKey,
    link,
    button,
    add,
  };
})();
