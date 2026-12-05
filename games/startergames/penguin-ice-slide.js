window.ARCADE_GAMES = window.ARCADE_GAMES || [];
window.ARCADE_GAMES.push({
  id: 'penguin-ice-slide',
  title: 'Penguin Ice Slide',
  description: 'Carve down sunlit alpine glaciers, hydroplane at 2x speed across open polar seas, and dive through glowing deep-sea trenches in Solo, AI Race, or 2-Player split-controls!',
  category: 'Arcade',
  icon: (function createPenguinIcon() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');

    // 1. Rich Polar Twilight-to-Sunlit Horizon Sky Gradient
    const sky = g.createLinearGradient(0, 0, 0, 400);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(0.32, '#071936');
    sky.addColorStop(0.62, '#0369a1');
    sky.addColorStop(0.86, '#38bdf8');
    sky.addColorStop(1, '#fef9c3');
    g.fillStyle = sky;
    g.fillRect(0, 0, 512, 512);

    // 2. Starfield + Sweeping Aurora Borealis Curtains (soft blurred layer)
    g.save();
    for (let i = 0; i < 48; i++) {
      const sx = (i * 113 + 19) % 496 + 8;
      const sy = (i * 53 + 17) % 165 + 10;
      const sr = i % 4 === 0 ? 1.6 : 1.0;
      g.fillStyle = 'rgba(224, 242, 254, 0.82)';
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }

    g.filter = 'blur(10px)';
    const bands = [
      { col: 'rgba(45, 212, 191, 0.42)', baseY: 118, amp: 28, w: 28, phase: 0 },
      { col: 'rgba(56, 189, 248, 0.38)', baseY: 146, amp: -24, w: 22, phase: 1.4 },
      { col: 'rgba(167, 139, 250, 0.28)', baseY: 168, amp: 20, w: 18, phase: 2.8 }
    ];
    bands.forEach(b => {
      g.strokeStyle = b.col;
      g.lineWidth = b.w;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      for (let x = -16; x <= 528; x += 16) {
        const yc = b.baseY + Math.sin(x * 0.013 + b.phase) * b.amp;
        if (x === -16) g.moveTo(x, yc);
        else g.lineTo(x, yc);
      }
      g.stroke();
    });

    // 3. Low Arctic Horizon Sunburst behind the Valley Saddle
    const sun = g.createRadialGradient(256, 255, 8, 256, 255, 145);
    sun.addColorStop(0, 'rgba(254, 252, 232, 0.92)');
    sun.addColorStop(0.45, 'rgba(254, 240, 138, 0.45)');
    sun.addColorStop(1, 'rgba(254, 240, 138, 0)');
    g.fillStyle = sun;
    g.beginPath();
    g.arc(256, 255, 145, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // 4. Framing Left & Right Alpine Mountain Ridges (dramatic V-canyon)
    g.fillStyle = '#0e7490';
    g.beginPath();
    [
      [0, 270], [75, 195], [155, 245], [256, 225],
      [360, 242], [440, 188], [512, 265], [512, 330], [0, 330]
    ].forEach(([px, py], idx) => idx === 0 ? g.moveTo(px, py) : g.lineTo(px, py));
    g.closePath();
    g.fill();

    function drawRidge(px, py, lx, rx, by) {
      g.fillStyle = '#f0f9ff';
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(lx, by);
      g.lineTo(px + 10, by);
      g.closePath();
      g.fill();

      g.fillStyle = '#0c4a6e';
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(px + 10, by);
      g.lineTo(rx, by);
      g.closePath();
      g.fill();

      g.fillStyle = '#ffffff';
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(px - (px - lx) * 0.34, py + (by - py) * 0.34);
      g.lineTo(px + 4, py + (by - py) * 0.25);
      g.lineTo(px + (rx - px) * 0.25, py + (by - py) * 0.31);
      g.closePath();
      g.fill();
    }
    drawRidge(72, 165, -40, 195, 315);
    drawRidge(442, 158, 320, 555, 315);

    // 5. Perspective Downhill Glacier Chute -> Polar Sea -> Deep Abyssal Trench
    g.fillStyle = '#f0f9ff';
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const y = 262 + t * 145;
      const hw = 95 + Math.pow(t, 1.15) * 235;
      const cxT = 256 - Math.sin(t * Math.PI * 0.85) * 32;
      if (i === 0) g.moveTo(cxT - hw, y);
      else g.lineTo(cxT - hw, y);
    }
    for (let i = 40; i >= 0; i--) {
      const t = i / 40;
      const y = 262 + t * 145;
      const hw = 95 + Math.pow(t, 1.15) * 235;
      const cxT = 256 - Math.sin(t * Math.PI * 0.85) * 32;
      g.lineTo(cxT + hw, y);
    }
    g.closePath();
    g.fill();

    // Twin carved slalom ice grooves
    g.strokeStyle = 'rgba(56, 189, 248, 0.68)';
    g.lineWidth = 6;
    g.lineCap = 'round';
    [-1, 1].forEach(side => {
      g.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const y = 265 + t * 135;
        const cxT = 256 - Math.sin(t * Math.PI * 0.85) * 32;
        const spread = 10 + t * 38;
        const gx = cxT + side * spread;
        if (i === 0) g.moveTo(gx, y);
        else g.lineTo(gx, y);
      }
      g.stroke();
    });

    // Open Polar Sea wave sweeping across lower third
    g.fillStyle = '#0284c7';
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const sx = t * 512;
      const sy = 376 + Math.sin(t * Math.PI * 1.6 - 0.4) * 18 + t * 18;
      if (i === 0) g.moveTo(sx, sy);
      else g.lineTo(sx, sy);
    }
    g.lineTo(512, 512);
    g.lineTo(0, 512);
    g.closePath();
    g.fill();

    // Glowing white-cyan shoreline surf foam
    g.strokeStyle = 'rgba(224, 242, 254, 0.96)';
    g.lineWidth = 7;
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const sx = t * 512;
      const sy = 376 + Math.sin(t * Math.PI * 1.6 - 0.4) * 18 + t * 18;
      if (i === 0) g.moveTo(sx, sy);
      else g.lineTo(sx, sy);
    }
    g.stroke();

    // Deep Abyssal Trench water smoothly blending at the bottom
    g.fillStyle = '#071936';
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const tx = t * 512;
      const ty = 442 + Math.sin(t * Math.PI * 1.4 + 0.8) * 14;
      if (i === 0) g.moveTo(tx, ty);
      else g.lineTo(tx, ty);
    }
    g.lineTo(512, 512);
    g.lineTo(0, 512);
    g.closePath();
    g.fill();

    // Bioluminescent trench wave highlight
    g.strokeStyle = 'rgba(45, 212, 191, 0.72)';
    g.lineWidth = 4;
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const tx = t * 512;
      const ty = 442 + Math.sin(t * Math.PI * 1.4 + 0.8) * 14;
      if (i === 0) g.moveTo(tx, ty);
      else g.lineTo(tx, ty);
    }
    g.stroke();

    // 6. Hero Front-3/4 Belly-Sliding Emperor Penguin Carving Toward the Viewer
    g.save();
    g.filter = 'blur(10px)';
    g.fillStyle = 'rgba(125, 211, 252, 0.38)';
    g.beginPath();
    g.moveTo(225, 290);
    g.lineTo(285, 290);
    g.lineTo(345, 395);
    g.lineTo(165, 395);
    g.closePath();
    g.fill();
    g.restore();

    // Ground contact shadow
    g.fillStyle = 'rgba(3, 105, 161, 0.43)';
    g.beginPath();
    g.ellipse(256, 363, 84, 21, 0, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(256, 316);
    g.rotate(-0.14);

    // Outstretched Surfing Flippers
    g.fillStyle = '#0f172a';
    g.beginPath();
    g.ellipse(-86, 4, 44, 15, -0.36, 0, Math.PI * 2);
    g.ellipse(86, -4, 44, 15, 0.28, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(226, 232, 240, 0.92)';
    g.beginPath();
    g.ellipse(-84, 9, 38, 5.5, -0.36, 0, Math.PI * 2);
    g.ellipse(84, 1, 38, 5.5, 0.28, 0, Math.PI * 2);
    g.fill();

    // Sleek Dark Back & Shoulders
    g.fillStyle = '#020617';
    g.beginPath();
    g.ellipse(0, 0, 72, 54, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(30, 41, 59, 0.86)';
    g.beginPath();
    g.ellipse(0, -24, 54, 20, 0, 0, Math.PI * 2);
    g.fill();

    // Bright Snow-White Chest & Belly
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.ellipse(0, 14, 56, 38, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#e0f2fe';
    g.beginPath();
    g.ellipse(0, 26, 46, 22, 0, 0, Math.PI * 2);
    g.fill();

    // Smooth Emperor Golden Collar Glow
    g.save();
    g.filter = 'blur(7px)';
    g.fillStyle = 'rgba(251, 191, 36, 0.88)';
    g.beginPath();
    g.ellipse(-38, -8, 24, 26, 0, 0, Math.PI * 2);
    g.ellipse(38, -8, 24, 26, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Penguin Head & Crown Sheen
    g.fillStyle = '#020617';
    g.beginPath();
    g.ellipse(0, -32, 42, 34, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(56, 189, 248, 0.47)';
    g.beginPath();
    g.ellipse(-8, -48, 22, 9, -0.15, 0, Math.PI * 2);
    g.fill();

    // Big Expressive Eyes with Catchlights
    [-18, 18].forEach(ex => {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.ellipse(ex, -34, 9.5, 10.5, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#020617';
      g.beginPath();
      g.ellipse(ex * 0.92, -33, 5.2, 5.8, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ex * 0.92 - 1.8, -35.5, 2.1, 0, Math.PI * 2);
      g.fill();
    });

    // Sculpted 3D Emperor Beak
    g.fillStyle = '#f97316';
    g.beginPath();
    g.moveTo(-14, -24);
    g.lineTo(14, -24);
    g.lineTo(0, -6);
    g.closePath();
    g.fill();

    g.fillStyle = '#fbbf24';
    g.beginPath();
    g.moveTo(-11, -24);
    g.lineTo(0, -24);
    g.lineTo(0, -6);
    g.closePath();
    g.fill();
    g.restore();

    // 7. Leaping Golden Salmon & Ice Spray Droplets
    [
      { fx: 116, fy: 236, fang: -0.45, fscale: 1.15 },
      { fx: 396, fy: 232, fang: 0.45, fscale: 1.15 }
    ].forEach(f => {
      g.save();
      g.translate(f.fx, f.fy);
      g.rotate(f.fang);
      g.scale(f.fscale, f.fscale);

      g.fillStyle = '#fbbf24';
      g.beginPath();
      g.ellipse(0, 0, 19, 9, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#fef9c3';
      g.beginPath();
      g.ellipse(0, 2.5, 14, 3.8, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#d97706';
      g.beginPath();
      g.moveTo(-16, 0);
      g.lineTo(-28, -9);
      g.lineTo(-24, 0);
      g.lineTo(-28, 9);
      g.closePath();
      g.fill();

      g.beginPath();
      g.moveTo(-2, -8);
      g.lineTo(4, -15);
      g.lineTo(7, -7.5);
      g.closePath();
      g.fill();

      g.fillStyle = '#0f172a';
      g.beginPath();
      g.arc(11, -2, 2.4, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Dynamic powder snow droplets
    g.fillStyle = 'rgba(255, 255, 255, 0.96)';
    [
      [155, 345, 5.5], [138, 326, 4.0], [172, 362, 4.5],
      [358, 342, 5.5], [376, 322, 4.0], [342, 358, 4.5]
    ].forEach(([sx, sy, sr]) => {
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    });

    // 8. Sleek Arcade Title Banner ("PENGUIN ICE SLIDE")
    function drawBannerText(text, y, size, fill, outline, strokeW) {
      g.save();
      g.font = `900 ${size}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.lineJoin = 'round';

      g.strokeStyle = 'rgba(2, 6, 23, 0.78)';
      g.lineWidth = strokeW * 2;
      g.strokeText(text, 256, y + 5);

      g.strokeStyle = outline;
      g.lineWidth = strokeW * 2;
      g.strokeText(text, 256, y);

      g.fillStyle = fill;
      g.fillText(text, 256, y);
      g.restore();
    }

    drawBannerText('PENGUIN', 22, 54, '#ffffff', '#0369a1', 7);
    drawBannerText('ICE SLIDE', 78, 48, '#7dd3fc', '#020617', 7);

    // Crisp 4-point sparkles
    [
      [92, 134, 13, 'rgba(255, 255, 255, 0.96)'],
      [422, 128, 13, 'rgba(125, 211, 252, 0.96)'],
      [256, 152, 10, 'rgba(254, 240, 138, 0.96)']
    ].forEach(([sx, sy, sz, col]) => {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(sx, sy - sz);
      g.lineTo(sx + sz * 0.25, sy - sz * 0.25);
      g.lineTo(sx + sz, sy);
      g.lineTo(sx + sz * 0.25, sy + sz * 0.25);
      g.lineTo(sx, sy + sz);
      g.lineTo(sx - sz * 0.25, sy + sz * 0.25);
      g.lineTo(sx - sz, sy);
      g.lineTo(sx - sz * 0.25, sy - sz * 0.25);
      g.closePath();
      g.fill();
    });

    return c.toDataURL('image/png');
  })(),
  bannerGradient: 'linear-gradient(135deg, #0284c7 0%, #0f172a 100%)',
  controls: [
    'Solo / vs AI: A / D or Left / Right or Pointer — Carve & Spin | Space / Up / W / Tap — Hop',
    '2-Player: P1 = A / D + W (Hop) | P2 = Left / Right + Up (Hop)',
    'P Key — Pause / Resume | R Key — Restart | F Key — Fullscreen'
  ],
  start: function (container) {
    'use strict';

    const STORAGE_KEY = 'penguin-ice-slide_highscore';
    const LEGACY_STORAGE_KEY = 'nexus_penguin_ice_slide_highscore_v2';
    const PLAYTIME_KEY = 'penguin-ice-slide_playtime';
    const SAVE_KEY = 'penguin-ice-slide_save_v2';

    // =========================================================================
    // 1. PERSISTENT HIGH SCORE, PLAYTIME & SIMPLE UPGRADE PROFILE (NO SAVE SLOTS)
    // =========================================================================
    let highScore = 0;
    try {
      const v1 = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10) || 0;
      const v2 = parseInt(localStorage.getItem(LEGACY_STORAGE_KEY) || '0', 10) || 0;
      highScore = Math.max(v1, v2);
    } catch (e) {}

    let totalPlaytime = 0;
    try {
      totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
    } catch (e) {}
    let playtimeSaveAccum = 0;

    function formatPlaytime(secs) {
      const s = Math.floor(secs || 0);
      const m = Math.floor(s / 60);
      const rem = s % 60;
      if (m >= 60) {
        const h = Math.floor(m / 60);
        return `${h}h ${String(m % 60).padStart(2, '0')}m`;
      }
      return `${m}m ${String(rem).padStart(2, '0')}s`;
    }

    const PENGUIN_SKINS = [
      { id: 'emperor', name: 'Emperor', cost: 0, back: '#0f172a', crest: '#fbbf24', beak: '#f97316', perk: 'Classic Carver' },
      { id: 'aurora',  name: 'Aurora',  cost: 25, back: '#0369a1', crest: '#38bdf8', beak: '#fde047', perk: '+10% Flip Bonus' },
      { id: 'golden',  name: 'Golden',  cost: 60, back: '#78350f', crest: '#fde047', beak: '#fb923c', perk: '2× Salmon Value' },
      { id: 'abyssal', name: 'Abyssal', cost: 110, back: '#1e1b4b', crest: '#2dd4bf', beak: '#e879f9', perk: '+20% Boost Time' }
    ];

    let profile = {
      fishBank: 0,
      unlockedSkins: ['emperor'],
      equippedSkin: 'emperor',
      upgrades: { wax: 0, fins: 0, magnet: 0 },
      selectedMode: 'solo', // 'solo' | 'ai' | '2p'
      aiDifficulty: 'pro'   // 'chill' | 'pro' | 'legend'
    };

    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          profile = Object.assign(profile, parsed);
          profile.upgrades = Object.assign({ wax: 0, fins: 0, magnet: 0 }, parsed.upgrades || {});
          if (!Array.isArray(profile.unlockedSkins) || profile.unlockedSkins.length === 0) {
            profile.unlockedSkins = ['emperor'];
          }
          if (!['solo', 'ai', '2p'].includes(profile.selectedMode)) profile.selectedMode = 'solo';
          if (!['chill', 'pro', 'legend'].includes(profile.aiDifficulty)) profile.aiDifficulty = 'pro';
        }
      }
    } catch (e) {}

    function saveProgress() {
      try {
        localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
        localStorage.setItem(STORAGE_KEY, String(highScore));
        localStorage.setItem(LEGACY_STORAGE_KEY, String(highScore));
        localStorage.setItem(SAVE_KEY, JSON.stringify(profile));
      } catch (e) {}
    }

    // =========================================================================
    // 2. HIGH-RES PROCEDURAL TERRAIN & COVER ARTWORK (3 RICH BIOMES)
    // =========================================================================
    const bgMountainImg = new Image();
    const coverArtUrl = (function buildCoverArt() {
      const c = document.createElement('canvas');
      c.width = 960;
      c.height = 540;
      const g = c.getContext('2d');

      const sky = g.createLinearGradient(0, 0, 960, 540);
      sky.addColorStop(0, '#020617');
      sky.addColorStop(0.28, '#0c4a6e');
      sky.addColorStop(0.58, '#0284c7');
      sky.addColorStop(0.84, '#38bdf8');
      sky.addColorStop(1, '#e0f2fe');
      g.fillStyle = sky;
      g.fillRect(0, 0, 960, 540);

      for (let r = 0; r < 3; r++) {
        const aur = g.createLinearGradient(0, 40 + r * 35, 960, 160 + r * 25);
        aur.addColorStop(0, 'rgba(45, 212, 191, 0)');
        aur.addColorStop(0.35, r === 1 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(45, 212, 191, 0.34)');
        aur.addColorStop(0.7, 'rgba(129, 140, 248, 0.24)');
        aur.addColorStop(1, 'rgba(45, 212, 191, 0)');
        g.fillStyle = aur;
        g.beginPath();
        g.moveTo(0, 95 + r * 28);
        g.bezierCurveTo(280, 25 + r * 20, 620, 175 - r * 18, 960, 75 + r * 24);
        g.lineTo(960, 165 + r * 28);
        g.bezierCurveTo(620, 245 - r * 18, 280, 95 + r * 20, 0, 175 + r * 28);
        g.closePath();
        g.fill();
      }

      const sun = g.createRadialGradient(730, 130, 10, 730, 130, 210);
      sun.addColorStop(0, '#fefce8');
      sun.addColorStop(0.18, 'rgba(254, 240, 138, 0.85)');
      sun.addColorStop(0.5, 'rgba(125, 211, 252, 0.25)');
      sun.addColorStop(1, 'rgba(125, 211, 252, 0)');
      g.fillStyle = sun;
      g.beginPath();
      g.arc(730, 130, 210, 0, Math.PI * 2);
      g.fill();

      const peaks = [
        [0, 320], [110, 175], [225, 275], [375, 130], [520, 260],
        [670, 145], [815, 255], [960, 165], [960, 380], [0, 380]
      ];
      g.fillStyle = '#075985';
      g.beginPath();
      peaks.forEach(([px, py], i) => i === 0 ? g.moveTo(px, py) : g.lineTo(px, py));
      g.closePath();
      g.fill();

      [[375, 130, 210, 335, 535], [670, 145, 515, 335, 835], [110, 175, -30, 335, 250]].forEach(([px, py, lx, by, rx]) => {
        const lg = g.createLinearGradient(lx, py, px, by);
        lg.addColorStop(0, '#ffffff');
        lg.addColorStop(1, '#bae6fd');
        g.fillStyle = lg;
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(lx, by);
        g.lineTo(px + 24, by);
        g.closePath();
        g.fill();

        const sg = g.createLinearGradient(px, py, rx, by);
        sg.addColorStop(0, '#0c4a6e');
        sg.addColorStop(1, '#0284c7');
        g.fillStyle = sg;
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(px + 24, by);
        g.lineTo(rx, by);
        g.closePath();
        g.fill();
      });

      const slopeGrad = g.createLinearGradient(0, 270, 960, 540);
      slopeGrad.addColorStop(0, '#ffffff');
      slopeGrad.addColorStop(0.52, '#e0f2fe');
      slopeGrad.addColorStop(0.76, '#0ea5e9');
      slopeGrad.addColorStop(1, '#071936');
      g.fillStyle = slopeGrad;
      g.beginPath();
      g.moveTo(0, 290);
      g.bezierCurveTo(320, 260, 620, 330, 960, 365);
      g.lineTo(960, 540);
      g.lineTo(0, 540);
      g.closePath();
      g.fill();

      g.strokeStyle = 'rgba(2, 132, 199, 0.38)';
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(40, 535);
      g.bezierCurveTo(230, 440, 380, 385, 515, 345);
      g.moveTo(75, 545);
      g.bezierCurveTo(265, 450, 410, 395, 538, 355);
      g.stroke();

      g.save();
      g.translate(545, 295);
      g.rotate(-0.32);

      const aura = g.createRadialGradient(0, 0, 12, 0, 0, 115);
      aura.addColorStop(0, 'rgba(186, 230, 253, 0.72)');
      aura.addColorStop(0.55, 'rgba(56, 189, 248, 0.25)');
      aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      g.fillStyle = aura;
      g.beginPath();
      g.arc(0, 0, 115, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#0f172a';
      g.beginPath();
      g.ellipse(-62, 8, 34, 13, -0.45, 0, Math.PI * 2);
      g.ellipse(56, -6, 34, 13, 0.35, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#020617';
      g.beginPath();
      g.ellipse(0, 0, 72, 44, 0, 0, Math.PI * 2);
      g.fill();

      const belly = g.createLinearGradient(0, -10, 0, 40);
      belly.addColorStop(0, '#f8fafc');
      belly.addColorStop(1, '#cbd5e1');
      g.fillStyle = belly;
      g.beginPath();
      g.ellipse(8, 14, 56, 26, 0.05, 0, Math.PI * 2);
      g.fill();

      const cheek = g.createRadialGradient(48, -6, 4, 48, -6, 26);
      cheek.addColorStop(0, '#fbbf24');
      cheek.addColorStop(1, 'rgba(249, 115, 22, 0)');
      g.fillStyle = cheek;
      g.beginPath();
      g.arc(48, -6, 26, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(60, -14, 8, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#020617';
      g.beginPath();
      g.arc(63, -14, 4.2, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = '#f97316';
      g.beginPath();
      g.moveTo(68, -10);
      g.lineTo(102, -1);
      g.lineTo(68, 8);
      g.closePath();
      g.fill();
      g.restore();

      for (let i = 0; i < 3; i++) {
        const fx = 665 + i * 48;
        const fy = 225 - Math.sin(i * 1.1) * 32;
        g.save();
        g.translate(fx, fy);
        g.rotate(-0.4 + i * 0.25);
        g.fillStyle = '#fbbf24';
        g.beginPath();
        g.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.moveTo(-16, 0);
        g.lineTo(-27, -8);
        g.lineTo(-23, 0);
        g.lineTo(-27, 8);
        g.closePath();
        g.fill();
        g.restore();
      }

      for (let i = 0; i < 38; i++) {
        const sx = 240 + (i * 73) % 560;
        const sy = 210 + (i * 41) % 280;
        g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.9)' : 'rgba(186,230,253,0.75)';
        g.beginPath();
        g.arc(sx, sy, 2 + (i % 4), 0, Math.PI * 2);
        g.fill();
      }

      return c.toDataURL('image/png');
    })();

    const landTileCanvas = document.createElement('canvas');
    const seaTileCanvas = document.createElement('canvas');
    const deepTileCanvas = document.createElement('canvas');
    landTileCanvas.width = seaTileCanvas.width = deepTileCanvas.width = 512;
    landTileCanvas.height = seaTileCanvas.height = deepTileCanvas.height = 512;

    (function buildDetailedTerrainAssets() {
      let seed = 2026;
      function rand() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }

      // A. ALPINE GLACIER
      const lctx = landTileCanvas.getContext('2d');
      const baseGrad = lctx.createLinearGradient(0, 0, 512, 0);
      baseGrad.addColorStop(0, '#bae6fd');
      baseGrad.addColorStop(0.14, '#e0f2fe');
      baseGrad.addColorStop(0.5, '#ffffff');
      baseGrad.addColorStop(0.86, '#e0f2fe');
      baseGrad.addColorStop(1, '#bae6fd');
      lctx.fillStyle = baseGrad;
      lctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 42; i++) {
        const rx = rand() * 512;
        const ry = rand() * 512;
        const rw = 55 + rand() * 120;
        const rh = 12 + rand() * 22;
        const shd = lctx.createRadialGradient(rx, ry + 4, 2, rx, ry + 4, rw * 0.52);
        shd.addColorStop(0, 'rgba(125, 211, 252, 0.34)');
        shd.addColorStop(0.65, 'rgba(186, 230, 253, 0.16)');
        shd.addColorStop(1, 'rgba(240, 249, 255, 0)');
        lctx.fillStyle = shd;
        lctx.beginPath();
        lctx.ellipse(rx, ry + 4, rw * 0.52, rh * 0.55, -0.1, 0, Math.PI * 2);
        lctx.fill();

        const lit = lctx.createRadialGradient(rx - 4, ry - 2, 1, rx - 4, ry - 2, rw * 0.45);
        lit.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        lit.addColorStop(1, 'rgba(255, 255, 255, 0)');
        lctx.fillStyle = lit;
        lctx.beginPath();
        lctx.ellipse(rx - 4, ry - 2, rw * 0.45, rh * 0.4, -0.1, 0, Math.PI * 2);
        lctx.fill();
      }

      for (let i = 0; i < 12; i++) {
        const ix = rand() * 512;
        const iy = rand() * 512;
        const ir = 28 + rand() * 52;
        const icePatch = lctx.createRadialGradient(ix, iy, 3, ix, iy, ir);
        icePatch.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
        icePatch.addColorStop(0.6, 'rgba(125, 211, 252, 0.12)');
        icePatch.addColorStop(1, 'rgba(240, 249, 255, 0)');
        lctx.fillStyle = icePatch;
        lctx.beginPath();
        lctx.ellipse(ix, iy, ir, ir * 0.62, rand() * Math.PI, 0, Math.PI * 2);
        lctx.fill();
      }

      for (let i = 0; i < 18; i++) {
        let vx = rand() * 512;
        let vy = rand() * 512;
        lctx.strokeStyle = 'rgba(2, 132, 199, 0.22)';
        lctx.lineWidth = 1.6;
        lctx.beginPath();
        lctx.moveTo(vx, vy);
        for (let seg = 0; seg < 4; seg++) {
          vx += (rand() - 0.5) * 48;
          vy += 18 + rand() * 32;
          lctx.lineTo(vx, vy);
        }
        lctx.stroke();
      }

      lctx.strokeStyle = 'rgba(147, 197, 253, 0.22)';
      lctx.lineWidth = 1.4;
      for (let x = 36; x < 480; x += 44) {
        lctx.beginPath();
        for (let y = 0; y <= 512; y += 32) {
          const sx = x + Math.sin(y * 0.012 + x) * 14;
          if (y === 0) lctx.moveTo(sx, y);
          else lctx.lineTo(sx, y);
        }
        lctx.stroke();
      }

      for (let i = 0; i < 1400; i++) {
        const sx = rand() * 512;
        const sy = rand() * 512;
        const sz = rand() < 0.22 ? 2.1 : 1.1;
        lctx.fillStyle = rand() < 0.65 ? 'rgba(255, 255, 255, 0.96)' : 'rgba(56, 189, 248, 0.35)';
        lctx.fillRect(sx, sy, sz, sz);
      }

      // B. OPEN POLAR SEA
      const sctx = seaTileCanvas.getContext('2d');
      const seaGrad = sctx.createLinearGradient(0, 0, 512, 0);
      seaGrad.addColorStop(0, '#0c4a6e');
      seaGrad.addColorStop(0.2, '#0369a1');
      seaGrad.addColorStop(0.5, '#0ea5e9');
      seaGrad.addColorStop(0.8, '#0369a1');
      seaGrad.addColorStop(1, '#0c4a6e');
      sctx.fillStyle = seaGrad;
      sctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 48; i++) {
        const cx = rand() * 512;
        const cy = rand() * 512;
        const cr = 24 + rand() * 44;
        sctx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
        sctx.lineWidth = 2.2;
        sctx.beginPath();
        for (let a = 0; a <= 7; a++) {
          const ang = (a / 7) * Math.PI * 2;
          const rad = cr * (0.78 + Math.sin(a * 2.3 + i) * 0.22);
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad * 0.72;
          if (a === 0) sctx.moveTo(px, py);
          else sctx.lineTo(px, py);
        }
        sctx.closePath();
        sctx.stroke();
      }

      for (let i = 0; i < 65; i++) {
        const rx = rand() * 512;
        const ry = rand() * 512;
        const rw = 58 + rand() * 125;
        const rh = 16 + rand() * 28;
        const g = sctx.createRadialGradient(rx, ry, 2, rx, ry, rw * 0.5);
        g.addColorStop(0, 'rgba(224, 242, 254, 0.36)');
        g.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
        g.addColorStop(1, 'rgba(14, 165, 233, 0)');
        sctx.fillStyle = g;
        sctx.beginPath();
        sctx.ellipse(rx, ry, rw * 0.5, rh * 0.5, 0.05, 0, Math.PI * 2);
        sctx.fill();
      }

      for (let i = 0; i < 150; i++) {
        const wx = rand() * 512;
        const wy = rand() * 512;
        const wlen = 18 + rand() * 38;
        sctx.strokeStyle = rand() < 0.52 ? 'rgba(240, 249, 255, 0.52)' : 'rgba(7, 89, 133, 0.34)';
        sctx.lineWidth = rand() < 0.3 ? 2.2 : 1.4;
        sctx.beginPath();
        sctx.moveTo(wx - wlen * 0.5, wy);
        sctx.quadraticCurveTo(wx, wy + 3.2, wx + wlen * 0.5, wy);
        sctx.stroke();
      }

      // C. ABYSSAL TRENCH
      const dctx = deepTileCanvas.getContext('2d');
      const deepGrad = dctx.createLinearGradient(0, 0, 512, 0);
      deepGrad.addColorStop(0, '#020617');
      deepGrad.addColorStop(0.22, '#06152d');
      deepGrad.addColorStop(0.5, '#0b254a');
      deepGrad.addColorStop(0.78, '#06152d');
      deepGrad.addColorStop(1, '#020617');
      dctx.fillStyle = deepGrad;
      dctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 45; i++) {
        const rx = rand() * 512;
        const ry = rand() * 512;
        const rw = 65 + rand() * 140;
        const rh = 20 + rand() * 38;
        const g = dctx.createRadialGradient(rx, ry, 3, rx, ry, rw * 0.5);
        g.addColorStop(0, 'rgba(30, 58, 138, 0.34)');
        g.addColorStop(0.6, 'rgba(13, 148, 136, 0.14)');
        g.addColorStop(1, 'rgba(2, 6, 23, 0)');
        dctx.fillStyle = g;
        dctx.beginPath();
        dctx.ellipse(rx, ry, rw * 0.5, rh * 0.5, -0.08, 0, Math.PI * 2);
        dctx.fill();
      }

      for (let i = 0; i < 14; i++) {
        let fx = rand() * 512;
        let fy = rand() * 512;
        dctx.strokeStyle = i % 2 === 0 ? 'rgba(45, 212, 191, 0.28)' : 'rgba(56, 189, 248, 0.24)';
        dctx.lineWidth = 2.0;
        dctx.beginPath();
        dctx.moveTo(fx, fy);
        for (let s = 0; s < 4; s++) {
          fx += (rand() - 0.5) * 55;
          fy += 20 + rand() * 35;
          dctx.lineTo(fx, fy);
        }
        dctx.stroke();
      }

      for (let i = 0; i < 320; i++) {
        const px = rand() * 512;
        const py = rand() * 512;
        const pr = rand() < 0.25 ? 2.2 : 1.2;
        dctx.fillStyle = rand() < 0.48 ? 'rgba(45, 212, 191, 0.56)' : 'rgba(56, 189, 248, 0.42)';
        dctx.beginPath();
        dctx.arc(px, py, pr, 0, Math.PI * 2);
        dctx.fill();
      }

      // D. MULTI-LAYERED PARALLAX ARCTIC MOUNTAIN HORIZON
      const mCanvas = document.createElement('canvas');
      mCanvas.width = 1280;
      mCanvas.height = 340;
      const mctx = mCanvas.getContext('2d');

      const sky = mctx.createLinearGradient(0, 0, 0, 260);
      sky.addColorStop(0, '#082f49');
      sky.addColorStop(0.38, '#0284c7');
      sky.addColorStop(0.8, '#7dd3fc');
      sky.addColorStop(1, '#e0f2fe');
      mctx.fillStyle = sky;
      mctx.fillRect(0, 0, 1280, 340);

      const aur = mctx.createLinearGradient(120, 15, 1120, 95);
      aur.addColorStop(0, 'rgba(45, 212, 191, 0)');
      aur.addColorStop(0.45, 'rgba(165, 243, 252, 0.32)');
      aur.addColorStop(0.8, 'rgba(45, 212, 191, 0.25)');
      aur.addColorStop(1, 'rgba(45, 212, 191, 0)');
      mctx.fillStyle = aur;
      mctx.beginPath();
      mctx.moveTo(100, 35);
      mctx.quadraticCurveTo(640, 85, 1180, 25);
      mctx.lineTo(1180, 68);
      mctx.quadraticCurveTo(640, 125, 100, 72);
      mctx.closePath();
      mctx.fill();

      const sunGrad = mctx.createRadialGradient(980, 74, 6, 980, 74, 175);
      sunGrad.addColorStop(0, 'rgba(255, 253, 240, 1)');
      sunGrad.addColorStop(0.18, 'rgba(254, 240, 138, 0.8)');
      sunGrad.addColorStop(0.55, 'rgba(186, 230, 253, 0.28)');
      sunGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
      mctx.fillStyle = sunGrad;
      mctx.beginPath();
      mctx.arc(980, 74, 175, 0, Math.PI * 2);
      mctx.fill();

      mctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      for (let c = 0; c < 8; c++) {
        const cx = 95 + c * 165;
        const cy = 46 + (c % 3) * 24;
        mctx.beginPath();
        mctx.ellipse(cx, cy, 88, 10, -0.04, 0, Math.PI * 2);
        mctx.fill();
      }

      const farPeaks = [
        [0, 240], [95, 138], [185, 200], [310, 94], [435, 190], [560, 112],
        [690, 195], [820, 84], [950, 180], [1085, 106], [1200, 185], [1280, 142], [1280, 340], [0, 340]
      ];
      mctx.fillStyle = '#38bdf8';
      mctx.beginPath();
      farPeaks.forEach(([px, py], i) => i === 0 ? mctx.moveTo(px, py) : mctx.lineTo(px, py));
      mctx.closePath();
      mctx.fill();

      const ridges = [
        { peakX: 160, peakY: 112, leftX: -40, rightX: 360, baseY: 290 },
        { peakX: 460, peakY: 78, leftX: 230, rightX: 700, baseY: 290 },
        { peakX: 790, peakY: 96, leftX: 560, rightX: 1020, baseY: 290 },
        { peakX: 1110, peakY: 84, leftX: 890, rightX: 1340, baseY: 290 }
      ];

      ridges.forEach(r => {
        const litGrad = mctx.createLinearGradient(r.leftX, r.peakY, r.peakX, r.baseY);
        litGrad.addColorStop(0, '#ffffff');
        litGrad.addColorStop(0.65, '#e0f2fe');
        litGrad.addColorStop(1, '#bae6fd');
        mctx.fillStyle = litGrad;
        mctx.beginPath();
        mctx.moveTo(r.peakX, r.peakY);
        mctx.lineTo(r.leftX, r.baseY);
        mctx.lineTo(r.peakX + 18, r.baseY);
        mctx.closePath();
        mctx.fill();

        const shdGrad = mctx.createLinearGradient(r.peakX, r.peakY, r.rightX, r.baseY);
        shdGrad.addColorStop(0, '#1e3a8a');
        shdGrad.addColorStop(0.55, '#0369a1');
        shdGrad.addColorStop(1, '#38bdf8');
        mctx.fillStyle = shdGrad;
        mctx.beginPath();
        mctx.moveTo(r.peakX, r.peakY);
        mctx.lineTo(r.peakX + 18, r.baseY);
        mctx.lineTo(r.rightX, r.baseY);
        mctx.closePath();
        mctx.fill();

        mctx.fillStyle = 'rgba(240, 249, 255, 0.72)';
        mctx.beginPath();
        mctx.moveTo(r.peakX, r.peakY);
        mctx.lineTo(r.peakX + 55, r.peakY + 62);
        mctx.lineTo(r.peakX + 26, r.peakY + 75);
        mctx.lineTo(r.peakX + 12, r.peakY + 45);
        mctx.closePath();
        mctx.fill();
      });

      const mistGrad = mctx.createLinearGradient(0, 205, 0, 330);
      mistGrad.addColorStop(0, 'rgba(240, 249, 255, 0)');
      mistGrad.addColorStop(0.65, 'rgba(240, 249, 255, 0.9)');
      mistGrad.addColorStop(1, '#f0f9ff');
      mctx.fillStyle = mistGrad;
      mctx.fillRect(0, 205, 1280, 135);

      bgMountainImg.src = mCanvas.toDataURL('image/png');
    })();

    // =========================================================================
    // 3. AUDIO SYNTHESIZER
    // =========================================================================
    let audioCtx = null;
    let muted = false;
    function tone(f1, f2, dur, type) {
      if (muted) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const t = audioCtx.currentTime;
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type || 'sine';
        o.frequency.setValueAtTime(f1, t);
        o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
        g.gain.setValueAtTime(0.07, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(t);
        o.stop(t + dur);
      } catch (e) {}
    }

    // =========================================================================
    // 4. UI CONTAINERS & CLEAN HUD PILLS
    // =========================================================================
    container.innerHTML = '';
    const root = document.createElement('div');
    root.style.cssText = 'position:relative;width:100%;height:100%;min-height:480px;background:#020617;color:#0c4a6e;font-family:system-ui,-apple-system,sans-serif;overflow:hidden;user-select:none;';
    container.appendChild(root);

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:pointer;';
    root.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const pillBar = document.createElement('div');
    pillBar.style.cssText = 'position:absolute;top:12px;left:12px;display:flex;gap:8px;align-items:center;pointer-events:none;z-index:4;white-space:nowrap;flex-wrap:wrap;';
    pillBar.innerHTML = `
      <div id="pis-p1-pill" style="background:rgba(255,255,255,0.92);border:2px solid #0284c7;border-radius:999px;padding:5px 13px;font-size:13px;font-weight:900;color:#0c4a6e;box-shadow:0 4px 12px rgba(2,132,199,0.18);backdrop-filter:blur(6px);">📏 <span id="pis-score">0</span></div>
      <div id="pis-p2-pill" style="display:none;background:rgba(255,255,255,0.92);border:2px solid #f43f5e;border-radius:999px;padding:5px 13px;font-size:13px;font-weight:900;color:#9f1239;box-shadow:0 4px 12px rgba(244,63,94,0.18);backdrop-filter:blur(6px);">🤖 <span id="pis-p2-score">0</span></div>
      <div style="background:rgba(255,255,255,0.92);border:2px solid #0ea5e9;border-radius:999px;padding:5px 13px;font-size:13px;font-weight:800;color:#0369a1;backdrop-filter:blur(6px);">🏆 <span id="pis-best">${highScore}</span></div>
      <div style="background:rgba(254,243,199,0.95);border:2px solid #f59e0b;border-radius:999px;padding:5px 13px;font-size:13px;font-weight:900;color:#92400e;backdrop-filter:blur(6px);">🐟 <span id="pis-fish">0</span></div>
    `;
    root.appendChild(pillBar);

    const pillRight = document.createElement('div');
    pillRight.style.cssText = 'position:absolute;top:12px;right:12px;display:flex;gap:6px;z-index:5;';
    ['🏠', '?', '🔊', '↻ [R]', '⛶ [F]'].forEach((lbl, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = lbl;
      b.title = ['Main Menu', 'Pause / Help', 'Toggle Sound', 'Restart [R]', 'Fullscreen [F]'][idx];
      b.style.cssText = 'background:rgba(255,255,255,0.92);color:#0c4a6e;border:2px solid #7dd3fc;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 2px 8px rgba(12,74,110,0.12);';
      if (idx === 0) b.onclick = () => { saveProgress(); state = 'start'; showStartScreen(); };
      if (idx === 1) b.onclick = () => { if (state === 'playing') { state = 'pause'; showModal('pause'); } };
      if (idx === 2) b.onclick = () => { muted = !muted; b.textContent = muted ? '🔇' : '🔊'; };
      if (idx === 3) b.onclick = () => { overlay.style.display = 'none'; reset(); state = 'playing'; };
      if (idx === 4) b.onclick = () => {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      };
      pillRight.appendChild(b);
    });
    root.appendChild(pillRight);

    const pillPlaytime = document.createElement('div');
    pillPlaytime.style.cssText = 'position:absolute;bottom:12px;left:12px;background:rgba(255,255,255,0.88);border:1.5px solid #7dd3fc;border-radius:10px;padding:6px 11px;font-size:11px;font-weight:700;color:#0c4a6e;pointer-events:none;backdrop-filter:blur(6px);';
    pillPlaytime.innerHTML = `⏱️ <strong id="pis-time">${formatPlaytime(totalPlaytime)}</strong>`;
    root.appendChild(pillPlaytime);

    const pillBottom = document.createElement('div');
    pillBottom.style.cssText = 'position:absolute;bottom:12px;right:12px;background:rgba(255,255,255,0.88);border:1.5px solid #7dd3fc;border-radius:10px;padding:6px 11px;font-size:11px;font-weight:700;color:#0c4a6e;pointer-events:none;backdrop-filter:blur(6px);';
    pillBottom.innerHTML = 'Steer: <strong>[A/D / ⬅️➡️]</strong> &nbsp;•&nbsp; Hop: <strong>[Space / Tap]</strong>';
    root.appendChild(pillBottom);

    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;z-index:10;overflow-y:auto;';
    root.appendChild(overlay);

    const p1Pill = pillBar.querySelector('#pis-p1-pill');
    const p2Pill = pillBar.querySelector('#pis-p2-pill');
    const scoreEl = pillBar.querySelector('#pis-score');
    const p2ScoreEl = pillBar.querySelector('#pis-p2-score');
    const bestEl = pillBar.querySelector('#pis-best');
    const fishEl = pillBar.querySelector('#pis-fish');
    const timeEl = pillPlaytime.querySelector('#pis-time');

    // =========================================================================
    // 5. SLEEK START SCREEN (SOLO / AI LEVELS / 2-PLAYER — NO SAVE SLOTS)
    // =========================================================================
    let state = 'start';

    const AI_LEVELS = [
      { id: 'chill',  icon: '❄️', name: 'Chill',  desc: 'Relaxed rival', reaction: 0.24, speedFactor: 0.94, errorChance: 0.22 },
      { id: 'pro',    icon: '⚡', name: 'Pro',    desc: 'Skilled carver', reaction: 0.13, speedFactor: 1.00, errorChance: 0.08 },
      { id: 'legend', icon: '👑', name: 'Legend', desc: 'Ace racer',     reaction: 0.06, speedFactor: 1.05, errorChance: 0.015 }
    ];

    function showStartScreen() {
      state = 'start';
      const upg = profile.upgrades || { wax: 0, fins: 0, magnet: 0 };
      const upgradeDefs = [
        { key: 'wax', icon: '⚡', title: 'Speed Wax', lvl: upg.wax || 0, cost: 15 + (upg.wax || 0) * 15 },
        { key: 'fins', icon: '🌀', title: 'Aero Fins', lvl: upg.fins || 0, cost: 15 + (upg.fins || 0) * 15 },
        { key: 'magnet', icon: '🧲', title: 'Fish Magnet', lvl: upg.magnet || 0, cost: 20 + (upg.magnet || 0) * 20 }
      ];

      const mode = profile.selectedMode || 'solo';
      const aiDiff = profile.aiDifficulty || 'pro';

      overlay.style.background = `linear-gradient(180deg, rgba(2,6,23,0.38) 0%, rgba(2,6,23,0.84) 100%), url("${coverArtUrl}") center/cover no-repeat`;
      overlay.style.backdropFilter = 'none';
      overlay.style.display = 'flex';

      overlay.innerHTML = `
        <div style="max-width:480px;width:100%;background:rgba(2,6,23,0.84);border:1.5px solid rgba(56,189,248,0.65);border-radius:26px;padding:22px;text-align:center;color:#f8fafc;box-shadow:0 28px 64px rgba(0,0,0,0.72);backdrop-filter:blur(14px);">
          
          <!-- Title & Compact Stats Pill Row -->
          <div style="margin-bottom:14px;">
            <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.35);border-radius:999px;padding:4px 12px;font-size:11px;font-weight:800;color:#7dd3fc;margin-bottom:6px;">
              <span>🏆 BEST: <strong style="color:#fff;">${highScore}</strong></span>
              <span style="opacity:0.4;">|</span>
              <span>🐟 SALMON: <strong style="color:#fbbf24;">${profile.fishBank || 0}</strong></span>
            </div>
            <h1 style="margin:0;font-size:29px;font-weight:900;letter-spacing:-0.6px;background:linear-gradient(90deg,#ffffff,#bae6fd,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">PENGUIN ICE SLIDE</h1>
          </div>

          <!-- Game Mode Selector: Solo / vs AI / 2 Player -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:${mode === 'ai' ? '10px' : '14px'};">
            ${[
              { id: 'solo', icon: '🐧', label: 'SOLO' },
              { id: 'ai',   icon: '🤖', label: 'VS AI' },
              { id: '2p',   icon: '👥', label: '2 PLAYER' }
            ].map(m => {
              const active = mode === m.id;
              return `
                <button data-mode="${m.id}" style="background:${active ? 'linear-gradient(135deg,rgba(2,132,199,0.55),rgba(56,189,248,0.28))' : 'rgba(15,23,42,0.85)'};border:1.5px solid ${active ? '#38bdf8' : 'rgba(148,163,184,0.25)'};border-radius:14px;padding:9px 6px;color:#fff;cursor:pointer;font-weight:900;font-size:12px;box-shadow:${active ? '0 0 16px rgba(56,189,248,0.28)' : 'none'};">
                  <div style="font-size:16px;margin-bottom:2px;">${m.icon}</div>
                  <div>${m.label}</div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- AI Difficulty Row (Shown cleanly when VS AI is chosen) -->
          ${mode === 'ai' ? `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px;background:rgba(15,23,42,0.7);padding:6px;border-radius:14px;border:1px solid rgba(56,189,248,0.25);">
              ${AI_LEVELS.map(lvl => {
                const active = aiDiff === lvl.id;
                return `
                  <button data-aidiff="${lvl.id}" style="background:${active ? '#0284c7' : 'transparent'};border:none;border-radius:10px;padding:6px 4px;color:${active ? '#fff' : '#94a3b8'};cursor:pointer;font-weight:800;font-size:11px;">
                    ${lvl.icon} ${lvl.name}
                  </button>
                `;
              }).join('')}
            </div>
          ` : ''}

          <!-- Primary Hero Play Button -->
          <button id="pis-launch-btn" style="width:100%;padding:14px 24px;border:none;border-radius:16px;background:linear-gradient(135deg,#38bdf8,#0284c7);color:#ffffff;font-weight:900;font-size:17px;cursor:pointer;box-shadow:0 10px 28px rgba(2,132,199,0.55);letter-spacing:0.4px;margin-bottom:14px;">
            ▶ ${mode === 'solo' ? 'PLAY SOLO' : (mode === 'ai' ? `RACE AI (${aiDiff.toUpperCase()})` : 'START 2-PLAYER RACE')}
          </button>

          <!-- Instant 1-Click Upgrades Bar -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">
            ${upgradeDefs.map(u => {
              const maxed = u.lvl >= 5;
              const canBuy = !maxed && (profile.fishBank || 0) >= u.cost;
              return `
                <button data-upg="${u.key}" ${!canBuy ? 'disabled' : ''} style="background:rgba(15,23,42,0.85);border:1.5px solid ${canBuy ? 'rgba(251,191,36,0.65)' : 'rgba(56,189,248,0.22)'};border-radius:14px;padding:8px 6px;text-align:center;cursor:${canBuy ? 'pointer' : 'default'};color:#fff;">
                  <div style="font-size:14px;margin-bottom:1px;">${u.icon}</div>
                  <div style="font-size:11px;font-weight:800;color:#f1f5f9;">${u.title}</div>
                  <div style="font-size:10px;color:#7dd3fc;margin:1px 0 4px;">Lv.${u.lvl}/5</div>
                  <div style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:900;background:${maxed ? '#334155' : (canBuy ? '#fbbf24' : '#1e293b')};color:${canBuy ? '#020617' : '#94a3b8'};">
                    ${maxed ? 'MAX' : `🐟 ${u.cost}`}
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Instant 1-Click Penguin Skins Selector -->
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;">
            ${PENGUIN_SKINS.map(sk => {
              const owned = (profile.unlockedSkins || ['emperor']).includes(sk.id);
              const eq = profile.equippedSkin === sk.id;
              const canUnlock = !owned && (profile.fishBank || 0) >= sk.cost;
              return `
                <button data-skin="${sk.id}" ${!owned && !canUnlock ? 'disabled' : ''} style="background:${eq ? 'rgba(2,132,199,0.35)' : 'rgba(15,23,42,0.82)'};border:1.5px solid ${eq ? '#38bdf8' : (canUnlock ? 'rgba(251,191,36,0.55)' : 'rgba(148,163,184,0.22)')};border-radius:12px;padding:6px 4px;text-align:center;cursor:${owned || canUnlock ? 'pointer' : 'default'};color:#fff;">
                  <div style="width:14px;height:14px;border-radius:50%;background:${sk.crest};border:2px solid ${sk.back};margin:0 auto 3px;"></div>
                  <div style="font-size:10.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${sk.name}</div>
                  <div style="font-size:9.5px;font-weight:800;color:${eq ? '#7dd3fc' : (owned ? '#4ade80' : '#fbbf24')};margin-top:1px;">
                    ${eq ? 'ACTIVE' : (owned ? 'USE' : `🐟 ${sk.cost}`)}
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Context-Aware Inline Controls Strip -->
          <div style="display:flex;justify-content:center;gap:12px;font-size:11px;color:#94a3b8;padding-top:10px;border-top:1px solid rgba(148,163,184,0.18);">
            ${mode === '2p'
              ? `<span>🔵 P1: <strong style="color:#e2e8f0;">A / D + W</strong></span>
                 <span>🔴 P2: <strong style="color:#fda4af;">⬅️ / ➡️ + ⬆️</strong></span>`
              : `<span>⬅️➡️ <strong style="color:#e2e8f0;">Carve &amp; Spin</strong></span>
                 <span>⬆️ <strong style="color:#e2e8f0;">Space / Tap Hop</strong></span>
                 <span>🌀 <strong style="color:#e2e8f0;">360° Flip +150</strong></span>`
            }
          </div>
        </div>
      `;

      overlay.querySelectorAll('[data-mode]').forEach(btn => {
        btn.onclick = () => {
          profile.selectedMode = btn.getAttribute('data-mode');
          saveProgress();
          tone(420, 620, 0.08, 'triangle');
          showStartScreen();
        };
      });

      overlay.querySelectorAll('[data-aidiff]').forEach(btn => {
        btn.onclick = () => {
          profile.aiDifficulty = btn.getAttribute('data-aidiff');
          saveProgress();
          tone(480, 720, 0.08, 'triangle');
          showStartScreen();
        };
      });

      const launchBtn = overlay.querySelector('#pis-launch-btn');
      if (launchBtn) {
        launchBtn.onclick = () => {
          overlay.style.display = 'none';
          reset();
          state = 'playing';
          tone(360, 660, 0.16, 'triangle');
        };
      }

      overlay.querySelectorAll('[data-upg]').forEach(btn => {
        btn.onclick = () => {
          const key = btn.getAttribute('data-upg');
          profile.upgrades = profile.upgrades || { wax: 0, fins: 0, magnet: 0 };
          const cur = profile.upgrades[key] || 0;
          const cost = (key === 'magnet' ? 20 : 15) + cur * (key === 'magnet' ? 20 : 15);
          if (cur < 5 && (profile.fishBank || 0) >= cost) {
            profile.fishBank -= cost;
            profile.upgrades[key] = cur + 1;
            saveProgress();
            tone(520, 880, 0.14, 'sine');
            showStartScreen();
          }
        };
      });

      overlay.querySelectorAll('[data-skin]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-skin');
          const sk = PENGUIN_SKINS.find(x => x.id === id);
          profile.unlockedSkins = profile.unlockedSkins || ['emperor'];
          if (profile.unlockedSkins.includes(id)) {
            profile.equippedSkin = id;
            saveProgress();
            tone(440, 660, 0.1, 'triangle');
            showStartScreen();
          } else if (sk && (profile.fishBank || 0) >= sk.cost) {
            profile.fishBank -= sk.cost;
            profile.unlockedSkins.push(id);
            profile.equippedSkin = id;
            saveProgress();
            tone(540, 920, 0.18, 'triangle');
            showStartScreen();
          }
        };
      });
    }

    // =========================================================================
    // 6. DYNAMIC BIOME SECTIONS & MULTI-RACER ENTITIES (SOLO / AI / 2-PLAYER)
    // =========================================================================
    const BIOME_META = {
      land:    { speedMult: 1.0,  spacingMult: 1.0,  color: '#0284c7' },
      sea:     { speedMult: 2.0,  spacingMult: 1.65, color: '#0ea5e9' },
      deepsea: { speedMult: 1.35, spacingMult: 1.15, color: '#38bdf8' }
    };

    let fishCount = 0;
    let animClock = 0;
    let screenShake = 0;
    let trickBanner = { text: '', timer: 0 };
    let biomeBanner = { text: '', sub: '', timer: 0, color: '#0284c7' };

    function createRacer(id, label, xOffset, isAI, skinOverride) {
      return {
        id,
        label,
        isAI,
        skinOverride: skinOverride || null,
        x: xOffset,
        y: 120,
        vx: 0,
        z: 0,
        vz: 0,
        spin: 0,
        bank: 0,
        score: 0,
        boostTimer: 0,
        alive: true,
        crashLabel: '',
        aiThinkTimer: 0,
        aiTargetX: xOffset
      };
    }

    let racers = [];
    let sections = [];
    let currentBiome = 'land';
    let nextSectionY = 0;
    let objects = [];
    let snowParticles = [];
    let carveTracks = [];
    let speedLines = [];
    let ambientFlakes = [];
    let nextSpawnDist = 140;
    let keys = {};

    for (let i = 0; i < 48; i++) {
      ambientFlakes.push({
        x: Math.random() * 900,
        y: Math.random() * 600,
        r: 1.2 + Math.random() * 2.2,
        vx: -14 - Math.random() * 18,
        vy: 35 + Math.random() * 45,
        alpha: 0.35 + Math.random() * 0.55
      });
    }

    function getBiomeAt(y) {
      for (let i = sections.length - 1; i >= 0; i--) {
        if (y >= sections[i].startY && y < sections[i].endY) {
          return sections[i].type;
        }
      }
      return 'land';
    }

    function ensureSectionsUpTo(targetY) {
      while (nextSectionY < targetY) {
        const lastType = sections.length > 0 ? sections[sections.length - 1].type : 'land';
        const choices = ['land', 'sea', 'deepsea'].filter(b => b !== lastType);
        const nextType = sections.length === 0
          ? 'land'
          : choices[Math.floor(Math.random() * choices.length)];
        const len = nextType === 'sea'
          ? 2400 + Math.random() * 1000
          : 1700 + Math.random() * 800;
        sections.push({
          type: nextType,
          startY: nextSectionY,
          endY: nextSectionY + len,
          wavePhase: Math.random() * Math.PI * 2
        });
        nextSectionY += len;
      }
      const minY = racers.length > 0
        ? racers.filter(r => r.alive).reduce((m, r) => Math.min(m, r.y), getCameraLeadY())
        : 120;
      while (sections.length > 2 && sections[0].endY < minY - 800) {
        sections.shift();
      }
    }

    function getCameraLeadY() {
      if (racers.length === 0) return 120;
      const aliveRacers = racers.filter(r => r.alive);
      const list = aliveRacers.length > 0 ? aliveRacers : racers;
      let maxY = list[0].y;
      for (let i = 1; i < list.length; i++) {
        if (list[i].y > maxY) maxY = list[i].y;
      }
      return maxY;
    }

    function addScoreToRacer(r, pts) {
      r.score += pts;
      if (!r.isAI && r.score > highScore) {
        highScore = Math.floor(r.score);
        try {
          localStorage.setItem(STORAGE_KEY, String(highScore));
          localStorage.setItem(LEGACY_STORAGE_KEY, String(highScore));
        } catch (e) {}
      }
    }

    function spawnRow(yPos) {
      ensureSectionsUpTo(yPos + 1200);
      const biome = getBiomeAt(yPos);
      for (let i = 0; i < sections.length; i++) {
        if (Math.abs(yPos - sections[i].startY) < 120) return;
      }

      const halfW = 220;
      const roll = Math.random();

      if (biome === 'land') {
        if (roll < 0.34) {
          objects.push({
            type: 'tree', biome,
            x: (Math.random() * 2 - 1) * (halfW - 24),
            y: yPos, r: 16, scale: 0.9 + Math.random() * 0.25,
            driftSeed: Math.random() * 10,
            crashLabel: 'Wiped Out on a Snow Pine!'
          });
        } else if (roll < 0.46) {
          objects.push({
            type: 'crystal', biome,
            x: (Math.random() * 2 - 1) * (halfW - 24),
            y: yPos, r: 15, scale: 0.92 + Math.random() * 0.22,
            driftSeed: Math.random() * 10,
            crashLabel: 'Shattered on a Glacial Outcrop!'
          });
        } else if (roll < 0.72) {
          objects.push({
            type: 'fish', biome,
            x: (Math.random() * 2 - 1) * (halfW - 22),
            y: yPos, r: 12, phase: Math.random() * Math.PI * 2, taken: false
          });
        } else if (roll < 0.88) {
          objects.push({
            type: 'ramp', biome,
            x: (Math.random() * 2 - 1) * (halfW - 35),
            y: yPos, r: 24
          });
        } else {
          objects.push({
            type: 'boost', biome,
            x: (Math.random() * 2 - 1) * (halfW - 35),
            y: yPos, r: 22
          });
        }
      } else if (biome === 'sea') {
        if (roll < 0.22) {
          objects.push({
            type: 'icefloe', biome,
            x: (Math.random() * 2 - 1) * (halfW - 32),
            y: yPos, r: 21, scale: 0.9 + Math.random() * 0.25,
            driftSeed: Math.random() * 10,
            crashLabel: 'Slammed into a Drifting Ice Floe!'
          });
        } else if (roll < 0.33) {
          objects.push({
            type: 'searock', biome,
            x: (Math.random() * 2 - 1) * (halfW - 26),
            y: yPos, r: 16, scale: 0.9 + Math.random() * 0.25,
            driftSeed: Math.random() * 10,
            crashLabel: 'Crashed on a Barnacle Sea Stack!'
          });
        } else if (roll < 0.68) {
          objects.push({
            type: 'fish', biome,
            x: (Math.random() * 2 - 1) * (halfW - 22),
            y: yPos, r: 12, phase: Math.random() * Math.PI * 2, taken: false
          });
        } else if (roll < 0.85) {
          objects.push({
            type: 'ramp', biome,
            x: (Math.random() * 2 - 1) * (halfW - 35),
            y: yPos, r: 25
          });
        } else {
          objects.push({
            type: 'boost', biome,
            x: (Math.random() * 2 - 1) * (halfW - 35),
            y: yPos, r: 23
          });
        }
      } else {
        if (roll < 0.29) {
          objects.push({
            type: 'coral', biome,
            x: (Math.random() * 2 - 1) * (halfW - 26),
            y: yPos, r: 17, scale: 0.9 + Math.random() * 0.25,
            driftSeed: Math.random() * 10,
            crashLabel: 'Tangled in Abyssal Trench Coral!'
          });
        } else if (roll < 0.44) {
          objects.push({
            type: 'urchin', biome,
            x: (Math.random() * 2 - 1) * (halfW - 24),
            y: yPos, r: 15, scale: 0.92 + Math.random() * 0.2,
            driftSeed: Math.random() * 10,
            crashLabel: 'Pricked by a Giant Sea Urchin!'
          });
        } else if (roll < 0.72) {
          objects.push({
            type: 'fish', biome,
            x: (Math.random() * 2 - 1) * (halfW - 22),
            y: yPos, r: 12, phase: Math.random() * Math.PI * 2, taken: false
          });
        } else if (roll < 0.88) {
          objects.push({
            type: 'ramp', biome,
            x: (Math.random() * 2 - 1) * (halfW - 35),
            y: yPos, r: 25
          });
        } else {
          objects.push({
            type: 'boost', biome,
            x: (Math.random() * 2 - 1) * (halfW - 35),
            y: yPos, r: 23
          });
        }
      }
    }

    function updateHudModeLabels() {
      const mode = profile.selectedMode || 'solo';
      if (mode === 'solo') {
        p1Pill.innerHTML = `📏 <span id="pis-score">${racers[0] ? Math.floor(racers[0].score) : 0}</span>`;
        p2Pill.style.display = 'none';
        pillBottom.innerHTML = 'Steer: <strong>[A/D / ⬅️➡️ / Pointer]</strong> &nbsp;•&nbsp; Hop: <strong>[Space / Tap]</strong>';
      } else if (mode === 'ai') {
        const aiCfg = AI_LEVELS.find(a => a.id === (profile.aiDifficulty || 'pro')) || AI_LEVELS[1];
        p1Pill.innerHTML = `🐧 YOU: <span id="pis-score">${racers[0] ? Math.floor(racers[0].score) : 0}</span>`;
        p2Pill.style.display = 'inline-block';
        p2Pill.innerHTML = `${aiCfg.icon} AI (${aiCfg.name}): <span id="pis-p2-score">${racers[1] ? Math.floor(racers[1].score) : 0}</span>`;
        pillBottom.innerHTML = 'Steer: <strong>[A/D / ⬅️➡️ / Pointer]</strong> &nbsp;•&nbsp; Hop: <strong>[Space / Tap]</strong>';
      } else {
        p1Pill.innerHTML = `🔵 P1: <span id="pis-score">${racers[0] ? Math.floor(racers[0].score) : 0}</span>`;
        p2Pill.style.display = 'inline-block';
        p2Pill.innerHTML = `🔴 P2: <span id="pis-p2-score">${racers[1] ? Math.floor(racers[1].score) : 0}</span>`;
        pillBottom.innerHTML = '🔵 P1: <strong>[A/D + W]</strong> &nbsp;•&nbsp; 🔴 P2: <strong>[⬅️/➡️ + ⬆️]</strong>';
      }
    }

    function reset() {
      fishCount = 0;
      screenShake = 0;
      trickBanner = { text: '', timer: 0 };
      biomeBanner = { text: '', sub: '', timer: 0, color: '#0284c7' };

      const mode = profile.selectedMode || 'solo';
      if (mode === 'solo') {
        racers = [createRacer('p1', 'YOU', 0, false, null)];
      } else if (mode === 'ai') {
        const aiSkin = profile.equippedSkin === 'abyssal' ? 'aurora' : 'abyssal';
        racers = [
          createRacer('p1', 'YOU', -48, false, null),
          createRacer('ai', 'AI', 48, true, aiSkin)
        ];
      } else {
        const p2Skin = profile.equippedSkin === 'golden' ? 'aurora' : 'golden';
        racers = [
          createRacer('p1', 'P1', -52, false, null),
          createRacer('p2', 'P2', 52, false, p2Skin)
        ];
      }

      updateHudModeLabels();

      sections = [];
      nextSectionY = 0;
      currentBiome = 'land';
      ensureSectionsUpTo(3000);
      objects = [];
      snowParticles = [];
      carveTracks = [];
      speedLines = [];
      nextSpawnDist = 260;
      for (let i = 0; i < 18; i++) {
        spawnRow(nextSpawnDist);
        nextSpawnDist += 76;
      }
    }

    function showModal(mode, titleText, subText) {
      overlay.style.background = 'rgba(2,6,23,0.78)';
      overlay.style.backdropFilter = 'blur(6px)';
      if (mode === 'gameover') {
        overlay.innerHTML = `
          <div style="max-width:430px;width:100%;background:#ffffff;color:#0c4a6e;border:3px solid #0284c7;border-radius:20px;padding:24px;text-align:center;box-shadow:0 18px 44px rgba(0,0,0,0.4);">
            <h2 style="margin:0 0 8px;color:#0284c7;font-size:22px;">${titleText || 'Run Complete!'}</h2>
            <p style="margin:0 0 8px;font-size:14px;color:#1e293b;">${subText || ''}</p>
            <p style="margin:0 0 16px;font-size:13px;color:#0369a1;">Best: <strong>${highScore}</strong> &nbsp;|&nbsp; Salmon Bank: <strong>🐟 ${profile.fishBank || 0}</strong></p>
            <div style="display:flex;gap:10px;justify-content:center;">
              <button id="pis-go" style="flex:1;padding:11px 18px;border:none;border-radius:999px;background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 6px 16px rgba(2,132,199,0.3);">Slide Again [R]</button>
              <button id="pis-menu-btn" style="padding:11px 18px;border:2px solid #0284c7;border-radius:999px;background:#f0f9ff;color:#0c4a6e;font-weight:800;font-size:14px;cursor:pointer;">🏠 Menu</button>
            </div>
          </div>
        `;
      } else {
        const gMode = profile.selectedMode || 'solo';
        overlay.innerHTML = `
          <div style="max-width:440px;width:100%;background:#ffffff;color:#0c4a6e;border:3px solid #0284c7;border-radius:20px;padding:24px;text-align:center;box-shadow:0 18px 44px rgba(0,0,0,0.4);">
            <h2 style="margin:0 0 8px;color:#0284c7;">⏸️ Run Paused</h2>
            <div style="background:#f0f9ff;border:1.5px solid #bae6fd;padding:11px;border-radius:12px;font-size:12.5px;margin-bottom:16px;line-height:1.6;">
              ${gMode === '2p'
                ? `<strong>🔵 Player 1:</strong> A / D to Carve &amp; Spin &nbsp;|&nbsp; W to Hop<br>
                   <strong>🔴 Player 2:</strong> ⬅️ / ➡️ to Carve &amp; Spin &nbsp;|&nbsp; ⬆️ to Hop<br>`
                : `<strong>A / D / ⬅️➡️ or Pointer:</strong> Carve, Swim &amp; Spin Mid-Air<br>
                   <strong>Space / Up / W / Tap:</strong> Hop / Breach Over Hazards<br>`
              }
              <strong>[P]:</strong> Resume &nbsp;|&nbsp; <strong>[R]:</strong> Restart &nbsp;|&nbsp; <strong>[F]:</strong> Fullscreen
            </div>
            <div style="display:flex;gap:10px;justify-content:center;">
              <button id="pis-go" style="flex:1;padding:11px 22px;border:none;border-radius:999px;background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;font-weight:800;font-size:15px;cursor:pointer;">Resume Run</button>
              <button id="pis-menu-btn" style="padding:11px 18px;border:2px solid #0284c7;border-radius:999px;background:#f0f9ff;color:#0c4a6e;font-weight:800;font-size:14px;cursor:pointer;">🏠 Menu</button>
            </div>
          </div>
        `;
      }
      overlay.style.display = 'flex';
      overlay.querySelector('#pis-go').onclick = () => {
        overlay.style.display = 'none';
        if (state !== 'pause') reset();
        state = 'playing';
        tone(360, 620, 0.14);
      };
      const mBtn = overlay.querySelector('#pis-menu-btn');
      if (mBtn) mBtn.onclick = () => { saveProgress(); state = 'start'; showStartScreen(); };
    }

    function spawnBurstParticles(x, y, color, count, speedScale = 1) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (35 + Math.random() * 110) * speedScale;
        snowParticles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 25,
          r: 2 + Math.random() * 3.5,
          color,
          life: 0.35 + Math.random() * 0.3,
          maxLife: 0.65
        });
      }
    }

    function hopRacer(r) {
      if (state === 'playing' && r && r.alive && r.z <= 0) {
        r.vz = 275;
        const rBiome = getBiomeAt(r.y);
        const pColor = rBiome === 'land' ? '#ffffff' : (rBiome === 'sea' ? '#e0f2fe' : '#38bdf8');
        spawnBurstParticles(r.x, r.y + 8, pColor, 12, 0.8);
        tone(320, 540, 0.1, 'triangle');
      }
    }

    function resize() {
      const w = Math.max(280, root.clientWidth || 640);
      const h = Math.max(240, root.clientHeight || 400);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(root);
    window.addEventListener('resize', resize);
    document.addEventListener('fullscreenchange', resize);
    resize();

    function onPointerMove(e) {
      if (state !== 'playing') return;
      if ((profile.selectedMode || 'solo') === '2p') return;
      const p1 = racers[0];
      if (!p1 || !p1.alive) return;
      const rect = canvas.getBoundingClientRect();
      const w = canvas.clientWidth || 640;
      const targetX = (e.clientX - rect.left) - w * 0.5;
      p1.vx = (targetX - p1.x) * 4.8;
      if (p1.z > 0) p1.spin += Math.sign(targetX - p1.x) * 0.14;
    }
    function onPointerDown(e) {
      if (e.target === canvas && (profile.selectedMode || 'solo') !== '2p') {
        onPointerMove(e);
        hopRacer(racers[0]);
      }
    }
    function onKeyDown(e) {
      keys[e.code] = true;
      const mode = profile.selectedMode || 'solo';

      if (mode === '2p') {
        if (e.code === 'KeyW') { e.preventDefault(); hopRacer(racers[0]); }
        else if (e.code === 'ArrowUp') { e.preventDefault(); hopRacer(racers[1]); }
      } else {
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          e.preventDefault();
          hopRacer(racers[0]);
        }
      }

      if (e.code === 'KeyR' && (state === 'playing' || state === 'gameover' || state === 'pause')) {
        overlay.style.display = 'none'; reset(); state = 'playing';
      }
      else if (e.code === 'KeyP') {
        if (state === 'playing') { state = 'pause'; showModal('pause'); }
        else if (state === 'pause') { overlay.style.display = 'none'; state = 'playing'; }
      }
      else if (e.code === 'KeyF') {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      }
    }
    function onKeyUp(e) { keys[e.code] = false; }

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('beforeunload', saveProgress);

    // =========================================================================
    // 7. SIMULATION, AI STEERING & 2-PLAYER PHYSICS
    // =========================================================================
    const HAZARD_TYPES = ['tree', 'crystal', 'icefloe', 'searock', 'coral', 'urchin'];

    function computeAISteering(aiRacer, dt) {
      const aiCfg = AI_LEVELS.find(a => a.id === (profile.aiDifficulty || 'pro')) || AI_LEVELS[1];
      aiRacer.aiThinkTimer -= dt;
      if (aiRacer.aiThinkTimer <= 0) {
        aiRacer.aiThinkTimer = aiCfg.reaction;
        const halfW = 205;
        let bestX = aiRacer.x;
        let bestScore = -99999;

        for (let cx = -halfW; cx <= halfW; cx += 26) {
          let candidateScore = -Math.abs(cx - aiRacer.x) * 0.22;
          for (let i = 0; i < objects.length; i++) {
            const o = objects[i];
            if (o.taken) continue;
            const dy = o.y - aiRacer.y;
            if (dy < -10 || dy > 360) continue;
            const dx = Math.abs(cx - o.x);
            if (HAZARD_TYPES.includes(o.type)) {
              if (dx < o.r + 32) {
                candidateScore -= (420 - dy) * 2.8;
              }
            } else if (o.type === 'fish' || o.type === 'boost' || o.type === 'ramp') {
              if (dx < 34) {
                candidateScore += (380 - dy) * 0.55;
              }
            }
          }
          if (Math.random() < aiCfg.errorChance) {
            candidateScore += (Math.random() - 0.5) * 180;
          }
          if (candidateScore > bestScore) {
            bestScore = candidateScore;
            bestX = cx;
          }
        }
        aiRacer.aiTargetX = bestX;

        // Hop if a hazard is directly ahead and close
        if (aiRacer.z <= 0) {
          for (let i = 0; i < objects.length; i++) {
            const o = objects[i];
            if (!o.taken && HAZARD_TYPES.includes(o.type)) {
              const dy = o.y - aiRacer.y;
              const dx = Math.abs(aiRacer.x - o.x);
              if (dy > 25 && dy < 115 && dx < o.r + 16 && Math.random() > aiCfg.errorChance) {
                hopRacer(aiRacer);
                break;
              }
            }
          }
        }
      }

      const diff = aiRacer.aiTargetX - aiRacer.x;
      if (Math.abs(diff) < 6) return 0;
      return Math.max(-1, Math.min(1, diff / 42));
    }

    function evaluateRaceOutcome() {
      const mode = profile.selectedMode || 'solo';
      if (mode === 'solo') {
        const p1 = racers[0];
        if (!p1.alive) {
          state = 'gameover';
          saveProgress();
          showModal(
            'gameover',
            p1.crashLabel || 'Wiped Out on the Run!',
            `Score: <strong>${Math.floor(p1.score)}</strong> &nbsp;|&nbsp; Fish Caught: <strong>+${fishCount}</strong>`
          );
          return true;
        }
        return false;
      }

      const p1 = racers[0];
      const p2 = racers[1];
      if (mode === '2p') {
        if (!p1.alive || !p2.alive) {
          state = 'gameover';
          saveProgress();
          const p1S = Math.floor(p1.score);
          const p2S = Math.floor(p2.score);
          let headline = '🤝 Double Wipeout Tie!';
          let reason = '';
          if (!p1.alive && p2.alive) {
            headline = '🔴 Player 2 Wins!';
            reason = `🔵 P1 ${p1.crashLabel || 'Wiped Out!'}`;
          } else if (!p2.alive && p1.alive) {
            headline = '🔵 Player 1 Wins!';
            reason = `🔴 P2 ${p2.crashLabel || 'Wiped Out!'}`;
          }
          showModal(
            'gameover',
            headline,
            `${reason ? `${reason}<br>` : ''}🔵 P1: <strong>${p1S}</strong> &nbsp;vs&nbsp; 🔴 P2: <strong>${p2S}</strong>`
          );
          return true;
        }
        return false;
      }

      if (!p1.alive && !p2.alive) {
        state = 'gameover';
        saveProgress();
        const p1S = Math.floor(p1.score);
        const p2S = Math.floor(p2.score);
        const headline = p1S >= p2S ? '🏆 You Beat the AI!' : '🤖 AI Wins the Race!';
        showModal(
          'gameover',
          headline,
          `You: <strong>${p1S}</strong> &nbsp;vs&nbsp; AI: <strong>${p2S}</strong>`
        );
        return true;
      }
      return false;
    }

    function update(dt) {
      const upg = profile.upgrades || { wax: 0, fins: 0, magnet: 0 };
      const skinId = profile.equippedSkin || 'emperor';
      const mode = profile.selectedMode || 'solo';
      const aiCfg = AI_LEVELS.find(a => a.id === (profile.aiDifficulty || 'pro')) || AI_LEVELS[1];

      totalPlaytime += dt;
      playtimeSaveAccum += dt;
      if (playtimeSaveAccum >= 1.0) {
        playtimeSaveAccum = 0;
        saveProgress();
      }

      const leadY = getCameraLeadY();
      ensureSectionsUpTo(leadY + 1600);
      const activeBiome = getBiomeAt(leadY);
      if (activeBiome !== currentBiome) {
        const prevBiome = currentBiome;
        currentBiome = activeBiome;
        const leadRacer = racers.find(r => r.alive) || racers[0];
        if (currentBiome === 'sea') {
          biomeBanner = { text: '🌊 OPEN POLAR SEA', sub: '2× HYDROPLANE SPEED!', timer: 1.7, color: '#0284c7' };
          spawnBurstParticles(leadRacer.x, leadRacer.y, '#ffffff', 32, 1.45);
          spawnBurstParticles(leadRacer.x, leadRacer.y, '#7dd3fc', 22, 1.15);
          tone(280, 660, 0.22, 'sine');
        } else if (currentBiome === 'deepsea') {
          biomeBanner = { text: '🌑 DEEP SEA TRENCH', sub: 'WATCH FOR CORAL & URCHINS!', timer: 1.7, color: '#38bdf8' };
          spawnBurstParticles(leadRacer.x, leadRacer.y, '#2dd4bf', 26, 1.2);
          spawnBurstParticles(leadRacer.x, leadRacer.y, '#38bdf8', 20, 0.9);
          tone(420, 190, 0.26, 'triangle');
        } else {
          biomeBanner = { text: '🏔️ ALPINE GLACIER', sub: 'CARVE THE POWDER SLOPE!', timer: 1.7, color: '#0284c7' };
          spawnBurstParticles(leadRacer.x, leadRacer.y, '#ffffff', 30, 1.35);
          if (prevBiome === 'sea') spawnBurstParticles(leadRacer.x, leadRacer.y, '#bae6fd', 18, 1.1);
          tone(340, 580, 0.2, 'triangle');
        }
      }

      const halfW = 225;
      if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 38);
      if (trickBanner.timer > 0) trickBanner.timer = Math.max(0, trickBanner.timer - dt);
      if (biomeBanner.timer > 0) biomeBanner.timer = Math.max(0, biomeBanner.timer - dt);

      const waxMult = 1 + (upg.wax || 0) * 0.08;
      const finsMult = 1 + (upg.fins || 0) * 0.14;
      const magnetBonus = (upg.magnet || 0) * 18;

      for (let rIdx = 0; rIdx < racers.length; rIdx++) {
        const r = racers[rIdx];
        if (!r.alive) continue;

        if (r.boostTimer > 0) r.boostTimer = Math.max(0, r.boostTimer - dt);

        const rBiome = getBiomeAt(r.y);
        const biomeMult = BIOME_META[rBiome].speedMult;
        const roleSpeedMult = r.isAI ? aiCfg.speedFactor : waxMult;
        const downSpeed = (245 + Math.min(220, r.score * 0.08)) * biomeMult * roleSpeedMult * (r.boostTimer > 0 ? 1.4 : 1);
        r.y += downSpeed * dt;
        addScoreToRacer(r, dt * (r.boostTimer > 0 ? 55 : 35) * (rBiome === 'sea' ? 1.35 : 1));

        let steer = 0;
        if (r.isAI) {
          steer = computeAISteering(r, dt);
        } else if (mode === '2p') {
          if (r.id === 'p1') {
            if (keys['KeyA']) steer -= 1;
            if (keys['KeyD']) steer += 1;
          } else {
            if (keys['ArrowLeft']) steer -= 1;
            if (keys['ArrowRight']) steer += 1;
          }
        } else {
          if (keys['ArrowLeft'] || keys['KeyA']) steer -= 1;
          if (keys['ArrowRight'] || keys['KeyD']) steer += 1;
        }

        const steerMult = r.isAI ? 1.05 : finsMult;
        const steerAccel = (rBiome === 'sea' ? 980 : 860) * steerMult;
        if (steer !== 0) {
          r.vx += steer * steerAccel * dt;
          if (r.z > 0) r.spin += steer * 9.8 * steerMult * dt;
        } else {
          r.vx *= 0.91;
        }

        r.x = Math.max(-halfW, Math.min(halfW, r.x + r.vx * dt));

        const targetBank = Math.max(-0.58, Math.min(0.58, r.vx * 0.0021));
        r.bank += (targetBank - r.bank) * Math.min(1, dt * 14);

        if (r.z <= 0) {
          carveTracks.push({
            x: r.x,
            y: r.y + 8,
            bank: r.bank,
            biome: rBiome,
            life: 0.95,
            maxLife: 0.95
          });

          const carveIntensity = Math.abs(r.vx);
          if (carveIntensity > 40 || r.boostTimer > 0 || rBiome !== 'land') {
            const spraySide = -Math.sign(r.vx || (Math.random() - 0.5));
            const count = (r.boostTimer > 0 || rBiome === 'sea') ? 2 : 1;
            const pColor = rBiome === 'land'
              ? (r.boostTimer > 0 ? '#bae6fd' : '#ffffff')
              : (rBiome === 'sea' ? '#e0f2fe' : '#38bdf8');
            for (let k = 0; k < count; k++) {
              snowParticles.push({
                x: r.x + spraySide * 7,
                y: r.y + 6,
                vx: spraySide * (35 + Math.random() * 65 + carveIntensity * 0.22),
                vy: -20 - Math.random() * 45,
                r: rBiome === 'deepsea' ? (2 + Math.random() * 2.5) : (1.8 + Math.random() * 2.8),
                color: pColor,
                life: 0.32 + Math.random() * 0.22,
                maxLife: 0.54
              });
            }
          }
        }

        if ((r.boostTimer > 0 || downSpeed > 330) && Math.random() < (r.boostTimer > 0 || rBiome === 'sea' ? 0.55 : 0.2)) {
          speedLines.push({
            x: (Math.random() * 2 - 1) * (halfW + 30),
            y: r.y + 460,
            len: 35 + Math.random() * 65,
            life: 0.35
          });
        }

        if (r.z > 0 || r.vz > 0) {
          r.z += r.vz * dt;
          r.vz -= 640 * dt;
          if (r.z <= 0) {
            const flips = Math.floor(Math.abs(r.spin) / (Math.PI * 1.65));
            const pColor = rBiome === 'land' ? '#ffffff' : (rBiome === 'sea' ? '#e0f2fe' : '#38bdf8');
            if (flips > 0) {
              const flipMult = (!r.isAI && skinId === 'aurora') ? 1.1 : 1.0;
              const bonus = Math.round(150 * flips * flipMult);
              addScoreToRacer(r, bonus);
              if (!r.isAI) {
                trickBanner = { text: `${mode === '2p' ? `${r.label}: ` : ''}${flips * 360}° FLIP! +${bonus}`, timer: 1.25 };
                screenShake = 6;
                tone(480, 880, 0.16, 'triangle');
              }
              spawnBurstParticles(r.x, r.y + 6, '#38bdf8', 22, 1.25);
            } else {
              spawnBurstParticles(r.x, r.y + 6, pColor, 10, 0.7);
            }
            r.z = 0;
            r.vz = 0;
            r.spin = 0;
          }
        }
      }

      // Gentle elastic bump between racers in 2P / VS AI
      if (racers.length === 2 && racers[0].alive && racers[1].alive) {
        const a = racers[0];
        const b = racers[1];
        if (Math.abs(a.z - b.z) < 16) {
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < 24) {
            const nx = dx / dist;
            const overlap = 24 - dist;
            a.x -= nx * overlap * 0.5;
            b.x += nx * overlap * 0.5;
            a.vx -= nx * 120;
            b.vx += nx * 120;
            spawnBurstParticles((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, '#e0f2fe', 6, 0.6);
          }
        }
      }

      for (let i = carveTracks.length - 1; i >= 0; i--) {
        carveTracks[i].life -= dt;
        if (carveTracks[i].life <= 0) carveTracks.splice(i, 1);
      }
      for (let i = snowParticles.length - 1; i >= 0; i--) {
        const sp = snowParticles[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 140 * dt;
        sp.life -= dt;
        if (sp.life <= 0) snowParticles.splice(i, 1);
      }
      for (let i = speedLines.length - 1; i >= 0; i--) {
        speedLines[i].life -= dt;
        if (speedLines[i].life <= 0) speedLines.splice(i, 1);
      }

      const newLeadY = getCameraLeadY();
      const leadScore = racers.reduce((acc, r) => Math.max(acc, r.score), 0);
      while (nextSpawnDist < newLeadY + 800) {
        spawnRow(nextSpawnDist);
        const upcomingBiome = getBiomeAt(nextSpawnDist);
        const baseStep = Math.max(54, 76 - leadScore * 0.005);
        nextSpawnDist += baseStep * BIOME_META[upcomingBiome].spacingMult;
      }

      const minAliveY = racers.filter(r => r.alive).reduce((m, r) => Math.min(m, r.y), newLeadY);
      for (let i = objects.length - 1; i >= 0; i--) {
        if (objects[i].y < minAliveY - 320) {
          objects.splice(i, 1);
        }
      }
      // Also keep sections until all alive racers have passed them
      while (sections.length > 2 && sections[0].endY < minAliveY - 800) {
        sections.shift();
      }

      for (let i = 0; i < objects.length; i++) {
        const o = objects[i];
        if (o.taken) continue;

        for (let rIdx = 0; rIdx < racers.length; rIdx++) {
          const r = racers[rIdx];
          if (!r.alive) continue;
          const d = Math.hypot(r.x - o.x, r.y - o.y);

          if (!r.isAI && o.type === 'fish' && magnetBonus > 0 && d < o.r + 12 + magnetBonus) {
            o.x += (r.x - o.x) * Math.min(1, dt * 11);
            o.y += (r.y - o.y) * Math.min(1, dt * 11);
          }

          if (d < o.r + 12) {
            if (o.type === 'fish') {
              o.taken = true;
              const gain = (!r.isAI && skinId === 'golden') ? 2 : 1;
              if (!r.isAI) {
                fishCount += gain;
                profile.fishBank = (profile.fishBank || 0) + gain;
                tone(560, 860, 0.1, 'sine');
              }
              addScoreToRacer(r, 60 * gain);
              spawnBurstParticles(o.x, o.y, o.biome === 'deepsea' ? '#38bdf8' : '#fbbf24', 14, 0.9);
              break;
            } else if (o.type === 'ramp' && r.z < 12) {
              r.vz = 395;
              r.z = 13;
              spawnBurstParticles(o.x, o.y, '#e0f2fe', 16, 1.1);
              if (!r.isAI) tone(340, 740, 0.15, 'triangle');
            } else if (o.type === 'boost' && r.z < 10) {
              r.boostTimer = (!r.isAI && skinId === 'abyssal') ? 1.38 : 1.15;
              addScoreToRacer(r, 40);
              if (!r.isAI) {
                screenShake = 4;
                tone(440, 780, 0.12, 'sine');
              }
              spawnBurstParticles(o.x, o.y, '#7dd3fc', 18, 1.3);
            } else if (HAZARD_TYPES.includes(o.type) && r.z < 18) {
              r.alive = false;
              r.crashLabel = o.crashLabel;
              spawnBurstParticles(r.x, r.y, '#ffffff', 28, 1.4);
              if (!r.isAI) {
                screenShake = 14;
                tone(180, 45, 0.4, 'sawtooth');
                if (mode !== 'solo') {
                  trickBanner = { text: `${r.label} WIPED OUT!`, timer: 1.5 };
                }
              }
              if (evaluateRaceOutcome()) return;
            }
          }
        }
      }
    }

    // =========================================================================
    // 8. TERRAIN-INTEGRATED BARRIERS & SCULPTED ORGANIC BIOME TRANSITIONS
    // =========================================================================
    function getTransitionSeamY(sec, x) {
      const ph = sec.wavePhase || 0;
      return sec.startY + Math.sin(x * 0.011 + ph) * 26 + Math.cos(x * 0.024 - ph * 0.7) * 11;
    }

    function drawEmbeddedSnowDrift(rx, ry, offsetY = 9) {
      const driftGrad = ctx.createRadialGradient(0, offsetY, rx * 0.25, 0, offsetY, rx);
      driftGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      driftGrad.addColorStop(0.55, 'rgba(224, 242, 254, 0.72)');
      driftGrad.addColorStop(0.82, 'rgba(147, 197, 253, 0.28)');
      driftGrad.addColorStop(1, 'rgba(240, 249, 255, 0)');
      ctx.fillStyle = driftGrad;
      ctx.beginPath();
      ctx.ellipse(0, offsetY, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      const leeGrad = ctx.createLinearGradient(0, offsetY - 2, 0, offsetY + ry * 1.45);
      leeGrad.addColorStop(0, 'rgba(125, 211, 252, 0.34)');
      leeGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
      ctx.fillStyle = leeGrad;
      ctx.beginPath();
      ctx.ellipse(2, offsetY + ry * 0.55, rx * 0.72, ry * 0.85, 0.06, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawWaterRippleCollar(rx, ry, offsetY = 6, seed = 0) {
      const pulse = (animClock * 0.7 + seed) % 1;
      ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - pulse) * 0.45})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, offsetY, rx * (0.85 + pulse * 0.45), ry * (0.85 + pulse * 0.45), 0, 0, Math.PI * 2);
      ctx.stroke();

      const foamGrad = ctx.createRadialGradient(0, offsetY, rx * 0.45, 0, offsetY, rx * 1.05);
      foamGrad.addColorStop(0, 'rgba(224, 242, 254, 0.78)');
      foamGrad.addColorStop(0.6, 'rgba(125, 211, 252, 0.35)');
      foamGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = foamGrad;
      ctx.beginPath();
      ctx.ellipse(0, offsetY, rx * 1.05, ry * 1.05, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawAbyssalBedCollar(rx, ry, glowColor = 'rgba(56, 189, 248, 0.24)', offsetY = 9) {
      const bedGrad = ctx.createRadialGradient(0, offsetY, rx * 0.2, 0, offsetY, rx * 1.15);
      bedGrad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
      bedGrad.addColorStop(0.55, glowColor);
      bedGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = bedGrad;
      ctx.beginPath();
      ctx.ellipse(0, offsetY, rx * 1.15, ry * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawRealisticPineTree(x, y, scale, driftSeed = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      const sway = Math.sin(animClock * 2.4 + driftSeed) * 0.025;
      drawEmbeddedSnowDrift(24, 10, 9);

      ctx.fillStyle = 'rgba(12, 74, 110, 0.16)';
      ctx.beginPath();
      ctx.ellipse(5, 11, 17, 6.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(sway);

      const trunkGrad = ctx.createLinearGradient(-4, 0, 4, 0);
      trunkGrad.addColorStop(0, '#451a03');
      trunkGrad.addColorStop(0.5, '#78350f');
      trunkGrad.addColorStop(1, '#290f02');
      ctx.fillStyle = trunkGrad;
      ctx.fillRect(-3.5, 4, 7, 6);

      const tiers = [
        { topY: -10, botY: 7, halfW: 18 },
        { topY: -22, botY: -2, halfW: 14 },
        { topY: -33, botY: -13, halfW: 9.5 }
      ];

      tiers.forEach(t => {
        const leftGrad = ctx.createLinearGradient(-t.halfW, t.topY, 0, t.botY);
        leftGrad.addColorStop(0, '#16a34a');
        leftGrad.addColorStop(1, '#15803d');
        ctx.fillStyle = leftGrad;
        ctx.beginPath();
        ctx.moveTo(0, t.topY);
        ctx.lineTo(-t.halfW, t.botY);
        ctx.quadraticCurveTo(-t.halfW * 0.45, t.botY + 3, 0, t.botY + 1);
        ctx.closePath();
        ctx.fill();

        const rightGrad = ctx.createLinearGradient(0, t.topY, t.halfW, t.botY);
        rightGrad.addColorStop(0, '#14532d');
        rightGrad.addColorStop(1, '#052e16');
        ctx.fillStyle = rightGrad;
        ctx.beginPath();
        ctx.moveTo(0, t.topY);
        ctx.lineTo(0, t.botY + 1);
        ctx.quadraticCurveTo(t.halfW * 0.45, t.botY + 3, t.halfW, t.botY);
        ctx.closePath();
        ctx.fill();

        const snowGrad = ctx.createLinearGradient(-t.halfW * 0.6, t.topY, t.halfW * 0.6, t.topY + 9);
        snowGrad.addColorStop(0, '#ffffff');
        snowGrad.addColorStop(0.65, '#f0f9ff');
        snowGrad.addColorStop(1, '#bae6fd');
        ctx.fillStyle = snowGrad;
        ctx.beginPath();
        ctx.moveTo(0, t.topY - 0.5);
        ctx.lineTo(-t.halfW * 0.66, t.topY + (t.botY - t.topY) * 0.54);
        ctx.quadraticCurveTo(-t.halfW * 0.3, t.topY + (t.botY - t.topY) * 0.64, 0, t.topY + (t.botY - t.topY) * 0.48);
        ctx.quadraticCurveTo(t.halfW * 0.3, t.topY + (t.botY - t.topY) * 0.64, t.halfW * 0.66, t.topY + (t.botY - t.topY) * 0.54);
        ctx.closePath();
        ctx.fill();
      });

      const baseSnow = ctx.createLinearGradient(0, 3, 0, 11);
      baseSnow.addColorStop(0, 'rgba(240, 249, 255, 0)');
      baseSnow.addColorStop(0.55, 'rgba(240, 249, 255, 0.85)');
      baseSnow.addColorStop(1, '#f0f9ff');
      ctx.fillStyle = baseSnow;
      ctx.beginPath();
      ctx.ellipse(0, 8.5, 19, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawGlacialIceSpire(x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      drawEmbeddedSnowDrift(23, 9.5, 9);

      const shards = [
        { ox: -10, oy: 4, w: 6, h: 17, tilt: -0.22 },
        { ox: 10, oy: 5, w: 5.5, h: 15, tilt: 0.25 }
      ];
      shards.forEach(s => {
        ctx.save();
        ctx.translate(s.ox, s.oy);
        ctx.rotate(s.tilt);
        const sLit = ctx.createLinearGradient(0, -s.h, 0, 6);
        sLit.addColorStop(0, '#e0f2fe');
        sLit.addColorStop(1, '#7dd3fc');
        ctx.fillStyle = sLit;
        ctx.beginPath();
        ctx.moveTo(0, -s.h);
        ctx.lineTo(-s.w, 6);
        ctx.lineTo(0, 7);
        ctx.closePath();
        ctx.fill();

        const sShd = ctx.createLinearGradient(0, -s.h, 0, 6);
        sShd.addColorStop(0, '#38bdf8');
        sShd.addColorStop(1, '#0284c7');
        ctx.fillStyle = sShd;
        ctx.beginPath();
        ctx.moveTo(0, -s.h);
        ctx.lineTo(0, 7);
        ctx.lineTo(s.w, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      const litFacet = ctx.createLinearGradient(-11, -28, 0, 9);
      litFacet.addColorStop(0, '#ffffff');
      litFacet.addColorStop(0.5, '#e0f2fe');
      litFacet.addColorStop(1, '#7dd3fc');
      ctx.fillStyle = litFacet;
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(-11, 7);
      ctx.lineTo(0, 10);
      ctx.closePath();
      ctx.fill();

      const darkFacet = ctx.createLinearGradient(0, -28, 11, 9);
      darkFacet.addColorStop(0, '#bae6fd');
      darkFacet.addColorStop(0.55, '#38bdf8');
      darkFacet.addColorStop(1, '#0284c7');
      ctx.fillStyle = darkFacet;
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(0, 10);
      ctx.lineTo(11, 7);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-11, 7);
      ctx.lineTo(0, -28);
      ctx.lineTo(0, 10);
      ctx.stroke();

      const lapGrad = ctx.createLinearGradient(0, 3, 0, 12);
      lapGrad.addColorStop(0, 'rgba(240, 249, 255, 0)');
      lapGrad.addColorStop(0.5, 'rgba(240, 249, 255, 0.88)');
      lapGrad.addColorStop(1, '#f0f9ff');
      ctx.fillStyle = lapGrad;
      ctx.beginPath();
      ctx.ellipse(0, 8.5, 17, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawDriftingIceFloe(x, y, scale, driftSeed = 0) {
      ctx.save();
      const bobY = Math.sin(animClock * 3.2 + driftSeed) * 2.2;
      ctx.translate(x, y + bobY);
      ctx.scale(scale, scale);

      drawWaterRippleCollar(27, 13, 5, driftSeed * 0.3);

      ctx.fillStyle = 'rgba(7, 89, 133, 0.48)';
      ctx.beginPath();
      ctx.ellipse(1, 6, 25, 12, 0.05, 0, Math.PI * 2);
      ctx.fill();

      const rimGrad = ctx.createLinearGradient(-22, 0, 22, 8);
      rimGrad.addColorStop(0, '#bae6fd');
      rimGrad.addColorStop(0.5, '#38bdf8');
      rimGrad.addColorStop(1, '#0284c7');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.moveTo(-22, -2);
      ctx.lineTo(-15, -10);
      ctx.lineTo(14, -9);
      ctx.lineTo(22, -1);
      ctx.lineTo(18, 8);
      ctx.lineTo(-17, 8);
      ctx.closePath();
      ctx.fill();

      const topGrad = ctx.createLinearGradient(0, -11, 0, 4);
      topGrad.addColorStop(0, '#ffffff');
      topGrad.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = topGrad;
      ctx.beginPath();
      ctx.moveTo(-21, -3);
      ctx.lineTo(-14, -11);
      ctx.lineTo(13, -10);
      ctx.lineTo(21, -2);
      ctx.lineTo(15, 3);
      ctx.lineTo(-15, 3);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawBarnacleSeaStack(x, y, scale, driftSeed = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      drawWaterRippleCollar(23, 10, 8, driftSeed * 0.4);

      const leftRock = ctx.createLinearGradient(-15, -22, 0, 9);
      leftRock.addColorStop(0, '#64748b');
      leftRock.addColorStop(0.6, '#334155');
      leftRock.addColorStop(1, '#0f172a');
      ctx.fillStyle = leftRock;
      ctx.beginPath();
      ctx.moveTo(-2, -22);
      ctx.lineTo(-15, 7);
      ctx.lineTo(0, 9);
      ctx.closePath();
      ctx.fill();

      const rightRock = ctx.createLinearGradient(0, -22, 15, 9);
      rightRock.addColorStop(0, '#334155');
      rightRock.addColorStop(1, '#020617');
      ctx.fillStyle = rightRock;
      ctx.beginPath();
      ctx.moveTo(-2, -22);
      ctx.lineTo(0, 9);
      ctx.lineTo(15, 7);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.beginPath();
      ctx.ellipse(0, 7.5, 16, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawAbyssalCoralSpire(x, y, scale, driftSeed = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      const sway = Math.sin(animClock * 2.8 + driftSeed) * 0.04;
      drawAbyssalBedCollar(24, 10, 'rgba(45, 212, 191, 0.28)', 9);

      ctx.rotate(sway);

      const branches = [
        { bx: -7, by: 5, tx: -15, ty: -18, w: 4.5, c1: '#14b8a6', c2: '#5eead4' },
        { bx: 7, by: 5, tx: 14, ty: -16, w: 4.2, c1: '#0284c7', c2: '#38bdf8' },
        { bx: 0, by: 6, tx: -2, ty: -27, w: 5.5, c1: '#0d9488', c2: '#99f6e4' }
      ];

      branches.forEach(b => {
        const g = ctx.createLinearGradient(b.bx, b.by, b.tx, b.ty);
        g.addColorStop(0, '#042f2e');
        g.addColorStop(0.55, b.c1);
        g.addColorStop(1, b.c2);
        ctx.strokeStyle = g;
        ctx.lineWidth = b.w;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.bx, b.by);
        ctx.quadraticCurveTo((b.bx + b.tx) * 0.5 - 3, (b.by + b.ty) * 0.5, b.tx, b.ty);
        ctx.stroke();

        ctx.fillStyle = '#ccfbf1';
        ctx.beginPath();
        ctx.arc(b.tx, b.ty, b.w * 0.45, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.ellipse(0, 8, 15, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawGiantSeaUrchin(x, y, scale, driftSeed = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      drawAbyssalBedCollar(22, 9.5, 'rgba(168, 85, 247, 0.28)', 8);

      const pulse = 1 + Math.sin(animClock * 4 + driftSeed) * 0.04;
      ctx.scale(pulse, pulse);

      const numSpines = 14;
      for (let i = 0; i < numSpines; i++) {
        const ang = (i / numSpines) * Math.PI * 2 + driftSeed;
        const len = 16 + (i % 2) * 4;
        const sx = Math.cos(ang) * len;
        const sy = Math.sin(ang) * len * 0.85 - 2;

        ctx.strokeStyle = '#3b0764';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = '#e879f9';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      const coreGrad = ctx.createRadialGradient(-3, -5, 2, 0, -2, 11);
      coreGrad.addColorStop(0, '#7e22ce');
      coreGrad.addColorStop(0.65, '#3b0764');
      coreGrad.addColorStop(1, '#090d16');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, -2, 10.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawRealisticRamp(x, y, biome = 'land') {
      ctx.save();
      ctx.translate(x, y);

      if (biome === 'sea') {
        const swellGrad = ctx.createLinearGradient(0, -13, 0, 12);
        swellGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
        swellGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.72)');
        swellGrad.addColorStop(0.85, '#7dd3fc');
        swellGrad.addColorStop(1, '#ffffff');
        ctx.fillStyle = swellGrad;
        ctx.beginPath();
        ctx.moveTo(-24, -11);
        ctx.quadraticCurveTo(0, -14, 24, -11);
        ctx.lineTo(27, 8);
        ctx.quadraticCurveTo(0, 11, -27, 8);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-26, 7.5);
        ctx.quadraticCurveTo(0, 10.5, 26, 7.5);
        ctx.stroke();
      } else if (biome === 'deepsea') {
        const plumeGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 28);
        plumeGrad.addColorStop(0, 'rgba(56, 189, 248, 0.68)');
        plumeGrad.addColorStop(0.55, 'rgba(14, 165, 233, 0.32)');
        plumeGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = plumeGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 28, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        for (let b = -2; b <= 2; b++) {
          const by = ((animClock * 26 + b * 7) % 18) - 9;
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.85)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(b * 8, by, 3.2 - Math.abs(b) * 0.3, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        const apronGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, 34);
        apronGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
        apronGrad.addColorStop(0.65, 'rgba(224, 242, 254, 0.65)');
        apronGrad.addColorStop(1, 'rgba(240, 249, 255, 0)');
        ctx.fillStyle = apronGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        const slopeFaceGrad = ctx.createLinearGradient(0, -13, 0, 8);
        slopeFaceGrad.addColorStop(0, 'rgba(240, 249, 255, 0.15)');
        slopeFaceGrad.addColorStop(0.45, '#f0f9ff');
        slopeFaceGrad.addColorStop(0.85, '#ffffff');
        slopeFaceGrad.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = slopeFaceGrad;
        ctx.beginPath();
        ctx.moveTo(-22, -12);
        ctx.quadraticCurveTo(0, -14, 22, -12);
        ctx.lineTo(26, 7);
        ctx.quadraticCurveTo(0, 9.5, -26, 7);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(147, 197, 253, 0.38)';
        ctx.lineWidth = 1.4;
        [-11, -4, 4, 11].forEach(gx => {
          ctx.beginPath();
          ctx.moveTo(gx * 0.85, -10);
          ctx.lineTo(gx, 6);
          ctx.stroke();
        });

        const lipShadowGrad = ctx.createLinearGradient(0, 6.5, 0, 15);
        lipShadowGrad.addColorStop(0, 'rgba(3, 105, 161, 0.34)');
        lipShadowGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
        lipShadowGrad.addColorStop(1, 'rgba(240, 249, 255, 0)');
        ctx.fillStyle = lipShadowGrad;
        ctx.beginPath();
        ctx.moveTo(-26, 7);
        ctx.quadraticCurveTo(0, 9.5, 26, 7);
        ctx.lineTo(23, 14.5);
        ctx.quadraticCurveTo(0, 16.5, -23, 14.5);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.98)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-25, 6.8);
        ctx.quadraticCurveTo(0, 9.2, 25, 6.8);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawCryoBoostPad(x, y, biome = 'land') {
      ctx.save();
      ctx.translate(x, y);

      if (biome === 'sea') {
        const ripGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
        ripGrad.addColorStop(0, 'rgba(224, 242, 254, 0.78)');
        ripGrad.addColorStop(0.6, 'rgba(125, 211, 252, 0.35)');
        ripGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
        ctx.fillStyle = ripGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 25, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.8;
        [-6, 0, 6].forEach(lx => {
          ctx.beginPath();
          ctx.moveTo(lx, -14);
          ctx.lineTo(lx, 14);
          ctx.stroke();
        });
      } else if (biome === 'deepsea') {
        const bioGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
        bioGrad.addColorStop(0, 'rgba(45, 212, 191, 0.75)');
        bioGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.32)');
        bioGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = bioGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const iceGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 25);
        iceGrad.addColorStop(0, 'rgba(56, 189, 248, 0.62)');
        iceGrad.addColorStop(0.55, 'rgba(125, 211, 252, 0.42)');
        iceGrad.addColorStop(0.82, 'rgba(186, 230, 253, 0.18)');
        iceGrad.addColorStop(1, 'rgba(240, 249, 255, 0)');
        ctx.fillStyle = iceGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 24, 17, 0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-10, -5);
        ctx.lineTo(-2, 1);
        ctx.lineTo(8, -4);
        ctx.moveTo(-5, 6);
        ctx.lineTo(6, 3);
        ctx.stroke();

        const shimmerY = ((animClock * 22) % 20) - 10;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-11, shimmerY);
        ctx.lineTo(11, shimmerY - 2);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawRealisticSalmon(x, y, phase, biome = 'land') {
      ctx.save();
      ctx.translate(x, y + Math.sin(animClock * 6 + phase) * 2.5);
      const wiggle = Math.sin(animClock * 12 + phase) * 0.16;
      ctx.rotate(wiggle);

      if (biome === 'deepsea') {
        const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
        halo.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
        halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(12, 74, 110, 0.16)';
        ctx.beginPath();
        ctx.ellipse(0, 8, 11, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = biome === 'deepsea' ? '#0284c7' : '#d97706';
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.lineTo(-16, -5);
      ctx.lineTo(-13.5, 0);
      ctx.lineTo(-16, 5);
      ctx.closePath();
      ctx.fill();

      const fishGrad = ctx.createLinearGradient(0, -6, 0, 6);
      if (biome === 'deepsea') {
        fishGrad.addColorStop(0, '#0284c7');
        fishGrad.addColorStop(0.45, '#38bdf8');
        fishGrad.addColorStop(0.75, '#e0f2fe');
        fishGrad.addColorStop(1, '#0ea5e9');
      } else {
        fishGrad.addColorStop(0, '#d97706');
        fishGrad.addColorStop(0.35, '#fbbf24');
        fishGrad.addColorStop(0.65, '#fef3c7');
        fishGrad.addColorStop(1, '#f59e0b');
      }
      ctx.fillStyle = fishGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 11.5, 5.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = biome === 'deepsea' ? '#0369a1' : '#b45309';
      ctx.beginPath();
      ctx.moveTo(-2, -5.5);
      ctx.lineTo(2, -9);
      ctx.lineTo(4, -5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(7.5, -1.2, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(8, -1.6, 0.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawRealisticPenguin(r) {
      if (!r.alive) return;
      const rBiome = getBiomeAt(r.y);
      const skinId = r.skinOverride || profile.equippedSkin || 'emperor';
      const skin = PENGUIN_SKINS.find(x => x.id === skinId) || PENGUIN_SKINS[0];
      const airScale = 1 + Math.min(0.38, r.z * 0.0022);
      const flutter = Math.sin(animClock * (rBiome === 'land' ? 18 : 26)) * (r.z > 0 ? 0.35 : 0.16);

      const shadowScale = Math.max(0.45, 1 - r.z * 0.003);
      ctx.save();
      ctx.translate(r.x, r.y + 9);
      ctx.scale(shadowScale, shadowScale);
      ctx.fillStyle = rBiome === 'deepsea'
        ? `rgba(2, 6, 23, ${0.55 * shadowScale})`
        : `rgba(12, 74, 110, ${0.26 * shadowScale})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(r.x, r.y - r.z * 0.48);
      ctx.scale(airScale, airScale);
      ctx.rotate(r.spin + r.bank);

      if (rBiome === 'deepsea') {
        const deepHalo = ctx.createRadialGradient(0, 0, 6, 0, 0, 30);
        deepHalo.addColorStop(0, 'rgba(56, 189, 248, 0.38)');
        deepHalo.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = deepHalo;
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();
      }

      if (r.boostTimer > 0 || rBiome === 'sea') {
        const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
        aura.addColorStop(0, 'rgba(186, 230, 253, 0.58)');
        aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = skin.beak;
      [-6.5, 6.5].forEach((fx, idx) => {
        ctx.save();
        ctx.translate(fx, -14);
        ctx.rotate((idx === 0 ? -0.22 : 0.22) + Math.sin(animClock * 16 + idx) * 0.08);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-4.5, -6);
        ctx.lineTo(0, -4.5);
        ctx.lineTo(4.5, -6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      [-1, 1].forEach(side => {
        ctx.save();
        ctx.translate(side * 10.5, -2);
        ctx.rotate(side * (0.48 + flutter) - r.bank * 0.45);

        const flipGrad = ctx.createLinearGradient(0, -4, side * 12, 6);
        flipGrad.addColorStop(0, skin.back);
        flipGrad.addColorStop(0.7, '#1e293b');
        flipGrad.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = flipGrad;

        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.quadraticCurveTo(side * 12, 1, side * 10, 9);
        ctx.quadraticCurveTo(side * 3, 7, 0, 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      const backGrad = ctx.createRadialGradient(-4, -3, 2, 0, 0, 18);
      backGrad.addColorStop(0, '#334155');
      backGrad.addColorStop(0.55, skin.back);
      backGrad.addColorStop(1, '#020617');
      ctx.fillStyle = backGrad;
      ctx.beginPath();
      ctx.ellipse(0, -1, 12.2, 16.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const bellyGrad = ctx.createLinearGradient(0, -6, 0, 14);
      bellyGrad.addColorStop(0, '#e2e8f0');
      bellyGrad.addColorStop(0.5, '#ffffff');
      bellyGrad.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = bellyGrad;
      ctx.beginPath();
      ctx.ellipse(0, 3.5, 8.8, 10.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = backGrad;
      ctx.beginPath();
      ctx.ellipse(0, -2.5, 8.5, 13.5, 0, 0, Math.PI * 2);
      ctx.fill();

      [-1, 1].forEach(side => {
        const earGrad = ctx.createRadialGradient(side * 6.5, 7.5, 0.5, side * 6.5, 7.5, 5.2);
        earGrad.addColorStop(0, skin.crest);
        earGrad.addColorStop(0.65, skin.beak);
        earGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.ellipse(side * 6.4, 7.5, 3.6, 5.2, side * 0.25, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(0, 10.5, 7.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.beginPath();
      ctx.ellipse(-2.2, 8.2, 3.2, 2.0, -0.3, 0, Math.PI * 2);
      ctx.fill();

      [-3.4, 3.4].forEach(ex => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex, 12.2, 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#020617';
        ctx.beginPath();
        ctx.arc(ex * 1.05, 12.6, 1.15, 0, Math.PI * 2);
        ctx.fill();
      });

      const beakGrad = ctx.createLinearGradient(0, 14, 0, 23);
      beakGrad.addColorStop(0, '#1e293b');
      beakGrad.addColorStop(0.55, skin.beak);
      beakGrad.addColorStop(1, skin.crest);
      ctx.fillStyle = beakGrad;
      ctx.beginPath();
      ctx.moveTo(-3.4, 15.2);
      ctx.lineTo(3.4, 15.2);
      ctx.lineTo(0, 22.8);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = skin.back;
      ctx.beginPath();
      ctx.moveTo(-3, -16);
      ctx.lineTo(3, -16);
      ctx.lineTo(0, -21);
      ctx.closePath();
      ctx.fill();

      ctx.restore();

      // Compact floating tag in VS AI or 2-Player mode
      if (racers.length > 1) {
        ctx.save();
        ctx.translate(r.x, r.y - r.z * 0.48 - 26);
        ctx.font = '900 10px system-ui,sans-serif';
        ctx.textAlign = 'center';
        const badgeBg = r.id === 'p1' ? '#0284c7' : '#e11d48';
        ctx.fillStyle = badgeBg;
        ctx.beginPath();
        ctx.roundRect(-16, -9, 32, 14, 7);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(r.label, 0, 1);
        ctx.restore();
      }
    }

    // =========================================================================
    // 9. MAIN SCENE RENDERER (SINGLE CAMERA OR 2-PLAYER SPLIT-SCREEN PERSPECTIVES)
    // =========================================================================
    function renderViewport(vx, vy, vw, vh, focusRacer, showBanner) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(vx, vy, vw, vh);
      ctx.clip();
      ctx.translate(vx, vy);

      if (screenShake > 0.2) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
      }

      const camFocusY = focusRacer ? focusRacer.y : getCameraLeadY();
      const camFocusX = focusRacer ? focusRacer.x : 0;
      const viewBiome = getBiomeAt(camFocusY);
      const camY = camFocusY - 135;
      const halfW = 225;
      ensureSectionsUpTo(camY + vh + 600);

      // Fit full slope width inside narrow split-screen panels cleanly without clipping
      const slopeTotalW = (halfW + 30) * 2;
      const zoom = vw < slopeTotalW ? Math.max(0.56, vw / slopeTotalW) : 1;
      const effW = vw / zoom;
      const effH = vh / zoom;

      ctx.save();
      ctx.scale(zoom, zoom);

      const tileSize = 512;
      const startTileX = -((effW * 0.5) % tileSize) - tileSize;
      const scrollY = ((camY % tileSize) + tileSize) % tileSize;

      for (let s = 0; s < sections.length; s++) {
        const sec = sections[s];
        const nextSec = sections[s + 1];
        const topApprox = sec.startY - camY;
        const botApprox = sec.endY - camY;
        if (botApprox < -90 || topApprox > effH + 90) continue;

        const tileImg = sec.type === 'land'
          ? landTileCanvas
          : (sec.type === 'sea' ? seaTileCanvas : deepTileCanvas);

        ctx.save();
        ctx.beginPath();
        const step = 32;
        if (s === 0) {
          ctx.moveTo(0, -90);
          ctx.lineTo(effW, -90);
        } else {
          for (let sx = 0; sx <= effW + step; sx += step) {
            const wy = getTransitionSeamY(sec, sx - effW * 0.5) - camY;
            if (sx === 0) ctx.moveTo(sx, wy);
            else ctx.lineTo(sx, wy);
          }
        }
        if (nextSec) {
          for (let sx = effW + step; sx >= 0; sx -= step) {
            const wy = getTransitionSeamY(nextSec, sx - effW * 0.5) - camY;
            ctx.lineTo(sx, wy);
          }
        } else {
          ctx.lineTo(effW, effH + 90);
          ctx.lineTo(0, effH + 90);
        }
        ctx.closePath();
        ctx.clip();

        for (let tx = startTileX; tx < effW + tileSize; tx += tileSize) {
          for (let ty = -scrollY - tileSize; ty < effH + tileSize; ty += tileSize) {
            ctx.drawImage(tileImg, tx, ty);
          }
        }

        const clipTop = Math.max(0, topApprox - 50);
        const clipBot = Math.min(effH, botApprox + 50);
        if (sec.type === 'land') {
          const sunSweep = ctx.createLinearGradient(0, clipTop, effW, clipBot);
          sunSweep.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
          sunSweep.addColorStop(0.5, 'rgba(186, 230, 253, 0.04)');
          sunSweep.addColorStop(1, 'rgba(125, 211, 252, 0.18)');
          ctx.fillStyle = sunSweep;
          ctx.fillRect(0, clipTop, effW, clipBot - clipTop);
        } else if (sec.type === 'sea') {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.14)';
          for (let r = 0; r < 5; r++) {
            const ry = ((clipTop + r * 110 + animClock * 48) % (effH + 120)) - 60;
            ctx.beginPath();
            ctx.ellipse(effW * 0.5 + Math.sin(animClock * 1.5 + r) * 90, ry, 180, 14, 0.05, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          for (let r = 0; r < 4; r++) {
            const rx = effW * (0.2 + r * 0.2) + Math.sin(animClock * 0.8 + r) * 28;
            const shaft = ctx.createLinearGradient(rx, clipTop, rx + 65, clipBot);
            shaft.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
            shaft.addColorStop(0.6, 'rgba(45, 212, 191, 0.06)');
            shaft.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = shaft;
            ctx.beginPath();
            ctx.moveTo(rx - 28, clipTop);
            ctx.lineTo(rx + 28, clipTop);
            ctx.lineTo(rx + 95, clipBot);
            ctx.lineTo(rx + 15, clipBot);
            ctx.closePath();
            ctx.fill();
          }
        }
        ctx.restore();
      }

      for (let s = 1; s < sections.length; s++) {
        const sec = sections[s];
        const prevSec = sections[s - 1];
        const approxSeamY = sec.startY - camY;
        if (approxSeamY < -110 || approxSeamY > effH + 110) continue;

        const step = 20;
        const pts = [];
        for (let sx = -20; sx <= effW + 20; sx += step) {
          const wy = getTransitionSeamY(sec, sx - effW * 0.5) - camY + Math.sin(sx * 0.03 + animClock * 3.5) * 3.2;
          pts.push([sx, wy]);
        }

        if ((prevSec.type === 'land' && sec.type === 'sea') || (prevSec.type === 'sea' && sec.type === 'land')) {
          ctx.save();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
          ctx.lineWidth = 36;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          pts.forEach(([px, py], idx) => idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
          ctx.stroke();

          ctx.strokeStyle = 'rgba(224, 242, 254, 0.72)';
          ctx.lineWidth = 16;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
          ctx.lineWidth = 5;
          ctx.stroke();

          for (let i = 1; i < pts.length - 1; i += 2) {
            const [fx, fy] = pts[i];
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.beginPath();
            ctx.ellipse(fx, fy + Math.sin(i * 1.7 + animClock * 2) * 3, 14, 5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else if ((prevSec.type === 'sea' && sec.type === 'deepsea') || (prevSec.type === 'deepsea' && sec.type === 'sea')) {
          ctx.save();
          ctx.strokeStyle = 'rgba(7, 25, 54, 0.72)';
          ctx.lineWidth = 48;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          pts.forEach(([px, py], idx) => idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
          ctx.stroke();

          ctx.strokeStyle = 'rgba(45, 212, 191, 0.35)';
          ctx.lineWidth = 10;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.strokeStyle = 'rgba(2, 6, 23, 0.78)';
          ctx.lineWidth = 44;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          pts.forEach(([px, py], idx) => idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
          ctx.stroke();

          ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
          ctx.lineWidth = 6;
          ctx.stroke();
          ctx.restore();
        }
      }

      if (bgMountainImg.complete && bgMountainImg.naturalWidth > 0 && viewBiome === 'land') {
        const horizonH = Math.min(138, effH * 0.27);
        const parallaxX = -camFocusX * 0.18;
        const imgW = Math.max(effW * 1.3, 960);
        const drawX = (effW - imgW) * 0.5 + parallaxX;
        ctx.drawImage(bgMountainImg, drawX, 0, imgW, horizonH);
      }

      ctx.save();
      ctx.translate(effW * 0.5, -camY);

      const leftEdge = -halfW - 16;
      const rightEdge = halfW + 16;
      const sideW = Math.max(40, effW * 0.5 - rightEdge);

      const leftBankGrad = ctx.createLinearGradient(leftEdge - 36, 0, leftEdge + 6, 0);
      const rightBankGrad = ctx.createLinearGradient(rightEdge - 6, 0, rightEdge + 36, 0);
      if (viewBiome === 'land') {
        leftBankGrad.addColorStop(0, '#bae6fd');
        leftBankGrad.addColorStop(0.75, '#e0f2fe');
        leftBankGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        rightBankGrad.addColorStop(0, 'rgba(186, 230, 253, 0)');
        rightBankGrad.addColorStop(0.25, '#e0f2fe');
        rightBankGrad.addColorStop(1, '#bae6fd');
      } else if (viewBiome === 'sea') {
        leftBankGrad.addColorStop(0, '#075985');
        leftBankGrad.addColorStop(1, 'rgba(3, 105, 161, 0)');
        rightBankGrad.addColorStop(0, 'rgba(3, 105, 161, 0)');
        rightBankGrad.addColorStop(1, '#075985');
      } else {
        leftBankGrad.addColorStop(0, '#020617');
        leftBankGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        rightBankGrad.addColorStop(0, 'rgba(2, 6, 23, 0)');
        rightBankGrad.addColorStop(1, '#020617');
      }
      ctx.fillStyle = leftBankGrad;
      ctx.fillRect(-effW * 0.5, camY, sideW + 22, effH);
      ctx.fillStyle = rightBankGrad;
      ctx.fillRect(rightEdge - 6, camY, sideW + 22, effH);

      const firstBankY = Math.floor(camY / 110) * 110;
      for (let by = firstBankY; by < camY + effH + 110; by += 110) {
        const edgeBiome = getBiomeAt(by);
        const jitter = Math.sin(by * 0.05) * 14;
        if (edgeBiome === 'land') {
          drawRealisticPineTree(-halfW - 34 + jitter, by, 0.88, by * 0.01);
          drawGlacialIceSpire(-halfW - 64 - jitter * 0.5, by + 55, 0.75);
          drawRealisticPineTree(halfW + 34 - jitter, by + 55, 0.88, by * 0.01 + 2);
          drawGlacialIceSpire(halfW + 64 + jitter * 0.5, by, 0.75);
        } else if (edgeBiome === 'sea') {
          drawDriftingIceFloe(-halfW - 36 + jitter, by, 0.85, by * 0.01);
          drawBarnacleSeaStack(-halfW - 68 - jitter * 0.4, by + 55, 0.78, by * 0.02);
          drawDriftingIceFloe(halfW + 36 - jitter, by + 55, 0.85, by * 0.01 + 2);
          drawBarnacleSeaStack(halfW + 68 + jitter * 0.4, by, 0.78, by * 0.02 + 1);
        } else {
          drawAbyssalCoralSpire(-halfW - 34 + jitter, by, 0.9, by * 0.01);
          drawGiantSeaUrchin(-halfW - 64 - jitter * 0.4, by + 55, 0.75, by * 0.02);
          drawAbyssalCoralSpire(halfW + 34 - jitter, by + 55, 0.9, by * 0.01 + 2);
          drawGiantSeaUrchin(halfW + 64 + jitter * 0.4, by, 0.75, by * 0.02 + 1);
        }
      }

      for (let i = 0; i < carveTracks.length; i++) {
        const tr = carveTracks[i];
        const ratio = tr.life / tr.maxLife;
        if (tr.biome === 'land') {
          ctx.fillStyle = `rgba(125, 211, 252, ${ratio * 0.42})`;
        } else if (tr.biome === 'sea') {
          ctx.fillStyle = `rgba(224, 242, 254, ${ratio * 0.55})`;
        } else {
          ctx.fillStyle = `rgba(56, 189, 248, ${ratio * 0.45})`;
        }
        ctx.beginPath();
        ctx.ellipse(tr.x - 4.5, tr.y, 2.4, 5.5, tr.bank * 0.3, 0, Math.PI * 2);
        ctx.ellipse(tr.x + 4.5, tr.y, 2.4, 5.5, tr.bank * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < objects.length; i++) {
        const o = objects[i];
        if (o.taken || o.y < camY - 60 || o.y > camY + effH + 60) continue;
        if (o.type === 'ramp') drawRealisticRamp(o.x, o.y, o.biome);
        else if (o.type === 'boost') drawCryoBoostPad(o.x, o.y, o.biome);
      }

      const renderables = [];
      for (let i = 0; i < objects.length; i++) {
        const o = objects[i];
        if (o.taken || o.y < camY - 60 || o.y > camY + effH + 60) continue;
        if (o.type !== 'ramp' && o.type !== 'boost') {
          renderables.push({ kind: o.type, y: o.y, obj: o });
        }
      }
      for (let i = 0; i < racers.length; i++) {
        if (racers[i].alive) {
          renderables.push({ kind: 'penguin', y: racers[i].y, racer: racers[i] });
        }
      }
      renderables.sort((a, b) => a.y - b.y);

      for (let i = 0; i < renderables.length; i++) {
        const item = renderables[i];
        const o = item.obj;
        if (item.kind === 'tree') drawRealisticPineTree(o.x, o.y, o.scale || 1, o.driftSeed || 0);
        else if (item.kind === 'crystal') drawGlacialIceSpire(o.x, o.y, o.scale || 1);
        else if (item.kind === 'icefloe') drawDriftingIceFloe(o.x, o.y, o.scale || 1, o.driftSeed || 0);
        else if (item.kind === 'searock') drawBarnacleSeaStack(o.x, o.y, o.scale || 1, o.driftSeed || 0);
        else if (item.kind === 'coral') drawAbyssalCoralSpire(o.x, o.y, o.scale || 1, o.driftSeed || 0);
        else if (item.kind === 'urchin') drawGiantSeaUrchin(o.x, o.y, o.scale || 1, o.driftSeed || 0);
        else if (item.kind === 'fish') drawRealisticSalmon(o.x, o.y, o.phase || 0, o.biome);
        else if (item.kind === 'penguin') drawRealisticPenguin(item.racer);
      }

      for (let i = 0; i < snowParticles.length; i++) {
        const sp = snowParticles[i];
        ctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = viewBiome === 'deepsea'
        ? 'rgba(56, 189, 248, 0.42)'
        : 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < speedLines.length; i++) {
        const sl = speedLines[i];
        ctx.beginPath();
        ctx.moveTo(sl.x, sl.y);
        ctx.lineTo(sl.x, sl.y + sl.len);
        ctx.stroke();
      }

      ctx.restore(); // end world camera transform
      ctx.restore(); // end zoom scale

      for (let i = 0; i < ambientFlakes.length; i++) {
        const f = ambientFlakes[i];
        const fx = (f.x + (focusRacer && focusRacer.id === 'p2' ? 170 : 0)) % vw;
        const fy = f.y % vh;
        if (viewBiome === 'deepsea') {
          ctx.strokeStyle = `rgba(125, 211, 252, ${f.alpha * 0.7})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(fx, fy, f.r + 0.8, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const vig = ctx.createRadialGradient(vw * 0.5, vh * 0.5, Math.min(vw, vh) * 0.35, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.75);
      vig.addColorStop(0, 'rgba(2, 6, 23, 0)');
      vig.addColorStop(1, viewBiome === 'deepsea' ? 'rgba(2, 6, 23, 0.45)' : 'rgba(12, 74, 110, 0.16)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, vw, vh);

      if (showBanner && biomeBanner.timer > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, biomeBanner.timer * 1.6);
        ctx.textAlign = 'center';
        ctx.font = '900 22px system-ui,-apple-system,sans-serif';
        ctx.shadowColor = viewBiome === 'deepsea' ? 'rgba(2,6,23,0.9)' : 'rgba(255,255,255,0.95)';
        ctx.shadowBlur = 12;
        ctx.fillStyle = biomeBanner.color;
        ctx.fillText(biomeBanner.text, vw * 0.5, 82);
        ctx.font = '800 12px system-ui,-apple-system,sans-serif';
        ctx.fillText(biomeBanner.sub, vw * 0.5, 102);
        ctx.restore();
      }

      if (showBanner && trickBanner.timer > 0) {
        ctx.save();
        ctx.font = '900 22px system-ui,-apple-system,sans-serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = viewBiome === 'deepsea' ? 'rgba(2,6,23,0.95)' : 'rgba(255,255,255,0.95)';
        ctx.shadowBlur = 10;
        ctx.fillStyle = viewBiome === 'deepsea' ? '#38bdf8' : '#0284c7';
        ctx.fillText(trickBanner.text, vw * 0.5, 128);
        ctx.restore();
      }

      ctx.restore();
    }

    function render() {
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 400;
      ctx.clearRect(0, 0, w, h);

      // Update shared ambient flake drift once per frame
      for (let i = 0; i < ambientFlakes.length; i++) {
        const f = ambientFlakes[i];
        if (currentBiome === 'deepsea') {
          f.x = (f.x + Math.sin(animClock * 2 + i) * 0.4 + w) % w;
          f.y = (f.y - f.vy * 0.014 + h) % h;
        } else {
          f.x = (f.x + f.vx * 0.016 + w) % w;
          f.y = (f.y + f.vy * 0.016) % h;
        }
      }

      const mode = profile.selectedMode || 'solo';
      if (mode === '2p' && racers.length >= 2) {
        const halfScreenW = Math.floor(w * 0.5);
        // Left screen: Player 1's perspective
        renderViewport(0, 0, halfScreenW, h, racers[0], true);
        // Right screen: Player 2's perspective (same world, independent camera!)
        renderViewport(halfScreenW, 0, w - halfScreenW, h, racers[1], true);

        // Crisp split-screen divider & subtle screen perspective badges
        ctx.save();
        ctx.fillStyle = '#020617';
        ctx.fillRect(halfScreenW - 2, 0, 4, h);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(halfScreenW - 1, 0, 2, h);

        // Bottom-center screen perspective labels
        ctx.font = '900 11px system-ui,-apple-system,sans-serif';
        ctx.textAlign = 'center';

        ctx.fillStyle = 'rgba(2, 132, 199, 0.92)';
        ctx.beginPath();
        ctx.roundRect(halfScreenW * 0.5 - 52, 54, 104, 20, 10);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText('🔵 P1 VIEW [A/D/W]', halfScreenW * 0.5, 68);

        const p2Center = halfScreenW + (w - halfScreenW) * 0.5;
        ctx.fillStyle = 'rgba(225, 29, 72, 0.92)';
        ctx.beginPath();
        ctx.roundRect(p2Center - 54, 54, 108, 20, 10);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText('🔴 P2 VIEW [◀/▶/▲]', p2Center, 68);
        ctx.restore();
      } else {
        const focus = racers.find(r => r.alive) || racers[0];
        renderViewport(0, 0, w, h, focus, true);
      }

      const liveScoreEl = pillBar.querySelector('#pis-score');
      const liveP2ScoreEl = pillBar.querySelector('#pis-p2-score');
      if (liveScoreEl && racers[0]) liveScoreEl.textContent = String(Math.floor(racers[0].score));
      if (liveP2ScoreEl && racers[1]) liveP2ScoreEl.textContent = String(Math.floor(racers[1].score));
      bestEl.textContent = String(highScore);
      fishEl.textContent = String(fishCount);
      timeEl.textContent = formatPlaytime(totalPlaytime);
    }

    // =========================================================================
    // 10. MAIN LOOP & CLEANUP
    // =========================================================================
    let last = performance.now();
    let raf = 0;
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      animClock += dt;
      if (state === 'playing') update(dt);
      render();
      raf = requestAnimationFrame(loop);
    }

    reset();
    showStartScreen();
    raf = requestAnimationFrame(loop);

    return () => {
      saveProgress();
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('fullscreenchange', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('beforeunload', saveProgress);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
      container.innerHTML = '';
    };
  }
});
