// Only one UCI search can own the worker. Discard old results on navigation or undo.
class LocalEngine {
  worker = null;
  ready = false;
  active = null;
  pending = null;
  urls = [];
  cancel() {
    this.pending = null;
    if (this.active && !this.active.cancelled) {
      this.active.cancelled = true;
      this.worker.postMessage('stop');
    }
  }
  search(position, level, done, variations = 1) {
    this.cancel();
    this.pending = { position, level, done, variations, batch: new Map(), lines: [] };
    if (!this.worker && !this.loading) this.load();
    this.pump();
  }
  load() {
    this.loading = true;
    this.deadline = setTimeout(() => this.fail(), 16000);
    const script = document.createElement('script');
    script.src = 'vendor/engine.js';
    script.onerror = () => this.fail();
    window.startFish = (source, bytes) => {
      try {
        // A file:// page cannot share a blob URL with its worker. Hand the bytes
        // straight to the Emscripten loader and decode them off the UI thread.
        const init = `self.engineBytes = (function decode(data){
      if(Uint8Array.fromBase64)return Uint8Array.fromBase64(data);
      const raw=atob(data),binary=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)binary[i]=raw.charCodeAt(i);
      return binary;
    })("${bytes}");\n`;
        const workerCode = source.replace(
          'u=function(n){r={locateFile:',
          'u=function(n){r={wasmBinary:self.engineBytes,locateFile:',
        );
        const js = URL.createObjectURL(new Blob([init, workerCode], { type: 'text/javascript' }));
        this.urls = [js];
        const worker = (this.worker = new Worker(js));
        worker.onmessage = (e) => {
          if (this.worker === worker) this.message(e.data);
        };
        worker.onerror = () => {
          if (this.worker === worker) this.fail();
        };
        worker.postMessage('uci');
      } catch {
        this.fail();
      }
    };
    script.onload = () => script.remove();
    document.head.append(script);
  }
  fail() {
    clearTimeout(this.deadline);
    const job = this.pending || this.active;
    this.worker?.terminate();
    this.worker = null;
    this.ready = this.loading = false;
    this.urls.forEach((url) => URL.revokeObjectURL(url));
    this.urls = [];
    this.pending = this.active = null;
    if (job && !job.cancelled) job.done(null);
  }
  pump() {
    if (!this.ready || this.active || !this.pending) return;
    const job = (this.active = this.pending);
    this.pending = null;
    const [skill, ms] = { easy: [0, 120], club: [7, 290], expert: [19, 680], analysis: [20, 235] }[
      job.level
    ];
    for (const line of [
      'setoption name MultiPV value ' + job.variations,
      'setoption name Skill Level value ' + skill,
      job.position,
      'go movetime ' + (job.variations > 1 ? 530 : ms),
    ])
      this.worker.postMessage(line);
    this.deadline = setTimeout(() => this.fail(), 10000);
  }
  message(line) {
    if (line === 'uciok') {
      this.worker.postMessage('setoption name Hash value 16');
      this.worker.postMessage('isready');
      return;
    }
    if (line === 'readyok') {
      clearTimeout(this.deadline);
      this.ready = true;
      this.loading = false;
      this.urls.forEach((url) => URL.revokeObjectURL(url));
      this.urls = [];
      this.pump();
      return;
    }
    const job = this.active;
    if (!job) return;
    const match = line.match(/\bscore (cp|mate) (-?\d+)/);
    if (match && (!line.includes('multipv') || line.includes('multipv 1 ')))
      job.score = { kind: match[1], value: Number(match[2]) };
    // Publish only a coherent set from one finished depth. A timed search can
    // stop halfway through its next iteration and repeat the same root move.
    if (match && job.level === 'analysis' && !job.cancelled) {
      const pv = line.match(/\bpv ((?:[a-h][1-8][a-h][1-8][qrbn]?\s*)+)/);
      const depth = Number(line.match(/\bdepth (\d+)/)?.[1]);
      const rank = Number(line.match(/\bmultipv (\d+)/)?.[1]);
      if (pv && depth && rank && rank <= job.variations) {
        const row = {
          depth,
          rank,
          kind: match[1],
          value: Number(match[2]),
          moves: pv[1].trim().split(/\s+/).slice(0, 8),
        };
        if (!job.batch.has(depth)) job.batch.set(depth, new Map());
        const group = job.batch.get(depth);
        group.set(rank, row);
        const rows = [...group.values()];
        if (
          rows.length === job.variations &&
          new Set(rows.map((x) => x.moves[0])).size === rows.length
        ) {
          // A stopped iteration may output a root move with no continuation.
          // Keep the deepest complete set that also illustrates each reply.
          const quality = Math.min(
            ...rows.map((x) => (x.kind === 'mate' ? 6 : Math.min(6, x.moves.length))),
          );
          if (quality >= (job.quality || 0)) {
            job.quality = quality;
            job.lines = rows.sort((a, b) => a.rank - b.rank);
          }
        }
      }
    }
    if (line.startsWith('bestmove ')) {
      clearTimeout(this.deadline);
      this.active = null;
      if (!job.cancelled) {
        const top = job.lines[0];
        job.done({
          uci: top?.moves[0] || line.split(' ')[1],
          score: top || job.score,
          lines: job.lines,
        });
      }
      this.pump();
    }
  }
}
const engine = new LocalEngine();
