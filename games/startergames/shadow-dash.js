(function () {
  function createShadowDashIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const skyGrad = ctx.createLinearGradient(0, 0, 512, 512);
    skyGrad.addColorStop(0, '#070510');
    skyGrad.addColorStop(0.55, '#190b28');
    skyGrad.addColorStop(1, '#3b0719');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 512, 512);

    const moonX = 264, moonY = 224;
    const halo = ctx.createRadialGradient(moonX, moonY, 55, moonX, moonY, 220);
    halo.addColorStop(0, 'rgba(244, 63, 94, 0.8)');
    halo.addColorStop(0.45, 'rgba(225, 29, 72, 0.3)');
    halo.addColorStop(1, 'rgba(225, 29, 72, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 220, 0, Math.PI * 2);
    ctx.fill();

    const moonGrad = ctx.createRadialGradient(moonX - 28, moonY - 28, 15, moonX, moonY, 134);
    moonGrad.addColorStop(0, '#ffe4e6');
    moonGrad.addColorStop(0.32, '#fb7185');
    moonGrad.addColorStop(0.75, '#e11d48');
    moonGrad.addColorStop(1, '#881337');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 134, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(13, 7, 24, 0.38)';
    ctx.beginPath();
    ctx.arc(moonX + 36, moonY - 16, 118, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#090612';
    ctx.fillRect(0, 418, 512, 94);
    ctx.fillRect(42, 364, 124, 58);
    ctx.fillRect(354, 346, 116, 74);

    function drawPagodaRoof(cx, y, w, h) {
      ctx.fillStyle = '#0c0818';
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.5, y);
      ctx.quadraticCurveTo(cx - w * 0.22, y - h * 0.2, cx, y - h);
      ctx.quadraticCurveTo(cx + w * 0.22, y - h * 0.2, cx + w * 0.5, y);
      ctx.quadraticCurveTo(cx, y - h * 0.22, cx - w * 0.5, y);
      ctx.closePath();
      ctx.fill();
    }
    drawPagodaRoof(104, 370, 180, 36);
    drawPagodaRoof(412, 352, 172, 38);
    drawPagodaRoof(412, 316, 130, 30);

    function drawOrb(ox, oy, r, innerCol, outerCol) {
      const g = ctx.createRadialGradient(ox, oy, 2, ox, oy, r * 2.2);
      g.addColorStop(0, innerCol);
      g.addColorStop(0.45, outerCol);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, r * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ox, oy, r * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }
    drawOrb(418, 114, 21, '#f5d0fe', 'rgba(217, 70, 239, 0.88)');
    drawOrb(94, 376, 20, '#fef9c3', 'rgba(250, 204, 21, 0.9)');

    ctx.save();
    const slashGrad = ctx.createLinearGradient(52, 362, 466, 144);
    slashGrad.addColorStop(0, 'rgba(225, 29, 72, 0)');
    slashGrad.addColorStop(0.35, 'rgba(251, 113, 133, 0.88)');
    slashGrad.addColorStop(0.75, '#fde047');
    slashGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = slashGrad;
    ctx.beginPath();
    ctx.moveTo(52, 362);
    ctx.quadraticCurveTo(256, 250, 468, 142);
    ctx.quadraticCurveTo(274, 282, 52, 362);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(106, 336);
    ctx.quadraticCurveTo(274, 248, 460, 148);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(256, 232);
    ctx.rotate(-0.34);

    ctx.fillStyle = '#090612';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-18, -10);
    ctx.quadraticCurveTo(-96, -24, -158, 18);
    ctx.quadraticCurveTo(-110, 42, -24, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const hairGrad = ctx.createLinearGradient(-4, -34, -118, -58);
    hairGrad.addColorStop(0, '#ffffff');
    hairGrad.addColorStop(0.65, '#f1f5f9');
    hairGrad.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = hairGrad;
    ctx.beginPath();
    ctx.moveTo(2, -30);
    ctx.quadraticCurveTo(-52, -62, -118, -42);
    ctx.quadraticCurveTo(-78, -28, -104, -18);
    ctx.quadraticCurveTo(-48, -26, 0, -18);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.ellipse(8, -8, 24, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -4);
    ctx.lineTo(22, -2);
    ctx.lineTo(14, 34);
    ctx.lineTo(-22, 32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(2, 4);
    ctx.quadraticCurveTo(14, 10, 4, 18);
    ctx.quadraticCurveTo(-4, 24, 8, 28);
    ctx.stroke();

    ctx.fillStyle = '#090612';
    ctx.beginPath();
    ctx.moveTo(10, 26);
    ctx.lineTo(54, 46);
    ctx.lineTo(18, 62);
    ctx.lineTo(2, 44);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-16, 26);
    ctx.lineTo(-68, 66);
    ctx.lineTo(-56, 76);
    ctx.lineTo(-4, 38);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#090612';
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(16, -24, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(29, -26, 6, 2.6, -0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(-52, -24);
    ctx.stroke();

    const bladeGrad = ctx.createLinearGradient(-56, -24, -172, -16);
    bladeGrad.addColorStop(0, '#cbd5e1');
    bladeGrad.addColorStop(0.55, '#ffffff');
    bladeGrad.addColorStop(1, '#fde047');
    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.moveTo(-56, -28);
    ctx.lineTo(-174, -14);
    ctx.lineTo(-162, -6);
    ctx.lineTo(-56, -20);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#facc15';
    ctx.fillRect(-58, -33, 6, 18);
    ctx.restore();

    for (const [ex, ey, er, ecol] of [[196, 168, 5, '#fde047'], [348, 152, 6, '#ffffff'], [386, 216, 4.5, '#fb7185'], [152, 314, 4, '#f5d0fe'], [310, 104, 4.5, '#fde047']]) {
      ctx.fillStyle = ecol;
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fill();
    }

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'shadow-dash',
    title: 'Shadow Dash',
    description: 'Hold to slow time and aim your katana dash through Spirit Orbs & Paper Lanterns while dodging Oni Drones and Whirling Shurikens!',
    category: 'Action',
    icon: createShadowDashIcon(),
    bannerGradient: 'linear-gradient(135deg, #9333ea 0%, #e11d48 100%)',
    controls: [
      'Hold Click / Spacebar — Bullet-Time Katana Aim',
      'Release — Shadow Dash Slash',
      'P Key — Pause / Resume (Meditate)',
      'M Key — Mute / Unmute',
      'R Key — Restart',
      'F Key — Fullscreen'
    ],
    start: function (container) {
      'use strict';
      const HIGHSCORE_KEY = 'shadow-dash_highscore';
      const LEGACY_KEY = 'nexus_shadow_dash_highscore_v2';
      const PLAYTIME_KEY = 'shadow-dash_playtime';

      let highScore = 0, totalPlaytime = 0;
      try {
        highScore = Math.max(
          parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0,
          parseInt(localStorage.getItem(LEGACY_KEY) || '0', 10) || 0
        );
        localStorage.setItem(HIGHSCORE_KEY, String(highScore));
        totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      } catch (e) {}

      let audioCtx = null, muted = false;
      function tone(f1, f2, dur, type, vol) {
        if (muted) return;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = type || 'triangle';
          o.frequency.setValueAtTime(f1, t);
          o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
          g.gain.setValueAtTime(vol || 0.08, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + dur);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(t); o.stop(t + dur);
        } catch (e) {}
      }

      const fmtTime = (sec) => `${Math.floor(sec / 60)}m ${String(Math.floor(sec % 60)).padStart(2, '0')}s`;

      container.innerHTML = '';
      const root = document.createElement('div');
      root.style.cssText = 'position:relative;width:100%;height:100%;min-height:480px;background:#06040d;color:#fdf2f8;font-family:"Segoe UI",system-ui,sans-serif;overflow:hidden;user-select:none;';
      container.appendChild(root);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:crosshair;';
      root.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // Modern Feudal Glassmorphic HUD
      const hudTop = document.createElement('div');
      hudTop.style.cssText = 'position:absolute;top:14px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;z-index:4;';
      hudTop.innerHTML = `
        <div style="background:linear-gradient(135deg,rgba(15,10,28,0.82),rgba(36,11,32,0.72));backdrop-filter:blur(8px);border:1px solid rgba(251,113,133,0.35);border-left:4px solid #e11d48;border-radius:12px;padding:8px 14px;box-shadow:0 8px 24px rgba(0,0,0,0.5);">
          <div style="display:flex;align-items:baseline;gap:10px;">
            <span id="sd-score" style="font-size:28px;font-weight:900;letter-spacing:-0.5px;color:#fff;text-shadow:0 0 14px rgba(244,63,94,0.85);">0</span>
            <span style="font-size:11px;font-weight:700;letter-spacing:1px;color:#fda4af;text-transform:uppercase;">BEST <span id="sd-best" style="color:#fde047;">${highScore}</span></span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
            <span id="sd-combo-badge" style="display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;background:rgba(225,29,72,0.35);border:1px solid #fb7185;font-size:11px;font-weight:800;color:#ffe4e6;">⚔ CHAIN ×<span id="sd-combo">1</span></span>
            <span style="display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.3);font-size:11px;font-weight:700;color:#e2e8f0;">⏱ <span id="sd-time">${fmtTime(totalPlaytime)}</span></span>
            <span id="sd-stance" style="display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:rgba(250,204,21,0.18);border:1px solid rgba(250,204,21,0.45);font-size:10px;font-weight:800;color:#fef08a;text-transform:uppercase;">READY</span>
          </div>
        </div>
        <div id="sd-actions" style="display:flex;gap:8px;pointer-events:auto;"></div>
      `;
      root.appendChild(hudTop);

      const actionsBox = hudTop.querySelector('#sd-actions');
      let muteBtnRef = null;
      [
        { sym: '⏸', title: 'Pause / Meditate [P]' },
        { sym: '🔊', title: 'Mute / Unmute [M]' },
        { sym: '↻', title: 'Restart [R]' },
        { sym: '⛶', title: 'Fullscreen [F]' }
      ].forEach((item, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = item.sym;
        b.title = item.title;
        b.style.cssText = 'width:36px;height:36px;border-radius:10px;background:rgba(15,10,28,0.82);backdrop-filter:blur(6px);color:#ffe4e6;border:1px solid rgba(251,113,133,0.45);font-size:15px;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.4);transition:transform 0.12s,border-color 0.12s;';
        b.onmouseenter = () => { b.style.borderColor = '#fde047'; b.style.transform = 'translateY(-1px)'; };
        b.onmouseleave = () => { b.style.borderColor = 'rgba(251,113,133,0.45)'; b.style.transform = 'none'; };
        if (idx === 0) b.onclick = () => {
          if (state === 'playing') { state = 'pause'; showModal('pause'); }
          else if (state === 'pause') { overlay.style.display = 'none'; state = 'playing'; }
        };
        if (idx === 1) {
          muteBtnRef = b;
          b.onclick = () => { muted = !muted; b.textContent = muted ? '🔇' : '🔊'; };
        }
        if (idx === 2) b.onclick = () => { overlay.style.display = 'none'; reset(); state = 'playing'; };
        if (idx === 3) b.onclick = () => {
          if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
        };
        actionsBox.appendChild(b);
      });

      const hudBottom = document.createElement('div');
      hudBottom.style.cssText = 'position:absolute;bottom:12px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:4;font-size:11px;';
      hudBottom.innerHTML = `
        <div style="background:rgba(9,7,18,0.76);backdrop-filter:blur(6px);padding:6px 12px;border-radius:8px;border:1px solid rgba(251,113,133,0.28);color:#fce7f3;">
          <strong style="color:#fde047;">Hold Click / Space:</strong> Bullet-Time Aim &nbsp;•&nbsp; <strong style="color:#fb7185;">Release:</strong> Katana Slash &nbsp;•&nbsp; <strong>[P]</strong> Pause &nbsp;•&nbsp; <strong>[R]</strong> Reset
        </div>
        <div style="display:flex;gap:10px;background:rgba(9,7,18,0.76);backdrop-filter:blur(6px);padding:6px 12px;border-radius:8px;border:1px solid rgba(251,113,133,0.28);color:#e2e8f0;">
          <span>🟣 Spirit Orb (+40×)</span>
          <span>🏮 Paper Lantern (+90×)</span>
          <span style="color:#fca5a5;">👹 Oni / Shuriken (Fatal)</span>
        </div>
      `;
      root.appendChild(hudBottom);

      // Loading Screen + Modal Overlay
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, rgba(36,11,36,0.94), rgba(6,4,13,0.97));backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px;z-index:10;';
      root.appendChild(overlay);

      const modal = document.createElement('div');
      modal.style.cssText = 'max-width:480px;width:100%;background:linear-gradient(160deg,#160e26,#0d0817);border:1.5px solid rgba(244,63,94,0.65);border-radius:18px;padding:24px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.75), 0 0 30px rgba(225,29,72,0.2);';
      overlay.appendChild(modal);

      const scoreEl = hudTop.querySelector('#sd-score');
      const bestEl = hudTop.querySelector('#sd-best');
      const comboEl = hudTop.querySelector('#sd-combo');
      const timeEl = hudTop.querySelector('#sd-time');
      const stanceEl = hudTop.querySelector('#sd-stance');

      let state = 'loading';
      let loadProgress = 0;
      let score = 0, combo = 0, aimingSlowMo = false;
      let ninja = {
        x: 140, y: 180, vx: 0, vy: 0, r: 15,
        dashReady: true, dashTime: 0, dashAngle: 0,
        animState: 'idle', animTimer: 0, deathSpin: 0, facing: 1
      };
      let pointer = { x: 260, y: 140 };
      let targets = [], slashTrails = [], particles = [], callouts = [], petals = [];
      let nextX = 240, playtimeSaveAcc = 0, worldTime = 0, hitStop = 0;

      // Ambient Sakura Petals
      for (let i = 0; i < 26; i++) {
        petals.push({
          x: Math.random() * 900,
          y: Math.random() * 500,
          vx: -25 - Math.random() * 35,
          vy: 14 + Math.random() * 22,
          size: 2.5 + Math.random() * 3,
          phase: Math.random() * Math.PI * 2
        });
      }

      function saveProgress() {
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(highScore));
          localStorage.setItem(LEGACY_KEY, String(highScore));
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
        } catch (e) {}
      }

      function showLoadingScreen() {
        modal.innerHTML = `
          <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#fb7185;font-weight:800;margin-bottom:6px;">Shadow Shinobi Chronicles</div>
          <h1 style="margin:0 0 6px;font-size:32px;font-weight:900;background:linear-gradient(90deg,#fff,#fda4af,#fde047);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">SHADOW DASH</h1>
          <p id="sd-load-tip" style="margin:0 0 18px;font-size:12px;color:#cbd5e1;">Sharpening Silver Dragon Katana...</p>
          <div style="width:100%;height:10px;background:#07050f;border-radius:999px;border:1px solid rgba(251,113,133,0.4);overflow:hidden;margin-bottom:10px;">
            <div id="sd-load-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#9333ea,#e11d48,#fde047);border-radius:999px;transition:width 0.08s linear;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#fda4af;font-weight:700;">
            <span>Edo Rooftop Sector</span>
            <span id="sd-load-pct">0%</span>
          </div>
        `;
        overlay.style.display = 'flex';
      }

      function spawnCluster() {
        const h = canvas.clientHeight || 420;
        const y = 78 + Math.random() * (h - 175);
        const isLantern = Math.random() < 0.28;
        targets.push({
          x: nextX,
          y,
          baseY: y,
          r: isLantern ? 21 : 17,
          type: isLantern ? 'lantern' : 'orb',
          hit: false,
          phase: Math.random() * Math.PI * 2
        });

        // Ninja-themed lethal obstacles: Oni Guard Drones & Spinning Giant Shurikens
        if (score > 80 || Math.random() < 0.52) {
          const isShuriken = Math.random() < 0.5;
          const obsY = Math.max(68, Math.min(h - 95, y + (Math.random() > 0.5 ? 86 : -86)));
          targets.push({
            x: nextX + 74,
            y: obsY,
            baseY: obsY,
            r: isShuriken ? 17 : 18,
            type: isShuriken ? 'shuriken' : 'oni',
            hit: false,
            phase: Math.random() * Math.PI * 2
          });
        }
        nextX += 152 + Math.random() * 48;
      }

      function reset() {
        const h = canvas.clientHeight || 420;
        score = 0; combo = 0; aimingSlowMo = false; hitStop = 0;
        ninja = {
          x: 130, y: h * 0.42, vx: 135, vy: -190, r: 15,
          dashReady: true, dashTime: 0, dashAngle: -0.2,
          animState: 'air', animTimer: 0, deathSpin: 0, facing: 1
        };
        targets = []; slashTrails = []; particles = []; callouts = [];
        nextX = 245;
        for (let i = 0; i < 10; i++) spawnCluster();
      }

      function showModal(mode) {
        if (mode === 'gameover') {
          saveProgress();
          modal.innerHTML = `
            <div style="font-size:11px;letter-spacing:2px;color:#f43f5e;font-weight:800;text-transform:uppercase;">Defeated in the Night</div>
            <h2 style="margin:4px 0 12px;font-size:26px;color:#fff;">Fallen From the Eaves</h2>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
              <div style="background:#090612;border:1px solid rgba(251,113,133,0.3);border-radius:10px;padding:10px;">
                <div style="font-size:11px;color:#fda4af;">FINAL SCORE</div>
                <div style="font-size:24px;font-weight:900;color:#fff;">${score}</div>
              </div>
              <div style="background:#090612;border:1px solid rgba(250,204,21,0.35);border-radius:10px;padding:10px;">
                <div style="font-size:11px;color:#fde047;">ALL-TIME BEST</div>
                <div style="font-size:24px;font-weight:900;color:#fde047;">${highScore}</div>
              </div>
            </div>
            <button id="sd-go" style="width:100%;padding:12px 24px;border:none;border-radius:12px;background:linear-gradient(90deg,#e11d48,#be123c);color:#fff;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 6px 20px rgba(225,29,72,0.45);">Strike Again [R]</button>
          `;
        } else if (mode === 'pause') {
          modal.innerHTML = `
            <div style="font-size:11px;letter-spacing:2px;color:#38bdf8;font-weight:800;text-transform:uppercase;">Shinobi Meditation</div>
            <h2 style="margin:4px 0 10px;font-size:24px;color:#fff;">Game Paused</h2>
            <p style="margin:0 0 16px;font-size:13px;color:#cbd5e1;">Your ninja holds a defensive katana stance while time stands still.</p>
            <div style="display:flex;gap:10px;">
              <button id="sd-go" style="flex:1;padding:11px 18px;border:none;border-radius:10px;background:#e11d48;color:#fff;font-weight:800;font-size:14px;cursor:pointer;">Resume [P]</button>
              <button id="sd-rst" style="flex:1;padding:11px 18px;border:1px solid rgba(251,113,133,0.5);border-radius:10px;background:#090612;color:#fda4af;font-weight:800;font-size:14px;cursor:pointer;">Restart [R]</button>
            </div>
          `;
        } else {
          modal.innerHTML = `
            <div style="font-size:11px;letter-spacing:2px;color:#fb7185;font-weight:800;text-transform:uppercase;">Way of the White Dragon</div>
            <h2 style="margin:4px 0 10px;font-size:26px;color:#fff;">🥷 Shadow Dash</h2>
            <p style="margin:0 0 14px;font-size:13px;line-height:1.5;color:#e2e8f0;">
              Hold click or <strong>Spacebar</strong> to enter <strong>Bullet-Time Stance</strong>, aim your katana arc, and release to slice through <span style="color:#e879f9;font-weight:700;">Spirit Orbs</span> & <span style="color:#fde047;font-weight:700;">Paper Lanterns</span>! Every slash refreshes your mid-air dash.
            </p>
            <div style="background:#080510;border:1px solid rgba(251,113,133,0.28);padding:11px;border-radius:10px;font-size:12px;margin-bottom:16px;text-align:left;line-height:1.6;">
              <div>⚔️ <strong>Hold Click / Space:</strong> Slow-Mo Katana Aim</div>
              <div>⚡ <strong>Release:</strong> Shadow Dash Slash (Refreshes on Hit)</div>
              <div>👹 <strong>Avoid:</strong> Crimson Oni Drones & Whirling Shurikens</div>
            </div>
            <button id="sd-go" style="width:100%;padding:12px 24px;border:none;border-radius:12px;background:linear-gradient(90deg,#e11d48,#9333ea);color:#fff;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 6px 20px rgba(225,29,72,0.45);">Enter the Village</button>
          `;
        }
        overlay.style.display = 'flex';
        modal.querySelector('#sd-go').onclick = () => {
          overlay.style.display = 'none';
          if (state !== 'pause') reset();
          state = 'playing';
          tone(420, 760, 0.14);
        };
        const rstBtn = modal.querySelector('#sd-rst');
        if (rstBtn) rstBtn.onclick = () => { overlay.style.display = 'none'; reset(); state = 'playing'; };
      }

      function spawnBurst(x, y, color, count) {
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + Math.random() * 0.5;
          const spd = 70 + Math.random() * 190;
          particles.push({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            life: 0.35 + Math.random() * 0.25,
            maxLife: 0.6,
            color,
            size: 2 + Math.random() * 3
          });
        }
      }

      function beginAim() {
        if (state === 'playing' && ninja.dashReady) {
          aimingSlowMo = true;
          ninja.animState = 'aim';
          tone(280, 190, 0.1, 'sine', 0.05);
        }
      }

      function performDash() {
        aimingSlowMo = false;
        if (state !== 'playing' || !ninja.dashReady) return;
        const camX = ninja.x - (canvas.clientWidth || 680) * 0.28;
        const ang = Math.atan2(pointer.y - ninja.y, (pointer.x + camX) - ninja.x);
        ninja.vx = Math.cos(ang) * 710;
        ninja.vy = Math.sin(ang) * 710;
        ninja.dashAngle = ang;
        ninja.dashReady = false;
        ninja.dashTime = 0.26;
        ninja.animState = 'dash';
        spawnBurst(ninja.x, ninja.y, '#fde047', 10);
        tone(620, 220, 0.14, 'sawtooth', 0.08);
      }

      function resize() {
        const w = Math.max(280, root.clientWidth || 680);
        const h = Math.max(240, root.clientHeight || 420);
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

      const onMove = (e) => {
        const r = canvas.getBoundingClientRect();
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
      };
      const onDown = (e) => { onMove(e); if (e.target === canvas) beginAim(); };
      const onUp = () => { if (aimingSlowMo) performDash(); };
      const onKeyDown = (e) => {
        if (e.code === 'Space') { e.preventDefault(); if (!aimingSlowMo) beginAim(); }
        else if (e.code === 'KeyR' && state !== 'loading') { overlay.style.display = 'none'; reset(); state = 'playing'; }
        else if (e.code === 'KeyP' && (state === 'playing' || state === 'pause')) {
          if (state === 'playing') { state = 'pause'; showModal('pause'); }
          else { overlay.style.display = 'none'; state = 'playing'; }
        }
        else if (e.code === 'KeyM') { muted = !muted; if (muteBtnRef) muteBtnRef.textContent = muted ? '🔇' : '🔊'; }
        else if (e.code === 'KeyF') {
          if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
        }
      };
      const onKeyUp = (e) => { if (e.code === 'Space' && aimingSlowMo) performDash(); };

      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('beforeunload', saveProgress);

      function triggerDeath() {
        state = 'dying';
        aimingSlowMo = false;
        ninja.animState = 'dead';
        ninja.vy = -260;
        ninja.vx = -60;
        spawnBurst(ninja.x, ninja.y, '#ef4444', 22);
        tone(190, 42, 0.45, 'sawtooth', 0.1);
        setTimeout(() => {
          if (state === 'dying') {
            state = 'gameover';
            showModal('gameover');
          }
        }, 680);
      }

      function update(rawDt) {
        worldTime += rawDt;
        for (const p of petals) {
          p.x += p.vx * rawDt;
          p.y += (p.vy + Math.sin(worldTime * 2 + p.phase) * 10) * rawDt;
          if (p.x < -20) p.x = (canvas.clientWidth || 720) + 20;
          if (p.y > (canvas.clientHeight || 440) + 20) { p.y = -15; p.x = Math.random() * (canvas.clientWidth || 720); }
        }

        if (state === 'loading') {
          loadProgress = Math.min(100, loadProgress + rawDt * 125);
          const bar = modal.querySelector('#sd-load-bar');
          const pct = modal.querySelector('#sd-load-pct');
          const tip = modal.querySelector('#sd-load-tip');
          if (bar) bar.style.width = `${Math.floor(loadProgress)}%`;
          if (pct) pct.textContent = `${Math.floor(loadProgress)}%`;
          if (tip) {
            if (loadProgress < 35) tip.textContent = 'Lighting Edo Village Lanterns...';
            else if (loadProgress < 75) tip.textContent = 'Summoning Crimson Eclipse Moon...';
            else tip.textContent = 'Sharpening Silver Dragon Katana...';
          }
          if (loadProgress >= 100) {
            state = 'tutorial';
            showModal('tutorial');
          }
          return;
        }

        if (state === 'pause' || state === 'tutorial' || state === 'gameover') {
          ninja.animTimer += rawDt;
          return;
        }

        if (state === 'dying') {
          ninja.animTimer += rawDt;
          ninja.vy += 680 * rawDt;
          ninja.x += ninja.vx * rawDt;
          ninja.y += ninja.vy * rawDt;
          ninja.deathSpin += 9 * rawDt;
          for (let i = particles.length - 1; i >= 0; i--) {
            const pt = particles[i];
            pt.x += pt.vx * rawDt; pt.y += pt.vy * rawDt; pt.life -= rawDt;
            if (pt.life <= 0) particles.splice(i, 1);
          }
          return;
        }

        // Active Gameplay
        totalPlaytime += rawDt;
        playtimeSaveAcc += rawDt;
        if (playtimeSaveAcc >= 1) { playtimeSaveAcc = 0; saveProgress(); }

        if (hitStop > 0) { hitStop -= rawDt; return; }

        const dt = aimingSlowMo ? rawDt * 0.25 : rawDt;
        const w = canvas.clientWidth || 680, h = canvas.clientHeight || 420;
        ninja.animTimer += rawDt;

        if (ninja.dashTime > 0) {
          ninja.dashTime -= dt;
          ninja.animState = 'dash';
          slashTrails.push({ x: ninja.x, y: ninja.y, angle: ninja.dashAngle, life: 0.3 });
        } else {
          ninja.vy += 580 * dt;
          ninja.vx = Math.max(142, ninja.vx * 0.972);
          if (aimingSlowMo) ninja.animState = 'aim';
          else if (Math.abs(ninja.vy) < 45) ninja.animState = 'idle';
          else ninja.animState = 'air';
        }

        ninja.x += ninja.vx * dt;
        ninja.y += ninja.vy * dt;

        if (ninja.y < 24) { ninja.y = 24; ninja.vy = Math.abs(ninja.vy) * 0.35; }
        while (nextX < ninja.x + w + 120) spawnCluster();

        for (const t of targets) {
          if (t.hit) continue;
          if (t.type === 'oni') {
            t.y = t.baseY + Math.sin(worldTime * 3.2 + t.phase) * 22;
          } else if (t.type === 'lantern' || t.type === 'orb') {
            t.y = t.baseY + Math.sin(worldTime * 2.6 + t.phase) * 7;
          }

          if (Math.hypot(ninja.x - t.x, ninja.y - t.y) < ninja.r + t.r + 4) {
            if (t.type === 'oni' || t.type === 'shuriken') {
              triggerDeath();
              return;
            }
            t.hit = true;
            ninja.dashReady = true;
            ninja.vy = Math.min(ninja.vy, -205);
            combo += 1;
            hitStop = 0.025;
            const pts = (t.type === 'lantern' ? 90 : 40) * combo;
            score += pts;
            if (score > highScore) { highScore = score; saveProgress(); }
            spawnBurst(t.x, t.y, t.type === 'lantern' ? '#fde047' : '#e879f9', 14);
            callouts.push({ x: t.x, y: t.y - 18, text: `+${pts} ${combo > 1 ? '×' + combo : ''}`, life: 0.8 });
            tone(460 + combo * 35, 820 + combo * 35, 0.13, 'sine', 0.08);
          }
        }

        for (let i = slashTrails.length - 1; i >= 0; i--) {
          slashTrails[i].life -= rawDt;
          if (slashTrails[i].life <= 0) slashTrails.splice(i, 1);
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * rawDt; pt.y += pt.vy * rawDt; pt.life -= rawDt;
          if (pt.life <= 0) particles.splice(i, 1);
        }
        for (let i = callouts.length - 1; i >= 0; i--) {
          callouts[i].y -= 30 * rawDt; callouts[i].life -= rawDt;
          if (callouts[i].life <= 0) callouts.splice(i, 1);
        }

        if (ninja.y > h - 22) {
          triggerDeath();
        }
      }

      // Realistic Multi-Layer Feudal Japanese Village Backdrop
      function drawJapaneseVillage(w, h, camX) {
        // 1. Deep Twilight-Crimson Sky
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#06040e');
        sky.addColorStop(0.52, '#170a26');
        sky.addColorStop(1, '#31091d');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Stars
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        for (let i = 0; i < 28; i++) {
          const sx = (i * 97) % w;
          const sy = (i * 53) % (h * 0.48);
          ctx.fillRect(sx, sy, (i % 3 === 0) ? 2 : 1.2, (i % 3 === 0) ? 2 : 1.2);
        }

        // 2. Giant Crimson Eclipse Moon
        const mx = w * 0.76, my = h * 0.25;
        const mHalo = ctx.createRadialGradient(mx, my, 20, mx, my, 130);
        mHalo.addColorStop(0, aimingSlowMo ? 'rgba(251,113,133,0.55)' : 'rgba(225,29,72,0.34)');
        mHalo.addColorStop(1, 'rgba(225,29,72,0)');
        ctx.fillStyle = mHalo;
        ctx.beginPath(); ctx.arc(mx, my, 130, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = aimingSlowMo ? '#fda4af' : '#e11d48';
        ctx.beginPath(); ctx.arc(mx, my, 48, 0, Math.PI * 2); ctx.fill();

        // 3. Distant Mount Fuji & Mist Layer (0.06x parallax)
        ctx.fillStyle = '#110921';
        const fujiX = ((w * 0.55 - camX * 0.05) % (w + 400) + (w + 400)) % (w + 400) - 150;
        ctx.beginPath();
        ctx.moveTo(fujiX - 240, h - 60);
        ctx.lineTo(fujiX - 36, h - 220);
        ctx.lineTo(fujiX + 36, h - 220);
        ctx.lineTo(fujiX + 240, h - 60);
        ctx.closePath();
        ctx.fill();
        // Snow cap
        ctx.fillStyle = 'rgba(254, 226, 226, 0.22)';
        ctx.beginPath();
        ctx.moveTo(fujiX - 36, h - 220);
        ctx.lineTo(fujiX + 36, h - 220);
        ctx.lineTo(fujiX + 62, h - 182);
        ctx.lineTo(fujiX + 20, h - 194);
        ctx.lineTo(fujiX, h - 178);
        ctx.lineTo(fujiX - 24, h - 194);
        ctx.lineTo(fujiX - 60, h - 182);
        ctx.closePath();
        ctx.fill();

        // 4. Midground Multi-Tiered Pagodas & Torii Gates (0.22x parallax)
        const midSpan = 340;
        const midCount = Math.ceil(w / midSpan) + 2;
        for (let i = 0; i < midCount; i++) {
          const worldIdx = Math.floor((camX * 0.22) / midSpan) + i;
          const bx = worldIdx * midSpan - camX * 0.22;
          const baseY = h - 42;
          const isPagoda = Math.abs(worldIdx) % 2 === 0;

          if (isPagoda) {
            ctx.fillStyle = '#0d081a';
            ctx.fillRect(bx + 36, baseY - 145, 68, 145);
            // Warm shoji window glow
            ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
            ctx.fillRect(bx + 48, baseY - 125, 16, 20);
            ctx.fillRect(bx + 76, baseY - 125, 16, 20);
            ctx.fillRect(bx + 48, baseY - 78, 16, 20);
            ctx.fillRect(bx + 76, baseY - 78, 16, 20);

            // Curved pagoda eaves
            for (let tier = 0; tier < 3; tier++) {
              const ry = baseY - 45 - tier * 46;
              const rw = 114 - tier * 16;
              const rcx = bx + 70;
              ctx.fillStyle = '#150d29';
              ctx.beginPath();
              ctx.moveTo(rcx - rw * 0.55, ry);
              ctx.quadraticCurveTo(rcx, ry - 14, rcx + rw * 0.55, ry);
              ctx.quadraticCurveTo(rcx, ry - 4, rcx - rw * 0.55, ry);
              ctx.fill();
            }
          } else {
            // Traditional Torii Gate silhouette
            ctx.fillStyle = '#1f0b1e';
            ctx.fillRect(bx + 45, baseY - 105, 10, 105);
            ctx.fillRect(bx + 105, baseY - 105, 10, 105);
            ctx.fillRect(bx + 30, baseY - 112, 100, 10);
            ctx.fillRect(bx + 38, baseY - 92, 84, 7);
          }
        }

        // 5. Foreground Traditional Edo Machiya Rooftops & Hanging Lanterns (0.55x parallax)
        const fgSpan = 210;
        const fgCount = Math.ceil(w / fgSpan) + 3;
        for (let i = 0; i < fgCount; i++) {
          const worldIdx = Math.floor((camX * 0.55) / fgSpan) + i;
          const rx = worldIdx * fgSpan - camX * 0.55;
          const roofH = 44 + (Math.abs(worldIdx * 17) % 34);
          const ry = h - roofH;

          // Timber wall + Shoji lattice screens
          ctx.fillStyle = '#090612';
          ctx.fillRect(rx, ry, fgSpan - 12, roofH);

          ctx.fillStyle = 'rgba(253, 224, 71, 0.22)';
          ctx.fillRect(rx + 22, ry + 12, 34, 22);
          ctx.fillRect(rx + 128, ry + 12, 34, 22);

          // Tiled Kawara Roof Eave
          ctx.fillStyle = '#130c24';
          ctx.beginPath();
          ctx.moveTo(rx - 10, ry + 4);
          ctx.lineTo(rx + 14, ry - 14);
          ctx.lineTo(rx + fgSpan - 26, ry - 14);
          ctx.lineTo(rx + fgSpan - 2, ry + 4);
          ctx.closePath();
          ctx.fill();

          // Glowing Chochin Lantern under eave
          const lx = rx + fgSpan - 22;
          const ly = ry + 12;
          const lGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 18);
          lGlow.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
          lGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = lGlow;
          ctx.beginPath(); ctx.arc(lx, ly, 18, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(lx - 3, ly - 5, 6, 10);
        }
      }

      // Articulated Animated Kija-Style Shinobi Character
      function drawNinjaCharacter() {
        ctx.save();
        ctx.translate(ninja.x, ninja.y);

        const mode = (state === 'pause') ? 'pause' : ninja.animState;
        let bodyTilt = 0.14;
        let scarfWave = Math.sin(ninja.animTimer * 12) * 5;
        let legFrontAngle = 0.35;
        let legBackAngle = -0.45;
        let armSlashAngle = -0.4;

        if (mode === 'dash') {
          bodyTilt = ninja.dashAngle;
          scarfWave = Math.sin(ninja.animTimer * 35) * 3;
          legFrontAngle = 0.15;
          legBackAngle = -0.15;
          armSlashAngle = 0.35; // Katana extended forward in slash
        } else if (mode === 'aim') {
          const camX = ninja.x - (canvas.clientWidth || 680) * 0.28;
          const aimAng = Math.atan2(pointer.y - ninja.y, (pointer.x + camX) - ninja.x);
          bodyTilt = aimAng * 0.45;
          legFrontAngle = 0.75; // Coiled crouch
          legBackAngle = -0.75;
          armSlashAngle = aimAng - 1.3; // Katana drawn back ready to strike
        } else if (mode === 'pause') {
          bodyTilt = 0; // Upright meditative stance
          scarfWave = Math.sin(ninja.animTimer * 3) * 4;
          legFrontAngle = 0.25;
          legBackAngle = -0.25;
          armSlashAngle = -1.1; // Guard pose
        } else if (mode === 'dead') {
          bodyTilt = ninja.deathSpin;
          legFrontAngle = 0.9;
          legBackAngle = -0.9;
          armSlashAngle = 1.2;
        } else if (mode === 'idle') {
          bodyTilt = Math.sin(ninja.animTimer * 6) * 0.06;
          legFrontAngle = 0.3 + Math.sin(ninja.animTimer * 6) * 0.15;
          legBackAngle = -0.3 - Math.sin(ninja.animTimer * 6) * 0.15;
        } else {
          // Airborne velocity tilt
          bodyTilt = Math.max(-0.55, Math.min(0.65, ninja.vy * 0.0014));
          legFrontAngle = 0.45 + Math.sin(ninja.animTimer * 10) * 0.2;
          legBackAngle = -0.35;
        }

        ctx.rotate(bodyTilt);

        // Dash aura glow when dash is ready
        if (ninja.dashReady && mode !== 'dead') {
          const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
          aura.addColorStop(0, 'rgba(253, 224, 71, 0.35)');
          aura.addColorStop(1, 'rgba(225, 29, 72, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill();
        }

        // Flowing Crimson Scarf Tails
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-4, -5);
        ctx.quadraticCurveTo(-18, -8 + scarfWave, -32, -2 - scarfWave);
        ctx.stroke();

        // Kija Signature Flowing White Hair Ponytail
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(-3, -11);
        ctx.quadraticCurveTo(-18, -20 + scarfWave * 0.7, -30, -12 - scarfWave * 0.5);
        ctx.quadraticCurveTo(-17, -9, -3, -7);
        ctx.closePath();
        ctx.fill();

        // Back Leg
        ctx.save();
        ctx.translate(-2, 6);
        ctx.rotate(legBackAngle);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-3, 0, 6, 12);
        ctx.restore();

        // Torso (Dark Shinobi Armor + Silver Dragon Trim)
        ctx.fillStyle = '#090612';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-7, -7, 14, 15, 4);
        ctx.fill();
        ctx.stroke();

        // Crimson Scarf Collar
        ctx.fillStyle = '#e11d48';
        ctx.fillRect(-7, -7, 14, 4);

        // Front Leg
        ctx.save();
        ctx.translate(3, 6);
        ctx.rotate(legFrontAngle);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-3, 0, 6, 12);
        ctx.restore();

        // Head & Hood
        ctx.fillStyle = '#090612';
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(2, -12, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Glowing Golden Eye (or X when dead)
        if (mode === 'dead') {
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(3, -14); ctx.lineTo(7, -10);
          ctx.moveTo(7, -14); ctx.lineTo(3, -10);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.ellipse(6, -12, 2.5, 1.3, -0.15, 0, Math.PI * 2);
          ctx.fill();
        }

        // Katana Sword & Arm
        ctx.save();
        ctx.translate(0, -1);
        ctx.rotate(armSlashAngle);

        // Gold Tsuba Guard
        ctx.fillStyle = '#facc15';
        ctx.fillRect(6, -3.5, 2.5, 7);

        // Silver-White Katana Blade
        const bladeGrad = ctx.createLinearGradient(8, 0, 32, 0);
        bladeGrad.addColorStop(0, '#cbd5e1');
        bladeGrad.addColorStop(0.6, '#ffffff');
        bladeGrad.addColorStop(1, mode === 'dash' ? '#fde047' : '#f8fafc');
        ctx.fillStyle = bladeGrad;
        ctx.beginPath();
        ctx.moveTo(8, -1.6);
        ctx.lineTo(33, -0.6);
        ctx.lineTo(30, 1.6);
        ctx.lineTo(8, 1.6);
        ctx.closePath();
        ctx.fill();

        // Slash Crescent Arc during Dash
        if (mode === 'dash') {
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(10, 0, 26, -0.85, 0.85);
          ctx.stroke();
        }
        ctx.restore();

        ctx.restore();
      }

      function render() {
        const w = canvas.clientWidth || 680, h = canvas.clientHeight || 420;
        ctx.clearRect(0, 0, w, h);

        const camX = ninja.x - w * 0.28;
        drawJapaneseVillage(w, h, camX);

        // Drifting Sakura Petals
        ctx.fillStyle = 'rgba(251, 207, 232, 0.65)';
        for (const p of petals) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(worldTime + p.phase);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Bullet-time vignette
        if (aimingSlowMo) {
          const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.22, w * 0.5, h * 0.5, w * 0.72);
          vig.addColorStop(0, 'rgba(0,0,0,0)');
          vig.addColorStop(1, 'rgba(225, 29, 72, 0.28)');
          ctx.fillStyle = vig;
          ctx.fillRect(0, 0, w, h);
        }

        ctx.save();
        ctx.translate(-camX, 0);

        // Aiming Trajectory Line & Reticle
        if (state === 'playing' && ninja.dashReady) {
          const tx = pointer.x + camX, ty = pointer.y;
          ctx.strokeStyle = aimingSlowMo ? '#fde047' : 'rgba(251, 113, 133, 0.45)';
          ctx.lineWidth = aimingSlowMo ? 2.5 : 1.5;
          ctx.setLineDash([7, 5]);
          ctx.beginPath(); ctx.moveTo(ninja.x, ninja.y); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.setLineDash([]);

          if (aimingSlowMo) {
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(tx, ty, 12, 0, Math.PI * 2); ctx.stroke();
          }
        }

        // Targets & Ninja Obstacles
        for (const t of targets) {
          if (t.hit) continue;
          if (t.type === 'orb') {
            // Glowing Purple Spirit Orb
            const g = ctx.createRadialGradient(t.x, t.y, 2, t.x, t.y, t.r * 1.7);
            g.addColorStop(0, '#ffffff');
            g.addColorStop(0.45, '#e879f9');
            g.addColorStop(1, 'rgba(217, 70, 239, 0)');
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(t.x, t.y, t.r * 1.7, 0, Math.PI * 2); ctx.fill();
          } else if (t.type === 'lantern') {
            // Traditional Hanging Chochin Paper Lantern
            const g = ctx.createRadialGradient(t.x, t.y, 3, t.x, t.y, t.r * 1.8);
            g.addColorStop(0, '#fef9c3');
            g.addColorStop(0.5, 'rgba(250, 204, 21, 0.5)');
            g.addColorStop(1, 'rgba(250, 204, 21, 0)');
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(t.x, t.y, t.r * 1.8, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = '#1e1b4b';
            ctx.fillRect(t.x - 8, t.y - 16, 16, 3);
            ctx.fillRect(t.x - 8, t.y + 13, 16, 3);
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.roundRect(t.x - 11, t.y - 13, 22, 26, 6); ctx.fill();
            ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(t.x - 11, t.y - 4); ctx.lineTo(t.x + 11, t.y - 4);
            ctx.moveTo(t.x - 11, t.y + 4); ctx.lineTo(t.x + 11, t.y + 4);
            ctx.stroke();
          } else if (t.type === 'shuriken') {
            // Spinning Giant Steel Shuriken Trap
            ctx.save();
            ctx.translate(t.x, t.y);
            ctx.rotate(worldTime * 7 + t.phase);
            ctx.fillStyle = '#e2e8f0';
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let b = 0; b < 4; b++) {
              const a = (Math.PI / 2) * b;
              ctx.lineTo(Math.cos(a) * (t.r + 4), Math.sin(a) * (t.r + 4));
              ctx.lineTo(Math.cos(a + 0.45) * 6, Math.sin(a + 0.45) * 6);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          } else {
            // Crimson Oni Guard Drone (Horned Mask + Glowing Eyes)
            ctx.save();
            ctx.translate(t.x, t.y);
            const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, t.r * 1.6);
            aura.addColorStop(0, 'rgba(239, 68, 68, 0.55)');
            aura.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = aura;
            ctx.beginPath(); ctx.arc(0, 0, t.r * 1.6, 0, Math.PI * 2); ctx.fill();

            // Oni Horns
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.moveTo(-11, -10); ctx.lineTo(-16, -23); ctx.lineTo(-5, -14);
            ctx.moveTo(11, -10); ctx.lineTo(16, -23); ctx.lineTo(5, -14);
            ctx.fill();

            // Oni Mask Body
            ctx.fillStyle = '#991b1b';
            ctx.strokeStyle = '#fca5a5';
            ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(0, 0, t.r - 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            // Angry Glowing Eyes & Fangs
            ctx.fillStyle = '#fde047';
            ctx.fillRect(-8, -4, 5, 3);
            ctx.fillRect(3, -4, 5, 3);
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(-6, 6); ctx.lineTo(-4, 2); ctx.lineTo(-2, 6);
            ctx.moveTo(2, 6); ctx.lineTo(4, 2); ctx.lineTo(6, 6);
            ctx.fill();
            ctx.restore();
          }
        }

        // Katana Slash Trails
        for (const st of slashTrails) {
          ctx.save();
          ctx.translate(st.x, st.y);
          ctx.rotate(st.angle);
          ctx.globalAlpha = Math.max(0, st.life * 2.8);
          ctx.fillStyle = '#fb7185';
          ctx.beginPath(); ctx.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;

        // Particles
        for (const pt of particles) {
          ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
          ctx.fillStyle = pt.color;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Draw Articulated Ninja
        drawNinjaCharacter();

        // Floating Score Callouts
        ctx.font = '900 14px "Segoe UI",system-ui,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        for (const c of callouts) {
          ctx.globalAlpha = Math.min(1, c.life * 1.4);
          ctx.fillText(c.text, c.x, c.y);
        }
        ctx.globalAlpha = 1;
        ctx.restore();

        // Update HUD Text
        scoreEl.textContent = String(score);
        bestEl.textContent = String(highScore);
        comboEl.textContent = String(Math.max(1, combo));
        timeEl.textContent = fmtTime(totalPlaytime);
        stanceEl.textContent = state === 'pause' ? 'MEDITATING' : (aimingSlowMo ? 'BULLET-TIME' : (ninja.dashReady ? 'SLASH READY' : 'AIRBORNE'));
        stanceEl.style.color = aimingSlowMo ? '#fde047' : (ninja.dashReady ? '#86efac' : '#cbd5e1');
      }

      let last = performance.now(), raf = 0;
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        update(dt);
        render();
        raf = requestAnimationFrame(loop);
      }

      showLoadingScreen();
      raf = requestAnimationFrame(loop);

      return () => {
        saveProgress();
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener('resize', resize);
        document.removeEventListener('fullscreenchange', resize);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('beforeunload', saveProgress);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerdown', onDown);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
      };
    }
  });
})();
