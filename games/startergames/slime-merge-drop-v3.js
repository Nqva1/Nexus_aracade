(function () {
  // Procedural 512x512 Cover Artwork (Alchemist Flask Overflowing with Royal Crowned Slimes)
  function createSlimeMergeIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Warm Alchemist Apothecary Background
    const bg = ctx.createRadialGradient(256, 210, 20, 256, 256, 390);
    bg.addColorStop(0, '#451a03');
    bg.addColorStop(0.55, '#261107');
    bg.addColorStop(1, '#0e0704');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Emerald & Gold Arcane Aura
    const aura = ctx.createRadialGradient(256, 280, 10, 256, 280, 240);
    aura.addColorStop(0, 'rgba(16, 185, 129, 0.32)');
    aura.addColorStop(0.6, 'rgba(250, 204, 21, 0.14)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 512, 512);

    // Floating Arcane Sparkles
    for (let i = 0; i < 36; i++) {
      const sx = (i * 173 + 40) % 512;
      const sy = (i * 257 + 20) % 512;
      const r = (i % 3 === 0) ? 3.2 : 1.8;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#6ee7b7';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glass Alchemist Jar Silhouette
    ctx.save();
    ctx.fillStyle = 'rgba(254, 243, 199, 0.08)';
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(108, 128);
    ctx.lineTo(132, 152);
    ctx.lineTo(132, 428);
    ctx.quadraticCurveTo(132, 456, 160, 456);
    ctx.lineTo(352, 456);
    ctx.quadraticCurveTo(380, 456, 380, 428);
    ctx.lineTo(380, 152);
    ctx.lineTo(404, 128);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    function drawArtworkSlime(x, y, r, mainCol, rimCol, eyeCol, hasCrown) {
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = mainCol;
      ctx.shadowBlur = 24;

      const grad = ctx.createRadialGradient(-r * 0.28, -r * 0.32, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.22, mainCol);
      grad.addColorStop(1, rimCol);

      ctx.fillStyle = grad;
      ctx.strokeStyle = rimCol;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Glossy Highlight
      ctx.fillStyle = 'rgba(255,255,255,0.48)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.32, -r * 0.34, r * 0.28, r * 0.14, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Cute Eyes & Smile
      ctx.fillStyle = eyeCol;
      ctx.beginPath();
      ctx.arc(-r * 0.32, -r * 0.04, r * 0.11, 0, Math.PI * 2);
      ctx.arc(r * 0.32, -r * 0.04, r * 0.11, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = eyeCol;
      ctx.lineWidth = Math.max(3, r * 0.05);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, r * 0.08, r * 0.18, 0.2, Math.PI - 0.2);
      ctx.stroke();

      if (hasCrown) {
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-28, -r + 4);
        ctx.lineTo(-20, -r - 28);
        ctx.lineTo(0, -r - 12);
        ctx.lineTo(20, -r - 28);
        ctx.lineTo(28, -r + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // Stacked Slimes Inside Jar
    drawArtworkSlime(198, 386, 56, '#34d399', '#059669', '#022c22', false);
    drawArtworkSlime(314, 384, 58, '#60a5fa', '#2563eb', '#172554', false);
    drawArtworkSlime(256, 272, 84, '#f472b6', '#db2777', '#500724', true);
    // Dropping Lemon Slime at Top
    drawArtworkSlime(256, 118, 38, '#facc15', '#ca8a04', '#422006', false);

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'slime-merge-drop',
    title: 'Slime Merge Drop',
    description: 'Drop bouncy slimes in 1P Solo, 2P Local Versus, or VS AI (5 Tiers + Unbeatable God Mode), fuse matching colors into King Slimes, and use Jar Shake!',
    category: 'Puzzle',
    icon: createSlimeMergeIcon(),
    bannerGradient: 'linear-gradient(135deg, #10b981 0%, #047857 55%, #b45309 100%)',
    controls: [
      '1P Solo / VS AI: Mouse / Touch / A-D / Left-Right Aim | Click / Space / W / Up Drop | S / Down / E Shake | Q Swap',
      '2P Versus — Player 1 (Left Jar): A / D Aim | W Drop | S Shake | Q Swap',
      '2P Versus — Player 2 (Right Jar): Left / Right Aim | Up Arrow Drop | Down Arrow Shake | Slash (/) Swap',
      'P Key — Pause | R Key — Restart | M Key — Mute | F Key — Fullscreen'
    ],
    start: function (container) {
      'use strict';

      const HIGHSCORE_KEY = 'slime-merge-drop_highscore';
      const PLAYTIME_KEY = 'slime-merge-drop_playtime';
      const SLOTS_KEY = 'slime-merge-drop_slots';

      const SLIMES = [
        { name: 'Mint', r: 15, color: '#34d399', rim: '#059669', eye: '#022c22', pts: 5 },
        { name: 'Berry', r: 21, color: '#60a5fa', rim: '#2563eb', eye: '#172554', pts: 12 },
        { name: 'Lemon', r: 27, color: '#facc15', rim: '#ca8a04', eye: '#422006', pts: 25 },
        { name: 'Peach', r: 34, color: '#fb923c', rim: '#ea580c', eye: '#431407', pts: 50 },
        { name: 'Grape', r: 42, color: '#c084fc', rim: '#9333ea', eye: '#2e1065', pts: 100 },
        { name: 'Aqua', r: 50, color: '#22d3ee', rim: '#0891b2', eye: '#083344', pts: 200 },
        { name: 'Ruby', r: 59, color: '#f87171', rim: '#dc2626', eye: '#450a0a', pts: 400 },
        { name: 'Gold', r: 69, color: '#fbbf24', rim: '#d97706', eye: '#451a03', pts: 800, crown: true },
        { name: 'King', r: 80, color: '#f472b6', rim: '#db2777', eye: '#500724', pts: 1600, crown: true }
      ];

      // 5 AI Levels + Insane God Mode
      const AI_LEVELS = {
        1: {
          name: 'Lv.1 Novice',
          color: '#6ee7b7',
          thinkDelay: 1.35,
          aimSpeed: 0.72,
          aimJitter: 0.24,
          smartMatchChance: 0.25,
          smartStackChance: 0.20,
          useSwapChance: 0.05,
          shakeDangerRatio: 0.96,
          dropCd: 0.85,
          scoreMult: 0.85,
          godMode: false
        },
        2: {
          name: 'Lv.2 Apprentice',
          color: '#93c5fd',
          thinkDelay: 0.92,
          aimSpeed: 0.95,
          aimJitter: 0.14,
          smartMatchChance: 0.52,
          smartStackChance: 0.45,
          useSwapChance: 0.25,
          shakeDangerRatio: 0.90,
          dropCd: 0.68,
          scoreMult: 1.0,
          godMode: false
        },
        3: {
          name: 'Lv.3 Alchemist',
          color: '#fde047',
          thinkDelay: 0.60,
          aimSpeed: 1.25,
          aimJitter: 0.07,
          smartMatchChance: 0.76,
          smartStackChance: 0.70,
          useSwapChance: 0.55,
          shakeDangerRatio: 0.84,
          dropCd: 0.56,
          scoreMult: 1.15,
          godMode: false
        },
        4: {
          name: 'Lv.4 Master',
          color: '#fb923c',
          thinkDelay: 0.36,
          aimSpeed: 1.65,
          aimJitter: 0.025,
          smartMatchChance: 0.92,
          smartStackChance: 0.88,
          useSwapChance: 0.82,
          shakeDangerRatio: 0.78,
          dropCd: 0.46,
          scoreMult: 1.35,
          godMode: false
        },
        5: {
          name: 'Lv.5 Grandmaster',
          color: '#f472b6',
          thinkDelay: 0.18,
          aimSpeed: 2.30,
          aimJitter: 0.005,
          smartMatchChance: 0.99,
          smartStackChance: 0.96,
          useSwapChance: 0.95,
          shakeDangerRatio: 0.72,
          dropCd: 0.36,
          scoreMult: 1.6,
          godMode: false
        },
        6: {
          name: '☠️ GOD MODE',
          color: '#ef4444',
          thinkDelay: 0.04,
          aimSpeed: 6.50,
          aimJitter: 0.0,
          smartMatchChance: 1.0,
          smartStackChance: 1.0,
          useSwapChance: 1.0,
          shakeDangerRatio: 0.62,
          dropCd: 0.19,
          scoreMult: 2.75,
          godMode: true
        }
      };

      // =========================================================================
      // 1. PERSISTENT HIGH SCORE, PLAYTIME & 3-SLOT SAVE SYSTEM
      // =========================================================================
      let highScore = Math.max(0, parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0);
      let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      let playtimeSaveTick = 0;

      function defaultSlotData(name) {
        return {
          name: name || 'Alchemist',
          bestScore: 0,
          essence: 0,
          highestTier: 0,
          playtime: 0,
          versusWins: { p1: 0, p2: 0 },
          aiRecord: { wins: 0, losses: 0, highestAiBeaten: 0 },
          upgrades: {
            shakeCdLvl: 1, // Max 5: reduces Jar Shake cooldown
            swapCharges: 1, // Max 5: starts each run with extra Pipette Swaps
            comboMult: 1    // Max 5: boosts merge combo score & essence gain
          },
          savedBoard: null, // Saves 1P Solo active jar slimes & score mid-run
          updatedAt: Date.now()
        };
      }

      function loadAllSlots() {
        try {
          const raw = JSON.parse(localStorage.getItem(SLOTS_KEY) || 'null');
          if (Array.isArray(raw) && raw.length === 3) return raw;
        } catch (e) {}
        return [null, null, null];
      }

      function saveAllSlots(arr) {
        try {
          localStorage.setItem(SLOTS_KEY, JSON.stringify(arr));
        } catch (e) {}
      }

      let slots = loadAllSlots();
      let activeSlotIndex = -1;
      let activeProfile = defaultSlotData('Alchemist 01');
      let gameMode = '1p'; // '1p' | '2p' | 'ai'
      let aiDifficulty = 3; // 1..5 or 6 (God Mode)

      function captureBoardSnapshot() {
        if (gameMode !== '1p' || (state !== 'playing' && state !== 'pause')) return null;
        const b = boards[0];
        if (!b) return null;
        return {
          score: b.score,
          curTier: b.curTier,
          nextTier: b.nextTier,
          bag: b.dropBag.slice(),
          swapsLeft: b.swapsLeft,
          items: b.items.map(it => ({
            tier: it.tier,
            rx: (it.x - b.lastJar.left) / Math.max(1, b.lastJar.w),
            ry: (it.y - b.lastJar.top) / Math.max(1, b.lastJar.h)
          }))
        };
      }

      function persistActiveSlot(includeBoard = false) {
        if (activeSlotIndex >= 0 && activeSlotIndex < 3) {
          if (includeBoard && gameMode === '1p' && (state === 'playing' || state === 'pause')) {
            activeProfile.savedBoard = captureBoardSnapshot();
          }
          activeProfile.updatedAt = Date.now();
          slots[activeSlotIndex] = JSON.parse(JSON.stringify(activeProfile));
          saveAllSlots(slots);
        }
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(Math.floor(highScore)));
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
        } catch (e) {}
      }

      function formatTime(sec) {
        const s = Math.floor(sec || 0);
        const m = Math.floor(s / 60);
        const rem = s % 60;
        return `${m}m ${String(rem).padStart(2, '0')}s`;
      }

      // =========================================================================
      // 2. WEB AUDIO SYNTHESIZER
      // =========================================================================
      let audioCtx = null;
      let muted = false;

      function beep(f1, f2, dur, type) {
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
          g.gain.setValueAtTime(0.08, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + dur);
          o.connect(g);
          g.connect(audioCtx.destination);
          o.start(t);
          o.stop(t + dur);
        } catch (e) {}
      }

      // =========================================================================
      // 3. RESPONSIVE CONTAINER & ALCHEMIST APOTHECARY CABINET UI
      // =========================================================================
      container.innerHTML = '';
      const prevPos = container.style.position;
      if (!container.style.position || container.style.position === 'static') {
        container.style.position = 'relative';
      }
      container.style.overflow = 'hidden';
      container.style.userSelect = 'none';

      const root = document.createElement('div');
      root.style.cssText = 'position:relative;width:100%;height:100%;min-height:470px;background:radial-gradient(circle at 30% 25%,#3b2618 0%,#1c110a 100%);color:#fef3c7;font-family:Georgia,serif;display:flex;overflow:hidden;user-select:none;';
      container.appendChild(root);

      const stageWrap = document.createElement('div');
      stageWrap.style.cssText = 'position:relative;flex:1;height:100%;overflow:hidden;';
      root.appendChild(stageWrap);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:crosshair;';
      stageWrap.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      const shelf = document.createElement('div');
      shelf.style.cssText = 'width:225px;flex-shrink:0;background:linear-gradient(180deg,#2d1b10,#1f120a);border-left:3px solid #78350f;padding:11px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;font-family:system-ui,sans-serif;z-index:4;overflow-y:auto;';
      root.appendChild(shelf);

      shelf.innerHTML = `
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-family:Georgia,serif;font-size:15px;font-weight:700;color:#fbbf24;">🧪 Slime Lab</span>
            <span id="smd-slot-badge" style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:6px;background:#451a03;color:#fde68a;border:1px solid #92400e;">SLOT 01 • 1P</span>
          </div>

          <div id="smd-1p-hud">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">
              <div style="background:#140b06;border:1px solid #78350f;border-radius:8px;padding:5px;text-align:center;">
                <div style="font-size:9.5px;color:#d97706;font-weight:700;">SCORE</div>
                <div id="smd-score" style="font-size:15px;font-weight:800;color:#fef3c7;">0</div>
              </div>
              <div style="background:#140b06;border:1px solid #78350f;border-radius:8px;padding:5px;text-align:center;">
                <div style="font-size:9.5px;color:#34d399;font-weight:700;">BEST</div>
                <div id="smd-best" style="font-size:15px;font-weight:800;color:#6ee7b7;">${highScore}</div>
              </div>
            </div>
            <div style="background:#140b06;border:1px solid #78350f;border-radius:8px;padding:6px 8px;display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <span style="font-size:10.5px;font-weight:700;color:#fcd34d;">NEXT SLIME</span>
              <span id="smd-next" style="font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:99px;background:#064e3b;color:#6ee7b7;">Berry</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">
              <button id="smd-shake" type="button" style="padding:7px 4px;border-radius:8px;border:1px solid #f59e0b;background:linear-gradient(135deg,#92400e,#b45309);color:#fef3c7;font-size:11px;font-weight:800;cursor:pointer;">
                🫨 Shake [S]
              </button>
              <button id="smd-swap" type="button" style="padding:7px 4px;border-radius:8px;border:1px solid #38bdf8;background:linear-gradient(135deg,#075985,#0284c7);color:#e0f2fe;font-size:11px;font-weight:800;cursor:pointer;">
                🔄 Swap [Q]
              </button>
            </div>
          </div>

          <div id="smd-2p-hud" style="display:none;">
            <div style="background:#140b06;border:1.5px solid #10b981;border-radius:8px;padding:6px 8px;margin-bottom:5px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span id="smd-p1-title" style="font-size:10px;font-weight:800;color:#34d399;">P1 (WASD)</span>
                <span id="smd-p1-next" style="font-size:10px;font-weight:800;padding:1px 7px;border-radius:99px;background:#065f46;color:#fff;">Mint</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:3px;">
                <span id="smd-p1-score" style="font-size:15px;font-weight:900;color:#fef3c7;">0</span>
                <span id="smd-p1-cd" style="font-size:9.5px;color:#fbbf24;font-weight:700;">Shake: Ready</span>
              </div>
            </div>
            <div id="smd-p2-card" style="background:#140b06;border:1.5px solid #38bdf8;border-radius:8px;padding:6px 8px;margin-bottom:6px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span id="smd-p2-title" style="font-size:10px;font-weight:800;color:#38bdf8;">P2 (ARROWS)</span>
                <span id="smd-p2-next" style="font-size:10px;font-weight:800;padding:1px 7px;border-radius:99px;background:#0369a1;color:#fff;">Mint</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:3px;">
                <span id="smd-p2-score" style="font-size:15px;font-weight:900;color:#fef3c7;">0</span>
                <span id="smd-p2-cd" style="font-size:9.5px;color:#fbbf24;font-weight:700;">Shake: Ready</span>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">
            <div style="background:#140b06;border:1px solid #78350f;border-radius:8px;padding:4px 6px;text-align:center;">
              <div style="font-size:9px;color:#fbbf24;font-weight:700;">ESSENCE</div>
              <div id="smd-essence" style="font-size:12px;font-weight:800;color:#fde047;">✨ 0</div>
            </div>
            <div style="background:#140b06;border:1px solid #78350f;border-radius:8px;padding:4px 6px;text-align:center;">
              <div style="font-size:9px;color:#93c5fd;font-weight:700;">PLAYTIME</div>
              <div id="smd-time" style="font-size:11.5px;font-weight:800;color:#dbeafe;">0m 00s</div>
            </div>
          </div>

          <div style="background:#140b06;border:1px solid #451a03;border-radius:8px;padding:6px;">
            <div style="font-size:9.5px;font-weight:800;color:#fbbf24;margin-bottom:4px;text-align:center;">EVOLUTION CHAIN</div>
            <div id="smd-chain" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;"></div>
          </div>
        </div>
        <div>
          <div id="smd-controls-box" style="background:#140b06;border:1px solid #451a03;border-radius:8px;padding:6px;font-size:9.5px;line-height:1.4;color:#d6d3d1;margin-bottom:6px;">
            <strong style="color:#fbbf24;">Controls:</strong><br>
            • Mouse / A-D / ◄-►: Aim<br>
            • Click / Space / W / ▲: Drop<br>
            • [S] / [▼] / [E]: Shake Jar
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
            <button id="smd-lab" type="button" style="padding:5px;border-radius:6px;border:1px solid #f59e0b;background:#451a03;color:#fde68a;font-size:10.5px;font-weight:800;cursor:pointer;">⚗️ Upgrades</button>
            <button id="smd-slots" type="button" style="padding:5px;border-radius:6px;border:1px solid #78350f;background:#29180e;color:#fde68a;font-size:10.5px;font-weight:700;cursor:pointer;">💾 Slots</button>
            <button id="smd-help" type="button" style="padding:5px;border-radius:6px;border:1px solid #78350f;background:#29180e;color:#fde68a;font-size:10.5px;font-weight:700;cursor:pointer;">? Rules</button>
            <button id="smd-mute" type="button" style="padding:5px;border-radius:6px;border:1px solid #78350f;background:#29180e;color:#fde68a;font-size:10.5px;font-weight:700;cursor:pointer;">🔊 Audio</button>
            <button id="smd-rst" type="button" style="padding:5px;border-radius:6px;border:1px solid #78350f;background:#29180e;color:#fde68a;font-size:10.5px;font-weight:700;cursor:pointer;">↻ Restart</button>
            <button id="smd-fs" type="button" style="padding:5px;border-radius:6px;border:1px solid #78350f;background:#29180e;color:#fde68a;font-size:10.5px;font-weight:700;cursor:pointer;">⛶ Full</button>
          </div>
        </div>
      `;

      const hud1pEl = shelf.querySelector('#smd-1p-hud');
      const hud2pEl = shelf.querySelector('#smd-2p-hud');
      const controlsBoxEl = shelf.querySelector('#smd-controls-box');
      const scoreEl = shelf.querySelector('#smd-score');
      const bestEl = shelf.querySelector('#smd-best');
      const essenceEl = shelf.querySelector('#smd-essence');
      const timeEl = shelf.querySelector('#smd-time');
      const slotBadgeEl = shelf.querySelector('#smd-slot-badge');
      const nextEl = shelf.querySelector('#smd-next');
      const shakeBtn = shelf.querySelector('#smd-shake');
      const swapBtn = shelf.querySelector('#smd-swap');
      const p1TitleEl = shelf.querySelector('#smd-p1-title');
      const p1ScoreEl = shelf.querySelector('#smd-p1-score');
      const p1NextEl = shelf.querySelector('#smd-p1-next');
      const p1CdEl = shelf.querySelector('#smd-p1-cd');
      const p2CardEl = shelf.querySelector('#smd-p2-card');
      const p2TitleEl = shelf.querySelector('#smd-p2-title');
      const p2ScoreEl = shelf.querySelector('#smd-p2-score');
      const p2NextEl = shelf.querySelector('#smd-p2-next');
      const p2CdEl = shelf.querySelector('#smd-p2-cd');
      const chainBox = shelf.querySelector('#smd-chain');

      SLIMES.forEach((s) => {
        const dot = document.createElement('span');
        dot.title = `${s.name} (${s.pts} pts)`;
        dot.style.cssText = `width:15px;height:15px;border-radius:50%;background:${s.color};border:1px solid #fff;display:inline-block;`;
        chainBox.appendChild(dot);
      });

      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;background:rgba(14,7,4,0.93);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:15;font-family:system-ui,sans-serif;overflow-y:auto;';
      root.appendChild(overlay);

      // =========================================================================
      // 4. BOARD STATE FACTORY (1P SOLO, 2P VERSUS, & VS AI + GOD MODE)
      // =========================================================================
      const coverDataUrl = createSlimeMergeIcon();
      let state = 'loading'; // 'loading' | 'slots' | 'ai-select' | 'upgrades' | 'tutorial' | 'pause' | 'playing' | 'gameover'
      let loadProgress = 0;
      let boards = [];
      let versusWinner = 0; // 1 = Left Player, 2 = Right Player / AI
      let keys = {};

      function createBoardState(playerIndex, label, accentColor, isAI = false, aiCfg = null) {
        const b = {
          playerIndex,
          label,
          accentColor,
          isAI,
          aiCfg,
          aiTargetX: 0.5,
          aiThinkTimer: isAI ? (aiCfg.thinkDelay * 0.6) : 0,
          score: 0,
          runEssence: 0,
          combo: 0,
          comboTimer: 0,
          curTier: 0,
          nextTier: 1,
          aimX: 0.5,
          dropCd: 0,
          shakeCd: 0,
          swapsLeft: isAI ? (aiCfg.godMode ? 999 : Math.max(1, aiDifficulty)) : (activeProfile.upgrades.swapCharges || 1),
          jarShakeAnim: 0,
          overflowTimer: 0,
          overflowed: false,
          items: [],
          pops: [],
          floaters: [],
          dropBag: [],
          lastJar: { left: 40, right: 320, top: 20, bottom: 450, w: 280, h: 430, dangerY: 76 }
        };
        refillBoardBag(b);
        b.curTier = drawFromBoardBag(b);
        b.nextTier = drawFromBoardBag(b);
        if (b.isAI) planNextAIMove(b);
        return b;
      }

      function refillBoardBag(b) {
        if (b.isAI && b.aiCfg && b.aiCfg.godMode) {
          // God Mode Alchemist Bag: Never gives low-tier clutter—streams Lemon, Peach & Grape!
          const godPool = [2, 2, 3, 3, 4, 4];
          for (let i = godPool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [godPool[i], godPool[j]] = [godPool[j], godPool[i]];
          }
          b.dropBag.push(...godPool);
          return;
        }
        // Standard Anti-Spam Bag: Weighted 10-slime alchemist bag (4 Mint, 3 Berry, 2 Lemon, 1 Peach)
        const pool = [0, 0, 0, 0, 1, 1, 1, 2, 2, 3];
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        b.dropBag.push(...pool);
      }

      function drawFromBoardBag(b) {
        if (b.dropBag.length < 3) refillBoardBag(b);
        return b.dropBag.shift();
      }

      function getJarForBoard(b) {
        const w = canvas.clientWidth || 460;
        const h = canvas.clientHeight || 460;
        if (gameMode === '1p') {
          const jarW = Math.min(330, w * 0.84);
          const jarH = Math.min(h - 32, 430);
          const left = (w - jarW) / 2;
          const top = Math.max(20, (h - jarH) / 2);
          b.lastJar = { left, right: left + jarW, top, bottom: top + jarH, w: jarW, h: jarH, dangerY: top + 56, scale: 1 };
          return b.lastJar;
        } else {
          // 2-Jar Side-by-Side Layout (used for 2P Versus & VS AI)
          const gap = Math.max(18, Math.min(34, w * 0.045));
          const maxEachW = (w - gap - 28) / 2;
          const jarW = Math.max(155, Math.min(285, maxEachW));
          const jarH = Math.min(h - 46, 415);
          const totalW = jarW * 2 + gap;
          const startX = (w - totalW) / 2;
          const left = startX + b.playerIndex * (jarW + gap);
          const top = Math.max(34, (h - jarH) / 2 + 8);
          const scale = Math.max(0.68, Math.min(1, jarW / 275));
          b.lastJar = { left, right: left + jarW, top, bottom: top + jarH, w: jarW, h: jarH, dangerY: top + 52, scale };
          return b.lastJar;
        }
      }

      function isBoardDropLocked(b) {
        if (b.dropCd > 0) return true;
        if (b.isAI && b.aiCfg && b.aiCfg.godMode) return false; // God Mode bypasses clearance delay!
        const jar = getJarForBoard(b);
        for (let i = 0; i < b.items.length; i++) {
          const it = b.items[i];
          if (it.isFreshDrop && it.age < 0.72 && it.y - it.r < jar.dangerY + 22) {
            return true;
          }
        }
        return false;
      }

      function addBoardScore(b, pts, tierReached) {
        const mult = b.isAI
          ? (b.aiCfg ? b.aiCfg.scoreMult : 1)
          : (1 + ((activeProfile.upgrades.comboMult || 1) - 1) * 0.15);
        const finalPts = Math.round(pts * mult);
        b.score += finalPts;
        if (!b.isAI) {
          if (b.score > highScore) highScore = b.score;
          if (b.score > (activeProfile.bestScore || 0)) activeProfile.bestScore = b.score;
          if (typeof tierReached === 'number' && tierReached > (activeProfile.highestTier || 0)) {
            activeProfile.highestTier = tierReached;
          }
        }
      }

      // =========================================================================
      // 4B. AI BRAIN (5 SKILL TIERS + UNBEATABLE GOD MODE)
      // =========================================================================
      function planNextAIMove(b) {
        if (!b || !b.isAI || !b.aiCfg) return;
        const cfg = b.aiCfg;
        const jar = getJarForBoard(b);
        const scale = jar.scale || 1;
        const spec = SLIMES[b.curTier];
        const r = spec.r * scale;
        const minX = jar.left + r + 4;
        const maxX = jar.right - r - 4;
        const span = Math.max(1, maxX - minX);

        // Find top exposed slime in each horizontal column slice
        const visibleTopSlimes = b.items.filter(it => !it.merged);

        // 1. Check if Pipette Swap gives an immediate direct match!
        const hasCurMatch = visibleTopSlimes.some(it => it.tier === b.curTier);
        const hasNextMatch = visibleTopSlimes.some(it => it.tier === b.nextTier);
        if (!hasCurMatch && hasNextMatch && b.swapsLeft > 0 && Math.random() < cfg.useSwapChance) {
          triggerPipetteSwap(b);
        }

        // 2. Look for highest-placed matching tier slime to fuse immediately
        let chosenX = null;
        const matches = visibleTopSlimes
          .filter(it => it.tier === b.curTier)
          .sort((a, c) => a.y - c.y); // highest (smallest y) first

        if (matches.length > 0 && Math.random() < cfg.smartMatchChance) {
          chosenX = matches[0].x;
        } else if (visibleTopSlimes.length > 0 && Math.random() < cfg.smartStackChance) {
          // 3. Monotonic Tier Stacking: Place near adjacent tier (curTier + 1) or lowest valley
          const nearTier = visibleTopSlimes
            .filter(it => it.tier === b.curTier + 1)
            .sort((a, c) => a.y - c.y);
          if (nearTier.length > 0) {
            const offset = (nearTier[0].x < (jar.left + jar.right) / 2 ? 1 : -1) * (nearTier[0].r + r * 0.65);
            chosenX = nearTier[0].x + offset;
          } else {
            // Find lowest valley across 9 candidate slots so AI never builds dangerous towers
            let bestCandX = minX + Math.random() * span;
            let deepestY = -Infinity;
            for (let s = 0; s < 9; s++) {
              const cx = minX + (s / 8) * span;
              let colTopY = jar.bottom;
              for (let k = 0; k < visibleTopSlimes.length; k++) {
                const it = visibleTopSlimes[k];
                if (Math.abs(it.x - cx) < it.r + r * 0.85) {
                  colTopY = Math.min(colTopY, it.y - it.r);
                }
              }
              if (colTopY > deepestY) {
                deepestY = colTopY;
                bestCandX = cx;
              }
            }
            chosenX = bestCandX;
          }
        }

        let norm = chosenX !== null ? (chosenX - minX) / span : Math.random();
        if (cfg.aimJitter > 0) {
          norm += (Math.random() - 0.5) * 2 * cfg.aimJitter;
        }
        b.aiTargetX = Math.max(0.02, Math.min(0.98, norm));
      }

      function updateAIBoard(b, dt) {
        const cfg = b.aiCfg;
        const jar = getJarForBoard(b);

        // God Mode Anti-Overflow Transmutation Aura: vaporizes any slime near danger line into bonus points!
        if (cfg.godMode) {
          for (let i = b.items.length - 1; i >= 0; i--) {
            const it = b.items[i];
            if (it.age > 0.65 && it.y - it.r < jar.dangerY + 18) {
              const bonus = SLIMES[it.tier].pts * 4;
              addBoardScore(b, bonus, it.tier);
              b.floaters.push({ x: it.x, y: it.y, text: `⚡ GOD +${bonus}`, color: '#ef4444', life: 0.9 });
              for (let p = 0; p < 10; p++) {
                const ang = Math.random() * Math.PI * 2;
                const spd = 60 + Math.random() * 110;
                b.pops.push({ x: it.x, y: it.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.45, color: '#ef4444' });
              }
              b.items.splice(i, 1);
            }
          }
        }

        // Smart Emergency Jar Shake when stack rises high
        if (b.shakeCd <= 0 && b.items.length > 4) {
          let highestTop = jar.bottom;
          for (let i = 0; i < b.items.length; i++) {
            if (b.items[i].age > 0.9) highestTop = Math.min(highestTop, b.items[i].y - b.items[i].r);
          }
          const fillRatio = (jar.bottom - highestTop) / Math.max(1, jar.bottom - jar.dangerY);
          if (fillRatio >= cfg.shakeDangerRatio || b.overflowTimer > 0.35) {
            triggerJarShake(b);
          }
        }

        // Smoothly steer dropper toward target X
        const diff = b.aiTargetX - b.aimX;
        const step = cfg.aimSpeed * dt;
        if (Math.abs(diff) <= step) {
          b.aimX = b.aiTargetX;
        } else {
          b.aimX += Math.sign(diff) * step;
        }

        if (b.aiThinkTimer > 0) {
          b.aiThinkTimer -= dt;
          return;
        }

        if (Math.abs(b.aiTargetX - b.aimX) <= 0.03 && !isBoardDropLocked(b)) {
          dropSlime(b);
          if (cfg.godMode) b.dropCd = cfg.dropCd;
          b.aiThinkTimer = cfg.thinkDelay;
          planNextAIMove(b);
        }
      }

      function syncSidebarHUD() {
        const slotNum = activeSlotIndex >= 0 ? `0${activeSlotIndex + 1}` : '01';
        if (gameMode === '1p') {
          slotBadgeEl.textContent = `SLOT ${slotNum} • 1P`;
          hud1pEl.style.display = 'block';
          hud2pEl.style.display = 'none';
          controlsBoxEl.innerHTML = `
            <strong style="color:#fbbf24;">1P Solo Controls:</strong><br>
            • Mouse / A-D / ◄-►: Aim<br>
            • Click / Space / W / ▲: Drop<br>
            • [S] / [▼] / [E]: Shake Jar &nbsp;• [Q]: Swap
          `;
        } else if (gameMode === '2p') {
          slotBadgeEl.textContent = `SLOT ${slotNum} • 2P`;
          hud1pEl.style.display = 'none';
          hud2pEl.style.display = 'block';
          p1TitleEl.textContent = 'P1 (WASD)';
          p2TitleEl.textContent = 'P2 (ARROWS)';
          p2TitleEl.style.color = '#38bdf8';
          p2CardEl.style.borderColor = '#38bdf8';
          controlsBoxEl.innerHTML = `
            <strong style="color:#34d399;">P1 (Left):</strong> A/D Aim • <strong>W</strong> Drop • <strong>S</strong> Shake • <strong>Q</strong> Swap<br>
            <strong style="color:#38bdf8;">P2 (Right):</strong> ◄/► Aim • <strong>▲</strong> Drop • <strong>▼</strong> Shake • <strong>/</strong> Swap
          `;
        } else {
          const cfg = AI_LEVELS[aiDifficulty] || AI_LEVELS[3];
          slotBadgeEl.textContent = aiDifficulty === 6 ? `SLOT ${slotNum} • GOD` : `SLOT ${slotNum} • AI ${aiDifficulty}`;
          hud1pEl.style.display = 'none';
          hud2pEl.style.display = 'block';
          p1TitleEl.textContent = 'YOU (P1)';
          p2TitleEl.textContent = cfg.name;
          p2TitleEl.style.color = cfg.color;
          p2CardEl.style.borderColor = cfg.color;
          controlsBoxEl.innerHTML = `
            <strong style="color:#34d399;">Your Jar (Left):</strong> Mouse or A-D/◄-► Aim • Click/Space/W/▲ Drop • S/▼/E Shake • Q Swap
          `;
        }
      }

      function reset(restoreSavedBoard = false) {
        versusWinner = 0;
        syncSidebarHUD();

        if (gameMode === '2p') {
          boards = [
            createBoardState(0, 'PLAYER 1', '#34d399', false, null),
            createBoardState(1, 'PLAYER 2', '#38bdf8', false, null)
          ];
          return;
        }

        if (gameMode === 'ai') {
          const cfg = AI_LEVELS[aiDifficulty] || AI_LEVELS[3];
          boards = [
            createBoardState(0, 'YOU (P1)', '#34d399', false, null),
            createBoardState(1, cfg.name, cfg.color, true, cfg)
          ];
          return;
        }

        const b = createBoardState(0, 'ALCHEMIST', '#fbbf24', false, null);
        boards = [b];

        if (restoreSavedBoard && activeProfile.savedBoard && Array.isArray(activeProfile.savedBoard.items)) {
          const sb = activeProfile.savedBoard;
          const jar = getJarForBoard(b);
          b.score = sb.score || 0;
          b.curTier = typeof sb.curTier === 'number' ? sb.curTier : drawFromBoardBag(b);
          b.nextTier = typeof sb.nextTier === 'number' ? sb.nextTier : drawFromBoardBag(b);
          if (Array.isArray(sb.bag) && sb.bag.length) b.dropBag = sb.bag.slice();
          if (typeof sb.swapsLeft === 'number') b.swapsLeft = sb.swapsLeft;
          b.items = sb.items.map(saved => {
            const t = Math.max(0, Math.min(SLIMES.length - 1, saved.tier || 0));
            const sp = SLIMES[t];
            return {
              tier: t,
              x: jar.left + (saved.rx || 0.5) * jar.w,
              y: jar.top + (saved.ry || 0.7) * jar.h,
              vx: 0,
              vy: 0,
              r: sp.r * (jar.scale || 1),
              age: 2.0,
              squash: 0,
              merged: false,
              isFreshDrop: false
            };
          });
        }
      }

      // =========================================================================
      // 5. LOADING SCREEN, 3-SLOT SAVE MANAGER, AI DIFFICULTY SELECTOR & LAB
      // =========================================================================
      function showLoadingScreen() {
        state = 'loading';
        loadProgress = 0;
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width:440px;width:100%;background:#29180e;border:2px solid #f59e0b;border-radius:18px;padding:24px;text-align:center;color:#fef3c7;box-shadow:0 20px 60px rgba(0,0,0,0.85);">
            <div style="width:136px;height:136px;margin:0 auto 14px;border-radius:20px;overflow:hidden;border:2px solid #fbbf24;box-shadow:0 0 28px rgba(16,185,129,0.4);">
              <img src="${coverDataUrl}" alt="Slime Merge Drop Cover" style="width:100%;height:100%;object-fit:cover;display:block;" />
            </div>
            <div style="font-size:10px;font-weight:800;letter-spacing:0.18em;color:#34d399;margin-bottom:4px;">ALCHEMIST PUZZLE LAB</div>
            <h1 style="margin:0 0 14px;font-family:Georgia,serif;font-size:26px;font-weight:800;color:#fbbf24;">Slime Merge Drop</h1>
            <div style="width:100%;height:10px;background:#140b06;border-radius:99px;overflow:hidden;border:1px solid #78350f;margin-bottom:8px;">
              <div id="smd-load-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#10b981,#fbbf24);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#d6d3d1;font-weight:700;">
              <span id="smd-load-msg">BREWING ALCHEMIST ESSENCE...</span>
              <span id="smd-load-pct" style="color:#fbbf24;">0%</span>
            </div>
          </div>
        `;
      }

      function showAIDifficultySelector() {
        state = 'ai-select';
        overlay.style.display = 'flex';
        const rec = activeProfile.aiRecord || { wins: 0, losses: 0, highestAiBeaten: 0 };

        overlay.innerHTML = `
          <div style="max-width:560px;width:100%;background:#29180e;border:2px solid #f59e0b;border-radius:18px;padding:20px 22px;color:#fef3c7;box-shadow:0 24px 70px rgba(0,0,0,0.9);">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #78350f;padding-bottom:10px;margin-bottom:12px;">
              <div>
                <div style="font-size:10px;font-weight:800;letter-spacing:0.15em;color:#c084fc;">SLOT 0${activeSlotIndex + 1} • ALCHEMIST AI ARENA</div>
                <h2 style="margin:2px 0 0;font-family:Georgia,serif;font-size:21px;color:#fbbf24;">Select AI Opponent</h2>
              </div>
              <div style="text-align:right;font-size:11px;color:#d6d3d1;">
                <div>Record: <strong style="color:#6ee7b7;">${rec.wins}W</strong> - <strong style="color:#f87171;">${rec.losses}L</strong></div>
                <div>Best Defeated: <strong style="color:#fde047;">${rec.highestAiBeaten ? (rec.highestAiBeaten === 6 ? 'GOD MODE' : 'Lv.' + rec.highestAiBeaten) : 'None'}</strong></div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
              ${[
                [1, 'Lv.1 Novice', '#6ee7b7', 'Slow drops, clumsy aiming, rarely swaps slimes.'],
                [2, 'Lv.2 Apprentice', '#93c5fd', 'Moderate speed, spots basic same-color pairs.'],
                [3, 'Lv.3 Alchemist', '#fde047', 'Smart color fusion, uses Pipette Swaps & Jar Shake.'],
                [4, 'Lv.4 Master', '#fb923c', 'Fast precision drops, monotonic tier stacking.'],
                [5, 'Lv.5 Grandmaster', '#f472b6', 'Near-instant combos, optimal valley & swap play.'],
                [6, '☠️ GOD MODE (INSANE)', '#ef4444', 'IMPOSSIBLE: Zero cooldown, royal bag drops & Anti-Overflow Transmutation!']
              ].map(([lvl, title, col, desc]) => `
                <button class="smd-pick-ai" data-lvl="${lvl}" style="text-align:left;background:${lvl === 6 ? 'linear-gradient(135deg,#450a0a,#1c110a)' : '#140b06'};border:1.5px solid ${col};border-radius:11px;padding:10px 12px;color:#fef3c7;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;gap:4px;">
                  <div style="font-size:13px;font-weight:900;color:${col};">${title}</div>
                  <div style="font-size:10.5px;color:#d6d3d1;line-height:1.35;">${desc}</div>
                </button>
              `).join('')}
            </div>

            <button id="smd-ai-back" style="width:100%;padding:8px;border:1px solid #78350f;border-radius:9px;background:#1c110a;color:#fde68a;font-weight:700;font-size:12px;cursor:pointer;">
              ← Back to Save Slots
            </button>
          </div>
        `;

        overlay.querySelectorAll('.smd-pick-ai').forEach(btn => {
          btn.onclick = () => {
            aiDifficulty = parseInt(btn.getAttribute('data-lvl'), 10) || 3;
            gameMode = 'ai';
            syncSidebarHUD();
            showModal('tutorial');
          };
        });

        overlay.querySelector('#smd-ai-back').onclick = () => showSlotManager();
      }

      function showSlotManager() {
        state = 'slots';
        overlay.style.display = 'flex';
        slots = loadAllSlots();

        overlay.innerHTML = `
          <div style="max-width:700px;width:100%;background:#29180e;border:2px solid #f59e0b;border-radius:18px;padding:18px 20px;color:#fef3c7;box-shadow:0 24px 70px rgba(0,0,0,0.9);">
            <div style="display:flex;align-items:center;gap:14px;border-bottom:1px solid #78350f;padding-bottom:10px;margin-bottom:12px;">
              <img src="${coverDataUrl}" alt="Cover" style="width:60px;height:60px;border-radius:14px;border:1.5px solid #fbbf24;flex-shrink:0;" />
              <div style="flex:1;">
                <div style="font-size:10px;font-weight:800;letter-spacing:0.16em;color:#34d399;">ALCHEMIST ARCHIVES • 1P SOLO, 2P VERSUS & VS AI</div>
                <h1 style="margin:2px 0;font-family:Georgia,serif;font-size:21px;color:#fbbf24;">Slime Merge Drop</h1>
                <div style="font-size:11.5px;color:#d6d3d1;">
                  ALL-TIME BEST: <strong style="color:#6ee7b7;">${highScore.toLocaleString()}</strong> &nbsp;•&nbsp; TOTAL PLAYTIME: <strong style="color:#fde68a;">${formatTime(totalPlaytime)}</strong>
                </div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px;">
              ${[0, 1, 2].map(idx => {
                const s = slots[idx];
                if (!s) {
                  return `
                    <div style="background:#140b06;border:1.5px dashed #78350f;border-radius:12px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;min-height:212px;">
                      <div>
                        <div style="font-size:10px;font-weight:800;color:#92400e;">SLOT 0${idx + 1}</div>
                        <div style="font-size:13.5px;font-weight:800;color:#d6d3d1;margin-top:4px;">Empty — New Save</div>
                        <p style="font-size:10.5px;color:#a8a29e;line-height:1.35;margin-top:4px;">Create a save and choose 1P Solo, VS AI (5 Levels + God Mode), or 2P Local.</p>
                      </div>
                      <div style="display:flex;flex-direction:column;gap:4px;">
                        <button class="smd-slot-act" data-slot="${idx}" data-mode="1p" data-new="1" style="width:100%;padding:6px;border:none;border-radius:7px;background:#10b981;color:#fff;font-weight:800;font-size:10.5px;cursor:pointer;">
                          👤 + NEW 1P SOLO
                        </button>
                        <button class="smd-slot-act" data-slot="${idx}" data-mode="ai" data-new="1" style="width:100%;padding:6px;border:none;border-radius:7px;background:#9333ea;color:#fff;font-weight:800;font-size:10.5px;cursor:pointer;">
                          🤖 + NEW VS AI
                        </button>
                        <button class="smd-slot-act" data-slot="${idx}" data-mode="2p" data-new="1" style="width:100%;padding:6px;border:none;border-radius:7px;background:#0284c7;color:#fff;font-weight:800;font-size:10.5px;cursor:pointer;">
                          👥 + NEW 2P VERSUS
                        </button>
                      </div>
                    </div>
                  `;
                }
                const topSlime = SLIMES[s.highestTier || 0] || SLIMES[0];
                const hasJar = Boolean(s.savedBoard && s.savedBoard.items && s.savedBoard.items.length > 0);
                const wins = s.versusWins || { p1: 0, p2: 0 };
                const aiRec = s.aiRecord || { wins: 0, losses: 0 };
                return `
                  <div style="background:#1c110a;border:1.5px solid #d97706;border-radius:12px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;min-height:212px;">
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:10px;font-weight:800;color:#fbbf24;">SLOT 0${idx + 1}</span>
                        <span style="font-size:10px;color:#fde047;font-weight:800;">✨ ${s.essence || 0}</span>
                      </div>
                      <div style="font-size:13.5px;font-weight:800;color:#fff;margin-top:2px;">${s.name}</div>
                      <div style="font-size:10px;color:#6ee7b7;margin-top:2px;">Max: ${topSlime.name} • AI: ${aiRec.wins}W-${aiRec.losses}L</div>
                      <div style="font-size:10.5px;color:#d6d3d1;margin-top:3px;line-height:1.35;">
                        <div>Best: <strong>${s.bestScore || 0}</strong> • 2P: ${wins.p1}W-${wins.p2}W</div>
                        <div>Time: <strong>${formatTime(s.playtime)}</strong></div>
                      </div>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:4px;margin-top:6px;">
                      <button class="smd-slot-act" data-slot="${idx}" data-mode="1p" data-new="0" style="width:100%;padding:5.5px;border:none;border-radius:7px;background:#10b981;color:#fff;font-weight:800;font-size:10.5px;cursor:pointer;">
                        ${hasJar ? '👤 RESUME 1P JAR' : '👤 PLAY 1P SOLO'}
                      </button>
                      <button class="smd-slot-act" data-slot="${idx}" data-mode="ai" data-new="0" style="width:100%;padding:5.5px;border:none;border-radius:7px;background:#9333ea;color:#fff;font-weight:800;font-size:10.5px;cursor:pointer;">
                        🤖 PLAY VS AI
                      </button>
                      <button class="smd-slot-act" data-slot="${idx}" data-mode="2p" data-new="0" style="width:100%;padding:5.5px;border:none;border-radius:7px;background:#0284c7;color:#fff;font-weight:800;font-size:10.5px;cursor:pointer;">
                        👥 PLAY 2P VERSUS
                      </button>
                      <div style="display:flex;gap:4px;margin-top:1px;">
                        <button class="smd-reset-slot" data-slot="${idx}" style="flex:1;padding:4px;border:1px solid #78350f;border-radius:6px;background:#29180e;color:#fde68a;font-size:9.5px;font-weight:700;cursor:pointer;">
                          Reset
                        </button>
                        <button class="smd-del-slot" data-slot="${idx}" style="flex:1;padding:4px;border:1px solid #991b1b;border-radius:6px;background:#450a0a;color:#fca5a5;font-size:9.5px;font-weight:700;cursor:pointer;">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid #78350f;padding-top:10px;">
              <div style="display:flex;gap:8px;">
                <button id="smd-export-btn" style="padding:7px 11px;border-radius:8px;border:1px solid #f59e0b;background:#451a03;color:#fde68a;font-size:11px;font-weight:800;cursor:pointer;">
                  ⬇ Export Save (.json)
                </button>
                <button id="smd-import-btn" style="padding:7px 11px;border-radius:8px;border:1px solid #10b981;background:#064e3b;color:#a7f3d0;font-size:11px;font-weight:800;cursor:pointer;">
                  ⬆ Import Save (.json)
                </button>
                <input id="smd-import-file" type="file" accept=".json,application/json" style="display:none;" />
              </div>
              <span style="font-size:10.5px;color:#a8a29e;">Shared Essence & Upgrades across all modes!</span>
            </div>
          </div>
        `;

        overlay.querySelectorAll('.smd-slot-act').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            const mode = btn.getAttribute('data-mode');
            const isNew = btn.getAttribute('data-new') === '1';

            activeSlotIndex = idx;
            gameMode = mode;
            if (isNew) {
              activeProfile = defaultSlotData(`Alchemist 0${idx + 1}`);
              persistActiveSlot(false);
            } else {
              activeProfile = JSON.parse(JSON.stringify(slots[idx]));
              if (!activeProfile.versusWins) activeProfile.versusWins = { p1: 0, p2: 0 };
              if (!activeProfile.aiRecord) activeProfile.aiRecord = { wins: 0, losses: 0, highestAiBeaten: 0 };
            }
            syncSidebarHUD();

            if (mode === 'ai') {
              showAIDifficultySelector();
            } else if (mode === '1p' && !isNew && activeProfile.savedBoard && activeProfile.savedBoard.items && activeProfile.savedBoard.items.length > 0) {
              reset(true);
              overlay.style.display = 'none';
              state = 'playing';
              beep(360, 560, 0.12, 'triangle');
            } else {
              showModal('tutorial');
            }
          };
        });

        overlay.querySelectorAll('.smd-reset-slot').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            if (!window.confirm(`Reset Slot 0${idx + 1} back to a fresh alchemist profile?`)) return;
            slots[idx] = defaultSlotData(`Alchemist 0${idx + 1}`);
            saveAllSlots(slots);
            showSlotManager();
          };
        });

        overlay.querySelectorAll('.smd-del-slot').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            if (!window.confirm(`Delete Slot 0${idx + 1} permanently?`)) return;
            slots[idx] = null;
            saveAllSlots(slots);
            showSlotManager();
          };
        });

        overlay.querySelector('#smd-export-btn').onclick = () => {
          const payload = JSON.stringify({ game: 'slime-merge-drop', slots }, null, 2);
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'slime-merge-drop-save.json';
          a.click();
          URL.revokeObjectURL(url);
        };

        const fileInput = overlay.querySelector('#smd-import-file');
        overlay.querySelector('#smd-import-btn').onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result || '{}'));
              const choice = window.prompt('Import save into which slot? Enter 1, 2, or 3:', '1');
              const idx = Math.max(0, Math.min(2, (parseInt(choice || '1', 10) || 1) - 1));
              if (Array.isArray(parsed.slots) && parsed.slots[idx]) {
                slots[idx] = parsed.slots[idx];
              } else if (parsed.name && parsed.upgrades) {
                slots[idx] = parsed;
              } else if (Array.isArray(parsed.slots)) {
                const first = parsed.slots.find(Boolean);
                if (first) slots[idx] = first;
              }
              saveAllSlots(slots);
              showSlotManager();
            } catch (err) {
              window.alert('Invalid JSON save file.');
            }
          };
          reader.readAsText(file);
        };
      }

      function showUpgradeLab() {
        const prevState = state;
        state = 'upgrades';
        overlay.style.display = 'flex';
        const costFor = (lvl) => lvl * 35;

        overlay.innerHTML = `
          <div style="max-width:520px;width:100%;background:#29180e;border:2px solid #f59e0b;border-radius:16px;padding:20px;color:#fef3c7;">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #78350f;padding-bottom:10px;margin-bottom:12px;">
              <div>
                <div style="font-size:10px;font-weight:800;color:#fbbf24;">SLOT 0${Math.max(1, activeSlotIndex + 1)} • ALCHEMIST LAB</div>
                <h2 style="margin:2px 0 0;font-family:Georgia,serif;font-size:20px;">Lab Upgrades (All Modes)</h2>
              </div>
              <div style="background:#140b06;border:1px solid #f59e0b;padding:6px 12px;border-radius:8px;font-size:13px;font-weight:800;color:#fde047;">
                ✨ ${activeProfile.essence || 0} Essence
              </div>
            </div>

            <div style="display:grid;gap:8px;margin-bottom:14px;">
              ${[
                ['shakeCdLvl', '🫨 Rapid Jar Shake', 'Reduces Jar Shake cooldown by 2s per level'],
                ['swapCharges', '🔄 Pipette Swaps', '+1 Slime Swap charge per run per level'],
                ['comboMult', '👑 Royal Alchemy', '+15% Score & Essence bonus on every merge']
              ].map(([key, title, desc]) => {
                const lvl = activeProfile.upgrades[key] || 1;
                const cost = costFor(lvl);
                return `
                  <div style="background:#140b06;border:1px solid #78350f;border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <div>
                      <div style="font-size:13px;font-weight:800;color:#fef3c7;">${title} <span style="color:#34d399;">(Lv.${lvl}/5)</span></div>
                      <div style="font-size:11px;color:#d6d3d1;margin-top:2px;">${desc}</div>
                    </div>
                    <button class="smd-buy-upg" data-key="${key}" style="padding:7px 12px;border:none;border-radius:8px;background:${lvl >= 5 ? '#374151' : '#10b981'};color:#fff;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap;">
                      ${lvl >= 5 ? 'MAXED' : `✨ ${cost}`}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>

            <button id="smd-close-lab" style="width:100%;padding:10px;border:none;border-radius:10px;background:#f59e0b;color:#1c110a;font-weight:900;font-size:14px;cursor:pointer;">
              Back to Brewing
            </button>
          </div>
        `;

        overlay.querySelectorAll('.smd-buy-upg').forEach(btn => {
          btn.onclick = () => {
            const key = btn.getAttribute('data-key');
            const lvl = activeProfile.upgrades[key] || 1;
            const cost = costFor(lvl);
            if (lvl < 5 && (activeProfile.essence || 0) >= cost) {
              activeProfile.essence -= cost;
              activeProfile.upgrades[key] = lvl + 1;
              if (key === 'swapCharges') {
                boards.forEach(b => { if (!b.isAI) b.swapsLeft += 1; });
              }
              persistActiveSlot(true);
              beep(520, 820, 0.14, 'triangle');
              showUpgradeLab();
            }
          };
        });

        overlay.querySelector('#smd-close-lab').onclick = () => {
          overlay.style.display = 'none';
          state = (prevState === 'playing' || prevState === 'pause') ? 'playing' : 'tutorial';
          if (state === 'tutorial') showModal('tutorial');
        };
      }

      function showModal(mode) {
        overlay.style.display = 'flex';
        if (mode === 'gameover') {
          if (gameMode === '1p') {
            activeProfile.savedBoard = null;
            persistActiveSlot(false);
            const b = boards[0] || { score: 0, runEssence: 0 };
            overlay.innerHTML = `
              <div style="max-width:430px;width:100%;background:#29180e;border:2px solid #f59e0b;border-radius:16px;padding:22px;text-align:center;color:#fef3c7;">
                <h2 style="margin:0 0 8px;color:#f87171;">The Alchemist Jar Overflowed!</h2>
                <p style="margin:0 0 14px;font-size:14px;">
                  Final Score: <strong>${b.score}</strong> &nbsp;|&nbsp; Earned: <strong style="color:#fde047;">+${b.runEssence} ✨</strong><br>
                  Best: <strong style="color:#6ee7b7;">${highScore}</strong>
                </p>
                <div style="display:flex;gap:8px;justify-content:center;">
                  <button id="smd-go" style="padding:10px 20px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;font-size:14px;cursor:pointer;">Brew Again [R]</button>
                  <button id="smd-go-slots" style="padding:10px 16px;border:1px solid #f59e0b;border-radius:10px;background:#451a03;color:#fde68a;font-weight:800;font-size:13px;cursor:pointer;">💾 Slots</button>
                </div>
              </div>
            `;
          } else if (gameMode === 'ai') {
            if (!activeProfile.aiRecord) activeProfile.aiRecord = { wins: 0, losses: 0, highestAiBeaten: 0 };
            const cfg = AI_LEVELS[aiDifficulty] || AI_LEVELS[3];
            const playerWon = versusWinner === 1;
            if (playerWon) {
              activeProfile.aiRecord.wins += 1;
              if (aiDifficulty > (activeProfile.aiRecord.highestAiBeaten || 0)) {
                activeProfile.aiRecord.highestAiBeaten = aiDifficulty;
              }
            } else {
              activeProfile.aiRecord.losses += 1;
            }
            persistActiveSlot(false);
            const p1 = boards[0] || { score: 0, runEssence: 0 };
            const ai = boards[1] || { score: 0 };
            const bannerCol = playerWon ? '#34d399' : cfg.color;
            overlay.innerHTML = `
              <div style="max-width:460px;width:100%;background:#29180e;border:2px solid ${bannerCol};border-radius:16px;padding:22px;text-align:center;color:#fef3c7;">
                <div style="font-size:11px;font-weight:800;letter-spacing:0.15em;color:${bannerCol};">VS ${cfg.name}</div>
                <h2 style="margin:4px 0 8px;color:${bannerCol};font-size:23px;">
                  ${playerWon ? `🏆 You Defeated ${cfg.name}!` : `💀 ${cfg.name} Crushed You!`}
                </h2>
                <p style="margin:0 0 12px;font-size:12.5px;color:#fde68a;">
                  ${playerWon ? `${cfg.name}'s jar overflowed first! Earned +${p1.runEssence} ✨` : `Your jar overflowed first! Earned +${p1.runEssence} ✨`}
                </p>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
                  <div style="background:#140b06;border:1px solid #34d399;border-radius:10px;padding:10px;">
                    <div style="font-size:11px;font-weight:800;color:#34d399;">YOU (P1)</div>
                    <div style="font-size:18px;font-weight:900;margin-top:2px;">${p1.score}</div>
                  </div>
                  <div style="background:#140b06;border:1px solid ${cfg.color};border-radius:10px;padding:10px;">
                    <div style="font-size:11px;font-weight:800;color:${cfg.color};">${cfg.name}</div>
                    <div style="font-size:18px;font-weight:900;margin-top:2px;">${ai.score}</div>
                  </div>
                </div>
                <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                  <button id="smd-go" style="padding:10px 18px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;font-size:13.5px;cursor:pointer;">Rematch [R]</button>
                  <button id="smd-go-ai" style="padding:10px 16px;border:none;border-radius:10px;background:#9333ea;color:#fff;font-weight:800;font-size:13.5px;cursor:pointer;">🤖 Change AI</button>
                  <button id="smd-go-slots" style="padding:10px 14px;border:1px solid #f59e0b;border-radius:10px;background:#451a03;color:#fde68a;font-weight:800;font-size:13px;cursor:pointer;">💾 Slots</button>
                </div>
              </div>
            `;
            const aiBtn = overlay.querySelector('#smd-go-ai');
            if (aiBtn) aiBtn.onclick = () => showAIDifficultySelector();
          } else {
            // 2P Versus Game Over
            if (!activeProfile.versusWins) activeProfile.versusWins = { p1: 0, p2: 0 };
            if (versusWinner === 1) activeProfile.versusWins.p1 += 1;
            if (versusWinner === 2) activeProfile.versusWins.p2 += 1;
            persistActiveSlot(false);
            const p1 = boards[0] || { score: 0, runEssence: 0 };
            const p2 = boards[1] || { score: 0, runEssence: 0 };
            const winColor = versusWinner === 1 ? '#34d399' : '#38bdf8';
            overlay.innerHTML = `
              <div style="max-width:460px;width:100%;background:#29180e;border:2px solid ${winColor};border-radius:16px;padding:22px;text-align:center;color:#fef3c7;">
                <div style="font-size:11px;font-weight:800;letter-spacing:0.15em;color:${winColor};">2P VERSUS RESULT</div>
                <h2 style="margin:4px 0 10px;color:${winColor};font-size:24px;">🏆 Player ${versusWinner} Wins!</h2>
                <p style="margin:0 0 12px;font-size:12.5px;color:#fde68a;">
                  Player ${versusWinner === 1 ? 2 : 1}'s Alchemist Jar overflowed first!
                </p>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
                  <div style="background:#140b06;border:1px solid #34d399;border-radius:10px;padding:10px;">
                    <div style="font-size:11px;font-weight:800;color:#34d399;">PLAYER 1 (WASD)</div>
                    <div style="font-size:18px;font-weight:900;margin-top:2px;">${p1.score}</div>
                    <div style="font-size:10px;color:#a8a29e;">Series Wins: ${activeProfile.versusWins.p1}</div>
                  </div>
                  <div style="background:#140b06;border:1px solid #38bdf8;border-radius:10px;padding:10px;">
                    <div style="font-size:11px;font-weight:800;color:#38bdf8;">PLAYER 2 (ARROWS)</div>
                    <div style="font-size:18px;font-weight:900;margin-top:2px;">${p2.score}</div>
                    <div style="font-size:10px;color:#a8a29e;">Series Wins: ${activeProfile.versusWins.p2}</div>
                  </div>
                </div>
                <div style="display:flex;gap:8px;justify-content:center;">
                  <button id="smd-go" style="padding:10px 20px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;font-size:14px;cursor:pointer;">Rematch [R]</button>
                  <button id="smd-go-slots" style="padding:10px 16px;border:1px solid #f59e0b;border-radius:10px;background:#451a03;color:#fde68a;font-weight:800;font-size:13px;cursor:pointer;">💾 Slots</button>
                </div>
              </div>
            `;
          }
          overlay.querySelector('#smd-go').onclick = () => {
            overlay.style.display = 'none';
            reset(false);
            state = 'playing';
            beep(360, 560, 0.12, 'triangle');
          };
          overlay.querySelector('#smd-go-slots').onclick = () => showSlotManager();
        } else if (gameMode === 'ai') {
          const cfg = AI_LEVELS[aiDifficulty] || AI_LEVELS[3];
          overlay.innerHTML = `
            <div style="max-width:470px;width:100%;background:#29180e;border:2px solid ${cfg.color};border-radius:16px;padding:22px;text-align:center;color:#fef3c7;">
              <div style="font-size:10.5px;font-weight:800;letter-spacing:0.16em;color:${cfg.color};">ALCHEMIST DUEL • VS ${cfg.name}</div>
              <h2 style="margin:4px 0 8px;color:#fbbf24;font-family:Georgia,serif;">🧪 You vs ${cfg.name}</h2>
              <p style="margin:0 0 12px;font-size:13px;line-height:1.45;color:#fde68a;">
                Outlast <strong>${cfg.name}</strong>! Fuse matching slimes in your left jar—the first jar to overflow loses the match.
                ${cfg.godMode ? '<br><strong style="color:#f87171;">⚠️ WARNING: God Mode has rapid drops, royal bags, and Anti-Overflow Transmutation!</strong>' : ''}
              </p>
              <div style="background:#140b06;padding:10px;border-radius:8px;font-size:12px;margin-bottom:14px;text-align:left;line-height:1.55;">
                <div><strong>Your Aim:</strong> Mouse / Touch or A-D / ◄-►</div>
                <div><strong>Drop Slime:</strong> Click / Space / W / ▲</div>
                <div><strong>Shake Jar:</strong> S / ▼ / E &nbsp;|&nbsp; <strong>Swap:</strong> Q</div>
              </div>
              <button id="smd-go" style="width:100%;padding:11px 24px;border:none;border-radius:10px;background:${cfg.godMode ? '#dc2626' : '#9333ea'};color:#fff;font-weight:800;font-size:15px;cursor:pointer;">
                ${mode === 'pause' ? 'Resume Match' : `Challenge ${cfg.name}!`}
              </button>
            </div>
          `;
          overlay.querySelector('#smd-go').onclick = () => {
            overlay.style.display = 'none';
            if (state !== 'pause') reset(false);
            state = 'playing';
            beep(360, 560, 0.12, 'triangle');
          };
        } else if (gameMode === '2p') {
          overlay.innerHTML = `
            <div style="max-width:500px;width:100%;background:#29180e;border:2px solid #38bdf8;border-radius:16px;padding:22px;text-align:center;color:#fef3c7;">
              <div style="font-size:10.5px;font-weight:800;letter-spacing:0.16em;color:#38bdf8;">2-PLAYER LOCAL DUEL</div>
              <h2 style="margin:4px 0 8px;color:#fbbf24;font-family:Georgia,serif;">🧪 Slime Merge Versus</h2>
              <p style="margin:0 0 12px;font-size:13px;line-height:1.45;color:#fde68a;">
                Both Alchemists brew side-by-side! Fuse matching slimes to rack up points—the first jar to overflow loses the duel!
              </p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;text-align:left;font-size:12px;">
                <div style="background:#140b06;border:1.5px solid #34d399;padding:10px;border-radius:10px;line-height:1.55;">
                  <div style="font-weight:900;color:#34d399;margin-bottom:4px;">👤 PLAYER 1 (Left Jar)</div>
                  <div><strong>A / D:</strong> Move Aim</div>
                  <div><strong>W:</strong> Drop Slime</div>
                  <div><strong>S:</strong> Shake Jar</div>
                  <div><strong>Q:</strong> Swap Slime</div>
                </div>
                <div style="background:#140b06;border:1.5px solid #38bdf8;padding:10px;border-radius:10px;line-height:1.55;">
                  <div style="font-weight:900;color:#38bdf8;margin-bottom:4px;">👤 PLAYER 2 (Right Jar)</div>
                  <div><strong>◄ / ►:</strong> Move Aim</div>
                  <div><strong>▲ (Up):</strong> Drop Slime</div>
                  <div><strong>▼ (Down):</strong> Shake Jar</div>
                  <div><strong>/ (Slash):</strong> Swap Slime</div>
                </div>
              </div>
              <button id="smd-go" style="width:100%;padding:11px 24px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:800;font-size:15px;cursor:pointer;">
                ${mode === 'pause' ? 'Resume Duel' : 'Start 2P Duel!'}
              </button>
            </div>
          `;
          overlay.querySelector('#smd-go').onclick = () => {
            overlay.style.display = 'none';
            if (state !== 'pause') reset(false);
            state = 'playing';
            beep(360, 560, 0.12, 'triangle');
          };
        } else {
          overlay.innerHTML = `
            <div style="max-width:450px;width:100%;background:#29180e;border:2px solid #f59e0b;border-radius:16px;padding:22px;text-align:center;color:#fef3c7;">
              <h2 style="margin:0 0 8px;color:#fbbf24;font-family:Georgia,serif;">🧪 Slime Merge Drop</h2>
              <p style="margin:0 0 12px;font-size:13px;line-height:1.45;color:#fde68a;">
                Drop squishy slimes into the glass flask. Matching slimes fuse into higher tiers up to the <strong>Royal King Slime</strong>! Each drop must clear the danger line before the next drops.
              </p>
              <div style="background:#140b06;padding:10px;border-radius:8px;font-size:12px;margin-bottom:14px;text-align:left;line-height:1.55;">
                <div><strong>Aim:</strong> Mouse / Touch or A-D / ◄-►</div>
                <div><strong>Drop:</strong> Click / Space / W / ▲</div>
                <div><strong>Shake Jar:</strong> S / ▼ / E &nbsp;|&nbsp; <strong>Swap:</strong> Q</div>
                <div><strong>[R] Restart &nbsp;|&nbsp; [P] Pause &nbsp;|&nbsp; [F] Fullscreen</strong></div>
              </div>
              <button id="smd-go" style="width:100%;padding:11px 24px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;font-size:15px;cursor:pointer;">
                ${mode === 'pause' ? 'Resume Brewing' : 'Start Brewing'}
              </button>
            </div>
          `;
          overlay.querySelector('#smd-go').onclick = () => {
            overlay.style.display = 'none';
            if (state !== 'pause') reset(false);
            state = 'playing';
            beep(360, 560, 0.12, 'triangle');
          };
        }
      }

      // =========================================================================
      // 6. PLAYER ACTIONS (PER-BOARD DROP, SHAKE JAR, PIPETTE SWAP)
      // =========================================================================
      function triggerJarShake(b) {
        if (!b || state !== 'playing' || b.shakeCd > 0 || b.items.length === 0) return;
        const cdReduction = b.isAI
          ? (b.aiCfg && b.aiCfg.godMode ? 11 : aiDifficulty * 1.2)
          : (((activeProfile.upgrades.shakeCdLvl || 1) - 1) * 2);
        b.shakeCd = Math.max(3, 14 - cdReduction);
        b.jarShakeAnim = 0.55;
        for (let i = 0; i < b.items.length; i++) {
          b.items[i].vy -= 145 + Math.random() * 90;
          b.items[i].vx += (Math.random() - 0.5) * 220;
          b.items[i].squash = 0.35;
        }
        if (!b.isAI) beep(150, 260, 0.22, 'sawtooth');
      }

      function triggerPipetteSwap(b) {
        if (!b || state !== 'playing' || b.swapsLeft <= 0) return;
        b.swapsLeft -= 1;
        const tmp = b.curTier;
        b.curTier = b.nextTier;
        b.nextTier = tmp;
        if (!b.isAI) beep(440, 660, 0.12, 'sine');
      }

      function dropSlime(b) {
        if (!b || state !== 'playing' || isBoardDropLocked(b)) return;
        const jar = getJarForBoard(b);
        const spec = SLIMES[b.curTier];
        const r = spec.r * (jar.scale || 1);
        const minX = jar.left + r + 4;
        const maxX = jar.right - r - 4;
        b.items.push({
          tier: b.curTier,
          x: minX + b.aimX * (maxX - minX),
          y: jar.top + 22,
          vx: (Math.random() - 0.5) * 10,
          vy: 65,
          r,
          age: 0,
          squash: 0,
          merged: false,
          isFreshDrop: true
        });
        b.curTier = b.nextTier;
        b.nextTier = drawFromBoardBag(b);
        b.dropCd = (b.isAI && b.aiCfg) ? b.aiCfg.dropCd : 0.58;
        if (!b.isAI) beep(310, 210, 0.08, 'sine');
      }

      function resize() {
        const w = Math.max(240, stageWrap.clientWidth || 460);
        const h = Math.max(240, stageWrap.clientHeight || 460);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (ro) ro.observe(stageWrap);
      window.addEventListener('resize', resize);
      resize();

      function toggleFullscreen() {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      }

      function onFullscreenChange() {
        setTimeout(resize, 50);
      }

      function setPointerAim(clientX) {
        if ((gameMode !== '1p' && gameMode !== 'ai') || !boards[0]) return;
        const rect = canvas.getBoundingClientRect();
        const jar = getJarForBoard(boards[0]);
        boards[0].aimX = Math.max(0, Math.min(1, ((clientX - rect.left) - jar.left) / jar.w));
      }

      function onMove(e) {
        if (state === 'playing' && (gameMode === '1p' || gameMode === 'ai')) setPointerAim(e.clientX);
      }
      function onDown(e) {
        if (state === 'playing' && (gameMode === '1p' || gameMode === 'ai')) {
          setPointerAim(e.clientX);
          dropSlime(boards[0]);
        }
      }

      function onKeyDown(e) {
        keys[e.code] = true;
        if (state === 'playing') {
          if (gameMode === '1p' || gameMode === 'ai') {
            const b = boards[0];
            if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') {
              e.preventDefault();
              dropSlime(b);
            } else if (e.code === 'KeyS' || e.code === 'ArrowDown' || e.code === 'KeyE') {
              e.preventDefault();
              triggerJarShake(b);
            } else if (e.code === 'KeyQ') {
              triggerPipetteSwap(b);
            }
          } else {
            // 2-Player Local Versus Controls
            const p1 = boards[0];
            const p2 = boards[1];
            if (e.code === 'KeyW') {
              e.preventDefault();
              dropSlime(p1);
            } else if (e.code === 'KeyS') {
              e.preventDefault();
              triggerJarShake(p1);
            } else if (e.code === 'KeyQ') {
              triggerPipetteSwap(p1);
            } else if (e.code === 'ArrowUp') {
              e.preventDefault();
              dropSlime(p2);
            } else if (e.code === 'ArrowDown') {
              e.preventDefault();
              triggerJarShake(p2);
            } else if (e.code === 'Slash') {
              e.preventDefault();
              triggerPipetteSwap(p2);
            }
          }
        }

        if (e.code === 'KeyP') {
          if (state === 'playing') { state = 'pause'; showModal('pause'); }
          else if (state === 'pause') { overlay.style.display = 'none'; state = 'playing'; }
        } else if (e.code === 'KeyR' && (state === 'playing' || state === 'gameover' || state === 'pause')) {
          overlay.style.display = 'none';
          reset(false);
          state = 'playing';
        } else if (e.code === 'KeyM') {
          muted = !muted;
          shelf.querySelector('#smd-mute').textContent = muted ? '🔇 Muted' : '🔊 Audio';
        } else if (e.code === 'KeyF') {
          toggleFullscreen();
        }
      }

      function onKeyUp(e) { keys[e.code] = false; }

      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerdown', onDown);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('beforeunload', () => persistActiveSlot(true));
      document.addEventListener('fullscreenchange', onFullscreenChange);

      shakeBtn.onclick = () => triggerJarShake(boards[0]);
      swapBtn.onclick = () => triggerPipetteSwap(boards[0]);
      shelf.querySelector('#smd-lab').onclick = () => showUpgradeLab();
      shelf.querySelector('#smd-slots').onclick = () => { persistActiveSlot(true); showSlotManager(); };
      shelf.querySelector('#smd-help').onclick = () => { if (state === 'playing') { state = 'pause'; showModal('pause'); } };
      shelf.querySelector('#smd-mute').onclick = (e) => { muted = !muted; e.target.textContent = muted ? '🔇 Muted' : '🔊 Audio'; };
      shelf.querySelector('#smd-rst').onclick = () => { overlay.style.display = 'none'; reset(false); state = 'playing'; };
      shelf.querySelector('#smd-fs').onclick = toggleFullscreen;

      // =========================================================================
      // 7. PHYSICS & MERGE SIMULATION
      // =========================================================================
      function updateBoard(b, dt) {
        if (b.dropCd > 0) b.dropCd = Math.max(0, b.dropCd - dt);
        if (b.shakeCd > 0) b.shakeCd = Math.max(0, b.shakeCd - dt);
        if (b.jarShakeAnim > 0) b.jarShakeAnim = Math.max(0, b.jarShakeAnim - dt);
        if (b.comboTimer > 0) { b.comboTimer -= dt; if (b.comboTimer <= 0) b.combo = 0; }

        if (b.isAI) {
          updateAIBoard(b, dt);
        } else if (gameMode === '1p' || gameMode === 'ai') {
          if (keys['ArrowLeft'] || keys['KeyA']) b.aimX = Math.max(0, b.aimX - 0.95 * dt);
          if (keys['ArrowRight'] || keys['KeyD']) b.aimX = Math.min(1, b.aimX + 0.95 * dt);
        } else if (b.playerIndex === 0) {
          if (keys['KeyA']) b.aimX = Math.max(0, b.aimX - 1.05 * dt);
          if (keys['KeyD']) b.aimX = Math.min(1, b.aimX + 1.05 * dt);
        } else if (b.playerIndex === 1) {
          if (keys['ArrowLeft']) b.aimX = Math.max(0, b.aimX - 1.05 * dt);
          if (keys['ArrowRight']) b.aimX = Math.min(1, b.aimX + 1.05 * dt);
        }

        const jar = getJarForBoard(b);
        const scale = jar.scale || 1;
        const grav = (b.isAI && b.aiCfg && b.aiCfg.godMode) ? 980 : 700;

        for (let i = 0; i < b.items.length; i++) {
          const a = b.items[i];
          a.r = SLIMES[a.tier].r * scale;
          a.age += dt;
          if (a.squash > 0) a.squash = Math.max(0, a.squash - dt * 2.2);
          a.vy += grav * dt;
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          a.vx *= 0.99;

          if (a.x - a.r < jar.left) { a.x = jar.left + a.r; a.vx = Math.abs(a.vx) * 0.35; }
          if (a.x + a.r > jar.right) { a.x = jar.right - a.r; a.vx = -Math.abs(a.vx) * 0.35; }
          if (a.y + a.r > jar.bottom) {
            if (a.vy > 140) a.squash = 0.28;
            a.y = jar.bottom - a.r;
            a.vy = -Math.abs(a.vy) * 0.18;
            a.vx *= 0.86;
            a.isFreshDrop = false;
          }
        }

        const spawned = [];
        for (let pass = 0; pass < 3; pass++) {
          for (let i = 0; i < b.items.length; i++) {
            const a = b.items[i];
            if (a.merged) continue;
            for (let j = i + 1; j < b.items.length; j++) {
              const c = b.items[j];
              if (c.merged) continue;
              const dx = c.x - a.x;
              const dy = c.y - a.y;
              const dist = Math.hypot(dx, dy) || 0.001;
              const minDist = a.r + c.r;
              if (dist < minDist) {
                a.isFreshDrop = false;
                c.isFreshDrop = false;
                if (a.tier === c.tier && a.tier < SLIMES.length - 1) {
                  a.merged = true;
                  c.merged = true;
                  const nt = a.tier + 1;
                  const ns = SLIMES[nt];
                  const nr = ns.r * scale;
                  const mx = (a.x + c.x) / 2;
                  const my = (a.y + c.y) / 2;
                  spawned.push({
                    tier: nt,
                    x: Math.max(jar.left + nr, Math.min(jar.right - nr, mx)),
                    y: Math.min(jar.bottom - nr, my),
                    vx: (a.vx + c.vx) * 0.25,
                    vy: -110,
                    r: nr,
                    age: 0.5,
                    squash: 0.42,
                    merged: false,
                    isFreshDrop: false
                  });
                  b.combo += 1;
                  b.comboTimer = 1.7;
                  const gained = ns.pts * b.combo;
                  addBoardScore(b, gained, nt);

                  if (!b.isAI) {
                    const essGain = Math.max(1, Math.floor((nt + 1) * (1 + ((activeProfile.upgrades.comboMult || 1) - 1) * 0.25)));
                    activeProfile.essence = (activeProfile.essence || 0) + essGain;
                    b.runEssence += essGain;
                  }

                  b.floaters.push({ x: mx, y: my - 10, text: (b.combo > 1 ? `x${b.combo} ` : '') + `+${gained}`, color: ns.color, life: 0.9 });
                  for (let p = 0; p < 12; p++) {
                    const ang = Math.random() * Math.PI * 2;
                    const spd = 45 + Math.random() * 120;
                    b.pops.push({ x: mx, y: my, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.45, color: ns.color });
                  }
                  if (!b.isAI) beep(280 + nt * 55, 460 + nt * 65, 0.14, 'triangle');
                  break;
                } else {
                  const overlap = (minDist - dist) * 0.5;
                  const nx = dx / dist;
                  const ny = dy / dist;
                  a.x -= nx * overlap;
                  a.y -= ny * overlap;
                  c.x += nx * overlap;
                  c.y += ny * overlap;
                  const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
                  if (rel < 0) {
                    const imp = rel * 0.62;
                    a.vx += imp * nx;
                    a.vy += imp * ny;
                    c.vx -= imp * nx;
                    c.vy -= imp * ny;
                  }
                }
              }
            }
          }
        }
        if (spawned.length) {
          b.items = b.items.filter((s) => !s.merged).concat(spawned);
          if (gameMode === '1p') persistActiveSlot(true);
        }

        let danger = false;
        for (let i = 0; i < b.items.length; i++) {
          if (b.items[i].age > 1.15 && b.items[i].y - b.items[i].r < jar.dangerY) { danger = true; break; }
        }
        if (danger) {
          b.overflowTimer += dt;
          if (b.overflowTimer > 2.2) {
            b.overflowed = true;
            state = 'gameover';
            versusWinner = b.playerIndex === 0 ? 2 : 1;
            beep(220, 65, 0.4, 'sawtooth');
            showModal('gameover');
          }
        } else {
          b.overflowTimer = Math.max(0, b.overflowTimer - dt * 1.5);
        }

        for (let i = b.pops.length - 1; i >= 0; i--) {
          b.pops[i].x += b.pops[i].vx * dt;
          b.pops[i].y += b.pops[i].vy * dt;
          b.pops[i].life -= dt;
          if (b.pops[i].life <= 0) b.pops.splice(i, 1);
        }
        for (let i = b.floaters.length - 1; i >= 0; i--) {
          b.floaters[i].y -= 32 * dt;
          b.floaters[i].life -= dt;
          if (b.floaters[i].life <= 0) b.floaters.splice(i, 1);
        }
      }

      function update(dt) {
        totalPlaytime += dt;
        activeProfile.playtime = (activeProfile.playtime || 0) + dt;
        playtimeSaveTick += dt;
        if (playtimeSaveTick >= 2.0) {
          playtimeSaveTick = 0;
          persistActiveSlot(true);
        }

        for (let i = 0; i < boards.length; i++) {
          if (state === 'playing') updateBoard(boards[i], dt);
        }
      }

      // =========================================================================
      // 8. RENDERER
      // =========================================================================
      function drawSlime(x, y, spec, radius, squash) {
        const sx = 1 + (squash || 0) * 0.38;
        const sy = 1 - (squash || 0) * 0.28;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sx, sy);

        ctx.fillStyle = spec.color;
        ctx.strokeStyle = spec.rim;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.38)';
        ctx.beginPath();
        ctx.ellipse(-radius * 0.3, -radius * 0.32, radius * 0.26, radius * 0.14, -0.5, 0, Math.PI * 2);
        ctx.fill();

        const eo = radius * 0.32;
        const er = Math.max(2, radius * 0.11);
        ctx.fillStyle = spec.eye;
        ctx.beginPath();
        ctx.arc(-eo, -radius * 0.04, er, 0, Math.PI * 2);
        ctx.arc(eo, -radius * 0.04, er, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = spec.eye;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, radius * 0.06, radius * 0.16, 0.2, Math.PI - 0.2);
        ctx.stroke();

        if (spec.crown) {
          const cw = Math.max(8, radius * 0.18);
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.moveTo(-cw, -radius + 2);
          ctx.lineTo(-cw * 0.65, -radius - cw * 0.9);
          ctx.lineTo(0, -radius - cw * 0.35);
          ctx.lineTo(cw * 0.65, -radius - cw * 0.9);
          ctx.lineTo(cw, -radius + 2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      function renderBoard(b) {
        ctx.save();
        if (b.jarShakeAnim > 0) {
          ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6);
        }

        const jar = getJarForBoard(b);
        const scale = jar.scale || 1;
        const isGod = Boolean(b.isAI && b.aiCfg && b.aiCfg.godMode);

        if (gameMode === '2p' || gameMode === 'ai') {
          ctx.font = 'bold 12px system-ui,sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = b.accentColor;
          ctx.fillText(`${b.label} — ${b.score}`, (jar.left + jar.right) / 2, jar.top - 10);
        }

        // Subtle crimson aura inside God Mode's flask
        ctx.fillStyle = isGod ? 'rgba(239, 68, 68, 0.12)' : 'rgba(254, 243, 199, 0.08)';
        ctx.fillRect(jar.left, jar.top, jar.w, jar.h);

        ctx.save();
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = b.overflowTimer > 0 ? '#ef4444' : (isGod ? 'rgba(239, 68, 68, 0.7)' : 'rgba(251, 191, 36, 0.45)');
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(jar.left, jar.dangerY);
        ctx.lineTo(jar.right, jar.dangerY);
        ctx.stroke();
        ctx.restore();

        if (state === 'playing' && !isBoardDropLocked(b)) {
          const spec = SLIMES[b.curTier];
          const r = spec.r * scale;
          const minX = jar.left + r + 4;
          const maxX = jar.right - r - 4;
          const px = minX + b.aimX * (maxX - minX);
          ctx.strokeStyle = isGod ? 'rgba(239, 68, 68, 0.4)' : 'rgba(254, 243, 199, 0.22)';
          ctx.beginPath();
          ctx.moveTo(px, jar.top + 22);
          ctx.lineTo(px, jar.bottom);
          ctx.stroke();
          drawSlime(px, jar.top + 22, spec, r, 0);
        }

        for (let i = 0; i < b.items.length; i++) {
          const it = b.items[i];
          drawSlime(it.x, it.y, SLIMES[it.tier], it.r, it.squash);
        }

        // Apothecary glass rim
        ctx.strokeStyle = (gameMode === '2p' || gameMode === 'ai') ? b.accentColor : '#fde68a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(jar.left - 8, jar.top);
        ctx.lineTo(jar.left, jar.top + 10);
        ctx.lineTo(jar.left, jar.bottom);
        ctx.lineTo(jar.right, jar.bottom);
        ctx.lineTo(jar.right, jar.top + 10);
        ctx.lineTo(jar.right + 8, jar.top);
        ctx.stroke();

        for (let i = 0; i < b.pops.length; i++) {
          ctx.globalAlpha = Math.max(0, b.pops[i].life * 2);
          ctx.fillStyle = b.pops[i].color;
          ctx.beginPath();
          ctx.arc(b.pops[i].x, b.pops[i].y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.font = 'bold 14px system-ui,sans-serif';
        ctx.textAlign = 'center';
        for (let i = 0; i < b.floaters.length; i++) {
          ctx.globalAlpha = Math.min(1, b.floaters[i].life);
          ctx.fillStyle = b.floaters[i].color;
          ctx.fillText(b.floaters[i].text, b.floaters[i].x, b.floaters[i].y);
        }
        ctx.globalAlpha = 1;
        ctx.restore();
      }

      function render() {
        const w = canvas.clientWidth || 460;
        const h = canvas.clientHeight || 460;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < boards.length; i++) {
          renderBoard(boards[i]);
        }

        essenceEl.textContent = `✨ ${activeProfile.essence || 0}`;
        timeEl.textContent = formatTime(totalPlaytime);

        if (gameMode === '1p' && boards[0]) {
          const b = boards[0];
          scoreEl.textContent = String(b.score);
          bestEl.textContent = String(highScore);
          nextEl.textContent = SLIMES[b.nextTier].name;
          nextEl.style.background = SLIMES[b.nextTier].rim;
          nextEl.style.color = '#fff';
          shakeBtn.textContent = b.shakeCd > 0 ? `🫨 ${Math.ceil(b.shakeCd)}s` : '🫨 Shake [S]';
          shakeBtn.style.opacity = b.shakeCd > 0 ? '0.55' : '1';
          swapBtn.textContent = `🔄 Swap (${b.swapsLeft})`;
          swapBtn.style.opacity = b.swapsLeft > 0 ? '1' : '0.5';
        } else if ((gameMode === '2p' || gameMode === 'ai') && boards[0] && boards[1]) {
          const p1 = boards[0];
          const p2 = boards[1];
          p1ScoreEl.textContent = String(p1.score);
          p1NextEl.textContent = SLIMES[p1.nextTier].name;
          p1NextEl.style.background = SLIMES[p1.nextTier].rim;
          p1CdEl.textContent = p1.shakeCd > 0 ? `Shake: ${Math.ceil(p1.shakeCd)}s` : `Shake: Ready • Swaps: ${p1.swapsLeft}`;

          p2ScoreEl.textContent = String(p2.score);
          p2NextEl.textContent = SLIMES[p2.nextTier].name;
          p2NextEl.style.background = SLIMES[p2.nextTier].rim;
          if (p2.isAI && p2.aiCfg && p2.aiCfg.godMode) {
            p2CdEl.textContent = '⚡ GOD TRANSMUTE ACTIVE';
          } else {
            p2CdEl.textContent = p2.shakeCd > 0 ? `Shake: ${Math.ceil(p2.shakeCd)}s` : `Shake: Ready • Swaps: ${p2.swapsLeft}`;
          }
        }
      }

      let last = performance.now();
      let raf = 0;
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        if (state === 'loading') {
          loadProgress = Math.min(100, loadProgress + dt * 120);
          const pct = Math.floor(loadProgress);
          const bar = overlay.querySelector('#smd-load-bar');
          const txt = overlay.querySelector('#smd-load-pct');
          const msg = overlay.querySelector('#smd-load-msg');
          if (bar) bar.style.width = `${pct}%`;
          if (txt) txt.textContent = `${pct}%`;
          if (msg) {
            if (pct < 45) msg.textContent = 'BREWING ALCHEMIST ESSENCE...';
            else if (pct < 85) msg.textContent = 'POLISHING APOTHECARY GLASS...';
            else msg.textContent = 'SLIME LAB READY';
          }
          if (loadProgress >= 100) showSlotManager();
        } else if (state === 'playing') {
          update(dt);
        }

        render();
        raf = requestAnimationFrame(loop);
      }

      showLoadingScreen();
      raf = requestAnimationFrame(loop);

      return () => {
        persistActiveSlot(true);
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener('resize', resize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerdown', onDown);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
        container.style.position = prevPos;
      };
    }
  });
})();
