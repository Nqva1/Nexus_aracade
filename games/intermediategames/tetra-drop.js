function createGameIcon() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Deep cosmic background gradient
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, '#0d0f1e');
  bg.addColorStop(0.5, '#191d3a');
  bg.addColorStop(1, '#261433');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle grid lines
  ctx.strokeStyle = 'rgba(74, 111, 224, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Glowing radial aura behind centerpiece
  const glow = ctx.createRadialGradient(256, 250, 20, 256, 250, 210);
  glow.addColorStop(0, 'rgba(255, 92, 133, 0.45)');
  glow.addColorStop(0.55, 'rgba(63, 208, 224, 0.22)');
  glow.addColorStop(1, 'rgba(13, 15, 30, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Helper to draw beveled tetromino blocks
  function drawBlock(bx, by, size, color) {
    const w = size - 4;
    const b = Math.round(size * 0.16);
    const m = Math.round(size * 0.28);

    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = color;
    ctx.fillRect(bx, by, w, w);
    ctx.restore();

    // Top-left highlight bevel
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + w, by);
    ctx.lineTo(bx + w - b, by + b);
    ctx.lineTo(bx + b, by + b);
    ctx.lineTo(bx + b, by + w - b);
    ctx.lineTo(bx, by + w);
    ctx.fill();

    // Bottom-right shadow bevel
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath();
    ctx.moveTo(bx + w, by + w);
    ctx.lineTo(bx, by + w);
    ctx.lineTo(bx + b, by + w - b);
    ctx.lineTo(bx + w - b, by + w - b);
    ctx.lineTo(bx + w - b, by + b);
    ctx.lineTo(bx + w, by);
    ctx.fill();

    // Inner core
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(bx + m, by + m, w - 2 * m, w - 2 * m);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx + m + 1, by + m + 1, w - 2 * m - 2, w - 2 * m - 2);
  }

  // Draw floating background pieces
  const s = 76;
  // Cyan I-piece along bottom
  for (let i = 0; i < 4; i++) {
    drawBlock(104 + i * s, 368, s, '#3fd0e0');
  }
  // Centerpiece T-piece (purple/magenta)
  drawBlock(218, 134, s, '#a65bd6');
  drawBlock(142, 210, s, '#a65bd6');
  drawBlock(218, 210, s, '#ff5c85');
  drawBlock(294, 210, s, '#a65bd6');

  // Sparkle particles
  const sparks = [
    [95, 110, 4, '#ffd23f'],
    [415, 125, 5, '#3fd0e0'],
    [395, 315, 4, '#ff5c85'],
    [115, 310, 3, '#ffffff'],
    [256, 76, 4, '#ffd23f']
  ];
  for (const [sx, sy, sr, sc] of sparks) {
    ctx.fillStyle = sc;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer sleek border frame
  ctx.strokeStyle = 'rgba(255, 92, 133, 0.5)';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 488);

  return c.toDataURL('image/png');
}

