'use strict';
const Coach = {
  markup: `<aside id="coach" class="surface">
 <div class="coachBar"><div class="coachTitle">${icon('chart-no-axes-column', 17)}Stockfish</div>
 <button id="analysisToggle" class="icon" aria-label="Toggle engine lines"></button></div>
 <div id="engineRows"></div>
 <section id="strategy" class="scroll"></section>
 <div id="addLine"></div></aside>`,
  enabled: read('engine-lines', 'on') === 'on',
  preview: null,
  rows: [],
  error: false,
  pending: false,
  reset() {
    this.rows = [];
    this.error = this.pending = false;
    this.preview = null;
    this.fen = null;
  },
  waitingForReply() {
    return review === null && game.turn() !== side && ['guide', 'bot'].includes(phase) && !result;
  },
  hidden() {
    return memory && phase === 'guide';
  },
  bind() {
    $('analysisToggle').onclick = () => {
      this.enabled = !this.enabled;
      save('engine-lines', this.enabled ? 'on' : 'off');
      if (this.preview) this.close();
      if (phase === 'bot' && game.turn() !== side && review === null) {
        this.render();
        return;
      }
      this.rows = [];
      this.pending = this.error = false;
      engine.cancel();
      this.sync(review === null ? game : new Chess(review ? moves[review - 1].after : startFen));
      if (phase === 'bot' && review === null && !result) analyze();
    };
    $('engineRows').onclick = (e) => {
      const el = e.target.closest('[data-pv]');
      if (el) this.inspect(+el.dataset.pv, +el.dataset.index);
      if (e.target.closest('#retryLines')) {
        this.error = false;
        this.pending = false;
        refresh();
        if (phase === 'bot' && review === null) advance();
      }
    };
    $('addLine').onclick = (e) => {
      const btn = e.target.closest('[data-add-book]');
      if (btn)
        Book.add(
          btn,
          side,
          personal ? bookPool[selectedLine.index].name : selectedLine.name,
          labels.join(' '),
        );
      if (e.target.closest('#savePosition')) this.saveBranch();
    };
    $('strategy').onclick = (e) => {
      if (e.target.closest('#showPlan')) this.showPlan();
    };
    $('south').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pv-nav]');
      if (!btn) return;
      if (btn.dataset.pvNav === 'back') this.close();
      else this.step(Number(btn.dataset.pvNav));
    });
  },
  showPlan() {
    const san = labels.join(' ');
    showDialog(selectedLine.name, planDiagram(san, side, Book.find(side, san)?.note));
  },
  sync(shown) {
    const sourceFen = shown.fen();
    if (sourceFen !== this.fen) this.reset();
    this.fen = sourceFen;
    const san = labels.join(' '),
      note = Book.find(side, san)?.note || '';
    $('strategy').innerHTML = this.hidden()
      ? `<div class="planTitle">${icon('brain', 18)}Memory practice</div><p>Finish the line to see both sides’ plans and engine analysis.</p>`
      : `<button id="showPlan" class="planTitle">${icon('lightbulb', 17)}${labels.at(-1).endsWith('#') ? 'Trap review' : 'Middlegame plan'}${icon('arrow-up-right', 15)}</button>${planCards(san, side, note)}`;
    const played = moves
      .slice(0, review ?? moves.length)
      .map((m) => m.san)
      .join(' ');
    $('addLine').innerHTML =
      Book.button(side, san) +
      (!this.hidden() && played && played !== san && played.includes(' ') && !Book.find(side, played)
        ? '<button id="savePosition" class="quiet">Save played moves</button>'
        : '');
    this.render();
    if (this.preview) {
      this.place(false);
      return;
    }
    if (
      !this.enabled ||
      this.hidden() ||
      this.pending ||
      this.rows.length ||
      this.error ||
      shown.isGameOver() ||
      (review === null && (phase === 'bot' || result || (phase === 'guide' && game.turn() !== side)))
    )
      return;
    const count = review ?? moves.length,
      guard = epoch;
    this.pending = true;
    const cmd =
      'position fen ' +
      startFen +
      (count
        ? ' moves ' +
          moves
            .slice(0, count)
            .map((m) => m.lan)
            .join(' ')
        : '');
    engine.search(
      cmd,
      'analysis',
      (answer) => {
        if (guard !== epoch) return;
        this.receive(answer, sourceFen);
      },
      Math.min(3, shown.moves().length),
    );
  },
  receive(answer, sourceFen) {
    // Never resolve an engine request against the mutable board from a later turn.
    if (
      !this.enabled ||
      this.hidden() ||
      this.waitingForReply() ||
      this.fen !== sourceFen ||
      (review === null && (result || game.fen() !== sourceFen))
    )
      return;
    const turn = sourceFen.split(' ')[1];
    this.pending = false;
    const candidates = answer?.lines?.length
      ? answer.lines
      : answer?.uci
        ? [{ moves: [answer.uci], ...answer.score }]
        : [];
    this.rows = candidates
      .map((line) => {
        const p = new Chess(sourceFen),
          steps = [];
        for (const lan of line.moves) {
          if (p.isGameOver()) break;
          try {
            const step = p.move({ from: lan.slice(0, 2), to: lan.slice(2, 4), promotion: lan[4] });
            if (step.lan !== lan) break;
            steps.push(step);
          } catch {
            break;
          }
        }
        const n = line.value * (turn === 'w' ? 1 : -1);
        const score = !Number.isFinite(n)
          ? '—'
          : (n > 0 ? '+' : n < 0 ? '−' : '') +
            (line.kind === 'mate' ? 'M' + Math.abs(n) : (Math.abs(n) / 100).toFixed(2));
        return { steps, score, depth: line.depth };
      })
      .filter((x) => x.steps[0]?.color === turn && x.steps[0].before === sourceFen);
    this.error = !this.rows.length;
    this.render();
  },
  render() {
    const toggle = $('analysisToggle'),
      masked = this.hidden(),
      off = !this.enabled;
    $('coach').classList.toggle('liveAnalysis', !off && !masked && (!result || review !== null));
    toggle.disabled = masked;
    toggle.title = masked ? 'Hidden during recall' : off ? 'Show engine lines' : 'Hide engine lines';
    toggle.setAttribute('aria-pressed', String(!off && !masked));
    toggle.innerHTML = icon(off || masked ? 'eye-off' : 'eye', 17);
    const turn = this.fen.split(' ')[1];
    const waiting = this.waitingForReply();
    const last = moves[(review ?? moves.length) - 1];
    const status = masked
      ? 'Answers hidden'
      : off
        ? 'Engine lines hidden'
        : result && review === null
          ? 'Game over'
          : waiting
            ? phase === 'bot'
              ? sideName(turn) + ' is thinking…'
              : 'Waiting for ' + sideName(turn) + '’s reply…'
            : this.error
              ? 'Could not analyze this position.'
              : !this.rows.length
                ? 'Analyzing ' + sideName(turn) + '’s moves…'
                : '';
    const host = $('engineRows');
    if (status) {
      const showLast = last && !masked && !off && !result && !this.error;
      host.innerHTML = `<div class="analysisState" role="status">
        ${showLast ? `<span>${sideName(last.color)} played ${this.notation(last)}</span>` : ''}
        <small>${status}</small></div>${this.error ? '<button id="retryLines">Retry</button>' : ''}`;
      return;
    }
    const title = this.preview
      ? 'Preview · ' + sideName(turn) + ' first'
      : review !== null
        ? 'Review · ' + sideName(turn) + ' to move'
        : phase === 'bot'
          ? sideName(turn) + ' · Your move'
          : sideName(turn) + ' to move';
    host.innerHTML = `<div class="analysisMeta"><small>${title}</small><small title="Positive scores favor White">White eval</small></div>${this.rows.map((line, r) => this.lineMarkup(line, r)).join('')}`;
  },
  notation(move) {
    return move.before.split(' ')[5] + (move.color === 'w' ? '.' : '…') + ' ' + move.san;
  },
  lineMarkup({ steps, score, depth }, row) {
    const button = (i) => {
      const m = steps[i];
      if (!m) return '';
      const active = this.preview?.row === row && this.preview.index === i + 1;
      const label = sideName(m.color) + ' ' + this.notation(m) + ' · ' + m.from + ' → ' + m.to;
      const number =
        i === 0 || m.color === 'w' ? m.before.split(' ')[5] + (m.color === 'w' ? '.' : '…') : '';
      return `<button data-pv="${row}" data-index="${i + 1}" data-color="${m.color}" aria-label="${label}" title="${label}" class="${active ? 'here' : ''}">${number ? `<span>${number}</span>` : ''}${m.san}</button>`;
    };
    // Keep White's move and Black's answer together as a numbered pair.
    const next = steps[0].color === 'w' ? 2 : 1;
    const pair = (i) => (steps[i] ? `<span class="pvPair">${button(i)}${button(i + 1)}</span>` : '');
    return `<div class="pvRow" title="Stockfish · Line ${row + 1}${depth ? ' · Depth ' + depth : ''}">
      <div class="pvLead">${button(0)}${next === 2 ? button(1) : ''}<b>${score}</b></div>
      <div class="pvMoves">${pair(next)}${pair(next + 2)}</div></div>`;
  },
  inspect(row, index) {
    if (!this.rows[row]) return;
    this.preview = { row, index, moves: this.rows[row].steps, base: review ?? moves.length };
    this.place(true);
    this.render();
    panel();
  },
  place(animated) {
    const pv = this.preview,
      p = new Chess(this.fen);
    let last;
    for (const move of pv.moves.slice(0, pv.index)) last = p.move(move.san);
    pv.game = p;
    board.draw(p, orientation, last, animated);
    if (pv.moves[pv.index]) board.arrow(pv.moves[pv.index]);
    $('north').innerHTML =
      `<span class="previewTag">${icon('eye', 15)} Line ${pv.row + 1} · ${last.san}</span><span class="stretch"></span><small>${p.isCheckmate() ? 'Checkmate' : p.isDraw() ? 'Draw' : sideName(p.turn()) + ' to move'}</small>`;
    $('south').innerHTML =
      `<div class="pvNav"><button data-pv-nav="-1" aria-label="Previous engine move" ${pv.index === 1 ? 'disabled' : ''}>${icon('chevron-left')}</button><small>${pv.index} / ${pv.moves.length}</small><button data-pv-nav="1" aria-label="Next engine move" ${pv.index === pv.moves.length ? 'disabled' : ''}>${icon('chevron-right')}</button><button data-pv-nav="back">${icon('x', 15)}Back to board</button></div>`;
    $('evaluation').hidden = true;
    $('undo').disabled = true;
  },
  step(delta) {
    if (!this.preview) return;
    const pv = this.preview;
    pv.index = Math.max(1, Math.min(pv.moves.length, pv.index + delta));
    this.place(delta === 1);
    this.render();
    panel();
  },
  close() {
    this.preview = null;
    refresh();
  },
  play() {
    const pv = this.preview;
    if (!pv || pv.game.isGameOver()) return;
    rewindTo(pv.base);
    for (const m of pv.moves.slice(0, pv.index)) moves.push(game.move(m.san));
    playFrom(moves.length);
  },
  saveBranch() {
    const pv = this.preview;
    const tokens = moves.slice(0, pv?.base ?? review ?? moves.length).map((m) => m.san);
    if (pv) tokens.push(...pv.moves.slice(0, pv.index).map((m) => m.san));
    const san = tokens.join(' '),
      existing = Book.find(side, san);
    if (existing) {
      showDialog(
        'Already saved',
        `<a class="button primary" href="repertoire.html?book=${existing.id}">Open in repertoire</a>`,
      );
      return;
    }
    showDialog(
      'Save branch',
      `<form id="saveBranchForm" class="bookForm">
  <label>Line name<input required maxlength="80" id="branchName" value="${selectedLine.name} · ${tokens.at(-1)}"></label>
  <label>Notes<textarea rows="3" id="branchNote" maxlength="1200"></textarea></label>
  <p id="branchError" role="alert"></p><button class="primary fill">Save for ${sideName(side)}</button></form>`,
    );
    $('saveBranchForm').onsubmit = (e) => {
      e.preventDefault();
      try {
        const entry = Book.put({ side, san, name: $('branchName').value, note: $('branchNote').value });
        showDialog(
          'Branch saved',
          `<a class="button primary" href="repertoire.html?book=${entry.id}">Open in repertoire</a><button id="stay" class="fill">Keep practicing</button>`,
        );
        $('stay').onclick = () => modal.close();
      } catch (err) {
        $('branchError').textContent = err.message;
      }
    };
  },
};
