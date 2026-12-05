/* POOP BLAST OBBY - poop-blast-obby.js (Arcade hub game - Super Deluxe Edition) */
(function () {
  'use strict';
  var ID = 'poop-blast-obby';
  var TS = 32, ROWS = 20, GROUND = 16, VIEW_H = TS * ROWS, MIN_VIEW_W = 560;
  var K_HS = ID + '_highscore', K_PT = ID + '_playtime', K_SLOTS = ID + '_slots',
      K_LB = ID + '_leaderboard', K_NAME = ID + '_username', K_MUTE = ID + '_muted';

  var UPGS = [
    { id: 'fuel', name: 'Turbo Tank', icon: '⛽', desc: '+10 max spray fuel & faster refill', max: 8, base: 40, accent: '#22d3ee' },
    { id: 'power', name: 'Jet Nozzle', icon: '💨', desc: 'Faster, stronger & wider blast', max: 6, base: 60, accent: '#f59e0b' },
    { id: 'hearts', name: 'Golden Heart', icon: '❤️', desc: '+1 max health capacity', max: 5, base: 80, accent: '#f43f5e' },
    { id: 'speed', name: 'Rocket Boots', icon: '👟', desc: '+7% top run speed & traction', max: 6, base: 50, accent: '#a855f7' },
    { id: 'mega', name: 'Overdrive Core', icon: '🔥', desc: '+2s Mega Blast duration', max: 5, base: 70, accent: '#fb923c' }
  ];

  var SKINS = [
    { id: 'classic', name: 'Classic Swirl', cost: 0, badge: 'STARTER', c1: '#d99b66', c2: '#9a5b25', c3: '#4a2508', stroke: '#2d1404', spray1: '#92400e', spray2: '#78350f', hat: 'none', glow: null },
    { id: 'gold', name: 'Golden Nugget', cost: 120, badge: 'VIP', c1: '#fef08a', c2: '#eab308', c3: '#a16207', stroke: '#422006', spray1: '#fde047', spray2: '#f59e0b', hat: 'crown', glow: 'rgba(250,204,21,0.45)' },
    { id: 'cyber', name: 'Cyber Turd', cost: 220, badge: 'NEON', c1: '#67e8f9', c2: '#0284c7', c3: '#1e1b4b', stroke: '#082f49', spray1: '#22d3ee', spray2: '#3b82f6', hat: 'visor', glow: 'rgba(34,211,238,0.5)' },
    { id: 'ninja', name: 'Shadow Ninja', cost: 340, badge: 'STEALTH', c1: '#64748b', c2: '#334155', c3: '#0f172a', stroke: '#020617', spray1: '#a855f7', spray2: '#6366f1', hat: 'bandana', glow: 'rgba(168,85,247,0.4)' },
    { id: 'magma', name: 'Magma Core', cost: 480, badge: 'INFERNO', c1: '#fdba74', c2: '#ea580c', c3: '#7f1d1d', stroke: '#450a0a', spray1: '#fb923c', spray2: '#ef4444', hat: 'horns', glow: 'rgba(249,115,22,0.55)' },
    { id: 'rainbow', name: 'Prism Unicorn', cost: 750, badge: 'MYTHIC', c1: '#f472b6', c2: '#a855f7', c3: '#38bdf8', stroke: '#3b0764', spray1: '#f472b6', spray2: '#34d399', hat: 'horn', glow: 'rgba(244,114,182,0.55)' }
  ];

  var PAL = [
    { name: 'SUNNY MEADOW', s1: '#0369a1', s2: '#38bdf8', s3: '#fef08a', hill0: '#0f766e', hill1: '#15803d', hill2: '#22c55e', dirt: '#78350f', dirt2: '#451a03', grass: '#4ade80', grass2: '#16a34a', sun: '#fef08a', glow: 'rgba(254,240,138,0.55)', dark: 0.0, accent: '#38bdf8' },
    { name: 'SUNSET CANYON', s1: '#4c1d95', s2: '#ea580c', s3: '#fde047', hill0: '#581c87', hill1: '#9a3412', hill2: '#d97706', dirt: '#57280e', dirt2: '#291205', grass: '#fbbf24', grass2: '#d97706', sun: '#fed7aa', glow: 'rgba(251,146,60,0.6)', dark: 0.14, accent: '#fb923c' },
    { name: 'NEON NIGHTS', s1: '#050814', s2: '#1e1b4b', s3: '#4c1d95', hill0: '#0f172a', hill1: '#1e1b4b', hill2: '#312e81', dirt: '#1e1b4b', dirt2: '#090d16', grass: '#22d3ee', grass2: '#0284c7', sun: '#e0f2fe', glow: 'rgba(34,211,238,0.5)', dark: 0.42, accent: '#22d3ee' },
    { name: 'FROST PEAKS', s1: '#0c4a6e', s2: '#7dd3fc', s3: '#f8fafc', hill0: '#334155', hill1: '#475569', hill2: '#94a3b8', dirt: '#334155', dirt2: '#1e293b', grass: '#f8fafc', grass2: '#bae6fd', sun: '#ffffff', glow: 'rgba(224,242,254,0.65)', dark: 0.08, accent: '#7dd3fc' },
    { name: 'MAGMA CORE', s1: '#090202', s2: '#450a0a', s3: '#c2410c', hill0: '#1c0505', hill1: '#450a0a', hill2: '#7f1d1d', dirt: '#1c1917', dirt2: '#0c0a09', grass: '#f97316', grass2: '#b91c1c', sun: '#fb923c', glow: 'rgba(249,115,22,0.6)', dark: 0.48, accent: '#f97316' }
  ];

  /* ---------- helpers ---------- */
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmtTime(sec) { sec = Math.floor(sec || 0); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h > 0 ? h + 'h ' + m + 'm' : m + 'm ' + (s < 10 ? '0' : '') + s + 's'; }
  function overlap(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function num(v, min, max, d) { v = Number(v); if (!isFinite(v)) return d; return Math.max(min, Math.min(max, Math.floor(v))); }
  function upCost(d, lvl) { return Math.round(d.base * Math.pow(1.55, lvl)); }
  function getSkin(id) {
    for (var i = 0; i < SKINS.length; i++) if (SKINS[i].id === id) return SKINS[i];
    return SKINS[0];
  }

  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ---------- save data ---------- */
  function newSlot() {
    return {
      created: Date.now(), stage: 1, coins: 0, score: 0, deaths: 0, kills: 0, cleared: 0, playtime: 0,
      upg: { fuel: 0, power: 0, hearts: 0, speed: 0, mega: 0 },
      skin: 'classic', unlockedSkins: ['classic']
    };
  }
  function cleanSlot(o) {
    if (!o || typeof o !== 'object') return null;
    var s = newSlot();
    s.created = num(o.created, 0, 9e15, Date.now()); s.stage = num(o.stage, 1, 9999, 1);
    s.coins = num(o.coins, 0, 1e12, 0); s.score = num(o.score, 0, 1e12, 0);
    s.deaths = num(o.deaths, 0, 1e9, 0); s.kills = num(o.kills, 0, 1e9, 0);
    s.cleared = num(o.cleared, 0, 1e9, 0); s.playtime = num(o.playtime, 0, 1e10, 0);
    var u = o.upg || {};
    UPGS.forEach(function (d) { s.upg[d.id] = num(u[d.id], 0, d.max, 0); });
    var validIds = SKINS.map(function (sk) { return sk.id; });
    var ul = Array.isArray(o.unlockedSkins) ? o.unlockedSkins.filter(function (id) { return validIds.indexOf(id) >= 0; }) : ['classic'];
    if (ul.indexOf('classic') < 0) ul.unshift('classic');
    s.unlockedSkins = ul;
    s.skin = (typeof o.skin === 'string' && ul.indexOf(o.skin) >= 0) ? o.skin : 'classic';
    return s;
  }
  function loadSlots() {
    var a = lsGet(K_SLOTS, []), out = [null, null, null];
    if (Array.isArray(a)) for (var i = 0; i < 3; i++) out[i] = cleanSlot(a[i]);
    return out;
  }
  function getLB() {
    var a = lsGet(K_LB, []);
    return Array.isArray(a) ? a.filter(function (e) { return e && typeof e.name === 'string' && isFinite(e.score); }) : [];
  }
  function submitLB(name, score, stage) {
    if (!name || score <= 0) return;
    var a = getLB(), f = null;
    a.forEach(function (e) { if (e.name.toLowerCase() === name.toLowerCase()) f = e; });
    if (f) { if (score > f.score) { f.score = score; f.stage = stage; f.date = Date.now(); } }
    else a.push({ name: name, score: score, stage: stage, date: Date.now() });
    a.sort(function (x, y) { return y.score - x.score; });
    lsSet(K_LB, a.slice(0, 10));
  }

  /* ---------- character sprites with skins ---------- */
  function drawPoop(g, cx, by, s, face, blink, sqX, sqY, spraying, skinId, clockVal) {
    var sk = getSkin(skinId || 'classic');
    var t = clockVal || 0;
    g.save();
    g.translate(cx, by);
    g.scale(s * face * (sqX || 1), s * (sqY || 1));

    // Ground drop shadow
    g.fillStyle = 'rgba(0,0,0,0.28)';
    g.beginPath();
    g.ellipse(0, 1, 14, 4, 0, 0, Math.PI * 2);
    g.fill();

    // Rich 3D shaded gradient (animated hue shift for rainbow skin)
    var gr = g.createLinearGradient(-12, -38, 12, 0);
    if (sk.id === 'rainbow') {
      var h0 = Math.floor((t * 140) % 360);
      gr.addColorStop(0, 'hsl(' + h0 + ', 92%, 70%)');
      gr.addColorStop(0.5, 'hsl(' + ((h0 + 110) % 360) + ', 88%, 55%)');
      gr.addColorStop(1, 'hsl(' + ((h0 + 220) % 360) + ', 85%, 42%)');
    } else {
      gr.addColorStop(0, sk.c1);
      gr.addColorStop(0.45, sk.c2);
      gr.addColorStop(1, sk.c3);
    }

    g.fillStyle = gr;
    g.strokeStyle = sk.stroke;
    g.lineWidth = 1.8;
    g.lineJoin = 'round';

    function tier(y, rx, ry) {
      g.beginPath();
      g.ellipse(0, y, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.save();
      g.strokeStyle = 'rgba(255,255,255,0.34)';
      g.lineWidth = 1.2;
      g.beginPath();
      g.ellipse(-1, y - 1, rx * 0.78, ry * 0.65, -0.1, Math.PI * 1.1, Math.PI * 1.85);
      g.stroke();
      g.restore();
    }

    tier(-8, 14.5, 8.2);
    tier(-18, 11.2, 7.2);
    tier(-26.5, 7.8, 5.6);

    // Swirl tip
    g.beginPath();
    g.moveTo(-4.5, -29.5);
    g.quadraticCurveTo(1.5, -42, 7, -31.5);
    g.quadraticCurveTo(2.5, -31.5, -1, -28.5);
    g.closePath();
    g.fill();
    g.stroke();

    // Glossy specular highlight
    g.fillStyle = 'rgba(255,255,255,0.4)';
    g.beginPath();
    g.ellipse(-7.5, -20, 2.3, 4.8, -0.45, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(-9.5, -9, 1.8, 3.2, -0.35, 0, Math.PI * 2);
    g.fill();

    // Skin Headgear / Accessories
    if (sk.hat === 'crown') {
      g.fillStyle = '#fde047'; g.strokeStyle = '#78350f'; g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(-7, -31); g.lineTo(-8, -39); g.lineTo(-3, -35); g.lineTo(0, -41); g.lineTo(3, -35); g.lineTo(8, -39); g.lineTo(7, -31);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ef4444'; g.beginPath(); g.arc(0, -34, 1.5, 0, Math.PI * 2); g.fill();
    } else if (sk.hat === 'bandana') {
      g.fillStyle = '#ef4444'; g.strokeStyle = '#450a0a'; g.lineWidth = 1.3;
      g.fillRect(-10.5, -22.5, 21, 3.6); g.strokeRect(-10.5, -22.5, 21, 3.6);
      g.beginPath(); g.moveTo(-10, -21); g.lineTo(-16, -24 + Math.sin(t * 14) * 2); g.lineTo(-14, -18); g.closePath(); g.fill();
    } else if (sk.hat === 'horns') {
      g.fillStyle = '#fef08a'; g.strokeStyle = '#7f1d1d'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(-6, -29); g.quadraticCurveTo(-13, -36, -9, -41); g.quadraticCurveTo(-5, -35, -3, -30); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(6, -29); g.quadraticCurveTo(13, -36, 9, -41); g.quadraticCurveTo(5, -35, 3, -30); g.fill(); g.stroke();
    } else if (sk.hat === 'horn') {
      var hg = g.createLinearGradient(0, -45, 0, -29);
      hg.addColorStop(0, '#fde047'); hg.addColorStop(1, '#f472b6');
      g.fillStyle = hg; g.strokeStyle = '#4c1d95'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(-3.5, -30); g.lineTo(1.5, -45); g.lineTo(4.5, -30); g.closePath(); g.fill(); g.stroke();
    }

    // Expressive eyes (or Cyber Visor)
    if (sk.hat === 'visor') {
      g.fillStyle = '#0f172a'; g.strokeStyle = '#22d3ee'; g.lineWidth = 1.5;
      rrect(g, -9.5, -20.5, 19.5, 6.8, 3); g.fill(); g.stroke();
      g.fillStyle = '#22d3ee';
      g.fillRect(-5, -18.2, 12, 2.2);
    } else {
      [-4.3, 4.3].forEach(function (ex) {
        if (blink) {
          g.strokeStyle = '#1f1208';
          g.lineWidth = 1.8;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(ex - 3, -17);
          g.lineTo(ex + 3, -17);
          g.stroke();
          return;
        }
        g.fillStyle = sk.id === 'magma' ? '#fef08a' : '#ffffff';
        g.beginPath();
        g.arc(ex, -17, 3.9, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = sk.stroke;
        g.lineWidth = 1;
        g.stroke();

        g.fillStyle = sk.id === 'magma' ? '#dc2626' : '#0f172a';
        g.beginPath();
        g.arc(ex + 1.3, -16.7, 2.0, 0, Math.PI * 2);
        g.fill();

        g.fillStyle = '#ffffff';
        g.beginPath();
        g.arc(ex + 0.6, -17.6, 0.85, 0, Math.PI * 2);
        g.fill();
      });
    }

    if (spraying && sk.hat !== 'visor') {
      g.strokeStyle = sk.stroke;
      g.lineWidth = 1.6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-7.5, -21.5); g.lineTo(-1.8, -19.8);
      g.moveTo(7.5, -21.5); g.lineTo(1.8, -19.8);
      g.stroke();
    }

    // Mouth
    g.strokeStyle = sk.stroke;
    g.lineWidth = 1.6;
    g.lineCap = 'round';
    if (spraying) {
      g.fillStyle = '#7f1d1d';
      g.beginPath();
      g.ellipse(0.8, -12.8, 2.8, 2.2, 0, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    } else {
      g.beginPath();
      g.arc(0.6, -13.8, 3.5, 0.12 * Math.PI, 0.88 * Math.PI);
      g.stroke();
    }

    // Rosy cheeks
    g.fillStyle = sk.id === 'cyber' ? 'rgba(34,211,238,0.5)' : 'rgba(251, 113, 133, 0.55)';
    g.beginPath();
    g.ellipse(-8.4, -13.2, 2.4, 1.5, 0, 0, Math.PI * 2);
    g.ellipse(8.8, -13.2, 2.4, 1.5, 0, 0, Math.PI * 2);
    g.fill();

    g.restore();
  }

  function createSkinThumb(skinId) {
    var c = document.createElement('canvas'); c.width = 96; c.height = 96;
    var g = c.getContext('2d');
    var sk = getSkin(skinId);
    var bg = g.createRadialGradient(48, 48, 8, 48, 48, 48);
    bg.addColorStop(0, 'rgba(255,255,255,0.16)');
    bg.addColorStop(1, 'rgba(15,23,42,0.5)');
    g.fillStyle = bg; g.fillRect(0, 0, 96, 96);
    if (sk.glow) {
      var gl = g.createRadialGradient(48, 52, 4, 48, 52, 40);
      gl.addColorStop(0, sk.glow); gl.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gl; g.fillRect(0, 0, 96, 96);
    }
    drawPoop(g, 48, 82, 1.85, 1, false, 1, 1, false, skinId, 1.2);
    return c.toDataURL('image/png');
  }

  function createGameIcon() {
    var c = document.createElement('canvas'); c.width = 512; c.height = 512;
    var g = c.getContext('2d');
    var sky = g.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, '#0284c7');
    sky.addColorStop(0.55, '#38bdf8');
    sky.addColorStop(1, '#fef08a');
    g.fillStyle = sky; g.fillRect(0, 0, 512, 512);

    g.save();
    g.translate(310, 310);
    g.fillStyle = 'rgba(255,255,255,0.14)';
    for (var r = 0; r < 12; r++) {
      g.rotate(Math.PI / 6);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(-28, -420); g.lineTo(28, -420); g.closePath(); g.fill();
    }
    g.restore();

    g.fillStyle = '#15803d';
    g.beginPath(); g.moveTo(0, 410); g.quadraticCurveTo(140, 270, 290, 410); g.quadraticCurveTo(410, 290, 512, 410); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
    g.fillStyle = '#22c55e';
    g.beginPath(); g.moveTo(0, 430); g.quadraticCurveTo(180, 320, 350, 430); g.quadraticCurveTo(440, 360, 512, 430); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();

    g.fillStyle = '#78350f'; g.fillRect(0, 444, 512, 68);
    g.fillStyle = '#4ade80'; g.fillRect(0, 432, 512, 16);

    for (var i = 0; i < 12; i++) {
      var alpha = 0.9 - i * 0.065;
      g.fillStyle = i % 2 === 0 ? 'rgba(133, 77, 14,' + alpha + ')' : 'rgba(250, 204, 21,' + (alpha * 0.7) + ')';
      g.beginPath();
      g.arc(220 - i * 21, 338 + Math.sin(i * 1.1) * 18, 28 - i * 1.7, 0, Math.PI * 2);
      g.fill();
    }

    var glow = g.createRadialGradient(305, 310, 12, 305, 310, 195);
    glow.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
    glow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    g.fillStyle = glow; g.fillRect(100, 110, 400, 400);

    drawPoop(g, 305, 432, 8.8, 1, false, 1.04, 0.96, true, 'classic', 0);

    g.fillStyle = '#fef08a';
    [[85, 135], [145, 78], [448, 215], [65, 245], [430, 115]].forEach(function (p) {
      g.beginPath();
      for (var k = 0; k < 8; k++) {
        var rad = k % 2 ? 6 : 19, ang = k * Math.PI / 4;
        g.lineTo(p[0] + Math.cos(ang) * rad, p[1] + Math.sin(ang) * rad);
      }
      g.closePath(); g.fill();
    });

    g.font = '900 62px "Arial Black", Impact, sans-serif';
    g.textAlign = 'center';
    g.lineWidth = 14; g.strokeStyle = '#2d1404'; g.strokeText('POOP BLAST', 256, 86);
    g.lineWidth = 6; g.strokeStyle = '#b45309'; g.strokeText('POOP BLAST', 256, 86);
    var tGrad = g.createLinearGradient(0, 36, 0, 92);
    tGrad.addColorStop(0, '#fef9c3'); tGrad.addColorStop(1, '#facc15');
    g.fillStyle = tGrad; g.fillText('POOP BLAST', 256, 86);
    return c.toDataURL('image/png');
  }

  /* ---------- level generation with interactive obstacles ---------- */
  function buildLevel(stage) {
    var rnd = mulberry32(stage * 7919 + 101), boss = stage % 5 === 0, st = Math.min(stage, 15);
    var len = 145 + st * 15, arena = boss ? 34 : 0, cols = len + arena + 16;
    var grid = []; for (var i = 0; i < cols; i++) grid.push(new Uint8Array(ROWS));
    var L = {
      stage: stage, cols: cols, grid: grid,
      enemies: [], coins: [], pickups: [], cps: [], hints: [], decor: [],
      springs: [], fans: [], crates: [], movers: [], crumble: [], torches: [],
      boss: boss, bossE: null, flag: null, arenaX0: 0, arenaX1: 0
    };
    function R(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    function ground(a, b) {
      for (var c = a; c < b && c < cols; c++) {
        for (var r = GROUND; r < ROWS; r++) grid[c][r] = 1;
        if (rnd() < 0.35) L.decor.push({ x: c * TS + R(4, 24), y: GROUND * TS, type: R(0, 2), s: 0.7 + rnd() * 0.5 });
      }
    }
    function plat(a, b, r) { for (var c = a; c < b && c < cols; c++) grid[c][r] = 2; }
    function coin(x, y) { L.coins.push({ x: x, y: y, sx: x, got: false }); }
    function coinRow(c0, n) { for (var k = 0; k < n; k++) coin((c0 + k) * TS + 16, GROUND * TS - 44); }
    function coinArc(c0, w) { var n = Math.max(3, w); for (var k = 0; k < n; k++) { var f = k / (n - 1); coin((c0 + f * w) * TS, GROUND * TS - 50 - Math.sin(f * Math.PI) * 90); } }
    function pickup(cx, row) { var q = rnd(), t = q < 0.3 ? 'heart' : q < 0.55 ? 'shield' : q < 0.75 ? 'magnet' : 'mega'; L.pickups.push({ type: t, x: cx * TS + 16, y: row * TS - 20, sx: cx * TS, got: false }); }
    function addSpring(cx, row) { L.springs.push({ x: cx * TS + 3, y: row * TS - 14, w: 26, h: 14, anim: 0 }); }
    function addFan(cx, row, heightPx) { L.fans.push({ x: cx * TS + 2, y: row * TS - 12, w: 28, h: 12, reach: heightPx || 190 }); }
    function addCrate(cx, row) { L.crates.push({ x: cx * TS + 2, y: row * TS - 28, w: 28, h: 28, broken: false, coins: R(2, 4) }); }
    function addCrumble(c0, w, row) {
      for (var k = 0; k < w; k++) {
        L.crumble.push({ x: (c0 + k) * TS, y: row * TS, w: TS, h: 14, state: 'idle', timer: 0, respawn: 0 });
      }
    }
    function addMover(cx, row, dx, dy, spd) {
      L.movers.push({ sx: cx * TS, sy: row * TS, x: cx * TS, y: row * TS, w: TS * 2.5, h: 14, dx: dx, dy: dy, spd: spd, vx: 0, vy: 0, ph: rnd() * 6.28 });
    }

    var types = ['blob']; if (stage >= 2) types.push('fly'); if (stage >= 3) types.push('spiky'); if (stage >= 4) types.push('jumper');
    var DEF = { blob: [28, 24, 1], spiky: [30, 26, 2], fly: [28, 22, 1], jumper: [28, 28, 2], boss: [64, 60, 14 + stage] };
    function enemy(type, cx, y) {
      var d = DEF[type], w = d[0], h = d[1];
      var e = { type: type, x: cx * TS + 2, y: y === undefined ? GROUND * TS - h : y, w: w, h: h, vx: 0, vy: 0, dir: rnd() < 0.5 ? -1 : 1, hp: d[2], maxhp: d[2], alive: true, t: rnd() * 6, hurtT: 0, sprayT: 0, flash: 0, onGround: false, range: R(60, 120), jt: 1 + rnd() * 1.5, bt: 1 };
      e.sx = e.x; e.sy = e.y; L.enemies.push(e); return e;
    }
    function groundEnemies(c0, w) {
      var n = 1 + (rnd() < 0.25 + 0.03 * stage ? 1 : 0), ty;
      for (var k = 0; k < n; k++) { ty = types[R(0, types.length - 1)]; if (ty === 'fly') enemy(ty, c0 + R(2, w - 2), (GROUND - R(3, 5)) * TS); else enemy(ty, c0 + R(2, w - 2)); }
    }

    var x = 0, nextCp = 40, tut = false, gapMax = Math.min(4 + Math.floor(stage * 0.8), 11);
    ground(0, 12);
    L.torches.push({ x: 2 * TS, y: GROUND * TS - 36 });
    addCrate(9, GROUND);
    x = 12;
    if (stage === 1) {
      L.hints.push({ x: 2.5 * TS, text: 'MOVE: ← →  •  JUMP: SPACE  •  SPRAY CRATES!' });
    }

    while (x < len) {
      if (x > nextCp) {
        ground(x, x + 8);
        L.cps.push({ x: (x + 4) * TS, y: GROUND * TS, on: false });
        L.torches.push({ x: (x + 2) * TS, y: GROUND * TS - 36 });
        x += 8; nextCp = x + R(32, 42); continue;
      }
      var t = rnd();
      if (stage === 1 && !tut && x > 18) t = 0.25;

      if (t < 0.22) {
        // Classic enemy & crate stretch
        var w = R(7, 13); ground(x, x + w); groundEnemies(x, w);
        if (rnd() < 0.65) coinRow(x + 2, R(3, 5));
        if (rnd() < 0.55) addCrate(x + R(2, w - 3), GROUND);
        x += w;
      } else if (t < 0.44) {
        // Gap with Plunger Spring or Fan Updraft!
        var gw = R(4, gapMax);
        if (stage === 1 && !tut && x > 18) {
          gw = 7; tut = true;
          L.hints.push({ x: (x - 4) * TS, text: 'BOUNCE ON PLUNGER OR TAP SPRAY IN AIR!' });
        }
        ground(x - 2, x + 1);
        if (rnd() < 0.52) {
          addSpring(x, GROUND);
          coinArc(x + 1, gw);
        } else {
          ground(x + Math.floor(gw / 2), x + Math.floor(gw / 2) + 1);
          addFan(x + Math.floor(gw / 2), GROUND, 210);
          coin((x + gw / 2) * TS + 16, (GROUND - 5) * TS);
          coin((x + gw / 2) * TS + 16, (GROUND - 7) * TS);
        }
        x += gw + 1; ground(x, x + 4); x += 4;
      } else if (t < 0.62) {
        // Crumbling bridge over pit
        var cw = R(5, 8);
        addCrumble(x + 1, cw, GROUND);
        coinRow(x + 1, cw);
        if (rnd() < 0.4) pickup(x + Math.floor(cw / 2), GROUND - 2);
        x += cw + 2; ground(x, x + 4); x += 4;
      } else if (t < 0.78) {
        // Moving elevator platform crossing
        var mw = R(6, 9);
        addMover(x + 2, GROUND - 1, (mw - 3) * TS * 0.5, rnd() < 0.45 ? 36 : 0, 1.8 + rnd() * 0.7);
        coin((x + mw / 2) * TS, (GROUND - 3) * TS);
        coin((x + mw / 2 + 1) * TS, (GROUND - 3) * TS);
        x += mw + 1; ground(x, x + 4); x += 4;
      } else if (t < 0.9) {
        // Spikes + elevated platforms + crates
        var sw = R(9, 13); ground(x, x + sw);
        var sp = R(2, 3), sc = x + 3;
        for (var k = 0; k < sp; k++) grid[sc + k][GROUND - 1] = 3;
        plat(sc, sc + sp + 1, GROUND - 3);
        coinArc(sc, sp + 1);
        if (rnd() < 0.6) addCrate(x + sw - 2, GROUND);
        if (rnd() < 0.45) pickup(sc + 1, GROUND - 3);
        x += sw;
      } else {
        // High tier tower with spring launch
        ground(x, x + 11);
        addSpring(x + 2, GROUND);
        plat(x + 4, x + 8, GROUND - 4);
        plat(x + 7, x + 10, GROUND - 7);
        coin((x + 5) * TS, (GROUND - 4) * TS - 24);
        coin((x + 6) * TS, (GROUND - 4) * TS - 24);
        coin((x + 8) * TS, (GROUND - 7) * TS - 24);
        if (rnd() < 0.55) pickup(x + 8, GROUND - 7);
        x += 11;
      }
    }

    ground(x, cols);
    L.torches.push({ x: (x + 2) * TS, y: GROUND * TS - 36 });
    if (boss) {
      L.arenaX0 = (x + 2) * TS; L.arenaX1 = (cols - 2) * TS;
      L.cps.push({ x: (x + 3) * TS, y: GROUND * TS, on: false });
      addSpring(x + 4, GROUND);
      addSpring(cols - 6, GROUND);
      for (var r = 0; r < ROWS; r++) grid[cols - 1][r] = 1;
      L.bossE = enemy('boss', Math.floor((x + cols) / 2));
      L.flag = { x: (cols - 5) * TS, y: GROUND * TS, active: false };
    } else {
      L.flag = { x: (x + 6) * TS, y: GROUND * TS, active: true };
    }
    return L;
  }

  /* ---------- Reworked Command-Deck & Arcade Glass UI ---------- */
  var CSS =
    '@keyframes pboFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}' +
    '@keyframes pboPopIn{0%{opacity:0;transform:scale(0.94) translateY(10px)}100%{opacity:1;transform:scale(1) translateY(0)}}' +
    '@keyframes pboShine{0%{background-position:-200% 0}100%{background-position:200% 0}}' +
    '@keyframes pboPulse{0%,100%{box-shadow:0 0 18px rgba(250,204,21,0.35)}50%{box-shadow:0 0 32px rgba(250,204,21,0.75)}}' +
    '.pbo *{box-sizing:border-box;font-family:"Segoe UI",system-ui,-apple-system,Roboto,sans-serif}' +
    '.pbo-ov{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 25%,rgba(15,23,42,0.68),rgba(3,6,14,0.93));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);overflow-y:auto;z-index:10;padding:14px;color:#f8fafc}' +
    '.pbo-shell{animation:pboPopIn 0.25s cubic-bezier(.16,1,.3,1);background:linear-gradient(160deg,rgba(17,24,39,0.94) 0%,rgba(9,13,24,0.97) 100%);border:1.5px solid rgba(255,255,255,0.14);border-radius:24px;max-width:980px;width:100%;margin:auto;box-shadow:0 28px 70px rgba(0,0,0,0.78),inset 0 1px 0 rgba(255,255,255,0.12);overflow:hidden}' +
    '.pbo-topbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:14px 20px;background:linear-gradient(90deg,rgba(30,27,75,0.85),rgba(15,23,42,0.85));border-bottom:1px solid rgba(255,255,255,0.1)}' +
    '.pbo-brand{display:flex;align-items:center;gap:10px}' +
    '.pbo-brand-logo{width:40px;height:40px;border-radius:12px;border:2px solid #facc15;box-shadow:0 4px 12px rgba(250,204,21,0.3)}' +
    '.pbo-title{font-size:24px;font-weight:900;letter-spacing:0.4px;background:linear-gradient(180deg,#fef9c3 0%,#facc15 60%,#d97706 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1.1}' +
    '.pbo-sub{font-size:12px;color:#94a3b8;font-weight:600}' +
    '.pbo-body{padding:18px 20px}' +
    '.pbo-tabs{display:flex;gap:6px;background:rgba(0,0,0,0.4);padding:5px;border-radius:14px;border:1px solid rgba(255,255,255,0.08);margin-bottom:16px;flex-wrap:wrap}' +
    '.pbo-tab{flex:1 1 auto;background:transparent;color:#94a3b8;border:none;border-radius:10px;padding:9px 14px;font-weight:800;font-size:13px;cursor:pointer;transition:all 0.15s;display:flex;align-items:center;justify-content:center;gap:6px}' +
    '.pbo-tab:hover{color:#f8fafc;background:rgba(255,255,255,0.06)}' +
    '.pbo-tab.act{background:linear-gradient(180deg,#facc15,#d97706);color:#1c1917;box-shadow:0 4px 14px rgba(245,158,11,0.35)}' +
    '.pbo-btn{position:relative;background:linear-gradient(180deg,#84cc16 0%,#4d7c0f 100%);color:#f7fee7;text-shadow:0 1px 2px rgba(0,0,0,0.45);border:1px solid rgba(217,249,157,0.4);border-bottom:3px solid #365314;border-radius:11px;padding:8px 14px;font-weight:800;font-size:12.5px;cursor:pointer;margin:2px;transition:transform 0.1s,filter 0.15s;box-shadow:0 4px 10px rgba(0,0,0,0.28)}' +
    '.pbo-btn:hover:not([disabled]){filter:brightness(1.12);transform:translateY(-1px)}' +
    '.pbo-btn:active:not([disabled]){transform:translateY(1px);border-bottom-width:1px}' +
    '.pbo-btn.alt{background:linear-gradient(180deg,#38bdf8 0%,#0284c7 100%);color:#f0f9ff;border-color:rgba(186,230,253,0.4);border-bottom-color:#075985}' +
    '.pbo-btn.purp{background:linear-gradient(180deg,#c084fc 0%,#7e22ce 100%);color:#faf5ff;border-color:rgba(243,232,255,0.4);border-bottom-color:#581c87}' +
    '.pbo-btn.red{background:linear-gradient(180deg,#f87171 0%,#dc2626 100%);color:#fef2f2;border-color:rgba(254,202,202,0.4);border-bottom-color:#7f1d1d}' +
    '.pbo-btn.gold{background:linear-gradient(180deg,#fde047 0%,#d97706 100%);color:#271102;text-shadow:0 1px 0 rgba(255,255,255,0.4);border-color:rgba(254,249,195,0.75);border-bottom-color:#78350f;animation:pboPulse 2.4s infinite}' +
    '.pbo-btn[disabled]{opacity:0.4;cursor:not-allowed;filter:grayscale(0.5)}' +
    '.pbo-grid-main{display:grid;grid-template-columns:1.55fr 1fr;gap:16px}' +
    '@media(max-width:740px){.pbo-grid-main{grid-template-columns:1fr}}' +
    '.pbo-panel{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);border-radius:18px;padding:14px 16px}' +
    '.pbo-slot{background:linear-gradient(135deg,rgba(30,41,59,0.7),rgba(15,23,42,0.85));border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:12px 14px;margin-bottom:10px;transition:border-color 0.2s}' +
    '.pbo-slot:last-child{margin-bottom:0}' +
    '.pbo-slot:hover{border-color:rgba(250,204,21,0.45)}' +
    '.pbo-pills{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 8px}' +
    '.pbo-pill{background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.09);border-radius:8px;padding:3px 8px;font-size:11.5px;font-weight:700;color:#e2e8f0}' +
    '.pbo-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}' +
    '.pbo-kpi{background:rgba(0,0,0,0.35);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:9px 10px;text-align:center}' +
    '.pbo-kpi span{display:block;font-size:10.5px;color:#94a3b8;text-transform:uppercase;font-weight:800;letter-spacing:0.6px}' +
    '.pbo-kpi strong{font-size:17px;color:#fde047}' +
    '.pbo-stage-hero{background:radial-gradient(circle at 50% 0%,rgba(56,189,248,0.18),rgba(0,0,0,0.4));border:1px solid rgba(56,189,248,0.3);border-radius:18px;padding:16px;text-align:center;margin-bottom:12px}' +
    '.pbo-skingrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px}' +
    '.pbo-skincard{background:rgba(0,0,0,0.38);border:1.5px solid rgba(255,255,255,0.1);border-radius:16px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;transition:transform 0.15s,border-color 0.15s}' +
    '.pbo-skincard.eq{border-color:#4ade80;background:rgba(34,197,94,0.1);box-shadow:0 0 18px rgba(74,222,128,0.2)}' +
    '.pbo-skincard img{width:68px;height:68px;border-radius:14px;margin:4px 0 8px;border:1px solid rgba(255,255,255,0.12)}' +
    '.pbo-upggrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:10px}' +
    '.pbo-pips{display:inline-flex;gap:3px}' +
    '.pbo-pips i{display:inline-block;width:11px;height:9px;border-radius:3px;background:rgba(255,255,255,0.12)}' +
    '.pbo-pips i.on{background:linear-gradient(180deg,#bef264,#65a30d);box-shadow:0 0 6px rgba(163,230,53,0.5)}' +
    '.pbo input[type=text]{background:rgba(9,13,24,0.9);color:#fde047;border:1.5px solid rgba(250,204,21,0.55);border-radius:10px;padding:7px 12px;font-size:14px;font-weight:800;width:185px;outline:none}' +
    '.pbo input[type=text]:focus{border-color:#fde047;box-shadow:0 0 12px rgba(250,204,21,0.3)}' +
    '.pbo-msg{color:#fda4af;font-weight:800;font-size:12.5px;background:rgba(225,29,72,0.22);padding:5px 10px;border-radius:8px}' +
    '.pbo table{width:100%;border-collapse:collapse;font-size:12.5px}.pbo td{padding:5px 6px;border-bottom:1px solid rgba(255,255,255,0.06)}' +
    '.pbo-ib{width:38px;height:38px;border-radius:11px;border:1.5px solid rgba(255,255,255,0.24);background:rgba(9,13,24,0.72);backdrop-filter:blur(6px);color:#fff;font-size:16px;cursor:pointer;margin-left:6px;transition:transform 0.12s,border-color 0.15s;display:inline-flex;align-items:center;justify-content:center}' +
    '.pbo-ib:hover{transform:translateY(-2px);border-color:#fde047}' +
    '.pbo-tc{position:absolute;bottom:16px;width:74px;height:74px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,0.28),rgba(15,23,42,0.55));backdrop-filter:blur(4px);border:2.5px solid rgba(255,255,255,0.5);color:#fff;font-weight:900;font-size:12.5px;display:none;align-items:center;justify-content:center;z-index:6;touch-action:none}' +
    '.pbo-load{position:absolute;inset:0;z-index:30;background:radial-gradient(circle at 50% 40%,#1e1b4b 0%,#060913 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;color:#fff;transition:opacity 0.45s ease,transform 0.45s ease}' +
    '.pbo-load.hide{opacity:0;pointer-events:none;transform:scale(1.03)}' +
    '.pbo-load-art{width:112px;height:112px;border-radius:26px;border:3px solid #facc15;box-shadow:0 12px 35px rgba(250,204,21,0.35);animation:pboFloat 2.2s ease-in-out infinite;margin-bottom:14px}' +
    '.pbo-bar-wrap{width:min(360px,82vw);height:15px;background:rgba(255,255,255,0.1);border-radius:999px;padding:3px;border:1px solid rgba(250,204,21,0.4);overflow:hidden;margin:10px 0 8px}' +
    '.pbo-bar-fill{height:100%;width:0%;border-radius:999px;background:linear-gradient(90deg,#84cc16,#facc15,#f97316,#facc15);background-size:200% 100%;animation:pboShine 1.4s linear infinite;transition:width 0.18s ease-out}';

  function startGame(container) {
    var alive = true, raf = 0, last = 0, fsTimer = 0, saveT = 0, clock = 0, loadTimer = 0;
    var W = 800, H = 600, dpr = 1, scale = 1, viewW = 800, viewH = 600, offY = 0;
    var slots = loadSlots(), cur = null, curIdx = -1, clearInfo = null, howtoBack = null, importTarget = 0, hubStage = 1, hubTab = 'play';
    var username = String(lsGet(K_NAME, '') || '').slice(0, 14);
    var hs = Number(lsGet(K_HS, 0)) || 0, totalPlay = Number(lsGet(K_PT, 0)) || 0;
    var muted = !!lsGet(K_MUTE, false), AC = null, mode = 'loading', sprayS = 0;
    var keys = { left: false, right: false, jump: false, down: false, spray: false, jumpPressed: false };
    var L = null, stageNum = 1, stageCoins = 0, stageBanked = 0, stageKills = 0, stageDeaths = 0, stageTime = 0, cpIndex = -1, cpKills = 0;
    var p = {
      x: 0, y: 0, w: 24, h: 30, px: 0, py: 0, vx: 0, vy: 0, face: 1,
      onGround: false, wasGround: false, coyote: 0, jbuf: 0, jumping: false,
      airJumps: 0, maxAirJumps: 1, inFan: false,
      hp: 3, maxHp: 3, fuel: 50, maxFuel: 50, empty: false,
      invuln: 0, spraying: false, mega: 0, shield: false, magnet: 0,
      hitWall: false, sqX: 1, sqY: 1
    };
    var camX = 0, shake = 0, deadT = 0, banner = null, parts = [], texts = [], speedLines = [], menuScroll = 0, blinkT = 0;
    var isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

    // Pre-cached skin thumbnails for Wardrobe UI
    var skinThumbs = {};
    SKINS.forEach(function (sk) { skinThumbs[sk.id] = createSkinThumb(sk.id); });
    var gameIconUrl = createGameIcon();

    // Offscreen dynamic darkness/lighting layer
    var lightCv = document.createElement('canvas');
    var lightCtx = lightCv.getContext('2d');

    var stars = [];
    for (var stI = 0; stI < 70; stI++) {
      stars.push({ x: (stI * 197) % 1000, y: (stI * 83) % 340, r: 0.8 + (stI % 3) * 0.7, ph: stI * 0.9 });
    }

    /* ---------- DOM ---------- */
    var root = document.createElement('div');
    root.className = 'pbo';
    root.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;background:#060913;user-select:none;-webkit-user-select:none;touch-action:none;';
    var st = document.createElement('style'); st.textContent = CSS; root.appendChild(st);
    var cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;'; root.appendChild(cv);
    var ctx = cv.getContext('2d');

    var bar = document.createElement('div'); bar.style.cssText = 'position:absolute;top:10px;right:10px;z-index:20;display:flex;align-items:center;'; root.appendChild(bar);
    function mkBtn(txt, title, fn) {
      var b = document.createElement('button'); b.className = 'pbo-ib'; b.textContent = txt; b.title = title; b.tabIndex = -1;
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () { initAudio(); fn(); });
      bar.appendChild(b); return b;
    }
    var bPause = mkBtn('⏸', 'Pause (P)', function () { if (mode === 'play') pauseGame(); else if (mode === 'paused') resumeGame(); });
    var bRestart = mkBtn('↻', 'Restart stage (R)', function () { restartStage(); });
    var bMute = mkBtn(muted ? '🔇' : '🔊', 'Mute (M)', function () { toggleMute(); });
    mkBtn('⛶', 'Fullscreen', function () { toggleFS(); });
    mkBtn('?', 'How to play', function () { if (mode === 'play') pauseGame(); openHowTo(mode === 'paused' ? showPause : (cur ? showHub : showMenu)); });

    var ov = document.createElement('div'); ov.className = 'pbo-ov'; root.appendChild(ov);
    var fileIn = document.createElement('input'); fileIn.type = 'file'; fileIn.accept = '.json,application/json'; fileIn.style.display = 'none'; root.appendChild(fileIn);

    var touch = [];
    function mkTouch(txt, key, side, off) {
      var b = document.createElement('div'); b.className = 'pbo-tc'; b.textContent = txt; b.style[side] = off + 'px'; root.appendChild(b); touch.push(b);
      function dn(e) { e.preventDefault(); initAudio(); if (key === 'jump' && !keys.jump) keys.jumpPressed = true; keys[key] = true; }
      function up(e) { e.preventDefault(); keys[key] = false; }
      b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    }
    if (isTouch) { mkTouch('◀', 'left', 'left', 12); mkTouch('▶', 'right', 'left', 94); mkTouch('JUMP', 'jump', 'right', 94); mkTouch('SPRAY', 'spray', 'right', 12); }

    var loadScreen = document.createElement('div');
    loadScreen.className = 'pbo-load';
    var tips = [
      'TIP: You get 1 ground jump + 1 mid-air pop boost—use jet fuel wisely!',
      'TIP: Bounce off Plunger Springs and ride Fan Vents to save jet fuel!',
      'TIP: Blast wooden crates with your spray jet to uncover hidden coins!',
      'TIP: Unlock character skins & custom spray colors in the Wardrobe!'
    ];
    loadScreen.innerHTML =
      '<img class="pbo-load-art" src="' + gameIconUrl + '" alt="Poop Blast Obby">' +
      '<div style="background:linear-gradient(90deg,#f59e0b,#eab308);color:#1c1917;font-size:11px;font-weight:900;letter-spacing:1.5px;padding:3px 12px;border-radius:999px;margin-bottom:6px">SUPER DELUXE EDITION</div>' +
      '<div class="pbo-title" style="font-size:32px">POOP BLAST OBBY</div>' +
      '<div class="pbo-bar-wrap"><div class="pbo-bar-fill" id="pbo-lbar"></div></div>' +
      '<div id="pbo-lpct" style="font-weight:900;font-size:13px;color:#fde047;margin-bottom:6px">PRESSURIZING TANKS... 0%</div>' +
      '<div style="font-size:13px;color:#94a3b8;max-width:420px;text-align:center">' + tips[Math.floor(Math.random() * tips.length)] + '</div>';
    root.appendChild(loadScreen);

    container.appendChild(root);

    function setMode(m) {
      mode = m; var playing = (m === 'play' || m === 'paused' || m === 'dead');
      bPause.style.display = playing ? '' : 'none'; bRestart.style.display = playing ? '' : 'none';
      touch.forEach(function (b) { b.style.display = (m === 'play' || m === 'dead') ? 'flex' : 'none'; });
      if (!(m === 'play' || m === 'dead')) { keys.left = keys.right = keys.jump = keys.down = keys.spray = false; }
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
      switch (n) {
        case 'jump': tone(300, 0.14, 'square', 0.05, 320); break;
        case 'airjump': tone(440, 0.13, 'triangle', 0.06, 360); break;
        case 'spring': tone(240, 0.22, 'sine', 0.08, 520); break;
        case 'crate': tone(190, 0.12, 'sawtooth', 0.06, -90); tone(320, 0.08, 'square', 0.04, 100, 0.05); break;
        case 'crumble': tone(130, 0.16, 'triangle', 0.05, -60); break;
        case 'coin': tone(880, 0.07, 'square', 0.04, 0); tone(1320, 0.12, 'square', 0.04, 0, 0.06); break;
        case 'spray': tone(85 + Math.random() * 40, 0.09, 'sawtooth', 0.032, -30); break;
        case 'stomp': tone(220, 0.12, 'square', 0.06, -120); break;
        case 'kill': tone(400, 0.1, 'square', 0.05, -250); tone(200, 0.15, 'square', 0.05, -100, 0.08); break;
        case 'hurt': tone(160, 0.25, 'sawtooth', 0.07, -100); break;
        case 'die': tone(300, 0.5, 'sawtooth', 0.07, -250); break;
        case 'power': tone(500, 0.1, 'triangle', 0.06, 0); tone(750, 0.1, 'triangle', 0.06, 0, 0.09); tone(1000, 0.16, 'triangle', 0.06, 0, 0.18); break;
        case 'cp': tone(660, 0.12, 'triangle', 0.07, 0); tone(880, 0.2, 'triangle', 0.07, 0, 0.1); break;
        case 'win': [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.2, 'square', 0.05, 0, i * 0.12); }); break;
        case 'buy': tone(700, 0.08, 'square', 0.05, 0); tone(1100, 0.14, 'square', 0.05, 0, 0.07); break;
        case 'empty': tone(120, 0.12, 'square', 0.04, -40); break;
        case 'click': tone(540, 0.045, 'triangle', 0.035, 120); break;
      }
    }
    function toggleMute() { muted = !muted; lsSet(K_MUTE, muted); bMute.textContent = muted ? '🔇' : '🔊'; if (!muted) { initAudio(); sfx('click'); } }
    function toggleFS() {
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
        else { (root.requestFullscreen || root.webkitRequestFullscreen).call(root); }
      } catch (e) {}
    }

    /* ---------- saving ---------- */
    function saveAll() {
      if (cur && cur.score > hs) hs = cur.score;
      lsSet(K_SLOTS, slots); lsSet(K_PT, Math.floor(totalPlay)); lsSet(K_HS, hs);
      if (cur && username) submitLB(username, cur.score, cur.stage);
    }

    /* ---------- Reworked Command-Deck UI ---------- */
    function showOv(html) { ov.innerHTML = html; ov.style.display = 'flex'; ov.scrollTop = 0; }
    function hideOv() { ov.style.display = 'none'; ov.innerHTML = ''; }
    function lbHTML() {
      var a = getLB(), h = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#fde047;font-size:13.5px">🏆 LOCAL TOP 10</b><span style="font-size:11px;color:#94a3b8">BEST: ' + hs.toLocaleString() + '</span></div><table>';
      for (var i = 0; i < 10; i++) {
        var e = a[i], me = e && username && e.name.toLowerCase() === username.toLowerCase();
        var medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '<span style="opacity:.5">' + (i + 1) + '.</span>';
        h += '<tr style="' + (me ? 'color:#a3e635;font-weight:800;background:rgba(163,230,53,0.1)' : '') + '"><td style="width:26px">' + medal + '</td><td>' + (e ? esc(e.name) : '<span style="opacity:.35">---</span>') + '</td><td style="text-align:right;font-weight:700;color:#fde047">' + (e ? e.score.toLocaleString() : '') + '</td></tr>';
      }
      return h + '</table>';
    }

    function showMenu(msg) {
      setMode('ui'); cur = null; curIdx = -1;
      var h = '<div class="pbo-shell">' +
        '<div class="pbo-topbar">' +
        '<div class="pbo-brand"><img class="pbo-brand-logo" src="' + gameIconUrl + '" alt=""><div><div class="pbo-title">POOP BLAST OBBY</div><div class="pbo-sub">Select a Save Profile • Total Playtime: ' + fmtTime(totalPlay) + '</div></div></div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<input type="text" id="pbo-name" maxlength="14" placeholder="Enter Player Name..." value="' + esc(username) + '">' +
        '<button class="pbo-btn alt" data-act="howto">📘 Manual</button>' +
        '</div></div>' +
        '<div class="pbo-body">' +
        (msg ? '<div style="text-align:center;margin-bottom:10px"><span class="pbo-msg" id="pbo-msg">' + esc(msg) + '</span></div>' : '<div style="text-align:center;margin-bottom:6px"><span class="pbo-msg" id="pbo-msg" style="display:none"></span></div>') +
        '<div class="pbo-grid-main"><div>';
      for (var i = 0; i < 3; i++) {
        var s = slots[i];
        h += '<div class="pbo-slot">';
        if (s) {
          var sk = getSkin(s.skin);
          h += '<div style="display:flex;align-items:center;gap:12px">' +
            '<img src="' + skinThumbs[sk.id] + '" style="width:52px;height:52px;border-radius:12px;border:1.5px solid rgba(250,204,21,0.45)">' +
            '<div style="flex:1">' +
            '<div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#fde047;font-size:14px">SAVE SLOT ' + (i + 1) + '</b><span style="font-size:11px;color:#38bdf8;font-weight:800">' + sk.name.toUpperCase() + '</span></div>' +
            '<div class="pbo-pills">' +
            '<span class="pbo-pill">🚩 Stage ' + s.stage + '</span>' +
            '<span class="pbo-pill">🪙 ' + s.coins + '</span>' +
            '<span class="pbo-pill">⭐ ' + s.score.toLocaleString() + '</span>' +
            '<span class="pbo-pill">⏱ ' + fmtTime(s.playtime) + '</span>' +
            '</div></div></div>' +
            '<div style="margin-top:6px"><button class="pbo-btn" data-act="play" data-i="' + i + '">▶ Launch Profile</button>' +
            '<button class="pbo-btn alt" data-act="export" data-i="' + i + '">⬇ Export</button>' +
            '<button class="pbo-btn alt" data-act="import" data-i="' + i + '">⬆ Import</button>' +
            '<button class="pbo-btn gold" data-act="reset" data-i="' + i + '">⟲ Reset</button>' +
            '<button class="pbo-btn red" data-act="delete" data-i="' + i + '">🗑</button></div>';
        } else {
          h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="color:#94a3b8;font-size:14px">EMPTY SLOT ' + (i + 1) + '</b><span class="pbo-pill" style="opacity:.6">New Career Available</span></div>' +
            '<div><button class="pbo-btn" data-act="new" data-i="' + i + '">➕ Start New Game</button>' +
            '<button class="pbo-btn alt" data-act="import" data-i="' + i + '">⬆ Import JSON</button></div>';
        }
        h += '</div>';
      }
      showOv(h + '</div><div class="pbo-panel">' + lbHTML() + '</div></div></div></div>');
    }

    function openHowTo(back) {
      howtoBack = back;
      showOv('<div class="pbo-shell" style="max-width:740px">' +
        '<div class="pbo-topbar"><div class="pbo-brand"><div class="pbo-title" style="font-size:22px">📘 FLIGHT & OBBY MANUAL</div></div><button class="pbo-btn gold" data-act="howto-close">✔ Close</button></div>' +
        '<div class="pbo-body" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px;font-size:13px;line-height:1.5">' +
        '<div class="pbo-panel"><b>🏃 Run & Double-Jump Pop</b><br>Move with <b>← →</b> or <b>A D</b>.<br>Press <b>Space / W / ↑</b> to jump, and tap it once more in mid-air for a <b>Pop Boost</b>!</div>' +
        '<div class="pbo-panel"><b>💨 Balanced Jet Spray</b><br>Hold <b>X / Shift / J</b> to blast horizontally and hover across pits.<br>Fuel is compact—combine jumps, springs & fans instead of holding Shift across whole levels!</div>' +
        '<div class="pbo-panel"><b> springs, Fans & Crates</b><br>• <b>Plunger Springs</b> launch you sky-high.<br>• <b>Fan Vents</b> lift you upward while saving fuel.<br>• Blast <b>Wooden Crates</b> with your spray jet for bonus coins!</div>' +
        '<div class="pbo-panel"><b>👹 Bosses & Wardrobe</b><br>Stomp enemies or roast them with your spray trail (red spiky foes cannot be stomped).<br>Spend coins in the <b>Shop</b> & unlock skins in the <b>Wardrobe</b>!</div>' +
        '</div></div>');
    }

    function showHub() {
      setMode('ui'); hubStage = clamp(hubStage, 1, cur.stage);
      var sk = getSkin(cur.skin), u = cur.upg, isBoss = hubStage % 5 === 0, pal = PAL[(hubStage - 1) % 5];

      var tabContent = '';
      if (hubTab === 'play') {
        tabContent =
          '<div class="pbo-grid-main"><div>' +
          '<div class="pbo-stage-hero">' +
          '<div style="font-size:11px;font-weight:900;letter-spacing:1.5px;color:' + pal.accent + '">BIOME: ' + pal.name + '</div>' +
          '<div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0">' +
          '<button class="pbo-btn alt" data-act="stage-prev"' + (hubStage <= 1 ? ' disabled' : '') + '>◀</button>' +
          '<div style="font-size:26px;font-weight:900;color:#fde047;min-width:190px">STAGE ' + hubStage + (isBoss ? ' <span style="color:#f87171">👹 BOSS</span>' : '') + '</div>' +
          '<button class="pbo-btn alt" data-act="stage-next"' + (hubStage >= cur.stage ? ' disabled' : '') + '>▶</button>' +
          '</div>' +
          '<button class="pbo-btn gold" style="font-size:17px;padding:12px 32px" data-act="start">▶ LAUNCH STAGE ' + hubStage + '</button>' +
          '</div>' +
          '<div class="pbo-panel" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">' +
          '<div style="display:flex;align-items:center;gap:10px"><img src="' + skinThumbs[sk.id] + '" style="width:48px;height:48px;border-radius:12px;border:1.5px solid #4ade80"><div><div style="font-size:11px;color:#94a3b8;font-weight:800">EQUIPPED SKIN</div><b style="color:#fff">' + sk.name + '</b></div></div>' +
          '<div class="pbo-pills" style="margin:0">' +
          '<span class="pbo-pill">⛽ L' + u.fuel + '</span>' +
          '<span class="pbo-pill">💨 L' + u.power + '</span>' +
          '<span class="pbo-pill">❤️ L' + u.hearts + '</span>' +
          '<span class="pbo-pill">👟 L' + u.speed + '</span>' +
          '<span class="pbo-pill">🔥 L' + u.mega + '</span>' +
          '</div></div>' +
          '</div><div class="pbo-panel">' + lbHTML() + '</div></div>';
      } else if (hubTab === 'shop') {
        tabContent = '<div class="pbo-upggrid">';
        UPGS.forEach(function (d) {
          var lv = cur.upg[d.id], maxed = lv >= d.max, cost = upCost(d, lv), pips = '';
          for (var i = 0; i < d.max; i++) pips += '<i class="' + (i < lv ? 'on' : '') + '"></i>';
          tabContent += '<div class="pbo-slot" style="margin:0;display:flex;flex-direction:column;justify-content:space-between">' +
            '<div><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:14.5px;color:#fff">' + d.icon + ' ' + d.name + '</b><span class="pbo-pips">' + pips + '</span></div>' +
            '<div style="font-size:12px;color:#cbd5e1;margin:5px 0 10px">' + d.desc + '</div></div>' +
            '<button class="pbo-btn' + (maxed ? '' : ' gold') + '" style="width:100%" data-act="buy" data-id="' + d.id + '"' + (maxed || cur.coins < cost ? ' disabled' : '') + '>' + (maxed ? '✔ MAXED OUT' : 'Upgrade — 🪙 ' + cost) + '</button></div>';
        });
        tabContent += '</div>';
      } else if (hubTab === 'wardrobe') {
        tabContent = '<div class="pbo-skingrid">';
        SKINS.forEach(function (s0) {
          var owned = cur.unlockedSkins.indexOf(s0.id) >= 0;
          var eq = cur.skin === s0.id;
          var btnHtml = eq
            ? '<button class="pbo-btn" style="width:100%" disabled>✔ EQUIPPED</button>'
            : owned
              ? '<button class="pbo-btn alt" style="width:100%" data-act="equip-skin" data-id="' + s0.id + '">Equip Skin</button>'
              : '<button class="pbo-btn gold" style="width:100%" data-act="buy-skin" data-id="' + s0.id + '"' + (cur.coins < s0.cost ? ' disabled' : '') + '>Unlock — 🪙 ' + s0.cost + '</button>';
          tabContent += '<div class="pbo-skincard' + (eq ? ' eq' : '') + '">' +
            '<span style="font-size:10px;font-weight:900;letter-spacing:1px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,0.1);color:#fde047">' + s0.badge + '</span>' +
            '<img src="' + skinThumbs[s0.id] + '" alt="' + esc(s0.name) + '">' +
            '<b style="font-size:13.5px;color:#fff;margin-bottom:6px">' + esc(s0.name) + '</b>' +
            btnHtml + '</div>';
        });
        tabContent += '</div>';
      }

      showOv('<div class="pbo-shell">' +
        '<div class="pbo-topbar">' +
        '<div class="pbo-brand"><img class="pbo-brand-logo" src="' + skinThumbs[sk.id] + '" alt=""><div><div class="pbo-title" style="font-size:21px">' + esc(username.toUpperCase()) + ' • SLOT ' + (curIdx + 1) + '</div><div class="pbo-sub">Command Deck • Banked: <b style="color:#fde047">🪙 ' + cur.coins.toLocaleString() + '</b></div></div></div>' +
        '<div><button class="pbo-btn alt" data-act="howto">📘 Manual</button><button class="pbo-btn red" data-act="menu">⬅ Switch Slot</button></div>' +
        '</div>' +
        '<div class="pbo-body">' +
        '<div class="pbo-kpis">' +
        '<div class="pbo-kpi"><span>Max Stage</span><strong>🚩 ' + cur.stage + '</strong></div>' +
        '<div class="pbo-kpi"><span>Coins</span><strong>🪙 ' + cur.coins.toLocaleString() + '</strong></div>' +
        '<div class="pbo-kpi"><span>Career Score</span><strong>⭐ ' + cur.score.toLocaleString() + '</strong></div>' +
        '<div class="pbo-kpi"><span>Playtime</span><strong>⏱ ' + fmtTime(cur.playtime) + '</strong></div>' +
        '</div>' +
        '<div class="pbo-tabs">' +
        '<button class="pbo-tab' + (hubTab === 'play' ? ' act' : '') + '" data-act="tab" data-tab="play">🚀 Stage Select</button>' +
        '<button class="pbo-tab' + (hubTab === 'shop' ? ' act' : '') + '" data-act="tab" data-tab="shop">🛒 Gear Upgrades</button>' +
        '<button class="pbo-tab' + (hubTab === 'wardrobe' ? ' act' : '') + '" data-act="tab" data-tab="wardrobe">🎭 Skin Wardrobe (' + cur.unlockedSkins.length + '/' + SKINS.length + ')</button>' +
        '</div>' +
        tabContent +
        '</div></div>');
    }

    function showPause() {
      setMode('paused');
      showOv('<div class="pbo-shell" style="max-width:400px">' +
        '<div class="pbo-topbar"><div class="pbo-title" style="font-size:22px">⏸ STAGE ' + stageNum + ' PAUSED</div></div>' +
        '<div class="pbo-body" style="display:flex;flex-direction:column;gap:8px">' +
        '<button class="pbo-btn gold" style="font-size:15px;padding:11px" data-act="resume">▶ Resume Blast</button>' +
        '<button class="pbo-btn" style="font-size:14px;padding:10px" data-act="restart">↻ Restart Stage</button>' +
        '<button class="pbo-btn alt" style="font-size:14px;padding:10px" data-act="howto">📘 Flight Manual</button>' +
        '<button class="pbo-btn red" style="font-size:14px;padding:10px" data-act="hub-quit">⬅ Command Deck (Auto-Saves)</button>' +
        '</div></div>');
    }

    function showClear() {
      var c = clearInfo; setMode('clear');
      showOv('<div class="pbo-shell" style="max-width:560px">' +
        '<div class="pbo-topbar"><div class="pbo-title" style="font-size:24px">🎉 STAGE ' + c.stage + ' CLEARED!</div></div>' +
        '<div class="pbo-body" style="text-align:center">' +
        '<div class="pbo-kpis">' +
        '<div class="pbo-kpi"><span>Coins + Bonus</span><strong>🪙 ' + (c.coins + c.bonus) + '</strong></div>' +
        '<div class="pbo-kpi"><span>Busted</span><strong>👊 ' + c.kills + '</strong></div>' +
        '<div class="pbo-kpi"><span>Time</span><strong>⏱ ' + c.time.toFixed(1) + 's</strong></div>' +
        '<div class="pbo-kpi"><span>Stage Pts</span><strong style="color:#a3e635">+' + c.pts.toLocaleString() + '</strong></div>' +
        '</div>' +
        '<div style="font-size:14px;color:#cbd5e1;margin-bottom:14px">Total Career Score: <b style="color:#fde047;font-size:17px">⭐ ' + cur.score.toLocaleString() + '</b></div>' +
        '<div><button class="pbo-btn gold" style="font-size:15px;padding:11px 22px" data-act="next">▶ Next Stage</button>' +
        '<button class="pbo-btn" data-act="replay">↻ Replay</button>' +
        '<button class="pbo-btn purp" data-act="hub-wardrobe">🎭 Skins</button>' +
        '<button class="pbo-btn alt" data-act="hub">⬅ Command Deck</button></div></div></div>');
    }

    function askConfirm(msg, yes, back) {
      ov.innerHTML = ''; ov.style.display = 'flex'; ov.__yes = yes; ov.__back = back;
      ov.innerHTML = '<div class="pbo-shell" style="max-width:420px"><div class="pbo-topbar"><div class="pbo-title" style="font-size:20px">⚠ CONFIRM ACTION</div></div><div class="pbo-body" style="text-align:center"><div style="font-size:15px;font-weight:700;margin-bottom:16px;line-height:1.45">' + esc(msg) + '</div><button class="pbo-btn red" style="padding:9px 20px" data-act="cyes">Yes, Proceed</button><button class="pbo-btn alt" style="padding:9px 20px" data-act="cno">Cancel</button></div></div>';
    }
    function needName() {
      if (username.trim()) return false;
      var m = document.getElementById('pbo-msg'); if (m) { m.textContent = '⚠ Enter a player name in the top bar first!'; m.style.display = 'inline-block'; }
      var n = document.getElementById('pbo-name'); if (n && n.focus) n.focus();
      return true;
    }
    function exportSlot(i) {
      try {
        var blob = new Blob([JSON.stringify({ game: ID, version: 2, slot: slots[i] }, null, 2)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ID + '-slot' + (i + 1) + '.json';
        root.appendChild(a); a.click(); root.removeChild(a); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      } catch (e) {}
    }
    fileIn.addEventListener('change', function () {
      var f = fileIn.files && fileIn.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var o = JSON.parse(rd.result), s = cleanSlot(o && o.slot ? o.slot : o);
          if (!s) throw new Error('bad');
          slots[importTarget] = s; saveAll(); showMenu('Imported into Save Slot ' + (importTarget + 1) + '!');
        } catch (e) { showMenu('Invalid save JSON file.'); }
      };
      rd.readAsText(f); fileIn.value = '';
    });
    ov.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'pbo-name') { username = String(e.target.value).replace(/[<>]/g, '').slice(0, 14); lsSet(K_NAME, username); }
    });
    ov.addEventListener('click', function (e) {
      initAudio();
      var t = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (!t) return;
      var a = t.getAttribute('data-act'), i = parseInt(t.getAttribute('data-i'), 10), id = t.getAttribute('data-id');
      sfx('click');
      switch (a) {
        case 'howto': openHowTo(mode === 'paused' ? showPause : (cur ? showHub : showMenu)); break;
        case 'howto-close': (howtoBack || showMenu)(); break;
        case 'new': if (needName()) break; slots[i] = newSlot(); cur = slots[i]; curIdx = i; hubStage = 1; hubTab = 'play'; saveAll(); showHub(); break;
        case 'play': if (needName()) break; cur = slots[i]; curIdx = i; hubStage = cur.stage; hubTab = 'play'; showHub(); break;
        case 'export': exportSlot(i); break;
        case 'import': importTarget = i; if (slots[i]) askConfirm('Importing will overwrite Save Slot ' + (i + 1) + '. Continue?', function () { fileIn.click(); }, showMenu); else fileIn.click(); break;
        case 'reset': askConfirm('Reset Save Slot ' + (i + 1) + '? All its progress will be erased.', function () { slots[i] = newSlot(); saveAll(); showMenu('Slot ' + (i + 1) + ' reset.'); }, showMenu); break;
        case 'delete': askConfirm('Delete Save Slot ' + (i + 1) + ' permanently?', function () { slots[i] = null; saveAll(); showMenu('Slot ' + (i + 1) + ' deleted.'); }, showMenu); break;
        case 'cyes': var y = ov.__yes; if (y) y(); break;
        case 'cno': var b = ov.__back; if (b) b(); break;
        case 'tab': hubTab = t.getAttribute('data-tab') || 'play'; showHub(); break;
        case 'stage-prev': hubStage = Math.max(1, hubStage - 1); showHub(); break;
        case 'stage-next': hubStage = Math.min(cur.stage, hubStage + 1); showHub(); break;
        case 'start': startStage(hubStage); break;
        case 'buy':
          var d = UPGS.filter(function (u) { return u.id === id; })[0], lv = cur.upg[id];
          if (d && lv < d.max && cur.coins >= upCost(d, lv)) { cur.coins -= upCost(d, lv); cur.upg[id]++; sfx('buy'); saveAll(); }
          showHub(); break;
        case 'buy-skin':
          var sObj = getSkin(id);
          if (sObj && cur.unlockedSkins.indexOf(id) < 0 && cur.coins >= sObj.cost) {
            cur.coins -= sObj.cost; cur.unlockedSkins.push(id); cur.skin = id; sfx('buy'); saveAll();
          }
          showHub(); break;
        case 'equip-skin':
          if (cur.unlockedSkins.indexOf(id) >= 0) { cur.skin = id; saveAll(); }
          showHub(); break;
        case 'hub': hubStage = Math.min(cur.stage, Math.max(1, hubStage)); hubTab = 'play'; showHub(); break;
        case 'hub-wardrobe': hubTab = 'wardrobe'; showHub(); break;
        case 'menu': saveAll(); showMenu(); break;
        case 'resume': resumeGame(); break;
        case 'restart': restartStage(); break;
        case 'hub-quit': saveAll(); showHub(); break;
        case 'next': hubStage = cur.stage; startStage(Math.min(stageNum + 1, cur.stage)); break;
        case 'replay': startStage(stageNum); break;
      }
    });

    /* ---------- physics ---------- */
    function solidAt(c, r) {
      if (c < 0 || c >= L.cols) return true;
      if (r < 0 || r >= ROWS) return false;
      var t = L.grid[c][r]; return t === 1 || t === 2;
    }
    function moveX(b, dx) {
      b.hitWall = false; if (dx === 0) return;
      b.x += dx;
      var c0 = Math.floor(b.x / TS), c1 = Math.floor((b.x + b.w - 0.01) / TS), r0 = Math.floor(b.y / TS), r1 = Math.floor((b.y + b.h - 0.01) / TS);
      for (var c = c0; c <= c1; c++) for (var r = r0; r <= r1; r++) if (solidAt(c, r)) { b.x = dx > 0 ? c * TS - b.w : (c + 1) * TS; b.vx = 0; b.hitWall = true; return; }
    }
    function moveY(b, dy) {
      if (dy === 0) return;
      b.y += dy;
      var c0 = Math.floor(b.x / TS), c1 = Math.floor((b.x + b.w - 0.01) / TS), r0 = Math.floor(b.y / TS), r1 = Math.floor((b.y + b.h - 0.01) / TS);
      for (var c = c0; c <= c1; c++) for (var r = r0; r <= r1; r++) if (solidAt(c, r)) {
        if (dy > 0) { b.y = r * TS - b.h; b.onGround = true; } else { b.y = (r + 1) * TS; }
        b.vy = 0; return;
      }
    }

    /* ---------- fx ---------- */
    function puff(x, y, n, color, speed, life, glow) {
      if (parts.length > 480) parts.splice(0, 100);
      for (var i = 0; i < n; i++) {
        var a = Math.random() * 6.283, s = speed * (0.3 + Math.random() * 0.7);
        parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: life * (0.6 + Math.random() * 0.4), max: life, size: 3 + Math.random() * 4.5, color: color, g: 480, glow: !!glow });
      }
    }
    function addText(x, y, s, color) { texts.push({ x: x, y: y, s: s, color: color || '#fff', life: 1.15 }); }
    function updateFx(dt) {
      for (var i = parts.length - 1; i >= 0; i--) {
        var q = parts[i]; q.life -= dt; if (q.life <= 0) { parts.splice(i, 1); continue; }
        q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt;
      }
      for (var j = texts.length - 1; j >= 0; j--) { var t = texts[j]; t.life -= dt; t.y -= 36 * dt; if (t.life <= 0) texts.splice(j, 1); }
      for (var s = speedLines.length - 1; s >= 0; s--) { var sl = speedLines[s]; sl.life -= dt; sl.x -= sl.v * dt; if (sl.life <= 0) speedLines.splice(s, 1); }
      if (banner) { banner.t -= dt; if (banner.t <= 0) banner = null; }
      if (shake > 0) shake -= dt;
      p.sqX += (1 - p.sqX) * Math.min(1, dt * 16);
      p.sqY += (1 - p.sqY) * Math.min(1, dt * 16);
    }

    /* ---------- stage flow ---------- */
    function resetPlayer(cx, cy) {
      p.x = cx - p.w / 2; p.y = cy - p.h; p.px = p.x; p.py = p.y; p.vx = 0; p.vy = 0;
      p.onGround = false; p.wasGround = false; p.jumping = false; p.airJumps = p.maxAirJumps; p.inFan = false;
      p.hp = p.maxHp; p.fuel = p.maxFuel; p.empty = false; p.invuln = 1.2; p.spraying = false; p.mega = 0; p.shield = false; p.magnet = 0; p.coyote = 0; p.jbuf = 0;
      p.sqX = 1; p.sqY = 1;
      camX = Math.max(0, p.x - viewW * 0.38);
    }
    function startStage(n) {
      stageNum = n; L = buildLevel(n);
      L.coins.forEach(function (c) { c.sy = c.y; });
      // Half base jet fuel (50 instead of 100, +10 per upgrade) so players traverse platforms & use 1 mid-air pop boost
      p.maxHp = 3 + cur.upg.hearts; p.maxFuel = 50 + 10 * cur.upg.fuel; p.maxAirJumps = 1;
      stageCoins = 0; stageBanked = 0; stageKills = 0; stageDeaths = 0; stageTime = 0; cpIndex = -1; cpKills = 0;
      parts = []; texts = []; speedLines = []; resetPlayer(2 * TS, GROUND * TS);
      hideOv(); setMode('play'); banner = { text: 'STAGE ' + n + (L.boss ? ' — BOSS ARENA!' : ''), sub: PAL[(n - 1) % 5].name, t: 2.5 };
      saveAll();
    }
    function restartStage() { if (!cur || !L || mode === 'ui' || mode === 'loading') return; saveAll(); startStage(stageNum); }
    function pauseGame() { if (mode === 'play') showPause(); }
    function resumeGame() { if (mode === 'paused') { hideOv(); setMode('play'); } }
    function die() {
      if (mode !== 'play') return;
      setMode('dead'); deadT = 0.9; cur.deaths++; stageDeaths++; p.spraying = false; shake = 0.35;
      sfx('die'); puff(p.x + p.w / 2, p.y + p.h / 2, 32, '#854d0e', 300, 0.85, false);
      puff(p.x + p.w / 2, p.y + p.h / 2, 12, '#fde047', 220, 0.6, true);
    }
    function respawn() {
      var cpx = cpIndex >= 0 ? L.cps[cpIndex].x : 0;
      L.enemies.forEach(function (e) {
        if (e.sx >= cpx) { e.alive = true; e.hp = e.maxhp; e.x = e.sx; e.y = e.sy; e.vx = 0; e.vy = 0; e.hurtT = 0; e.sprayT = 0; e.flash = 0; }
      });
      L.coins.forEach(function (c) { if (c.sx >= cpx) { c.got = false; c.x = c.sx; c.y = c.sy; } });
      L.pickups.forEach(function (c) { if (c.sx >= cpx) c.got = false; });
      L.crumble.forEach(function (cb) { cb.state = 'idle'; cb.timer = 0; cb.respawn = 0; });
      if (L.boss) L.flag.active = !L.bossE.alive;
      stageCoins = stageBanked; stageKills = cpKills;
      if (cpIndex >= 0) resetPlayer(L.cps[cpIndex].x, L.cps[cpIndex].y); else resetPlayer(2 * TS, GROUND * TS);
      setMode('play');
    }
    function hurtPlayer(srcX) {
      if (mode !== 'play' || p.invuln > 0) return;
      if (p.shield) { p.shield = false; p.invuln = 1; sfx('hurt'); addText(p.x, p.y - 10, 'SHIELD BLOCK!', '#60a5fa'); puff(p.x + 12, p.y + 15, 16, '#60a5fa', 200, 0.5, true); return; }
      p.hp--; p.invuln = 1.4; p.vy = -320; p.vx = (p.x + p.w / 2 < srcX ? -1 : 1) * 240; shake = 0.25; sfx('hurt');
      p.sqX = 1.3; p.sqY = 0.72;
      puff(p.x + p.w / 2, p.y + p.h / 2, 12, '#ef4444', 180, 0.45, true);
      if (p.hp <= 0) die();
    }
    function dmgEnemy(e, d) {
      e.hp -= d; e.flash = 0.16; sfx('stomp');
      if (e.hp > 0) return;
      e.alive = false; stageKills++; sfx('kill'); addText(e.x, e.y - 8, '+50', '#fde047');
      puff(e.x + e.w / 2, e.y + e.h / 2, e.type === 'boss' ? 75 : 18, e.type === 'boss' ? '#fef08a' : '#a3e635', e.type === 'boss' ? 450 : 240, 0.75, true);
      if (e.type === 'boss') { L.flag.active = true; stageCoins += 15; shake = 0.65; sfx('win'); addText(e.x, e.y - 34, 'BOSS DEFEATED! +15🪙', '#fde047'); }
    }
    function clearStage() {
      if (mode !== 'play') return;
      setMode('clear'); sfx('win');
      var bonus = 10 + stageNum * 5;
      cur.coins += stageCoins - stageBanked + bonus; stageBanked = stageCoins;
      var frontier = stageNum >= cur.stage;
      var base = Math.max(100, stageCoins * 10 + stageKills * 50 + 500 + stageNum * 100 + Math.max(0, Math.round((240 - stageTime) * 3)) - stageDeaths * 75);
      var pts = frontier ? base : Math.round(base * 0.2);
      cur.score += pts; cur.cleared++; cur.kills += stageKills; if (frontier) cur.stage = stageNum + 1;
      clearInfo = { stage: stageNum, coins: stageCoins, bonus: bonus, kills: stageKills, deaths: stageDeaths, time: stageTime, pts: pts };
      saveAll(); showClear();
    }

    /* ---------- interactive obstacles update ---------- */
    function updateObstacles(dt) {
      var i, m, cb, sp, fn, cr;
      // Moving platforms
      for (i = 0; i < L.movers.length; i++) {
        m = L.movers[i];
        var oldX = m.x, oldY = m.y;
        m.ph += dt * m.spd;
        m.x = m.sx + Math.sin(m.ph) * m.dx;
        m.y = m.sy + Math.cos(m.ph) * m.dy;
        m.vx = (m.x - oldX) / Math.max(0.001, dt);
        m.vy = (m.y - oldY) / Math.max(0.001, dt);
      }
      // Crumbling bridges
      for (i = 0; i < L.crumble.length; i++) {
        cb = L.crumble[i];
        if (cb.state === 'shake') {
          cb.timer -= dt;
          if (cb.timer <= 0) {
            cb.state = 'gone'; cb.respawn = 3.2; sfx('crumble');
            puff(cb.x + cb.w / 2, cb.y + 7, 10, '#d97706', 140, 0.45, false);
          }
        } else if (cb.state === 'gone') {
          cb.respawn -= dt;
          if (cb.respawn <= 0) cb.state = 'idle';
        }
      }
      // Plunger springs
      for (i = 0; i < L.springs.length; i++) {
        sp = L.springs[i];
        if (sp.anim > 0) sp.anim = Math.max(0, sp.anim - dt * 4);
        if (mode === 'play' && overlap(p, sp) && p.vy >= -50) {
          p.y = sp.y - p.h;
          p.vy = -860;
          p.onGround = false;
          p.jumping = false;
          p.airJumps = p.maxAirJumps;
          p.sqX = 0.68; p.sqY = 1.38;
          sp.anim = 1;
          sfx('spring');
          puff(sp.x + sp.w / 2, sp.y, 12, '#f87171', 180, 0.4, true);
          addText(sp.x + 12, sp.y - 14, 'BOING!', '#fca5a5');
        }
      }
      // Fan updraft vents
      p.inFan = false;
      for (i = 0; i < L.fans.length; i++) {
        fn = L.fans[i];
        var windZone = { x: fn.x, y: fn.y - fn.reach, w: fn.w, h: fn.reach };
        if (mode === 'play' && overlap(p, windZone)) {
          p.inFan = true;
          p.vy = Math.max(-420, p.vy - 2700 * dt);
          p.airJumps = p.maxAirJumps;
        }
      }
      // Destructible crates (blastable by spray or stomp)
      var sprayBox = null;
      if (p.spraying) {
        var rg = (84 + 10 * cur.upg.power) * (p.mega > 0 ? 1.5 : 1);
        sprayBox = { x: p.face > 0 ? p.x - rg : p.x + p.w, y: p.y - 8, w: rg, h: p.h + 16 };
      }
      for (i = 0; i < L.crates.length; i++) {
        cr = L.crates[i];
        if (cr.broken) continue;
        var hitBySpray = sprayBox && overlap(cr, sprayBox);
        var hitByStomp = mode === 'play' && overlap(p, cr) && (p.mega > 0 || (p.vy > 0 && p.py + p.h <= cr.y + 12));
        if (hitBySpray || hitByStomp) {
          cr.broken = true;
          sfx('crate');
          shake = 0.14;
          puff(cr.x + cr.w / 2, cr.y + cr.h / 2, 16, '#d97706', 210, 0.5, false);
          for (var cK = 0; cK < cr.coins; cK++) {
            L.coins.push({ x: cr.x + 6 + cK * 7, y: cr.y - 8 - (cK % 2) * 10, sx: cr.x, got: false });
          }
          addText(cr.x + 14, cr.y - 10, '+' + cr.coins + '🪙', '#fde047');
          if (hitByStomp && p.mega <= 0) { p.vy = -440; p.airJumps = p.maxAirJumps; }
        }
      }
    }

    function checkDynamicPlatforms() {
      if (p.vy < 0) return;
      var i, m, cb;
      // Stand on moving platforms
      for (i = 0; i < L.movers.length; i++) {
        m = L.movers[i];
        if (p.x + p.w > m.x + 2 && p.x < m.x + m.w - 2 && p.py + p.h <= m.y + 8 && p.y + p.h >= m.y) {
          p.y = m.y - p.h;
          p.vy = 0;
          p.onGround = true;
          p.x += m.vx * (1 / 60);
        }
      }
      // Stand on crumbling bridges
      for (i = 0; i < L.crumble.length; i++) {
        cb = L.crumble[i];
        if (cb.state === 'gone') continue;
        if (p.x + p.w > cb.x + 2 && p.x < cb.x + cb.w - 2 && p.py + p.h <= cb.y + 8 && p.y + p.h >= cb.y) {
          p.y = cb.y - p.h;
          p.vy = 0;
          p.onGround = true;
          if (cb.state === 'idle') { cb.state = 'shake'; cb.timer = 0.65; }
        }
      }
      // Stand on solid crates
      for (i = 0; i < L.crates.length; i++) {
        var cr = L.crates[i];
        if (cr.broken) continue;
        if (p.x + p.w > cr.x + 2 && p.x < cr.x + cr.w - 2 && p.py + p.h <= cr.y + 8 && p.y + p.h >= cr.y) {
          p.y = cr.y - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      }
    }

    /* ---------- enemies ---------- */
    function walk(e, dt, spd, edge) {
      e.vy = Math.min(880, e.vy + 1800 * dt);
      if (edge && e.onGround && !solidAt(Math.floor((e.dir > 0 ? e.x + e.w + 2 : e.x - 2) / TS), Math.floor((e.y + e.h + 4) / TS))) e.dir = -e.dir;
      moveX(e, e.dir * spd * dt); if (e.hitWall) e.dir = -e.dir;
      e.onGround = false; moveY(e, e.vy * dt);
    }
    function updateEnemies(dt) {
      var box = null;
      if (p.spraying) { var rg = (84 + 10 * cur.upg.power) * (p.mega > 0 ? 1.5 : 1); box = { x: p.face > 0 ? p.x - rg : p.x + p.w, y: p.y - 8, w: rg, h: p.h + 16 }; }
      for (var i = 0; i < L.enemies.length; i++) {
        var e = L.enemies[i]; if (!e.alive) continue;
        var far = e.type === 'boss' ? Math.abs(e.x - p.x) > 800 : (e.x < camX - 300 || e.x > camX + viewW + 300);
        if (far) continue;
        e.hurtT -= dt; e.sprayT -= dt; e.flash -= dt; e.t += dt;
        if (e.type === 'blob') walk(e, dt, 50, true);
        else if (e.type === 'spiky') walk(e, dt, 42, true);
        else if (e.type === 'jumper') { e.jt -= dt; if (e.onGround && e.jt <= 0) { e.vy = -560; e.jt = 1.2 + Math.random() * 1.2; } walk(e, dt, 45, true); }
        else if (e.type === 'fly') { e.x = e.sx + Math.sin(e.t * 1.2) * e.range; e.y = e.sy + Math.sin(e.t * 2.4) * 18; e.dir = Math.cos(e.t * 1.2) >= 0 ? 1 : -1; }
        else if (e.type === 'boss') {
          e.bt -= dt; if (e.bt <= 0) { e.bt = 1.2 + Math.random(); e.dir = (p.x + p.w / 2 > e.x + e.w / 2) ? 1 : -1; }
          if (e.x < L.arenaX0) e.dir = 1; if (e.x + e.w > L.arenaX1) e.dir = -1;
          e.jt -= dt; if (e.onGround && e.jt <= 0) { e.vy = -700; e.jt = 1.6 + Math.random() * 1.2; }
          walk(e, dt, 70 + (1 - e.hp / e.maxhp) * 90, false);
        }
        if (e.y > ROWS * TS + 100) { e.alive = false; continue; }
        if (box && e.sprayT <= 0 && overlap(e, box)) {
          e.sprayT = 0.25; e.x -= p.face * 6; dmgEnemy(e, p.mega > 0 || cur.upg.power >= 3 ? 2 : 1); if (!e.alive) continue;
        }
        if (mode === 'play' && overlap(p, e)) {
          if (p.mega > 0) { if (e.hurtT <= 0) { e.hurtT = 0.5; dmgEnemy(e, 2); } }
          else if (p.vy > 0 && e.type !== 'spiky' && (p.py + p.h) <= e.y + 14) {
            if (e.hurtT <= 0) { e.hurtT = 0.4; dmgEnemy(e, 2); }
            p.vy = keys.jump ? -620 : -460; p.jumping = false; p.airJumps = p.maxAirJumps; p.sqX = 0.78; p.sqY = 1.26; sfx('stomp');
          } else hurtPlayer(e.x + e.w / 2);
        }
      }
    }

    /* ---------- player movement (Anti-Skip Balance + 1 Mid-Air Pop Boost) ---------- */
    function updatePlay(dt) {
      var up = cur.upg, dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      var sk = getSkin(cur.skin);
      stageTime += dt; totalPlay += dt; cur.playtime += dt; saveT += dt; if (saveT > 5) { saveT = 0; saveAll(); }
      p.px = p.x; p.py = p.y; p.wasGround = p.onGround;
      if (p.invuln > 0) p.invuln -= dt; if (p.mega > 0) p.mega -= dt; if (p.magnet > 0) p.magnet -= dt;
      if (p.empty && p.fuel >= 16) p.empty = false;

      // Balanced spray fuel drain (54/s on compact 50-unit tank -> ~0.92s burst, requiring platforming & pop-boosts)
      p.spraying = keys.spray && !p.empty && p.fuel > 0;
      if (p.spraying) {
        p.fuel -= 54 * dt;
        if (p.fuel <= 0) { p.fuel = 0; p.empty = true; p.spraying = false; sfx('empty'); }
      } else if (p.onGround) {
        p.fuel = Math.min(p.maxFuel, p.fuel + (55 + up.fuel * 5) * dt);
      }

      var maxRun = 205 * (1 + 0.07 * up.speed) * (p.mega > 0 ? 1.2 : 1);
      if (dir) { p.face = dir; p.vx += dir * (p.onGround ? 2200 : 1500) * dt; }
      else if (!p.spraying) { var fr = (p.onGround ? 2400 : 480) * dt; if (Math.abs(p.vx) <= fr) p.vx = 0; else p.vx -= (p.vx > 0 ? 1 : -1) * fr; }

      if (p.spraying) {
        p.vx += p.face * (1750 + 180 * up.power) * dt;
        sprayS -= dt; if (sprayS <= 0) { sfx('spray'); sprayS = 0.09; }
        for (var k = 0; k < 3; k++) {
          var isFire = p.mega > 0 || (up.power >= 4 && k === 0);
          parts.push({
            x: p.x + p.w / 2 - p.face * 12,
            y: p.y + p.h * 0.56 + (Math.random() - 0.5) * 9,
            vx: -p.face * (150 + Math.random() * 170) + p.vx * 0.15,
            vy: (Math.random() - 0.5) * 100 + 25,
            life: 0.5, max: 0.5,
            size: (isFire ? 6 : 4.5) + Math.random() * 5,
            color: isFire ? (Math.random() < 0.5 ? '#fb923c' : '#fde047') : (Math.random() < 0.5 ? sk.spray1 : sk.spray2),
            g: isFire ? 140 : 290,
            glow: isFire
          });
        }
        if (Math.random() < 0.4 && speedLines.length < 16) {
          speedLines.push({ x: viewW + 40, y: Math.random() * (VIEW_H - 80), len: 40 + Math.random() * 65, v: 900 + Math.random() * 400, life: 0.42 });
        }
      }

      // Controlled horizontal cap so Shift + Jump + Forward cannot skip entire stages
      var lim = p.spraying ? 285 + 22 * up.power : maxRun;
      if (Math.abs(p.vx) > lim) { var ex = Math.min(Math.abs(p.vx) - lim, (p.spraying ? 2500 : 650) * dt); p.vx -= (p.vx > 0 ? 1 : -1) * ex; }

      // Ground jump (with coyote + buffer) AND 1 mid-air Pop Boost jump!
      if (p.onGround) { p.coyote = 0.1; p.airJumps = p.maxAirJumps; }
      else p.coyote -= dt;

      if (keys.jumpPressed) { p.jbuf = 0.12; keys.jumpPressed = false; }
      else p.jbuf -= dt;

      if (p.jbuf > 0) {
        if (p.coyote > 0) {
          // Primary ground jump
          p.vy = -620; p.jbuf = 0; p.coyote = 0; p.onGround = false; p.jumping = true;
          p.sqX = 0.74; p.sqY = 1.3;
          sfx('jump'); puff(p.x + p.w / 2, p.y + p.h, 7, '#e7e5e4', 105, 0.35, false);
        } else if (p.airJumps > 0) {
          // Single mid-air Pop Boost!
          p.airJumps--;
          p.vy = -540; p.jbuf = 0; p.jumping = true;
          p.sqX = 0.72; p.sqY = 1.34;
          sfx('airjump');
          puff(p.x + p.w / 2, p.y + p.h, 14, sk.spray1, 175, 0.42, true);
          addText(p.x + 12, p.y - 6, 'POP!', '#fde047');
        }
      }

      if (!keys.jump && p.jumping && p.vy < -220) { p.vy = -220; p.jumping = false; }
      p.vy += 1820 * dt;

      // Jet spray stabilizes fall / slight hover rather than infinite upward climb
      if (p.spraying) {
        var lift = keys.down ? 0 : (p.vy > 0 ? 2750 : 1450);
        var cap = keys.jump ? -75 : 15;
        if (p.vy > cap) p.vy = Math.max(cap, p.vy - lift * dt);
      }
      if (p.vy > 880) p.vy = 880;

      moveX(p, p.vx * dt);
      p.onGround = false; moveY(p, p.vy * dt);
      checkDynamicPlatforms();

      if (p.onGround && !p.wasGround) {
        p.sqX = 1.28; p.sqY = 0.74;
        puff(p.x + p.w / 2, p.y + p.h, 5, '#d6d3d1', 80, 0.28, false);
      }
      if (p.onGround) { p.jumping = false; p.airJumps = p.maxAirJumps; }

      updateObstacles(dt);

      // hazards
      var c0 = Math.floor(p.x / TS), c1 = Math.floor((p.x + p.w) / TS), r0 = Math.floor(p.y / TS), r1 = Math.floor((p.y + p.h) / TS);
      for (var c = c0; c <= c1; c++) for (var r = r0; r <= r1; r++) {
        if (c >= 0 && c < L.cols && r >= 0 && r < ROWS && L.grid[c][r] === 3 && overlap(p, { x: c * TS + 6, y: r * TS + 14, w: TS - 12, h: TS - 14 })) hurtPlayer(c * TS + 16);
      }
      if (p.y > ROWS * TS + 80) { die(); return; }
      updateEnemies(dt);

      // coins
      var pcx = p.x + p.w / 2, pcy = p.y + p.h / 2;
      for (var i = 0; i < L.coins.length; i++) {
        var co = L.coins[i]; if (co.got || co.x < camX - 200 || co.x > camX + viewW + 200) continue;
        if (p.magnet > 0) { var dx = pcx - co.x, dy = pcy - co.y, d = Math.sqrt(dx * dx + dy * dy) || 1; if (d < 185) { co.x += dx / d * 380 * dt; co.y += dy / d * 380 * dt; } }
        if (Math.abs(co.x - pcx) < 20 && Math.abs(co.y - pcy) < 24) { co.got = true; stageCoins++; sfx('coin'); puff(co.x, co.y, 6, '#fde047', 135, 0.35, true); }
      }
      for (var j = 0; j < L.pickups.length; j++) {
        var pk = L.pickups[j]; if (pk.got || Math.abs(pk.x - pcx) > 24 || Math.abs(pk.y - pcy) > 28) continue;
        pk.got = true; sfx('power'); puff(pk.x, pk.y, 14, '#fde047', 180, 0.5, true);
        if (pk.type === 'mega') { p.mega = 8 + 2 * up.mega; addText(pk.x, pk.y - 14, '🔥 MEGA BLAST!', '#fb923c'); }
        else if (pk.type === 'shield') { p.shield = true; addText(pk.x, pk.y - 14, '🛡 SHIELD!', '#60a5fa'); }
        else if (pk.type === 'magnet') { p.magnet = 10; addText(pk.x, pk.y - 14, '🧲 MAGNET!', '#f87171'); }
        else { p.hp = Math.min(p.maxHp, p.hp + 1); addText(pk.x, pk.y - 14, '+1 ❤️', '#f87171'); }
      }
      for (var q = 0; q < L.cps.length; q++) {
        var cp = L.cps[q];
        if (!cp.on && q > cpIndex && pcx > cp.x && Math.abs(p.y + p.h - cp.y) < 100) {
          cp.on = true; cpIndex = q; cur.coins += stageCoins - stageBanked; stageBanked = stageCoins; cpKills = stageKills;
          sfx('cp'); puff(cp.x, cp.y - 40, 18, '#4ade80', 180, 0.6, true); addText(cp.x - 30, cp.y - 90, '🚩 CHECKPOINT!', '#4ade80'); saveAll();
        }
      }
      if (L.flag.active && Math.abs(pcx - L.flag.x) < 26 && p.y + p.h > L.flag.y - 140) { clearStage(); return; }
      var tx = p.x + p.w / 2 - viewW * 0.38 + p.vx * 0.15;
      camX += (tx - camX) * Math.min(1, dt * 6);
      camX = clamp(camX, 0, Math.max(0, L.cols * TS - viewW));
    }

    function update(dt) {
      clock += dt; blinkT -= dt; if (blinkT < -0.15) blinkT = 2 + Math.random() * 2;
      if (mode === 'loading') {
        loadTimer += dt;
        var prog = Math.min(100, Math.floor((loadTimer / 1.1) * 100));
        var barEl = document.getElementById('pbo-lbar'), pctEl = document.getElementById('pbo-lpct');
        if (barEl) barEl.style.width = prog + '%';
        if (pctEl) pctEl.textContent = (prog < 100 ? 'PRESSURIZING TANKS... ' : 'READY TO BLAST! ') + prog + '%';
        if (loadTimer >= 1.2) {
          loadScreen.classList.add('hide');
          setTimeout(function () { if (loadScreen.parentNode) loadScreen.parentNode.removeChild(loadScreen); }, 480);
          setMode('ui');
          showMenu();
        }
      } else if (mode === 'play') updatePlay(dt);
      else if (mode === 'dead') { deadT -= dt; if (deadT <= 0) respawn(); }
      else menuScroll += dt * 55;
      updateFx(dt);
    }

    /* ---------- rendering (Rich Backgrounds, Obstacles & Dynamic Lighting) ---------- */
    function resize() {
      W = root.clientWidth || container.clientWidth || window.innerWidth || 800;
      H = root.clientHeight || container.clientHeight || window.innerHeight || 600;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr);
      lightCv.width = cv.width; lightCv.height = cv.height;
      scale = Math.min(H / VIEW_H, W / MIN_VIEW_W); viewW = W / scale; viewH = H / scale; offY = viewH - VIEW_H;
    }
    function onResize() { resize(); clearTimeout(fsTimer); fsTimer = setTimeout(resize, 120); }

    function drawBg(cx) {
      var pal = PAL[((L ? stageNum : 1) - 1) % 5];
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);

      // 3-stop atmospheric sky gradient
      var g = ctx.createLinearGradient(0, 0, 0, viewH);
      g.addColorStop(0, pal.s1);
      g.addColorStop(0.6, pal.s2);
      g.addColorStop(1, pal.s3);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, viewW, viewH);

      // Starfield & Aurora ribbons in dark/night/magma stages
      if (pal.dark > 0.1) {
        for (var s = 0; s < stars.length; s++) {
          var st0 = stars[s];
          var sx = ((st0.x - cx * 0.04) % (viewW + 40) + (viewW + 40)) % (viewW + 40) - 20;
          ctx.globalAlpha = (0.35 + 0.65 * Math.abs(Math.sin(clock * 2.2 + st0.ph))) * Math.min(1, pal.dark * 2.2);
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(sx, st0.y, st0.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Subtle animated aurora wave
        var aur = ctx.createLinearGradient(0, 40, 0, 210);
        aur.addColorStop(0, 'rgba(34,211,238,0)');
        aur.addColorStop(0.5, pal.glow);
        aur.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = aur;
        ctx.beginPath(); ctx.moveTo(0, 140);
        for (var ax = 0; ax <= viewW + 40; ax += 40) {
          ctx.lineTo(ax, 110 + Math.sin((ax + cx * 0.08) * 0.01 + clock * 1.4) * 32);
        }
        ctx.lineTo(viewW + 40, 220); ctx.lineTo(0, 220); ctx.closePath(); ctx.fill();
      }

      // Celestial sun / moon with god-ray sunburst
      var sunX = viewW * 0.78, sunY = 92;
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(clock * 0.06);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (var grI = 0; grI < 10; grI++) {
        ctx.rotate(Math.PI / 5);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-22, -320); ctx.lineTo(22, -320); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      var halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 155);
      halo.addColorStop(0, pal.glow);
      halo.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(sunX - 155, sunY - 155, 310, 310);
      ctx.fillStyle = pal.sun;
      ctx.beginPath(); ctx.arc(sunX, sunY, 32, 0, Math.PI * 2); ctx.fill();

      // Parallax drifting clouds
      for (var i = 0; i < 7; i++) {
        var m = viewW + 340, x = (((i * 270 - cx * 0.12 + clock * 8) % m) + m) % m - 170, y = 52 + (i * 57) % 140;
        ctx.fillStyle = pal.dark > 0.2 ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.62)';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.arc(x + 24, y - 8, 28, 0, Math.PI * 2);
        ctx.arc(x + 52, y, 21, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3-layer parallax mountain & hill silhouettes
      ctx.fillStyle = pal.hill0;
      ctx.beginPath(); ctx.moveTo(0, viewH);
      for (var xx0 = 0; xx0 <= viewW + 32; xx0 += 32) {
        var wx0 = xx0 + cx * 0.14;
        ctx.lineTo(xx0, viewH - 285 + Math.sin(wx0 * 0.0032) * 75 + Math.cos(wx0 * 0.009) * 30);
      }
      ctx.lineTo(viewW + 32, viewH); ctx.fill();

      ctx.fillStyle = pal.hill1;
      ctx.beginPath(); ctx.moveTo(0, viewH);
      for (var xx1 = 0; xx1 <= viewW + 24; xx1 += 24) {
        var wx1 = xx1 + cx * 0.24;
        ctx.lineTo(xx1, viewH - 230 + Math.sin(wx1 * 0.0048) * 58 + Math.cos(wx1 * 0.012) * 22);
      }
      ctx.lineTo(viewW + 24, viewH); ctx.fill();

      ctx.fillStyle = pal.hill2;
      ctx.beginPath(); ctx.moveTo(0, viewH);
      for (var xx2 = 0; xx2 <= viewW + 20; xx2 += 20) {
        var wx2 = xx2 + cx * 0.38;
        ctx.lineTo(xx2, viewH - 172 + Math.sin(wx2 * 0.0072) * 40 + Math.sin(wx2 * 0.019) * 14);
      }
      ctx.lineTo(viewW + 20, viewH); ctx.fill();
    }

    function drawTilesAndObstacles() {
      var pal = PAL[(stageNum - 1) % 5];
      var c0 = Math.max(0, Math.floor(camX / TS) - 1), c1 = Math.min(L.cols - 1, Math.floor((camX + viewW) / TS) + 1);

      // Grass tufts & flowers
      L.decor.forEach(function (d) {
        if (d.x < camX - 30 || d.x > camX + viewW + 30) return;
        var sway = Math.sin(clock * 3.5 + d.x * 0.05) * 2.5;
        ctx.strokeStyle = pal.grass; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 4 + sway, d.y - 9 * d.s);
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + sway, d.y - 12 * d.s);
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + 4 + sway, d.y - 8 * d.s);
        ctx.stroke();
        if (d.type === 1) {
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(d.x + sway, d.y - 13 * d.s, 3, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Stage torches
      L.torches.forEach(function (tr) {
        if (tr.x < camX - 40 || tr.x > camX + viewW + 40) return;
        ctx.fillStyle = '#451a03'; ctx.fillRect(tr.x - 3, tr.y, 6, 36);
        var flk = Math.sin(clock * 24 + tr.x) * 2;
        ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(tr.x, tr.y - 2, 7 + flk * 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(tr.x, tr.y - 2, 3.8, 0, Math.PI * 2); ctx.fill();
      });

      for (var c = c0; c <= c1; c++) {
        var col = L.grid[c];
        for (var r = 0; r < ROWS; r++) {
          var t = col[r]; if (!t) continue; var x = c * TS, y = r * TS;
          if (t === 1) {
            ctx.fillStyle = pal.dirt; ctx.fillRect(x, y, TS, TS);
            ctx.fillStyle = pal.dirt2;
            ctx.beginPath(); ctx.arc(x + 9, y + 19, 3.2, 0, Math.PI * 2); ctx.arc(x + 23, y + 25, 2.5, 0, Math.PI * 2); ctx.fill();
            var ab = r > 0 ? col[r - 1] : 0;
            if (ab !== 1 && ab !== 2) {
              ctx.fillStyle = pal.grass2; ctx.fillRect(x, y, TS, 11);
              ctx.fillStyle = pal.grass; ctx.fillRect(x, y, TS, 7);
              ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x, y, TS, 2.5);
            }
          } else if (t === 2) {
            var bg = ctx.createLinearGradient(x, y, x, y + TS);
            bg.addColorStop(0, '#f59e0b'); bg.addColorStop(1, '#92400e');
            ctx.fillStyle = bg; ctx.fillRect(x, y, TS, TS);
            ctx.fillStyle = '#fef08a'; ctx.fillRect(x, y, TS, 4);
            ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, TS - 2, TS - 2);
          } else if (t === 3) {
            for (var k = 0; k < 3; k++) {
              var sx0 = x + k * 10.6;
              ctx.fillStyle = '#e4e4e7'; ctx.strokeStyle = '#27272a'; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(sx0, y + TS); ctx.lineTo(sx0 + 5.3, y + 5); ctx.lineTo(sx0 + 10.6, y + TS); ctx.closePath(); ctx.fill(); ctx.stroke();
              ctx.fillStyle = '#ef4444';
              ctx.beginPath(); ctx.moveTo(sx0 + 3.2, y + 13); ctx.lineTo(sx0 + 5.3, y + 5); ctx.lineTo(sx0 + 7.4, y + 13); ctx.closePath(); ctx.fill();
            }
          }
        }
      }

      // Moving Platforms
      L.movers.forEach(function (m) {
        if (m.x + m.w < camX - 40 || m.x > camX + viewW + 40) return;
        ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2;
        rrect(ctx, m.x, m.y, m.w, m.h, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(m.x + 6, m.y + 3, m.w - 12, 4);
      });

      // Crumbling Bridges
      L.crumble.forEach(function (cb) {
        if (cb.state === 'gone' || cb.x + cb.w < camX - 40 || cb.x > camX + viewW + 40) return;
        var jx = cb.state === 'shake' ? (Math.random() - 0.5) * 4 : 0;
        ctx.fillStyle = cb.state === 'shake' ? '#fca5a5' : '#d97706';
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 1.8;
        rrect(ctx, cb.x + jx, cb.y, cb.w, cb.h, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cb.x + 8 + jx, cb.y + 2); ctx.lineTo(cb.x + 16 + jx, cb.y + 11); ctx.stroke();
      });

      // Plunger Springs
      L.springs.forEach(function (sp) {
        if (sp.x + sp.w < camX - 40 || sp.x > camX + viewW + 40) return;
        var ext = sp.anim * 10;
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(sp.x + 10, sp.y - ext, 6, sp.h + ext);
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2;
        rrect(ctx, sp.x, sp.y - ext, sp.w, 8, 4); ctx.fill(); ctx.stroke();
      });

      // Fan Vents & Rising Wind Streams
      L.fans.forEach(function (fn) {
        if (fn.x + fn.w < camX - 40 || fn.x > camX + viewW + 40) return;
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
        rrect(ctx, fn.x, fn.y, fn.w, fn.h, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(186,230,253,0.45)'; ctx.lineWidth = 2;
        for (var wI = 0; wI < 3; wI++) {
          var wy = fn.y - ((clock * 170 + wI * (fn.reach / 3)) % fn.reach);
          ctx.beginPath(); ctx.moveTo(fn.x + 6 + wI * 8, wy); ctx.lineTo(fn.x + 6 + wI * 8, wy - 18); ctx.stroke();
        }
      });

      // Destructible Crates
      L.crates.forEach(function (cr) {
        if (cr.broken || cr.x + cr.w < camX - 40 || cr.x > camX + viewW + 40) return;
        ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
        rrect(ctx, cr.x, cr.y, cr.w, cr.h, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cr.x + 3, cr.y + 3); ctx.lineTo(cr.x + cr.w - 3, cr.y + cr.h - 3);
        ctx.moveTo(cr.x + cr.w - 3, cr.y + 3); ctx.lineTo(cr.x + 3, cr.y + cr.h - 3); ctx.stroke();
      });
    }

    function drawDynamicLighting(sx, sy) {
      var pal = PAL[(stageNum - 1) % 5];
      var sk = getSkin(cur ? cur.skin : 'classic');
      if (pal.dark <= 0.02 && !p.spraying && p.mega <= 0 && !sk.glow) return;

      lightCtx.setTransform(1, 0, 0, 1, 0, 0);
      lightCtx.clearRect(0, 0, lightCv.width, lightCv.height);

      // Ambient biome darkness overlay
      if (pal.dark > 0.02) {
        lightCtx.fillStyle = 'rgba(4, 7, 18, ' + pal.dark + ')';
        lightCtx.fillRect(0, 0, lightCv.width, lightCv.height);

        // Cut out warm light pools around player, torches, coins, checkpoints & goal flag
        lightCtx.globalCompositeOperation = 'destination-out';
        lightCtx.setTransform(dpr * scale, 0, 0, dpr * scale, (-camX + sx) * dpr * scale, (offY + sy) * dpr * scale);

        function punchLight(lx, ly, rad, strength) {
          var lg = lightCtx.createRadialGradient(lx, ly, rad * 0.1, lx, ly, rad);
          lg.addColorStop(0, 'rgba(0,0,0,' + (strength || 1) + ')');
          lg.addColorStop(1, 'rgba(0,0,0,0)');
          lightCtx.fillStyle = lg;
          lightCtx.beginPath(); lightCtx.arc(lx, ly, rad, 0, Math.PI * 2); lightCtx.fill();
        }

        // Player dynamic lantern aura (expands during spray or Mega Blast)
        var pRad = p.mega > 0 ? 220 : (p.spraying ? 175 : 135);
        punchLight(p.x + p.w / 2, p.y + p.h / 2, pRad, 1);

        L.torches.forEach(function (tr) {
          if (tr.x > camX - 150 && tr.x < camX + viewW + 150) punchLight(tr.x, tr.y - 4, 115 + Math.sin(clock * 20) * 6, 0.9);
        });
        L.cps.forEach(function (cp) {
          if (cp.on && cp.x > camX - 150 && cp.x < camX + viewW + 150) punchLight(cp.x + 15, cp.y - 50, 120, 0.85);
        });
        if (L.flag.active) punchLight(L.flag.x + 15, L.flag.y - 100, 160, 0.95);
        for (var i = 0; i < L.coins.length; i++) {
          var co = L.coins[i];
          if (!co.got && co.x > camX - 60 && co.x < camX + viewW + 60) punchLight(co.x, co.y, 34, 0.65);
        }
        lightCtx.globalCompositeOperation = 'source-over';
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(lightCv, 0, 0);
      }

      // Additive colored rim-light glow around player & jet plume
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, (-camX + sx) * dpr * scale, (offY + sy) * dpr * scale);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (p.spraying || p.mega > 0 || sk.glow) {
        var glowCol = p.mega > 0 ? 'rgba(251,146,60,0.34)' : (sk.glow || 'rgba(250,204,21,0.22)');
        var pg = ctx.createRadialGradient(p.x + p.w / 2, p.y + p.h / 2, 6, p.x + p.w / 2, p.y + p.h / 2, p.mega > 0 ? 78 : 54);
        pg.addColorStop(0, glowCol); pg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + p.h / 2, p.mega > 0 ? 78 : 54, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawFlagPole(x, y, h, color, wave, glow) {
      if (glow) {
        var gl = ctx.createRadialGradient(x + 14, y - h + 14, 4, x + 14, y - h + 14, 48);
        gl.addColorStop(0, 'rgba(250,204,21,0.55)'); gl.addColorStop(1, 'rgba(250,204,21,0)');
        ctx.fillStyle = gl; ctx.fillRect(x - 34, y - h - 34, 96, 96);
      }
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
      ctx.fillRect(x - 2.5, y - h, 5, h); ctx.strokeRect(x - 2.5, y - h, 5, h);
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(x, y - h - 3, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = color; ctx.beginPath();
      ctx.moveTo(x + 2.5, y - h);
      ctx.quadraticCurveTo(x + 22, y - h + 4 - wave, x + 44, y - h + 13 + wave);
      ctx.quadraticCurveTo(x + 22, y - h + 20 - wave, x + 2.5, y - h + 28);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    function drawEnemy(e) {
      var x = e.x, y = e.y, w = e.w, h = e.h, d = e.dir || 1, bob = Math.sin(clock * 8 + e.sx) * 1.6;
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(15,23,42,0.75)';
      function eyes(ey, ang) {
        [0.3, 0.7].forEach(function (f) {
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + w * f, ey, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(x + w * f + d * 1.4, ey + 0.5, 2.1, 0, Math.PI * 2); ctx.fill();
          if (ang) { ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w * f - 5 * (f < 0.5 ? 1 : -1), ey - 7); ctx.lineTo(x + w * f + 4 * (f < 0.5 ? 1 : -1), ey - 3); ctx.stroke(); }
        });
      }
      if (e.type === 'blob') {
        var bg = ctx.createLinearGradient(x, y, x, y + h);
        bg.addColorStop(0, '#86efac'); bg.addColorStop(1, '#16a34a');
        ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.quadraticCurveTo(x, y + bob, x + w / 2, y + bob); ctx.quadraticCurveTo(x + w, y + bob, x + w, y + h); ctx.closePath(); ctx.fill(); ctx.stroke(); eyes(y + h * 0.5, false);
      } else if (e.type === 'spiky') {
        ctx.fillStyle = '#e4e4e7';
        for (var i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 5, y + 8); ctx.lineTo(x + i * w / 5 + w / 10, y - 6); ctx.lineTo(x + (i + 1) * w / 5, y + 8); ctx.fill(); ctx.stroke(); }
        var sg = ctx.createLinearGradient(x, y + 6, x, y + h);
        sg.addColorStop(0, '#f87171'); sg.addColorStop(1, '#b91c1c');
        ctx.fillStyle = sg; rrect(ctx, x, y + 6, w, h - 6, 4); ctx.fill(); ctx.stroke(); eyes(y + h * 0.52, true);
      } else if (e.type === 'fly') {
        ctx.fillStyle = 'rgba(224,242,254,0.88)'; var fl = Math.sin(clock * 32) * 5;
        ctx.beginPath(); ctx.ellipse(x + w * 0.35, y - 2, 8, 6 + fl, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x + w * 0.65, y - 2, 8, 6 + fl, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b'; ctx.fillRect(x + w * 0.4, y + 2, 4, h - 4); ctx.fillRect(x + w * 0.62, y + 3, 4, h - 6); eyes(y + h * 0.4, true);
      } else if (e.type === 'jumper') {
        var sq = e.onGround ? 0 : -3;
        var jg = ctx.createLinearGradient(x, y, x, y + h);
        jg.addColorStop(0, '#c4b5fd'); jg.addColorStop(1, '#7c3aed');
        ctx.fillStyle = jg; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2 + 2, w / 2, h / 2 + sq, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        eyes(y + 7, false); ctx.strokeStyle = '#2e1065'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.64, 6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      } else if (e.type === 'boss') {
        var ba = ctx.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, w * 0.95);
        ba.addColorStop(0, 'rgba(239,68,68,0.35)'); ba.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.fillStyle = ba; ctx.fillRect(x - 30, y - 30, w + 60, h + 60);

        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
        rrect(ctx, d > 0 ? x : x + w * 0.55, y, w * 0.45, h * 0.6, 6); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.68, w / 2, h * 0.32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.ellipse(x + w / 2 + d * 8, y + h * 0.6, w * 0.3, h * 0.12, 0, 0, Math.PI * 2); ctx.fill();
        [-1, 1].forEach(function (s2) {
          var ex = x + w / 2 + d * 8 + s2 * 10;
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex, y + h * 0.4, 6.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(ex + d * 1.5, y + h * 0.4, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex - s2 * 6, y + h * 0.4 - 10); ctx.lineTo(ex + s2 * 5, y + h * 0.4 - 5); ctx.stroke();
        });
      }
      if (e.flash > 0) { ctx.fillStyle = 'rgba(255,255,255,0.65)'; rrect(ctx, x, y, w, h, 6); ctx.fill(); }
    }

    function heart(x, y, s, color) {
      ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y + s * 0.35);
      ctx.bezierCurveTo(x - s, y - s * 0.5, x - s * 0.2, y - s * 1.1, x, y - s * 0.3);
      ctx.bezierCurveTo(x + s * 0.2, y - s * 1.1, x + s, y - s * 0.5, x, y + s * 0.35); ctx.fill();
    }

    function drawHUD() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var u = clamp(W / 900, 0.76, 1.18), i;

      var podW = Math.max(205, (p.maxHp * 24 + 34)) * u, podH = 128 * u;
      ctx.fillStyle = 'rgba(9, 13, 24, 0.74)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.5;
      rrect(ctx, 10 * u, 10 * u, podW, podH, 14 * u);
      ctx.fill(); ctx.stroke();

      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      for (i = 0; i < p.maxHp; i++) heart(28 * u + i * 24 * u, 28 * u, 10.5 * u, i < p.hp ? '#ef4444' : 'rgba(255,255,255,0.16)');

      // Pop Boost Jump indicator dot on top right of pod
      ctx.fillStyle = p.airJumps > 0 ? '#38bdf8' : 'rgba(255,255,255,0.18)';
      ctx.beginPath(); ctx.arc(podW - 8 * u, 28 * u, 6 * u, 0, Math.PI * 2); ctx.fill();

      // Fuel Gauge
      var bx = 20 * u, by = 46 * u, bw = podW - 22 * u, bh = 14 * u;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      rrect(ctx, bx, by, bw, bh, 7 * u); ctx.fill();
      var fRatio = clamp(p.fuel / p.maxFuel, 0, 1);
      if (fRatio > 0) {
        var fg = ctx.createLinearGradient(bx, by, bx + bw, by);
        if (p.empty) { fg.addColorStop(0, '#ef4444'); fg.addColorStop(1, '#b91c1c'); }
        else { fg.addColorStop(0, '#22d3ee'); fg.addColorStop(0.6, '#facc15'); fg.addColorStop(1, '#f97316'); }
        ctx.fillStyle = fg;
        rrect(ctx, bx + 1.5, by + 1.5, Math.max(6, (bw - 3) * fRatio), bh - 3, 6 * u); ctx.fill();
      }
      ctx.fillStyle = '#fff'; ctx.font = '800 ' + 9.5 * u + 'px system-ui,sans-serif';
      ctx.fillText(p.empty ? 'RECHARGING...' : 'JET FUEL', bx + 7 * u, by + bh / 2 + 0.5);

      ctx.font = '800 ' + 14 * u + 'px system-ui,sans-serif';
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(27 * u, 77 * u, 6.5 * u, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillText((cur.coins + stageCoins - stageBanked) + '  (+' + stageCoins + ')', 39 * u, 77 * u);
      ctx.font = '700 ' + 12.5 * u + 'px system-ui,sans-serif';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText('⭐ ' + (cur.score + stageCoins * 10 + stageKills * 50).toLocaleString(), 20 * u, 98 * u);
      ctx.font = '600 ' + 11 * u + 'px system-ui,sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('⏱ ' + fmtTime(totalPlay) + '  •  POP: ' + (p.airJumps > 0 ? 'READY' : 'USED'), 20 * u, 118 * u);

      // Top-Center Stage Progress Pill
      var prog = clamp((p.x + p.w / 2) / Math.max(1, L.flag.x), 0, 1);
      var pillW = 210 * u, pillH = 38 * u, pillX = W / 2 - pillW / 2, pillY = 10 * u;
      ctx.fillStyle = 'rgba(9, 13, 24, 0.74)';
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      rrect(ctx, pillX, pillY, pillW, pillH, 19 * u); ctx.fill(); ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '900 ' + 13.5 * u + 'px system-ui,sans-serif';
      ctx.fillStyle = '#fde047';
      ctx.fillText('STAGE ' + stageNum + '  •  ' + stageTime.toFixed(1) + 's', W / 2, pillY + 13 * u);

      var mpW = pillW - 36 * u, mpX = W / 2 - mpW / 2, mpY = pillY + 25 * u;
      ctx.fillStyle = 'rgba(255,255,255,0.14)'; rrect(ctx, mpX, mpY, mpW, 5 * u, 3 * u); ctx.fill();
      ctx.fillStyle = '#4ade80'; rrect(ctx, mpX, mpY, Math.max(5 * u, mpW * prog), 5 * u, 3 * u); ctx.fill();

      var yy = 60 * u; ctx.font = '800 ' + 12.5 * u + 'px system-ui,sans-serif';
      function badge(txt, col) {
        var bw0 = ctx.measureText(txt).width + 20 * u;
        ctx.fillStyle = 'rgba(9,13,24,0.78)'; ctx.strokeStyle = col; ctx.lineWidth = 1.5;
        rrect(ctx, W / 2 - bw0 / 2, yy - 11 * u, bw0, 22 * u, 11 * u); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.fillText(txt, W / 2, yy); yy += 26 * u;
      }
      if (p.mega > 0) badge('🔥 MEGA BLAST ' + p.mega.toFixed(1) + 's', '#fb923c');
      if (p.shield) badge('🛡 SHIELD ACTIVE', '#60a5fa');
      if (p.magnet > 0) badge('🧲 MAGNET ' + p.magnet.toFixed(0) + 's', '#f87171');

      if (L.boss && L.bossE.alive && p.x > L.arenaX0 - 300) {
        var bw2 = Math.min(380, W * 0.62), f = clamp(L.bossE.hp / L.bossE.maxhp, 0, 1);
        ctx.fillStyle = 'rgba(9,13,24,0.85)'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
        rrect(ctx, W / 2 - bw2 / 2 - 4, H - 44 * u - 4, bw2 + 8, 24 * u + 8, 12 * u); ctx.fill(); ctx.stroke();
        var bgrad = ctx.createLinearGradient(W / 2 - bw2 / 2, 0, W / 2 + bw2 / 2, 0);
        bgrad.addColorStop(0, '#ef4444'); bgrad.addColorStop(1, '#f97316');
        ctx.fillStyle = bgrad;
        rrect(ctx, W / 2 - bw2 / 2, H - 44 * u, bw2 * f, 24 * u, 9 * u); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '900 ' + 12 * u + 'px system-ui,sans-serif';
        ctx.fillText('👹 TOILET TITAN  (' + L.bossE.hp + '/' + L.bossE.maxhp + ')', W / 2, H - 32 * u);
      }

      if (banner) {
        ctx.globalAlpha = Math.min(1, banner.t);
        ctx.font = '900 ' + 42 * u + 'px "Arial Black",system-ui,sans-serif';
        ctx.strokeStyle = 'rgba(9,13,24,0.88)'; ctx.lineWidth = 8;
        ctx.strokeText(banner.text, W / 2, H * 0.28);
        ctx.fillStyle = '#fde047'; ctx.fillText(banner.text, W / 2, H * 0.28);
        if (banner.sub) {
          ctx.font = '800 ' + 15 * u + 'px system-ui,sans-serif'; ctx.lineWidth = 4;
          ctx.strokeText(banner.sub, W / 2, H * 0.28 + 34 * u);
          ctx.fillStyle = '#38bdf8'; ctx.fillText(banner.sub, W / 2, H * 0.28 + 34 * u);
        }
        ctx.globalAlpha = 1;
      }

      if (mode === 'dead') {
        ctx.font = '900 ' + 30 * u + 'px system-ui,sans-serif';
        ctx.strokeStyle = 'rgba(0,0,0,0.75)'; ctx.lineWidth = 6;
        ctx.strokeText('Back to checkpoint...', W / 2, H * 0.45);
        ctx.fillStyle = '#fca5a5'; ctx.fillText('Back to checkpoint...', W / 2, H * 0.45);
      }
    }

    function render() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      if (!L || mode === 'ui' || mode === 'loading') { drawBg(menuScroll); return; }
      drawBg(camX);

      if (speedLines.length > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2;
        speedLines.forEach(function (sl) {
          ctx.globalAlpha = clamp(sl.life * 2, 0, 0.5);
          ctx.beginPath(); ctx.moveTo(sl.x, sl.y); ctx.lineTo(sl.x + sl.len, sl.y); ctx.stroke();
        });
        ctx.restore();
      }

      var sx = shake > 0 ? (Math.random() - 0.5) * 9 : 0, sy = shake > 0 ? (Math.random() - 0.5) * 9 : 0;
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, (-camX + sx) * dpr * scale, (offY + sy) * dpr * scale);
      drawTilesAndObstacles();

      L.hints.forEach(function (h) {
        ctx.font = '800 14px system-ui,sans-serif';
        var tw = ctx.measureText(h.text).width + 24;
        ctx.fillStyle = 'rgba(9,13,24,0.82)'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
        rrect(ctx, h.x - 12, GROUND * TS - 112, tw, 32, 10); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fef08a';
        ctx.fillText(h.text, h.x, GROUND * TS - 96);
      });

      L.cps.forEach(function (c) { drawFlagPole(c.x, c.y, 64, c.on ? '#22c55e' : '#ef4444', Math.sin(clock * 5) * 3, c.on); });
      drawFlagPole(L.flag.x, L.flag.y, 134, L.flag.active ? '#facc15' : '#64748b', Math.sin(clock * 5) * 4, L.flag.active);

      var i, o;
      for (i = 0; i < L.coins.length; i++) {
        o = L.coins[i]; if (o.got || o.x < camX - 40 || o.x > camX + viewW + 40) continue;
        var cw = Math.abs(Math.cos(clock * 4.5 + o.sx)) * 7.5 + 2.2;
        ctx.fillStyle = 'rgba(250,204,21,0.22)'; ctx.beginPath(); ctx.arc(o.x, o.y, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(o.x, o.y, cw, 8.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1.8; ctx.stroke();
        if (cw > 5) { ctx.fillStyle = '#fef9c3'; ctx.fillRect(o.x - 1, o.y - 4, 2, 8); }
      }

      for (i = 0; i < L.pickups.length; i++) {
        o = L.pickups[i]; if (o.got || o.x < camX - 40 || o.x > camX + viewW + 40) continue;
        var by2 = o.y + Math.sin(clock * 4 + o.sx) * 4.5, col = { mega: '#f97316', shield: '#3b82f6', magnet: '#ef4444', heart: '#ec4899' }[o.type];
        ctx.fillStyle = col; ctx.globalAlpha = 0.28; ctx.beginPath(); ctx.arc(o.x, by2, 22, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(o.x, by2, 14, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '900 14px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText({ mega: '🔥', shield: '🛡', magnet: '🧲', heart: '❤' }[o.type], o.x, by2 + 1);
      }

      for (i = 0; i < L.enemies.length; i++) { o = L.enemies[i]; if (o.alive && o.x > camX - 120 && o.x < camX + viewW + 120) drawEnemy(o); }

      for (i = 0; i < parts.length; i++) {
        o = parts[i];
        ctx.globalAlpha = clamp(o.life / o.max, 0, 1);
        ctx.fillStyle = o.color;
        ctx.beginPath(); ctx.arc(o.x, o.y, o.size * (0.45 + 0.55 * o.life / o.max), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (mode !== 'dead' && !(p.invuln > 0 && Math.floor(clock * 20) % 2)) {
        drawPoop(ctx, p.x + p.w / 2, p.y + p.h + 1, 1.0, p.face, blinkT < 0, p.sqX, p.sqY, p.spraying, cur ? cur.skin : 'classic', clock);
        if (p.shield) {
          ctx.strokeStyle = 'rgba(96,165,250,0.95)'; ctx.fillStyle = 'rgba(96,165,250,0.16)'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(p.x + 12, p.y + 15, 25 + Math.sin(clock * 8) * 1.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }

      drawDynamicLighting(sx, sy);

      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, (-camX + sx) * dpr * scale, (offY + sy) * dpr * scale);
      ctx.textAlign = 'center'; ctx.font = '900 16px system-ui,sans-serif'; ctx.lineWidth = 4;
      texts.forEach(function (t) { ctx.globalAlpha = clamp(t.life, 0, 1); ctx.strokeStyle = 'rgba(9,13,24,0.88)'; ctx.fillStyle = t.color; ctx.strokeText(t.s, t.x, t.y); ctx.fillText(t.s, t.x, t.y); });
      ctx.globalAlpha = 1;
      drawHUD();
    }

    /* ---------- input / loop ---------- */
    var KEYMAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump', ArrowDown: 'down', KeyS: 'down', KeyX: 'spray', ShiftLeft: 'spray', ShiftRight: 'spray', KeyJ: 'spray', KeyK: 'spray' };
    function onKeyDown(e) {
      if (e.target && e.target.tagName === 'INPUT') return;
      initAudio();
      var k = KEYMAP[e.code];
      if (k) {
        if (mode === 'play' || mode === 'dead') { e.preventDefault(); if (k === 'jump' && !keys.jump) keys.jumpPressed = true; keys[k] = true; }
        return;
      }
      if (e.code === 'KeyR') restartStage();
      else if (e.code === 'KeyM') toggleMute();
      else if (e.code === 'KeyP' || e.code === 'Escape') { if (mode === 'play') pauseGame(); else if (mode === 'paused') resumeGame(); }
    }
    function onKeyUp(e) { var k = KEYMAP[e.code]; if (k) keys[k] = false; }
    function onBlur() { keys.left = keys.right = keys.jump = keys.down = keys.spray = false; if (mode === 'play') pauseGame(); }
    function onUnload() { saveAll(); }
    function frame(t) {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      if (!last) last = t;
      var dt = Math.min(0.033, Math.max(0, (t - last) / 1000)); last = t;
      update(dt); render();
    }
    window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize); window.addEventListener('blur', onBlur);
    window.addEventListener('beforeunload', onUnload); document.addEventListener('fullscreenchange', onResize);
    resize(); setMode('loading');
    raf = requestAnimationFrame(frame);

    return function cleanup() {
      alive = false; cancelAnimationFrame(raf); clearTimeout(fsTimer);
      saveAll();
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
    title: 'Poop Blast Obby',
    description: 'Spray-boost across wild obby stages, bounce on springs, unlock skins and rule the Top 10!',
    category: 'Platformer',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #92400e 0%, #16a34a 100%)',
    controls: [
      'Arrow Keys / WASD — Move',
      'Space / W / Up — Jump + 1 Mid-Air Pop Boost',
      'X / Shift / J (hold) — Jet Spray Boost & Crate Blast',
      'P / Esc — Pause    M — Mute',
      'R Key — Restart stage'
    ],
    start: startGame
  });
})();
