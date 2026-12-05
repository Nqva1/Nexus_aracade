(function () {
  function createDoodleSportsIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Rich Sunset-to-Stadium Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, '#0284c7');
    sky.addColorStop(0.48, '#38bdf8');
    sky.addColorStop(0.72, '#fde047');
    sky.addColorStop(1, '#15803d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 512);

    // Sunburst Rays
    ctx.save();
    ctx.translate(256, 220);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-22, -320);
      ctx.lineTo(22, -320);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Stadium Lights Glow
    const drawLightGlow = (lx, ly) => {
      const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, 75);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.35, 'rgba(254,240,138,0.45)');
      g.addColorStop(1, 'rgba(254,240,138,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(lx, ly, 75, 0, Math.PI * 2); ctx.fill();
    };
    drawLightGlow(75, 95);
    drawLightGlow(437, 95);

    // Lush Turf Mound & Gingham Diamond
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(256, 430, 340, 170, 0, Math.PI, 0);
    ctx.fill();

    ctx.save();
    ctx.translate(256, 375);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#fca5a5';
    ctx.fillRect(-135, -135, 270, 270);
    ctx.fillStyle = 'rgba(220, 38, 38, 0.36)';
    for (let i = -135; i < 135; i += 30) {
      ctx.fillRect(i, -135, 15, 270);
      ctx.fillRect(-135, i, 270, 15);
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.strokeRect(-135, -135, 270, 270);
    ctx.restore();

    // 1) Left: Avocado Basketball Star
    ctx.save();
    ctx.translate(118, 285);
    ctx.rotate(-0.12);
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 74, 42, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#365314';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(0, 0, 48, 66, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#bef264';
    ctx.beginPath(); ctx.ellipse(0, 3, 37, 53, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.arc(0, 24, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-14, -18, 11, 0, Math.PI * 2); ctx.arc(14, -18, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-11, -18, 5.5, 0, Math.PI * 2); ctx.arc(17, -18, 5.5, 0, Math.PI * 2); ctx.fill();
    // Spinning Basketball
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(-34, -56, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-60, -56); ctx.lineTo(-8, -56); ctx.stroke();
    ctx.restore();

    // 2) Right: Taco Football Kicker Star
    ctx.save();
    ctx.translate(394, 292);
    ctx.rotate(0.12);
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 68, 46, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(0, -18, 48, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(-20, -20, 12, 0, Math.PI * 2); ctx.arc(22, -18, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, 34, 58, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-16, 8, 11, 0, Math.PI * 2); ctx.arc(16, 8, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-18, 8, 5.5, 0, Math.PI * 2); ctx.arc(14, 8, 5.5, 0, Math.PI * 2); ctx.fill();
    // Laced Football
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.ellipse(36, -48, 18, 28, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(31, -56); ctx.lineTo(41, -40); ctx.stroke();
    ctx.restore();

    // 3) Center Hero: French Fries Slugger with Flame Bat
    ctx.save();
    ctx.translate(256, 265);
    ctx.fillStyle = 'rgba(15,23,42,0.34)';
    ctx.beginPath(); ctx.ellipse(0, 112, 58, 15, 0, 0, Math.PI * 2); ctx.fill();

    // Bat with Flame Aura
    ctx.save();
    ctx.translate(-56, 12);
    ctx.rotate(-0.62);
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(0, -85, 26, 62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.roundRect(-16, -125, 32, 155, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(-13, 6, 26, 22);
    ctx.restore();

    // Golden Fries
    [-46, -23, 0, 23, 46].forEach((fx, idx) => {
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(fx - 11, -118 - (idx % 2) * 16, 22, 82, 7);
      ctx.fill();
      ctx.stroke();
    });

    // Red Fry Carton with Shading
    const cartonGrad = ctx.createLinearGradient(-64, -55, 64, 75);
    cartonGrad.addColorStop(0, '#f87171');
    cartonGrad.addColorStop(0.5, '#ef4444');
    cartonGrad.addColorStop(1, '#b91c1c');
    ctx.fillStyle = cartonGrad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-66, -55); ctx.lineTo(66, -55); ctx.lineTo(50, 82); ctx.lineTo(-50, 82);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.fillRect(-58, -24, 116, 17);

    // Expressive Eyes & Big Grin
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-21, 16, 16, 0, Math.PI * 2);
    ctx.arc(21, 16, 16, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-17, 16, 8, 0, Math.PI * 2);
    ctx.arc(25, 16, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath(); ctx.arc(0, 42, 18, 0, Math.PI); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Top Blazing Fireball Baseball
    const fireGlow = ctx.createRadialGradient(256, 78, 8, 256, 78, 66);
    fireGlow.addColorStop(0, '#fef08a');
    fireGlow.addColorStop(0.5, '#f97316');
    fireGlow.addColorStop(1, 'rgba(239,68,68,0)');
    ctx.fillStyle = fireGlow;
    ctx.beginPath(); ctx.arc(256, 78, 66, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(256, 78, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(237, 78, 20, -0.8, 0.8); ctx.stroke();
    ctx.beginPath(); ctx.arc(275, 78, 20, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();

    // Thick Golden Arcade Frame Border
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, 496, 496);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, 484, 484);

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'doodle-food-sports',
    title: 'Doodle Food Sports 3-in-1',
    description: '3D-perspective backyard sports! Hit Home Runs with base-runners, shoot 3 types of basketball shots past defenders, and kick wind-curved field goals!',
    category: 'Arcade',
    icon: createDoodleSportsIcon(),
    bannerGradient: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)',
    controls: [
      'Click / Tap / Spacebar — Swing, Shoot (2-Step Power+Arc), or Kick',
      'Q / E or On-Screen Buttons — Switch Basketball Shot Type (Jump / Fadeaway / Skyhook)',
      '1 / 2 / 3 Keys — Switch Sport Mode',
      'R Key — Restart | M Key — Mute | F Key — Fullscreen'
    ],
    start: function (container) {
      'use strict';

      const ID = 'doodle-food-sports';
      const HIGHSCORE_KEY = `${ID}_highscore`;
      const PLAYTIME_KEY = `${ID}_playtime`;
      const MODE_SCORES_KEY = `${ID}_modes_v2`;

      let bestOverall = 0;
      let totalPlaytime = 0;
      let modeBest = { baseball: 0, basketball: 0, football: 0 };

      try {
        bestOverall = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0;
        totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
        const savedModes = JSON.parse(localStorage.getItem(MODE_SCORES_KEY) || '{}');
        if (savedModes && typeof savedModes === 'object') {
          modeBest.baseball = parseInt(savedModes.baseball || '0', 10) || 0;
          modeBest.basketball = parseInt(savedModes.basketball || '0', 10) || 0;
          modeBest.football = parseInt(savedModes.football || '0', 10) || 0;
        }
        bestOverall = Math.max(bestOverall, modeBest.baseball, modeBest.basketball, modeBest.football);
      } catch (e) {}

      function saveStats() {
        bestOverall = Math.max(bestOverall, modeBest.baseball, modeBest.basketball, modeBest.football);
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(bestOverall));
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
          localStorage.setItem(MODE_SCORES_KEY, JSON.stringify(modeBest));
        } catch (e) {}
      }

      // Procedural Web Audio API Sound Synthesizer
      let audioCtx = null;
      let muted = false;
      function ensureAudio() {
        if (muted) return null;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          return audioCtx;
        } catch (e) {
          return null;
        }
      }

      function playTone(f1, f2, dur, type, vol) {
        const ac = ensureAudio();
        if (!ac) return;
        const t = ac.currentTime;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = type || 'triangle';
        o.frequency.setValueAtTime(f1, t);
        o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
        g.gain.setValueAtTime(vol || 0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t);
        o.stop(t + dur);
      }

      function playBatCrack(isHomer) {
        playTone(isHomer ? 340 : 250, isHomer ? 920 : 540, isHomer ? 0.25 : 0.14, 'square', 0.15);
        if (isHomer) {
          setTimeout(() => playTone(523, 784, 0.18, 'triangle', 0.12), 85);
          setTimeout(() => playTone(659, 1046, 0.28, 'triangle', 0.14), 175);
        }
      }

      function playSwish() {
        playTone(760, 320, 0.17, 'sine', 0.12);
        setTimeout(() => playTone(587, 920, 0.22, 'triangle', 0.12), 75);
      }

      function playRimBounce() {
        playTone(190, 95, 0.09, 'triangle', 0.14);
      }

      function playKick() {
        playTone(145, 44, 0.2, 'sine', 0.19);
        playTone(360, 680, 0.13, 'triangle', 0.09);
      }

      function playCheer() {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          setTimeout(() => playTone(freq, freq * 1.04, 0.22, 'triangle', 0.09), i * 60);
        });
      }

      function playBuzzer() {
        playTone(155, 102, 0.34, 'sawtooth', 0.13);
      }

      const fmtTime = (sec) => `${Math.floor(sec / 60)}m ${String(Math.floor(sec % 60)).padStart(2, '0')}s`;

      // Build Container UI
      container.innerHTML = '';
      const root = document.createElement('div');
      root.style.cssText = 'position:relative;width:100%;height:100%;min-height:520px;background:#38bdf8;color:#0f172a;font-family:"Comic Sans MS","Chalkboard SE","Segoe UI",sans-serif;overflow:hidden;user-select:none;';
      container.appendChild(root);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:pointer;';
      root.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // Top Control Bar
      const topBar = document.createElement('div');
      topBar.style.cssText = 'position:absolute;top:10px;right:12px;display:flex;align-items:center;gap:6px;z-index:8;';
      topBar.innerHTML = `
        <span id="dfs-time" style="background:rgba(15,23,42,0.85);color:#fef08a;border:2px solid #0f172a;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:800;">⏱ ${fmtTime(totalPlaytime)}</span>
        <button id="dfs-menu-btn" type="button" style="background:#facc15;color:#0f172a;border:2.5px solid #0f172a;border-radius:10px;padding:5px 11px;font-size:12px;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #0f172a;">🏆 MENU</button>
        <button id="dfs-rst-btn" type="button" title="Restart [R]" style="width:32px;height:32px;background:#ffffff;color:#0f172a;border:2.5px solid #0f172a;border-radius:10px;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #0f172a;">↻</button>
        <button id="dfs-mute-btn" type="button" title="Mute [M]" style="width:32px;height:32px;background:#ffffff;color:#0f172a;border:2.5px solid #0f172a;border-radius:10px;font-size:14px;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #0f172a;">🔊</button>
        <button id="dfs-fs-btn" type="button" title="Fullscreen [F]" style="width:32px;height:32px;background:#ffffff;color:#0f172a;border:2.5px solid #0f172a;border-radius:10px;font-size:14px;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #0f172a;">⛶</button>
      `;
      root.appendChild(topBar);

      // Basketball Shot Type Selector Bar (Only visible in Basketball mode)
      const shotBar = document.createElement('div');
      shotBar.style.cssText = 'position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:none;align-items:center;gap:8px;z-index:8;background:rgba(15,23,42,0.85);padding:6px 10px;border-radius:14px;border:2.5px solid #0f172a;';
      shotBar.innerHTML = `
        <button data-shot="jump" type="button" style="padding:5px 10px;border-radius:9px;border:2px solid #0f172a;font-size:11px;font-weight:900;cursor:pointer;background:#facc15;color:#0f172a;">🏀 Jump Shot</button>
        <button data-shot="fadeaway" type="button" style="padding:5px 10px;border-radius:9px;border:2px solid #0f172a;font-size:11px;font-weight:900;cursor:pointer;background:#e2e8f0;color:#0f172a;">🔥 Fadeaway (+1)</button>
        <button data-shot="skyhook" type="button" style="padding:5px 10px;border-radius:9px;border:2px solid #0f172a;font-size:11px;font-weight:900;cursor:pointer;background:#e2e8f0;color:#0f172a;">🌈 Skyhook (+2)</button>
      `;
      root.appendChild(shotBar);

      const timeEl = topBar.querySelector('#dfs-time');
      const muteBtn = topBar.querySelector('#dfs-mute-btn');

      // Overlay Modal
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;background:rgba(15,23,42,0.78);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:12;';
      root.appendChild(overlay);

      const modal = document.createElement('div');
      modal.style.cssText = 'max-width:580px;width:100%;background:#fffbeb;border:4px solid #0f172a;border-radius:22px;padding:22px;text-align:center;box-shadow:0 12px 0 #0f172a, 0 20px 40px rgba(0,0,0,0.45);';
      overlay.appendChild(modal);

      // Shared Juice State
      let currentMode = 'menu';
      let gameOver = false;
      let screenShake = 0;
      let confetti = [];
      let floatTexts = [];
      let worldTime = 0;
      let playtimeAcc = 0;

      function addShake(amount) {
        screenShake = Math.max(screenShake, amount);
      }

      function spawnConfetti(x, y, count) {
        const colors = ['#ef4444', '#facc15', '#38bdf8', '#4ade80', '#f472b6', '#a855f7'];
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 95 + Math.random() * 250;
          confetti.push({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 120,
            size: 5 + Math.random() * 6,
            color: colors[i % colors.length],
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 12,
            life: 1.25 + Math.random() * 0.7
          });
        }
      }

      function spawnFloatText(x, y, text, color, scale) {
        floatTexts.push({
          x, y,
          text,
          color: color || '#ffffff',
          scale: scale || 1,
          life: 1.35,
          maxLife: 1.35
        });
      }

      // =========================================================================
      // MODE 1: PICNIC BASEBALL (True 3D Ball Physics + Live Base-Runners + Distance)
      // =========================================================================
      const BATTER_ROSTER = [
        { id: 'fries', name: 'French Fries' },
        { id: 'cupcake', name: 'Choco Muffin' },
        { id: 'icecream', name: 'Berry Cone' },
        { id: 'pizza', name: 'Pepperoni Slice' },
        { id: 'hotdog', name: 'Classic Hot Dog' }
      ];

      const bb = {
        runs: 0,
        outs: 0,
        strikes: 0,
        bases: [null, null, null], // null or charId occupying 1st, 2nd, 3rd
        batterIdx: 0,
        phase: 'windup', // 'windup' | 'pitch' | 'hit' | 'result'
        timer: 0,
        pitchType: 'fastball',
        // 3D Pitch coordinates (x: lateral ft, y: height ft, z: 60.5ft mound -> 0ft plate)
        pitch: { x: 0, y: 5.5, z: 60.5, vx: 0, vy: 0, vz: 0, spinX: 0 },
        swingAnim: 0,
        // 3D Batted Ball Physics (x: left/right ft, y: height ft, z: distance from home ft)
        batted: null,
        activeRunners: [], // [{ charId, startBase, targetBase, progress, isHomeRun }]
        lastCall: '',
        lastDistFt: 0,
        lastExitMph: 0,
        pitcherSquash: 0,
        batterSquash: 0,
        fielderDive: { idx: -1, offset: 0 }
      };

      function resetBaseball() {
        bb.runs = 0;
        bb.outs = 0;
        bb.strikes = 0;
        bb.bases = [null, null, null];
        bb.batterIdx = 0;
        bb.phase = 'windup';
        bb.timer = 0.7;
        bb.swingAnim = 0;
        bb.batted = null;
        bb.activeRunners = [];
        bb.lastCall = '';
        bb.lastDistFt = 0;
        bb.lastExitMph = 0;
        gameOver = false;
      }

      function startNextPitch() {
        bb.phase = 'windup';
        bb.timer = 0.8;
        bb.batted = null;
        bb.fielderDive = { idx: -1, offset: 0 };
        const r = Math.random();
        if (bb.runs >= 2 && r < 0.34) bb.pitchType = 'fireball';
        else if (r < 0.64) bb.pitchType = 'fastball';
        else bb.pitchType = 'curveball';
      }

      function launchPitchPhysics() {
        bb.phase = 'pitch';
        bb.pitcherSquash = 0.28;
        const speedFtSec = bb.pitchType === 'fireball' ? 112 : (bb.pitchType === 'curveball' ? 76 : 92);
        const flightTime = 60.5 / speedFtSec;
        bb.pitch = {
          x: bb.pitchType === 'curveball' ? -2.2 : 0,
          y: 5.8,
          z: 60.5,
          vx: bb.pitchType === 'curveball' ? 3.4 : 0,
          vy: (2.6 - 5.8 + 0.5 * 14 * flightTime * flightTime) / flightTime,
          vz: -speedFtSec,
          spinX: bb.pitchType === 'curveball' ? -5.5 : 0
        };
        playTone(490, 210, 0.15, 'sine', 0.09);
      }

      function triggerBaseballSwing() {
        if (gameOver) return;
        if (bb.swingAnim <= 0) {
          bb.swingAnim = 1.0;
          bb.batterSquash = 0.26;
        }
        if (bb.phase !== 'pitch') return;

        // Distance from ideal contact zone (z = 2.5 ft in front of home plate)
        const zError = bb.pitch.z - 2.5;
        const absErr = Math.abs(zError);

        if (absErr <= 8.5) {
          bb.phase = 'hit';
          // Timing quality -> Exit Velocity & Launch Angle
          const quality = Math.max(0, 1 - absErr / 8.5);
          let exitMph = Math.round(74 + quality * 44);
          let launchDeg = 12 + quality * 22;
          let sprayAngle = (-zError * 0.065); // Pull left or push right

          let hitKind = 'SINGLE!';
          let basesAdv = 1;

          if (absErr <= 1.8) {
            hitKind = 'HOME RUN!';
            basesAdv = 4;
            exitMph = Math.round(108 + Math.random() * 11);
            launchDeg = 28 + Math.random() * 7;
          } else if (absErr <= 3.8) {
            hitKind = 'TRIPLE!';
            basesAdv = 3;
            exitMph = Math.round(98 + Math.random() * 7);
            launchDeg = 21 + Math.random() * 5;
          } else if (absErr <= 6.2) {
            hitKind = 'DOUBLE!';
            basesAdv = 2;
            exitMph = Math.round(89 + Math.random() * 7);
            launchDeg = 16 + Math.random() * 5;
          }

          // Convert mph to ft/s (1 mph = 1.467 ft/s)
          const v0 = exitMph * 1.467;
          const rad = (launchDeg * Math.PI) / 180;
          const vHoriz = v0 * Math.cos(rad);
          const vy = v0 * Math.sin(rad);

          // Exact analytical flight distance + roll
          const flightT = (vy + Math.sqrt(vy * vy + 2 * 32.2 * 3)) / 32.2;
          const carryFt = Math.round(vHoriz * flightT);
          const totalDistFt = basesAdv === 4 ? Math.max(415, carryFt + 35) : Math.min(395, carryFt + 22);

          bb.batted = {
            x: 0,
            y: 3.2,
            z: 2.5,
            vx: Math.sin(sprayAngle) * vHoriz,
            vy: vy,
            vz: Math.cos(sprayAngle) * vHoriz,
            bounces: 0,
            trail: [],
            isHR: basesAdv === 4,
            totalDistFt,
            exitMph
          };

          bb.lastCall = hitKind;
          bb.lastDistFt = totalDistFt;
          bb.lastExitMph = exitMph;
          bb.timer = basesAdv === 4 ? 3.2 : 2.3;

          const isHR = basesAdv === 4;
          playBatCrack(isHR);
          addShake(isHR ? 15 : 6);
          if (isHR) spawnConfetti(360, 140, 65);

          // Spawn live animated runners for everyone on base + the batter!
          const batterChar = BATTER_ROSTER[bb.batterIdx].id;
          bb.activeRunners = [];
          const nextBases = [null, null, null];
          let runsThisPlay = 0;

          for (let b = 2; b >= 0; b--) {
            if (bb.bases[b]) {
              const dest = b + basesAdv;
              bb.activeRunners.push({
                charId: bb.bases[b],
                currentBase: b + 1, // 1, 2, or 3
                targetBase: Math.min(4, dest + 1), // 4 = Home Plate!
                progress: 0,
                speed: isHR ? 1.55 : 1.85
              });
              if (dest >= 3) runsThisPlay += 1;
              else nextBases[dest] = bb.bases[b];
            }
          }

          // Batter runs from Home (0) -> 1 -> 2 -> 3 -> Home (4)
          bb.activeRunners.push({
            charId: batterChar,
            currentBase: 0,
            targetBase: basesAdv, // 1, 2, 3, or 4 (Home Run!)
            progress: 0,
            speed: isHR ? 1.55 : 1.85
          });

          if (basesAdv >= 4) runsThisPlay += 1;
          else nextBases[basesAdv - 1] = batterChar;

          bb.bases = nextBases;
          bb.runs += runsThisPlay;
          bb.strikes = 0;
          bb.batterIdx = (bb.batterIdx + 1) % BATTER_ROSTER.length;

          if (bb.runs > modeBest.baseball) {
            modeBest.baseball = bb.runs;
            saveStats();
          }

          spawnFloatText(
            360,
            195,
            `${hitKind} • ${totalDistFt} FT (${exitMph} MPH)`,
            isHR ? '#fde047' : '#ffffff',
            isHR ? 1.3 : 1.05
          );
          if (runsThisPlay > 0) {
            setTimeout(() => {
              spawnFloatText(360, 245, `+${runsThisPlay} RUN${runsThisPlay > 1 ? 'S' : ''} SCORED!`, '#86efac', 1.2);
              playCheer();
            }, 350);
          }
        } else if (absErr <= 13.0) {
          playBatCrack(false);
          bb.phase = 'result';
          bb.timer = 0.9;
          if (bb.strikes < 2) bb.strikes += 1;
          spawnFloatText(360, 220, 'FOUL BALL!', '#fca5a5', 1.05);
        }
      }

      // =========================================================================
      // MODE 2: AVOCADO BASKETBALL (3D Court Perspective + Defenders + 3 Shot Types)
      // =========================================================================
      const SHOT_TYPES = {
        jump: { name: 'Jump Shot', bonus: 0, arcBoost: 0, fadeVx: 0 },
        fadeaway: { name: 'Fadeaway', bonus: 1, arcBoost: 45, fadeVx: -55 },
        skyhook: { name: 'Skyhook', bonus: 2, arcBoost: 135, fadeVx: 15 }
      };

      const bk = {
        score: 0,
        misses: 0,
        streak: 0,
        shotType: 'jump',
        aimPhase: 'angle', // 'angle' | 'power' | 'flight'
        aimAngle: -0.92,
        aimDir: 1,
        power: 0.75,
        powerDir: 1,
        wind: 0,
        // 3D Court coordinates: x (-160..+160), y (height above floor), z (depth 0..100)
        hoop: { x: 0, y: 185, z: 85, dir: 1 },
        defenders: [], // [{ x, z, y, jumpY, dir, speed, char }]
        ball: null,
        rimShake: 0,
        netWave: 0,
        playerSquash: 0,
        playerOffsetX: 0,
        playerJumpY: 0,
        lastShotDistFt: 15
      };

      function spawnBasketballDefenders() {
        bk.defenders = [
          { x: -35, z: 42, jumpY: 0, jumpTimer: 0.5, dir: 1, speed: 68 + bk.streak * 12, label: '🥦' }
        ];
        if (bk.streak >= 2) {
          bk.defenders.push({
            x: 45, z: 68, jumpY: 0, jumpTimer: 1.2, dir: -1, speed: 82 + bk.streak * 14, label: '🍆'
          });
        }
      }

      function resetBasketball() {
        bk.score = 0;
        bk.misses = 0;
        bk.streak = 0;
        bk.aimPhase = 'angle';
        bk.aimAngle = -0.92;
        bk.aimDir = 1;
        bk.power = 0.72;
        bk.powerDir = 1;
        bk.wind = 0;
        bk.hoop = { x: 0, y: 185, z: 85, dir: 1 };
        bk.ball = null;
        bk.rimShake = 0;
        bk.netWave = 0;
        bk.playerOffsetX = 0;
        bk.playerJumpY = 0;
        bk.lastShotDistFt = 18;
        spawnBasketballDefenders();
        gameOver = false;
      }

      function setBasketballShotType(type) {
        if (!SHOT_TYPES[type]) return;
        bk.shotType = type;
        shotBar.querySelectorAll('button').forEach((btn) => {
          const active = btn.dataset.shot === type;
          btn.style.background = active ? '#facc15' : '#e2e8f0';
          btn.style.transform = active ? 'scale(1.06)' : 'scale(1)';
        });
      }

      shotBar.querySelectorAll('button').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          setBasketballShotType(btn.dataset.shot);
        };
      });

      function handleBasketballAction() {
        if (gameOver || bk.aimPhase === 'flight') return;

        if (bk.aimPhase === 'angle') {
          bk.aimPhase = 'power';
          bk.power = 0.45;
          bk.powerDir = 1;
          playTone(420, 560, 0.08, 'sine', 0.1);
          return;
        }

        // Launch 3D Basketball!
        const spec = SHOT_TYPES[bk.shotType];
        bk.aimPhase = 'flight';
        bk.playerSquash = 0.3;
        bk.playerJumpY = bk.shotType === 'skyhook' ? 42 : 28;
        bk.playerOffsetX = spec.fadeVx * 0.45;

        // Lateral aim from aimAngle (-1.35..-0.50 -> lateral x velocity)
        const normAim = (bk.aimAngle + 0.925) / 0.425; // -1 to +1
        const vz = 62 + bk.power * 52; // Depth velocity toward hoop at z=85
        const flightTime = 85 / vz;
        const targetY = bk.hoop.y + 12;
        const startY = 82 + bk.playerJumpY;
        const g = 520;
        const vy = (targetY - startY + 0.5 * g * flightTime * flightTime) / flightTime + spec.arcBoost * 0.35;
        const vx = normAim * 165;

        bk.lastShotDistFt = Math.round(15 + bk.power * 16 + (bk.shotType === 'fadeaway' ? 3 : 0));

        bk.ball = {
          x: bk.playerOffsetX,
          y: startY,
          z: 6,
          vx,
          vy,
          vz,
          rot: 0,
          trail: [],
          touchedRim: false,
          blocked: false,
          scored: false
        };
        playTone(320, 580, 0.14, 'sine', 0.12);
      }

      // =========================================================================
      // MODE 3: TACO FIELD GOAL KICKER (3D Ball Flight + Wind Curl + Distance)
      // =========================================================================
      const fb = {
        score: 0,
        misses: 0,
        distance: 25,
        wind: 0,
        meterPos: 0.5,
        meterDir: 1,
        postX: 0,
        postDir: 1,
        kickBall: null,
        tacoSquash: 0
      };

      function resetFootball() {
        fb.score = 0;
        fb.misses = 0;
        fb.distance = 25;
        fb.wind = 0;
        fb.meterPos = 0.5;
        fb.meterDir = 1;
        fb.postX = 0;
        fb.postDir = 1;
        fb.kickBall = null;
        gameOver = false;
      }

      function kickFootball() {
        if (gameOver || fb.kickBall) return;
        fb.tacoSquash = 0.32;
        playKick();
        const offset = fb.meterPos - 0.5; // -0.5..+0.5
        fb.kickBall = {
          x: 0,
          y: 12,
          z: 0,
          vx: offset * 340,
          vy: 265 + fb.distance * 1.4,
          vz: 118,
          spin: 0,
          trail: []
        };
      }

      // =========================================================================
      // MODE SWITCHING & INPUT HANDLING
      // =========================================================================
      function showMainMenu() {
        currentMode = 'menu';
        gameOver = false;
        shotBar.style.display = 'none';
        modal.innerHTML = `
          <div style="display:inline-block;background:#ef4444;color:#fff;border:2.5px solid #0f172a;border-radius:999px;padding:3px 14px;font-size:11px;font-weight:900;letter-spacing:1px;margin-bottom:6px;">3-IN-1 3D BACKYARD ARCADE</div>
          <h1 style="margin:0 0 6px;font-size:30px;font-weight:900;color:#0f172a;text-shadow:2px 2px 0 #fde047;">🍔 DOODLE FOOD SPORTS</h1>
          <p style="margin:0 0 16px;font-size:13px;color:#475569;font-weight:700;">True 3D ball physics, base-runners, shot distance, defenders & shot types!</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;">
            <button id="pick-bb" type="button" style="background:#fee2e2;border:3px solid #0f172a;border-radius:16px;padding:12px 8px;cursor:pointer;box-shadow:0 5px 0 #0f172a;">
              <div style="font-size:32px;margin-bottom:4px;">🍟⚾</div>
              <div style="font-size:14px;font-weight:900;color:#991b1b;">BASEBALL</div>
              <div style="font-size:11px;color:#475569;margin:3px 0 6px;">Base Runners + Hit Distance</div>
              <div style="background:#0f172a;color:#fde047;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800;">BEST: ${modeBest.baseball}</div>
            </button>
            <button id="pick-bk" type="button" style="background:#dcfce7;border:3px solid #0f172a;border-radius:16px;padding:12px 8px;cursor:pointer;box-shadow:0 5px 0 #0f172a;">
              <div style="font-size:32px;margin-bottom:4px;">🥑🏀</div>
              <div style="font-size:14px;font-weight:900;color:#166534;">BASKETBALL</div>
              <div style="font-size:11px;color:#475569;margin:3px 0 6px;">3D Court + Defenders + Shots</div>
              <div style="background:#0f172a;color:#fde047;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800;">BEST: ${modeBest.basketball}</div>
            </button>
            <button id="pick-fb" type="button" style="background:#fef3c7;border:3px solid #0f172a;border-radius:16px;padding:12px 8px;cursor:pointer;box-shadow:0 5px 0 #0f172a;">
              <div style="font-size:32px;margin-bottom:4px;">🌮🏈</div>
              <div style="font-size:14px;font-weight:900;color:#92400e;">FOOTBALL</div>
              <div style="font-size:11px;color:#475569;margin:3px 0 6px;">3D Wind-Curved Field Goals</div>
              <div style="background:#0f172a;color:#fde047;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800;">BEST: ${modeBest.football}</div>
            </button>
          </div>
          <div style="background:#fef9c3;border:2px dashed #0f172a;border-radius:12px;padding:8px 12px;font-size:12px;color:#0f172a;font-weight:700;">
            Controls: <strong>Click / Tap / Spacebar</strong> to Act &nbsp;•&nbsp; <strong>[Q/E]</strong> Basketball Shot Type &nbsp;•&nbsp; <strong>[1/2/3]</strong> Switch Sport
          </div>
        `;
        overlay.style.display = 'flex';
        modal.querySelector('#pick-bb').onclick = () => selectMode('baseball');
        modal.querySelector('#pick-bk').onclick = () => selectMode('basketball');
        modal.querySelector('#pick-fb').onclick = () => selectMode('football');
      }

      function showGameOverModal(title, score, best) {
        gameOver = true;
        saveStats();
        modal.innerHTML = `
          <div style="font-size:12px;font-weight:900;color:#ef4444;letter-spacing:1px;text-transform:uppercase;">Round Complete</div>
          <h2 style="margin:4px 0 12px;font-size:28px;font-weight:900;color:#0f172a;">${title}</h2>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
            <div style="background:#fef3c7;border:3px solid #0f172a;border-radius:14px;padding:10px;">
              <div style="font-size:11px;font-weight:800;color:#78350f;">YOUR SCORE</div>
              <div style="font-size:28px;font-weight:900;color:#0f172a;">${score}</div>
            </div>
            <div style="background:#dcfce7;border:3px solid #0f172a;border-radius:14px;padding:10px;">
              <div style="font-size:11px;font-weight:800;color:#166534;">BEST RECORD</div>
              <div style="font-size:28px;font-weight:900;color:#15803d;">${best}</div>
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            <button id="dfs-again" type="button" style="flex:1;padding:12px;background:#22c55e;color:#0f172a;border:3px solid #0f172a;border-radius:12px;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 0 #0f172a;">Play Again [R]</button>
            <button id="dfs-back" type="button" style="flex:1;padding:12px;background:#facc15;color:#0f172a;border:3px solid #0f172a;border-radius:12px;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 0 #0f172a;">Switch Sport</button>
          </div>
        `;
        overlay.style.display = 'flex';
        modal.querySelector('#dfs-again').onclick = () => selectMode(currentMode);
        modal.querySelector('#dfs-back').onclick = () => showMainMenu();
      }

      function selectMode(mode) {
        ensureAudio();
        currentMode = mode;
        overlay.style.display = 'none';
        confetti = [];
        floatTexts = [];
        shotBar.style.display = mode === 'basketball' ? 'flex' : 'none';
        if (mode === 'baseball') resetBaseball();
        else if (mode === 'basketball') {
          resetBasketball();
          setBasketballShotType('jump');
        } else if (mode === 'football') resetFootball();
        playTone(440, 660, 0.12, 'triangle', 0.1);
      }

      function handlePrimaryAction() {
        ensureAudio();
        if (currentMode === 'menu' || gameOver) return;
        if (currentMode === 'baseball') triggerBaseballSwing();
        else if (currentMode === 'basketball') handleBasketballAction();
        else if (currentMode === 'football') kickFootball();
      }

      topBar.querySelector('#dfs-menu-btn').onclick = () => showMainMenu();
      topBar.querySelector('#dfs-rst-btn').onclick = () => {
        if (currentMode !== 'menu') selectMode(currentMode);
      };
      muteBtn.onclick = () => {
        muted = !muted;
        muteBtn.textContent = muted ? '🔇' : '🔊';
      };
      topBar.querySelector('#dfs-fs-btn').onclick = () => {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      };

      function resize() {
        const w = Math.max(300, root.clientWidth || 720);
        const h = Math.max(260, root.clientHeight || 520);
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

      const onPointerDown = (e) => {
        if (e.target === canvas) {
          e.preventDefault();
          handlePrimaryAction();
        }
      };
      const onKeyDown = (e) => {
        if (e.code === 'Space') {
          e.preventDefault();
          handlePrimaryAction();
        } else if (e.code === 'Digit1') selectMode('baseball');
        else if (e.code === 'Digit2') selectMode('basketball');
        else if (e.code === 'Digit3') selectMode('football');
        else if ((e.code === 'KeyQ' || e.code === 'KeyE') && currentMode === 'basketball') {
          const order = ['jump', 'fadeaway', 'skyhook'];
          const idx = order.indexOf(bk.shotType);
          const next = order[(idx + (e.code === 'KeyE' ? 1 : 2)) % order.length];
          setBasketballShotType(next);
        } else if (e.code === 'KeyR' && currentMode !== 'menu') selectMode(currentMode);
        else if (e.code === 'KeyM') {
          muted = !muted;
          muteBtn.textContent = muted ? '🔇' : '🔊';
        } else if (e.code === 'KeyF') {
          if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
        }
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('beforeunload', saveStats);

      // =========================================================================
      // UPDATE LOOP
      // =========================================================================
      function update(dt) {
        worldTime += dt;
        if (currentMode !== 'menu' && !gameOver) {
          totalPlaytime += dt;
          playtimeAcc += dt;
          if (playtimeAcc >= 1) {
            playtimeAcc = 0;
            saveStats();
          }
        }

        if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 28);

        for (let i = confetti.length - 1; i >= 0; i--) {
          const c = confetti[i];
          c.vy += 420 * dt;
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.rot += c.vrot * dt;
          c.life -= dt;
          if (c.life <= 0) confetti.splice(i, 1);
        }

        for (let i = floatTexts.length - 1; i >= 0; i--) {
          const ft = floatTexts[i];
          ft.y -= 32 * dt;
          ft.life -= dt;
          if (ft.life <= 0) floatTexts.splice(i, 1);
        }

        if (currentMode === 'menu' || gameOver) return;

        // --- BASEBALL UPDATE ---
        if (currentMode === 'baseball') {
          if (bb.swingAnim > 0) bb.swingAnim = Math.max(0, bb.swingAnim - dt * 3.4);
          if (bb.pitcherSquash > 0) bb.pitcherSquash = Math.max(0, bb.pitcherSquash - dt * 2);
          if (bb.batterSquash > 0) bb.batterSquash = Math.max(0, bb.batterSquash - dt * 2);

          if (bb.phase === 'windup') {
            bb.timer -= dt;
            if (bb.timer <= 0) launchPitchPhysics();
          } else if (bb.phase === 'pitch') {
            const p = bb.pitch;
            p.vx += p.spinX * dt;
            p.vy -= 14 * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;

            if (p.z < -5.5) {
              bb.strikes += 1;
              bb.phase = 'result';
              bb.timer = 0.9;
              playBuzzer();
              if (bb.strikes >= 3) {
                bb.outs += 1;
                bb.strikes = 0;
                bb.batterIdx = (bb.batterIdx + 1) % BATTER_ROSTER.length;
                spawnFloatText(360, 220, 'STRIKEOUT! OUT!', '#ef4444', 1.25);
                if (bb.outs >= 3) {
                  setTimeout(() => showGameOverModal('3 Outs! Side Retired', bb.runs, modeBest.baseball), 500);
                }
              } else {
                spawnFloatText(360, 220, 'STRIKE!', '#facc15', 1.15);
              }
            }
          } else if (bb.phase === 'hit') {
            bb.timer -= dt;
            if (bb.batted) {
              const b = bb.batted;
              b.vy -= 32.2 * dt;
              b.x += b.vx * dt;
              b.y += b.vy * dt;
              b.z += b.vz * dt;
              if (b.y <= 0.5 && !b.isHR) {
                b.y = 0.5;
                b.vy = Math.abs(b.vy) * 0.45;
                b.vx *= 0.65;
                b.vz *= 0.65;
                b.bounces += 1;
              }
              b.trail.push({ x: b.x, y: b.y, z: b.z });
              if (b.trail.length > 22) b.trail.shift();
            }

            // Advance animated base-runners smoothly base-to-base!
            for (const r of bb.activeRunners) {
              if (r.currentBase < r.targetBase) {
                r.progress += r.speed * dt;
                if (r.progress >= 1) {
                  r.progress -= 1;
                  r.currentBase += 1;
                  if (r.currentBase >= r.targetBase) r.progress = 0;
                }
              }
            }

            if (bb.timer <= 0) startNextPitch();
          } else if (bb.phase === 'result') {
            bb.timer -= dt;
            if (bb.timer <= 0 && bb.outs < 3) startNextPitch();
          }
        }

        // --- BASKETBALL UPDATE ---
        else if (currentMode === 'basketball') {
          if (bk.playerSquash > 0) bk.playerSquash = Math.max(0, bk.playerSquash - dt * 2);
          if (bk.rimShake > 0) bk.rimShake = Math.max(0, bk.rimShake - dt * 4);
          if (bk.netWave > 0) bk.netWave = Math.max(0, bk.netWave - dt * 3);
          if (bk.aimPhase !== 'flight') {
            bk.playerJumpY = Math.max(0, bk.playerJumpY - 120 * dt);
            bk.playerOffsetX *= 0.88;
          }

          // Oscillate Angle or Power
          if (bk.aimPhase === 'angle') {
            const aimSpd = 1.65 + Math.min(1.3, bk.streak * 0.14);
            bk.aimAngle += bk.aimDir * aimSpd * dt;
            if (bk.aimAngle > -0.52) { bk.aimAngle = -0.52; bk.aimDir = -1; }
            if (bk.aimAngle < -1.33) { bk.aimAngle = -1.33; bk.aimDir = 1; }
          } else if (bk.aimPhase === 'power') {
            const pwrSpd = 1.35 + Math.min(1.1, bk.streak * 0.12);
            bk.power += bk.powerDir * pwrSpd * dt;
            if (bk.power > 1.0) { bk.power = 1.0; bk.powerDir = -1; }
            if (bk.power < 0.25) { bk.power = 0.25; bk.powerDir = 1; }
          }

          // Move Hoop on streak >= 2
          if (bk.streak >= 2) {
            bk.hoop.x += bk.hoop.dir * (48 + bk.streak * 11) * dt;
            if (bk.hoop.x > 110) { bk.hoop.x = 110; bk.hoop.dir = -1; }
            if (bk.hoop.x < -110) { bk.hoop.x = -110; bk.hoop.dir = 1; }
          }

          // Move & Jump Defenders
          for (const d of bk.defenders) {
            d.x += d.dir * d.speed * dt;
            if (d.x > 125) { d.x = 125; d.dir = -1; }
            if (d.x < -125) { d.x = -125; d.dir = 1; }
            d.jumpTimer -= dt;
            if (d.jumpTimer <= 0 && d.jumpY === 0) {
              d.jumpY = 58;
              d.jumpTimer = 1.6 + Math.random();
            }
            if (d.jumpY > 0) d.jumpY = Math.max(0, d.jumpY - 95 * dt);
          }

          // 3D Ball Flight Physics
          if (bk.ball) {
            const b = bk.ball;
            b.vx += bk.wind * 75 * dt;
            b.vy -= 520 * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.z += b.vz * dt;
            b.rot += 8 * dt;
            b.trail.push({ x: b.x, y: b.y, z: b.z });
            if (b.trail.length > 16) b.trail.shift();

            // Defender Block Check (Skyhook arcs high over defenders!)
            if (!b.blocked && !b.scored) {
              for (const d of bk.defenders) {
                if (Math.abs(b.z - d.z) < 7 && Math.abs(b.x - d.x) < 26 && b.y < 85 + d.jumpY) {
                  b.blocked = true;
                  b.vz = -Math.abs(b.vz) * 0.45;
                  b.vy = 130;
                  b.vx += (b.x - d.x) * 4;
                  playRimBounce();
                  addShake(8);
                  spawnFloatText(360, 220, 'BLOCKED BY DEFENDER!', '#ef4444', 1.15);
                }
              }
            }

            // Backboard Collision (z = 91)
            if (b.z >= 90 && b.z <= 96 && b.vz > 0 && Math.abs(b.x - bk.hoop.x) < 48 && b.y > bk.hoop.y - 10 && b.y < bk.hoop.y + 68) {
              b.touchedRim = true;
              b.vz = -b.vz * 0.52;
              b.z = 89.5;
              playRimBounce();
            }

            // Rim & Scoring Check around Hoop (x = hoop.x, y = hoop.y, z = 85)
            const dz = b.z - bk.hoop.z;
            const dx = b.x - bk.hoop.x;
            const radialDist = Math.hypot(dx, dz);

            // Rim Ring Collision (radius ~ 24)
            if (Math.abs(b.y - bk.hoop.y) < 12 && radialDist > 16 && radialDist < 30) {
              b.touchedRim = true;
              bk.rimShake = 1;
              b.vy = Math.abs(b.vy) * 0.55 + 60;
              b.vz *= -0.45;
              b.vx *= -0.45;
              playRimBounce();
            }

            // Swish / Bucket Sensor
            if (!b.scored && !b.blocked && b.vy < 0 && Math.abs(b.y - bk.hoop.y) < 16 && radialDist <= 18) {
              b.scored = true;
              bk.netWave = 1;
              const isSwish = !b.touchedRim;
              const spec = SHOT_TYPES[bk.shotType];
              bk.streak += 1;
              const basePts = isSwish ? 3 : 2;
              const pts = basePts + spec.bonus + (bk.streak >= 3 ? 1 : 0);
              bk.score += pts;
              if (bk.score > modeBest.basketball) {
                modeBest.basketball = bk.score;
                saveStats();
              }
              bk.wind = bk.streak >= 2 ? ((Math.random() - 0.5) * Math.min(2.8, 0.8 + bk.streak * 0.25)) : 0;
              playSwish();
              if (isSwish || bk.streak >= 3) {
                spawnConfetti(360, 175, 42);
                addShake(8);
              }
              const tag = isSwish ? `SWISH ${spec.name.toUpperCase()}!` : `${spec.name.toUpperCase()} IN!`;
              spawnFloatText(360, 165, `${tag} +${pts} (${bk.lastShotDistFt}FT)`, isSwish ? '#fde047' : '#86efac', 1.2);
            }

            // Floor bounce & Reset for next shot
            if (b.y <= 14) {
              b.y = 14;
              if (Math.abs(b.vy) > 90) {
                b.vy = Math.abs(b.vy) * 0.52;
                playRimBounce();
              } else {
                if (!b.scored) {
                  bk.misses += 1;
                  bk.streak = 0;
                  bk.wind = 0;
                  playBuzzer();
                  spawnFloatText(360, 220, `MISS! (${bk.misses}/3)`, '#ef4444', 1.2);
                  if (bk.misses >= 3) {
                    bk.ball = null;
                    bk.aimPhase = 'angle';
                    showGameOverModal('3 Misses! Buzzer Sounded', bk.score, modeBest.basketball);
                    return;
                  }
                }
                bk.ball = null;
                bk.aimPhase = 'angle';
                spawnBasketballDefenders();
              }
            }
          }
        }

        // --- FOOTBALL UPDATE ---
        else if (currentMode === 'football') {
          if (fb.tacoSquash > 0) fb.tacoSquash = Math.max(0, fb.tacoSquash - dt * 2);

          if (!fb.kickBall) {
            const meterSpeed = 1.38 + fb.score * 0.14;
            fb.meterPos += fb.meterDir * meterSpeed * dt;
            if (fb.meterPos >= 1) { fb.meterPos = 1; fb.meterDir = -1; }
            if (fb.meterPos <= 0) { fb.meterPos = 0; fb.meterDir = 1; }

            if (fb.score >= 1) {
              const postSpeed = 52 + fb.score * 22;
              fb.postX += fb.postDir * postSpeed * dt;
              if (fb.postX > 125) { fb.postX = 125; fb.postDir = -1; }
              if (fb.postX < -125) { fb.postX = -125; fb.postDir = 1; }
            }
          } else {
            const k = fb.kickBall;
            k.vx += fb.wind * 75 * dt;
            k.vy -= 260 * dt;
            k.x += k.vx * dt;
            k.y += k.vy * dt;
            k.z += k.vz * dt;
            k.spin += 12 * dt;
            k.trail.push({ x: k.x, y: k.y, z: k.z });

            // Crossbar / Upright Depth = 100
            if (k.z >= 100) {
              const made = Math.abs(k.x - fb.postX) <= 54 && k.y >= 68;
              fb.kickBall = null;
              if (made) {
                fb.score += 1;
                const kickedYards = fb.distance;
                fb.distance += 5;
                fb.wind = (Math.random() - 0.5) * Math.min(3.2, 0.7 + fb.score * 0.35);
                if (fb.score > modeBest.football) {
                  modeBest.football = fb.score;
                  saveStats();
                }
                playCheer();
                spawnConfetti(360, 165, 45);
                addShake(9);
                spawnFloatText(360, 185, `IT'S GOOD! ${kickedYards} YARDS!`, '#fde047', 1.3);
              } else {
                fb.misses += 1;
                playBuzzer();
                spawnFloatText(360, 205, `NO GOOD! (${fb.misses}/3)`, '#ef4444', 1.2);
                if (fb.misses >= 3) {
                  showGameOverModal('3 Missed Kicks! Game Over', fb.score, modeBest.football);
                }
              }
            }
          }
        }
      }

      // =========================================================================
      // PROCEDURAL DOODLE CHARACTER HELPERS
      // =========================================================================
      function drawDoodleEyes(x, y, r, lookX, lookY) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(x - r * 1.15, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + r * 1.15, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(x - r * 1.15 + lookX, y + lookY, r * 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + r * 1.15 + lookX, y + lookY, r * 0.48, 0, Math.PI * 2); ctx.fill();
      }

      function drawFoodCharacter(charId, x, y, scale, swingAmt, squash, hasBat) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale * (1 + squash * 0.32), scale * (1 - squash * 0.28));

        // Ground shadow
        ctx.fillStyle = 'rgba(15,23,42,0.22)';
        ctx.beginPath(); ctx.ellipse(0, 62, 26, 7, 0, 0, Math.PI * 2); ctx.fill();

        // Running / Standing Legs
        const legSwing = hasBat ? 0 : Math.sin(worldTime * 18) * 10;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-14, 34); ctx.lineTo(-14 + legSwing, 60);
        ctx.moveTo(14, 34); ctx.lineTo(14 - legSwing, 60);
        ctx.stroke();

        if (charId === 'fries') {
          [-26, -13, 0, 13, 26].forEach((fx, i) => {
            ctx.fillStyle = '#fde047';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.roundRect(fx - 6, -68 - (i % 2) * 8, 12, 45, 4);
            ctx.fill(); ctx.stroke();
          });
          ctx.fillStyle = '#ef4444';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-38, -32); ctx.lineTo(38, -32); ctx.lineTo(28, 38); ctx.lineTo(-28, 38);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.fillRect(-33, -15, 66, 9);
          drawDoodleEyes(0, 6, 8, 2, -1);
          ctx.fillStyle = '#7f1d1d';
          ctx.beginPath(); ctx.arc(0, 20, 8, 0, Math.PI); ctx.fill(); ctx.stroke();
        } else if (charId === 'cupcake') {
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-34, -8); ctx.lineTo(34, -8); ctx.lineTo(26, 38); ctx.lineTo(-26, 38);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#bef264';
          ctx.beginPath();
          ctx.ellipse(0, -12, 38, 20, 0, Math.PI, 0);
          ctx.quadraticCurveTo(20, -2, 0, -8);
          ctx.quadraticCurveTo(-20, -2, -38, -12);
          ctx.fill(); ctx.stroke();
          drawDoodleEyes(0, 10, 8, 2, 0);
          ctx.beginPath(); ctx.arc(0, 22, 6, 0, Math.PI); ctx.stroke();
        } else if (charId === 'icecream') {
          ctx.fillStyle = '#f59e0b';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-30, -10); ctx.lineTo(30, -10); ctx.lineTo(20, 38); ctx.lineTo(-20, 38);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath(); ctx.arc(0, -24, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ec4899';
          ctx.beginPath(); ctx.arc(0, -52, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(4, -74, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          drawDoodleEyes(0, 12, 8, 2, 0);
          ctx.beginPath(); ctx.arc(0, 24, 6, 0, Math.PI); ctx.stroke();
        } else if (charId === 'pizza') {
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(0, -58); ctx.lineTo(38, 34); ctx.lineTo(-38, 34);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#d97706';
          ctx.beginPath(); ctx.roundRect(-40, 28, 80, 12, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#dc2626';
          [[-12, -16], [14, 14], [-18, 16]].forEach(([px, py]) => {
            ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
          });
          drawDoodleEyes(0, 2, 7.5, 2, 0);
          ctx.fillStyle = '#7f1d1d';
          ctx.beginPath(); ctx.arc(0, 15, 7, 0, Math.PI); ctx.fill(); ctx.stroke();
        } else {
          // Hot Dog
          ctx.fillStyle = '#f59e0b';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.roundRect(-24, -46, 48, 84, 24); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#dc2626';
          ctx.beginPath(); ctx.roundRect(-14, -54, 28, 96, 14); ctx.fill(); ctx.stroke();
          drawDoodleEyes(0, -4, 7.5, 2, 0);
        }

        if (hasBat) {
          ctx.save();
          ctx.translate(-30, 8);
          const batAngle = swingAmt > 0 ? (-0.75 + Math.sin(swingAmt * Math.PI) * 2.4) : -0.75;
          ctx.rotate(batAngle);
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.roundRect(-8, -56, 16, 62, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(-6, -4, 12, 10);
          ctx.restore();
        }

        ctx.restore();
      }

      // =========================================================================
      // RENDER SCENES
      // =========================================================================
      function render() {
        const w = canvas.clientWidth || 720;
        const h = canvas.clientHeight || 520;
        ctx.save();

        if (screenShake > 0) {
          ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
        }

        if (currentMode === 'baseball' || currentMode === 'menu') renderBaseballScene(w, h);
        else if (currentMode === 'basketball') renderBasketballScene(w, h);
        else if (currentMode === 'football') renderFootballScene(w, h);

        for (const c of confetti) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.fillStyle = c.color;
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.5;
          ctx.fillRect(-c.size * 0.5, -c.size * 0.5, c.size, c.size * 0.65);
          ctx.strokeRect(-c.size * 0.5, -c.size * 0.5, c.size, c.size * 0.65);
          ctx.restore();
        }

        for (const ft of floatTexts) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, (ft.life / ft.maxLife) * 1.3);
          ctx.font = `900 ${Math.round(22 * ft.scale)}px "Comic Sans MS","Segoe UI",sans-serif`;
          ctx.textAlign = 'center';
          ctx.lineWidth = 6;
          ctx.strokeStyle = '#0f172a';
          ctx.strokeText(ft.text, ft.x, ft.y);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
          ctx.restore();
        }

        ctx.restore();
      }

      function renderBaseballScene(w, h) {
        ctx.fillStyle = '#84cc16';
        ctx.fillRect(0, 0, w, h);

        const wallY = Math.max(95, h * 0.22);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(0, 0, w, wallY);

        // Bleacher & Popcorn Crowd
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.fillRect(0, wallY - 38, w, 38);
        ctx.strokeRect(0, wallY - 38, w, 38);

        for (let sx = 35; sx < w - 20; sx += 54) {
          const bounce = Math.abs(Math.sin(worldTime * 4.5 + sx)) * 5;
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(sx - 12, wallY - 34 - bounce, 24, 24);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(sx - 4, wallY - 34 - bounce, 8, 24);
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(sx, wallY - 38 - bounce, 12, 0, Math.PI * 2); ctx.fill();
        }

        // Center-Field BBQ Grill & Scoreboard
        const cx = w * 0.5;
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(cx, wallY - 46, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 28, wallY - 48, 56, 6);

        const sbW = 240, sbH = 38;
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(cx - sbW * 0.5, wallY - 16, sbW, sbH, 8); ctx.fill();
        for (let o = 0; o < 3; o++) {
          ctx.fillStyle = o < bb.outs ? '#ef4444' : '#334155';
          ctx.beginPath(); ctx.arc(cx - 82 + o * 25, wallY + 3, 8.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#38bdf8';
        ctx.font = '900 21px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(String(bb.runs).padStart(3, '0'), cx + 104, wallY + 11);

        // Distance Markers on Outfield Fence (330 FT | 410 FT | 330 FT)
        ctx.fillStyle = '#15803d';
        ctx.fillRect(0, wallY + 22, w, 18);
        ctx.fillStyle = '#fef08a';
        ctx.font = '900 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('330 FT', cx - Math.min(260, w * 0.35), wallY + 35);
        ctx.fillText('410 FT', cx, wallY + 35);
        ctx.fillText('330 FT', cx + Math.min(260, w * 0.35), wallY + 35);

        // Gingham Diamond Coordinates
        const basePts = [
          { x: cx, y: h - 55 }, // 0: Home Plate
          { x: cx + Math.min(275, w * 0.37), y: h * 0.53 }, // 1: 1st Base
          { x: cx, y: wallY + 60 }, // 2: 2nd Base
          { x: cx - Math.min(275, w * 0.37), y: h * 0.53 } // 3: 3rd Base
        ];

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(basePts[2].x, basePts[2].y);
        ctx.lineTo(basePts[1].x, basePts[1].y);
        ctx.lineTo(basePts[0].x, basePts[0].y);
        ctx.lineTo(basePts[3].x, basePts[3].y);
        ctx.closePath();
        ctx.fillStyle = '#fca5a5';
        ctx.fill();
        ctx.clip();
        ctx.fillStyle = 'rgba(220, 38, 38, 0.32)';
        const step = 28;
        for (let gx = basePts[3].x - 100; gx < basePts[1].x + 100; gx += step * 2) {
          ctx.fillRect(gx, basePts[2].y, step, basePts[0].y - basePts[2].y);
        }
        for (let gy = basePts[2].y; gy < basePts[0].y; gy += step * 2) {
          ctx.fillRect(basePts[3].x, gy, basePts[1].x - basePts[3].x, step);
        }
        ctx.restore();

        // Foul Lines
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(basePts[0].x, basePts[0].y); ctx.lineTo(basePts[3].x - 65, basePts[3].y - 30);
        ctx.moveTo(basePts[0].x, basePts[0].y); ctx.lineTo(basePts[1].x + 65, basePts[1].y - 30);
        ctx.stroke();

        // Bases (1st, 2nd, 3rd)
        [1, 2, 3].forEach((bIdx) => {
          const bp = basePts[bIdx];
          ctx.fillStyle = bb.bases[bIdx - 1] ? '#fde047' : '#ffffff';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(bp.x, bp.y - 11);
          ctx.lineTo(bp.x + 16, bp.y);
          ctx.lineTo(bp.x, bp.y + 11);
          ctx.lineTo(bp.x - 16, bp.y);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        });

        // Home Plate
        const hp = basePts[0];
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(hp.x - 24, hp.y - 12);
        ctx.lineTo(hp.x + 24, hp.y - 12);
        ctx.lineTo(hp.x + 28, hp.y + 6);
        ctx.lineTo(hp.x, hp.y + 20);
        ctx.lineTo(hp.x - 28, hp.y + 6);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Peanut Fielders
        const fielderSpots = [
          { x: basePts[3].x + 35, y: basePts[3].y - 15 },
          { x: cx - 75, y: basePts[2].y + 38 },
          { x: cx + 75, y: basePts[2].y + 38 },
          { x: basePts[1].x - 35, y: basePts[1].y - 15 },
          { x: cx - 140, y: wallY + 48 },
          { x: cx + 140, y: wallY + 48 }
        ];
        fielderSpots.forEach((fp, i) => {
          const hop = Math.abs(Math.sin(worldTime * 3.5 + i)) * 3;
          ctx.save();
          ctx.translate(fp.x, fp.y - hop);
          ctx.fillStyle = '#d97706';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(0, 0, 10, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(0, -10, 9, Math.PI, 0); ctx.fill(); ctx.stroke();
          ctx.fillRect(-12, -11, 24, 3);
          drawDoodleEyes(0, -2, 3, 0, 0);
          ctx.restore();
        });

        // Stationary Base-Runners standing on occupied bases
        if (bb.phase !== 'hit') {
          [0, 1, 2].forEach((bIdx) => {
            if (bb.bases[bIdx]) {
              const bp = basePts[bIdx + 1];
              drawFoodCharacter(bb.bases[bIdx], bp.x, bp.y - 26, 0.62, 0, 0, false);
            }
          });
        } else {
          // Animated Base-Runners sprinting base-to-base (including full Home Run lap!)
          for (const r of bb.activeRunners) {
            const fromPt = basePts[r.currentBase % 4];
            const toPt = basePts[(r.currentBase + 1) % 4];
            const t = r.progress;
            const rx = r.currentBase >= r.targetBase ? fromPt.x : fromPt.x + (toPt.x - fromPt.x) * t;
            const ry = r.currentBase >= r.targetBase ? fromPt.y : fromPt.y + (toPt.y - fromPt.y) * t - Math.abs(Math.sin(worldTime * 22)) * 8;
            if (r.targetBase < 4 || r.currentBase < 4) {
              drawFoodCharacter(r.charId, rx, ry - 26, 0.65, 0, 0, false);
            }
          }
        }

        // Peanut Pitcher
        const moundX = cx, moundY = (basePts[2].y + hp.y) * 0.45;
        ctx.fillStyle = '#d6d3d1';
        ctx.beginPath(); ctx.ellipse(moundX, moundY + 22, 26, 9, 0, 0, Math.PI * 2); ctx.fill();

        ctx.save();
        ctx.translate(moundX, moundY);
        ctx.scale(1 + bb.pitcherSquash * 0.3, 1 - bb.pitcherSquash * 0.25);
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = bb.pitchType === 'fireball' ? '#16a34a' : '#ffffff';
        ctx.beginPath(); ctx.arc(0, -15, 13, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillRect(-16, -16, 32, 4);
        drawDoodleEyes(0, -4, 4, 0, 1);
        ctx.restore();

        // 3D Pitched Ball
        if (bb.phase === 'pitch') {
          const p = bb.pitch;
          const depth = Math.max(0, Math.min(1, 1 - p.z / 60.5));
          const sx = cx + p.x * (12 + depth * 16);
          const sy = moundY + (hp.y - 12 - moundY) * depth - (p.y - 3) * 4;
          const sr = 5.5 + depth * 11;

          // Ground Shadow
          ctx.fillStyle = 'rgba(15,23,42,0.25)';
          ctx.beginPath(); ctx.ellipse(sx, sy + (p.y * 4), sr * 0.85, sr * 0.4, 0, 0, Math.PI * 2); ctx.fill();

          ctx.strokeStyle = bb.pitchType === 'fireball' ? 'rgba(239,68,68,0.68)' : 'rgba(255,255,255,0.65)';
          ctx.lineWidth = sr * 1.3;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(moundX, moundY); ctx.lineTo(sx, sy); ctx.stroke();

          ctx.fillStyle = bb.pitchType === 'fireball' ? '#f97316' : '#ffffff';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // 3D Batted Ball + Ground Shadow + Trail
        if (bb.phase === 'hit' && bb.batted) {
          const b = bb.batted;
          const distNorm = Math.min(1.25, b.z / 410);
          const groundY = hp.y - distNorm * (hp.y - (wallY + 32));
          const spread = 1 - distNorm * 0.45;
          const sx = hp.x + b.x * 1.45 * spread;
          const sy = groundY - b.y * 1.55;
          const sr = Math.max(4.5, 10 - distNorm * 5);

          // Ground Shadow
          ctx.fillStyle = 'rgba(15,23,42,0.28)';
          ctx.beginPath(); ctx.ellipse(sx, groundY, sr * 1.1, sr * 0.45, 0, 0, Math.PI * 2); ctx.fill();

          // Trail
          if (b.trail.length > 1) {
            ctx.strokeStyle = b.isHR ? 'rgba(253, 224, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)';
            ctx.lineWidth = sr * 1.1;
            ctx.beginPath();
            b.trail.forEach((pt, idx) => {
              const dn = Math.min(1.25, pt.z / 410);
              const gy = hp.y - dn * (hp.y - (wallY + 32));
              const px = hp.x + pt.x * 1.45 * (1 - dn * 0.45);
              const py = gy - pt.y * 1.55;
              if (idx === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.stroke();
          }

          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Batter in Left Batter's Box
        const currentBatter = BATTER_ROSTER[bb.batterIdx];
        drawFoodCharacter(currentBatter.id, hp.x - 75, hp.y - 52, 1.32, bb.swingAnim, bb.batterSquash, true);

        // Last Hit Distance Pill HUD (Bottom Right)
        if (bb.lastDistFt > 0) {
          ctx.fillStyle = 'rgba(15,23,42,0.86)';
          ctx.beginPath(); ctx.roundRect(w - 235, h - 46, 220, 34, 10); ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.font = '900 13px "Comic Sans MS",sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`LAST: ${bb.lastCall} ${bb.lastDistFt} FT`, w - 125, h - 24);
        }

        // Strike Dots
        for (let s = 0; s < 3; s++) {
          ctx.fillStyle = s < bb.strikes ? '#facc15' : 'rgba(15,23,42,0.35)';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(24 + s * 20, h - 22, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }

      // =========================================================================
      // 3D COURT PERSPECTIVE PROJECTION FOR BASKETBALL
      // =========================================================================
      function projectCourt3D(w, h, x3, y3, z3) {
        // z3: 0 = player baseline, 100 = backboard wall
        const cx = w * 0.5;
        const nearY = h - 68;
        const farY = h * 0.44;
        const t = Math.max(0, Math.min(1.1, z3 / 100));
        const persp = 1 - t * 0.46; // Perspective foreshortening
        const screenX = cx + x3 * 1.85 * persp;
        const floorY = nearY - (nearY - farY) * t;
        const screenY = floorY - y3 * persp * 1.15;
        return { x: screenX, y: screenY, floorY, scale: persp };
      }

      function renderBasketballScene(w, h) {
        // Arena Wall & Hardwood Court in 3D Perspective
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(0, 0, w, h * 0.44);

        const nearY = h - 68;
        const farY = h * 0.44;
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(0, farY, w, h - farY);

        // 3D Key / Paint Trapezoid & 3-Point Arc
        const pFL = projectCourt3D(w, h, -95, 0, 100);
        const pFR = projectCourt3D(w, h, 95, 0, 100);
        const pNL = projectCourt3D(w, h, -95, 0, 28);
        const pNR = projectCourt3D(w, h, 95, 0, 28);

        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(pFL.x, pFL.floorY);
        ctx.lineTo(pFR.x, pFR.floorY);
        ctx.lineTo(pNR.x, pNR.floorY);
        ctx.lineTo(pNL.x, pNL.floorY);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // 3-Point Arc on Court
        ctx.beginPath();
        ctx.ellipse(w * 0.5, farY + 12, Math.min(275, w * 0.38), (nearY - farY) * 0.72, 0, 0, Math.PI);
        ctx.stroke();

        // Score & Shot Info HUD
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(14, 12, 275, 42, 12); ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.font = '900 17px "Comic Sans MS",sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`PTS: ${bk.score}`, 24, 39);
        ctx.fillStyle = '#fca5a5';
        ctx.fillText(`MISS: ${bk.misses}/3`, 112, 39);
        ctx.fillStyle = '#86efac';
        ctx.fillText(`🔥x${bk.streak}`, 215, 39);

        if (Math.abs(bk.wind) > 0.05) {
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 14px "Comic Sans MS",sans-serif';
          ctx.fillText(`💨 WIND: ${bk.wind > 0 ? '→' : '←'} ${Math.abs(bk.wind).toFixed(1)}`, 18, 72);
        }

        // Backboard & Hoop at z=85..92
        const shakeX = bk.rimShake > 0 ? Math.sin(worldTime * 55) * 4 : 0;
        const rimProj = projectCourt3D(w, h, bk.hoop.x + shakeX, bk.hoop.y, bk.hoop.z);
        const baseProj = projectCourt3D(w, h, bk.hoop.x, 0, 96);

        // Stanchion Pole
        ctx.fillStyle = '#475569';
        ctx.fillRect(baseProj.x - 7, rimProj.y - 45, 14, baseProj.floorY - (rimProj.y - 45));

        // Glass Backboard
        const bw = 96 * rimProj.scale, bh = 62 * rimProj.scale;
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.roundRect(rimProj.x - bw * 0.5, rimProj.y - bh * 0.78, bw, bh, 6); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(rimProj.x - bw * 0.22, rimProj.y - bh * 0.42, bw * 0.44, bh * 0.36);

        // Net
        const rRx = 26 * rimProj.scale, rRy = 9 * rimProj.scale;
        const sway = bk.netWave * Math.sin(worldTime * 20) * 7;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(rimProj.x - rRx, rimProj.y); ctx.lineTo(rimProj.x - rRx * 0.65 + sway, rimProj.y + 34 * rimProj.scale);
        ctx.moveTo(rimProj.x + rRx, rimProj.y); ctx.lineTo(rimProj.x + rRx * 0.65 + sway, rimProj.y + 34 * rimProj.scale);
        ctx.moveTo(rimProj.x, rimProj.y + rRy); ctx.lineTo(rimProj.x + sway, rimProj.y + 34 * rimProj.scale);
        ctx.stroke();

        // Orange Rim Ellipse
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(rimProj.x, rimProj.y, rRx, rRy, 0, 0, Math.PI * 2); ctx.stroke();

        // Defenders in 3D Depth
        for (const d of bk.defenders) {
          const dp = projectCourt3D(w, h, d.x, d.jumpY, d.z);
          ctx.save();
          ctx.translate(dp.x, dp.y);
          ctx.scale(dp.scale * 1.15, dp.scale * 1.15);
          // Shadow
          ctx.fillStyle = 'rgba(15,23,42,0.25)';
          ctx.beginPath(); ctx.ellipse(0, d.jumpY * 0.8 + 4, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
          // Defender Body (Broccoli / Eggplant)
          ctx.fillStyle = d.label === '🥦' ? '#16a34a' : '#7e22ce';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.roundRect(-22, -62, 44, 58, 16); ctx.fill(); ctx.stroke();
          // Raised Blocking Arms
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(-20, -45); ctx.lineTo(-34, -84);
          ctx.moveTo(20, -45); ctx.lineTo(34, -84);
          ctx.stroke();
          drawDoodleEyes(0, -42, 6.5, 0, 1);
          ctx.restore();
        }

        // 3D Aiming Arc Preview (Visible before ball is shot!)
        if (bk.aimPhase !== 'flight' && !gameOver) {
          const spec = SHOT_TYPES[bk.shotType];
          const normAim = (bk.aimAngle + 0.925) / 0.425;
          const vz = 62 + bk.power * 52;
          const flightTime = 85 / vz;
          const targetY = bk.hoop.y + 12;
          const startY = 82;
          const vy = (targetY - startY + 0.5 * 520 * flightTime * flightTime) / flightTime + spec.arcBoost * 0.35;
          const vx = normAim * 165;

          for (let i = 1; i <= 10; i++) {
            const t = (i / 10) * flightTime;
            const px3 = vx * t + 0.5 * bk.wind * 75 * t * t;
            const py3 = startY + vy * t - 0.5 * 520 * t * t;
            const pz3 = 6 + vz * t;
            const proj = projectCourt3D(w, h, px3, py3, pz3);
            ctx.fillStyle = bk.aimPhase === 'power' ? '#fde047' : '#ffffff';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(proj.x, proj.y, Math.max(3, 6.5 * proj.scale), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }

          // Power Gauge next to Avocado
          if (bk.aimPhase === 'power') {
            const gx = w * 0.5 + 68, gy = nearY - 95;
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(gx, gy, 18, 95, 9); ctx.fill();
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(gx + 3, gy + 24, 12, 26); // Sweet zone
            const fillH = bk.power * 89;
            ctx.fillStyle = '#fde047';
            ctx.fillRect(gx + 4, gy + 92 - fillH, 10, fillH);
          }
        }

        // Cute Avocado Shooter (Foreground Bottom-Center so you see full 3D court!)
        const pProj = projectCourt3D(w, h, bk.playerOffsetX, bk.playerJumpY, 4);
        ctx.save();
        ctx.translate(pProj.x, pProj.y - 38);
        ctx.scale(1 + bk.playerSquash * 0.25, 1 - bk.playerSquash * 0.25);
        ctx.fillStyle = 'rgba(15,23,42,0.28)';
        ctx.beginPath(); ctx.ellipse(0, 44 + bk.playerJumpY, 32, 9, 0, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-14, 24); ctx.lineTo(-14, 46);
        ctx.moveTo(14, 24); ctx.lineTo(14, 46);
        ctx.stroke();
        ctx.fillStyle = '#4d7c0f';
        ctx.beginPath(); ctx.ellipse(0, -6, 30, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#bef264';
        ctx.beginPath(); ctx.ellipse(0, -4, 22, 31, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.arc(0, 8, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        drawDoodleEyes(0, -18, 6.5, 0, -2);
        ctx.restore();

        // 3D Basketball (Always clearly visible with shadow + trail!)
        const b3 = bk.ball || { x: bk.playerOffsetX + 26, y: 74 + bk.playerJumpY, z: 6, rot: 0, trail: [] };
        const bProj = projectCourt3D(w, h, b3.x, b3.y, b3.z);
        const br = Math.max(7, 17 * bProj.scale);

        // Floor Shadow
        ctx.fillStyle = 'rgba(15,23,42,0.32)';
        ctx.beginPath(); ctx.ellipse(bProj.x, bProj.floorY, br * 1.1, br * 0.45, 0, 0, Math.PI * 2); ctx.fill();

        // Ball Trail
        if (b3.trail && b3.trail.length > 1) {
          ctx.strokeStyle = bk.streak >= 3 ? 'rgba(239,68,68,0.65)' : 'rgba(255,255,255,0.6)';
          ctx.lineWidth = br * 1.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          b3.trail.forEach((pt, i) => {
            const tp = projectCourt3D(w, h, pt.x, pt.y, pt.z);
            if (i === 0) ctx.moveTo(tp.x, tp.y);
            else ctx.lineTo(tp.x, tp.y);
          });
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(bProj.x, bProj.y);
        ctx.rotate(b3.rot || 0);
        if (bk.streak >= 3) {
          ctx.fillStyle = 'rgba(239,68,68,0.45)';
          ctx.beginPath(); ctx.arc(0, 0, br * 1.45, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(0, 0, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-br, 0); ctx.lineTo(br, 0); ctx.stroke();
        ctx.restore();
      }

      // =========================================================================
      // 3D FIELD GOAL PERSPECTIVE RENDERING
      // =========================================================================
      function renderFootballScene(w, h) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(0, 0, w, h * 0.42);
        const fieldY = h * 0.42;
        for (let s = 0; s < 6; s++) {
          ctx.fillStyle = s % 2 === 0 ? '#22c55e' : '#16a34a';
          const sy = fieldY + (h - fieldY) * (s / 6);
          ctx.fillRect(0, sy, w, (h - fieldY) / 6 + 2);
        }

        // HUD Pill + Wind Indicator
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(14, 12, 290, 42, 12); ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.font = '900 17px "Comic Sans MS",sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`FG: ${fb.score} (${fb.distance}YD)`, 24, 39);
        ctx.fillStyle = '#fca5a5';
        ctx.fillText(`MISS: ${fb.misses}/3`, 188, 39);

        if (Math.abs(fb.wind) > 0.05) {
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 14px "Comic Sans MS",sans-serif';
          ctx.fillText(`💨 WIND: ${fb.wind > 0 ? '→' : '←'} ${Math.abs(fb.wind).toFixed(1)} MPH`, 18, 72);
        }

        // Yellow Goalposts at z = 100
        const postProj = projectCourt3D(w, h, fb.postX, 0, 100);
        const gx = postProj.x, gy = postProj.floorY;
        const sc = postProj.scale * 1.35;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(gx, gy); ctx.lineTo(gx, gy - 48 * sc);
        ctx.moveTo(gx - 58 * sc, gy - 48 * sc); ctx.lineTo(gx + 58 * sc, gy - 48 * sc);
        ctx.moveTo(gx - 58 * sc, gy - 48 * sc); ctx.lineTo(gx - 58 * sc, gy - 145 * sc);
        ctx.moveTo(gx + 58 * sc, gy - 48 * sc); ctx.lineTo(gx + 58 * sc, gy - 145 * sc);
        ctx.stroke();

        // Accuracy Sweet-Spot Meter
        const mw = 270, mh = 22;
        const mx = w * 0.5 - mw * 0.5, my = h - 38;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 11); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(w * 0.5 - 32, my + 2, 64, mh - 4);
        const needleX = mx + fb.meterPos * mw;
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.roundRect(needleX - 6, my - 5, 12, mh + 10, 4); ctx.fill(); ctx.stroke();

        // Taco Kicker
        ctx.save();
        ctx.translate(w * 0.5 - 56, h - 102);
        ctx.scale(1 + fb.tacoSquash * 0.25, 1 - fb.tacoSquash * 0.25);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-14, 24); ctx.lineTo(-14, 48);
        ctx.moveTo(14, 24); ctx.lineTo(14, 48);
        ctx.stroke();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.arc(0, -18, 34, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(0, 22, 42, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        drawDoodleEyes(0, 4, 7, 2, -1);
        ctx.restore();

        // 3D Football in Flight + Ground Shadow + Trail
        const k3 = fb.kickBall || { x: 0, y: 12, z: 0, spin: 0.2, trail: [] };
        const kp = projectCourt3D(w, h, k3.x, k3.y, k3.z);
        const fr = Math.max(6, 16 * kp.scale);

        ctx.fillStyle = 'rgba(15,23,42,0.3)';
        ctx.beginPath(); ctx.ellipse(kp.x, kp.floorY, fr * 1.1, fr * 0.45, 0, 0, Math.PI * 2); ctx.fill();

        if (k3.trail && k3.trail.length > 1) {
          ctx.strokeStyle = 'rgba(255,255,255,0.65)';
          ctx.lineWidth = fr;
          ctx.beginPath();
          k3.trail.forEach((pt, i) => {
            const tp = projectCourt3D(w, h, pt.x, pt.y, pt.z);
            if (i === 0) ctx.moveTo(tp.x, tp.y);
            else ctx.lineTo(tp.x, tp.y);
          });
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(kp.x, kp.y);
        ctx.rotate(k3.spin);
        ctx.fillStyle = '#78350f';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 0, fr * 0.72, fr * 1.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(0, -fr * 0.45); ctx.lineTo(0, fr * 0.45); ctx.stroke();
        ctx.restore();
      }

      let last = performance.now();
      let raf = 0;
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        update(dt);
        render();
        timeEl.textContent = `⏱ ${fmtTime(totalPlaytime)}`;
        raf = requestAnimationFrame(loop);
      }

      showMainMenu();
      raf = requestAnimationFrame(loop);

      return () => {
        saveStats();
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener('resize', resize);
        document.removeEventListener('fullscreenchange', resize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('beforeunload', saveStats);
        canvas.removeEventListener('pointerdown', onPointerDown);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
      };
    }
  });
})();
