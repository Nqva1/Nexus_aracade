(function () {
  // Generates a wide 16:9 (800x450) cover artwork that fills hub cards edge-to-edge
  // with zero side gaps (uses wider aspect ratio + object-fit: cover in the start screen).
  function createGrappleClimbIcon() {
    const c = document.createElement('canvas');
    c.width = 800;
    c.height = 450;
    const ctx = c.getContext('2d');

    // 1. Deep Volcanic Twilight & Magma Glow Gradient (Full-bleed 800x450)
    const bg = ctx.createLinearGradient(0, 0, 0, 450);
    bg.addColorStop(0, '#070612');
    bg.addColorStop(0.35, '#150d2b');
    bg.addColorStop(0.68, '#3f111c');
    bg.addColorStop(0.9, '#9a3412');
    bg.addColorStop(1, '#ea580c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 800, 450);

    // 2. Central Radial Spotlight Bloom
    const spotlight = ctx.createRadialGradient(400, 215, 24, 400, 215, 390);
    spotlight.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
    spotlight.addColorStop(0.45, 'rgba(16, 185, 129, 0.2)');
    spotlight.addColorStop(0.75, 'rgba(249, 115, 22, 0.12)');
    spotlight.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = spotlight;
    ctx.fillRect(0, 0, 800, 450);

    // 3. Cavern Walls Framing the Wide Edges
    ctx.save();
    ctx.fillStyle = '#090610';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(135, 0);
    ctx.lineTo(95, 115);
    ctx.lineTo(148, 235);
    ctx.lineTo(92, 355);
    ctx.lineTo(0, 450);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(800, 0);
    ctx.lineTo(665, 0);
    ctx.lineTo(705, 125);
    ctx.lineTo(652, 245);
    ctx.lineTo(708, 360);
    ctx.lineTo(800, 450);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.restore();

    // 4. Hero Anchor Crystal (Positioned in upper-right center)
    const crysX = 505;
    const crysY = 128;
    ctx.save();
    ctx.translate(crysX, crysY);
    ctx.rotate(-0.14);

    const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 105);
    aura.addColorStop(0, 'rgba(167, 243, 208, 0.85)');
    aura.addColorStop(0.5, 'rgba(16, 185, 129, 0.32)');
    aura.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 105, 0, Math.PI * 2);
    ctx.fill();

    // Target Lock Ring
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.78)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, 62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Faceted Emerald Crystal
    ctx.shadowColor = '#34d399';
    ctx.shadowBlur = 28;
    const crysGrad = ctx.createLinearGradient(-38, -54, 38, 54);
    crysGrad.addColorStop(0, '#ffffff');
    crysGrad.addColorStop(0.32, '#6ee7b7');
    crysGrad.addColorStop(0.72, '#059669');
    crysGrad.addColorStop(1, '#064e3b');
    ctx.fillStyle = crysGrad;
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(38, -14);
    ctx.lineTo(26, 44);
    ctx.lineTo(-26, 44);
    ctx.lineTo(-38, -14);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(15, -14);
    ctx.lineTo(0, 44);
    ctx.lineTo(-15, -14);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ecfdf5';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // 5. Dynamic Pendulum Swing Arc Trail
    const heroX = 295;
    const heroY = 268;
    ctx.save();
    const arcGrad = ctx.createLinearGradient(195, 325, heroX, heroY);
    arcGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    arcGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.38)');
    arcGrad.addColorStop(1, 'rgba(125, 211, 252, 0.88)');
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = 28;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(crysX, crysY, 252, Math.PI * 0.66, Math.PI * 0.88);
    ctx.stroke();
    ctx.restore();

    // 6. Glowing Energy Grapple Cable & Steel Claw
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 8.5;
    ctx.shadowColor = '#0ea5e9';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.moveTo(heroX, heroY);
    ctx.lineTo(crysX - 14, crysY + 14);
    ctx.stroke();

    ctx.strokeStyle = '#f0f9ff';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Steel Grapple Claw
    ctx.translate(crysX - 14, crysY + 14);
    ctx.rotate(Math.atan2(crysY + 14 - heroY, crysX - 14 - heroX));
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 16, -Math.PI * 0.68, Math.PI * 0.68);
    ctx.stroke();
    ctx.restore();

    // 7. Action-Posed Climber Ball Hero with Flowing Crimson Scarf
    ctx.save();
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.shadowColor = '#e11d48';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(heroX - 10, heroY + 4);
    ctx.bezierCurveTo(heroX - 52, heroY + 16, heroX - 75, heroY + 48, heroX - 115, heroY + 62);
    ctx.stroke();

    ctx.translate(heroX, heroY);
    ctx.rotate(-0.42);
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 26;
    const suitGrad = ctx.createRadialGradient(-8, -8, 4, 0, 0, 31);
    suitGrad.addColorStop(0, '#ffffff');
    suitGrad.addColorStop(0.68, '#e2e8f0');
    suitGrad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = suitGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Cyan Visor
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(2, -12, 21, 15, 7.5);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.roundRect(6, -9, 13, 5, 2.5);
    ctx.fill();
    ctx.restore();

    // 8. Boiling Magma Base & Rising Embers
    ctx.save();
    const magmaGrad = ctx.createLinearGradient(0, 375, 0, 450);
    magmaGrad.addColorStop(0, '#fef08a');
    magmaGrad.addColorStop(0.25, '#fb923c');
    magmaGrad.addColorStop(0.65, '#dc2626');
    magmaGrad.addColorStop(1, '#450a0a');
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 28;
    ctx.fillStyle = magmaGrad;
    ctx.beginPath();
    ctx.moveTo(0, 396);
    ctx.bezierCurveTo(210, 368, 380, 412, 580, 386);
    ctx.quadraticCurveTo(700, 372, 800, 392);
    ctx.lineTo(800, 450);
    ctx.lineTo(0, 450);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    [
      [215, 345, 4.5], [375, 325, 4], [545, 342, 5], [425, 200, 4],
      [255, 165, 4], [610, 235, 4], [335, 110, 3.5], [645, 130, 3.5]
    ].forEach(([ex, ey, er]) => {
      ctx.save();
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    return c.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'grapple-climb',
    title: 'Grapple Climb',
    description: 'Swing through a volcanic crystal cavern using real pendulum grapple physics, thermal updrafts, and timed reel boosts to outclimb rising magma!',
    category: 'Platformer',
    icon: createGrappleClimbIcon(),
    bannerGradient: 'linear-gradient(135deg, #059669 0%, #ea580c 100%)',
    controls: [
      'Click & Hold (or Space / W) — Latch & Pendulum Swing',
      'A / D or Left / Right — Pump Swing Arc & Air Steer',
      'Shift / Right-Click — Reel-In Boost (Hooked) / Air-Dash',
      'R Key — Restart | T Key — Mandatory Training | Esc — Menu'
    ],
    start: function (container) {
      'use strict';

      const GAME_ID = 'grapple-climb';
      const HIGHSCORE_KEY = `${GAME_ID}_highscore`;
      const PLAYTIME_KEY = `${GAME_ID}_playtime`;
      const TUTORIAL_DONE_KEY = `${GAME_ID}_tutorial_completed`;
      const COVER_ART_URL = createGrappleClimbIcon();

      let highScore = 0;
      let totalPlaytimeSec = 0;
      let tutorialCompleted = false;
      try {
        highScore = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0;
        totalPlaytimeSec = parseInt(localStorage.getItem(PLAYTIME_KEY) || '0', 10) || 0;
        tutorialCompleted = localStorage.getItem(TUTORIAL_DONE_KEY) === '1';
      } catch (e) {}

      function formatPlaytime(sec) {
        const hrs = Math.floor(sec / 3600);
        const mins = Math.floor((sec % 3600) / 60);
        const secs = sec % 60;
        if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }

      function saveStats() {
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(highScore));
          localStorage.setItem(PLAYTIME_KEY, String(totalPlaytimeSec));
          if (tutorialCompleted) localStorage.setItem(TUTORIAL_DONE_KEY, '1');
        } catch (e) {}
      }

      // --- WEB AUDIO SYNTHESIZER ---
      let audioCtx = null;
      let muted = false;

      function initAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function tone(f1, f2, dur = 0.12, type = 'triangle', vol = 0.11) {
        if (muted) return;
        initAudio();
        if (!audioCtx) return;
        try {
          const t = audioCtx.currentTime;
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = type;
          o.frequency.setValueAtTime(f1, t);
          o.frequency.exponentialRampToValueAtTime(Math.max(28, f2), t + dur);
          g.gain.setValueAtTime(vol, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + dur);
          o.connect(g);
          g.connect(audioCtx.destination);
          o.start(t);
          o.stop(t + dur);
        } catch (e) {}
      }

      const sfx = {
        latch: (combo) => tone(360 + Math.min(combo * 35, 360), 680 + Math.min(combo * 35, 360), 0.09, 'triangle', 0.12),
        release: (speed) => tone(260, Math.min(820, 320 + speed * 0.5), 0.13, 'sine', 0.1),
        reelBoost: () => tone(420, 880, 0.14, 'sawtooth', 0.09),
        airDash: () => tone(310, 660, 0.14, 'sine', 0.12),
        mushroom: () => tone(240, 640, 0.16, 'triangle', 0.13),
        gem: () => {
          tone(587.33, 880, 0.09, 'sine', 0.1);
          setTimeout(() => tone(880, 1174.66, 0.12, 'sine', 0.1), 55);
        },
        stepClear: () => {
          tone(523.25, 659.25, 0.1, 'triangle', 0.12);
          setTimeout(() => tone(659.25, 1046.5, 0.18, 'triangle', 0.13), 85);
        },
        amberCrack: () => tone(220, 110, 0.12, 'square', 0.08),
        gameOver: () => {
          tone(180, 52, 0.42, 'sawtooth', 0.15);
          tone(120, 38, 0.48, 'triangle', 0.14);
        },
        uiClick: () => tone(620, 740, 0.05, 'sine', 0.08)
      };

      // --- ROOT & FULL-BLEED RESPONSIVE LAYOUT ---
      container.innerHTML = '';
      const root = document.createElement('div');
      root.style.cssText =
        'position:relative;width:100%;height:100%;min-height:480px;background:#09070d;color:#f8fafc;font-family:"Inter",system-ui,-apple-system,sans-serif;overflow:hidden;user-select:none;';
      container.appendChild(root);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:crosshair;';
      root.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // --- SLEEK FLOATING GLASS HUD ---
      const hudLayer = document.createElement('div');
      hudLayer.style.cssText =
        'position:absolute;inset:0;pointer-events:none;z-index:5;display:flex;flex-direction:column;justify-content:space-between;padding:12px 16px;';
      root.appendChild(hudLayer);

      // Top HUD Row
      const topRow = document.createElement('div');
      topRow.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-start;gap:10px;';
      hudLayer.appendChild(topRow);

      // Left Altitude & Combo Glass Pill
      const statsPill = document.createElement('div');
      statsPill.style.cssText =
        'background:rgba(15, 11, 22, 0.82);backdrop-filter:blur(10px);border:1px solid rgba(251, 146, 60, 0.35);border-radius:14px;padding:8px 14px;box-shadow:0 8px 24px rgba(0,0,0,0.45);display:flex;flex-direction:column;gap:3px;';
      statsPill.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px;">
          <span id="gc-mode-tag" style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;color:#fb923c;">ALTITUDE</span>
          <span id="gc-score" style="font-size:21px;font-weight:900;color:#ffffff;line-height:1;">0m</span>
          <span id="gc-combo-badge" style="display:none;font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(52,211,153,0.2);border:1px solid #34d399;color:#6ee7b7;">2x CHAIN</span>
        </div>
        <div id="gc-substats" style="display:flex;align-items:center;gap:9px;font-size:11px;color:#a8a29e;font-weight:600;">
          <span>BEST: <strong id="gc-best" style="color:#fde047;">${highScore}m</strong></span>
          <span>•</span>
          <span>MAGMA: <strong id="gc-magma-dist" style="color:#f87171;">SAFE</strong></span>
          <span>•</span>
          <span>TIME: <strong id="gc-playtime" style="color:#e7e5e4;">${formatPlaytime(totalPlaytimeSec)}</strong></span>
        </div>
      `;
      topRow.appendChild(statsPill);

      // Right Controls & Meters Cluster
      const rightCluster = document.createElement('div');
      rightCluster.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;gap:7px;';
      topRow.appendChild(rightCluster);

      // Action Buttons
      const btnBar = document.createElement('div');
      btnBar.style.cssText = 'pointer-events:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;';
      const btnStyle =
        'padding:6px 10px;border-radius:9px;border:1px solid rgba(255,255,255,0.14);background:rgba(24, 18, 34, 0.86);backdrop-filter:blur(8px);color:#f8fafc;font-size:11.5px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 4px 12px rgba(0,0,0,0.35);';

      const menuBtn = document.createElement('button');
      menuBtn.innerText = '◀ Cover';
      menuBtn.style.cssText = btnStyle;

      const tutBtn = document.createElement('button');
      tutBtn.innerText = '🎓 Training';
      tutBtn.style.cssText = btnStyle + 'background:rgba(14, 116, 144, 0.88);border-color:rgba(56,189,248,0.45);';

      const muteBtn = document.createElement('button');
      muteBtn.innerText = muted ? 'SFX: OFF' : 'SFX: ON';
      muteBtn.style.cssText = btnStyle;

      const restartBtn = document.createElement('button');
      restartBtn.innerText = 'Restart (R)';
      restartBtn.style.cssText = btnStyle + 'background:rgba(234, 88, 12, 0.88);border-color:rgba(251,146,60,0.4);';

      const fsBtn = document.createElement('button');
      fsBtn.innerText = 'Fullscreen';
      fsBtn.style.cssText = btnStyle + 'background:rgba(5, 150, 105, 0.88);border-color:rgba(52,211,153,0.4);';

      btnBar.appendChild(menuBtn);
      btnBar.appendChild(tutBtn);
      btnBar.appendChild(muteBtn);
      btnBar.appendChild(restartBtn);
      btnBar.appendChild(fsBtn);
      rightCluster.appendChild(btnBar);

      // Stamina / Reel & Air-Dash Gauge Pill
      const gaugePill = document.createElement('div');
      gaugePill.style.cssText =
        'background:rgba(15, 11, 22, 0.82);backdrop-filter:blur(10px);border:1px solid rgba(56, 189, 248, 0.3);border-radius:11px;padding:5px 11px;display:flex;align-items:center;gap:10px;font-size:10.5px;font-weight:700;';
      gaugePill.innerHTML = `
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="color:#38bdf8;">REEL / DASH</span>
          <div style="width:70px;height:7px;background:#1e1b2e;border-radius:999px;overflow:hidden;border:1px solid rgba(56,189,248,0.3);">
            <div id="gc-stamina-bar" style="width:100%;height:100%;background:linear-gradient(90deg,#0284c7,#38bdf8);transition:width 0.08s;"></div>
          </div>
        </div>
        <span id="gc-cooldown-tag" style="color:#38bdf8;">HOOK READY</span>
      `;
      rightCluster.appendChild(gaugePill);

      // --- BOTTOM-ANCHORED TUTORIAL COACH CARD (NEVER BLOCKS THE BALL OR CRYSTALS ABOVE) ---
      const bottomSection = document.createElement('div');
      bottomSection.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;';
      hudLayer.appendChild(bottomSection);

      const tutorialBanner = document.createElement('div');
      tutorialBanner.style.cssText =
        'display:none;pointer-events:auto;max-width:580px;width:96%;background:rgba(8, 16, 28, 0.94);backdrop-filter:blur(12px);border:2px solid #38bdf8;border-radius:15px;padding:11px 16px;box-shadow:0 12px 32px rgba(0,0,0,0.7), 0 0 22px rgba(56,189,248,0.22);text-align:left;';
      bottomSection.appendChild(tutorialBanner);

      // Bottom Compact Controls Hint
      const bottomHint = document.createElement('div');
      bottomHint.style.cssText =
        'background:rgba(15, 11, 22, 0.82);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.12);border-radius:999px;padding:5px 15px;font-size:11px;color:#cbd5e1;';
      bottomHint.innerHTML =
        '<strong style="color:#34d399;">Hold Click / Space</strong> Swing &nbsp;•&nbsp; ' +
        '<strong style="color:#fbbf24;">A / D</strong> Pump Arc &nbsp;•&nbsp; ' +
        '<strong style="color:#38bdf8;">Shift / Right-Click</strong> Reel Boost & Air-Dash';
      bottomSection.appendChild(bottomHint);

      // --- RESPONSIVE MAIN COVER / GAME OVER SCREEN OVERLAY ---
      const overlay = document.createElement('div');
      overlay.style.cssText =
        'position:absolute;inset:0;background:radial-gradient(circle at center, rgba(16, 11, 28, 0.84) 0%, rgba(6, 4, 11, 0.96) 100%);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:16px;z-index:15;overflow-y:auto;';
      root.appendChild(overlay);

      const modal = document.createElement('div');
      modal.style.cssText =
        'max-width:680px;width:100%;max-height:100%;background:rgba(16, 12, 26, 0.95);border:1px solid rgba(251, 146, 60, 0.38);border-radius:20px;padding:20px 22px;box-shadow:0 24px 60px rgba(0,0,0,0.8), 0 0 40px rgba(56,189,248,0.14);box-sizing:border-box;';
      overlay.appendChild(modal);

      // --- ANIMATED LOADING SCREEN ---
      const loadingScreen = document.createElement('div');
      loadingScreen.style.cssText =
        'position:absolute;inset:0;background:radial-gradient(circle at center, #1d101b 0%, #09060e 100%);display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:25;transition:opacity 0.35s ease;';
      loadingScreen.innerHTML = `
        <div style="font-size:11px;font-weight:800;letter-spacing:2.6px;color:#fb923c;margin-bottom:8px;">DESCENDING INTO MAGMA RIFT</div>
        <div style="font-size:40px;font-weight:900;letter-spacing:1.5px;background:linear-gradient(90deg,#34d399,#fbbf24,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:20px;">GRAPPLE CLIMB</div>
        <div style="width:290px;height:8px;background:rgba(30,22,40,0.9);border-radius:999px;overflow:hidden;border:1px solid rgba(251,146,60,0.35);box-shadow:0 0 20px rgba(234,88,12,0.3);">
          <div id="gc-load-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#10b981,#f59e0b,#ef4444);border-radius:999px;transition:width 0.08s linear;"></div>
        </div>
        <div id="gc-load-status" style="margin-top:10px;font-size:12px;color:#a8a29e;font-weight:600;">Pressurizing Magma Vents... 0%</div>
      `;
      root.appendChild(loadingScreen);

      const modeTagEl = statsPill.querySelector('#gc-mode-tag');
      const scoreEl = statsPill.querySelector('#gc-score');
      const bestEl = statsPill.querySelector('#gc-best');
      const magmaDistEl = statsPill.querySelector('#gc-magma-dist');
      const comboBadgeEl = statsPill.querySelector('#gc-combo-badge');
      const playtimeEl = statsPill.querySelector('#gc-playtime');
      const staminaBarEl = gaugePill.querySelector('#gc-stamina-bar');
      const cooldownTagEl = gaugePill.querySelector('#gc-cooldown-tag');

      // --- GAME PHYSICS & WORLD STATE ---
      const CAVERN_HALF_W = 250;
      const MAX_ROPE_LEN = 315;
      const MIN_ROPE_LEN = 58;

      let state = 'loading'; // loading, menu, tutorial, playing, gameover
      let score = 0;
      let maxHeight = 0;
      let gemBonus = 0;
      let swingCombo = 0;
      let lastAnchorId = -1;
      let nextAnchorId = 1;
      let screenShake = 0;

      // Interactive Tutorial Sandbox State
      let tutStep = 0;
      let tutStepProgress = 0;
      let tutSafetyFloorY = 120;

      const TUTORIAL_STEPS = [
        {
          badge: 'REQUIRED TRAINING • STEP 1 OF 4',
          title: '1. Click & HOLD (or Hold Space) to Latch the Rope',
          desc: 'Do NOT tap! Click and <strong>HOLD</strong> Left-Click (or hold <strong>Spacebar</strong>) to fire your grapple into the green crystal above and stay hanging.',
          goalText: 'Hold Click or Spacebar for 0.5s',
          color: '#34d399'
        },
        {
          badge: 'REQUIRED TRAINING • STEP 2 OF 4',
          title: '2. Hold A or D (or ⬅️ / ➡️) While Hanging to Swing',
          desc: 'Keep holding your grapple button! Now press and hold <strong>A</strong> or <strong>D</strong> to pump your ball left and right like a playground swing.',
          goalText: 'Swing side-to-side using A / D',
          color: '#fbbf24'
        },
        {
          badge: 'REQUIRED TRAINING • STEP 3 OF 4',
          title: '3. Release at the Top of Your Swing & Grab the Gold Crystal',
          desc: 'Let go of Click / Space while swinging upward to fling yourself into the air, then <strong>Click & Hold</strong> again to catch the <strong>Gold Crystal</strong> above!',
          goalText: 'Launch & latch onto the Gold Crystal',
          color: '#38bdf8'
        },
        {
          badge: 'REQUIRED TRAINING • STEP 4 OF 4',
          title: '4. Press Shift (or Right-Click) for a Jet Reel / Air-Dash',
          desc: 'Press <strong>Shift</strong> (or <strong>Right-Click</strong>) anytime to spend blue energy—yanking yourself up a rope or boosting mid-air!',
          goalText: 'Press Shift or Right-Click once',
          color: '#c084fc'
        }
      ];

      let player = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        r: 13,
        stamina: 100,
        hookCooldown: 0,
        trail: [],
        scarf: []
      };

      let hook = null;
      let pointerWorld = { x: 0, y: -150, active: false };

      let magmaY = 300;
      let magmaWaveTime = 0;
      let anchors = [];
      let mushrooms = [];
      let gems = [];
      let thermalVents = [];
      let hazards = [];
      let particles = [];
      let embers = [];
      let floatingTexts = [];
      let bgPillars = [];
      let wallLedgesLeft = [];
      let wallLedgesRight = [];
      let highestGeneratedY = 120;
      let hazardTimer = 2.4;
      let keys = {};

      // Seed ambient magma embers
      for (let i = 0; i < 42; i++) {
        embers.push({
          x: (Math.random() * 2 - 1) * CAVERN_HALF_W,
          y: Math.random() * 700 - 350,
          vy: 28 + Math.random() * 48,
          vx: (Math.random() - 0.5) * 22,
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.35 + Math.random() * 0.65
        });
      }

      // Seed deep parallax cavern pillars
      for (let i = 0; i < 14; i++) {
        bgPillars.push({
          x: (Math.random() * 2 - 1) * (CAVERN_HALF_W - 20),
          w: 36 + Math.random() * 54,
          depth: 0.35 + Math.random() * 0.3
        });
      }

      function addFloatingText(x, y, text, color = '#fde047') {
        floatingTexts.push({ x, y, text, color, life: 1.1 });
      }

      function spawnParticles(x, y, color, count = 14, speedScale = 1) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = (55 + Math.random() * 165) * speedScale;
          particles.push({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            life: 1,
            decay: 1.6 + Math.random() * 1.4,
            size: 2 + Math.random() * 3,
            color
          });
        }
      }

      function updateTutorialBanner() {
        if (state !== 'tutorial') {
          tutorialBanner.style.display = 'none';
          bottomHint.style.display = 'block';
          return;
        }
        bottomHint.style.display = 'none';
        tutorialBanner.style.display = 'block';

        if (tutStep >= TUTORIAL_STEPS.length) {
          tutorialBanner.style.borderColor = '#34d399';
          tutorialBanner.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div>
                <div style="font-size:10px;font-weight:900;letter-spacing:1.5px;color:#34d399;margin-bottom:2px;">TRAINING CERTIFIED! • MAIN CLIMB UNLOCKED</div>
                <div style="font-size:14.5px;font-weight:900;color:#ffffff;">Awesome job! You're ready to outclimb the rising magma.</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button id="gc-tut-again" style="padding:8px 12px;border:1px solid rgba(255,255,255,0.2);border-radius:10px;background:rgba(255,255,255,0.08);color:#e2e8f0;font-weight:700;font-size:12px;cursor:pointer;">Replay</button>
                <button id="gc-tut-play" style="padding:8px 18px;border:none;border-radius:10px;background:linear-gradient(135deg,#10b981,#ea580c);color:#fff;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 4px 16px rgba(16,185,129,0.4);">ENTER VOLCANIC RIFT ▶</button>
              </div>
            </div>
          `;
          tutorialBanner.querySelector('#gc-tut-play').onclick = () => {
            sfx.uiClick();
            tutorialCompleted = true;
            saveStats();
            reset();
            state = 'playing';
            updateTutorialBanner();
          };
          tutorialBanner.querySelector('#gc-tut-again').onclick = () => {
            sfx.uiClick();
            setupTutorialArena();
          };
          return;
        }

        const s = TUTORIAL_STEPS[tutStep];
        const pct = Math.min(100, Math.round(tutStepProgress * 100));
        tutorialBanner.style.borderColor = s.color;
        tutorialBanner.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;gap:8px;">
            <span style="font-size:10px;font-weight:900;letter-spacing:1.3px;color:${s.color};">${s.badge}</span>
            <span style="font-size:10.5px;font-weight:800;color:#94a3b8;">GOAL: <strong style="color:#ffffff;">${s.goalText}</strong></span>
          </div>
          <div style="font-size:14.5px;font-weight:900;color:#ffffff;margin-bottom:3px;">${s.title}</div>
          <div style="font-size:12px;line-height:1.4;color:#cbd5e1;margin-bottom:6px;">${s.desc}</div>
          <div style="width:100%;height:5px;background:rgba(30,41,59,0.9);border-radius:999px;overflow:hidden;">
            <div style="width:${pct}%;height:100%;background:${s.color};transition:width 0.08s linear;"></div>
          </div>
        `;
      }

      function advanceTutorialStep() {
        tutStep++;
        tutStepProgress = 0;
        sfx.stepClear();
        spawnParticles(player.x, player.y, '#34d399', 22, 1.1);
        if (tutStep >= TUTORIAL_STEPS.length) {
          tutorialCompleted = true;
          saveStats();
          addFloatingText(player.x, player.y - 30, 'TRAINING COMPLETE!', '#34d399');
        } else {
          addFloatingText(player.x, player.y - 28, 'STEP COMPLETE!', '#38bdf8');
        }
        updateTutorialBanner();
      }

      // --- PRESET HAND-CRAFTED TUTORIAL TRAINING CHAMBER ---
      function setupTutorialArena() {
        state = 'tutorial';
        tutStep = 0;
        tutStepProgress = 0;
        score = 0;
        maxHeight = 0;
        gemBonus = 0;
        swingCombo = 0;
        lastAnchorId = -1;
        screenShake = 0;

        player = {
          x: 0,
          y: 70,
          vx: 0,
          vy: 0,
          r: 13,
          stamina: 100,
          hookCooldown: 0,
          trail: [],
          scarf: Array.from({ length: 7 }, () => ({ x: 0, y: 70 }))
        };

        hook = null;
        magmaY = 99999;
        tutSafetyFloorY = 120;
        hazards = [];
        particles = [];
        floatingTexts = [];
        wallLedgesLeft = [];
        wallLedgesRight = [];

        anchors = [
          { id: 101, x: 0, baseX: 0, y: -65, r: 14, kind: 'emerald', phase: 0, moveRange: 0, moveSpeed: 0, timer: 1.15, broken: false, pulse: 0 },
          { id: 102, x: 115, baseX: 115, y: -215, r: 14, kind: 'gold', phase: 0, moveRange: 0, moveSpeed: 0, timer: 1.15, broken: false, pulse: 0 },
          { id: 103, x: -110, baseX: -110, y: -355, r: 14, kind: 'emerald', phase: 0, moveRange: 0, moveSpeed: 0, timer: 1.15, broken: false, pulse: 0 },
          { id: 104, x: 95, baseX: 95, y: -505, r: 14, kind: 'gold', phase: 0, moveRange: 0, moveSpeed: 0, timer: 1.15, broken: false, pulse: 0 },
          { id: 105, x: 0, baseX: 0, y: -650, r: 14, kind: 'emerald', phase: 0, moveRange: 0, moveSpeed: 0, timer: 1.15, broken: false, pulse: 0 }
        ];

        mushrooms = [
          { x: -135, y: 116, w: 68, h: 18, bounceAnim: 0 },
          { x: 0, y: 116, w: 68, h: 18, bounceAnim: 0 },
          { x: 135, y: 116, w: 68, h: 18, bounceAnim: 0 }
        ];

        thermalVents = [
          { x: -195, y: 90, w: 54, h: 280, phase: 0 },
          { x: 195, y: 90, w: 54, h: 280, phase: 2 }
        ];

        gems = [
          { x: 65, y: -120, r: 9, taken: false, bob: 0 },
          { x: 95, y: -155, r: 9, taken: false, bob: 1 },
          { x: -45, y: -275, r: 9, taken: false, bob: 2 },
          { x: -85, y: -310, r: 9, taken: false, bob: 3 },
          { x: 35, y: -425, r: 9, taken: false, bob: 4 }
        ];

        updateTutorialBanner();
      }

      function generateRow(y) {
        const margin = 48;
        const ax = (Math.random() * 2 - 1) * (CAVERN_HALF_W - margin);
        const roll = Math.random();
        let kind = 'emerald';
        if (roll < 0.2) kind = 'gold';
        else if (roll < 0.38) kind = 'amber';
        else if (roll < 0.54) kind = 'moving';

        anchors.push({
          id: nextAnchorId++,
          x: ax,
          baseX: ax,
          y,
          r: 12,
          kind,
          phase: Math.random() * Math.PI * 2,
          moveRange: kind === 'moving' ? 55 + Math.random() * 45 : 0,
          moveSpeed: kind === 'moving' ? 1.6 + Math.random() * 0.8 : 0,
          timer: 1.15,
          broken: false,
          pulse: Math.random() * Math.PI * 2
        });

        if (Math.random() < 0.34) {
          mushrooms.push({
            x: (Math.random() * 2 - 1) * (CAVERN_HALF_W - 55),
            y: y + 54,
            w: 52,
            h: 16,
            bounceAnim: 0
          });
        }

        if (Math.random() < 0.22) {
          thermalVents.push({
            x: (Math.random() * 2 - 1) * (CAVERN_HALF_W - 60),
            y: y + 20,
            w: 48,
            h: 150,
            phase: Math.random() * 6.28
          });
        }

        if (Math.random() < 0.65) {
          gems.push({
            x: (Math.random() * 2 - 1) * (CAVERN_HALF_W - 38),
            y: y - 42,
            r: 9,
            taken: false,
            bob: Math.random() * 6.28
          });
        }

        wallLedgesLeft.push({ y, protrusion: 12 + Math.random() * 26, h: 65 + Math.random() * 55 });
        wallLedgesRight.push({ y: y - 35, protrusion: 12 + Math.random() * 26, h: 65 + Math.random() * 55 });
      }

      function reset() {
        tutorialBanner.style.display = 'none';
        bottomHint.style.display = 'block';
        score = 0;
        maxHeight = 0;
        gemBonus = 0;
        swingCombo = 0;
        lastAnchorId = -1;
        screenShake = 0;

        player = {
          x: 0,
          y: 0,
          vx: 0,
          vy: -430,
          r: 13,
          stamina: 100,
          hookCooldown: 0,
          trail: [],
          scarf: Array.from({ length: 7 }, () => ({ x: 0, y: 0 }))
        };

        hook = null;
        magmaY = 300;
        anchors = [];
        mushrooms = [];
        gems = [];
        thermalVents = [];
        hazards = [];
        particles = [];
        floatingTexts = [];
        wallLedgesLeft = [];
        wallLedgesRight = [];
        hazardTimer = 2.6;
        highestGeneratedY = 60;

        anchors.push({
          id: nextAnchorId++,
          x: 0,
          baseX: 0,
          y: -135,
          r: 12,
          kind: 'emerald',
          phase: 0,
          moveRange: 0,
          moveSpeed: 0,
          timer: 1.15,
          broken: false,
          pulse: 0
        });
        highestGeneratedY = -135;

        for (let i = 0; i < 18; i++) {
          highestGeneratedY -= 128;
          generateRow(highestGeneratedY);
        }
      }

      // --- RESPONSIVE COVER SCREEN & GAME OVER MODAL (FITS ANY VIEWPORT WITHOUT CLIPPING) ---
      function showModal(mode) {
        tutorialBanner.style.display = 'none';
        const isCompact = (root.clientWidth || 640) < 560;

        if (mode === 'gameover') {
          modal.style.maxWidth = '480px';
          modal.innerHTML = `
            <div style="text-align:center;">
              <div style="font-size:11px;font-weight:800;letter-spacing:2px;color:#f87171;margin-bottom:6px;">CONSUMED BY THE RIFT</div>
              <h2 style="margin:0 0 10px;font-size:30px;font-weight:900;color:#ffffff;">CLIMB OVER</h2>
              <p style="margin:0 0 18px;font-size:14px;color:#d6d3d1;">
                Altitude Reached: <strong style="color:#34d399;font-size:17px;">${score}m</strong> &nbsp;•&nbsp;
                All-Time Record: <strong style="color:#fde047;font-size:17px;">${highScore}m</strong>
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button id="gc-go" style="flex:2;min-width:160px;padding:12px 18px;border:none;border-radius:12px;background:linear-gradient(135deg,#10b981,#ea580c);color:#fff;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 8px 24px rgba(234,88,12,0.4);">CLIMB AGAIN [R]</button>
                <button id="gc-open-tut" style="flex:1;min-width:110px;padding:12px 14px;border:1px solid rgba(56,189,248,0.45);border-radius:12px;background:rgba(14,116,144,0.35);color:#7dd3fc;font-weight:800;font-size:13px;cursor:pointer;">🎓 Training</button>
              </div>
            </div>
          `;
        } else {
          modal.style.maxWidth = isCompact ? '440px' : '710px';
          const primaryLabel = tutorialCompleted
            ? 'START CLIMBING ▶'
            : 'START REQUIRED TRAINING ▶';
          const badgeText = tutorialCompleted
            ? 'CERTIFIED CLIMBER • READY FOR RIFT'
            : 'MANDATORY TRAINING REQUIRED';

          modal.innerHTML = `
            <div style="display:flex;flex-direction:${isCompact ? 'column' : 'row'};align-items:center;gap:${isCompact ? '16px' : '22px'};text-align:${isCompact ? 'center' : 'left'};">
              <!-- Full-Bleed Cover Artwork Poster (object-fit: cover eliminates all side gaps) -->
              <div style="flex:0 0 auto;width:${isCompact ? '100%' : '265px'};max-width:${isCompact ? '320px' : '265px'};height:${isCompact ? '168px' : '220px'};border-radius:18px;overflow:hidden;border:2px solid rgba(52,211,153,0.5);box-shadow:0 16px 36px rgba(0,0,0,0.65), 0 0 28px rgba(56,189,248,0.22);background:#070612;position:relative;">
                <img src="${COVER_ART_URL}" alt="Grapple Climb Cover" style="display:block;width:100%;height:100%;object-fit:cover;object-position:center 38%;" />
                <div style="position:absolute;bottom:8px;left:8px;right:8px;background:rgba(7,6,18,0.78);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,0.12);border-radius:8px;padding:4px 8px;display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:800;">
                  <span style="color:#94a3b8;">BEST</span>
                  <span style="color:#fde047;">${highScore}m</span>
                </div>
              </div>

              <!-- Title, Briefing, Controls & Launch Actions -->
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;">
                <div style="font-size:10.5px;font-weight:800;letter-spacing:1.8px;color:${tutorialCompleted ? '#34d399' : '#38bdf8'};margin-bottom:4px;">${badgeText}</div>
                <h2 style="margin:0 0 8px;font-size:${isCompact ? '28px' : '34px'};line-height:1.05;font-weight:900;background:linear-gradient(90deg,#34d399,#fde047,#fb923c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">GRAPPLE CLIMB</h2>
                <p style="margin:0 0 12px;font-size:13px;line-height:1.48;color:#d6d3d1;">
                  Swing from glowing crystals using real pendulum physics! Hold your grapple to hang, pump your swing with <strong>A / D</strong>, and release at the peak of your arc to launch skyward.
                </p>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:left;background:rgba(10,7,16,0.78);border:1px solid rgba(255,255,255,0.1);padding:10px 12px;border-radius:12px;font-size:11px;margin-bottom:14px;color:#e7e5e4;line-height:1.45;">
                  <div>
                    <strong style="color:#34d399;">Hold Click / Space:</strong> Latch & Swing<br>
                    <strong style="color:#fbbf24;">A / D or ⬅️➡️:</strong> Pump Swing Arc<br>
                    <strong style="color:#38bdf8;">Shift / Right-Click:</strong> Reel / Dash
                  </div>
                  <div>
                    <span style="color:#34d399;">●</span> <strong>Emerald:</strong> Classic Pendulum<br>
                    <span style="color:#facc15;">●</span> <strong>Gold:</strong> Turbo Auto-Winch<br>
                    <span style="color:#fb923c;">●</span> <strong>Amber:</strong> Fragile &nbsp; <span style="color:#c084fc;">●</span> <strong>Moving</strong>
                  </div>
                </div>

                <div style="display:flex;gap:9px;flex-wrap:wrap;">
                  ${
                    tutorialCompleted
                      ? `<button id="gc-open-tut" style="flex:1;min-width:125px;padding:12px 14px;border:1px solid rgba(56,189,248,0.55);border-radius:12px;background:rgba(14,116,144,0.4);color:#e0f2fe;font-weight:900;font-size:13px;cursor:pointer;">🎓 Replay Training</button>
                         <button id="gc-go" style="flex:1.4;min-width:160px;padding:12px 18px;border:none;border-radius:12px;background:linear-gradient(135deg,#059669,#ea580c);color:#fff;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 8px 24px rgba(5,150,105,0.4);">${primaryLabel}</button>`
                      : `<button id="gc-open-tut" style="width:100%;padding:13px 18px;border:none;border-radius:12px;background:linear-gradient(135deg,#0284c7,#10b981);color:#fff;font-weight:900;font-size:14.5px;cursor:pointer;box-shadow:0 8px 24px rgba(14,165,233,0.45);">${primaryLabel}</button>`
                  }
                </div>
              </div>
            </div>
          `;
        }

        overlay.style.display = 'flex';
        const goBtn = modal.querySelector('#gc-go');
        if (goBtn) {
          goBtn.onclick = () => {
            sfx.uiClick();
            overlay.style.display = 'none';
            reset();
            state = 'playing';
          };
        }
        const openTutBtn = modal.querySelector('#gc-open-tut');
        if (openTutBtn) {
          openTutBtn.onclick = () => {
            sfx.uiClick();
            overlay.style.display = 'none';
            setupTutorialArena();
          };
        }
      }

      function returnToMenu() {
        sfx.uiClick();
        saveStats();
        state = 'menu';
        hook = null;
        showModal('menu');
      }

      function findBestAnchor(preferX, preferY) {
        let best = null;
        let bestScore = Infinity;
        const maxDist = state === 'tutorial' ? 350 : MAX_ROPE_LEN;
        for (let i = 0; i < anchors.length; i++) {
          const a = anchors[i];
          if (a.broken || a.y > player.y + 55) continue;
          const dPlayer = Math.hypot(a.x - player.x, a.y - player.y);
          if (dPlayer > maxDist || dPlayer < 16) continue;

          const repeatPenalty = a.id === lastAnchorId ? 95 : 0;
          const dPointer = preferX !== null ? Math.hypot(a.x - preferX, a.y - preferY) : 0;
          const metric = (preferX !== null ? dPointer * 0.72 + dPlayer * 0.28 : dPlayer) + repeatPenalty;
          if (metric < bestScore) {
            bestScore = metric;
            best = a;
          }
        }
        return best;
      }

      function latchHook(preferX, preferY) {
        if (state !== 'playing' && state !== 'tutorial') return;
        if (player.hookCooldown > 0) return;

        const best = findBestAnchor(preferX, preferY);
        if (best) {
          const dist = Math.hypot(best.x - player.x, best.y - player.y);
          hook = {
            anchor: best,
            ropeLen: Math.max(MIN_ROPE_LEN, Math.min(MAX_ROPE_LEN, dist * 0.94)),
            reeling: false
          };

          if (state === 'tutorial' && tutStep === 2 && lastAnchorId !== -1 && best.id !== lastAnchorId) {
            advanceTutorialStep();
          }

          if (best.id !== lastAnchorId) {
            swingCombo++;
            lastAnchorId = best.id;
            if (swingCombo >= 2 && state === 'playing') {
              const bonus = swingCombo * 15;
              gemBonus += bonus;
              addFloatingText(best.x, best.y - 20, `${swingCombo}x CHAIN +${bonus}`, '#34d399');
            }
          } else {
            swingCombo = 0;
          }

          sfx.latch(swingCombo);
          spawnParticles(best.x, best.y, best.kind === 'gold' ? '#facc15' : '#34d399', 10, 0.7);
        }
      }

      function releaseHook() {
        if (!hook) return;
        const speed = Math.hypot(player.vx, player.vy);
        if (player.vy < -80 && speed > 220) {
          player.vy *= 1.14;
          player.vx *= 1.08;
          spawnParticles(player.x, player.y, '#38bdf8', 10, 0.8);
        }
        sfx.release(speed);
        player.hookCooldown = state === 'tutorial' ? 0.12 : 0.22;
        hook = null;
      }

      function triggerBoostOrDash() {
        if (state !== 'playing' && state !== 'tutorial') return;
        if (player.stamina < 35) return;

        if (state === 'tutorial' && tutStep === 3) {
          advanceTutorialStep();
        }

        if (hook) {
          player.stamina = Math.max(0, player.stamina - 35);
          const dx = hook.anchor.x - player.x;
          const dy = hook.anchor.y - player.y;
          const dist = Math.hypot(dx, dy) || 1;
          player.vx += (dx / dist) * 440;
          player.vy += (dy / dist) * 480 - 120;
          hook.ropeLen = Math.max(MIN_ROPE_LEN, hook.ropeLen - 85);
          screenShake = 4;
          sfx.reelBoost();
          spawnParticles(player.x, player.y, '#38bdf8', 16, 1.1);
          addFloatingText(player.x, player.y - 18, 'REEL BOOST!', '#38bdf8');
        } else {
          player.stamina = Math.max(0, player.stamina - 45);
          let dirX = 0;
          if (keys['ArrowLeft'] || keys['KeyA']) dirX -= 1;
          if (keys['ArrowRight'] || keys['KeyD']) dirX += 1;
          player.vx = dirX !== 0 ? dirX * 420 : player.vx * 0.7;
          player.vy = Math.min(player.vy, -120) - 340;
          screenShake = 3.5;
          sfx.airDash();
          spawnParticles(player.x, player.y + 10, '#facc15', 16, 1.0);
          addFloatingText(player.x, player.y - 18, 'AIR DASH!', '#facc15');
        }
      }

      // --- RESPONSIVE RESIZE ---
      function resize() {
        const w = Math.max(300, root.clientWidth || 640);
        const h = Math.max(320, root.clientHeight || 500);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (state === 'menu' || state === 'gameover') {
          showModal(state);
        }
      }
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (ro) ro.observe(root);
      window.addEventListener('resize', resize);
      document.addEventListener('fullscreenchange', resize);
      resize();

      // --- INPUT LISTENERS ---
      function updatePointerWorld(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const w = canvas.clientWidth || 640;
        const h = canvas.clientHeight || 500;
        const camY = getCameraY(h);
        pointerWorld.x = clientX - rect.left - w * 0.5;
        pointerWorld.y = clientY - rect.top + camY;
        pointerWorld.active = true;
      }

      function onPointerDown(e) {
        if (state !== 'playing' && state !== 'tutorial') return;
        initAudio();
        updatePointerWorld(e.clientX, e.clientY);
        if (e.button === 2) {
          triggerBoostOrDash();
        } else if (!hook) {
          latchHook(pointerWorld.x, pointerWorld.y);
        }
      }

      function onPointerMove(e) {
        updatePointerWorld(e.clientX, e.clientY);
      }

      function onPointerUp(e) {
        if (e.button === 0) releaseHook();
      }

      function onContextMenu(e) {
        e.preventDefault();
      }

      function onKeyDown(e) {
        keys[e.code] = true;
        if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') {
          e.preventDefault();
          if ((state === 'playing' || state === 'tutorial') && !hook) {
            latchHook(pointerWorld.active ? pointerWorld.x : null, pointerWorld.active ? pointerWorld.y : null);
          }
        } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
          e.preventDefault();
          triggerBoostOrDash();
        } else if (e.code === 'KeyR' && state !== 'loading') {
          overlay.style.display = 'none';
          if (state === 'tutorial' || !tutorialCompleted) setupTutorialArena();
          else {
            reset();
            state = 'playing';
          }
        } else if (e.code === 'KeyT' && state !== 'loading') {
          overlay.style.display = 'none';
          setupTutorialArena();
        } else if (e.code === 'KeyM') {
          muted = !muted;
          muteBtn.innerText = muted ? 'SFX: OFF' : 'SFX: ON';
        } else if (e.code === 'Escape' && (state === 'playing' || state === 'tutorial')) {
          returnToMenu();
        } else if (e.code === 'KeyF') {
          if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
        }
      }

      function onKeyUp(e) {
        keys[e.code] = false;
        if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') {
          releaseHook();
        }
      }

      const handleBeforeUnload = () => saveStats();

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('contextmenu', onContextMenu);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('keydown', onKeyDown, { passive: false });
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('beforeunload', handleBeforeUnload);

      menuBtn.onclick = () => {
        if (state !== 'loading') returnToMenu();
      };
      tutBtn.onclick = () => {
        if (state === 'loading') return;
        sfx.uiClick();
        overlay.style.display = 'none';
        setupTutorialArena();
      };
      muteBtn.onclick = () => {
        muted = !muted;
        muteBtn.innerText = muted ? 'SFX: OFF' : 'SFX: ON';
        if (!muted) sfx.uiClick();
      };
      restartBtn.onclick = () => {
        if (state === 'loading') return;
        sfx.uiClick();
        overlay.style.display = 'none';
        if (state === 'tutorial' || !tutorialCompleted) setupTutorialArena();
        else {
          reset();
          state = 'playing';
        }
      };
      fsBtn.onclick = () => {
        sfx.uiClick();
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      };

      const playtimeInterval = setInterval(() => {
        if (state === 'playing') {
          totalPlaytimeSec++;
          if (playtimeEl) playtimeEl.innerText = formatPlaytime(totalPlaytimeSec);
          if (totalPlaytimeSec % 5 === 0) saveStats();
        }
      }, 1000);

      // --- UPDATE SIMULATION ---
      function update(dt) {
        const isTut = state === 'tutorial';
        magmaWaveTime += dt * 3.2;
        if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 24);
        if (player.hookCooldown > 0) player.hookCooldown = Math.max(0, player.hookCooldown - dt);

        player.stamina = Math.min(100, player.stamina + (isTut ? 45 : hook ? 16 : 26) * dt);

        for (let i = 0; i < anchors.length; i++) {
          const a = anchors[i];
          a.pulse += dt * 4;
          if (a.kind === 'moving' && !a.broken) {
            a.x = a.baseX + Math.sin(magmaWaveTime * 0.45 * a.moveSpeed + a.phase) * a.moveRange;
          }
        }

        const steerInput =
          (keys['ArrowRight'] || keys['KeyD'] ? 1 : 0) -
          (keys['ArrowLeft'] || keys['KeyA'] ? 1 : 0);

        if (isTut && hook) {
          if (tutStep === 0) {
            tutStepProgress += dt / 0.5;
            updateTutorialBanner();
            if (tutStepProgress >= 1) advanceTutorialStep();
          } else if (tutStep === 1 && steerInput !== 0) {
            tutStepProgress += dt / 0.85;
            updateTutorialBanner();
            if (tutStepProgress >= 1) advanceTutorialStep();
          }
        }

        if (hook) {
          const a = hook.anchor;
          if (a.kind === 'amber') {
            a.timer -= dt;
            if (a.timer <= 0) {
              a.broken = true;
              sfx.amberCrack();
              spawnParticles(a.x, a.y, '#fb923c', 18, 1.0);
              addFloatingText(a.x, a.y, 'SHATTERED!', '#fb923c');
              releaseHook();
            }
          }
        }

        if (hook) {
          const a = hook.anchor;
          player.vy += 860 * dt;

          const dx = player.x - a.x;
          const dy = player.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const nx = dx / dist;
          const ny = dy / dist;
          const tx = -ny;
          const ty = nx;

          if (steerInput !== 0) {
            const pumpForce = 780;
            player.vx += tx * steerInput * pumpForce * dt * (ny > 0 ? 1 : -0.5);
            player.vy += ty * steerInput * pumpForce * dt * (ny > 0 ? 1 : -0.5);
          }

          const winchRate = isTut && tutStep <= 1 ? 0 : a.kind === 'gold' ? 235 : 68;
          hook.ropeLen = Math.max(MIN_ROPE_LEN, hook.ropeLen - winchRate * dt);

          player.x += player.vx * dt;
          player.y += player.vy * dt;

          const newDx = player.x - a.x;
          const newDy = player.y - a.y;
          const newDist = Math.hypot(newDx, newDy) || 1;
          if (newDist > hook.ropeLen) {
            const cnx = newDx / newDist;
            const cny = newDy / newDist;
            player.x = a.x + cnx * hook.ropeLen;
            player.y = a.y + cny * hook.ropeLen;

            const radialVel = player.vx * cnx + player.vy * cny;
            if (radialVel > 0) {
              player.vx -= radialVel * cnx;
              player.vy -= radialVel * cny;
            }
          }

          player.vx *= 0.994;
          player.vy *= 0.994;

          if (newDist <= MIN_ROPE_LEN + 4 && a.kind === 'gold') {
            player.vy = Math.min(player.vy, -460);
            spawnParticles(a.x, a.y, '#facc15', 14, 0.9);
            releaseHook();
          }
        } else {
          player.vy += 880 * dt;
          player.vx += steerInput * 620 * dt;
          player.vx *= 0.986;
          player.x += player.vx * dt;
          player.y += player.vy * dt;
        }

        if (player.x - player.r < -CAVERN_HALF_W) {
          player.x = -CAVERN_HALF_W + player.r;
          player.vx = Math.abs(player.vx) * 0.68;
          spawnParticles(player.x - player.r, player.y, '#94a3b8', 6, 0.5);
        } else if (player.x + player.r > CAVERN_HALF_W) {
          player.x = CAVERN_HALF_W - player.r;
          player.vx = -Math.abs(player.vx) * 0.68;
          spawnParticles(player.x + player.r, player.y, '#94a3b8', 6, 0.5);
        }

        if (isTut && player.y + player.r > tutSafetyFloorY) {
          player.y = tutSafetyFloorY - player.r;
          if (player.vy > 0) player.vy = 0;
          player.vx *= 0.85;
        }

        player.trail.push({ x: player.x, y: player.y });
        if (player.trail.length > 12) player.trail.shift();

        let prevX = player.x;
        let prevY = player.y;
        for (let i = 0; i < player.scarf.length; i++) {
          const seg = player.scarf[i];
          seg.x += (prevX - seg.x) * Math.min(1, dt * 24) - player.vx * 0.012;
          seg.y += (prevY + 5 - seg.y) * Math.min(1, dt * 24);
          prevX = seg.x;
          prevY = seg.y;
        }

        for (let i = 0; i < thermalVents.length; i++) {
          const v = thermalVents[i];
          v.phase += dt * 6;
          if (
            Math.abs(player.x - v.x) < v.w * 0.5 + player.r &&
            player.y < v.y &&
            player.y > v.y - v.h
          ) {
            player.vy -= 1250 * dt;
            player.stamina = Math.min(100, player.stamina + 45 * dt);
            if (Math.random() < 0.25) {
              spawnParticles(player.x, player.y + 10, '#38bdf8', 2, 0.5);
            }
          }
        }

        for (let i = 0; i < mushrooms.length; i++) {
          const m = mushrooms[i];
          if (m.bounceAnim > 0) m.bounceAnim = Math.max(0, m.bounceAnim - dt * 4);
          if (
            player.vy > 0 &&
            Math.abs(player.x - m.x) < m.w * 0.52 + player.r &&
            Math.abs(player.y + player.r - m.y) < 16
          ) {
            player.vy = -640;
            player.stamina = Math.min(100, player.stamina + 40);
            m.bounceAnim = 1;
            hook = null;
            screenShake = 4;
            sfx.mushroom();
            spawnParticles(m.x, m.y - 6, '#f43f5e', 14, 0.9);
            addFloatingText(m.x, m.y - 22, 'BOUNCE +STAMINA', '#fb7185');
          }
        }

        for (let i = 0; i < gems.length; i++) {
          const g = gems[i];
          g.bob += dt * 4;
          if (!g.taken && Math.hypot(player.x - g.x, player.y - g.y) < player.r + g.r + 6) {
            g.taken = true;
            if (!isTut) gemBonus += 50;
            player.stamina = Math.min(100, player.stamina + 30);
            sfx.gem();
            spawnParticles(g.x, g.y, '#38bdf8', 14, 0.85);
            addFloatingText(g.x, g.y - 16, isTut ? '+ENERGY' : '+50m', '#38bdf8');
          }
        }

        if (!isTut) {
          if (-player.y > maxHeight) maxHeight = -player.y;
          score = Math.floor(maxHeight * 0.25) + gemBonus;
          if (score > highScore) {
            highScore = score;
            saveStats();
          }

          while (highestGeneratedY > player.y - 950) {
            highestGeneratedY -= 128;
            generateRow(highestGeneratedY);
          }

          const magmaSpeed = 62 + Math.min(115, maxHeight * 0.012);
          magmaY -= magmaSpeed * dt;
          magmaY = Math.min(magmaY, player.y + 410);

          hazardTimer -= dt;
          if (hazardTimer <= 0) {
            hazards.push({
              x: (Math.random() * 2 - 1) * (CAVERN_HALF_W - 28),
              y: player.y - 540,
              vy: 265 + Math.min(140, maxHeight * 0.015),
              r: 15,
              rot: 0
            });
            hazardTimer = Math.max(1.05, 2.5 - maxHeight * 0.0002);
          }

          for (let i = hazards.length - 1; i >= 0; i--) {
            const b = hazards[i];
            b.y += b.vy * dt;
            b.rot += dt * 4;
            if (Math.random() < 0.4) {
              particles.push({
                x: b.x + (Math.random() - 0.5) * 10,
                y: b.y - b.r,
                vx: (Math.random() - 0.5) * 30,
                vy: -40 - Math.random() * 40,
                life: 0.7,
                decay: 2.2,
                size: 2.5,
                color: '#f97316'
              });
            }
            if (Math.hypot(player.x - b.x, player.y - b.y) < player.r + b.r - 3) {
              state = 'gameover';
              saveStats();
              sfx.gameOver();
              showModal('gameover');
              return;
            }
            if (b.y > magmaY + 60) hazards.splice(i, 1);
          }

          if (player.y + player.r > magmaY + 4) {
            state = 'gameover';
            saveStats();
            spawnParticles(player.x, magmaY, '#fde047', 32, 1.4);
            sfx.gameOver();
            showModal('gameover');
          }
        }

        embers.forEach((em) => {
          em.y -= em.vy * dt;
          em.x += Math.sin(magmaWaveTime + em.y * 0.02) * 18 * dt;
          if (em.y < player.y - 450) {
            em.y = isTut ? tutSafetyFloorY : magmaY - 10;
            em.x = (Math.random() * 2 - 1) * CAVERN_HALF_W;
          }
        });

        particles.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= p.decay * dt;
        });
        particles = particles.filter((p) => p.life > 0);

        floatingTexts.forEach((ft) => {
          ft.y -= 36 * dt;
          ft.life -= 1.05 * dt;
        });
        floatingTexts = floatingTexts.filter((ft) => ft.life > 0);
      }

      function getCameraY(h) {
        return state === 'tutorial' ? player.y - h * 0.42 : player.y - h * 0.56;
      }

      // --- PRESET TUTORIAL SANCTUARY BACKGROUND RENDERER ---
      function renderTutorialPresetBackground(w, h, camY) {
        const tutSky = ctx.createLinearGradient(0, 0, 0, h);
        tutSky.addColorStop(0, '#040914');
        tutSky.addColorStop(0.55, '#0b192c');
        tutSky.addColorStop(1, '#102a43');
        ctx.fillStyle = tutSky;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
        ctx.lineWidth = 1;
        const gridSize = 48;
        const offsetX = (w * 0.5) % gridSize;
        const offsetY = (-camY) % gridSize;
        ctx.beginPath();
        for (let gx = offsetX; gx < w; gx += gridSize) {
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
        }
        for (let gy = offsetY; gy < h; gy += gridSize) {
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
        }
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(w * 0.5, -camY);

        ctx.fillStyle = 'rgba(15, 32, 56, 0.75)';
        ctx.fillRect(-175, -750, 32, 900);
        ctx.fillRect(143, -750, 32, 900);

        ctx.font = '800 11px system-ui, sans-serif';
        ctx.textAlign = 'right';
        for (let altY = 0; altY >= -700; altY -= 150) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
          ctx.setLineDash([4, 6]);
          ctx.beginPath();
          ctx.moveTo(-CAVERN_HALF_W + 12, altY);
          ctx.lineTo(CAVERN_HALF_W - 12, altY);
          ctx.stroke();
          ctx.fillStyle = 'rgba(125, 211, 252, 0.45)';
          ctx.fillText(`ZONE ${Math.abs(altY / 150) + 1}`, CAVERN_HALF_W - 14, altY - 5);
        }
        ctx.setLineDash([]);

        ctx.textAlign = 'center';
        if (tutStep === 0) {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.95)';
          ctx.font = '800 12.5px system-ui, sans-serif';
          ctx.fillText('▼ HOLD CLICK OR SPACE TO LATCH HERE ▼', 0, -94);
        } else if (tutStep === 1) {
          ctx.fillStyle = 'rgba(251, 191, 36, 0.95)';
          ctx.font = '800 12.5px system-ui, sans-serif';
          ctx.fillText('◀ HOLD [A]   PUMP SWING   HOLD [D] ▶', 0, -96);
        } else if (tutStep === 2) {
          ctx.fillStyle = 'rgba(250, 204, 21, 0.95)';
          ctx.font = '800 12.5px system-ui, sans-serif';
          ctx.fillText('★ RELEASE AT PEAK & CATCH GOLD CRYSTAL ★', 105, -246);
        }

        const floorGrad = ctx.createLinearGradient(0, tutSafetyFloorY, 0, tutSafetyFloorY + 260);
        floorGrad.addColorStop(0, '#0ea5e9');
        floorGrad.addColorStop(0.05, '#1e293b');
        floorGrad.addColorStop(1, '#090d16');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(-CAVERN_HALF_W, tutSafetyFloorY, CAVERN_HALF_W * 2, 420);

        ctx.fillStyle = '#38bdf8';
        ctx.font = '800 11px system-ui, sans-serif';
        ctx.fillText('SAFE TRAINING FLOOR — BOUNCE ON MUSHROOMS TO LAUNCH BACK UP', 0, tutSafetyFloorY + 22);
        ctx.restore();
      }

      // --- RENDER PIPELINE ---
      function render() {
        const w = canvas.clientWidth || 640;
        const h = canvas.clientHeight || 500;
        const isTut = state === 'tutorial';
        ctx.clearRect(0, 0, w, h);

        const camY = getCameraY(h);

        if (isTut) {
          renderTutorialPresetBackground(w, h, camY);
        } else {
          const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
          skyGrad.addColorStop(0, '#090612');
          skyGrad.addColorStop(0.55, '#170d16');
          skyGrad.addColorStop(1, '#2b110d');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, w, h);

          const screenMagmaY = magmaY - camY;
          if (screenMagmaY < h + 250) {
            const glowGrad = ctx.createLinearGradient(0, Math.max(0, screenMagmaY - 220), 0, h);
            glowGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
            glowGrad.addColorStop(1, 'rgba(234, 88, 12, 0.34)');
            ctx.fillStyle = glowGrad;
            ctx.fillRect(0, 0, w, h);
          }
        }

        ctx.save();
        if (screenShake > 0) {
          ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
        }
        ctx.translate(w * 0.5, -camY);

        if (!isTut) {
          bgPillars.forEach((pil) => {
            const py = camY * (1 - pil.depth);
            ctx.fillStyle = `rgba(14, 10, 20, ${0.45 + pil.depth * 0.35})`;
            ctx.fillRect(pil.x - pil.w * 0.5, camY, pil.w, h);
            ctx.fillStyle = 'rgba(251, 146, 60, 0.05)';
            ctx.fillRect(pil.x - 2, camY + ((py * 0.3) % 120), 4, h);
          });
        }

        ctx.fillStyle = isTut ? '#060c18' : '#0c0812';
        ctx.fillRect(-CAVERN_HALF_W - 600, camY - 50, 600, h + 100);
        ctx.fillRect(CAVERN_HALF_W, camY - 50, 600, h + 100);

        ctx.strokeStyle = isTut ? 'rgba(56, 189, 248, 0.55)' : 'rgba(249, 115, 22, 0.42)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-CAVERN_HALF_W, camY - 50);
        ctx.lineTo(-CAVERN_HALF_W, camY + h + 50);
        ctx.moveTo(CAVERN_HALF_W, camY - 50);
        ctx.lineTo(CAVERN_HALF_W, camY + h + 50);
        ctx.stroke();

        if (!isTut) {
          ctx.fillStyle = '#140e1d';
          wallLedgesLeft.forEach((wl) => {
            if (wl.y < camY - 120 || wl.y > camY + h + 120) return;
            ctx.beginPath();
            ctx.moveTo(-CAVERN_HALF_W, wl.y);
            ctx.lineTo(-CAVERN_HALF_W + wl.protrusion, wl.y + wl.h * 0.5);
            ctx.lineTo(-CAVERN_HALF_W, wl.y + wl.h);
            ctx.closePath();
            ctx.fill();
          });
          wallLedgesRight.forEach((wl) => {
            if (wl.y < camY - 120 || wl.y > camY + h + 120) return;
            ctx.beginPath();
            ctx.moveTo(CAVERN_HALF_W, wl.y);
            ctx.lineTo(CAVERN_HALF_W - wl.protrusion, wl.y + wl.h * 0.5);
            ctx.lineTo(CAVERN_HALF_W, wl.y + wl.h);
            ctx.closePath();
            ctx.fill();
          });
        }

        thermalVents.forEach((v) => {
          if (v.y < camY - 200 || v.y - v.h > camY + h + 100) return;
          const ventGrad = ctx.createLinearGradient(0, v.y, 0, v.y - v.h);
          ventGrad.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
          ventGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = ventGrad;
          ctx.fillRect(v.x - v.w * 0.5, v.y - v.h, v.w, v.h);

          ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
          ctx.lineWidth = 2;
          for (let s = -1; s <= 1; s++) {
            const offset = (v.phase * 25 + s * 40) % v.h;
            ctx.beginPath();
            ctx.moveTo(v.x + s * 13, v.y - offset);
            ctx.lineTo(v.x + s * 13, Math.max(v.y - v.h, v.y - offset - 22));
            ctx.stroke();
          }
        });

        if (!hook && (state === 'playing' || isTut) && player.hookCooldown <= 0) {
          const candidate = findBestAnchor(
            pointerWorld.active ? pointerWorld.x : null,
            pointerWorld.active ? pointerWorld.y : null
          );
          if (candidate) {
            ctx.save();
            ctx.setLineDash([6, 6]);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(player.x, player.y);
            ctx.lineTo(candidate.x, candidate.y);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(candidate.x, candidate.y, candidate.r + 8 + Math.sin(magmaWaveTime * 2) * 2.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }

        anchors.forEach((a) => {
          if (a.broken || a.y < camY - 80 || a.y > camY + h + 80) return;
          const colors = {
            emerald: { core: '#34d399', rim: '#a7f3d0', glow: 'rgba(52, 211, 153, 0.65)' },
            gold: { core: '#facc15', rim: '#fef08a', glow: 'rgba(250, 204, 21, 0.75)' },
            amber: { core: '#fb923c', rim: '#fed7aa', glow: 'rgba(251, 146, 60, 0.7)' },
            moving: { core: '#c084fc', rim: '#f3e8ff', glow: 'rgba(192, 132, 252, 0.7)' }
          };
          const col = colors[a.kind] || colors.emerald;

          ctx.save();
          ctx.translate(a.x, a.y);
          ctx.shadowColor = col.glow;
          ctx.shadowBlur = 16;
          ctx.fillStyle = col.core;

          ctx.beginPath();
          ctx.moveTo(0, -a.r - 3);
          ctx.lineTo(a.r + 2, 0);
          ctx.lineTo(0, a.r + 3);
          ctx.lineTo(-a.r - 2, 0);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = col.rim;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          if (a.kind === 'amber' && a.timer < 1.15) {
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, a.r + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (a.timer / 1.15));
            ctx.stroke();
          }
          ctx.restore();
        });

        mushrooms.forEach((m) => {
          if (m.y < camY - 80 || m.y > camY + h + 80) return;
          const scale = 1 + m.bounceAnim * 0.38;
          ctx.save();
          ctx.translate(m.x, m.y);
          ctx.scale(scale, 1 / scale);

          ctx.fillStyle = '#fde68a';
          ctx.fillRect(-7, -2, 14, 14);

          ctx.shadowColor = '#f43f5e';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.ellipse(0, 0, m.w * 0.5, m.h * 0.7, 0, Math.PI, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffe4e6';
          ctx.beginPath();
          ctx.arc(-10, -5, 3, 0, Math.PI * 2);
          ctx.arc(8, -6, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        gems.forEach((g) => {
          if (g.taken || g.y < camY - 80 || g.y > camY + h + 80) return;
          const by = g.y + Math.sin(g.bob) * 4;
          ctx.save();
          ctx.translate(g.x, by);
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(0, -g.r);
          ctx.lineTo(g.r * 0.8, 0);
          ctx.lineTo(0, g.r);
          ctx.lineTo(-g.r * 0.8, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        });

        if (hook) {
          const a = hook.anchor;
          ctx.save();
          ctx.strokeStyle = a.kind === 'gold' ? '#facc15' : '#38bdf8';
          ctx.lineWidth = 3.5;
          ctx.shadowColor = a.kind === 'gold' ? '#facc15' : '#38bdf8';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(player.x, player.y);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();

          ctx.translate(a.x, a.y);
          ctx.rotate(Math.atan2(a.y - player.y, a.x - player.x));
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 9, -Math.PI * 0.65, Math.PI * 0.65);
          ctx.stroke();
          ctx.restore();
        }

        if (!isTut) {
          hazards.forEach((b) => {
            if (b.y < camY - 20) {
              ctx.save();
              ctx.fillStyle = '#ef4444';
              ctx.beginPath();
              ctx.moveTo(b.x, camY + 14);
              ctx.lineTo(b.x - 9, camY + 30);
              ctx.lineTo(b.x + 9, camY + 30);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
              return;
            }
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(b.rot);
            ctx.shadowColor = '#f97316';
            ctx.shadowBlur = 16;
            ctx.fillStyle = '#292524';
            ctx.strokeStyle = '#f97316';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            for (let k = 0; k < 7; k++) {
              const ang = (k / 7) * Math.PI * 2;
              const rad = b.r * (k % 2 === 0 ? 1.05 : 0.82);
              if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
              else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          });
        }

        player.trail.forEach((pt, idx) => {
          const ratio = (idx + 1) / player.trail.length;
          ctx.fillStyle = `rgba(56, 189, 248, ${ratio * 0.22})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, player.r * ratio * 0.8, 0, Math.PI * 2);
          ctx.fill();
        });

        if (player.scarf.length > 1) {
          ctx.save();
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(player.x, player.y + 2);
          player.scarf.forEach((s) => ctx.lineTo(s.x, s.y));
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(player.x, player.y);
        const tilt = Math.max(-0.5, Math.min(0.5, player.vx * 0.0012));
        ctx.rotate(tilt);
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, 0, player.r, 0, Math.PI * 2);
        ctx.fill();

        const lookDir = player.vx >= 0 ? 1 : -1;
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.roundRect(lookDir > 0 ? 1 : -11, -5, 10, 7, 3.5);
        ctx.fill();
        ctx.restore();

        embers.forEach((em) => {
          ctx.fillStyle = isTut ? `rgba(125, 211, 252, ${em.alpha * 0.7})` : `rgba(253, 224, 71, ${em.alpha})`;
          ctx.beginPath();
          ctx.arc(em.x, em.y, em.size, 0, Math.PI * 2);
          ctx.fill();
        });

        particles.forEach((p) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        floatingTexts.forEach((ft) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, ft.life);
          ctx.font = '800 14px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
          ctx.restore();
        });

        if (!isTut) {
          ctx.save();
          const magmaBodyGrad = ctx.createLinearGradient(0, magmaY - 12, 0, magmaY + 260);
          magmaBodyGrad.addColorStop(0, '#fef08a');
          magmaBodyGrad.addColorStop(0.08, '#f97316');
          magmaBodyGrad.addColorStop(0.35, '#dc2626');
          magmaBodyGrad.addColorStop(1, '#450a0a');

          ctx.shadowColor = '#f97316';
          ctx.shadowBlur = 28;
          ctx.fillStyle = magmaBodyGrad;

          ctx.beginPath();
          ctx.moveTo(-CAVERN_HALF_W, magmaY + 600);
          for (let wx = -CAVERN_HALF_W; wx <= CAVERN_HALF_W; wx += 18) {
            const waveY =
              magmaY +
              Math.sin(wx * 0.032 + magmaWaveTime) * 7 +
              Math.cos(wx * 0.075 - magmaWaveTime * 1.4) * 4;
            ctx.lineTo(wx, waveY);
          }
          ctx.lineTo(CAVERN_HALF_W, magmaY + 600);
          ctx.closePath();
          ctx.fill();

          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(28, 15, 12, 0.72)';
          for (let cx = -CAVERN_HALF_W + 25; cx < CAVERN_HALF_W - 25; cx += 72) {
            const crustY = magmaY + Math.sin(cx * 0.032 + magmaWaveTime) * 7 + 4;
            ctx.beginPath();
            ctx.ellipse(cx + Math.sin(magmaWaveTime * 0.5 + cx) * 8, crustY, 22, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        ctx.restore();

        if (isTut) {
          modeTagEl.textContent = 'TRAINING MODE';
          modeTagEl.style.color = '#38bdf8';
          scoreEl.textContent = `${Math.min(4, tutStep + 1)}/4`;
          magmaDistEl.textContent = 'SAFE ZONE';
          magmaDistEl.style.color = '#34d399';
        } else {
          modeTagEl.textContent = 'ALTITUDE';
          modeTagEl.style.color = '#fb923c';
          scoreEl.textContent = `${score}m`;
          const distToMagma = Math.max(0, Math.round((magmaY - player.y) * 0.25));
          if (distToMagma < 22) {
            magmaDistEl.textContent = `${distToMagma}m (DANGER!)`;
            magmaDistEl.style.color = '#ef4444';
          } else {
            magmaDistEl.textContent = `${distToMagma}m`;
            magmaDistEl.style.color = '#fb923c';
          }
        }

        bestEl.textContent = `${highScore}m`;
        staminaBarEl.style.width = `${Math.round(player.stamina)}%`;

        if (swingCombo >= 2 && !isTut) {
          comboBadgeEl.style.display = 'inline-block';
          comboBadgeEl.textContent = `${swingCombo}x CHAIN`;
        } else {
          comboBadgeEl.style.display = 'none';
        }

        if (player.hookCooldown > 0) {
          cooldownTagEl.textContent = 'RECHARGING...';
          cooldownTagEl.style.color = '#fb923c';
        } else if (hook) {
          cooldownTagEl.textContent = 'SWINGING';
          cooldownTagEl.style.color = '#34d399';
        } else {
          cooldownTagEl.textContent = 'HOOK READY';
          cooldownTagEl.style.color = '#38bdf8';
        }
      }

      // --- MAIN ANIMATION LOOP ---
      let last = performance.now();
      let raf = 0;
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (state === 'playing' || state === 'tutorial') update(dt);
        render();
        raf = requestAnimationFrame(loop);
      }

      reset();
      render();

      // --- LOADING SCREEN BOOT SEQUENCE ---
      let loadProgress = 0;
      const loadStages = [
        'Pressurizing Magma Vents...',
        'Calibrating Pendulum Cable Tension...',
        'Seeding Cavern Crystals...',
        'Expedition Ready!'
      ];

      const loadingInterval = setInterval(() => {
        loadProgress += 12;
        if (loadProgress > 100) loadProgress = 100;

        const bar = document.getElementById('gc-load-bar');
        const status = document.getElementById('gc-load-status');
        if (bar) bar.style.width = `${loadProgress}%`;
        if (status) {
          const idx = Math.min(loadStages.length - 1, Math.floor((loadProgress / 100) * loadStages.length));
          status.innerText = `${loadStages[idx]} ${loadProgress}%`;
        }

        if (loadProgress >= 100) {
          clearInterval(loadingInterval);
          setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
              loadingScreen.style.display = 'none';
              state = 'menu';
              showModal('menu');
            }, 320);
          }, 180);
        }
      }, 65);

      raf = requestAnimationFrame(loop);

      // --- CLEANUP ---
      return () => {
        saveStats();
        clearInterval(loadingInterval);
        clearInterval(playtimeInterval);
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener('resize', resize);
        document.removeEventListener('fullscreenchange', resize);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('beforeunload', handleBeforeUnload);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('contextmenu', onContextMenu);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
      };
    }
  });
})();
