class Board {
  constructor(host, canPlay, attempt) {
    this.host = host;
    this.canPlay = canPlay;
    this.attempt = attempt;
    this.cells = new Map();
    host.innerHTML = `<div class="cells"></div><svg class="arrows" viewBox="0 0 800 800" aria-hidden="true"></svg>`;
    this.grid = host.firstElementChild;
    this.svg = host.lastElementChild;
    this.grid.onpointerdown = (e) => this.down(e);
    this.grid.onpointermove = (e) => this.move(e);
    this.grid.onpointerup = (e) => this.up(e);
    this.grid.onpointercancel = this.grid.onlostpointercapture = (e) => {
      if (this.drag?.id === e.pointerId) this.clear();
    };
    this.grid.oncontextmenu = (e) => {
      e.preventDefault();
      this.clear();
    };
    this.grid.onclick = (e) => {
      if (!e.detail && e.target.closest('[data-sq]')) this.tap(e.target.closest('[data-sq]').dataset.sq);
    };
    this.grid.onkeydown = (e) => {
      const i = [...this.grid.children].indexOf(e.target),
        step = { ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (step) {
        e.preventDefault();
        const cell = this.grid.children[i + step];
        if (cell) {
          e.target.tabIndex = -1;
          cell.tabIndex = 0;
          cell.focus({ preventScroll: true });
        }
      }
      if (e.key === 'Escape') this.clear();
    };
  }
  orient(side) {
    this.side = side;
    this.grid.replaceChildren();
    this.cells.clear();
    for (let i = 0; i < 64; i++) {
      const j = side === 'w' ? i : 63 - i,
        f = j % 8,
        r = Math.floor(j / 8);
      const name = 'abcdefgh'[f] + (8 - r),
        cell = document.createElement('button');
      cell.dataset.sq = name;
      cell.className = 'sq ' + ((f + r) % 2 ? 'dark' : 'light');
      cell.tabIndex = i === 0 ? 0 : -1;
      cell.innerHTML = `${i % 8 === 0 ? '<b class="rank">' + name[1] + '</b>' : ''}${i >= 56 ? '<b class="file">' + name[0] + '</b>' : ''}`;
      this.cells.set(name, cell);
      this.grid.append(cell);
    }
  }
  point(sq) {
    const x = sq.charCodeAt(0) - 97,
      y = 8 - Number(sq[1]);
    return (this.side === 'w' ? [x, y] : [7 - x, 7 - y]).map((v) => v * 100 + 50);
  }
  arrow(move) {
    this.svg.replaceChildren();
    if (!move) return;
    const [x, y] = this.point(move.from),
      [a, b] = this.point(move.to);
    const d = Math.hypot(a - x, b - y),
      angle = (Math.atan2(b - y, a - x) * 180) / Math.PI;
    this.svg.innerHTML = `<g transform="translate(${x},${y}) rotate(${angle})"><path d="M24 -7 H${d - 40} V-22 L${d - 5} 0 L${d - 40} 22 V7 H24 Q15 0 24 -7Z"/></g>`;
  }
  draw(game, side, last, animated = false) {
    this.clear();
    this.game = game;
    if (this.side !== side) this.orient(side);
    const check = game.inCheck();
    for (const [sq, cell] of this.cells) {
      const p = game.get(sq),
        code = p ? p.color + p.type : '';
      cell.classList.toggle('last', sq === last?.from || sq === last?.to);
      cell.classList.toggle('danger', check && p?.type === 'k' && p.color === game.turn());
      cell.setAttribute(
        'aria-label',
        sq + (p ? ' ' + sideName(p.color) + ' ' + pieceNames[p.type] : ''),
      );
      const old = cell.querySelector('.piece');
      if (old?.dataset.code !== code + prefs.pieces) {
        old?.remove();
        if (p)
          cell.insertAdjacentHTML(
            'beforeend',
            `<span class="piece" data-code="${code + prefs.pieces}">${pieceMarkup(code)}</span>`,
          );
      }
    }
    this.arrow(null);
    if (animated && last && timing().glide) {
      const slide = (from, to) => {
        const el = this.cells.get(to).querySelector('.piece');
        if (!el) return;
        const [x, y] = this.point(from),
          [a, b] = this.point(to);
        el.animate(
          [
            { transform: `translate(${x - a}%,${y - b}%)`, zIndex: 6 },
            { transform: 'translate(0,0)', zIndex: 6 },
          ],
          { duration: timing().glide, easing: 'cubic-bezier(.21,.74,.25,1)' },
        );
      };
      slide(last.from, last.to);
      if (last.flags.includes('k')) slide('h' + last.to[1], 'f' + last.to[1]);
      if (last.flags.includes('q')) slide('a' + last.to[1], 'd' + last.to[1]);
    }
  }
  clear() {
    this.drag?.piece?.classList.remove('lift');
    if (this.drag?.piece) this.drag.piece.style.transform = '';
    this.drag = null;
    this.selected = null;
    this.targets = [];
    this.grid
      .querySelectorAll('.pick,.legal,.capture,.over')
      .forEach((c) => c.classList.remove('pick', 'legal', 'capture', 'over'));
  }
  select(sq) {
    this.clear();
    this.selected = sq;
    this.cells.get(sq).classList.add('pick');
    this.targets = this.game.moves({ square: sq, verbose: true });
    for (const m of this.targets) this.cells.get(m.to).classList.add(m.captured ? 'capture' : 'legal');
  }
  tap(sq) {
    if (!this.canPlay()) return;
    if (this.targets.some((m) => m.to === sq)) {
      this.drop(sq, false);
      return;
    }
    if (this.selected === sq || this.game.get(sq)?.color !== this.game.turn()) this.clear();
    else this.select(sq);
  }
  drop(sq, dragged) {
    const moves = this.targets.filter((m) => m.to === sq);
    this.clear();
    if (!moves.length) return;
    if (moves.length === 1) {
      this.attempt(moves[0], dragged);
      return;
    }
    showDialog(
      'Promote to',
      `<div class="promote">${['q', 'r', 'b', 'n'].map((p) => `<button data-promotion="${p}" aria-label="${pieceNames[p]}">${pieceMarkup(moves[0].color + p)}</button>`).join('')}</div>`,
    );
    modal.querySelectorAll('[data-promotion]').forEach(
      (b) =>
        (b.onclick = () => {
          modal.close();
          this.attempt(
            moves.find((m) => m.promotion === b.dataset.promotion),
            dragged,
          );
        }),
    );
  }
  down(e) {
    if (!e.isPrimary || e.button !== 0 || !this.canPlay()) return;
    const cell = e.target.closest('[data-sq]');
    if (!cell) return;
    e.preventDefault();
    const sq = cell.dataset.sq;
    const own = this.game.get(sq)?.color === this.game.turn(),
      again = this.selected === sq;
    if (own) this.select(sq);
    const bounds = cell.getBoundingClientRect();
    this.drag = {
      id: e.pointerId,
      sq,
      own,
      again,
      piece: own ? cell.querySelector('.piece') : null,
      x: e.clientX,
      y: e.clientY,
      cx: bounds.x + bounds.width / 2,
      cy: bounds.y + bounds.height / 2,
      rect: this.grid.getBoundingClientRect(),
    };
    this.grid.setPointerCapture(e.pointerId);
  }
  target(e) {
    const b = this.drag.rect,
      x = Math.floor(((e.clientX - b.left) * 8) / b.width),
      y = Math.floor(((e.clientY - b.top) * 8) / b.height);
    return x < 0 || y < 0 || x > 7 || y > 7 ? null : this.grid.children[y * 8 + x];
  }
  move(e) {
    const d = this.drag;
    if (!d?.piece || d.id !== e.pointerId) return;
    if (!d.moving && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return;
    if (!d.moving) {
      d.piece.getAnimations().forEach((a) => a.cancel());
      d.piece.classList.add('lift');
      d.moving = true;
    }
    d.piece.style.transform = `translate3d(${e.clientX - d.cx}px,${e.clientY - d.cy}px,0) scale(1.09)`;
    const over = this.target(e);
    if (d.over !== over) {
      d.over?.classList.remove('over');
      over?.classList.add('over');
      d.over = over;
    }
  }
  up(e) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    const sq = this.target(e)?.dataset.sq;
    if (!sq || !this.canPlay()) {
      this.clear();
      return;
    }
    if (d.own && sq !== d.sq) {
      this.drop(sq, true);
      return;
    }
    this.drag = null;
    if (d.moving) {
      d.piece.classList.remove('lift');
      d.piece.style.transform = '';
      this.clear();
    } else if (!d.own && sq === d.sq) this.tap(sq);
    else if (d.again) this.clear();
  }
}