window.ARCADE_GAMES = window.ARCADE_GAMES || [];
window.ARCADE_GAMES.push({
  id: 'tetra-drop',
  title: 'Tetra.drop',
  description: 'A TETR.IO-style stacker featuring Sprint, Blitz, Infinite, and AI Versus modes.',
  category: 'Puzzle',
  icon: createGameIcon(),
  bannerGradient: 'linear-gradient(135deg, #d9365e 0%, #4a6fe0 100%)',
  controls: [
    'Left / Right Arrows — Move Left / Right',
    'Down Arrow — Soft Drop',
    'Spacebar — Hard Drop',
    'Up Arrow / X — Rotate Right',
    'Z Key — Rotate Left',
    'A Key — Rotate 180',
    'C / Shift — Hold Piece',
    'R Key — Restart',
    'Esc — Menu'
  ],
  start: function (container) {
    const HIGHSCORE_KEY = 'tetra-drop_highscore';
    const PLAYTIME_KEY = 'tetra-drop_playtime';

    container.innerHTML = '';
    const prevPos = container.style.position;
    if (!container.style.position || container.style.position === 'static') {
      container.style.position = 'relative';
    }

    const host = document.createElement('div');
    host.style.cssText = 'width:100%;height:100%;overflow:auto;background:#0d0f1e;color:#e8ebf7;font-family:"Bahnschrift","DIN Alternate","Segoe UI",system-ui,sans-serif;display:flex;justify-content:center;';
    container.appendChild(host);

    const styleEl = document.createElement('style');
    styleEl.textContent = `
      .td-root{--bg:#0d0f1e;--ink:#e8ebf7;--panel:#171a30;--mut:#8f97bd;--line:#2a2f52;--acc:#ff5c85;width:100%;max-width:980px;padding:14px;box-sizing:border-box;color:var(--ink)}
      .td-root *{box-sizing:border-box}
      .td-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 10px;flex-wrap:wrap}
      .td-top h1{font-size:22px;margin:0;letter-spacing:.02em}
      .td-bar{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mut)}
      .td-bar button{width:auto;margin:0;padding:5px 10px;font-size:12px;border-radius:6px;border:1px solid var(--line);background:#171a30;color:var(--ink);cursor:pointer;font-weight:600}
      .td-bar button:hover{border-color:var(--acc)}
      .td-wrap{position:relative;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#0b0d1a;margin:0 auto}
      .td-wrap canvas{display:block;width:100%;height:auto}
      .td-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,10,22,.82)}
      .td-ov.off{display:none}
      .td-root .card{background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:20px;width:min(380px,90%);text-align:center}
      .td-root .card h2{margin:0 0 6px;font-size:22px}
      .td-root .card p{margin:4px 0 12px;color:var(--mut);font-size:14px;line-height:1.45}
      .td-root .card button{display:block;width:100%;margin:8px 0 0;padding:11px;border-radius:8px;border:1px solid var(--line);background:transparent;color:var(--ink);font:inherit;font-weight:600;cursor:pointer;text-align:left}
      .td-root .card button small{display:block;font-weight:400;color:var(--mut);margin-top:2px}
      .td-root .card button:hover,.td-root .card button:focus-visible{border-color:var(--acc);outline:2px solid var(--acc);outline-offset:1px}
      .td-root .lvs{display:flex;gap:6px;margin:4px 0 10px}.td-root .lvs button{margin:0;text-align:center;flex:1}.td-root .lvs button.on{border-color:var(--acc);background:var(--acc);color:#fff}
      .td-root .card.menu{width:min(560px,94%);padding:10px;background:#0e1020;color:#fff;border-color:#2a2f52;text-align:left;max-height:94%;overflow:auto}
      .td-root .tip{border:1px dashed #b8892a;color:#e8c46a;font-size:11px;letter-spacing:.06em;text-transform:uppercase;text-align:center;padding:8px;margin-bottom:4px}
      .td-root .mrow{display:flex;align-items:center;gap:16px;margin:6px 0 0;padding:10px 14px;border:0;border-radius:2px;color:#fff}
      .td-root .mrow svg{width:84px;height:34px;flex:none}
      .td-root .mrow b{display:block;font-size:20px;letter-spacing:.06em}
      .td-root .mrow small{display:block;margin-top:3px;color:rgba(255,255,255,.62);font-size:11px;letter-spacing:.05em;text-transform:uppercase}
      .td-root .mrow:hover,.td-root .mrow:focus-visible{filter:brightness(1.3)}
      .td-root .c1{background:#3b2036}.td-root .c2{background:#1f2347}.td-root .c3{background:#1d4a2c}.td-root .c4{background:#1f3357}.td-root .c5{background:#2b2b2b}
      .td-root .back{display:inline-block;width:auto;margin:0 0 6px;padding:6px 14px;text-align:center;background:#1c2040;color:#fff;border:1px solid #2a2f52}
      .td-root .card h2.mt{margin:6px 0 8px;font-size:20px;letter-spacing:.06em;color:#fff}.td-root .card h2.mt.sub{margin-top:14px;font-size:15px;color:#8f97bd}
      .td-root .card p.sm{font-size:12px;color:#aab0d0;line-height:1.5;margin:0 0 8px}
      .td-root .kr{display:flex;align-items:center;gap:8px;margin:4px 0;color:#fff;font-size:14px}.td-root .kr>span{flex:1}
      .td-root .kb{width:110px;margin:0;padding:6px;text-align:center;background:#1c2040;color:#fff}.td-root .kb.on{border-color:var(--acc);background:var(--acc)}
      .td-root .vsbox{padding:10px 4px;color:#fff;font-size:13px}.td-root .vsbox small{display:block;color:#aab0d0;margin-top:6px}
      .td-root .card.menu .lvs button{color:#fff;background:#1c2040}.td-root .card.menu .lvs button.on{background:var(--acc)}
      .td-root .pw{width:100%;padding:10px;border-radius:6px;border:1px solid #2a2f52;background:#1c2040;color:#fff;font:inherit;margin:6px 0}.td-root .err{color:#ff7a8a;font-size:12px;min-height:16px;margin-bottom:6px}
      .td-root .rk{font-size:72px;font-weight:800;line-height:1;margin:6px 0 0}.td-root .rl{display:block;font-size:11px;letter-spacing:.2em;color:var(--mut);margin-bottom:6px}
      .td-root .rS{color:#ffd23f;text-shadow:0 0 18px rgba(255,210,63,.6)}.td-root .rA{color:#ff6b6b}.td-root .rB{color:#4a90e0}.td-root .rC{color:#5fd06a}.td-root .rD{color:#8a78e0}.td-root .rE{color:#e0a040}.td-root .rF{color:#8f97bd}
      .td-root .logo{font-size:30px;font-weight:800;letter-spacing:.03em;text-align:center;color:#fff;margin:2px 0 8px}
      .td-root .dg{display:flex;gap:12px;align-items:center;margin:10px 0;color:#fff}.td-root .dg b{display:block;font-size:14px;letter-spacing:.05em}.td-root .dg span{display:block;font-size:12px;color:#aab0d0;line-height:1.5;margin-top:3px}
      @keyframes td_sd{from{transform:translateY(-115%)}to{transform:none}}.td-root .card.slide{animation:td_sd .9s cubic-bezier(.2,.8,.2,1)}
      @keyframes td_so{from{transform:none}to{transform:translateY(115%)}}.td-root .card.out{animation:td_so .42s cubic-bezier(.55,0,.85,.45) forwards;pointer-events:none}
      @keyframes td_fi{from{opacity:0}to{opacity:1}}.td-ov.fi{animation:td_fi .7s}
      @keyframes td_su{from{transform:translateY(115%)}to{transform:none}}.td-root .card.slideup{animation:td_su .9s cubic-bezier(.2,.8,.2,1)}
      @keyframes td_sou{from{transform:none}to{transform:translateY(-115%)}}.td-root .card.outup{animation:td_sou .42s cubic-bezier(.55,0,.85,.45) forwards;pointer-events:none}
      @keyframes td_pp{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}.td-root .card.pop{animation:td_pp .28s cubic-bezier(.2,.8,.2,1)}
      .td-root .xrow{display:flex;gap:10px;margin-top:14px}.td-root .xrow button{margin:0;text-align:center;flex:1}.td-root .xrow button.ex{background:var(--acc);border-color:var(--acc);color:#fff}
      .td-off{position:absolute;inset:0;background:#000;color:#8f97bd;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font-size:14px;animation:td_fi 1s;z-index:20}.td-off b{color:#fff;font-size:26px;letter-spacing:.04em}
      @media (prefers-reduced-motion:reduce){.td-root .card.pop,.td-root .card.slide,.td-root .card.slideup,.td-root .card.out,.td-root .card.outup,.td-ov.fi{animation:none}}
      .td-hint{color:var(--mut);font-size:13px;line-height:1.5;margin:10px 2px}
    `;
    host.appendChild(styleEl);

    const root = document.createElement('div');
    root.className = 'td-root';
    root.innerHTML = `
      <div class="td-top">
        <h1>Tetra.drop</h1>
        <div class="td-bar">
          <span id="td-pt">Playtime: 0m 00s</span>
          <button type="button" id="td-rst">Restart</button>
          <button type="button" id="td-fs">Fullscreen</button>
        </div>
      </div>
      <div class="td-wrap" id="td-wrap">
        <canvas id="td-c" width="640" height="700"></canvas>
        <div class="td-ov" id="td-ov"><div class="card" id="td-card"></div></div>
      </div>
      <p class="td-hint" id="td-hint"></p>
    `;
    host.appendChild(root);

    const C = root.querySelector('#td-c'),
      X = C.getContext('2d'),
      OV = root.querySelector('#td-ov'),
      CARD = root.querySelector('#td-card'),
      WRAP = root.querySelector('#td-wrap'),
      HINT = root.querySelector('#td-hint'),
      PT_EL = root.querySelector('#td-pt'),
      RST_BTN = root.querySelector('#td-rst'),
      FS_BTN = root.querySelector('#td-fs');

    let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
    let playtimeSaveAcc = 0;
    function formatPlaytime(sec) {
      const s = Math.floor(sec);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const r = s % 60;
      return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m ${String(r).padStart(2, '0')}s` : `${m}m ${String(r).padStart(2, '0')}s`;
    }
    function updatePlaytimeUI() {
      PT_EL.textContent = `Playtime: ${formatPlaytime(totalPlaytime)}`;
    }
    updatePlaytimeUI();

    const W = 10, H = 40, VIS = 20, S = 28, BX = 170, BY = 20, DAS = 120, ARR = 70, MINARR = 25, LOCK = 1000, MAXRESET = 30, SDF = 20, AX = 650;
    const COL = { I: '#3fd0e0', O: '#f2cf3a', T: '#a65bd6', S: '#5cc85c', Z: '#dc3a55', J: '#4a6fe0', L: '#e8762c', G: '#6b7088' };
    const SH = { I: ['....', 'XXXX', '....', '....'], O: ['.XX.', '.XX.', '....', '....'], T: ['.X.', 'XXX', '...'], S: ['.XX', 'XX.', '...'], Z: ['XX.', '.XX', '...'], J: ['X..', 'XXX', '...'], L: ['..X', 'XXX', '...'] };
    const rot = m => { const n = m.length; return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) => m[n - 1 - x][y])); };
    const ROT = {}; for (const k in SH) { let m = SH[k].map(r => [...r].map(c => c == 'X' ? 1 : 0)); ROT[k] = [m]; for (let i = 0; i < 3; i++) { m = rot(m); ROT[k].push(m); } }
    const Z5 = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
    const OJ = [Z5, [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]], Z5, [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]]];
    const OI = [[[0, 0], [-1, 0], [2, 0], [-1, 0], [2, 0]], [[-1, 0], [0, 0], [0, 0], [0, 1], [0, -2]], [[-1, 1], [1, 1], [-2, 1], [1, 0], [-2, 0]], [[0, 1], [0, 1], [0, 1], [0, -1], [0, 2]]];
    const COMBO = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 4, 4, 5];
    const B2BL = p => p >= 24 ? 4 : p >= 8 ? 3 : p >= 3 ? 2 : p >= 1 ? 1 : 0;
    const SGL = [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3];
    function dmg(n, ts, mini, combo, p) {
      const hard = n == 4 || ts, bonus = hard && n > 0 ? B2BL(p) : 0, cb = Math.max(combo, 0);
      const base = ts ? (mini ? [0, 0, 1, 2, 4][n] : [0, 2, 4, 6, 8][n]) : [0, 0, 1, 2, 4][n];
      if (n == 1 && (!ts || mini) && !bonus) return SGL[Math.min(cb, 20)];
      return Math.floor((base + bonus) * (1 + .25 * cb));
    }
    const held = { l: 0, r: 0, down: 0, dir: 0 };
    let g = null, last = performance.now(), mode = 'sprint', rafId = null, destroyed = false;
    const rnd = n => Math.floor(Math.random() * n);

    function newGame(m) {
      if (g && g.lvSaved) aiLv = g.lvSaved; mode = m;
      g = {
        mode: m, board: Array.from({ length: H }, () => Array(W).fill(0)), queue: [], seq: [], pi: 0, hold: null, canHold: true, cur: null,
        time: 0, cd: 2400, lines: 0, pieces: 0, combo: -1, b2b: false, ga: 0, lt: 0, lr: 0, das: 0, arr: 0, lastRot: false,
        incoming: [], botHP: 30, sent: 0, bt: 4200, hole: rnd(W), score: 0, pop: null, over: false, ai: m == 'vs' ? newAI() : null
      };
      C.width = g.ai ? 960 : 640; WRAP.style.maxWidth = C.width + 'px'; OV.classList.add('off'); HOMEON = false; spawn(nextPiece());
    }
    function nextPiece() {
      while (g.queue.length < 8) g.queue.push(draw7(g));
      return g.queue.shift();
    }
    function collide(k, r, x, y, B) {
      B = B || g.board; const m = ROT[k][r];
      for (let cy = 0; cy < m.length; cy++)for (let cx = 0; cx < m.length; cx++)if (m[cy][cx]) {
        const bx = x + cx, by = y + cy;
        if (bx < 0 || bx >= W || by >= H) return true;
        if (by >= 0 && B[by][bx]) return true;
      }
      return false;
    }
    function spawn(k) {
      const y = k == 'I' ? 19 : 20;
      g.cur = { k, r: 0, x: 3, y }; g.ga = 0; g.lt = 0; g.lr = 0; g.low = y; g.lastRot = false;
      if (collide(k, 0, 3, y)) return end(false);
    }
    function touch() { const c = g.cur; if (collide(c.k, c.r, c.x, c.y + 1) && g.lr < MAXRESET) { g.lt = 0; g.lr++; } }
    function move(dx, dy, nt) {
      const c = g.cur;
      if (collide(c.k, c.r, c.x + dx, c.y + dy)) {
        if (dx && !g.wallHit && ROT[c.k][c.r].some((row, cy) => row.some((v, cx) => v && (c.x + dx + cx < 0 || c.x + dx + cx >= W)))) { g.wallHit = true; g.shake = { age: 0, dir: dx }; }
        return false;
      }
      c.x += dx; c.y += dy; g.lastRot = false; if (dx) { g.wallHit = false; if (!nt) touch(); } return true;
    }
    function rotate(d) {
      const c = g.cur; if (c.k == 'O') return;
      const from = c.r, to = (c.r + d + 4) % 4;
      let list;
      if (d == 2) list = [[0, 0], [0, -1], [1, 0], [-1, 0], [0, 1]];
      else { const o = c.k == 'I' ? OI : OJ; list = o[from].map((p, i) => [p[0] - o[to][i][0], -(p[1] - o[to][i][1])]); }
      for (const [i, [dx, dy]] of list.entries())if (!collide(c.k, to, c.x + dx, c.y + dy)) {
        c.r = to; c.x += dx; c.y += dy; g.lastRot = true; g.kick = d == 2 ? 0 : i; touch(); return;
      }
    }
    function ghostY() { const c = g.cur; let y = c.y; while (!collide(c.k, c.r, c.x, y + 1)) y++; return y; }
    function hardDrop() { const y = ghostY(); g.score += 2 * (y - g.cur.y); g.cur.y = y; lock(); }
    function doHold() {
      if (!g.canHold) return;
      const k = g.cur.k; const h = g.hold; g.hold = k; g.canHold = false;
      spawn(h || nextPiece());
    }
    function pop(t) { g.pop = { t, age: 0 }; }
    function lock() {
      const c = g.cur, m = ROT[c.k][c.r]; let ts = false, mini = false;
      if (c.k != 'O' && c.k != 'T' && g.lastRot) {
        ts = collide(c.k, c.r, c.x - 1, c.y) && collide(c.k, c.r, c.x + 1, c.y) && collide(c.k, c.r, c.x, c.y - 1);
        if (ts) g.tilt = { age: 0, dir: Math.random() < .5 ? -1 : 1 };
      }
      if (c.k == 'T' && g.lastRot) {
        const oc = [[0, 0], [2, 0], [2, 2], [0, 2]].map(q => { const bx = c.x + q[0], by = c.y + q[1]; return bx < 0 || bx >= W || by >= H || g.board[by][bx] ? 1 : 0; });
        const n = oc[0] + oc[1] + oc[2] + oc[3];
        ts = n >= 3; if (ts) { const f = [[0, 1], [1, 2], [2, 3], [3, 0]][c.r]; mini = !(oc[f[0]] && oc[f[1]]) && g.kick != 4; } if (ts) g.tilt = { age: 0, dir: Math.random() < .5 ? -1 : 1 };
      }
      m.forEach((row, cy) => row.forEach((v, cx) => { if (v && c.y + cy >= 0) g.board[c.y + cy][c.x + cx] = c.k; }));
      g.pieces++; g.canHold = true;
      g.board = g.board.filter(r => !r.every(Boolean));
      const n = H - g.board.length;
      while (g.board.length < H) g.board.unshift(Array(W).fill(0));
      let atk = 0, txt = (ts ? c.k + '-SPIN ' + (mini ? 'MINI ' : '') : '') + ['', 'SINGLE', 'DOUBLE', 'TRIPLE', 'QUAD'][n];
      const lvl = 1 + Math.floor(g.lines / 10);
      if (n) {
        g.combo++;
        atk = dmg(n, ts, mini, g.combo, g.b2b);
        const hard = n == 4 || ts;
        if (hard && B2BL(g.b2b)) txt = 'B2B ' + txt;
        g.b2b = hard ? (g.b2b || 0) + 1 : 0;

        if (g.board.every(r => r.every(v => !v))) { atk += 10; txt = 'ALL CLEAR'; }
        if (g.combo > 0) txt += '  combo ' + g.combo;
        g.score += ([0, 100, 300, 500, 800][n] * (ts ? 2 : 1) * (g.b2b ? 1.5 : 1) + 50 * Math.max(g.combo, 0)) * lvl;
      } else { g.combo = -1; if (ts) { g.score += 400 * lvl; } if (!ts) g.b2b = g.b2b; }
      if (g.auto) atk *= 4; g.lines += n; g.atkTotal = (g.atkTotal || 0) + atk;
      if (txt) pop(txt.trim());
      if (g.ai) {
        atk = defend('pl', atk);
        if (atk > 0) { g.sent += atk; launch('ai', atk, BX + (c.x + 1.5) * S, BY + Math.max(0, c.y - H + VIS + 1.5) * S); }
        if (!n) {
          let take = 0;
          while (g.incoming.length && g.incoming[0].t <= g.time && take < 8) {
            const it = g.incoming[0], k = Math.min(it.n, 8 - take);
            for (let i = 0; i < k; i++) {
              if (Math.random() < .3) g.hole = rnd(W);
              const row = Array(W).fill('G'); row[g.hole] = 0;
              if (g.board[0].some(Boolean)) return end(false);
              g.board.shift(); g.board.push(row);
            }
            take += k; it.n -= k; if (!it.n) g.incoming.shift();
          }
        }
      }
      if (g.mode == 'sprint' && g.lines >= 40) return end(true);
      spawn(nextPiece());
    }
    function fmt(ms) { const s = ms / 1000; return Math.floor(s / 60) + ':' + (s % 60).toFixed(2).padStart(5, '0'); }
    function end(win) {
      if (g.over) return; g.over = true; const rec = saveRun(win); const dr = Math.random() < .5 ? -1 : 1;
      if (g.mode == 'vs') { if (win) g.fallAI = { t: 0, dir: dr, up: false }; else g.fall = { t: 0, dir: dr, up: false }; }
      else g.fall = { t: 0, dir: dr, up: win };
      const pps = (g.pieces / Math.max(g.time / 1000, 1)).toFixed(2); const rk = g.mode == 'vs' ? null : rankOf(g.mode, win);
      let title, body;
      if (g.mode == 'sprint') { title = win ? 'Sprint complete' : 'Topped out'; body = win ? `40 lines in ${fmt(g.time)}` : `${g.lines} of 40 lines`; }
      else if (g.mode == 'inf') { title = 'Game over'; body = `Score ${Math.round(g.score).toLocaleString()}, level ${1 + Math.floor(g.lines / 10)}, ${g.lines} lines`; } else if (g.mode == 'blitz') { title = 'Time!'; body = `Score ${Math.round(g.score).toLocaleString()} with ${g.lines} lines`; }
      else { title = win ? 'You win' : 'You lost'; body = `You sent ${g.sent} lines, the AI sent ${g.ai.sent}`; }
      const gg = g; setTimeout(() => {
        if (g === gg && !destroyed) showCard(`<h2>${title}</h2>${rk ? `<div class="rk r${rk}">${rk}</div><small class="rl">RANK</small>` : ''}<p>${body}${rec ? ' - new record!' : ''}${g.autoUsed ? '<br>AI-assisted run, not counted' : ''}<br>${g.pieces} pieces, ${pps} per second</p>
       <button data-act="new" data-m="${g.mode}">Play again</button><button data-act="menu">Change mode</button>`);
      }, 1600);
    }
    let NAVIN = '', NAVB = false, HOMEON = false, EXITASK = false, OFF = false;
    function showCard(h, m) { HOMEON = false; EXITASK = false; CARD.className = 'card' + (m ? ' menu' : '') + (NAVIN ? ' ' + NAVIN : ''); NAVIN = ''; CARD.innerHTML = h; OV.classList.remove('off'); }
    function nav(f, up) {
      if (NAVB) return;
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) { f(); return; }
      NAVB = true; CARD.classList.add(up ? 'outup' : 'out');
      setTimeout(() => { NAVIN = up ? 'slideup' : 'slide'; NAVB = false; f(); }, 420);
    }

    function step(dt) {
      if (!g || g.over) return;
      if (g.cd > 0) { g.cd -= dt; return; }
      g.time += dt;
      totalPlaytime += dt / 1000;
      playtimeSaveAcc += dt / 1000;
      if (playtimeSaveAcc >= 1) {
        playtimeSaveAcc = 0;
        updatePlaytimeUI();
        try { localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime))); } catch (e) {}
      }
      if (g.pop) { g.pop.age += dt; if (g.pop.age > 1300) g.pop = null; }
      if (g.mode == 'blitz' && g.time >= 120000) { g.time = 120000; return end(true); }
      if (g.ai) { aiStep(dt); updBalls(dt); if (g.shield) { g.incoming.length = 0; if (g.balls) g.balls = g.balls.filter(b => b.to != 'pl'); } }
      if (g.auto) { autoTick(dt); return; }
      if (held.dir) { g.das += dt; if (g.das >= DAS) { g.hd = (g.hd || 0) + dt; g.arr += dt; let iv = Math.max(MINARR, ARR - g.hd * 0.04); while (g.arr >= iv) { g.arr -= iv; if (!move(held.dir, 0)) break; iv = Math.max(MINARR, ARR - g.hd * 0.04); } } }
      const lvl = 1 + Math.floor(g.lines / 10);
      const base = g.mode == 'blitz' || g.mode == 'inf' ? Math.max(50, 1000 * Math.pow(.82, lvl - 1)) : g.mode == 'vs' ? Math.max(120, 900 - g.time / 150) : 1000;
      const gi = held.down ? Math.max(25, base / SDF) : base;
      g.ga += dt;
      while (g.ga >= gi) { g.ga -= gi; if (!move(0, 1)) { g.ga = 0; break; } else if (held.down) g.score += 1; }
      const c = g.cur;
      if (c.y > g.low) { g.low = c.y; g.lr = 0; }
      if (collide(c.k, c.r, c.x, c.y + 1)) { g.lt += dt; if (g.lt >= LOCK) lock(); } else g.lt = 0;
    }

    function cell(x, y, col, s, a) {
      X.globalAlpha = a || 1; X.fillStyle = col; X.fillRect(x, y, s - 1, s - 1);
      if (!a || a > .5) {
        const w = s - 1, b = Math.max(3, Math.round(s * .17)), m = Math.round(s * .3);
        X.fillStyle = 'rgba(255,255,255,.38)'; X.beginPath(); X.moveTo(x, y); X.lineTo(x + w, y); X.lineTo(x + w - b, y + b); X.lineTo(x + b, y + b); X.lineTo(x + b, y + w - b); X.lineTo(x, y + w); X.fill();
        X.fillStyle = 'rgba(0,0,0,.32)'; X.beginPath(); X.moveTo(x + w, y + w); X.lineTo(x, y + w); X.lineTo(x + b, y + w - b); X.lineTo(x + w - b, y + w - b); X.lineTo(x + w - b, y + b); X.lineTo(x + w, y); X.fill();
        X.fillStyle = 'rgba(0,0,0,.2)'; X.fillRect(x + m, y + m, w - 2 * m, w - 2 * m);
        X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 1; X.strokeRect(x + m + .5, y + m + .5, w - 2 * m - 1, w - 2 * m - 1);
        X.fillStyle = 'rgba(255,255,255,.16)'; X.fillRect(x + m + 3, y + m + 3, w - 2 * m - 6, w - 2 * m - 6);
      }
      X.globalAlpha = 1;
    }
    function mini(k, x, y, s) {
      const m = ROT[k][0]; let x0 = 9, x1 = 0, y0 = 9, y1 = 0;
      m.forEach((r, cy) => r.forEach((v, cx) => { if (v) { x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); y0 = Math.min(y0, cy); y1 = Math.max(y1, cy); } }));
      const ox = x + (100 - (x1 - x0 + 1) * s) / 2, oy = y + (44 - (y1 - y0 + 1) * s) / 2;
      m.forEach((r, cy) => r.forEach((v, cx) => { if (v) cell(ox + (cx - x0) * s, oy + (cy - y0) * s, COL[k], s); }));
    }
    function box(x, y, w, h, label) {
      X.fillStyle = '#12152b'; X.fillRect(x, y, w, h); X.strokeStyle = '#2a2f52'; X.strokeRect(x + .5, y + .5, w - 1, h - 1);
      X.fillStyle = '#8f97bd'; X.font = '600 13px system-ui,sans-serif'; X.textAlign = 'left'; X.fillText(label, x + 8, y - 6);
    }
    function stat(label, val, y) {
      X.textAlign = 'left'; X.fillStyle = '#8f97bd'; X.font = '13px system-ui,sans-serif'; X.fillText(label, 20, y);
      X.fillStyle = '#e8ebf7'; X.font = '600 22px system-ui,sans-serif'; X.fillText(val, 20, y + 24);
    }
    function draw() {
      X.clearRect(0, 0, C.width, C.height); X.save();
      const s = g && g.shake; if (s) { const k = s.age / 180; X.translate(s.dir * Math.sin(k * Math.PI * 4) * 5 * (1 - k), 0); }
      const t = g && g.tilt; if (t) { const k = t.age / 800; X.translate(310, 300); X.rotate(t.dir * 0.05 * Math.sin(k * Math.PI)); X.translate(-310, -300); }
      if (g && !g.over && g.cd <= 0) X.translate(0, Math.sin(performance.now() / 38) * (held.down ? 1.1 : .6));

      drawInner(); X.restore();
    }
    function drawInner() {
      X.fillStyle = '#0b0d1a'; X.fillRect(0, 0, C.width, C.height); if (g) { drawStars(); rocket(); }
      fallOn(310); X.fillStyle = 'rgba(16,19,42,.8)'; X.fillRect(BX, BY, W * S, VIS * S);
      X.strokeStyle = '#1b1f3d'; X.lineWidth = 1; X.beginPath();
      for (let i = 1; i < W; i++) { X.moveTo(BX + i * S + .5, BY); X.lineTo(BX + i * S + .5, BY + VIS * S); }
      for (let i = 1; i < VIS; i++) { X.moveTo(BX, BY + i * S + .5); X.lineTo(BX + W * S, BY + i * S + .5); }
      X.stroke(); X.strokeStyle = '#3a4075'; X.strokeRect(BX - .5, BY - .5, W * S + 1, VIS * S + 1); if (ADMIN && g) drawLever(BX - 48, 430, !!g.auto); if (ADMIN && g && g.ai) drawLever(BX - 48, 540, !!g.shield, 'SHIELD'); if (g && g.shield) { X.strokeStyle = 'rgba(90,220,255,.85)'; X.lineWidth = 3; X.strokeRect(BX - 3, BY - 3, W * S + 6, VIS * S + 6); } X.restore();
      box(20, 34, 100, 60, 'HOLD'); box(470, 34, 100, 252, 'NEXT');
      if (!g) { return; }
      fallOn(310); for (let y = H - VIS; y < H; y++)for (let x = 0; x < W; x++) { const v = g.board[y][x]; if (v) cell(BX + x * S, BY + (y - H + VIS) * S, COL[v], S); }
      if (!g.over && g.cd <= 0 && g.cur) {
        const c = g.cur, gy = ghostY();
        ROT[c.k][c.r].forEach((row, cy) => row.forEach((v, cx) => {
          if (!v) return;
          if (gy + cy >= H - VIS) cell(BX + (c.x + cx) * S, BY + (gy + cy - H + VIS) * S, COL[c.k], S, .22);
          if (c.y + cy >= H - VIS) cell(BX + (c.x + cx) * S, BY + (c.y + cy - H + VIS) * S, COL[c.k], S);
        }));
      }
      if (!g.over && g.cd <= 0 && g.cur && collide(g.cur.k, g.cur.r, g.cur.x, g.cur.y + 1)) { X.fillStyle = '#2a2f52'; X.fillRect(BX, BY + VIS * S + 4, W * S, 5); X.fillStyle = '#f2cf3a'; X.fillRect(BX, BY + VIS * S + 4, W * S * (1 - Math.min(1, g.lt / LOCK)), 5); }
      X.restore();
      if (g.hold) mini(g.hold, 20, 42, 22);
      for (let i = 0; i < 5; i++)mini(g.queue[i], 470, 42 + i * 50, 22);
      if (g.ai) {
        fallOn(310);
        let tot = 0; g.incoming.forEach(i => tot += i.n);
        X.fillStyle = '#1b1f3d'; X.fillRect(BX - 12, BY, 7, VIS * S);
        X.fillStyle = '#ff5c85'; const hh = Math.min(tot, VIS) * S; X.fillRect(BX - 12, BY + VIS * S - hh, 7, hh); X.restore();
      }
      const lvl = 1 + Math.floor(g.lines / 10);
      if (g.mode == 'blitz') { stat('TIME LEFT', fmt(Math.max(0, 120000 - g.time)), 130); stat('SCORE', Math.round(g.score).toLocaleString(), 190); stat('LEVEL', lvl, 250); }
      else if (g.mode == 'inf') { stat('SCORE', Math.round(g.score).toLocaleString(), 130); stat('LEVEL', lvl, 190); stat('LINES', g.lines, 250); } else if (g.mode == 'sprint') { stat('TIME', fmt(g.time), 130); stat('LINES', g.lines + ' / 40', 190); stat('PPS', (g.pieces / Math.max(g.time / 1000, 1)).toFixed(2), 250); }
      else { stat('TIME', fmt(g.time), 130); stat('SENT', g.sent, 190); stat('PPS', (g.pieces / Math.max(g.time / 1000, 1)).toFixed(2), 250); }
      if (g.ai) { fallOn(790); drawAI(); drawAIPop(); drawBalls(); X.restore(); }
      X.fillStyle = '#ff5c85'; X.font = '600 14px system-ui,sans-serif'; X.textAlign = 'left';
      if (g.b2b > 1) X.fillText('Back-to-back x' + (g.b2b - 1), 20, 330);
      if (g.combo > 0) X.fillText('Combo ' + g.combo, 20, 352);
      X.textAlign = 'center';
      if (g.cd > 0) { X.fillStyle = '#e8ebf7'; X.font = '700 72px system-ui,sans-serif'; X.fillText(Math.ceil(g.cd / 800), BX + W * S / 2, BY + VIS * S / 2 + 24); }
      else if (g.pop && !g.over) { X.globalAlpha = Math.max(0, 1 - g.pop.age / 1300); X.fillStyle = '#fff'; X.font = '700 22px system-ui,sans-serif'; X.fillText(g.pop.t, BX + W * S / 2, BY + VIS * S - 40 - g.pop.age / 40); X.globalAlpha = 1; }
    }

    function drawStars() {
      const now = performance.now(); drawScene(now);
      X.fillStyle = '#ffffff';
      for (let i = 0; i < 48; i++) {
        const sp = .12 + ((i * 37) % 7) * .06, x = (i * 131) % C.width, len = 4 + sp * 40;
        X.globalAlpha = .12 + sp * .6; X.fillRect(x, ((now * sp + i * 97) % (700 + len)) - len, 1.4, len);
      }
      X.globalAlpha = 1;
    }
    function flame(x0, w, now, boost) {
      const y0 = BY + VIS * S + 22, nx = x0 + w / 2;
      X.fillStyle = '#3a4075'; X.beginPath(); X.moveTo(nx - 26, BY + VIS * S + 2); X.lineTo(nx + 26, BY + VIS * S + 2); X.lineTo(nx + 38, y0); X.lineTo(nx - 38, y0); X.fill();
      X.fillStyle = '#8f97bd'; X.fillRect(nx - 26, BY + VIS * S + 2, 52, 3);
      X.fillStyle = '#1b1f3d'; X.fillRect(nx - 38, y0 - 3, 76, 3);
      if (!boost) return;
      for (let k = 0; k < 1; k++) {
        const cx = x0 + w / 2, ph = now / 70, hw = 30, len = (60 + Math.sin(ph) * 12 + Math.sin(ph * 2.7) * 8) * boost;
        const gr = X.createLinearGradient(0, y0, 0, y0 + len);
        gr.addColorStop(0, '#fff6c8'); gr.addColorStop(.25, '#ffd23f'); gr.addColorStop(.6, '#ff7a2a'); gr.addColorStop(1, 'rgba(255,60,40,0)');
        X.fillStyle = gr; X.beginPath(); X.moveTo(cx - hw, y0);
        X.quadraticCurveTo(cx - hw * .5, y0 + len * .5, cx + Math.sin(ph * 1.3) * 5, y0 + len);
        X.quadraticCurveTo(cx + hw * .5, y0 + len * .5, cx + hw, y0); X.fill();
        for (let j = 0; j < 5; j++) {
          const sy = ((now / 5 + j * 41 + k * 23) % (len + 40)), a = 1 - sy / (len + 40);
          X.globalAlpha = Math.max(0, a); X.fillStyle = '#ffb347';
          X.fillRect(cx + Math.sin(now / 53 + j * 1.7 + k) * hw * 1.1, y0 + sy, 2, 2);
        }
        X.globalAlpha = 1;
      }
    }
    function rocket() {
      const f = g.fall;
      const fa = g.fallAI, dead = !!(f && !f.up), deadA = !!(fa && !fa.up);
      const now = performance.now(), boost = dead ? 0 : f && f.up ? 2.4 : (g.cd > 0 ? 1.3 : 1) * (held.down ? 1.5 : 1);
      fallOn(310); flame(BX, W * S, now, boost); X.restore();
      if (g.ai) { fallOn(790); flame(AX, W * S, now, deadA ? 0 : 1.1); X.restore(); }
    }
    function hs2(nb) {
      const hh = []; let holes = 0, agg = 0, mh = 0;
      for (let c = 0; c < W; c++) { let h = 0; for (let q = 0; q < H; q++) { if (nb[q][c]) { if (!h) h = H - q; } else if (h) holes++; } hh.push(h); agg += h; mh = Math.max(mh, h); }
      let wc = 0; const eh = c => hh[c] + (c > 0 && c < W - 1 ? 2 : 0);
      for (let c = 1; c < W; c++)if (eh(c) < eh(wc)) wc = c;
      let bump = 0; for (let c = 1; c < W; c++)if (c != wc && c - 1 != wc) bump += Math.abs(hh[c] - hh[c - 1]);
      let wb = 0; for (let q = 0; q < H; q++)if (nb[q][wc]) wb++;
      let rd = 0;
      for (let q = H - 1; q >= 0; q--) { const row = nb[q]; let ok = !row[wc]; for (let c = 0; c < W && ok; c++)if (c != wc && !row[c]) ok = false; if (!ok) break; rd++; }
      return { mh, s: -.3 * agg - .7 * holes - .22 * bump - .8 * wb + 1.8 * Math.min(rd, 4) - (mh > (AIP[aiLv].god ? 9 : 12) ? (mh - (AIP[aiLv].god ? 9 : 12)) * 4 : 0) };
    }
    function evalPl2(B, k, s, combo, b2b, inc) {
      const sp = spinOf(B, k, s), m = simPlace(B, k, s.x, s.y, s.r), lines = m.lines, nb = m.nb;
      const ts = sp > 0 && lines > 0, hard = lines == 4 || ts, h = hs2(nb);
      let atk = lines ? dmg(lines, ts, sp == 1, combo + 1, b2b) : 0;
      const pc = lines && nb.every(r => r.every(v => !v)); if (pc) atk += 10;
      let v = h.s + atk * 2.4 + lines * .2 + (pc ? 20 : 0);
      if (lines) {
        if (inc > 0) v += Math.min(atk, inc) * 1.6 + 1;
        if (!hard) {
          if (b2b > 0) v -= b2b >= 2 ? 6 : 3;
          if (inc == 0 && h.mh < (AIP[aiLv].god ? 5 : 10)) v -= 2.5;
          if (h.mh >= (AIP[aiLv].god ? 8 : 12)) v += lines * (AIP[aiLv].god ? 3 : 1.5);
        } else if (b2b > 0) v += 1.5 + Math.min(b2b, 6) * .4;
      }
      return { nb, v, atk, sp, combo: lines ? combo + 1 : -1, b2b: lines ? (hard ? (b2b || 0) + 1 : 0) : b2b };
    }
    function aiPlanPro2(a) {
      const sy = k => k == 'I' ? 19 : 20; let inc = 0; a.incoming.forEach(i => inc += i.n);
      const opts = [{ k: a.cur.k, hold: false }], cands = [];
      if (a.canHold) opts.push({ k: a.hold || a.queue[0], hold: true });
      for (const o of opts) {
        const seen = new Set(), rh = o.hold ? a.cur.k : a.hold;
        for (const s of reach(a.board, o.k, 3, sy(o.k))) {
          const e = evalPl2(a.board, o.k, s, a.combo, a.b2b, inc), kd = s.x + ',' + s.y + ',' + s.r + ',' + e.sp;
          if (seen.has(kd)) continue; seen.add(kd);
          e.v += rh == 'T' ? 1.5 : rh == 'I' ? .6 : 0;
          cands.push({ o, s, e });
        }
      }
      if (!cands.length) { a.alive = false; return; }
      cands.sort((p, q) => q.e.v - p.e.v);
      if (AIP[aiLv].god) {
        let bg = null;
        for (const cd of cands.slice(0, 3)) {
          const e = cd.e, nxt = cd.o.hold && !a.hold ? a.queue[1] : a.queue[0]; let s2 = -99;
          for (const s of reach(e.nb, nxt, 3, sy(nxt))) { const v = evalPl2(e.nb, nxt, s, e.combo, e.b2b, 0).v; if (v > s2) s2 = v; }
          const tot = e.v + .9 * s2; if (!bg || tot > bg.tot) bg = { cd, tot };
        }
        const c0 = bg.cd; a.plan = { hold: c0.o.hold, path: c0.s.p, sp: c0.e.sp }; return;
      }
      const hasT = a.hold == 'T' || a.queue.slice(0, 6).includes('T');
      let best = null;
      for (const cd of cands.slice(0, 9)) {
        const o = cd.o, e = cd.e, nxt = o.hold && !a.hold ? a.queue[1] : a.queue[0];
        let s2 = -99, pot = 0;
        for (const s of reach(e.nb, nxt, 3, sy(nxt))) { const v = evalPl2(e.nb, nxt, s, e.combo, e.b2b, 0).v; if (v > s2) s2 = v; }
        for (const s of reach(e.nb, 'T', 3, 20)) {
          const sp = spinOf(e.nb, 'T', s); if (!sp) continue;
          const m = simPlace(e.nb, 'T', s.x, s.y, s.r); if (!m.lines) continue;
          const at = dmg(m.lines, true, sp == 1, e.combo + 1, e.b2b); if (at > pot) pot = at;
        }
        const tot = e.v + .9 * s2 + pot * (hasT ? 2 : .7);
        if (!best || tot > best.tot) best = { cd, tot };
      }
      const c = best.cd; a.plan = { hold: c.o.hold, path: c.s.p, sp: c.e.sp };
    }
    function evalGod(B, k, s, combo, b2b, inc) {
      const sp = spinOf(B, k, s), cells = ROT[k][s.r], b = B.map(q => q.slice());
      let maxr = 0;
      cells.forEach((row, cy) => row.forEach((v, cx) => { if (v && s.y + cy >= 0) { b[s.y + cy][s.x + cx] = k; if (s.y + cy > maxr) maxr = s.y + cy; } }));
      const full = new Set(); for (let q = 0; q < H; q++)if (b[q].every(Boolean)) full.add(q);
      const lines = full.size; let er = 0;
      cells.forEach((row, cy) => row.forEach((v, cx) => { if (v && full.has(s.y + cy)) er++; })); er *= lines;
      const nb = b.filter(q => !q.every(Boolean)); while (nb.length < H) nb.unshift(Array(W).fill(0));
      let top = 0; while (top < H && !nb[top].some(Boolean)) top++;
      let rt = 0, ct = 0, holes = 0, wells = 0;
      for (let q = top; q < H; q++) { let p = 1; for (let c = 0; c < W; c++) { const v = nb[q][c] ? 1 : 0; if (v != p) rt++; p = v; } if (!p) rt++; }
      for (let c = 0; c < W; c++) {
        let p = 0, seen = false, d = 0;
        for (let q = top; q < H; q++) {
          const v = nb[q][c] ? 1 : 0; if (v != p) ct++; p = v; if (v) seen = true; else if (seen) holes++;
          const l = c == 0 ? 1 : nb[q][c - 1] ? 1 : 0, r = c == W - 1 ? 1 : nb[q][c + 1] ? 1 : 0;
          if (!v && l && r) { d++; wells += d; } else d = 0;
        }
        if (!p) ct++;
      }
      const ts = sp > 0 && lines > 0, hard = lines == 4 || ts;
      let atk = lines ? dmg(lines, ts, sp == 1, combo + 1, b2b) : 0;
      const pcl = lines && top >= H; if (pcl) atk += 10;
      let v = -4.5 * (H - maxr) + 3.4 * er - 3.2 * rt - 9.3 * ct - 7.9 * holes - 3.4 * wells + atk * 5 + (pcl ? 200 : 0);
      if (inc > 0 && lines) v += Math.min(atk, inc) * 4;
      return { nb, v, atk, sp, combo: lines ? combo + 1 : -1, b2b: lines ? (hard ? (b2b || 0) + 1 : 0) : b2b };
    }
    function aiPlanGod(a) {
      const sy = k => k == 'I' ? 19 : 20, opts = [{ k: a.cur.k, hold: false }], cands = []; let inc = 0; a.incoming.forEach(i => inc += i.n);
      if (a.canHold) opts.push({ k: a.hold || a.queue[0], hold: true });
      for (const o of opts) {
        const seen = new Set();
        for (const s of reach(a.board, o.k, 3, sy(o.k))) {
          const e = evalGod(a.board, o.k, s, a.combo, a.b2b, inc), kd = s.x + ',' + s.y + ',' + s.r + ',' + e.sp;
          if (seen.has(kd)) continue; seen.add(kd); cands.push({ o, s, e });
        }
      }
      if (!cands.length) { a.alive = false; return; }
      cands.sort((p, q) => q.e.v - p.e.v);
      let best = null;
      for (const cd of cands.slice(0, 5)) {
        const o = cd.o, e = cd.e, nxt = o.hold && !a.hold ? a.queue[1] : a.queue[0];
        let s2 = -999;
        for (const s of reach(e.nb, nxt, 3, sy(nxt))) { const v = evalGod(e.nb, nxt, s, e.combo, e.b2b).v; if (v > s2) s2 = v; }
        const tot = e.v + .8 * s2;
        if (!best || tot > best.tot) best = { cd, tot };
      }
      const c = best.cd; a.plan = { hold: c.o.hold, path: c.s.p, sp: c.e.sp };
    }
    function godLoop(a) {
      const t0 = performance.now();
      while (a.alive && !g.over && performance.now() - t0 < 12) {
        if (!a.cur) { aiSpawn(a); if (!a.alive) { end(true); return; } }
        aiPro(a);
      }
    }
    function autoTick() {
      const t0 = performance.now();
      do {
        if (g.over) return;
        const a = { board: g.board, queue: g.queue, hold: g.hold, canHold: g.canHold, incoming: g.incoming, combo: g.combo, b2b: g.b2b, cur: g.cur, alive: true, plan: null };
        aiPlanGod(a);
        if (!a.alive || !a.plan) { g.auto = false; return; }
        const P = a.plan;
        if (P.hold) doHold();
        for (const ch of P.path) { if (ch == 'L') move(-1, 0); else if (ch == 'R') move(1, 0); else if (ch == 'D') move(0, 1); else rotate(ch == 'c' ? 1 : -1); }
        if (!g.over) lock();
      } while (performance.now() - t0 < 10 && !g.over);
    }
    function drawLever(x, y, on, lab) {
      X.fillStyle = '#2a2f52'; X.fillRect(x - 18, y + 22, 36, 12);
      X.fillStyle = '#8f97bd'; X.fillRect(x - 18, y + 22, 36, 3);
      const ang = on ? .75 : -.75, hx = x + Math.sin(ang) * 40, hy = y + 22 - Math.cos(ang) * 40;
      X.strokeStyle = '#8f97bd'; X.lineWidth = 5; X.lineCap = 'round';
      X.beginPath(); X.moveTo(x, y + 24); X.lineTo(hx, hy); X.stroke(); X.lineCap = 'butt';
      X.fillStyle = on ? '#5cc85c' : '#ff5c85'; X.beginPath(); X.arc(hx, hy, 8, 0, 7); X.fill();
      X.fillStyle = '#e8ebf7'; X.font = '600 10px system-ui,sans-serif'; X.textAlign = 'center'; X.fillText(lab ? (on ? lab + ' ON' : lab) : (on ? 'GOD ON' : 'GOD'), x, y + 50);
    }
    let ADMIN = false, UNLOCK = false;
    function adminMenu() {
      if (!UNLOCK) {
        showCard(back() + `<h2 class="mt">ADMIN PANEL</h2><p class="sm">Enter the password to continue.</p><input class="pw" id="td-pw" type="password" autocomplete="off"><div class="err" id="td-pwerr"></div><button class="back" data-act="adminLogin">Unlock</button>`, 1);
        setTimeout(() => { const e = root.querySelector('#td-pw'); if (e) e.focus(); }, 50); return;
      }
      showCard(back() + `<h2 class="mt">ADMIN PANEL</h2><p class="sm">Lever mode puts a lever beside every grid during a game. On your grid it hands your pieces to the GOD AI. On the AI grid it switches the opponent to GOD. In versus, a second lever on your grid (SHIELD) stops you taking any damage. Runs that use the AI or the shield are never saved. Click a lever to pull it, click again to release it.</p><div class="kr"><span>Lever mode</span><button class="kb${ADMIN ? ' on' : ''}" data-act="toggleAdmin">${ADMIN ? 'ON' : 'OFF'}</button></div><div class="kr"><span>Set my overall rank</span></div><div class="lvs">${['S', 'A', 'B', 'C', 'D', 'E', 'F'].map(r => `<button class="${DB.fake == r ? 'on' : ''}" data-act="setFake" data-r="${r}">${r}</button>`).join('')}<button class="${DB.fake ? '' : 'on'}" data-act="setFake" data-r="">Auto</button></div>`, 1);
    }
    function adminLogin() {
      const e = root.querySelector('#td-pw');
      if (e && e.value === 'ju187w') { UNLOCK = true; adminMenu(); }
      else { const r = root.querySelector('#td-pwerr'); if (r) r.textContent = 'Wrong password'; if (e) e.value = ''; }
    }
    function toggleAdmin() { ADMIN = !ADMIN; adminMenu(); }
    const onCanvasClick = e => {
      if (!ADMIN || !g || g.over || g.cd > 0) return;
      const r = C.getBoundingClientRect(), x = (e.clientX - r.left) * C.width / r.width, y = (e.clientY - r.top) * C.height / r.height;
      const hit = cx => x > cx - 36 && x < cx + 36 && y > 395 && y < 490;
      if (g.ai && x > BX - 84 && x < BX - 12 && y > 505 && y < 600) { g.shield = !g.shield; if (g.shield) g.autoUsed = true; }
      else if (hit(BX - 48)) { g.auto = !g.auto; if (g.auto) g.autoUsed = true; held.dir = 0; held.down = 0; }
      else if (g.ai && hit(AX - 48)) {
        if (g.lvSaved) { aiLv = g.lvSaved; g.lvSaved = 0; } else { g.lvSaved = aiLv; aiLv = 7; }
        g.ai.plan = null;
      }
    };
    C.addEventListener('click', onCanvasClick);

    const RKL = ['S', 'A', 'B', 'C', 'D', 'E', 'F'], RKP = { S: 100, A: 85, B: 70, C: 55, D: 40, E: 25, F: 10 }, AUTO_MS = 110;
    const rkFromPts = p => p >= 92.5 ? 'S' : p >= 77.5 ? 'A' : p >= 62.5 ? 'B' : p >= 47.5 ? 'C' : p >= 32.5 ? 'D' : p >= 17.5 ? 'E' : 'F';
    function rankOf(m, win) {
      const sc = Math.round(g.score), t = g.time; let i;
      const idx = (th, v, asc) => { const j = th.findIndex(x => asc ? v <= x : v >= x); return j < 0 ? 6 : j; };
      if (m == 'sprint') { if (!win) return g.lines >= 30 ? 'E' : 'F'; i = idx([35, 50, 70, 95, 125, 160], t / 1000, true); }
      else if (m == 'blitz') { i = idx([40000, 25000, 15000, 8000, 4000, 1500], sc, false); if (!win) i = Math.min(6, i + 1); }
      else { i = idx([60000, 35000, 20000, 10000, 5000, 2000], sc, false); if (t >= 300000) i = Math.max(0, i - 1); else if (t < 60000) i = Math.min(6, i + 1); }
      return RKL[i];
    }
    function rankBlock() {
      let rows = '', sum = 0, cnt = 0;
      for (const m of [['sprint', 'Sprint'], ['blitz', 'Blitz'], ['inf', 'Infinite']]) {
        const q = DB.rk[m[0]];
        if (q.n) { sum += q.p / q.n; cnt++; }
        rows += `<div class="kr"><span>${m[1]} average rank</span><b>${q.n ? rkFromPts(q.p / q.n) + ' (' + q.n + ' games)' : '-'}</b></div>`;
      }
      const o = DB.fake || (cnt ? rkFromPts(sum / cnt) : '-');
      return `<div style="text-align:center;margin:4px 0 8px"><div class="rk r${o}" style="font-size:64px">${o}</div><small class="rl">OVERALL RANK${DB.fake ? ' (SET BY ADMIN)' : ''}</small></div>` + rows;
    }
    let RESET_ARM = false;
    function setFake(r) { DB.fake = r; persist(); adminMenu(); }
    function resetProfile() {
      if (!RESET_ARM) { RESET_ARM = true; profile(); return; }
      RESET_ARM = false;
      DB.best = {}; DB.fake = ''; DB.rk = { sprint: { n: 0, p: 0 }, blitz: { n: 0, p: 0 }, inf: { n: 0, p: 0 } };
      DB.t = { games: 0, pieces: 0, ms: 0, lines: 0, atk: 0, wins: 0, losses: 0 };
      persist(); profile();
    }

    // Cover & Loading Screen Sequence
    let INTRO = null;
    function startIntro() {
      g = null;
      INTRO = { phase: 'cover', t: 0, prog: 0 };
      C.width = 640;
      wrapFit();
      OV.classList.add('off');
    }
    function advanceIntro() {
      if (!INTRO) return;
      if (INTRO.phase === 'cover') {
        INTRO.phase = 'loading';
        INTRO.t = 0;
        INTRO.prog = 0;
      } else if (INTRO.phase === 'loading') {
        INTRO.phase = 'splash';
        INTRO.t = 0;
      } else {
        endIntro();
      }
    }
    function endIntro() {
      if (!INTRO) return;
      INTRO = null;
      menu();
      CARD.classList.add('slide');
      OV.classList.add('fi');
      setTimeout(() => { CARD.classList.remove('slide'); OV.classList.remove('fi'); }, 1000);
    }
    const onPointerDown = () => { if (INTRO) advanceIntro(); };
    C.addEventListener('pointerdown', onPointerDown);

    function drawCoverBlock(bx, by, size, col) {
      const w = size - 2, b = Math.max(3, Math.round(size * 0.17)), m = Math.round(size * 0.28);
      X.fillStyle = col;
      X.fillRect(bx, by, w, w);
      X.fillStyle = 'rgba(255,255,255,0.38)';
      X.beginPath(); X.moveTo(bx, by); X.lineTo(bx + w, by); X.lineTo(bx + w - b, by + b); X.lineTo(bx + b, by + b); X.lineTo(bx + b, by + w - b); X.lineTo(bx, by + w); X.fill();
      X.fillStyle = 'rgba(0,0,0,0.32)';
      X.beginPath(); X.moveTo(bx + w, by + w); X.lineTo(bx, by + w); X.lineTo(bx + b, by + w - b); X.lineTo(bx + w - b, by + w - b); X.lineTo(bx + w - b, by + b); X.lineTo(bx + w, by); X.fill();
      X.fillStyle = 'rgba(0,0,0,0.2)';
      X.fillRect(bx + m, by + m, w - 2 * m, w - 2 * m);
      X.strokeStyle = 'rgba(255,255,255,0.35)';
      X.lineWidth = 1;
      X.strokeRect(bx + m + 0.5, by + m + 0.5, w - 2 * m - 1, w - 2 * m - 1);
    }

    function drawCover(now) {
      const w = C.width, h = C.height;
      X.clearRect(0, 0, w, h);
      X.fillStyle = '#090b16';
      X.fillRect(0, 0, w, h);
      drawStars();

      // Subtle perspective grid floor & ceiling glow
      const topGlow = X.createRadialGradient(w / 2, h * 0.36, 20, w / 2, h * 0.36, 300);
      topGlow.addColorStop(0, 'rgba(255, 92, 133, 0.28)');
      topGlow.addColorStop(0.55, 'rgba(74, 111, 224, 0.14)');
      topGlow.addColorStop(1, 'rgba(9, 11, 22, 0)');
      X.fillStyle = topGlow;
      X.fillRect(0, 0, w, h);

      // Decorative floating tetromino clusters on cover
      const floatY1 = Math.sin(now / 650) * 10;
      const floatY2 = Math.cos(now / 720) * 12;
      const bs = 26;

      // Left floating T-piece
      X.save();
      X.translate(105, 220 + floatY1);
      X.rotate(-0.18);
      X.globalAlpha = 0.85;
      drawCoverBlock(0, -bs, bs, COL.T);
      drawCoverBlock(-bs, 0, bs, COL.T);
      drawCoverBlock(0, 0, bs, COL.T);
      drawCoverBlock(bs, 0, bs, COL.T);
      X.restore();

      // Right floating L-piece
      X.save();
      X.translate(535, 240 + floatY2);
      X.rotate(0.22);
      X.globalAlpha = 0.85;
      drawCoverBlock(bs, -bs, bs, COL.L);
      drawCoverBlock(-bs, 0, bs, COL.L);
      drawCoverBlock(0, 0, bs, COL.L);
      drawCoverBlock(bs, 0, bs, COL.L);
      X.restore();

      // Bottom decorative stack line
      const bottomColors = [COL.I, COL.I, COL.I, COL.I, COL.J, COL.J, COL.O, COL.O, COL.S, COL.S, COL.Z, COL.Z, COL.T, COL.T, COL.L, COL.L];
      const startX = (w - bottomColors.length * 32) / 2;
      for (let i = 0; i < bottomColors.length; i++) {
        drawCoverBlock(startX + i * 32, h - 42, 32, bottomColors[i]);
      }

      // Cover Emblem Frame
      const cardW = 460, cardH = 310, cx = (w - cardW) / 2, cy = 145;
      X.fillStyle = 'rgba(16, 19, 40, 0.84)';
      X.strokeStyle = 'rgba(255, 92, 133, 0.45)';
      X.lineWidth = 2;
      X.beginPath();
      X.roundRect(cx, cy, cardW, cardH, 16);
      X.fill();
      X.stroke();

      // Top badge
      X.fillStyle = 'rgba(255, 92, 133, 0.16)';
      X.beginPath();
      X.roundRect(w / 2 - 115, cy + 26, 230, 26, 13);
      X.fill();
      X.fillStyle = '#ff85a4';
      X.font = '700 11px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.textAlign = 'center';
      X.fillText('COMPETITIVE ARCADE STACKER', w / 2, cy + 43);

      // Main Cover Title
      X.save();
      X.shadowColor = '#ff5c85';
      X.shadowBlur = 28;
      X.fillStyle = '#ffffff';
      X.font = '800 66px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText('Tetra.drop', w / 2, cy + 118);
      X.restore();

      // Tagline
      X.fillStyle = '#aeb6dc';
      X.font = '500 15px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText('SPRINT  ·  BLITZ  ·  INFINITE  ·  AI VERSUS', w / 2, cy + 154);

      // Divider
      X.strokeStyle = 'rgba(143, 151, 189, 0.22)';
      X.lineWidth = 1;
      X.beginPath();
      X.moveTo(cx + 48, cy + 180);
      X.lineTo(cx + cardW - 48, cy + 180);
      X.stroke();

      // Pulsing Start Prompt Button
      const pulse = 0.85 + 0.15 * Math.sin(now / 260);
      const btnW = 250, btnH = 48, bx = (w - btnW) / 2, by = cy + 206;
      const btnGrad = X.createLinearGradient(bx, by, bx + btnW, by);
      btnGrad.addColorStop(0, '#ff5c85');
      btnGrad.addColorStop(1, '#6c63ff');

      X.save();
      X.globalAlpha = pulse;
      X.shadowColor = 'rgba(255, 92, 133, 0.55)';
      X.shadowBlur = 18;
      X.fillStyle = btnGrad;
      X.beginPath();
      X.roundRect(bx, by, btnW, btnH, 10);
      X.fill();
      X.restore();

      X.fillStyle = '#ffffff';
      X.font = '800 16px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText('PRESS ANY KEY OR CLICK', w / 2, by + 30);

      // Best records preview strip at bottom of cover card
      const b = DB.best;
      const bestText = `BEST SPRINT: ${b.sprint ? fmt(b.sprint) : '--:--'}   |   HIGH SCORE: ${(b.blitz || b.inf) ? Math.max(b.blitz || 0, b.inf || 0).toLocaleString() : '0'}`;
      X.fillStyle = '#7e87b0';
      X.font = '600 12px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText(bestText, w / 2, cy + 284);
    }

    function drawLoading(now) {
      const w = C.width, h = C.height;
      const dur = 1850;
      const raw = Math.min(1, INTRO.t / dur);
      // Smooth ease-out progress
      const pct = 1 - Math.pow(1 - raw, 2.4);

      X.clearRect(0, 0, w, h);
      X.fillStyle = '#090b16';
      X.fillRect(0, 0, w, h);
      drawStars();

      // Central spinner & falling tetromino preview
      const cx = w / 2, cy = h / 2 - 40;
      const ringR = 54;

      // Outer glowing ring track
      X.strokeStyle = 'rgba(58, 64, 117, 0.45)';
      X.lineWidth = 6;
      X.beginPath();
      X.arc(cx, cy, ringR, 0, Math.PI * 2);
      X.stroke();

      // Active progress arc
      const arcGrad = X.createLinearGradient(cx - ringR, cy - ringR, cx + ringR, cy + ringR);
      arcGrad.addColorStop(0, '#3fd0e0');
      arcGrad.addColorStop(0.5, '#ff5c85');
      arcGrad.addColorStop(1, '#ffd23f');
      X.strokeStyle = arcGrad;
      X.lineWidth = 6;
      X.lineCap = 'round';
      X.beginPath();
      X.arc(cx, cy, ringR, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
      X.stroke();
      X.lineCap = 'butt';

      // Rotating mini tetromino inside the ring
      const pieces = ['T', 'I', 'L', 'S', 'Z', 'J', 'O'];
      const activeK = pieces[Math.floor(INTRO.t / 280) % pieces.length];
      const mat = ROT[activeK][0];
      const bs = 14;
      X.save();
      X.translate(cx, cy);
      X.rotate(Math.sin(now / 260) * 0.25);
      const off = (mat.length * bs) / 2;
      mat.forEach((row, ry) => row.forEach((val, rx) => {
        if (val) drawCoverBlock(-off + rx * bs, -off + ry * bs, bs, COL[activeK]);
      }));
      X.restore();

      // Title & dynamic status messages
      X.textAlign = 'center';
      X.fillStyle = '#ffffff';
      X.font = '800 32px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText('Tetra.drop', cx, cy + 98);

      const stages = [
        'INITIALIZING 7-BAG RANDOMIZER...',
        'CALIBRATING SRS WALL KICKS...',
        'BOOTING NEURAL VERSUS ENGINE...',
        'IGNITING THRUSTERS...'
      ];
      const stageIdx = Math.min(stages.length - 1, Math.floor(pct * stages.length));
      X.fillStyle = '#8f97bd';
      X.font = '600 12px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText(stages[stageIdx], cx, cy + 126);

      // Sleek progress bar
      const barW = 340, barH = 12, bx = cx - barW / 2, by = cy + 148;
      X.fillStyle = '#141830';
      X.strokeStyle = '#2d335c';
      X.lineWidth = 1.5;
      X.beginPath();
      X.roundRect(bx, by, barW, barH, 6);
      X.fill();
      X.stroke();

      if (pct > 0.01) {
        const fillW = Math.max(12, (barW - 4) * pct);
        const barGrad = X.createLinearGradient(bx, by, bx + barW, by);
        barGrad.addColorStop(0, '#3fd0e0');
        barGrad.addColorStop(0.55, '#ff5c85');
        barGrad.addColorStop(1, '#ffd23f');
        X.fillStyle = barGrad;
        X.beginPath();
        X.roundRect(bx + 2, by + 2, fillW, barH - 4, 4);
        X.fill();
      }

      // Percentage readout
      X.fillStyle = '#e8ebf7';
      X.font = '700 13px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.fillText(Math.round(pct * 100) + '%', cx, by + 32);

      if (INTRO.t >= dur) {
        INTRO.phase = 'splash';
        INTRO.t = 0;
      }
    }

    function drawMenuBg() { X.clearRect(0, 0, C.width, C.height); X.fillStyle = '#0b0d1a'; X.fillRect(0, 0, C.width, C.height); drawStars(); }
    function drawIntro() {
      const now = performance.now();
      if (INTRO.phase === 'cover') {
        drawCover(now);
        return;
      }
      if (INTRO.phase === 'loading') {
        drawLoading(now);
        return;
      }
      const t = INTRO.t, w = C.width, h = C.height, gx = (w - W * S) / 2;
      X.clearRect(0, 0, w, h); X.fillStyle = '#000'; X.fillRect(0, 0, w, h);
      drawStars();
      X.fillStyle = 'rgba(16,19,42,.55)'; X.fillRect(gx, BY, W * S, VIS * S);
      X.strokeStyle = '#3a4075'; X.lineWidth = 1; X.strokeRect(gx - .5, BY - .5, W * S + 1, VIS * S + 1);
      flame(gx, W * S, now, 1.5);
      const fa = Math.min(1, Math.max(0, (t - 100) / 700));
      X.fillStyle = 'rgba(0,0,0,' + (1 - fa) + ')'; X.fillRect(0, 0, w, h);
      const ta = t < 300 ? 0 : t < 1100 ? (t - 300) / 800 : t < 1700 ? 1 : Math.max(0, 1 - (t - 1700) / 700);
      X.globalAlpha = ta; X.textAlign = 'center'; X.fillStyle = '#fff';
      X.font = '800 58px "Bahnschrift","Segoe UI",system-ui,sans-serif';
      X.shadowColor = '#ff5c85'; X.shadowBlur = 26; X.fillText('Tetra.drop', w / 2, BY + VIS * S / 2 + 10); X.shadowBlur = 0;
      X.globalAlpha = .45; X.font = '600 13px system-ui,sans-serif'; X.fillStyle = '#8f97bd'; X.fillText('click or press any key to skip', w / 2, 26);
      X.globalAlpha = 1;
      if (t >= 2400) endIntro();
    }
    function diag(rows, title, cap) {
      const s = 14, w = rows[0].length * s, h = rows.length * s; let r = '';
      rows.forEach((row, y) => [...row].forEach((c, x) => {
        if (c == '.') return;
        r += `<rect x="${x * s}" y="${y * s}" width="${s - 1}" height="${s - 1}" fill="${c == '#' ? '#6b7088' : COL[c]}"/><rect x="${x * s}" y="${y * s}" width="${s - 1}" height="3" fill="rgba(255,255,255,.3)"/>`;
      }));
      return `<div class="dg"><svg viewBox="0 0 ${w} ${h}" width="${Math.round(w * 1.6)}" height="${Math.round(h * 1.6)}" style="background:#10132a;border:1px solid #3a4075;flex:none">${r}</svg><div><b>${title}</b><span>${cap}</span></div></div>`;
    }
    function howTo() {
      return '<h2 class="mt sub">HOW TO SCORE BIG</h2>' +
        diag(['..........', '..........', '#########I', '#########I', '#########I', '#########I'], 'QUAD', 'Drop a vertical I piece into a one-wide gap to clear 4 lines at once. It sends 4 lines of garbage, and quads in a row build a back-to-back bonus.') +
        diag(['..........', '..#.......', '##TTT#####', '###T######'], 'T-SPIN DOUBLE', 'Rotate a T piece into a tight slot under an overhang. If at least 3 of the 4 corners around the T are blocked when it locks, it counts as a T-spin. This one clears 2 lines and sends 4.') +
        diag(['##T.......', '#.TT.#####', '##T#######'], 'MINI T-SPIN', 'Also a T-spin, but the two corners in front of the T are not both blocked, so it is only a mini. Mini spins send less: a mini single sends 0 and a mini double sends 1.') +
        '<h2 class="mt sub">ALL-SPINS (I, L, J, S, Z)</h2><p class="sm">Every piece except O can spin, not just the T. Rotate the piece into place as your last move. If it is then stuck, unable to slide left, slide right or move up, it counts as a spin and a clear sends as much as a T-spin. The popup shows the piece letter, like S-SPIN DOUBLE. Unlike the T, all-spins are never minis. Spins also count for back-to-back.</p>' +
        diag(['...#......', '###LLL####', '#.########'], 'L-SPIN (J works the same)', 'Rotated into a pocket under an overhang, the L cannot move left, right or up. Clearing the line sends 2 and keeps your back-to-back going.') +
        diag(['..........', '####SS####', '###SS#####'], 'S-SPIN (Z is the mirror)', 'The S is wedged in with walls on both sides and a block over its left end. This double sends 4.') +
        diag(['...####...', '###IIII###', '#.########'], 'I-SPIN', 'A flat I rotated into a four-wide slot under a ceiling. It is stuck on all three sides, so the single sends 2.') +
        '<p class="sm">Tip: on a spin that clears no lines you still score points, but you only send attack when lines clear. Damage for each clear: Single 0, Double 1, Triple 2, Quad 4. T-Spin and all-spin Single 2, Double 4, Triple 6, Quad 8. Clearing lines on back-to-back pieces adds combo damage, quads and T-spins in a row add +1 to +4 each, and an All Clear (empty board) adds +10. I, L, J, S and Z pieces can spin too (see ALL-SPINS below), and so can the IMPOSSIBLE and GOD AIs.</p>';
    }
    function kicksOf(k, from, to) { const o = k == 'I' ? OI : OJ; return o[from].map((p, i) => [p[0] - o[to][i][0], -(p[1] - o[to][i][1])]); }
    function reach(B, k, sx, sy) {
      const vis = new Uint8Array(24 * 40 * 4 * 3), q = [], res = [];
      const add = (x, y, r, l, p) => { if (y < 0 || y >= 40 || x < -4 || x > 19) return; const id = ((y * 24 + x + 4) * 4 + r) * 3 + l; if (vis[id]) return; vis[id] = 1; q.push({ x, y, r, l, p }); };
      if (collide(k, 0, sx, sy, B)) return res;
      add(sx, sy, 0, 0, '');
      for (let h = 0; h < q.length; h++) {
        const s = q[h], x = s.x, y = s.y, r = s.r, p = s.p;
        if (!collide(k, r, x - 1, y, B)) add(x - 1, y, r, 0, p + 'L');
        if (!collide(k, r, x + 1, y, B)) add(x + 1, y, r, 0, p + 'R');
        if (!collide(k, r, x, y + 1, B)) add(x, y + 1, r, 0, p + 'D'); else res.push(s);
        if (k != 'O') for (const d of [1, -1]) {
          const to = (r + d + 4) % 4, li = kicksOf(k, r, to);
          for (let i = 0; i < 5; i++) { if (!collide(k, to, x + li[i][0], y + li[i][1], B)) { add(x + li[i][0], y + li[i][1], to, i == 4 ? 2 : 1, p + (d > 0 ? 'c' : 'l')); break; } }
        }
      }
      return res;
    }
    function spinOf(B, k, s) {
      if (!s.l || k == 'O') return 0;
      if (k == 'T') {
        const oc = [[0, 0], [2, 0], [2, 2], [0, 2]].map(q => { const bx = s.x + q[0], by = s.y + q[1]; return bx < 0 || bx >= W || by >= H || B[by][bx] ? 1 : 0; });
        if (oc[0] + oc[1] + oc[2] + oc[3] < 3) return 0;
        const f = [[0, 1], [1, 2], [2, 3], [3, 0]][s.r];
        return (oc[f[0]] && oc[f[1]]) || s.l == 2 ? 2 : 1;
      }
      return collide(k, s.r, s.x - 1, s.y, B) && collide(k, s.r, s.x + 1, s.y, B) && collide(k, s.r, s.x, s.y - 1, B) ? 2 : 0;
    }
    function simPlace(B, k, x, y, r) {
      const b = B.map(q => q.slice());
      ROT[k][r].forEach((row, cy) => row.forEach((v, cx) => { if (v && y + cy >= 0) b[y + cy][x + cx] = k; }));
      let lines = 0; const nb = b.filter(q => { const f = q.every(Boolean); if (f) lines++; return !f; });
      while (nb.length < H) nb.unshift(Array(W).fill(0));
      return { nb, lines };
    }
    function aiRot(a, d) {
      const c = a.cur, to = (c.r + d + 4) % 4, li = kicksOf(c.k, c.r, to);
      for (const q of li)if (!collide(c.k, to, c.x + q[0], c.y + q[1], a.board)) { c.r = to; c.x += q[0]; c.y += q[1]; return; }
    }
    function aiPro(a) {
      if (!a.plan) { const q = a.cur; q.r = 0; q.x = 3; q.y = q.k == 'I' ? 19 : 20; aiPlanGod(a); if (!a.alive) return end(true); } const P = a.plan; let c = a.cur;
      if (P.hold) {
        P.hold = false; const h = a.hold; a.hold = c.k; a.canHold = false;
        const k = h || a.queue.shift(); a.cur = { k, r: 0, x: 3, y: k == 'I' ? 19 : 20 }; c = a.cur; if (!AIP[aiLv].god) return;
      }
      if (AIP[aiLv].god) { while (P.path.length) { const q = P.path[0]; P.path = P.path.slice(1); if (q == 'L') c.x--; else if (q == 'R') c.x++; else if (q == 'D') c.y++; else aiRot(a, q == 'c' ? 1 : -1); } }
      if (!P.path.length) { aiLock(a, P.sp, c.k); if (!a.alive) end(true); return; }
      const ch = P.path[0]; P.path = P.path.slice(1);
      const ap = q => { if (q == 'L') c.x--; else if (q == 'R') c.x++; else if (q == 'D') c.y++; else aiRot(a, q == 'c' ? 1 : -1); };
      ap(ch);
      while (ch == 'D' && P.path[0] == 'D') { P.path = P.path.slice(1); ap('D'); }
    }
    function drawAIPop() {
      const a = g.ai; if (ADMIN) drawLever(AX - 48, 430, !!g.lvSaved); if (!a.pop) return;
      X.globalAlpha = Math.max(0, 1 - a.pop.age / 1300); X.fillStyle = '#fff'; X.font = '700 18px system-ui,sans-serif'; X.textAlign = 'center';
      X.fillText(a.pop.t, AX + W * S / 2, BY + VIS * S - 40 - a.pop.age / 40); X.globalAlpha = 1;
    }
    function fallOn(cx) {
      const f = g && (cx == 790 ? g.fallAI : g.fall); X.save();
      if (f) { X.translate(cx, 300 + (f.up ? -1 : 1) * 0.0009 * f.t * f.t); if (!f.up) X.rotate(f.dir * 0.00028 * f.t); X.translate(-cx, -300); }
    }
    function planet(x, y, r, c1, c2, bands, ring) {
      const arc = () => { X.beginPath(); X.arc(x, y, r, 0, 7); };
      if (ring) { X.strokeStyle = 'rgba(230,205,170,.4)'; X.lineWidth = r * .14; X.beginPath(); X.ellipse(x, y, r * 1.7, r * .42, -.35, Math.PI, 2 * Math.PI); X.stroke(); }
      let gr = X.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      X.fillStyle = gr; arc(); X.fill();
      if (bands) { X.save(); arc(); X.clip(); X.fillStyle = 'rgba(0,0,0,.14)'; for (let i = -3; i <= 3; i += 2)X.fillRect(x - r, y + i * r * .27 - r * .07, r * 2, r * .14); X.restore(); }
      gr = X.createRadialGradient(x - r * .5, y - r * .5, r * .5, x, y, r * 1.05); gr.addColorStop(0, 'rgba(0,0,10,0)'); gr.addColorStop(1, 'rgba(0,0,12,.6)');
      X.fillStyle = gr; arc(); X.fill();
      if (ring) { X.strokeStyle = 'rgba(230,205,170,.45)'; X.lineWidth = r * .14; X.beginPath(); X.ellipse(x, y, r * 1.7, r * .42, -.35, 0, Math.PI); X.stroke(); }
    }
    function drawScene(now) {
      const w = C.width, h = 700, pos = (sp, off, r) => ((now * sp + off) % (h + r * 4)) - r * 2;
      let gr = X.createRadialGradient(w * .75, h * .3, 10, w * .75, h * .3, w * .6); gr.addColorStop(0, 'rgba(140,70,180,.22)'); gr.addColorStop(1, 'rgba(140,70,180,0)'); X.fillStyle = gr; X.fillRect(0, 0, w, h);
      gr = X.createRadialGradient(w * .2, h * .8, 10, w * .2, h * .8, w * .55); gr.addColorStop(0, 'rgba(50,120,200,.2)'); gr.addColorStop(1, 'rgba(50,120,200,0)'); X.fillStyle = gr; X.fillRect(0, 0, w, h);
      planet(w * .5, pos(.007, 80, 24), 24, '#e46a6a', '#5a1f2a', false, false);
      planet(w * .05, pos(.012, 200, 95), 95, '#dcaa6c', '#6b3d2a', true, true);
      const my = pos(.02, 500, 32), mx = w - 38;
      planet(mx, my, 32, '#ececf2', '#7b7e92', false, false);
      X.fillStyle = 'rgba(60,60,80,.28)';
      [[-.3, -.2, .2], [.25, .2, .24], [.1, -.45, .12], [-.2, .45, .14]].forEach(c => { X.beginPath(); X.arc(mx + c[0] * 32, my + c[1] * 32, c[2] * 32, 0, 7); X.fill(); });
      X.fillStyle = '#8a8fa8';
      for (let i = 0; i < 7; i++) { const r = 2 + i % 3; X.globalAlpha = .55; X.beginPath(); X.arc((i * 173 + 40) % w, pos(.05 + i * .008, i * 140, r), r, 0, 7); X.fill(); }
      X.globalAlpha = 1;
    }
    function loop(t) {
      if (destroyed || OFF) return;
      const dt = Math.min(50, t - last); last = t;
      step(dt);
      if (g && g.shake) { g.shake.age += dt; if (g.shake.age >= 180) g.shake = null; }
      if (g && g.tilt) { g.tilt.age += dt; if (g.tilt.age >= 800) g.tilt = null; }
      if (g && g.fall) g.fall.t += dt;
      if (g && g.fallAI) g.fallAI.t += dt;
      if (g) draw();
      else if (INTRO) { INTRO.t += dt; drawIntro(); }
      else drawMenuBg();
      rafId = requestAnimationFrame(loop);
    }
    const ok = () => g && !g.over && g.cd <= 0 && !g.auto;
    const onKeyDown = E => {
      if (destroyed || OFF) return;
      if (INTRO) {
        if (E.repeat) return;
        advanceIntro();
        return;
      }
      if (bindKey(E)) return;
      if (E.target && E.target.tagName === 'INPUT') return;
      const e = { code: canon(E.code), repeat: E.repeat, preventDefault: () => E.preventDefault() };
      if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Space'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      if (e.code == 'Escape') { if (!g && HOMEON) return nav(exitAsk); if (EXITASK) return nav(menu, 1); return menu(); }
      if (e.code == 'KeyR' && g) return newGame(g.mode);
      if (!ok()) return;
      switch (e.code) {
        case 'ArrowLeft': held.l = 1; held.dir = -1; g.das = 0; g.arr = 0; g.hd = 0; g.wallHit = false; move(-1, 0); break;
        case 'ArrowRight': held.r = 1; held.dir = 1; g.das = 0; g.arr = 0; g.hd = 0; g.wallHit = false; move(1, 0); break;
        case 'ArrowDown': held.down = 1; break;
        case 'Space': hardDrop(); break;
        case 'ArrowUp': case 'KeyX': rotate(1); break;
        case 'KeyZ': rotate(-1); break;
        case 'KeyA': rotate(2); break;
        case 'KeyC': case 'ShiftLeft': case 'ShiftRight': doHold(); break;
      }
    };
    const onKeyUp = E => {
      const e = { code: canon(E.code) };
      if (e.code == 'ArrowLeft') { held.l = 0; held.dir = held.r ? 1 : 0; if (held.dir) { g && (g.das = DAS, g.hd = 0); } }
      if (e.code == 'ArrowRight') { held.r = 0; held.dir = held.l ? -1 : 0; if (held.dir) { g && (g.das = DAS, g.hd = 0); } }
      if (e.code == 'ArrowDown') held.down = 0;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let aiLv = 2;
    const AIP = [0, { act: 260, think: 700, err: .35 }, { act: 180, think: 450, err: .22 }, { act: 120, think: 250, err: .12 }, { act: 70, think: 120, err: .05 }, { act: 40, think: 60, err: 0 }, { act: 14, think: 35, err: 0, pro: true }, { act: 0, think: 30, err: 0, pro: true, god: true }];
    function setLv(n) { aiLv = n; vsMenu(); }
    function newAI() { return { board: Array.from({ length: H }, () => Array(W).fill(0)), queue: [], pi: 0, hold: null, canHold: true, plan: null, pop: null, cur: null, tx: 0, tr: 0, wait: 0, combo: -1, b2b: false, incoming: [], lines: 0, sent: 0, hole: rnd(W), alive: true }; }
    function aiSpawn(a) {
      while (a.queue.length < 7) a.queue.push(draw7(a));
      const k = a.queue.shift(); a.cur = { k, r: 0, x: 3, y: k == 'I' ? 19 : 20 };
      if (collide(k, 0, 3, a.cur.y, a.board)) { a.alive = false; return; }
      if (AIP[aiLv].god) aiPlanGod(a); else if (AIP[aiLv].pro) aiPlanPro2(a); else aiPlan(a); a.wait = AIP[aiLv].think;
    }
    function aiPlan(a) {
      const k = a.cur.k, P = AIP[aiLv], list = [];
      for (const r of (k == 'O' ? [0] : [0, 1, 2, 3]))for (let x = -2; x < W; x++) {
        if (collide(k, r, x, a.cur.y, a.board)) continue;
        let y = a.cur.y; while (!collide(k, r, x, y + 1, a.board)) y++;
        const b = a.board.map(q => q.slice());
        ROT[k][r].forEach((row, cy) => row.forEach((v, cx) => { if (v && y + cy >= 0) b[y + cy][x + cx] = k; }));
        let lines = 0; const nb = b.filter(q => { const f = q.every(Boolean); if (f) lines++; return !f; });
        while (nb.length < H) nb.unshift(Array(W).fill(0));
        let agg = 0, holes = 0, bump = 0, prev = -1;
        for (let c = 0; c < W; c++) { let h = 0; for (let q = 0; q < H; q++) { if (nb[q][c]) { if (!h) h = H - q; } else if (h) holes++; } agg += h; if (prev >= 0) bump += Math.abs(h - prev); prev = h; }
        let s = -.51 * agg + .76 * lines - .36 * holes - .18 * bump;
        if (aiLv >= 3 && lines == 4) s += 1.5;
        list.push({ r, x, s });
      }
      if (!list.length) { a.alive = false; return; }
      list.sort((p, q) => q.s - p.s);
      const pick = Math.random() < P.err ? list[rnd(Math.min(5, list.length))] : list[0];
      a.tr = pick.r; a.tx = pick.x;
    }
    function aiStep(dt) {
      const a = g.ai; if (a.pop) { a.pop.age += dt; if (a.pop.age > 1300) a.pop = null; } if (!a.alive) return; if (AIP[aiLv].god) return godLoop(a);
      if (!a.cur) { aiSpawn(a); if (!a.alive) end(true); return; }
      a.wait -= dt; if (a.wait > 0) return;
      a.wait = AIP[aiLv].act; const c = a.cur; if (a.plan) return aiPro(a);
      if (c.r != a.tr) { const to = (c.r + 1) % 4; if (!collide(c.k, to, c.x, c.y, a.board)) c.r = to; else c.r = a.tr; }
      else if (c.x != a.tx) { const nx = c.x + Math.sign(a.tx - c.x); if (!collide(c.k, c.r, nx, c.y, a.board)) c.x = nx; else c.x = a.tx; }
      else { while (!collide(c.k, c.r, c.x, c.y + 1, a.board)) c.y++; aiLock(a); if (!a.alive) end(true); }
    }
    function aiLock(a, sp, pk) {
      const c = a.cur;
      ROT[c.k][c.r].forEach((row, cy) => row.forEach((v, cx) => { if (v && c.y + cy >= 0) a.board[c.y + cy][c.x + cx] = c.k; }));
      a.cur = null; a.canHold = true; a.plan = null;
      a.board = a.board.filter(r => !r.every(Boolean));
      const n = H - a.board.length; while (a.board.length < H) a.board.unshift(Array(W).fill(0));
      let atk = 0;
      if (n) { a.combo++; const ts = sp > 0 && n > 0, hard = n == 4 || ts; atk = dmg(n, ts, sp == 1, a.combo, a.b2b); a.b2b = hard ? (a.b2b || 0) + 1 : 0; if (ts) a.pop = { t: pk + '-SPIN ' + (sp == 1 ? 'MINI ' : '') + ['', 'SINGLE', 'DOUBLE', 'TRIPLE', 'QUAD'][n], age: 0 }; if (a.board.every(r => r.every(v => !v))) atk += 10; } else a.combo = -1;
      if (AIP[aiLv].god) atk *= 4; a.lines += n;
      if (!g.shield) atk = defend('ai', atk);
      if (atk > 0) { a.sent += atk; launch('pl', atk, AX + (c.x + 1.5) * S, BY + Math.max(0, c.y - H + VIS + 1.5) * S); }
      if (!n) {
        let take = 0;
        while (a.incoming.length && a.incoming[0].t <= g.time && take < 8) {
          const it = a.incoming[0], k = Math.min(it.n, 8 - take);
          for (let i = 0; i < k; i++) {
            if (Math.random() < .3) a.hole = rnd(W);
            const row = Array(W).fill('G'); row[a.hole] = 0;
            if (a.board[0].some(Boolean)) { a.alive = false; return; }
            a.board.shift(); a.board.push(row);
          }
          take += k; it.n -= k; if (!it.n) a.incoming.shift();
        }
      }
    }
    function draw7(o) { while (o.pi >= g.seq.length) { const b = [...'IOTSZJL']; for (let i = 6; i > 0; i--) { const j = rnd(i + 1);[b[i], b[j]] = [b[j], b[i]]; } g.seq.push(...b); } return g.seq[o.pi++]; }
    function defend(to, atk) {
      const q = to == 'pl' ? g.incoming : g.ai.incoming;
      for (const arr of [q, (g.balls || []).filter(b => b.to == to)])for (const it of arr) { if (atk <= 0) break; const k = Math.min(it.n, atk); it.n -= k; atk -= k; }
      if (to == 'pl') g.incoming = g.incoming.filter(i => i.n > 0); else g.ai.incoming = g.ai.incoming.filter(i => i.n > 0);
      if (g.balls) g.balls = g.balls.filter(b => b.n > 0);
      return atk;
    }
    function launch(to, n, x, y) { (g.balls = g.balls || []).push({ to, n, x0: x, y0: y, age: 0, dur: 550 }); }
    function tgt(to) { const q = to == 'ai' ? g.ai.incoming : g.incoming; let t = 0; q.forEach(i => t += i.n); return [to == 'ai' ? AX - 8.5 : BX - 8.5, BY + VIS * S - Math.min(t, VIS) * S]; }
    function updBalls(dt) {
      if (!g.balls) return;
      for (const b of g.balls) { b.age += dt; if (b.age >= b.dur) { b.done = true; (b.to == 'ai' ? g.ai.incoming : g.incoming).push({ n: b.n, t: g.time + 1200 }); } }
      g.balls = g.balls.filter(b => !b.done);
    }
    function ballPos(b, t) { const p = tgt(b.to), e = t * t * (3 - 2 * t); return [b.x0 + (p[0] - b.x0) * e, b.y0 + (p[1] - b.y0) * e - Math.sin(Math.PI * t) * 70]; }
    function drawBalls() {
      if (!g.balls) return;
      for (const b of g.balls) {
        const t = Math.min(1, b.age / b.dur), r = 6 + Math.min(b.n, 6);
        for (let i = 4; i >= 0; i--) {
          const q = ballPos(b, Math.max(0, t - i * .035));
          X.globalAlpha = i ? .36 / i : 1; X.fillStyle = '#ffd23f';
          if (!i) { X.shadowColor = '#ffd23f'; X.shadowBlur = 14; }
          X.beginPath(); X.arc(q[0], q[1], r * (1 - i * .12), 0, 7); X.fill(); X.shadowBlur = 0;
        }
        X.globalAlpha = 1;
      }
    }
    function drawAI() {
      const a = g.ai; let at = 0; a.incoming.forEach(i => at += i.n); X.fillStyle = '#1b1f3d'; X.fillRect(AX - 12, BY, 7, VIS * S); X.fillStyle = '#ff5c85'; const bh = Math.min(at, VIS) * S; X.fillRect(AX - 12, BY + VIS * S - bh, 7, bh);
      X.fillStyle = 'rgba(16,19,42,.8)'; X.fillRect(AX, BY, W * S, VIS * S);
      X.strokeStyle = '#1b1f3d'; X.lineWidth = 1; X.beginPath();
      for (let i = 1; i < W; i++) { X.moveTo(AX + i * S + .5, BY); X.lineTo(AX + i * S + .5, BY + VIS * S); }
      for (let i = 1; i < VIS; i++) { X.moveTo(AX, BY + i * S + .5); X.lineTo(AX + W * S, BY + i * S + .5); }
      X.stroke(); X.strokeStyle = '#3a4075'; X.strokeRect(AX - .5, BY - .5, W * S + 1, VIS * S + 1);
      X.fillStyle = '#8f97bd'; X.font = '600 13px system-ui,sans-serif'; X.textAlign = 'left'; X.fillText(aiLv == 7 ? 'AI  GOD' : aiLv == 6 ? 'AI  IMPOSSIBLE' : 'AI  LEVEL ' + aiLv, AX, BY - 6);
      X.textAlign = 'right'; X.fillText('SENT ' + a.sent, AX + W * S, BY - 6);
      for (let y = H - VIS; y < H; y++)for (let x = 0; x < W; x++) { const v = a.board[y][x]; if (v) cell(AX + x * S, BY + (y - H + VIS) * S, COL[v], S); }
      if (a.cur && a.alive) ROT[a.cur.k][a.cur.r].forEach((row, cy) => row.forEach((v, cx) => { if (v && a.cur.y + cy >= H - VIS) cell(AX + (a.cur.x + cx) * S, BY + (a.cur.y + cy - H + VIS) * S, COL[a.cur.k], S); }));
    }
    const DEF = { left: ['ArrowLeft', ''], right: ['ArrowRight', ''], soft: ['ArrowDown', ''], hard: ['Space', ''], cw: ['ArrowUp', 'KeyX'], ccw: ['KeyZ', ''], flip: ['KeyA', ''], hold: ['KeyC', 'ShiftLeft'], restart: ['KeyR', ''] };
    const CAN = { left: 'ArrowLeft', right: 'ArrowRight', soft: 'ArrowDown', hard: 'Space', cw: 'ArrowUp', ccw: 'KeyZ', flip: 'KeyA', hold: 'KeyC', restart: 'KeyR' };
    const LAB = { left: 'Move left', right: 'Move right', soft: 'Soft drop', hard: 'Hard drop', cw: 'Rotate right', ccw: 'Rotate left', flip: 'Rotate 180', hold: 'Hold', restart: 'Restart' };
    let KEYS = JSON.parse(JSON.stringify(DEF)), binding = null;
    let DB = { best: {}, fake: '', rk: { sprint: { n: 0, p: 0 }, blitz: { n: 0, p: 0 }, inf: { n: 0, p: 0 } }, t: { games: 0, pieces: 0, ms: 0, lines: 0, atk: 0, wins: 0, losses: 0 } };
    function canon(c) { if (c == 'Escape') return c; for (const a in KEYS) if (KEYS[a].includes(c)) return CAN[a]; return 'x' + c; }
    function kn(c) { return !c ? '-' : ({ ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Space', ShiftLeft: 'L-Shift', ShiftRight: 'R-Shift' })[c] || c.replace(/^(Key|Digit)/, ''); }
    function persist() { try { localStorage.setItem('sd_db', JSON.stringify(DB)); localStorage.setItem('sd_keys', JSON.stringify(KEYS)); } catch (e) {} }
    function loadSave() { try { const s = JSON.parse(localStorage.getItem('sd_db') || 'null'); if (s) { DB.best = s.best || {}; Object.assign(DB.t, s.t || {}); if (s.rk) Object.assign(DB.rk, s.rk); DB.fake = s.fake || ''; } const k = JSON.parse(localStorage.getItem('sd_keys') || 'null'); if (k) for (const a in DEF) if (Array.isArray(k[a])) KEYS[a] = [k[a][0] || '', k[a][1] || '']; } catch (e) {} }
    function setHint() { HINT.textContent = Object.keys(KEYS).map(a => LAB[a] + ': ' + (KEYS[a].filter(Boolean).map(kn).join(' / ') || '-')).join('  ·  ') + '  ·  Menu: Esc'; }
    function saveRun(win) {
      if (g.autoUsed) return false; const t = DB.t, m = g.mode; let rec = false;
      t.games++; t.pieces += g.pieces; t.ms += g.time; t.lines += g.lines; t.atk += g.atkTotal || 0;
      if (m == 'vs') { win ? t.wins++ : t.losses++; } else { const r = rankOf(m, win), q = DB.rk[m]; q.n++; q.p += RKP[r]; }
      const sc = Math.round(g.score);
      if (m == 'sprint' && win && (!DB.best.sprint || g.time < DB.best.sprint)) { DB.best.sprint = Math.round(g.time); rec = true; }
      if ((m == 'blitz' || m == 'inf') && sc > (DB.best[m] || 0)) {
        DB.best[m] = sc; rec = true;
        const prevHubHigh = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0;
        if (sc > prevHubHigh) {
          try { localStorage.setItem(HIGHSCORE_KEY, String(sc)); } catch (e) {}
        }
      }
      persist(); return rec;
    }
    function bindKey(E) {
      if (!binding) return false; E.preventDefault();
      if (E.code == 'Escape') { binding = null; about(); return true; }
      if (E.code == 'Backspace' || E.code == 'Delete') KEYS[binding.a][binding.i] = '';
      else { for (const a in KEYS) KEYS[a] = KEYS[a].map(k => k == E.code ? '' : k); KEYS[binding.a][binding.i] = E.code; }
      binding = null; persist(); setHint(); about(); return true;
    }
    const GL = { V: ['X...X', 'X...X', 'X...X', '.X.X.', '..X..'], S: ['.XXXX', 'X....', '.XXX.', '....X', 'XXXX.'], '1': ['..X..', '.XX..', '..X..', '..X..', '.XXX.'], P: ['XXXX.', 'X...X', 'XXXX.', 'X....', 'X....'], R: ['XXXX.', 'X...X', 'XXXX.', 'X..X.', 'X...X'], O: ['.XXX.', 'X...X', 'X...X', 'X...X', '.XXX.'], A: ['.XXX.', 'X...X', 'XXXXX', 'X...X', 'X...X'], B: ['XXXX.', 'X...X', 'XXXX.', 'X...X', 'XXXX.'], T: ['XXXXX', '..X..', '..X..', '..X..', '..X..'], D: ['XXXX.', 'X...X', 'X...X', 'X...X', 'XXXX.'], M: ['X...X', 'XX.XX', 'X.X.X', 'X...X', 'X...X'] };
    function icon(t, col) { let x = 0, r = ''; for (const ch of t) { GL[ch].forEach((row, y) => [...row].forEach((v, i) => { if (v == 'X') r += `<rect x="${x + i * 4}" y="${y * 4}" width="4" height="4"/>`; })); x += 24; } return `<svg viewBox="0 0 ${x - 4} 20" fill="${col}" preserveAspectRatio="xMinYMid meet">${r}</svg>`; }
    function mrow(c, ic, col, t, s, act, extra = '') { return `<button class="mrow ${c}" data-act="${act}" ${extra}>${icon(ic, col)}<span><b>${t}</b><small>${s}</small></span></button>`; }
    const back = () => '<button class="back" data-act="backMenu">BACK</button>';
    const wrapFit = () => { WRAP.style.maxWidth = C.width + 'px'; };
    function menu() {
      if (g && g.lvSaved) aiLv = g.lvSaved; RESET_ARM = false; g = null; binding = null; C.width = 640; wrapFit();
      showCard('<div class="logo">Tetra.drop</div><div class="tip">Tip: T-spins, quads and back-to-back chains hit the hardest</div>' +
        mrow('c1', 'VS', '#e0508a', 'VERSUS', 'Duel an AI opponent and send attacks', 'vsMenu') +
        mrow('c2', '1P', '#8a78e0', 'SOLO', 'Challenge yourself and chase your records', 'soloMenu') +
        mrow('c3', 'PRO', '#5fd06a', 'PROFILE', 'Your records and averages', 'profile') +
        mrow('c5', 'ABT', '#9a9a9a', 'ABOUT', 'Controls and key bindings', 'about') +
        mrow('c4', 'ADM', '#e0a040', 'ADMIN', 'Password protected tools', 'adminMenu'), 1);
      HOMEON = true; draw();
    }
    function exitAsk() {
      NAVIN = 'pop';
      showCard('<h2>Leave Tetra.drop?</h2><p>Are you sure you want to leave Tetra.drop?</p><div class="xrow"><button data-act="backMenu">No</button><button class="ex" data-act="exitGame">Exit</button></div>');
      EXITASK = true;
    }
    function exitGame() {
      if (OFF) return; OFF = true; held.l = held.r = held.down = held.dir = 0;
      root.style.transition = 'opacity .6s'; root.style.opacity = 0;
      setTimeout(() => {
        if (destroyed) return;
        host.style.background = '#000'; root.style.display = 'none';
        const d = document.createElement('div'); d.className = 'td-off'; d.innerHTML = '<b>Tetra.drop</b><span>The game is turned off. You can close this tab, or click Restart to play again.</span><button style="margin-top:12px;padding:8px 16px;border-radius:6px;border:1px solid #2a2f52;background:#171a30;color:#fff;cursor:pointer" id="td-reopen">Play Again</button>'; host.appendChild(d);
        d.querySelector('#td-reopen')?.addEventListener('click', () => {
          OFF = false; d.remove(); root.style.display = ''; root.style.opacity = 1; host.style.background = '#0d0f1e'; menu();
        });
      }, 650);
    }
    function soloMenu() {
      const b = DB.best;
      showCard(back() +
        mrow('c2', 'S', '#8a78e0', 'SPRINT', 'Clear 40 lines - ' + (b.sprint ? 'best ' + fmt(b.sprint) : 'no record yet'), 'new', 'data-m="sprint"') +
        mrow('c4', 'B', '#4a90e0', 'BLITZ', 'Score in 2 minutes - ' + (b.blitz ? 'high score ' + b.blitz.toLocaleString() : 'no record yet'), 'new', 'data-m="blitz"') +
        mrow('c3', 'O', '#5fd06a', 'INFINITE', 'Endless solo play - ' + (b.inf ? 'high score ' + b.inf.toLocaleString() : 'no record yet'), 'new', 'data-m="inf"'), 1);
    }
    function vsMenu() {
      showCard(back() + `<div class="vsbox"><b>AI LEVEL</b><div class="lvs">${[1, 2, 3, 4, 5, 6, 7].map(n => `<button class="${n == aiLv ? 'on' : ''}" data-act="setLv" data-lv="${n}">${n == 6 ? 'IMPOSSIBLE' : n == 7 ? 'GOD' : n}</button>`).join('')}</div><small>1 is relaxed, 5 is fast and hard to beat. IMPOSSIBLE looks ahead, uses hold, and lands T-spins and all-spins (I, L, J, S, Z). GOD plays as fast as your computer allows, keeps its board clean, and hits 4 times harder. Whoever tops out first loses. Record: ${DB.t.wins} W / ${DB.t.losses} L</small></div>` +
        mrow('c1', 'VS', '#e0508a', 'START DUEL', 'You and the AI get the same pieces', 'new', 'data-m="vs"'), 1);
    }
    function profile() {
      const t = DB.t, b = DB.best, gm = t.games || 0, pps = t.ms ? t.pieces / (t.ms / 1000) : 0, apm = t.ms ? t.atk / (t.ms / 60000) : 0;
      const row = (k, v) => `<div class="kr"><span>${k}</span><b>${v}</b></div>`;
      showCard(back() + '<h2 class="mt">PROFILE</h2>' + rankBlock() +
        row('Games played', gm) + row('Versus record', t.wins + ' W / ' + t.losses + ' L') +
        row('Avg pieces placed per game', gm ? (t.pieces / gm).toFixed(1) : '0') + row('Avg pieces per second', pps.toFixed(2)) +
        row('Avg rows of attack per game', gm ? (t.atk / gm).toFixed(1) : '0') + row('Attack per minute', apm.toFixed(1)) +
        row('Total attack (rows)', t.atk) + row('Total lines cleared', t.lines) +
        '<h2 class="mt sub">RECORDS</h2>' + row('Sprint 40L best time', b.sprint ? fmt(b.sprint) : '-') + row('Blitz high score', b.blitz ? b.blitz.toLocaleString() : '-') + row('Infinite high score', b.inf ? b.inf.toLocaleString() : '-') + `<button class="back" style="margin-top:10px" data-act="resetProfile">${RESET_ARM ? 'Click again to confirm reset' : 'Reset profile'}</button>`, 1);
    }
    function about() {
      let rows = '';
      for (const a in KEYS) rows += `<div class="kr"><span>${LAB[a]}</span>${[0, 1].map(i => { const on = binding && binding.a == a && binding.i == i; return `<button class="kb${on ? ' on' : ''}" data-act="bind" data-a="${a}" data-i="${i}">${on ? 'press a key' : kn(KEYS[a][i])}</button>`; }).join('')}</div>`;
      showCard(back() + '<h2 class="mt">ABOUT AND KEY BINDINGS</h2><p class="sm">Tetra.drop is a TETR.IO-style stacker. Click a key box, then press the key you want to use. Backspace clears a slot and Esc cancels. Pressing Esc during a game returns to the menu. Your bindings are saved in this browser.</p>' + rows + '<button class="back" data-act="resetKeys">Reset to defaults</button>' + howTo(), 1);
    }
    function bind(a, i) { binding = { a, i }; about(); }
    function resetKeys() { KEYS = JSON.parse(JSON.stringify(DEF)); binding = null; persist(); setHint(); about(); }

    const onCardClick = e => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const act = btn.getAttribute('data-act');
      if (act === 'new') newGame(btn.getAttribute('data-m'));
      else if (act === 'menu') menu();
      else if (act === 'backMenu') nav(menu, 1);
      else if (act === 'vsMenu') nav(vsMenu);
      else if (act === 'soloMenu') nav(soloMenu);
      else if (act === 'profile') nav(profile);
      else if (act === 'about') nav(about);
      else if (act === 'adminMenu') nav(adminMenu);
      else if (act === 'adminLogin') adminLogin();
      else if (act === 'toggleAdmin') toggleAdmin();
      else if (act === 'setFake') setFake(btn.getAttribute('data-r'));
      else if (act === 'setLv') setLv(parseInt(btn.getAttribute('data-lv'), 10));
      else if (act === 'resetProfile') resetProfile();
      else if (act === 'bind') bind(btn.getAttribute('data-a'), parseInt(btn.getAttribute('data-i'), 10));
      else if (act === 'resetKeys') resetKeys();
      else if (act === 'exitGame') exitGame();
    };
    CARD.addEventListener('click', onCardClick);

    const onCardKeyDown = e => {
      if (e.target && e.target.id === 'td-pw' && e.key === 'Enter') adminLogin();
    };
    CARD.addEventListener('keydown', onCardKeyDown);

    const onRestartClick = () => {
      if (g) newGame(g.mode);
      else menu();
    };
    RST_BTN.addEventListener('click', onRestartClick);

    const onFullscreenClick = () => {
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) container.requestFullscreen().catch(() => {});
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    };
    FS_BTN.addEventListener('click', onFullscreenClick);

    const onFullscreenChange = () => {
      FS_BTN.textContent = document.fullscreenElement ? 'Exit Fullscreen' : 'Fullscreen';
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);

    loadSave();
    setHint();
    startIntro();
    rafId = requestAnimationFrame(loop);

    return () => {
      destroyed = true;
      try { localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime))); } catch (e) {}
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      C.removeEventListener('click', onCanvasClick);
      C.removeEventListener('pointerdown', onPointerDown);
      CARD.removeEventListener('click', onCardClick);
      CARD.removeEventListener('keydown', onCardKeyDown);
      RST_BTN.removeEventListener('click', onRestartClick);
      FS_BTN.removeEventListener('click', onFullscreenClick);
      container.innerHTML = '';
      container.style.position = prevPos;
    };
  }
});
