/* CUBE RUSH 100 - cube-rush-100.js (Arcade hub game) */
(function () {
  'use strict';
  var ID = 'cube-rush-100';
  var K_HS = ID + '_highscore', K_PT = ID + '_playtime', K_PROG = ID + '_progress', K_MUTE = ID + '_muted';
  var MAX_LEVEL = 100;
  var SALTS = [0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 2, 2, 0, 1, 1, 7, 3, 1, 0, 1, 1, 0, 3, 5, 1, 0, 1, 1, 3, 0, 0, 18, 8, 1, 0, 2, 2, 6, 0, 1, 5, 1, 5, 2, 2, 0, 12, 3, 0, 5, 1, 11, 9, 2, 1, 2, 1, 17, 7, 8, 6, 8, 0, 19, 16, 2, 6, 2, 6, 9, 16, 9, 2, 2, 3, 1, 12, 6, 6, 10, 33, 7, 13, 4, 0, 13, 52, 3, 63, 15, 49, 87, 50, 15, 3, 89, 106, 6, 145, 242];

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function fmtTime(sec) { sec = Math.floor(sec || 0); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h > 0 ? h + 'h ' + m + 'm' : m + 'm ' + (s < 10 ? '0' : '') + s + 's'; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var CSS = '.cr *{box-sizing:border-box}.cr-ov{position:absolute;left:0;top:0;right:0;bottom:0;display:none;align-items:center;justify-content:center;background:rgba(5,6,20,.86);overflow:auto;z-index:10;padding:10px;color:#fff}' +
    '.cr-card{background:linear-gradient(160deg,#101640,#2a1458);border:2px solid #22d3ee;border-radius:16px;padding:14px 16px;max-width:860px;width:100%;margin:auto;box-shadow:0 0 40px rgba(34,211,238,.35)}' +
    '.cr-title{font-size:28px;font-weight:900;color:#67e8f9;text-shadow:0 0 14px #06b6d4;text-align:center;letter-spacing:1px}.cr-sub{text-align:center;opacity:.85;font-size:13px;margin:2px 0 10px}' +
    '.cr-btn{background:linear-gradient(#67e8f9,#0891b2);color:#042f3a;border:0;border-radius:10px;padding:8px 14px;font-weight:800;font-size:14px;cursor:pointer;margin:3px}.cr-btn:hover{filter:brightness(1.15)}' +
    '.cr-btn.alt{background:linear-gradient(#c4b5fd,#7c3aed);color:#1e0b4a}.cr-btn.red{background:linear-gradient(#fca5a5,#ef4444);color:#450a0a}.cr-btn.gold{background:linear-gradient(#fde047,#f59e0b);color:#422006}' +
    '.cr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;max-height:44vh;overflow:auto;padding:4px}' +
    '.cr-lv{position:relative;background:#0b1030;color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 2px;font-weight:900;font-size:16px;cursor:pointer;line-height:1.1}' +
    '.cr-lv small{display:block;font-size:11px;opacity:.85;font-weight:700}.cr-lv.done{background:#064e3b}.cr-lv.lock{opacity:.35;cursor:not-allowed}.cr-lv:hover:not(.lock){filter:brightness(1.4)}' +
    '.cr-ib{width:38px;height:38px;border-radius:50%;border:2px solid #fff8;background:#0009;color:#fff;font-size:17px;cursor:pointer;margin-left:6px}.cr-keys b{background:#0007;border-radius:5px;padding:1px 6px;margin:0 2px}';

  /* ---------- icon ---------- */
  function createGameIcon() {
    var c = document.createElement('canvas'); c.width = 512; c.height = 512; var g = c.getContext('2d'), i;
    var bg = g.createLinearGradient(0, 0, 0, 512); bg.addColorStop(0, '#12063a'); bg.addColorStop(0.6, '#4c1d95'); bg.addColorStop(1, '#0e7490');
    g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = 'rgba(103,232,249,.22)'; g.lineWidth = 2;
    for (i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 300 + i * 30); g.lineTo(512, 300 + i * 30); g.stroke(); }
    for (i = -6; i < 14; i++) { g.beginPath(); g.moveTo(256 + (i - 4) * 18, 300); g.lineTo(256 + (i - 4) * 130, 512); g.stroke(); }
    g.fillStyle = '#0b1030'; g.fillRect(0, 380, 512, 132);
    g.strokeStyle = '#22d3ee'; g.lineWidth = 6; g.shadowColor = '#22d3ee'; g.shadowBlur = 24; g.beginPath(); g.moveTo(0, 380); g.lineTo(512, 380); g.stroke();
    g.fillStyle = '#f472b6'; g.shadowColor = '#f472b6';
    [[330, 380], [394, 380], [458, 380]].forEach(function (p) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + 32, p[1] - 70); g.lineTo(p[0] + 64, p[1]); g.closePath(); g.fill(); });
    g.save(); g.translate(170, 290); g.rotate(-0.28);
    var cg = g.createLinearGradient(-70, -70, 70, 70); cg.addColorStop(0, '#fef08a'); cg.addColorStop(1, '#f59e0b');
    g.fillStyle = cg; g.shadowColor = '#facc15'; g.shadowBlur = 36; g.fillRect(-70, -70, 140, 140);
    g.shadowBlur = 0; g.strokeStyle = '#78350f'; g.lineWidth = 8; g.strokeRect(-70, -70, 140, 140);
    g.fillStyle = '#fff'; g.fillRect(-40, -34, 28, 28); g.fillRect(14, -34, 28, 28); g.fillStyle = '#111'; g.fillRect(-26, -26, 14, 16); g.fillRect(28, -26, 14, 16);
    g.fillStyle = '#78350f'; g.fillRect(-38, 24, 76, 12); g.restore();
    g.shadowBlur = 18; g.shadowColor = '#22d3ee'; g.font = 'bold 66px Impact, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#e0f2fe'; g.fillText('CUBE RUSH', 256, 100);
    g.font = 'bold 46px Impact, Arial Black, sans-serif'; g.fillStyle = '#67e8f9'; g.fillText('100 LEVELS', 256, 154);
    return c.toDataURL('image/png');
  }

  /* ================= ENGINE: levels + physics (pure, no DOM) ================= */
  var S0 = 9, G0 = 105, V0 = 21, PADV = 29.5, ORBV = 20, SH_UP = 62, SH_DN = 52, SH_MAX = 10, BG = 230, BF = 4;
  var MODE_CUBE = 0, MODE_SHIP = 1, MODE_BALL = 2, MODE_WAVE = 3;
  var T_SPIKE = 1, T_BLOCK = 2, T_PAD = 3, T_ORB = 4, T_MPORT = 5, T_GPORT = 6;
  var MODE_NAMES = ['Cube', 'Ship', 'Ball', 'Wave'];

  function diffInfo(n) {
    if (n <= 10) return { name: 'Easy', color: '#4ade80' };
    if (n <= 25) return { name: 'Normal', color: '#22d3ee' };
    if (n <= 45) return { name: 'Hard', color: '#facc15' };
    if (n <= 65) return { name: 'Harder', color: '#fb923c' };
    if (n <= 85) return { name: 'Insane', color: '#f472b6' };
    return { name: 'Demon', color: '#ef4444' };
  }
  var NAME_A = ['Neon', 'Pulse', 'Cyber', 'Turbo', 'Laser', 'Sonic', 'Hyper', 'Atomic', 'Cosmic', 'Electro', 'Magma', 'Frozen', 'Toxic', 'Royal', 'Shadow', 'Solar', 'Lunar', 'Crystal', 'Thunder', 'Phantom'];
  var NAME_B = ['Rush', 'Drift', 'Jump', 'Storm', 'Circuit', 'Rhythm', 'Blaze', 'Echo', 'Runner', 'Gauntlet', 'Dash', 'Surge', 'Spire', 'Voyage', 'Chase', 'Nexus', 'Vortex', 'Fury', 'Odyssey', 'Zone'];
  function levelName(n) { return NAME_A[(n * 7) % 20] + ' ' + NAME_B[(n * 11 + (n >> 3)) % 20]; }

  function genLevel(n, salt) {
    var rnd = mulberry32(n * 7919 + salt * 104729 + 13), t = (n - 1) / 99;
    var S = 8.4 + 5.0 * t, len = Math.round(110 + 260 * t), objs = [], pits = [], secs = [], x = 14;
    var sp0 = 8.5 - 5.0 * Math.pow(t, 0.85);
    function R(a, b) { return a + rnd() * (b - a); }
    function RI(a, b) { return Math.floor(R(a, b + 1)); }
    function spike(px, m, C, yb) { objs.push(m ? { t: T_SPIKE, x: px, y: C - (yb || 0), d: -1 } : { t: T_SPIKE, x: px, y: yb || 0, d: 1 }); }
    function block(px, py, w, h, m, C) { objs.push({ t: T_BLOCK, x: px, y: m ? C - py - h : py, w: w, h: h }); }
    function pad(px, m, C) { objs.push({ t: T_PAD, x: px, y: m ? C : 0, d: m ? -1 : 1 }); }
    function orb(px, py, m, C) { objs.push({ t: T_ORB, x: px, y: m ? C - py : py }); }
    function portal(px, kind, val, C) { objs.push({ t: kind, x: px, y: 0, w: 0.6, h: C, m: val, g: val }); }
    var cubePool = ['s1', 's2'];
    if (n >= 4) cubePool.push('b1'); if (n >= 5) cubePool.push('pit2'); if (n >= 6) cubePool.push('s3', 'dbl'); if (n >= 8) cubePool.push('pad', 'pl');
    if (n >= 14) cubePool.push('pit3'); if (n >= 16) cubePool.push('orb', 'bs');
    var secPool = []; if (n >= 11) secPool.push('ship'); if (n >= 21) secPool.push('flip'); if (n >= 26) secPool.push('ball'); if (n >= 36) secPool.push('wave');
    var pSec = Math.min(0.5, 0.18 + 0.32 * t);

    function cubePat(name, px, m, C) {
      var i, w;
      switch (name) {
        case 's1': spike(px, m, C); return 1;
        case 's2': spike(px, m, C); spike(px + 1, m, C); return 2;
        case 's3': spike(px, m, C); spike(px + 1, m, C); spike(px + 2, m, C); return 3;
        case 'b1': block(px, 0, 1, 1, m, C); return 1;
        case 'pl': w = RI(3, 6); block(px, 0, w, 1, m, C); if (rnd() < 0.5) spike(px + w + 1.5, m, C); return w + 2;
        case 'pit2': if (!m) pits.push({ a: px, b: px + 2 }); return 2;
        case 'pit3': if (!m) pits.push({ a: px, b: px + 3 }); return 3;
        case 'pad': pad(px, m, C); for (i = 0; i < 3; i++) spike(px + 1.7 + i, m, C); return 5;
        case 'dbl': var s2 = R(4.4 - 1.4 * t, 5.6 - 1.4 * t); spike(px, m, C); spike(px + s2, m, C); return s2 + 1;
        case 'bs': block(px, 0, 1, 1, m, C); spike(px, m, C, 1); return 1;
        case 'orb': for (i = 0; i < 4; i++) spike(px + i, m, C); orb(px + 1.7, 2.5, m, C); return 4;
      }
      return 1;
    }
    function cubeSeq(px, xEnd, m, C) {
      while (px < xEnd - 6) {
        var name = cubePool[RI(0, cubePool.length - 1)];
        if (m && (name === 'pit2' || name === 'pit3')) name = 's2';
        var w = cubePat(name, px, m, C); px += w;
        px += sp0 + R(0, 3) * (1 - 0.4 * t); if (rnd() < t * 0.45) px -= sp0 * 0.45;
      }
      return px;
    }
    function shipSeq(px, xEnd, C) {
      var gap = 5.4 - 2.4 * t, c = 2.4, sp = 8 - 3.6 * t, dmax = 1.3 + 1.9 * t;
      while (px < xEnd - 8) {
        c = Math.max(gap / 2 + 0.4, Math.min(C - gap / 2 - 0.4, c + R(-dmax, dmax)));
        var lo = c - gap / 2, hi = c + gap / 2, w = RI(1, 2);
        if (lo > 0.6) block(px, 0, w, lo, false, C);
        if (C - hi > 0.6) block(px, hi, w, C - hi, false, C);
        px += w + sp + R(0, 1.5);
      }
    }
    function ballSeq(px, xEnd, C) {
      var side = 1, sp = 8.5 - 4.5 * t;
      while (px < xEnd - 8) {
        var two = rnd() < 0.3 + 0.2 * t;
        if (side === 1) { spike(px, false, C); if (two) spike(px + 1, false, C); } else { spike(px, true, C); if (two) spike(px + 1, true, C); }
        side = -side; px += (two ? 2 : 1) + sp + R(0, 2);
      }
    }
    function waveSeq(px, xEnd, C) {
      var gap = 5 - 1.9 * t, c = gap / 2 + 0.6, s = 1, segL = RI(2, 5), i = 0, runLo = null, runHi = null, x0 = px + 6;
      var curLo = null, curHi = null, startX = x0;
      function flush(endX) {
        if (curLo !== null && curLo > 0.01) block(startX, 0, endX - startX, curLo, false, C);
        if (curHi !== null && curHi < C - 0.01) block(startX, curHi, endX - startX, C - curHi, false, C);
      }
      for (var cx = x0; cx < xEnd - 5; cx++) {
        if (--segL <= 0) { s = -s; segL = RI(2, 5); }
        c += s; var lim1 = gap / 2 + 0.5, lim2 = C - gap / 2 - 0.5;
        if (c < lim1) { c = lim1; s = 1; } if (c > lim2) { c = lim2; s = -1; }
        var lo = Math.floor((c - gap / 2) * 2) / 2, hi = Math.ceil((c + gap / 2) * 2) / 2;
        if (curLo === null) { curLo = lo; curHi = hi; startX = cx; }
        else if (lo !== curLo || hi !== curHi) { flush(cx); curLo = lo; curHi = hi; startX = cx; }
      }
      flush(Math.max(startX + 1, cx));
    }
    function section(kind, px) {
      var C = { ship: 9, flip: 8, ball: 6, wave: 11 }[kind], L2 = RI(30, 44), end = px + L2;
      portal(px, T_MPORT, kind === 'flip' ? MODE_CUBE : { ship: MODE_SHIP, ball: MODE_BALL, wave: MODE_WAVE }[kind], C);
      if (kind === 'flip') portal(px, T_GPORT, -1, C);
      secs.push({ x0: px, x1: end + 1.5, ceil: C });
      if (kind === 'ship') shipSeq(px + 7, end, C);
      else if (kind === 'ball') ballSeq(px + 7, end, C);
      else if (kind === 'wave') waveSeq(px, end, C);
      else cubeSeq(px + 8, end, true, C);
      portal(end, T_MPORT, MODE_CUBE, C); portal(end, T_GPORT, 1, C);
      return end + 8;
    }
    while (x < len - 12) {
      if (secPool.length && rnd() < pSec && x > 24 && x < len - 70) x = section(secPool[RI(0, secPool.length - 1)], x);
      else {
        var segEnd = Math.min(len - 12, x + RI(18, 36)), before = x; x = cubeSeq(x, segEnd, false, 0); if (x <= before) x = len - 12;
      }
    }
    var L = { n: n, S: S, len: len, objs: objs, pits: pits, secs: secs, cols: [], salt: salt, t: t };
    var i2; for (i2 = 0; i2 < len + 40; i2++) L.cols.push([]);
    objs.forEach(function (o, idx) {
      o.i = idx; var x0 = o.x, x1 = o.x + (o.w || 1);
      for (var c = Math.max(0, Math.floor(x0)); c <= Math.min(L.cols.length - 1, Math.floor(x1)); c++) L.cols[c].push(o);
    });
    L.pitCols = []; for (i2 = 0; i2 < len + 40; i2++) L.pitCols.push(null);
    pits.forEach(function (p) { for (var c = Math.floor(p.a) - 1; c <= Math.ceil(p.b) + 1; c++) if (c >= 0 && c < L.pitCols.length) L.pitCols[c] = p; });
    return L;
  }

  function secCeil(L, x) {
    for (var i = 0; i < L.secs.length; i++) if (x >= L.secs[i].x0 && x < L.secs[i].x1) return L.secs[i].ceil;
    return 1e9;
  }
  function newSim() { return { x: 0, y: 0.4, vy: 0, mode: 0, grav: 1, og: true, held: false, buf: 0, lastOrb: -1, lastPad: -1, dead: false, done: false, rot: 0 }; }
  function stepSim(L, s, held, dt) {
    var press = held && !s.held; s.held = held;
    s.buf = press ? 0.12 : Math.max(0, s.buf - dt);
    var S = L.S, k = S / S0, g = G0 * k * k, half = s.mode === MODE_WAVE ? 0.2 : 0.4, px0 = s.x, py0 = s.y, i, j;
    s.x += S * dt;
    if (s.mode === MODE_CUBE) { s.vy -= s.grav * g * dt; if (s.og && held) { s.vy = s.grav * V0 * k; s.og = false; } }
    else if (s.mode === MODE_SHIP) { s.vy += (held ? 1 : -1) * s.grav * (held ? SH_UP : SH_DN) * k * k * dt; if (s.vy > SH_MAX * k) s.vy = SH_MAX * k; if (s.vy < -SH_MAX * k) s.vy = -SH_MAX * k; }
    else if (s.mode === MODE_BALL) { s.vy -= s.grav * BG * k * k * dt; if (press && s.og) { s.grav = -s.grav; s.vy = s.grav * BF * k; s.og = false; } }
    else s.vy = (held ? 1 : -1) * s.grav * S;
    if (s.vy > 40 * k) s.vy = 40 * k; if (s.vy < -40 * k) s.vy = -40 * k;
    s.y += s.vy * dt;
    var wasOg = s.og; s.og = false;
    var ceil = secCeil(L, s.x), c0 = Math.max(0, Math.floor(s.x) - 1), c1 = Math.min(L.cols.length - 1, Math.floor(s.x) + 1);
    // floor
    var pit = L.pitCols[Math.max(0, Math.floor(s.x))], floorOk = !(pit && s.x > pit.a + 0.3 && s.x < pit.b - 0.3);
    if (s.mode === MODE_CUBE) {
      if (s.grav === 1) { if (s.y - half <= 0 && floorOk) { s.y = half; if (s.vy < 0) s.vy = 0; s.og = true; } if (ceil < 1e8 && s.y + half > ceil) { s.y = ceil - half; if (s.vy > 0) s.vy = 0; } }
      else { if (ceil < 1e8 && s.y + half >= ceil) { s.y = ceil - half; if (s.vy > 0) s.vy = 0; s.og = true; } if (s.y - half < 0 && floorOk) { s.y = half; if (s.vy < 0) s.vy = 0; } }
      if (s.y < -3) { s.dead = true; return; }
    } else if (s.mode === MODE_BALL) {
      if (s.y - half <= 0 && floorOk) { s.y = half; if (s.vy < 0) s.vy = 0; if (s.grav === 1) s.og = true; }
      if (s.y + half >= ceil) { s.y = ceil - half; if (s.vy > 0) s.vy = 0; if (s.grav === -1) s.og = true; }
      if (s.y < -3) { s.dead = true; return; }
    } else {
      if (s.y - half < 0) { s.y = half; if (s.vy < 0) s.vy = 0; } if (s.y + half > ceil) { s.y = ceil - half; if (s.vy > 0) s.vy = 0; }
    }
    var l = s.x - half, r = s.x + half, bt = s.y - half, tp = s.y + half;
    for (i = c0; i <= c1; i++) {
      var lst = L.cols[i]; if (!lst) continue;
      for (j = 0; j < lst.length; j++) {
        var o = lst[j];
        if (o.t === T_BLOCK) {
          var y1 = o.y + o.h, x1 = o.x + o.w;
          if (r > o.x && l < x1 && tp > o.y && bt < y1) {
            var pb = py0 - half, pt = py0 + half;
            if (s.mode !== MODE_WAVE && s.grav === 1 && pb >= y1 - 0.2) { s.y = y1 + half; if (s.vy < 0) s.vy = 0; s.og = true; }
            else if (s.mode !== MODE_WAVE && s.grav === -1 && pt <= o.y + 0.2) { s.y = o.y - half; if (s.vy > 0) s.vy = 0; s.og = true; }
            else if (s.mode === MODE_SHIP && s.grav === 1 && pt <= o.y + 0.2) { s.y = o.y - half; if (s.vy > 0) s.vy = 0; }
            else if (s.mode === MODE_SHIP && s.grav === -1 && pb >= y1 - 0.2) { s.y = y1 + half; if (s.vy < 0) s.vy = 0; }
            else { s.dead = true; return; }
            bt = s.y - half; tp = s.y + half;
          }
        }
      }
    }
    for (i = c0; i <= c1; i++) {
      var lst2 = L.cols[i]; if (!lst2) continue;
      for (j = 0; j < lst2.length; j++) {
        var q = lst2[j], ex = q.x + 0.5;
        if (q.t === T_SPIKE) {
          var ya = q.d === 1 ? q.y : q.y - 0.5, yb = ya + 0.5, hh = half * 0.9;
          if (r > ex - 0.15 && l < ex + 0.15 && s.y + hh > ya && s.y - hh < yb) { s.dead = true; return; }
        } else if (q.t === T_PAD) {
          var pya = q.d === 1 ? q.y : q.y - 0.3;
          if (q.i !== s.lastPad && r > q.x && l < q.x + 1 && tp > pya && bt < pya + 0.3 && s.mode !== MODE_WAVE) { s.vy = s.grav * PADV * k; s.og = false; s.lastPad = q.i; }
        } else if (q.t === T_ORB) {
          var dx = s.x - q.x, dy = s.y - q.y;
          if (q.i !== s.lastOrb && s.buf > 0 && s.mode === MODE_CUBE && dx * dx + dy * dy < 0.95 * 0.95) { s.vy = s.grav * ORBV * k; s.og = false; s.buf = 0; s.lastOrb = q.i; }
        } else if (q.t === T_MPORT) {
          if (r > q.x && l < q.x + q.w) { if (s.mode !== q.m) { s.mode = q.m; if (q.m === MODE_WAVE || q.m === MODE_BALL) s.og = false; } }
        } else if (q.t === T_GPORT) {
          if (r > q.x && l < q.x + q.w && s.grav !== q.g) { s.grav = q.g; s.og = false; }
        }
      }
    }
    s.rot += dt * 6;
    if (s.x >= L.len) s.done = true;
  }

  /* ================= GAME SHELL ================= */
  function startGame(container) {
    var alive = true, raf = 0, last = 0, fsTimer = 0, saveT = 0, clock = 0, acc = 0;
    var W = 800, H = 500, dpr = 1;
    var prog = lsGet(K_PROG, null) || {}; if (!prog.best) prog.best = {}; if (!prog.att) prog.att = {};
    var hs = Number(lsGet(K_HS, 0)) || 0, totalPlay = Number(lsGet(K_PT, 0)) || 0;
    var muted = !!lsGet(K_MUTE, false), AC = null, mode = 'menu', held = false;
    var L = null, S = null, curN = 1, attempt = 1, deadT = 0, winShown = false, curPct = 0, bannerT = 0;
    var camX = 0, camY = -2.2, rows = 11.5, shake = 0, parts = [], trail = [], vis = 0, lastStep = -1, music = null;

    /* ---------- DOM ---------- */
    var root = document.createElement('div'); root.className = 'cr';
    root.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;background:#050614;font-family:system-ui,Segoe UI,Arial,sans-serif;user-select:none;-webkit-user-select:none;touch-action:none;';
    var st = document.createElement('style'); st.textContent = CSS; root.appendChild(st);
    var cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;'; root.appendChild(cv);
    var ctx = cv.getContext('2d');
    var bar = document.createElement('div'); bar.style.cssText = 'position:absolute;top:8px;right:8px;z-index:20;display:flex;'; root.appendChild(bar);
    function mkBtn(txt, title, fn) {
      var b = document.createElement('button'); b.className = 'cr-ib'; b.textContent = txt; b.title = title; b.tabIndex = -1;
      b.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
      b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      b.addEventListener('click', function () { initAudio(); fn(); });
      bar.appendChild(b); return b;
    }
    var bPause = mkBtn('⏸', 'Pause (P)', function () { if (mode === 'play' || mode === 'dead') pauseGame(); else if (mode === 'paused') resumeGame(); });
    var bRestart = mkBtn('↻', 'Restart (R)', function () { restartLevel(); });
    var bMenu = mkBtn('☰', 'Level select', function () { goMenu(); });
    var bMute = mkBtn(muted ? '🔇' : '🔊', 'Mute (M)', function () { toggleMute(); });
    mkBtn('⛶', 'Fullscreen', function () { toggleFS(); });
    mkBtn('?', 'How to play', function () { if (mode === 'play' || mode === 'dead') pauseGame(); openHowTo(mode === 'paused' ? showPause : showMenu); });
    var ov = document.createElement('div'); ov.className = 'cr-ov'; root.appendChild(ov);
    container.appendChild(root);

    function setMode(m) {
      mode = m; var playing = (m === 'play' || m === 'dead' || m === 'paused');
      bPause.style.display = playing ? '' : 'none'; bRestart.style.display = playing ? '' : 'none'; bMenu.style.display = (playing || m === 'win') ? '' : 'none';
      if (m !== 'play' && m !== 'dead') held = false;
    }

    /* ---------- audio ---------- */
    function initAudio() {
      if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
      if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
    }
    function tone(f, d, type, v, slide, delay) {
      if (muted || !AC) return;
      try {
        var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (delay || 0);
        o.type = type || 'square'; o.frequency.setValueAtTime(f, t);
        if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
        g.gain.setValueAtTime(v || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.03);
      } catch (e) {}
    }
    function sfx(n) {
      if (n === 'jump') tone(420, 0.09, 'square', 0.025, 260);
      else if (n === 'die') { tone(200, 0.35, 'sawtooth', 0.09, -150); tone(90, 0.4, 'square', 0.08, -50, 0.02); }
      else if (n === 'win') [523, 659, 784, 1046, 1319].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.06, 0, i * 0.11); });
      else if (n === 'click') tone(520, 0.05, 'square', 0.03, 0);
      else if (n === 'pad') tone(300, 0.2, 'square', 0.04, 500);
      else if (n === 'portal') tone(250, 0.3, 'sine', 0.06, 400);
    }
    function musicStep(idx) {
      var n = curN, rnd = music || (music = mulberry32(n * 31 + 5)), root = 55 * Math.pow(2, (n * 5 % 12) / 12), scale = [0, 3, 5, 7, 10, 12, 15];
      var step = idx & 15, hard = n > 40;
      if (step % 4 === 0) tone(110, 0.14, 'sine', 0.12, -70);
      if (step === 4 || step === 12) tone(220, 0.08, 'triangle', 0.04, -60);
      if (step % 2 === 1) tone(6000, 0.03, 'square', 0.006, 0);
      var bn = [0, 0, 7, 0, 5, 0, 7, 3][(step >> 1) & 7] + (((idx >> 4) % 4) === 3 ? 5 : 0);
      if (step % 2 === 0) tone(root * Math.pow(2, bn / 12), 0.18, 'sawtooth', 0.035, 0);
      if (hard || n > 12) { if (step % 2 === 1 || hard) tone(root * 4 * Math.pow(2, scale[(idx * 3 + (idx >> 3)) % 7] / 12), 0.1, 'square', 0.02, 0); }
    }
    function toggleMute() { muted = !muted; lsSet(K_MUTE, muted); bMute.textContent = muted ? '🔇' : '🔊'; if (!muted) { initAudio(); sfx('click'); } }
    function toggleFS() {
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
        else { (root.requestFullscreen || root.webkitRequestFullscreen).call(root); }
      } catch (e) {}
    }

    /* ---------- save (auto) ---------- */
    function totalPct() { var t = 0; for (var i = 1; i <= MAX_LEVEL; i++) t += prog.best[i] || 0; return t; }
    function doneCount() { var c = 0; for (var i = 1; i <= MAX_LEVEL; i++) if ((prog.best[i] || 0) >= 100) c++; return c; }
    function saveAll() { var tp = totalPct(); if (tp > hs) hs = tp; lsSet(K_PROG, prog); lsSet(K_HS, hs); lsSet(K_PT, Math.floor(totalPlay)); }
    function unlocked(n) { return n === 1 || prog.unlockAll || (prog.best[n - 1] || 0) >= 100; }
    function recordPct(p) { if (p > (prog.best[curN] || 0)) prog.best[curN] = p; }

    /* ---------- overlay UI ---------- */
    function showOv(html) { ov.innerHTML = html; ov.style.display = 'flex'; ov.scrollTop = 0; }
    function hideOv() { ov.style.display = 'none'; ov.innerHTML = ''; }
    var howtoBack = null;
    function openHowTo(back) {
      howtoBack = back;
      showOv('<div class="cr-card cr-keys"><div class="cr-title">HOW TO PLAY</div><div style="font-size:14px;line-height:1.75">' +
        '🎯 Your cube runs by itself — time your taps to dodge spikes and reach <b>100%</b>.<br>' +
        '⬆ <b>Jump / Fly / Flip:</b> <b>Space</b>, <b>↑</b>, <b>W</b>, <b>click</b> or <b>tap</b> (hold to keep jumping)<br>' +
        '🟥 <b>Cube</b> jumps • 🚀 <b>Ship</b> flies up while held • ⚪ <b>Ball</b> flips gravity on tap • ▶ <b>Wave</b> zig-zags up/down<br>' +
        '🟡 <b>Pads</b> launch you automatically • ⚫ <b>Orbs</b>: tap in mid-air while touching one for an extra jump • portals change mode / gravity<br>' +
        '💾 Progress is saved automatically. Beat a level to unlock the next one. 100 levels, harder every time!<br>' +
        '<b>R</b> restart • <b>P</b>/<b>Esc</b> pause • <b>M</b> mute • ⛶ fullscreen</div>' +
        '<div style="text-align:center;margin-top:8px"><button class="cr-btn" data-act="howto-close">Let\'s go!</button></div></div>');
    }
    function showMenu() {
      setMode('menu'); L = null;
      var h = '<div class="cr-card"><div class="cr-title">CUBE RUSH 100</div><div class="cr-sub">✅ ' + doneCount() + '/100 complete • ⭐ ' + totalPct() + ' total % • ⏱ ' + fmtTime(totalPlay) + ' played • auto-saved</div><div class="cr-grid">';
      for (var n = 1; n <= MAX_LEVEL; n++) {
        var b = prog.best[n] || 0, d = diffInfo(n), ok = unlocked(n);
        h += '<button class="cr-lv' + (b >= 100 ? ' done' : '') + (ok ? '' : ' lock') + '" style="border-color:' + d.color + '" data-act="lv" data-n="' + n + '" title="' + levelName(n) + ' • ' + d.name + '">' + (ok ? n : '🔒') + '<small>' + (ok ? b + '%' : d.name) + '</small></button>';
      }
      var nxt = 1; for (var q = 1; q <= MAX_LEVEL; q++) { if (unlocked(q) && (prog.best[q] || 0) < 100) { nxt = q; break; } nxt = q; }
      showOv(h + '</div><div style="text-align:center;margin-top:8px"><button class="cr-btn gold" data-act="lv" data-n="' + nxt + '">▶ Continue (Level ' + nxt + ')</button><button class="cr-btn alt" data-act="unlock">' + (prog.unlockAll ? '🔓 Unlock all: ON' : '🔒 Unlock all: OFF') + '</button><button class="cr-btn alt" data-act="howto">How to Play</button></div></div>');
    }
    function showPause() {
      setMode('paused');
      showOv('<div class="cr-card" style="max-width:380px;text-align:center"><div class="cr-title">PAUSED</div><div class="cr-sub">Level ' + curN + ' • ' + levelName(curN) + ' • Best ' + (prog.best[curN] || 0) + '%</div><button class="cr-btn" data-act="resume">▶ Resume</button><br><button class="cr-btn gold" data-act="restart">↻ Restart</button><br><button class="cr-btn alt" data-act="howto">How to Play</button><br><button class="cr-btn red" data-act="menu">☰ Level Select</button></div>');
    }
    function showWin() {
      setMode('win'); var d = diffInfo(curN);
      showOv('<div class="cr-card" style="max-width:520px;text-align:center"><div class="cr-title">LEVEL ' + curN + ' COMPLETE!</div><div class="cr-sub" style="color:' + d.color + '">' + levelName(curN) + ' • ' + d.name + '</div>' +
        '<div style="font-size:42px;font-weight:900;color:#4ade80">100%</div><div style="margin:6px 0 10px">Attempts: <b>' + (prog.att[curN] || 0) + '</b>' + (curN < MAX_LEVEL ? '' : '<br>🏆 You beat all 100 levels!') + '</div>' +
        (curN < MAX_LEVEL ? '<button class="cr-btn gold" data-act="next">▶ Next Level</button>' : '') + '<button class="cr-btn" data-act="restart">↻ Replay</button><button class="cr-btn alt" data-act="menu">☰ Levels</button></div>');
    }
    ov.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    ov.addEventListener('click', function (e) {
      initAudio();
      var t = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (!t) return;
      var a = t.getAttribute('data-act'); sfx('click');
      switch (a) {
        case 'howto': openHowTo(mode === 'paused' ? showPause : showMenu); break;
        case 'howto-close': (howtoBack || showMenu)(); break;
        case 'lv': var n = parseInt(t.getAttribute('data-n'), 10); if (unlocked(n)) startLevel(n); break;
        case 'unlock': prog.unlockAll = !prog.unlockAll; saveAll(); showMenu(); break;
        case 'resume': resumeGame(); break;
        case 'restart': restartLevel(); break;
        case 'next': startLevel(Math.min(MAX_LEVEL, curN + 1)); break;
        case 'menu': goMenu(); break;
      }
    });

    /* ---------- flow ---------- */
    var STEP = 1 / 120;
    function startLevel(n) {
      curN = n; L = genLevel(n, SALTS[n - 1] || 0); S = newSim();
      prog.att[n] = (prog.att[n] || 0) + 1; attempt = prog.att[n];
      acc = 0; deadT = 0; parts = []; trail = []; lastStep = -1; music = null; vis = 0; curPct = 0; bannerT = 2.6;
      camX = -4; rows = 11.5; camY = -2.2;
      hideOv(); setMode('play'); saveAll();
    }
    function respawn() {
      S = newSim(); prog.att[curN] = (prog.att[curN] || 0) + 1; attempt = prog.att[curN];
      acc = 0; trail = []; lastStep = -1; vis = 0; curPct = 0; setMode('play');
    }
    function restartLevel() { if (!L) return; if (mode === 'play' || mode === 'dead') recordPct(curPct); startLevel(curN); }
    function pauseGame() { if (mode === 'play' || mode === 'dead') { recordPct(curPct); saveAll(); showPause(); } }
    function resumeGame() { if (mode === 'paused') { hideOv(); acc = 0; setMode(S && S.dead ? 'dead' : 'play'); } }
    function goMenu() { if (L && (mode === 'play' || mode === 'dead' || mode === 'paused')) recordPct(curPct); saveAll(); showMenu(); }
    function boom(x, y, color, n) {
      for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, sp = 3 + Math.random() * 9; parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp + 2, life: 0.8 + Math.random() * 0.6, max: 1.4, size: 0.1 + Math.random() * 0.22, color: color }); }
    }
    function accent(n) { return 'hsl(' + ((n * 37) % 360) + ',90%,62%)'; }
    function onDeath() {
      recordPct(Math.min(99, curPct)); sfx('die'); shake = 0.35; deadT = 0.75; setMode('dead');
      boom(S.x, S.y, accent(curN), 34); boom(S.x, S.y, '#ffffff', 10); saveAll();
    }
    function onWin() {
      recordPct(100); curPct = 100; sfx('win'); boom(S.x, S.y + 1, '#fde047', 50); boom(S.x, S.y + 1, accent(curN), 40); saveAll();
      showWin();
    }

    /* ---------- update ---------- */
    function update(dt) {
      clock += dt;
      if (mode === 'play') {
        totalPlay += dt; saveT += dt; if (saveT > 5) { saveT = 0; saveAll(); }
        acc += dt; var n = 0, wasOg = S.og, wasMode = S.mode, lastLastPad = S.lastPad;
        while (acc >= STEP && n < 14) { stepSim(L, S, held, STEP); acc -= STEP; n++; if (S.dead || S.done) break; }
        if (S.lastPad !== lastLastPad) sfx('pad');
        if (S.mode !== wasMode) sfx('portal');
        if (S.mode === 0 && wasOg && !S.og && S.vy * S.grav > 0 && held) sfx('jump');
        var idx = Math.floor(S.x); if (idx - lastStep > 4) lastStep = idx - 1;
        while (lastStep < idx) { lastStep++; musicStep(lastStep); }
        curPct = clamp(Math.floor(S.x / L.len * 100), 0, 100);
        if (S.mode === 0) { if (!S.og) vis += dt * 5.9 * S.grav; else vis = Math.round(vis / 1.5708) * 1.5708; }
        trail.push({ x: S.x, y: S.y, t: S.mode === 3 ? 0.5 : 0.28 });
        if (S.dead) onDeath(); else if (S.done) onWin();
      } else if (mode === 'dead') { deadT -= dt; if (deadT <= 0) respawn(); }
      for (var i = trail.length - 1; i >= 0; i--) { trail[i].t -= dt; if (trail[i].t <= 0) trail.splice(0, i + 1); }
      for (var j = parts.length - 1; j >= 0; j--) { var q = parts[j]; q.life -= dt; if (q.life <= 0) { parts.splice(j, 1); continue; } q.vy -= 22 * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
      if (shake > 0) shake -= dt; if (bannerT > 0) bannerT -= dt;
      if (L && S) {
        var ce = secCeil(L, S.x + 5), targetRows = ce < 1e8 ? ce + 2.6 : 11.5;
        rows += (targetRows - rows) * Math.min(1, dt * 3);
        var targetY = ce < 1e8 ? -1.3 : Math.max(-2.2, S.y - rows * 0.5);
        camY += (targetY - camY) * Math.min(1, dt * 5);
        camX = S.x - (W / H * rows) * 0.3;
      } else camX += dt * 6;
    }

    /* ---------- render ---------- */
    function resize() {
      W = root.clientWidth || container.clientWidth || window.innerWidth || 800; H = root.clientHeight || container.clientHeight || window.innerHeight || 500;
      dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr);
    }
    function onResize() { resize(); clearTimeout(fsTimer); fsTimer = setTimeout(resize, 120); }
    function render() {
      var n = L ? curN : 1, hue = (n * 37) % 360, sc = H / rows, ac = accent(n), shx = shake > 0 ? (Math.random() - 0.5) * 12 * shake : 0, shy = shake > 0 ? (Math.random() - 0.5) * 12 * shake : 0;
      function X(x) { return (x - camX) * sc + shx; } function Y(y) { return H - (y - camY) * sc + shy; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, 'hsl(' + hue + ',65%,10%)'); bg.addColorStop(1, 'hsl(' + ((hue + 40) % 360) + ',70%,26%)');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'hsla(' + hue + ',80%,60%,.07)';
      for (var i = 0; i < 12; i++) { var bw = 1.5 + (i % 4), bx = (((i * 9.7 - camX * 0.25) % 30) + 30) % 30 - 3; ctx.fillRect(bx * sc, H - (4 + (i * 3.1) % 6) * sc, bw * sc, 12 * sc); }
      var viewB = W / sc + 2;
      if (!L) {
        var gy = H * 0.72; ctx.fillStyle = '#0b1030'; ctx.fillRect(0, gy, W, H - gy); ctx.strokeStyle = ac; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        var cx = ((clock * 160) % (W + 120)) - 60, jy = Math.abs(Math.sin(clock * 3)) * 70; ctx.save(); ctx.translate(cx, gy - 22 - jy); ctx.rotate(clock * 3); ctx.fillStyle = '#facc15'; ctx.fillRect(-20, -20, 40, 40); ctx.restore();
        return;
      }
      // ground (with pits)
      var gy0 = Y(0), x0 = camX - 1, x1 = camX + viewB, segA = x0, k;
      ctx.fillStyle = 'hsl(' + hue + ',50%,9%)'; ctx.strokeStyle = ac; ctx.lineWidth = 3;
      var pl = L.pits.filter(function (p) { return p.b > x0 && p.a < x1; }).sort(function (a, b) { return a.a - b.a; });
      for (k = 0; k <= pl.length; k++) {
        var segB = k < pl.length ? pl[k].a : x1; if (segB > segA) { ctx.fillRect(X(segA), gy0, (segB - segA) * sc, H); ctx.beginPath(); ctx.moveTo(X(segA), gy0); ctx.lineTo(X(segB), gy0); ctx.stroke(); }
        if (k < pl.length) segA = pl[k].b;
      }
      // ceilings
      L.secs.forEach(function (sec) {
        if (sec.x1 < x0 || sec.x0 > x1) return; var ax = Math.max(sec.x0, x0), bx2 = Math.min(sec.x1, x1), cy = Y(sec.ceil);
        ctx.fillStyle = 'hsl(' + hue + ',50%,9%)'; ctx.fillRect(X(ax), 0, (bx2 - ax) * sc, cy); ctx.beginPath(); ctx.moveTo(X(ax), cy); ctx.lineTo(X(bx2), cy); ctx.stroke();
      });
      // objects
      for (k = 0; k < L.objs.length; k++) {
        var o = L.objs[k], ow = o.w || 1; if (o.x + ow < x0 || o.x > x1) continue;
        if (o.t === T_BLOCK) {
          ctx.fillStyle = 'hsl(' + hue + ',55%,14%)'; ctx.fillRect(X(o.x), Y(o.y + o.h), o.w * sc, o.h * sc);
          ctx.strokeStyle = ac; ctx.lineWidth = 2; ctx.strokeRect(X(o.x) + 1, Y(o.y + o.h) + 1, o.w * sc - 2, o.h * sc - 2);
          ctx.fillStyle = 'hsla(' + hue + ',90%,60%,.12)'; for (var gx = 0; gx < o.w; gx++) for (var gz = 0; gz < o.h; gz++) ctx.fillRect(X(o.x + gx) + 4, Y(o.y + gz + 1) + 4, sc - 8, sc - 8);
        } else if (o.t === T_SPIKE) {
          var base = Y(o.y), tip = Y(o.y + o.d * 0.9); ctx.fillStyle = '#12061f'; ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(X(o.x) + 1, base); ctx.lineTo(X(o.x + 1) - 1, base); ctx.lineTo(X(o.x + 0.5), tip); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (o.t === T_PAD) {
          ctx.fillStyle = '#facc15'; ctx.fillRect(X(o.x + 0.1), o.d === 1 ? Y(o.y + 0.28) : Y(o.y), 0.8 * sc, 0.28 * sc);
        } else if (o.t === T_ORB) {
          var pr = 0.45 + Math.sin(clock * 6) * 0.04; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X(o.x), Y(o.y), pr * sc, 0, 7); ctx.stroke();
          ctx.fillStyle = 'rgba(253,224,71,.35)'; ctx.fill(); ctx.beginPath(); ctx.arc(X(o.x), Y(o.y), 0.17 * sc, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
        } else if (o.t === T_MPORT || o.t === T_GPORT) {
          var pc = o.t === T_GPORT ? (o.g === -1 ? '#38bdf8' : '#fde047') : ['#4ade80', '#f472b6', '#fb923c', '#22d3ee'][o.m];
          ctx.strokeStyle = pc; ctx.lineWidth = 4; ctx.fillStyle = pc; ctx.globalAlpha = 0.28; ctx.fillRect(X(o.x) - 0.1 * sc, Y(o.h), 0.8 * sc, o.h * sc); ctx.globalAlpha = 1; ctx.strokeRect(X(o.x) - 0.1 * sc, Y(o.h), 0.8 * sc, o.h * sc);
        }
      }
      // finish line
      var fx = X(L.len); ctx.fillStyle = '#fff'; for (k = 0; k < 24; k++) if (k % 2 === 0) ctx.fillRect(fx, Y(k * 0.5 + 0.5), 0.5 * sc, 0.5 * sc); else ctx.fillRect(fx + 0.5 * sc, Y(k * 0.5 + 0.5), 0.5 * sc, 0.5 * sc);
      // trail
      if (S && mode === 'play') {
        for (k = 0; k < trail.length; k++) { var tr = trail[k]; ctx.globalAlpha = clamp(tr.t * 2, 0, 0.5); ctx.fillStyle = S.mode === 3 ? '#67e8f9' : ac; var ts = S.mode === 3 ? 0.22 : 0.3; ctx.fillRect(X(tr.x) - ts * sc / 2, Y(tr.y) - ts * sc / 2, ts * sc, ts * sc); }
        ctx.globalAlpha = 1;
      }
      // player
      if (S && mode !== 'dead' && mode !== 'win') {
        var px = X(S.x), py = Y(S.y), sz = 0.9 * sc; ctx.save(); ctx.translate(px, py);
        if (S.mode === 0) {
          ctx.rotate(vis); var cg = ctx.createLinearGradient(-sz / 2, -sz / 2, sz / 2, sz / 2); cg.addColorStop(0, '#fef08a'); cg.addColorStop(1, '#f59e0b');
          ctx.fillStyle = cg; ctx.fillRect(-sz / 2, -sz / 2, sz, sz); ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3; ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
          var fl = S.grav === -1 ? -1 : 1; ctx.fillStyle = '#fff'; ctx.fillRect(-sz * 0.3, -sz * 0.28 * fl - sz * 0.1, sz * 0.22, sz * 0.22); ctx.fillRect(sz * 0.08, -sz * 0.28 * fl - sz * 0.1, sz * 0.22, sz * 0.22);
          ctx.fillStyle = '#111'; ctx.fillRect(-sz * 0.2, -sz * 0.22 * fl - sz * 0.1, sz * 0.12, sz * 0.14); ctx.fillRect(sz * 0.18, -sz * 0.22 * fl - sz * 0.1, sz * 0.12, sz * 0.14);
          ctx.fillStyle = '#78350f'; ctx.fillRect(-sz * 0.25, sz * 0.2 * fl - sz * 0.05, sz * 0.5, sz * 0.09);
        } else if (S.mode === 1) {
          ctx.rotate(-Math.atan2(S.vy * S.grav, S.S) * 0.8 * S.grav * -1 * -1); if (S.grav === -1) ctx.scale(1, -1);
          ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.moveTo(-sz * 0.55, sz * 0.25); ctx.lineTo(sz * 0.6, 0); ctx.lineTo(-sz * 0.55, -sz * 0.25); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#831843'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.arc(sz * 0.05, -sz * 0.08, sz * 0.18, 0, 7); ctx.fill();
        } else if (S.mode === 2) {
          ctx.rotate(S.rot * -S.grav); ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(0, 0, sz * 0.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 3; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-sz * 0.5, 0); ctx.lineTo(sz * 0.5, 0); ctx.moveTo(0, -sz * 0.5); ctx.lineTo(0, sz * 0.5); ctx.stroke();
        } else {
          ctx.rotate(-Math.atan2(S.vy, S.S)); ctx.fillStyle = '#22d3ee'; ctx.beginPath(); ctx.moveTo(sz * 0.55, 0); ctx.lineTo(-sz * 0.45, sz * 0.4); ctx.lineTo(-sz * 0.2, 0); ctx.lineTo(-sz * 0.45, -sz * 0.4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#164e63'; ctx.lineWidth = 3; ctx.stroke();
        }
        ctx.restore();
      }
      for (k = 0; k < parts.length; k++) { var pt = parts[k]; ctx.globalAlpha = clamp(pt.life / pt.max, 0, 1); ctx.fillStyle = pt.color; ctx.fillRect(X(pt.x) - pt.size * sc / 2, Y(pt.y) - pt.size * sc / 2, pt.size * sc, pt.size * sc); }
      ctx.globalAlpha = 1;
      // HUD
      var u = clamp(W / 900, 0.8, 1.2), bw2 = Math.min(460, W * 0.5), bx0 = W / 2 - bw2 / 2;
      ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(bx0 - 3, 11, bw2 + 6, 16); ctx.fillStyle = ac; ctx.fillRect(bx0, 14, bw2 * curPct / 100, 10);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.fillStyle = '#fff'; ctx.font = 'bold ' + 22 * u + 'px system-ui,sans-serif';
      ctx.strokeText(curPct + '%', W / 2, 46 * u); ctx.fillText(curPct + '%', W / 2, 46 * u);
      ctx.textAlign = 'left'; ctx.font = 'bold ' + 13 * u + 'px system-ui,sans-serif'; ctx.fillStyle = '#e0f2fe';
      var info = ['Level ' + curN + ' • ' + levelName(curN), 'Best ' + (prog.best[curN] || 0) + '% • Attempt ' + attempt, 'Mode: ' + MODE_NAMES[S ? S.mode : 0] + ' • Playtime ' + fmtTime(totalPlay)];
      for (k = 0; k < 3; k++) { ctx.strokeText(info[k], 12, 18 + k * 17 * u); ctx.fillText(info[k], 12, 18 + k * 17 * u); }
      if (bannerT > 0 && mode === 'play') {
        ctx.globalAlpha = clamp(bannerT, 0, 1); ctx.textAlign = 'center'; ctx.font = 'bold ' + 40 * u + 'px Impact,system-ui,sans-serif'; ctx.fillStyle = ac; ctx.lineWidth = 6;
        ctx.strokeText(levelName(curN).toUpperCase(), W / 2, H * 0.3); ctx.fillText(levelName(curN).toUpperCase(), W / 2, H * 0.3);
        ctx.font = 'bold ' + 18 * u + 'px system-ui,sans-serif'; ctx.fillStyle = diffInfo(curN).color; ctx.strokeText(diffInfo(curN).name + ' • Attempt ' + attempt, W / 2, H * 0.3 + 38 * u); ctx.fillText(diffInfo(curN).name + ' • Attempt ' + attempt, W / 2, H * 0.3 + 38 * u); ctx.globalAlpha = 1;
      }
    }

    /* ---------- input / loop ---------- */
    function onKeyDown(e) {
      if (e.target && e.target.tagName === 'INPUT') return;
      initAudio();
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') { if (mode === 'play' || mode === 'dead') { e.preventDefault(); held = true; } return; }
      if (e.code === 'KeyR') restartLevel();
      else if (e.code === 'KeyM') toggleMute();
      else if (e.code === 'KeyP' || e.code === 'Escape') { if (mode === 'play' || mode === 'dead') pauseGame(); else if (mode === 'paused') resumeGame(); }
    }
    function onKeyUp(e) { if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') held = false; }
    function onPointerDown(e) { initAudio(); if (mode === 'play' || mode === 'dead') { held = true; e.preventDefault(); } }
    function onPointerUp() { held = false; }
    function onBlur() { held = false; if (mode === 'play') pauseGame(); }
    function onUnload() { if (L && mode === 'play') recordPct(curPct); saveAll(); }
    function frame(t) {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      if (!last) last = t;
      var dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t;
      update(dt); render();
    }
    cv.addEventListener('pointerdown', onPointerDown); cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    window.addEventListener('pointerup', onPointerUp); window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize); window.addEventListener('blur', onBlur);
    window.addEventListener('beforeunload', onUnload); document.addEventListener('fullscreenchange', onResize);
    resize(); setMode('menu'); openHowTo(showMenu);
    raf = requestAnimationFrame(frame);

    return function cleanup() {
      alive = false; cancelAnimationFrame(raf); clearTimeout(fsTimer);
      if (L && (mode === 'play' || mode === 'dead' || mode === 'paused')) recordPct(curPct);
      saveAll();
      cv.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp); window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize); window.removeEventListener('blur', onBlur);
      window.removeEventListener('beforeunload', onUnload); document.removeEventListener('fullscreenchange', onResize);
      try { if (document.fullscreenElement === root && document.exitFullscreen) document.exitFullscreen(); } catch (e) {}
      try { if (AC) AC.close(); } catch (e) {} AC = null;
      if (root.parentNode) root.parentNode.removeChild(root);
    };
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: ID,
    title: 'Cube Rush 100',
    description: 'Time your taps to dodge spikes through 100 rhythm-style levels that get harder every time.',
    category: 'Arcade',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
    controls: [
      'Space / Up / W / Click / Tap — Jump, fly or flip (hold to repeat)',
      'Reach 100% to beat a level and unlock the next',
      'P / Esc — Pause    M — Mute',
      'R Key — Restart level'
    ],
    start: startGame
  });
})();
