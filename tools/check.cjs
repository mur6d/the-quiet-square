// Standalone checks use the same chess.js build shipped to browsers.
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path');
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const context = vm.createContext({ window: {} });
for (const file of ['vendor/chess.js', 'openings.js', 'plans.js', 'lessons.js'])
  vm.runInContext(read(file), context, { filename: file });
const { Chess } = context.window;
const { families, lessons, plans } = vm.runInContext('({families,lessons,plans:planLibrary})', context);
let plies = 0;
const seen = new Set(),
  lessonIDs = new Set();
function play(game, san, label) {
  assert(!game.isGameOver(), label + ' has moves after game over');
  assert.equal(game.move(san, { strict: true }).san, san, label);
  plies++;
}
for (const family of families) {
  const names = new Set();
  for (const [title, note, san, trap, side] of family.lines) {
    const label = family.name + ' · ' + title;
    assert(!names.has(title) && !seen.has(san), 'Duplicate variation ' + label);
    names.add(title);
    seen.add(san);
    assert(note.length > 20, label);
    const g = new Chess();
    for (const token of san.split(' ')) play(g, token, label);
    assert.equal(g.isCheckmate(), !!trap, label);
    assert(!g.isDraw(), label);
    if (trap) assert.notEqual(g.turn(), side, label);
    const [focus, white, black] = plans[san] || [];
    assert.match(focus, /^[a-h][1-8]$/);
    assert(white && black && white !== black, label);
  }
}
assert.equal(seen.size, Object.keys(plans).length);
for (const [fi, li, prefix] of [
  [4, 3, 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6'],
  [4, 4, 'e4 c6 Nc3 d5 Nf3'],
  [10, 3, 'e4 d6 d4 Nf6 Nc3 g6 Bc4'],
  [10, 4, 'e4 d6 d4 Nf6 Nc3 g6 Bg5'],
  [15, 0, 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2'],
  [15, 2, 'd4 Nf6 c4 e6 Nc3 Bb4 e3'],
]) {
  assert(families[fi].lines[li][2].startsWith(prefix + ' '), families[fi].lines[li][0]);
}
for (const lesson of lessons) {
  assert(!lessonIDs.has(lesson.id));
  lessonIDs.add(lesson.id);
  const game = new Chess(lesson.fen),
    learner = game.turn();
  for (const [line, why] of lesson.rows) {
    assert.equal(game.turn(), learner, lesson.title);
    assert(why && why.length > 5, lesson.title);
    for (const token of line.split(' ')) play(game, token, lesson.title);
  }
  assert(game.isGameOver() || game.history({ verbose: true }).at(-1)?.promotion, lesson.title);
}
const paths = JSON.parse(read('service-worker.js').match(/CORE=(\[.*?\]);/s)[1]);
assert.equal(new Set(paths).size, paths.length);
for (const file of paths) {
  if (file === './') continue;
  const text = read(file);
  if (file.endsWith('.js')) new vm.Script(text, { filename: file });
  if (file.endsWith('.html'))
    for (const [, url] of text.matchAll(/(?:src|href)="([^"]+)"/g))
      assert(paths.includes('./' + url), file + ' refers to an uncached file ' + url);
}
console.log(
  families.length +
    ' families, ' +
    seen.size +
    ' unique lines and plans, ' +
    lessons.length +
    ' endgames, ' +
    plies +
    ' legal half-moves, ' +
    paths.length +
    ' offline paths.',
);
