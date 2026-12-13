'use strict';
// Carry bookmarks and recall progress across the v15.1 opening corrections.
(() => {
  const changes = [
    [
      0,
      2,
      'Two Knights Defense',
      2,
      'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Be6',
    ],
    [
      0,
      3,
      'Italian Four Knights',
      3,
      'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 Nc3 d6 h3 O-O O-O h6 Be3 Bb6 Qd2 Be6',
    ],
    [
      2,
      0,
      'Najdorf · English Attack',
      0,
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Nbd7 Qd2 b5 O-O-O Nb6 g4 b4',
    ],
    [
      3,
      1,
      'Classical · Winawer',
      1,
      'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Bd3 c4 Be2 Bd7 Qxg7 Rg8 Qxh7',
    ],
    [
      4,
      1,
      'Advance Variation',
      1,
      'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 O-O Nc6 Be3 Qb6 Nc3 Qxb2 Nb5 O-O-O Rb1 Qxa2 Ra1 Qb2',
    ],
    [4, 3, 'Two Knights Variation', 3, null],
    [5, 0, 'Queen’s Gambit Declined · Orthodox', 0, null],
    [7, 2, 'Jobava London', 2, 'd4 d5 Nc3 Nf6 Bf4 c5 e3 Nc6 Nb5 e5 dxe5 Ne4 Nf3 Be6 Bd3 Be7 O-O O-O'],
    [7, 3, "Against the Queen's Gambit", 3, null],
    [8, 0, 'Classical Variation', 0, null],
    [8, 3, 'Goring Gambit', 3, 'e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 O-O O-O e5 Ng4 Bf4'],
    [
      9,
      2,
      'Reversed Sicilian',
      2,
      'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3 O-O Be3 Be6 Rc1 f5',
    ],
    [9, 3, 'Botvinnik System', 3, 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 d6 Nge2 Be6 d3 Qd7 O-O Nf6 f4 O-O f5'],
    [10, 2, '150 Attack', 2, 'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 O-O-O b5 Bh6 Bxh6 Qxh6 Qa5 Kb1 Nbd7'],
    [10, 3, 'Byrne Variation', 3, null],
    [
      11,
      2,
      'Portuguese Variation',
      2,
      'e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 c4 e6 dxe6 Nc6 exf7+ Kxf7 Be3 Bb4+ Nc3 Re8 Kf2',
    ],
    [
      11,
      3,
      'Icelandic Gambit',
      3,
      'e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Nf3 Nc6 d4 Bb4+ Nc3 Qe7 Be2 O-O-O O-O Nxd4 Nxd4 Bxc3',
    ],
    [12, 3, 'Two Pawns Attack', 3, null],
    [13, 0, 'Vienna Gambit', 0, null],
    [
      13,
      1,
      'Bishop’s Opening Setup',
      1,
      'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nf3 Be7 Nxe5 O-O Nxc6 dxc6 d4 Bf6 O-O Bf5',
    ],
    [
      13,
      2,
      'Four Knights Setup',
      2,
      'e4 e5 Nc3 Nf6 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Be7 d4 exd4 Nxd4 c5 Nb3 Qxd1 Rxd1 Be6',
    ],
    [13, 3, 'Falkbeer Variation', 3, null],
    [
      14,
      0,
      'Accepted · Classical',
      0,
      'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Bxf4 dxe5 Bxe5 Bg7 Nc3 O-O Qd2 Nc6',
    ],
    [
      14,
      3,
      'Fischer Defense',
      3,
      'e4 e5 f4 exf4 Nf3 d6 d4 g5 h4 g4 Ng5 h6 Nxf7 Kxf7 Bc4+ d5 Bxd5+ Kg7 O-O Nf6 Nc3',
    ],
    [15, 0, 'Classical Variation', 2, null],
    [15, 3, '4.Qc2 Variation', 3, null],
    [17, 0, 'King’s Indian Attack', 0, null],
    [17, 1, 'Symmetrical Variation', 1, null],
    [17, 2, 'Anglo-Slav', 2, 'Nf3 d5 c4 c6 g3 Nf6 Bg2 Bf5 O-O e6 d3 h6 Nbd2 Be7 Qc2 O-O e4 Bh7 Re1 a5'],
    [
      17,
      3,
      'Reversed Gruenfeld',
      3,
      'Nf3 d5 c4 g6 g3 Bg7 Bg2 Nf6 O-O O-O d4 c6 Nc3 dxc4 e3 Be6 Ng5 Bd5 e4 h6',
    ],
    [18, 1, 'Cochrane Gambit', 1, 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 Nxe4 Bc4+ Be6 Bxe6+ Kxe6 O-O'],
    [
      20,
      1,
      'Russian System',
      1,
      'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6 Be2 b5 Qb3 c5 O-O',
    ],
    [21, 0, 'Open Catalan', 0, 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 a4 c5 Qxc4'],
    [
      22,
      1,
      'Four Pawns Setup',
      1,
      'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Nf3 O-O Be2 Re8 O-O',
    ],
    [25, 1, 'Dutch Setup', 1, 'f4 d5 Nf3 Nf6 e3 e6 b3 Be7 Bb2 O-O Bd3 c5 O-O Nc6 Ne5 Qc7 Nc4 b6'],
    [
      27,
      1,
      'Scotch Variation',
      1,
      'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O Bd2 d5 Be2 Re8 O-O dxe4',
    ],
    [28, 1, 'Averbakh System', 1, null],
    [29, 0, 'Accepted Main Line', 0, 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3'],
  ];
  const mark = 'catalog-v16';
  if (read(mark) === 'done') return;
  const stats = memProgress();
  const entries = Book.all();
  const oldStars = stored('favorite-lines-v1', []);
  const stars = new Set(Array.isArray(oldStars) ? oldStars : []);
  for (const [fi, li, previousName, target, previousMoves] of changes) {
    const fam = families[fi],
      line = fam.lines[target];
    const oldStar = fam.name + '::' + previousName;
    if (stars.delete(oldStar)) stars.add(fam.name + '::' + line[0]);
    for (const side of ['w', 'b']) {
      const prevKey = fi + ':' + li + ':' + side,
        prior = stats[prevKey];
      const entry = entries.find((e) => e.side === side && e.san === (previousMoves || line[2]));
      // A saved line keeps the exact moves and notes its owner saved.
      if (entry && !previousMoves && entry.name === previousName) entry.name = line[0];
      if (!prior) continue;
      if (previousMoves) {
        if (entry) {
          const personal = Book.progressKey(entry);
          if (!stats[personal]) stats[personal] = prior;
          delete stats[prevKey];
        } else {
          // A corrected continuation needs a fresh recall. Retain session history.
          prior.dueAt = 0;
          prior.streak = 0;
        }
      } else if (li !== target) {
        const key = fi + ':' + target + ':' + side;
        const other = stats[key];
        if (!other) stats[key] = prior;
        else {
          const latest = (prior.lastCompleted || 0) > (other.lastCompleted || 0) ? prior : other;
          stats[key] = {
            ...latest,
            sessions: (prior.sessions || 0) + (other.sessions || 0),
            bestStreak: Math.max(prior.bestStreak || 0, other.bestStreak || 0),
          };
        }
        delete stats[prevKey];
      }
    }
  }
  try {
    if (entries.length) localStorage.setItem('quiet-square-repertoire-v1', JSON.stringify(entries));
    if (stars.size) localStorage.setItem('quiet-square-favorite-lines-v1', JSON.stringify([...stars]));
    if (Object.keys(stats).length) localStorage.setItem('quiet-square-' + memKey, JSON.stringify(stats));
    save(mark, 'done');
  } catch {
    /* Private or full storage can still use the lessons. */
  }
})();
