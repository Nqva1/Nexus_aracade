(function () {
  function createGoogleSnakeIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const headerH = 56;
    const cols = 5;
    const rows = 5;
    const cw = 512 / cols;
    const ch = (512 - headerH) / rows;

    // 1. Top Google Snake Dark Green HUD Bar (#4a752c)
    ctx.fillStyle = '#4a752c';
    ctx.fillRect(0, 0, 512, headerH);
    ctx.fillStyle = '#35581e';
    ctx.fillRect(0, headerH - 4, 512, 4);

    // Apple HUD icon + score bar
    ctx.fillStyle = '#e7471d';
    ctx.beginPath();
    ctx.arc(36, 26, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.beginPath();
    ctx.arc(32, 21, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.moveTo(36, 14);
    ctx.lineTo(45, 9);
    ctx.lineTo(44, 16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath();
    ctx.roundRect(58, 20, 60, 14, 7);
    ctx.fill();

    // Trophy HUD icon + best bar
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(146, 15);
    ctx.lineTo(170, 15);
    ctx.lineTo(165, 30);
    ctx.lineTo(151, 30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.fillRect(155, 30, 6, 7);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(149, 37, 18, 4);

    ctx.fillStyle = 'rgba(253,224,71,0.92)';
    ctx.beginPath();
    ctx.roundRect(178, 20, 54, 14, 7);
    ctx.fill();

    // Speed / Blitz pill on right
    ctx.fillStyle = '#35581e';
    ctx.strokeStyle = '#a3e635';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(388, 14, 102, 28, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(408, 20);
    ctx.lineTo(400, 29);
    ctx.lineTo(407, 29);
    ctx.lineTo(404, 37);
    ctx.lineTo(415, 27);
    ctx.lineTo(408, 27);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(217,249,157,0.9)';
    ctx.beginPath();
    ctx.roundRect(422, 22, 54, 12, 6);
    ctx.fill();

    // 2. 5x5 Checkerboard Meadow Tiles
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#aad751' : '#a2d149';
        ctx.fillRect(c * cw, headerH + r * ch, cw + 0.5, ch + 0.5);
      }
    }

    // Meadow Grass Tufts
    ctx.fillStyle = '#7eb030';
    const tufts = [
      [62, 134],
      [452, 138],
      [58, 468],
      [448, 464],
      [256, 476]
    ];
    for (const [tx, ty] of tufts) {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - 7, ty - 16);
      ctx.lineTo(tx + 2, ty - 6);
      ctx.lineTo(tx + 9, ty - 15);
      ctx.lineTo(tx + 8, ty);
      ctx.closePath();
      ctx.fill();
    }

    const tc = (col, row) => ({
      x: col * cw + cw * 0.5,
      y: headerH + row * ch + ch * 0.5
    });

    function drawFlatApple(ax, ay, scale, style, ring) {
      const r = 34 * scale;
      if (ring) {
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(ax, ay, r + 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Shadow
      ctx.fillStyle = '#709e2a';
      ctx.beginPath();
      ctx.ellipse(ax, ay + r * 0.9, r * 0.85, r * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();

      const palettes = {
        red: { body: '#e7471d', shade: '#c22e12', hi: '#ff8a65' },
        gold: { body: '#facc15', shade: '#d99b06', hi: '#fef9c3' },
        green: { body: '#84cc16', shade: '#65a30d', hi: '#d9f99d' }
      };
      const pal = palettes[style] || palettes.red;

      ctx.fillStyle = pal.body;
      ctx.beginPath();
      ctx.ellipse(ax - r * 0.37, ay + r * 0.07, r * 0.63, r * 0.89, 0, 0, Math.PI * 2);
      ctx.ellipse(ax + r * 0.37, ay + r * 0.07, r * 0.63, r * 0.89, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crescent shadow
      ctx.fillStyle = pal.shade;
      ctx.beginPath();
      ctx.moveTo(ax, ay + r * 0.07);
      ctx.arc(ax, ay + r * 0.07, r * 0.95, -Math.PI * 0.25, Math.PI * 0.47);
      ctx.closePath();
      ctx.fill();

      // Highlight
      ctx.fillStyle = pal.hi;
      ctx.beginPath();
      ctx.ellipse(ax - r * 0.45, ay - r * 0.33, r * 0.19, r * 0.19, 0, 0, Math.PI * 2);
      ctx.fill();

      // Stem
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = Math.max(5, 6 * scale);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax, ay - r * 0.68);
      ctx.lineTo(ax + r * 0.22, ay - r * 1.18);
      ctx.stroke();

      // Leaf
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(ax + r * 0.06, ay - r * 0.86);
      ctx.lineTo(ax + r * 0.68, ay - r * 1.14);
      ctx.lineTo(ax + r * 0.82, ay - r * 0.68);
      ctx.lineTo(ax + r * 0.28, ay - r * 0.62);
      ctx.closePath();
      ctx.fill();
    }

    const mainApple = tc(3, 1);
    drawFlatApple(mainApple.x, mainApple.y, 1.05, 'red', true);

    const goldApple = tc(0, 2);
    drawFlatApple(goldApple.x, goldApple.y, 0.82, 'gold', false);

    const greenApple = tc(4, 3);
    drawFlatApple(greenApple.x, greenApple.y, 0.82, 'green', false);

    // Sparkle burst dots around target apple
    const sparks = [
      [-40, 56, 6, '#fef08a'],
      [35, 58, 5, '#ffffff'],
      [-135, 54, 5, '#fdba74']
    ];
    for (const [deg, dist, sz, col] of sparks) {
      const rad = (deg * Math.PI) / 180;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(mainApple.x + Math.cos(rad) * dist, mainApple.y + Math.sin(rad) * dist, sz, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Grid-Locked Google Blue Snake
    const waypoints = [
      tc(0.15, 4),
      tc(2, 4),
      tc(2, 3),
      tc(1, 3),
      tc(1, 1),
      tc(2.12, 1)
    ];

    const pts = [];
    for (let i = 0; i < waypoints.length - 1; i++) {
      const p0 = waypoints[i];
      const p1 = waypoints[i + 1];
      const steps = 40;
      for (let s = 0; s < steps; s++) {
        const u = s / steps;
        pts.push({
          x: p0.x + (p1.x - p0.x) * u,
          y: p0.y + (p1.y - p0.y) * u
        });
      }
    }
    pts.push(waypoints[waypoints.length - 1]);

    // Ground shadow
    ctx.fillStyle = '#709e2a';
    for (let i = 0; i < pts.length; i++) {
      const r = 18 + (i / pts.length) * 15;
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y + 10, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Alternating Google Blue segments
    for (let i = 0; i < pts.length; i++) {
      const r = 18 + (i / pts.length) * 15;
      const band = Math.floor(i / 14) % 2;
      ctx.fillStyle = band === 0 ? '#4e7cf6' : '#426ee8';
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dorsal stripe
    ctx.fillStyle = '#82a8ff';
    for (let i = 6; i < pts.length - 8; i++) {
      const r = (18 + (i / pts.length) * 15) * 0.34;
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y - 3, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Snake Head facing target apple
    const head = waypoints[waypoints.length - 1];
    ctx.strokeStyle = '#ef4444';
    ctx.lineCap = 'round';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(head.x + 28, head.y);
    ctx.lineTo(head.x + 58, head.y);
    ctx.stroke();

    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(head.x + 58, head.y);
    ctx.lineTo(head.x + 70, head.y - 9);
    ctx.moveTo(head.x + 58, head.y);
    ctx.lineTo(head.x + 70, head.y + 9);
    ctx.stroke();

    ctx.fillStyle = '#4e7cf6';
    ctx.beginPath();
    ctx.ellipse(head.x + 2, head.y, 38, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nostrils
    ctx.fillStyle = '#1d3587';
    ctx.beginPath();
    ctx.arc(head.x + 25.5, head.y - 9, 3.5, 0, Math.PI * 2);
    ctx.arc(head.x + 25.5, head.y + 9, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Big Google Snake Eyes
    for (const [ey, pDy] of [
      [head.y - 22, 2],
      [head.y + 22, -2]
    ]) {
      const ex = head.x + 4;
      ctx.fillStyle = '#4e7cf6';
      ctx.beginPath();
      ctx.arc(ex, ey, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex, ey, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(ex + 5, ey + pDy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex + 4, ey - 2 + pDy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'google-snake',
    title: 'Google Snake',
    description: 'Slither across the sunlit checkerboard meadow with 2× enhanced graphics, customizable maps, speeds, skins, and multi-apple arcade modes.',
    category: 'Arcade',
    icon: createGoogleSnakeIcon(),
    bannerGradient: 'linear-gradient(135deg, #22c55e 0%, #15803d 55%, #1e40af 100%)',
    controls: [
      'Arrow Keys / WASD / Swipe — Steer Snake',
      '1 / 2 / 3 Keys — Switch Game Mode',
      'C Key — Cycle Snake Skin',
      'M Key — Mute / Unmute SFX',
      'Spacebar / Enter — Start / Play Again',
      'P Key — Pause / Resume',
      'R Key — Restart Game'
    ],
    start: function (container) {
      const MAIN_HIGHSCORE_KEY = 'google-snake_highscore';
      const MODE_HIGHSCORES_KEY = 'google-snake_mode_highscores';
      const PLAYTIME_KEY = 'google-snake_playtime';
      const SKIN_KEY = 'google-snake_skin';
      const MAP_SIZE_KEY = 'google-snake_map_size';
      const SPEED_KEY = 'google-snake_base_speed';
      const MUTE_KEY = 'google-snake_muted';

      // Web Audio API Sound Effects
      let audioCtx = null;
      let isMuted = localStorage.getItem(MUTE_KEY) === 'true';
      let comboCount = 0;
      let lastEatTime = 0;

      function ensureAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function playTurnSound() {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(250, now);
        osc.frequency.exponentialRampToValueAtTime(325, now + 0.042);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      }

      function playEatSound(isSpeedMode) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        comboCount = now - lastEatTime < 2.2 ? Math.min(comboCount + 1, 14) : 0;
        lastEatTime = now;

        const baseFreq = 450 * Math.pow(1.055, comboCount);
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = isSpeedMode ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, now + 0.11);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      }

      function playCrashSound() {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(195, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.34);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      }

      // Container Setup
      container.innerHTML = '';
      const prevPosition = container.style.position;
      if (!container.style.position || container.style.position === 'static') {
        container.style.position = 'relative';
      }
      container.style.overflow = 'hidden';
      container.style.userSelect = 'none';
      container.style.background = '#385c1f';
      container.style.fontFamily = "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif";

      // Clean Glassmorphic Top HUD Bar
      const topBar = document.createElement('div');
      topBar.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 54px;
        background: linear-gradient(180deg, rgba(58, 97, 32, 0.96) 0%, rgba(44, 77, 23, 0.96) 100%);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 14px;
        z-index: 20;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.32);
        border-bottom: 1px solid rgba(217, 249, 157, 0.18);
        color: #ffffff;
      `;

      const statsLeft = document.createElement('div');
      statsLeft.style.cssText = 'display: flex; align-items: center; gap: 8px;';

      const pillBase = `
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 800;
        background: rgba(15, 29, 10, 0.42);
        border: 1px solid rgba(255, 255, 255, 0.14);
      `;

      const scoreEl = document.createElement('div');
      scoreEl.style.cssText = pillBase + 'color: #ffffff;';

      const bestEl = document.createElement('div');
      bestEl.style.cssText = pillBase + 'color: #fde047;';

      const speedBadgeEl = document.createElement('div');
      speedBadgeEl.style.cssText = pillBase + 'font-size: 11.5px; color: #a3e635;';

      const timeEl = document.createElement('div');
      timeEl.style.cssText = pillBase + 'font-size: 11.5px; font-weight: 700; color: #d9f99d;';

      statsLeft.appendChild(scoreEl);
      statsLeft.appendChild(bestEl);
      statsLeft.appendChild(speedBadgeEl);
      statsLeft.appendChild(timeEl);

      const controlsRight = document.createElement('div');
      controlsRight.style.cssText = 'display: flex; align-items: center; gap: 6px;';

      const btnStyle = `
        background: rgba(255, 255, 255, 0.13);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 999px;
        padding: 6px 11px;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 0.12s ease, background 0.15s ease;
      `;

      const settingsBtn = document.createElement('button');
      settingsBtn.textContent = '⚙ Setup';
      settingsBtn.style.cssText = btnStyle;

      const skinCycleBtn = document.createElement('button');
      skinCycleBtn.style.cssText = btnStyle;

      const muteBtn = document.createElement('button');
      muteBtn.style.cssText = btnStyle;

      const pauseBtn = document.createElement('button');
      pauseBtn.textContent = '⏸ Pause';
      pauseBtn.style.cssText = btnStyle;

      const restartBtn = document.createElement('button');
      restartBtn.textContent = '↻ Restart';
      restartBtn.style.cssText = btnStyle;

      const fsBtn = document.createElement('button');
      fsBtn.textContent = '⛶ Fullscreen';
      fsBtn.style.cssText = btnStyle;

      controlsRight.appendChild(settingsBtn);
      controlsRight.appendChild(skinCycleBtn);
      controlsRight.appendChild(muteBtn);
      controlsRight.appendChild(pauseBtn);
      controlsRight.appendChild(restartBtn);
      controlsRight.appendChild(fsBtn);

      topBar.appendChild(statsLeft);
      topBar.appendChild(controlsRight);
      container.appendChild(topBar);

      // Rich Meadow Stage Background
      const stage = document.createElement('div');
      stage.style.cssText = `
        position: absolute;
        top: 54px;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 50% 35%, #6da842 0%, #4b792b 65%, #375b1e 100%);
      `;
      container.appendChild(stage);

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.style.display = 'block';
      canvas.style.boxShadow = '0 22px 52px rgba(0, 0, 0, 0.48), 0 0 0 7px #477229, 0 0 0 10px rgba(190, 242, 100, 0.25)';
      canvas.style.borderRadius = '14px';
      stage.appendChild(canvas);

      // Overlay (Loading / Clean Setup Menu / Game Over / Pause)
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: absolute;
        inset: 0;
        top: 54px;
        background: rgba(11, 22, 10, 0.72);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 15;
        padding: 16px;
        color: #f8fafc;
        overflow-y: auto;
      `;
      container.appendChild(overlay);

      // Game Configs
      const MAP_SIZES = {
        small: { id: 'small', name: 'Cozy', cols: 11, rows: 9, label: '11×9' },
        default: { id: 'default', name: 'Classic', cols: 13, rows: 11, label: '13×11' },
        large: { id: 'large', name: 'Arena', cols: 17, rows: 15, label: '17×15' }
      };
      const MAP_ORDER = ['small', 'default', 'large'];
      let currentMapKey = localStorage.getItem(MAP_SIZE_KEY) || 'default';
      if (!MAP_SIZES[currentMapKey]) currentMapKey = 'default';

      const BASE_SPEEDS = {
        slow: { id: 'slow', name: 'Chill', mult: 0.75, label: '0.75×' },
        normal: { id: 'normal', name: 'Normal', mult: 1.0, label: '1.0×' },
        fast: { id: 'fast', name: 'Turbo', mult: 1.35, label: '1.35×' }
      };
      const SPEED_ORDER = ['slow', 'normal', 'fast'];
      let currentSpeedKey = localStorage.getItem(SPEED_KEY) || 'normal';
      if (!BASE_SPEEDS[currentSpeedKey]) currentSpeedKey = 'normal';

      let COLS = MAP_SIZES[currentMapKey].cols;
      let ROWS = MAP_SIZES[currentMapKey].rows;
      let tileSize = 32;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      const SNAKE_SKINS = {
        blue: {
          id: 'blue',
          name: 'Google Blue',
          swatch: 'linear-gradient(135deg, #60a5fa, #1d4ed8)',
          rim: '#1e3a8a',
          head: '#4e7cf6',
          even: '#4e7cf6',
          odd: '#3f6be2',
          belly: '#93c5fd',
          stripe: 'rgba(191, 219, 254, 0.42)',
          nostril: '#172554',
          tongue: '#fb7185'
        },
        emerald: {
          id: 'emerald',
          name: 'Viper Gold',
          swatch: 'linear-gradient(135deg, #fde047, #ca8a04)',
          rim: '#713f12',
          head: '#eab308',
          even: '#facc15',
          odd: '#eab308',
          belly: '#fef9c3',
          stripe: 'rgba(254, 249, 195, 0.52)',
          nostril: '#422006',
          tongue: '#ef4444'
        },
        coral: {
          id: 'coral',
          name: 'Coral Sunset',
          swatch: 'linear-gradient(135deg, #fb7185, #be123c)',
          rim: '#881337',
          head: '#f43f5e',
          even: '#fb7185',
          odd: '#e11d48',
          belly: '#ffe4e6',
          stripe: 'rgba(255, 228, 230, 0.48)',
          nostril: '#4c0519',
          tongue: '#fde047'
        },
        amethyst: {
          id: 'amethyst',
          name: 'Royal Violet',
          swatch: 'linear-gradient(135deg, #c084fc, #6b21a8)',
          rim: '#4c1d95',
          head: '#a855f7',
          even: '#c084fc',
          odd: '#9333ea',
          belly: '#f3e8ff',
          stripe: 'rgba(243, 232, 255, 0.45)',
          nostril: '#3b0764',
          tongue: '#fb7185'
        },
        rainbow: {
          id: 'rainbow',
          name: 'Prism',
          swatch: 'linear-gradient(135deg, #ef4444, #eab308, #22c55e, #3b82f6, #a855f7)',
          rim: '#1e1b4b',
          head: '#ec4899',
          isRainbow: true,
          belly: '#ffffff',
          stripe: 'rgba(255, 255, 255, 0.42)',
          nostril: '#1e1b4b',
          tongue: '#fde047'
        },
        obsidian: {
          id: 'obsidian',
          name: 'Cyber Ninja',
          swatch: 'linear-gradient(135deg, #475569, #0f172a)',
          rim: '#020617',
          head: '#334155',
          even: '#334155',
          odd: '#1e293b',
          belly: '#38bdf8',
          stripe: 'rgba(56, 189, 248, 0.48)',
          nostril: '#38bdf8',
          tongue: '#38bdf8'
        }
      };
      const SKIN_ORDER = ['blue', 'emerald', 'coral', 'amethyst', 'rainbow', 'obsidian'];
      let currentSkinKey = localStorage.getItem(SKIN_KEY) || 'blue';
      if (!SNAKE_SKINS[currentSkinKey]) currentSkinKey = 'blue';

      const GAME_MODES = {
        classic: {
          id: 'classic',
          name: 'Classic',
          icon: '🍎',
          apples: 1,
          grows: true,
          baseInterval: 0.135,
          accelPerApple: 0.001,
          minInterval: 0.062,
          desc: '1 apple at a time • Classic growth & main hub leaderboard'
        },
        blitz: {
          id: 'blitz',
          name: '10-Apple Blitz',
          icon: '⚡',
          apples: 10,
          grows: false,
          baseInterval: 0.14,
          accelPerApple: 0.0026,
          minInterval: 0.042,
          desc: '10 apples on board • Speeds up fast • Snake stays short'
        },
        feast: {
          id: 'feast',
          name: '5-Apple Feast',
          icon: '🍏',
          apples: 5,
          grows: true,
          baseInterval: 0.13,
          accelPerApple: 0.0012,
          minInterval: 0.056,
          desc: '5 apples at once • Grow huge & chain multi-fruit combos'
        }
      };
      const MODE_ORDER = ['classic', 'blitz', 'feast'];
      let currentModeKey = 'classic';

      // High Scores & Playtime
      function loadModeHighScores() {
        const classicMain = parseInt(localStorage.getItem(MAIN_HIGHSCORE_KEY) || '0', 10) || 0;
        let saved = { classic: classicMain, blitz: 0, feast: 0 };
        try {
          const raw = localStorage.getItem(MODE_HIGHSCORES_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            saved = {
              classic: Math.max(classicMain, parseInt(parsed.classic || '0', 10) || 0),
              blitz: parseInt(parsed.blitz || '0', 10) || 0,
              feast: parseInt(parsed.feast || '0', 10) || 0
            };
          }
        } catch (e) {}
        try {
          localStorage.setItem(MAIN_HIGHSCORE_KEY, String(saved.classic));
        } catch (e) {}
        return saved;
      }

      let modeHighScores = loadModeHighScores();
      let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      let playtimeSaveTimer = 0;

      // Game State
      let score = 0;
      let gameState = 'loading';
      let snake = [];
      let prevSnake = [];
      let dir = { x: 1, y: 0 };
      let inputQueue = [];
      let apples = [];
      let meadowDecor = [];
      let ambientButterflies = [];
      let sunMotes = [];

      // Animation State
      let stepInterval = 0.135;
      let moveProgress = 0;
      let particles = [];
      let leafParticles = [];
      let floatingTexts = [];
      let speedRings = [];
      let eatPulses = [];
      let eatAnimTimer = 0;
      let blinkTimer = 3.0;
      let isBlinking = false;
      let shakeTimer = 0;
      let shakeIntensity = 0;
      let crashSpin = 0;
      let loadingTimer = null;

      function getMode() {
        return GAME_MODES[currentModeKey];
      }
      function getSkin() {
        return SNAKE_SKINS[currentSkinKey];
      }
      function getMapConfig() {
        return MAP_SIZES[currentMapKey];
      }
      function getSpeedConfig() {
        return BASE_SPEEDS[currentSpeedKey];
      }
      function getCurrentModeBest() {
        return modeHighScores[currentModeKey] || 0;
      }
      function getEffectiveBaseInterval() {
        return getMode().baseInterval / getSpeedConfig().mult;
      }
      function getEffectiveMinInterval() {
        return getMode().minInterval / getSpeedConfig().mult;
      }

      function formatPlaytime(seconds) {
        const totalSec = Math.floor(seconds);
        const hrs = Math.floor(totalSec / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
        return `${mins}m ${String(secs).padStart(2, '0')}s`;
      }

      function getSpeedMultiplier() {
        return (getMode().baseInterval / stepInterval).toFixed(2).replace(/\.00$/, '.0');
      }

      function updateHud() {
        const mode = getMode();
        const skin = getSkin();
        scoreEl.innerHTML = `🍎 <span>${score}</span>`;
        bestEl.innerHTML = `🏆 <span title="${mode.name} Best">${getCurrentModeBest()}</span>`;
        speedBadgeEl.textContent = `⚡ ${getSpeedMultiplier()}×`;
        timeEl.textContent = `⏱ ${formatPlaytime(totalPlaytime)}`;
        skinCycleBtn.textContent = `🎨 ${skin.name.split(' ')[0]}`;
        muteBtn.textContent = isMuted ? '🔇 Off' : '🔊 SFX';
      }

      function saveHighScore() {
        if (score > (modeHighScores[currentModeKey] || 0)) {
          modeHighScores[currentModeKey] = score;
          try {
            localStorage.setItem(MODE_HIGHSCORES_KEY, JSON.stringify(modeHighScores));
            if (currentModeKey === 'classic') {
              localStorage.setItem(MAIN_HIGHSCORE_KEY, String(score));
            }
          } catch (e) {}
        }
      }

      function savePlaytime() {
        try {
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
        } catch (e) {}
      }

      function initMeadowDecor() {
        meadowDecor = [];
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const hash = (r * 31 + c * 17) % 13;
            if (hash === 2 || hash === 6 || hash === 10) {
              meadowDecor.push({
                c,
                r,
                type: hash === 2 ? 'clover' : hash === 6 ? 'flower' : 'blade',
                flowerColor: (r + c) % 2 === 0 ? '#ffffff' : '#fef08a',
                ox: 0.2 + ((r * 13 + c * 7) % 5) * 0.14,
                oy: 0.22 + ((r * 19 + c * 3) % 5) * 0.13
              });
            }
          }
        }

        ambientButterflies = [
          { x: 0.2, y: 0.25, vx: 0.05, vy: 0.02, phase: 0, color: '#fef08a' },
          { x: 0.78, y: 0.72, vx: -0.04, vy: -0.025, phase: 2.1, color: '#ffffff' }
        ];

        sunMotes = Array.from({ length: 14 }, (_, i) => ({
          x: (i * 0.19) % 1,
          y: (i * 0.31) % 1,
          r: 1.5 + (i % 3),
          phase: i * 0.9,
          speed: 0.015 + (i % 4) * 0.005
        }));
      }

      function buildInitialSnake() {
        const map = getMapConfig();
        COLS = map.cols;
        ROWS = map.rows;
        const startY = Math.floor(ROWS / 2);
        const startX = Math.max(3, Math.floor(COLS * 0.3));
        snake = [
          { x: startX, y: startY },
          { x: startX - 1, y: startY },
          { x: startX - 2, y: startY },
          { x: startX - 3, y: startY }
        ];
        prevSnake = snake.map((s) => ({ ...s }));
      }

      function resize() {
        const availW = Math.max(240, (container.clientWidth || 800) - 44);
        const availH = Math.max(220, (container.clientHeight || 600) - 54 - 44);
        tileSize = Math.max(16, Math.floor(Math.min(availW / COLS, availH / ROWS)));

        const boardW = tileSize * COLS;
        const boardH = tileSize * ROWS;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.style.width = `${boardW}px`;
        canvas.style.height = `${boardH}px`;
        canvas.width = boardW * dpr;
        canvas.height = boardH * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function syncApples() {
        const targetCount = getMode().apples;
        while (apples.length > targetCount) apples.pop();

        const occupied = new Set();
        for (const s of snake) occupied.add(`${s.x},${s.y}`);
        for (const a of apples) occupied.add(`${a.x},${a.y}`);

        const free = [];
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            if (!occupied.has(`${x},${y}`)) free.push({ x, y });
          }
        }

        while (apples.length < targetCount && free.length > 0) {
          const idx = Math.floor(Math.random() * free.length);
          const spot = free.splice(idx, 1)[0];
          const isGolden = currentModeKey !== 'classic' && Math.random() < 0.22;
          apples.push({
            x: spot.x,
            y: spot.y,
            isGolden,
            pulse: Math.random() * Math.PI * 2,
            spawnScale: 0.05,
            wobble: (Math.random() - 0.5) * 0.25
          });
        }
      }

      function spawnAppleBurst(gx, gy, speedUpText, isGolden) {
        const cx = (gx + 0.5) * tileSize;
        const cy = (gy + 0.5) * tileSize;
        const colors = isGolden
          ? ['#fef08a', '#facc15', '#fb923c', '#ffffff']
          : ['#ef4444', '#f97316', '#fde047', '#ffffff'];

        speedRings.push({
          x: cx,
          y: cy,
          r: tileSize * 0.18,
          maxR: tileSize * 1.5,
          life: 0.38,
          maxLife: 0.38
        });

        for (let i = 0; i < 18; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (Math.random() * 0.75 + 0.25) * tileSize * 4.5;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - tileSize * 0.65,
            gravity: tileSize * 7.8,
            life: 0.5,
            maxLife: 0.5,
            r: Math.max(2.2, tileSize * (0.075 + Math.random() * 0.05)),
            color: colors[i % colors.length]
          });
        }

        for (let i = 0; i < 3; i++) {
          const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
          const spd = tileSize * (1.8 + Math.random() * 1.4);
          leafParticles.push({
            x: cx,
            y: cy - tileSize * 0.15,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 10,
            life: 0.65,
            maxLife: 0.65
          });
        }

        floatingTexts.push({
          x: cx,
          y: cy - tileSize * 0.25,
          text: speedUpText || (isGolden ? '+2 ✨' : '+1'),
          color: isGolden || speedUpText ? '#fde047' : '#ffffff',
          life: 0.85
        });
      }

      function triggerCrashFeedback() {
        playCrashSound();
        shakeTimer = 0.36;
        shakeIntensity = tileSize * 0.28;
        crashSpin = 0;
        const head = snake[0];
        if (head) {
          const hx = (head.x + 0.5) * tileSize;
          const hy = (head.y + 0.5) * tileSize;
          for (let i = 0; i < 20; i++) {
            const ang = (i / 20) * Math.PI * 2;
            const spd = tileSize * (1.6 + Math.random() * 2.6);
            particles.push({
              x: hx,
              y: hy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              gravity: 0,
              life: 0.52,
              maxLife: 0.52,
              r: Math.max(2.5, tileSize * 0.09),
              color: i % 2 === 0 ? '#facc15' : '#ffffff'
            });
          }
        }
      }

      function applyBoardConfig() {
        buildInitialSnake();
        initMeadowDecor();
        resize();
        apples = [];
        syncApples();
        stepInterval = getEffectiveBaseInterval();
        updateHud();
      }

      function resetGame() {
        if (loadingTimer) {
          clearTimeout(loadingTimer);
          loadingTimer = null;
        }
        ensureAudio();
        score = 0;
        comboCount = 0;
        dir = { x: 1, y: 0 };
        inputQueue = [];
        buildInitialSnake();
        initMeadowDecor();
        resize();
        stepInterval = getEffectiveBaseInterval();
        moveProgress = 0;
        particles = [];
        leafParticles = [];
        floatingTexts = [];
        speedRings = [];
        eatPulses = [];
        eatAnimTimer = 0;
        shakeTimer = 0;
        apples = [];
        syncApples();
        gameState = 'playing';
        pauseBtn.textContent = '⏸ Pause';
        overlay.style.display = 'none';
        updateHud();
      }

      // Cool Animated Loading Screen
      function showLoadingScreen() {
        gameState = 'loading';
        const iconSrc = createGoogleSnakeIcon();
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 380px; width: 100%; background: rgba(16, 30, 14, 0.94); border: 1px solid rgba(163, 230, 53, 0.35); border-radius: 24px; padding: 28px 26px; box-shadow: 0 28px 64px rgba(0,0,0,0.65); text-align: center;">
            <div style="position: relative; width: 96px; height: 96px; margin: 0 auto 14px; border-radius: 22px; overflow: hidden; box-shadow: 0 12px 28px rgba(0,0,0,0.5), 0 0 0 3px rgba(163, 230, 53, 0.5);">
              <img src="${iconSrc}" alt="Google Snake" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
            </div>
            <h2 style="margin: 0 0 4px; font-size: 24px; font-weight: 900; letter-spacing: -0.02em; color: #ffffff;">
              GOOGLE SNAKE
            </h2>
            <p style="margin: 0 0 16px; font-size: 12px; font-weight: 600; color: #bef264;">
              Polishing meadow tiles &amp; sharpening apples...
            </p>
            <div style="width: 100%; height: 10px; background: rgba(255,255,255,0.12); border-radius: 999px; overflow: hidden; padding: 2px;">
              <div id="gs-load-bar" style="width: 12%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #4ade80, #facc15, #60a5fa); transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);"></div>
            </div>
          </div>
        `;

        const bar = overlay.querySelector('#gs-load-bar');
        requestAnimationFrame(() => {
          if (bar) bar.style.width = '100%';
        });

        loadingTimer = setTimeout(() => {
          loadingTimer = null;
          if (gameState === 'loading') {
            showMenuOverlay();
          }
        }, 720);
      }

      // Clean, Streamlined Quick-Pick Setup Overlay
      function showMenuOverlay() {
        gameState = 'menu';
        const activeMode = getMode();
        const activeSkin = getSkin();
        const activeMap = getMapConfig();
        const activeSpeed = getSpeedConfig();

        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 520px; width: 100%; background: rgba(15, 28, 13, 0.94); border: 1px solid rgba(163, 230, 53, 0.32); border-radius: 24px; padding: 20px 22px; box-shadow: 0 28px 65px rgba(0,0,0,0.68); text-align: center;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">
              <div style="display: flex; align-items: center; gap: 10px; text-align: left;">
                <span style="font-size: 28px; line-height: 1;">🐍</span>
                <div>
                  <h2 style="margin: 0; font-size: 20px; font-weight: 900; color: #ffffff; letter-spacing: -0.02em;">GOOGLE SNAKE</h2>
                  <div style="font-size: 11px; font-weight: 600; color: #bef264;">Classic Best: <strong>${modeHighScores.classic}</strong> • Playtime: <strong>${formatPlaytime(totalPlaytime)}</strong></div>
                </div>
              </div>
              <span style="font-size: 11px; font-weight: 800; padding: 5px 10px; border-radius: 999px; background: rgba(163,230,53,0.16); color: #d9f99d; border: 1px solid rgba(163,230,53,0.3);">
                2× HD Meadow
              </span>
            </div>

            <!-- Mode Selector Pills -->
            <div style="margin-bottom: 12px; text-align: left;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #fde047;">Game Mode</span>
                <span style="font-size: 11px; color: #cbd5e1;">${activeMode.desc}</span>
              </div>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
                ${MODE_ORDER.map((key) => {
                  const m = GAME_MODES[key];
                  const sel = currentModeKey === key;
                  return `
                    <button class="gs-mode-card" data-mode="${key}" style="
                      padding: 10px 8px;
                      border-radius: 14px;
                      cursor: pointer;
                      text-align: center;
                      transition: all 0.14s ease;
                      border: 2px solid ${sel ? '#a3e635' : 'rgba(255,255,255,0.1)'};
                      background: ${sel ? 'linear-gradient(180deg, rgba(163,230,53,0.25), rgba(77,124,15,0.22))' : 'rgba(255,255,255,0.04)'};
                      color: #ffffff;
                    ">
                      <div style="font-size: 18px; margin-bottom: 2px;">${m.icon}</div>
                      <div style="font-size: 12px; font-weight: 800; color: ${sel ? '#ecfccb' : '#f8fafc'};">${m.name}</div>
                      <div style="font-size: 10.5px; font-weight: 800; color: #facc15; margin-top: 2px;">🏆 ${modeHighScores[key] || 0}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Map Size & Base Speed Segmented Controls -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; text-align: left;">
              <div>
                <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #4ade80; margin-bottom: 5px;">Map Size</div>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; background: rgba(0,0,0,0.35); padding: 4px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
                  ${MAP_ORDER.map((mKey) => {
                    const mp = MAP_SIZES[mKey];
                    const isSel = currentMapKey === mKey;
                    return `
                      <button class="gs-map-card" data-map="${mKey}" style="
                        padding: 7px 4px;
                        border-radius: 9px;
                        cursor: pointer;
                        border: none;
                        background: ${isSel ? '#22c55e' : 'transparent'};
                        color: ${isSel ? '#052e16' : '#e2e8f0'};
                        font-weight: 800;
                        font-size: 11px;
                      ">
                        <div>${mp.name}</div>
                        <div style="font-size: 9.5px; opacity: 0.85;">${mp.label}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <div>
                <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #fde047; margin-bottom: 5px;">Speed</div>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; background: rgba(0,0,0,0.35); padding: 4px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
                  ${SPEED_ORDER.map((spKey) => {
                    const sp = BASE_SPEEDS[spKey];
                    const isSel = currentSpeedKey === spKey;
                    return `
                      <button class="gs-speed-card" data-speed="${spKey}" style="
                        padding: 7px 4px;
                        border-radius: 9px;
                        cursor: pointer;
                        border: none;
                        background: ${isSel ? '#facc15' : 'transparent'};
                        color: ${isSel ? '#422006' : '#e2e8f0'};
                        font-weight: 800;
                        font-size: 11px;
                      ">
                        <div>${sp.name}</div>
                        <div style="font-size: 9.5px; opacity: 0.85;">${sp.label}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <!-- Snake Skin Swatches -->
            <div style="margin-bottom: 14px; text-align: left;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #60a5fa;">Snake Color</span>
                <span style="font-size: 11px; font-weight: 700; color: #93c5fd;">${activeSkin.name}</span>
              </div>
              <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px;">
                ${SKIN_ORDER.map((sKey) => {
                  const s = SNAKE_SKINS[sKey];
                  const isSel = currentSkinKey === sKey;
                  return `
                    <button class="gs-skin-card" data-skin="${sKey}" title="${s.name}" style="
                      padding: 7px 4px;
                      border-radius: 12px;
                      cursor: pointer;
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 4px;
                      border: 2px solid ${isSel ? '#ffffff' : 'rgba(255,255,255,0.1)'};
                      background: ${isSel ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.04)'};
                      color: #f8fafc;
                    ">
                      <span style="width: 22px; height: 22px; border-radius: 50%; background: ${s.swatch}; border: 2px solid rgba(255,255,255,0.75); box-shadow: 0 2px 6px rgba(0,0,0,0.4);"></span>
                      <span style="font-size: 9.5px; font-weight: 700;">${s.name.split(' ')[0]}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Compact How to Play Bar -->
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; padding: 8px 10px; margin-bottom: 14px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); font-size: 11px; color: #cbd5e1;">
              <span><strong style="color:#fff;">WASD / Arrows / Swipe</strong> Steer</span>
              <span>•</span>
              <span><strong style="color:#fff;">Space</strong> Start</span>
              <span>•</span>
              <span><strong style="color:#fff;">P</strong> Pause</span>
              <span>•</span>
              <span><strong style="color:#fff;">R</strong> Restart</span>
            </div>

            <button id="gs-play-btn" style="width: 100%; padding: 13px 20px; font-size: 15px; font-weight: 900; letter-spacing: 0.02em; color: #ffffff; background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); border: none; border-radius: 14px; cursor: pointer; box-shadow: 0 10px 26px rgba(37, 99, 235, 0.45);">
              ▶ PLAY ${activeMode.name.toUpperCase()} (${activeMap.label} • ${activeSpeed.label})
            </button>
          </div>
        `;

        overlay.querySelectorAll('.gs-mode-card').forEach((card) => {
          card.addEventListener('click', () => {
            const chosen = card.getAttribute('data-mode');
            if (GAME_MODES[chosen]) {
              currentModeKey = chosen;
              applyBoardConfig();
              showMenuOverlay();
            }
          });
        });

        overlay.querySelectorAll('.gs-map-card').forEach((card) => {
          card.addEventListener('click', () => {
            const chosenMap = card.getAttribute('data-map');
            if (MAP_SIZES[chosenMap]) {
              currentMapKey = chosenMap;
              try {
                localStorage.setItem(MAP_SIZE_KEY, currentMapKey);
              } catch (e) {}
              applyBoardConfig();
              showMenuOverlay();
            }
          });
        });

        overlay.querySelectorAll('.gs-speed-card').forEach((card) => {
          card.addEventListener('click', () => {
            const chosenSpeed = card.getAttribute('data-speed');
            if (BASE_SPEEDS[chosenSpeed]) {
              currentSpeedKey = chosenSpeed;
              try {
                localStorage.setItem(SPEED_KEY, currentSpeedKey);
              } catch (e) {}
              stepInterval = getEffectiveBaseInterval();
              updateHud();
              showMenuOverlay();
            }
          });
        });

        overlay.querySelectorAll('.gs-skin-card').forEach((card) => {
          card.addEventListener('click', () => {
            const chosenSkin = card.getAttribute('data-skin');
            if (SNAKE_SKINS[chosenSkin]) {
              currentSkinKey = chosenSkin;
              try {
                localStorage.setItem(SKIN_KEY, currentSkinKey);
              } catch (e) {}
              updateHud();
              showMenuOverlay();
            }
          });
        });

        const playBtn = overlay.querySelector('#gs-play-btn');
        if (playBtn) playBtn.addEventListener('click', resetGame);
      }

      function showGameOverOverlay() {
        gameState = 'gameover';
        triggerCrashFeedback();
        saveHighScore();
        savePlaytime();
        updateHud();
        const mode = getMode();
        const map = getMapConfig();

        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 430px; width: 100%; background: rgba(15, 28, 13, 0.95); border: 1px solid rgba(248, 113, 113, 0.42); border-radius: 24px; padding: 24px; box-shadow: 0 26px 60px rgba(0,0,0,0.68); text-align: center;">
            <div style="font-size: 36px; margin-bottom: 4px;">💫</div>
            <h2 style="margin: 0 0 4px; font-size: 24px; font-weight: 900; color: #f87171;">GAME OVER</h2>
            <p style="margin: 0 0 16px; color: #cbd5e1; font-size: 12.5px;">
              <strong style="color:#d9f99d;">${mode.name}</strong> • <strong style="color:#4ade80;">${map.name} (${map.label})</strong>
            </p>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: rgba(255,255,255,0.05); border-radius: 14px; padding: 12px 10px; margin-bottom: 16px; border: 1px solid rgba(255,255,255,0.1);">
              <div>
                <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Score</div>
                <div style="font-size: 22px; font-weight: 900; color: #ffffff;">${score}</div>
              </div>
              <div>
                <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Best</div>
                <div style="font-size: 22px; font-weight: 900; color: #facc15;">${getCurrentModeBest()}</div>
              </div>
              <div>
                <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Playtime</div>
                <div style="font-size: 14px; font-weight: 800; color: #a3e635; margin-top: 5px;">${formatPlaytime(totalPlaytime)}</div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 10px;">
              <button id="gs-modes-btn" style="padding: 12px 14px; font-size: 13px; font-weight: 800; color: #e2e8f0; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18); border-radius: 12px; cursor: pointer;">
                ⚙ SETUP
              </button>
              <button id="gs-retry-btn" style="padding: 12px 14px; font-size: 13.5px; font-weight: 900; color: #fff; background: linear-gradient(135deg, #3b82f6, #1d4ed8); border: none; border-radius: 12px; cursor: pointer;">
                ↻ PLAY AGAIN (R)
              </button>
            </div>
          </div>
        `;
        const modesBtn = overlay.querySelector('#gs-modes-btn');
        if (modesBtn) modesBtn.addEventListener('click', showMenuOverlay);
        const retryBtn = overlay.querySelector('#gs-retry-btn');
        if (retryBtn) retryBtn.addEventListener('click', resetGame);
      }

      function togglePause() {
        if (gameState === 'playing') {
          gameState = 'paused';
          pauseBtn.textContent = '▶ Resume';
          overlay.style.display = 'flex';
          overlay.innerHTML = `
            <div style="max-width: 340px; width: 100%; background: rgba(15, 28, 13, 0.95); border: 1px solid rgba(163, 230, 53, 0.35); border-radius: 22px; padding: 24px; text-align: center;">
              <h2 style="margin: 0 0 6px; font-size: 24px; font-weight: 900; color: #fff;">PAUSED</h2>
              <p style="margin: 0 0 18px; color: #bef264; font-size: 12.5px;">${getMode().name} • ${getMapConfig().label}</p>
              <button id="gs-resume-btn" style="width: 100%; padding: 12px 18px; font-size: 14.5px; font-weight: 800; color: #fff; background: #2563eb; border: none; border-radius: 12px; cursor: pointer; margin-bottom: 8px;">
                ▶ RESUME (P)
              </button>
              <button id="gs-menu-from-pause" style="width: 100%; padding: 10px 18px; font-size: 13px; font-weight: 700; color: #e2e8f0; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18); border-radius: 12px; cursor: pointer;">
                ⚙ CHANGE SETTINGS
              </button>
            </div>
          `;
          const resumeBtn = overlay.querySelector('#gs-resume-btn');
          if (resumeBtn) resumeBtn.addEventListener('click', togglePause);
          const menuFromPause = overlay.querySelector('#gs-menu-from-pause');
          if (menuFromPause) menuFromPause.addEventListener('click', showMenuOverlay);
        } else if (gameState === 'paused') {
          gameState = 'playing';
          pauseBtn.textContent = '⏸ Pause';
          overlay.style.display = 'none';
        }
      }

      function toggleMute() {
        isMuted = !isMuted;
        try {
          localStorage.setItem(MUTE_KEY, String(isMuted));
        } catch (e) {}
        if (!isMuted) ensureAudio();
        updateHud();
      }

      function switchMode(newKey) {
        if (!GAME_MODES[newKey]) return;
        currentModeKey = newKey;
        if (gameState === 'menu' || gameState === 'loading') {
          applyBoardConfig();
          showMenuOverlay();
        } else {
          resetGame();
        }
      }

      function cycleSkin() {
        const idx = SKIN_ORDER.indexOf(currentSkinKey);
        currentSkinKey = SKIN_ORDER[(idx + 1) % SKIN_ORDER.length];
        try {
          localStorage.setItem(SKIN_KEY, currentSkinKey);
        } catch (e) {}
        updateHud();
        if (gameState === 'menu') showMenuOverlay();
      }

      function queueDirection(nx, ny) {
        const lastDir = inputQueue.length > 0 ? inputQueue[inputQueue.length - 1] : dir;
        if (lastDir.x + nx === 0 && lastDir.y + ny === 0) return;
        if (lastDir.x === nx && lastDir.y === ny) return;
        if (inputQueue.length < 3) {
          inputQueue.push({ x: nx, y: ny });
          playTurnSound();
        }
      }

      function stepGrid() {
        const mode = getMode();
        const speedMult = getSpeedConfig().mult;
        prevSnake = snake.map((s) => ({ ...s }));

        if (inputQueue.length > 0) {
          dir = inputQueue.shift();
        }

        const head = snake[0];
        const nextHead = { x: head.x + dir.x, y: head.y + dir.y };

        if (nextHead.x < 0 || nextHead.x >= COLS || nextHead.y < 0 || nextHead.y >= ROWS) {
          showGameOverOverlay();
          return;
        }

        const eatenIndex = apples.findIndex((a) => a.x === nextHead.x && a.y === nextHead.y);
        const eating = eatenIndex !== -1;
        const growsNow = eating && mode.grows;
        const checkLimit = growsNow ? snake.length : snake.length - 1;

        for (let i = 0; i < checkLimit; i++) {
          if (snake[i].x === nextHead.x && snake[i].y === nextHead.y) {
            showGameOverOverlay();
            return;
          }
        }

        snake.unshift(nextHead);

        if (eating) {
          const eatenApple = apples[eatenIndex];
          apples.splice(eatenIndex, 1);

          const bonus = eatenApple.isGolden ? 2 : 1;
          score += bonus;
          saveHighScore();
          playEatSound(!mode.grows || eatenApple.isGolden);
          eatAnimTimer = 0.26;
          eatPulses.push(0);

          const baseInt = getEffectiveBaseInterval();
          const minInt = getEffectiveMinInterval();
          const accel = mode.accelPerApple / speedMult;
          stepInterval = Math.max(minInt, baseInt - score * accel);

          const popupLabel = !mode.grows ? `+${bonus} ⚡${getSpeedMultiplier()}×` : null;
          spawnAppleBurst(eatenApple.x, eatenApple.y, popupLabel, eatenApple.isGolden);

          if (mode.grows) {
            prevSnake.push({ ...prevSnake[prevSnake.length - 1] });
          } else {
            snake.pop();
          }

          syncApples();
          updateHud();
        } else {
          snake.pop();
        }
      }

      function update(dt) {
        for (const a of apples) {
          a.pulse += dt * 5.2;
          if (a.spawnScale < 1) a.spawnScale = Math.min(1, a.spawnScale + dt * 5.5);
        }

        for (const bf of ambientButterflies) {
          bf.phase += dt * 14;
          bf.x += bf.vx * dt;
          bf.y += (bf.vy + Math.sin(bf.phase * 0.25) * 0.03) * dt;
          if (bf.x < -0.05) bf.x = 1.05;
          if (bf.x > 1.05) bf.x = -0.05;
          if (bf.y < 0.05) bf.vy = Math.abs(bf.vy);
          if (bf.y > 0.95) bf.vy = -Math.abs(bf.vy);
        }

        for (const m of sunMotes) {
          m.phase += dt * 2.2;
          m.y -= m.speed * dt;
          if (m.y < 0) m.y = 1;
        }

        if (eatAnimTimer > 0) eatAnimTimer = Math.max(0, eatAnimTimer - dt);
        if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
        if (gameState === 'gameover') crashSpin += dt * 6;

        blinkTimer -= dt;
        if (blinkTimer <= 0) {
          if (!isBlinking) {
            isBlinking = true;
            blinkTimer = 0.11;
          } else {
            isBlinking = false;
            blinkTimer = 2.4 + Math.random() * 2.5;
          }
        }

        for (let i = eatPulses.length - 1; i >= 0; i--) {
          eatPulses[i] += dt * 18;
          if (eatPulses[i] > snake.length + 1) eatPulses.splice(i, 1);
        }

        for (let i = speedRings.length - 1; i >= 0; i--) {
          const sr = speedRings[i];
          sr.life -= dt;
          const p = 1 - Math.max(0, sr.life / sr.maxLife);
          sr.r = tileSize * 0.18 + (sr.maxR - tileSize * 0.18) * p;
          if (sr.life <= 0) speedRings.splice(i, 1);
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.vy += (pt.gravity || 0) * dt;
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vx *= 0.94;
          pt.life -= dt;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        for (let i = leafParticles.length - 1; i >= 0; i--) {
          const lf = leafParticles[i];
          lf.vy += tileSize * 3.5 * dt;
          lf.x += (lf.vx + Math.sin(lf.rot) * tileSize * 0.6) * dt;
          lf.y += lf.vy * dt;
          lf.rot += lf.vRot * dt;
          lf.life -= dt;
          if (lf.life <= 0) leafParticles.splice(i, 1);
        }

        for (let i = floatingTexts.length - 1; i >= 0; i--) {
          const ft = floatingTexts[i];
          ft.y -= tileSize * 1.15 * dt;
          ft.life -= dt;
          if (ft.life <= 0) floatingTexts.splice(i, 1);
        }

        if (gameState !== 'playing') return;

        totalPlaytime += dt;
        playtimeSaveTimer += dt;
        if (playtimeSaveTimer >= 1.0) {
          playtimeSaveTimer = 0;
          savePlaytime();
          updateHud();
        }

        moveProgress += dt / stepInterval;
        while (moveProgress >= 1 && gameState === 'playing') {
          moveProgress -= 1;
          stepGrid();
        }
      }

      // 2x Enhanced Meadow Board Graphics
      function drawBoard() {
        const boardW = COLS * tileSize;
        const boardH = ROWS * tileSize;

        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const isEven = (r + c) % 2 === 0;
            const x = c * tileSize;
            const y = r * tileSize;
            ctx.fillStyle = isEven ? '#aedb54' : '#a1cf47';
            ctx.fillRect(x, y, tileSize, tileSize);

            if (isEven) {
              ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
              ctx.fillRect(x, y, tileSize, 2);
            }
          }
        }

        // Meadow clovers, grass blades & tiny wildflowers
        for (const d of meadowDecor) {
          const x = (d.c + d.ox) * tileSize;
          const y = (d.r + d.oy) * tileSize;
          if (d.type === 'blade') {
            ctx.fillStyle = 'rgba(112, 162, 38, 0.48)';
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - tileSize * 0.05, y - tileSize * 0.14);
            ctx.lineTo(x + tileSize * 0.03, y - tileSize * 0.04);
            ctx.lineTo(x + tileSize * 0.08, y - tileSize * 0.13);
            ctx.lineTo(x + tileSize * 0.07, y);
            ctx.fill();
          } else if (d.type === 'clover') {
            ctx.fillStyle = 'rgba(112, 162, 38, 0.45)';
            const r = tileSize * 0.045;
            ctx.beginPath();
            ctx.arc(x - r, y, r, 0, Math.PI * 2);
            ctx.arc(x + r, y, r, 0, Math.PI * 2);
            ctx.arc(x, y - r, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const r = tileSize * 0.035;
            ctx.fillStyle = d.flowerColor;
            ctx.globalAlpha = 0.72;
            ctx.beginPath();
            ctx.arc(x - r, y, r, 0, Math.PI * 2);
            ctx.arc(x + r, y, r, 0, Math.PI * 2);
            ctx.arc(x, y - r, r, 0, Math.PI * 2);
            ctx.arc(x, y + r, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.arc(x, y, r * 0.75, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }

        // Warm Sunlight Diagonal Sheen
        const sunGrad = ctx.createLinearGradient(0, 0, boardW, boardH);
        sunGrad.addColorStop(0, 'rgba(254, 249, 195, 0.14)');
        sunGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
        sunGrad.addColorStop(1, 'rgba(20, 50, 12, 0.14)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, boardW, boardH);

        // Inner Arena Rim Shadow
        ctx.strokeStyle = 'rgba(54, 92, 26, 0.42)';
        ctx.lineWidth = Math.max(4, tileSize * 0.14);
        ctx.strokeRect(0, 0, boardW, boardH);
      }

      function elasticOut(t) {
        if (t >= 1) return 1;
        const p = 0.4;
        return Math.pow(2, -10 * t) * Math.sin(((t - p / 4) * (2 * Math.PI)) / p) + 1;
      }

      function drawApples() {
        for (const a of apples) {
          const cx = (a.x + 0.5) * tileSize;
          const cy = (a.y + 0.5) * tileSize;
          const pop = elasticOut(a.spawnScale);
          const bob = Math.sin(a.pulse) * (tileSize * 0.048);
          const squash = 1 + Math.sin(a.pulse) * 0.055;
          const r = tileSize * 0.39 * pop;

          ctx.save();
          ctx.translate(cx, cy);

          if (a.isGolden) {
            ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, r * (1.28 + Math.sin(a.pulse * 1.4) * 0.08), 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = 'rgba(22, 51, 14, 0.28)';
          ctx.beginPath();
          ctx.ellipse(0, tileSize * 0.34, r * 0.88, r * 0.32, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.translate(0, bob);
          ctx.rotate(Math.sin(a.pulse * 0.5) * 0.06 + a.wobble * 0.2);
          ctx.scale(squash, 2 - squash);

          const appleGrad = ctx.createRadialGradient(-r * 0.28, -r * 0.25, r * 0.1, 0, r * 0.06, r);
          if (a.isGolden) {
            appleGrad.addColorStop(0, '#fef9c3');
            appleGrad.addColorStop(0.5, '#facc15');
            appleGrad.addColorStop(1, '#ca8a04');
          } else {
            appleGrad.addColorStop(0, '#ff7854');
            appleGrad.addColorStop(0.55, '#e7471d');
            appleGrad.addColorStop(1, '#991b1b');
          }

          ctx.fillStyle = appleGrad;
          ctx.beginPath();
          ctx.arc(0, r * 0.06, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
          ctx.beginPath();
          ctx.ellipse(-r * 0.33, -r * 0.26, r * 0.24, r * 0.12, -Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#5c3a21';
          ctx.lineWidth = Math.max(2, tileSize * 0.085);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.72);
          ctx.quadraticCurveTo(r * 0.1, -r * 1.15, r * 0.28, -r * 1.18);
          ctx.stroke();

          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.ellipse(r * 0.32, -r * 0.88, r * 0.35, r * 0.17, -0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#15803d';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.restore();
        }
      }

      function getClosestApple(hx, hy) {
        if (apples.length === 0) return null;
        let best = apples[0];
        let bestDist = Infinity;
        for (const a of apples) {
          const ax = (a.x + 0.5) * tileSize;
          const ay = (a.y + 0.5) * tileSize;
          const d = Math.hypot(ax - hx, ay - hy);
          if (d < bestDist) {
            bestDist = d;
            best = a;
          }
        }
        return {
          x: (best.x + 0.5) * tileSize,
          y: (best.y + 0.5) * tileSize,
          dist: bestDist
        };
      }

      function getSegmentColor(skin, index, now) {
        if (skin.isRainbow) {
          const hue = (index * 28 - now * 0.18) % 360;
          return `hsl(${hue}, 86%, 56%)`;
        }
        return index % 2 === 0 ? skin.even : skin.odd;
      }

      function drawSnake() {
        if (snake.length === 0) return;
        const skin = getSkin();
        const t = gameState === 'playing' ? Math.min(1, moveProgress) : 1;
        const now = performance.now();

        const pts = [];
        for (let i = 0; i < snake.length; i++) {
          const curr = snake[i];
          const prev = prevSnake[i] || curr;
          let ix = (prev.x + (curr.x - prev.x) * t + 0.5) * tileSize;
          let iy = (prev.y + (curr.y - prev.y) * t + 0.5) * tileSize;

          if (i > 0 && gameState === 'playing') {
            const nextPt = snake[i - 1];
            const segAngle = Math.atan2(nextPt.y - curr.y, nextPt.x - curr.x);
            const perpX = -Math.sin(segAngle);
            const perpY = Math.cos(segAngle);
            const waveAmp = Math.min(1, i / 3) * tileSize * 0.048;
            const waveOffset = Math.sin(now * 0.012 - i * 0.85) * waveAmp;
            ix += perpX * waveOffset;
            iy += perpY * waveOffset;
          }
          pts.push({ x: ix, y: iy });
        }

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Soft Ground Shadow
        ctx.save();
        ctx.translate(0, tileSize * 0.1);
        ctx.strokeStyle = 'rgba(20, 48, 12, 0.24)';
        ctx.lineWidth = tileSize * 0.8;
        ctx.beginPath();
        ctx.moveTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
        for (let i = pts.length - 2; i >= 0; i--) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();
        ctx.restore();

        // Outer Rim
        for (let i = pts.length - 1; i >= 1; i--) {
          const p1 = pts[i];
          const p2 = pts[i - 1];
          const ratio = 1 - i / (pts.length + 2);
          let widthFactor = 0.54 + 0.28 * ratio;
          for (const pulsePos of eatPulses) {
            const dist = Math.abs(i - pulsePos);
            if (dist < 1.3) widthFactor += (1 - dist / 1.3) * 0.24;
          }
          ctx.strokeStyle = skin.rim;
          ctx.lineWidth = tileSize * widthFactor + 3.5;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }

        // Main Body + Dorsal Highlight
        for (let i = pts.length - 1; i >= 1; i--) {
          const p1 = pts[i];
          const p2 = pts[i - 1];
          const ratio = 1 - i / (pts.length + 2);
          let widthFactor = 0.5 + 0.27 * ratio;

          for (const pulsePos of eatPulses) {
            const dist = Math.abs(i - pulsePos);
            if (dist < 1.3) widthFactor += (1 - dist / 1.3) * 0.24;
          }

          ctx.strokeStyle = getSegmentColor(skin, i, now);
          ctx.lineWidth = tileSize * widthFactor;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          ctx.strokeStyle = skin.stripe;
          ctx.lineWidth = tileSize * widthFactor * 0.34;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y - tileSize * 0.05);
          ctx.lineTo(p2.x, p2.y - tileSize * 0.05);
          ctx.stroke();
        }

        // Head
        const head = pts[0];
        const neck = pts[1] || { x: head.x - dir.x * tileSize, y: head.y - dir.y * tileSize };
        const angle = Math.atan2(head.y - neck.y, head.x - neck.x);
        const nearest = getClosestApple(head.x, head.y);
        const nearApple = nearest && nearest.dist < tileSize * 2.4;

        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(angle);

        // Forked Tongue
        const tongueSpeed = nearApple ? 0.024 : 0.011;
        const tongueFlick = Math.sin(now * tongueSpeed);
        if (tongueFlick > 0.15 || eatAnimTimer > 0) {
          const tLen = tileSize * (eatAnimTimer > 0 ? 0.65 : 0.46 * Math.max(0.4, tongueFlick));
          ctx.strokeStyle = skin.tongue;
          ctx.lineWidth = Math.max(2, tileSize * 0.07);
          ctx.beginPath();
          ctx.moveTo(tileSize * 0.35, 0);
          ctx.lineTo(tileSize * 0.35 + tLen, 0);
          ctx.lineTo(tileSize * 0.35 + tLen + tileSize * 0.11, -tileSize * 0.09);
          ctx.moveTo(tileSize * 0.35 + tLen, 0);
          ctx.lineTo(tileSize * 0.35 + tLen + tileSize * 0.11, tileSize * 0.09);
          ctx.stroke();
        }

        const mouthOpen = eatAnimTimer > 0 ? Math.sin((eatAnimTimer / 0.26) * Math.PI) : nearApple ? 0.35 : 0;
        const headScale = 1 + mouthOpen * 0.14;

        ctx.fillStyle = skin.isRainbow ? `hsl(${(-now * 0.18) % 360}, 86%, 56%)` : skin.head;
        ctx.strokeStyle = skin.rim;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(tileSize * 0.04, 0, tileSize * 0.46 * headScale, tileSize * 0.41 * headScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Forehead shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.beginPath();
        ctx.ellipse(-tileSize * 0.04, 0, tileSize * 0.22, tileSize * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();

        if (mouthOpen > 0.2) {
          ctx.fillStyle = '#be123c';
          ctx.beginPath();
          ctx.ellipse(tileSize * 0.34, 0, tileSize * 0.14 * mouthOpen, tileSize * 0.18 * mouthOpen, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Nostrils
        ctx.fillStyle = skin.nostril;
        ctx.beginPath();
        ctx.arc(tileSize * 0.31, -tileSize * 0.12, tileSize * 0.04, 0, Math.PI * 2);
        ctx.arc(tileSize * 0.31, tileSize * 0.12, tileSize * 0.04, 0, Math.PI * 2);
        ctx.fill();

        // Expressive Eyes
        const eyeOffsetX = tileSize * 0.06;
        const eyeOffsetY = tileSize * 0.25;
        const eyeR = tileSize * 0.16;
        const pupilR = tileSize * 0.082;

        if (gameState === 'gameover') {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = Math.max(2, tileSize * 0.07);
          for (const side of [-1, 1]) {
            ctx.save();
            ctx.translate(eyeOffsetX, side * eyeOffsetY);
            ctx.rotate(crashSpin * side);
            const s = eyeR * 0.65;
            ctx.beginPath();
            ctx.moveTo(-s, -s);
            ctx.lineTo(s, s);
            ctx.moveTo(s, -s);
            ctx.lineTo(-s, s);
            ctx.stroke();
            ctx.restore();
          }
        } else if (isBlinking) {
          ctx.strokeStyle = skin.rim;
          ctx.lineWidth = Math.max(2, tileSize * 0.07);
          ctx.beginPath();
          ctx.moveTo(eyeOffsetX, -eyeOffsetY - eyeR * 0.7);
          ctx.lineTo(eyeOffsetX, -eyeOffsetY + eyeR * 0.7);
          ctx.moveTo(eyeOffsetX, eyeOffsetY - eyeR * 0.7);
          ctx.lineTo(eyeOffsetX, eyeOffsetY + eyeR * 0.7);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(eyeOffsetX, -eyeOffsetY, eyeR, 0, Math.PI * 2);
          ctx.arc(eyeOffsetX, eyeOffsetY, eyeR, 0, Math.PI * 2);
          ctx.fill();

          const lookAngle = nearest
            ? Math.atan2(nearest.y - head.y, nearest.x - head.x) - angle
            : 0;
          const px = Math.cos(lookAngle) * (eyeR * 0.36);
          const py = Math.sin(lookAngle) * (eyeR * 0.36);

          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(eyeOffsetX + px, -eyeOffsetY + py, pupilR, 0, Math.PI * 2);
          ctx.arc(eyeOffsetX + px, eyeOffsetY + py, pupilR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(eyeOffsetX + px - pupilR * 0.3, -eyeOffsetY + py - pupilR * 0.3, pupilR * 0.34, 0, Math.PI * 2);
          ctx.arc(eyeOffsetX + px - pupilR * 0.3, eyeOffsetY + py - pupilR * 0.3, pupilR * 0.34, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      function drawEffects() {
        const boardW = COLS * tileSize;
        const boardH = ROWS * tileSize;

        for (const m of sunMotes) {
          ctx.globalAlpha = 0.25 + Math.sin(m.phase) * 0.18;
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath();
          ctx.arc(m.x * boardW, m.y * boardH, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        for (const bf of ambientButterflies) {
          const bx = bf.x * boardW;
          const by = bf.y * boardH;
          const wing = Math.abs(Math.sin(bf.phase)) * tileSize * 0.14 + 2;
          ctx.save();
          ctx.translate(bx, by);
          ctx.fillStyle = bf.color;
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.ellipse(-wing * 0.5, 0, wing * 0.65, tileSize * 0.08, -0.3, 0, Math.PI * 2);
          ctx.ellipse(wing * 0.5, 0, wing * 0.65, tileSize * 0.08, 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;

        for (const sr of speedRings) {
          ctx.globalAlpha = Math.max(0, sr.life / sr.maxLife) * 0.7;
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = Math.max(2, tileSize * 0.085);
          ctx.beginPath();
          ctx.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        for (const pt of particles) {
          ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        for (const lf of leafParticles) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, lf.life / lf.maxLife);
          ctx.translate(lf.x, lf.y);
          ctx.rotate(lf.rot);
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.ellipse(0, 0, tileSize * 0.14, tileSize * 0.07, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;

        for (const ft of floatingTexts) {
          ctx.globalAlpha = Math.max(0, ft.life / 0.85);
          ctx.fillStyle = ft.color || '#ffffff';
          ctx.strokeStyle = 'rgba(20, 34, 18, 0.75)';
          ctx.lineWidth = 3.5;
          ctx.font = `900 ${Math.max(13, Math.floor(tileSize * 0.45))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.strokeText(ft.text, ft.x, ft.y);
          ctx.fillText(ft.text, ft.x, ft.y);
        }
        ctx.globalAlpha = 1;
      }

      function draw() {
        ctx.save();
        ctx.clearRect(0, 0, COLS * tileSize, ROWS * tileSize);

        if (shakeTimer > 0) {
          const mag = (shakeTimer / 0.36) * shakeIntensity;
          ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
        }

        drawBoard();
        drawApples();
        drawSnake();
        drawEffects();
        ctx.restore();
      }

      // Main Loop
      let animId = null;
      let lastTime = performance.now();

      function loop(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        update(dt);
        draw();
        animId = requestAnimationFrame(loop);
      }

      // Input Handlers
      function onKeyDown(e) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        if (e.code === 'KeyR') {
          resetGame();
          return;
        }
        if (e.code === 'KeyM') {
          toggleMute();
          return;
        }
        if (e.code === 'KeyP') {
          if (gameState === 'playing' || gameState === 'paused') togglePause();
          return;
        }
        if (e.code === 'KeyC') {
          cycleSkin();
          return;
        }
        if (e.code === 'Digit1') {
          switchMode('classic');
          return;
        } else if (e.code === 'Digit2') {
          switchMode('blitz');
          return;
        } else if (e.code === 'Digit3') {
          switchMode('feast');
          return;
        }
        if ((e.code === 'Space' || e.code === 'Enter') && (gameState === 'menu' || gameState === 'gameover' || gameState === 'loading')) {
          resetGame();
          return;
        }
        if (gameState !== 'playing') return;

        if (e.code === 'ArrowUp' || e.code === 'KeyW') queueDirection(0, -1);
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') queueDirection(0, 1);
        else if (e.code === 'ArrowLeft' || e.code === 'KeyA') queueDirection(-1, 0);
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') queueDirection(1, 0);
      }

      let touchStartX = 0;
      let touchStartY = 0;

      function onTouchStart(e) {
        if (e.touches.length > 0) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      }

      function onTouchEnd(e) {
        if (gameState !== 'playing' || e.changedTouches.length === 0) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
        if (Math.abs(dx) > Math.abs(dy)) queueDirection(dx > 0 ? 1 : -1, 0);
        else queueDirection(0, dy > 0 ? 1 : -1);
      }

      function onSettingsClick(e) {
        e.stopPropagation();
        if (loadingTimer) {
          clearTimeout(loadingTimer);
          loadingTimer = null;
        }
        showMenuOverlay();
      }
      function onSkinCycleClick(e) {
        e.stopPropagation();
        cycleSkin();
      }
      function onMuteClick(e) {
        e.stopPropagation();
        toggleMute();
      }
      function onPauseClick(e) {
        e.stopPropagation();
        togglePause();
      }
      function onRestartClick(e) {
        e.stopPropagation();
        resetGame();
      }
      function onFullscreenClick(e) {
        e.stopPropagation();
        if (!document.fullscreenElement) {
          if (container.requestFullscreen) container.requestFullscreen().catch(() => {});
        } else if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      }
      function onFullscreenChange() {
        fsBtn.textContent = document.fullscreenElement ? '⛶ Exit' : '⛶ Fullscreen';
        setTimeout(resize, 50);
      }
      function onBeforeUnload() {
        saveHighScore();
        savePlaytime();
      }

      window.addEventListener('resize', resize);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('beforeunload', onBeforeUnload);
      document.addEventListener('fullscreenchange', onFullscreenChange);

      stage.addEventListener('touchstart', onTouchStart, { passive: true });
      stage.addEventListener('touchend', onTouchEnd, { passive: true });

      settingsBtn.addEventListener('click', onSettingsClick);
      skinCycleBtn.addEventListener('click', onSkinCycleClick);
      muteBtn.addEventListener('click', onMuteClick);
      pauseBtn.addEventListener('click', onPauseClick);
      restartBtn.addEventListener('click', onRestartClick);
      fsBtn.addEventListener('click', onFullscreenClick);

      applyBoardConfig();
      showLoadingScreen();
      animId = requestAnimationFrame(loop);

      return () => {
        saveHighScore();
        savePlaytime();
        if (loadingTimer) clearTimeout(loadingTimer);
        if (animId) cancelAnimationFrame(animId);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        window.removeEventListener('resize', resize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('beforeunload', onBeforeUnload);
        document.removeEventListener('fullscreenchange', onFullscreenChange);

        stage.removeEventListener('touchstart', onTouchStart);
        stage.removeEventListener('touchend', onTouchEnd);

        settingsBtn.removeEventListener('click', onSettingsClick);
        skinCycleBtn.removeEventListener('click', onSkinCycleClick);
        muteBtn.removeEventListener('click', onMuteClick);
        pauseBtn.removeEventListener('click', onPauseClick);
        restartBtn.removeEventListener('click', onRestartClick);
        fsBtn.removeEventListener('click', onFullscreenClick);

        container.innerHTML = '';
        container.style.position = prevPosition;
      };
    }
  });
})();
