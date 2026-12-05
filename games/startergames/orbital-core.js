function createGameIcon() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Deep cosmic background
  const bg = ctx.createRadialGradient(256, 256, 30, 256, 256, 380);
  bg.addColorStop(0, '#0f1d3a');
  bg.addColorStop(0.55, '#080e24');
  bg.addColorStop(1, '#040712');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Concentric orbital rings
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.lineWidth = 3;
  [115, 165, 215].forEach((r, idx) => {
    ctx.setLineDash(idx === 1 ? [14, 10] : []);
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Energy beams firing outward
  const beamGrad = ctx.createLinearGradient(256, 256, 440, 120);
  beamGrad.addColorStop(0, '#38bdf8');
  beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.strokeStyle = beamGrad;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(335, 198);
  ctx.lineTo(445, 118);
  ctx.stroke();

  // Glowing Central Energy Core
  const coreGlow = ctx.createRadialGradient(256, 256, 10, 256, 256, 105);
  coreGlow.addColorStop(0, '#ffffff');
  coreGlow.addColorStop(0.3, '#38bdf8');
  coreGlow.addColorStop(0.65, 'rgba(37, 99, 235, 0.45)');
  coreGlow.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(256, 256, 105, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath();
  ctx.arc(256, 256, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Orbiting Turret Pod
  ctx.save();
  ctx.translate(335, 198);
  ctx.rotate(-0.64);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, -10, 34, 20);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Incoming geometric enemy silhouettes
  ctx.fillStyle = '#fb7185';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(118, 130);
  ctx.lineTo(84, 116);
  ctx.lineTo(96, 136);
  ctx.lineTo(88, 156);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(145, 392, 16, 0, Math.PI * 2);
  ctx.fill();

  // Outer sleek frame
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 488, 488);

  return c.toDataURL('image/png');
}

window.ARCADE_GAMES = window.ARCADE_GAMES || [];
window.ARCADE_GAMES.push({
  id: 'orbital-core',
  title: 'Orbital Core Defense',
  description: 'Defend your central energy core with 3 balanced turret weapons, an EMP Nova ultimate, and between-wave upgrade cards.',
  category: 'Shooter',
  icon: createGameIcon(),
  bannerGradient: 'linear-gradient(135deg, #06b6d4 0%, #2563eb 55%, #7c3aed 100%)',
  controls: [
    'Mouse Move — Aim Turret 360° (Auto-Fire or Hold Click)',
    'A / D or Left / Right Arrows — Rotate Turret Manually',
    'Spacebar / E / Right-Click — Trigger EMP Nova Ultimate',
    '1 / 2 / 3 Keys — Pick Upgrade Card / Weapon',
    'P Key — Pause / Resume',
    'R Key — Restart Game'
  ],
  start: function (container) {
    const HIGHSCORE_KEY = 'orbital-core_highscore';
    const PLAYTIME_KEY = 'orbital-core_playtime';
    const WEAPON_KEY = 'orbital-core_weapon';

    // Reset container
    container.innerHTML = '';
    const prevPosition = container.style.position;
    if (!container.style.position || container.style.position === 'static') {
      container.style.position = 'relative';
    }
    container.style.overflow = 'hidden';
    container.style.userSelect = 'none';
    container.style.background = '#050816';
    container.style.fontFamily = "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif";

    // Lightweight Web Audio Synthesizer for JUICE & Sound Effects
    let audioCtx = null;
    let isMuted = false;
    function getAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playSound(type) {
      if (isMuted) return;
      const ac = getAudioCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);

      if (type === 'shoot_vulcan') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.06);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.065);
      } else if (type === 'shoot_rail') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1150, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'shoot_tesla') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.08);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.085);
      } else if (type === 'hit') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.05);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (type === 'enemy_die') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'core_hit') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
      } else if (type === 'emp') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.45);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
      } else if (type === 'powerup') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.16);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (type === 'wave_clear') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.setValueAtTime(440, now + 0.08);
        osc.frequency.setValueAtTime(660, now + 0.16);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.37);
      }
    }

    // Top HUD Bar
    const topBar = document.createElement('div');
    topBar.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 54px;
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(10, 15, 30, 0.9) 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      z-index: 20;
      border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      box-shadow: 0 4px 16px rgba(0,0,0,0.45);
      color: #f8fafc;
    `;

    const statsLeft = document.createElement('div');
    statsLeft.style.cssText = `
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 13.5px;
      font-weight: 800;
    `;

    const hpBadgeEl = document.createElement('div');
    const waveBadgeEl = document.createElement('div');
    const scoreEl = document.createElement('div');
    const comboBadgeEl = document.createElement('div');
    const bestEl = document.createElement('div');
    const timeEl = document.createElement('div');
    timeEl.style.cssText = 'font-size: 11.5px; font-weight: 600; color: #94a3b8;';

    statsLeft.appendChild(hpBadgeEl);
    statsLeft.appendChild(waveBadgeEl);
    statsLeft.appendChild(scoreEl);
    statsLeft.appendChild(comboBadgeEl);
    statsLeft.appendChild(bestEl);
    statsLeft.appendChild(timeEl);

    const controlsRight = document.createElement('div');
    controlsRight.style.cssText = `
      display: flex;
      align-items: center;
      gap: 6px;
    `;

    const btnStyle = `
      background: rgba(56, 189, 248, 0.14);
      color: #e0f2fe;
      border: 1px solid rgba(56, 189, 248, 0.32);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    `;

    const ultBtn = document.createElement('button');
    ultBtn.style.cssText = btnStyle;

    const muteBtn = document.createElement('button');
    muteBtn.textContent = '🔊';
    muteBtn.title = 'Toggle Sound';
    muteBtn.style.cssText = btnStyle;

    const pauseBtn = document.createElement('button');
    pauseBtn.textContent = '⏸ Pause (P)';
    pauseBtn.style.cssText = btnStyle;

    const restartBtn = document.createElement('button');
    restartBtn.textContent = '↻ Restart (R)';
    restartBtn.style.cssText = btnStyle;

    const fsBtn = document.createElement('button');
    fsBtn.textContent = '⛶ Fullscreen';
    fsBtn.style.cssText = btnStyle;

    controlsRight.appendChild(ultBtn);
    controlsRight.appendChild(muteBtn);
    controlsRight.appendChild(pauseBtn);
    controlsRight.appendChild(restartBtn);
    controlsRight.appendChild(fsBtn);

    topBar.appendChild(statsLeft);
    topBar.appendChild(controlsRight);
    container.appendChild(topBar);

    // Canvas Stage
    const stage = document.createElement('div');
    stage.style.cssText = `
      position: absolute;
      top: 54px;
      left: 0;
      right: 0;
      bottom: 0;
      overflow: hidden;
      background: radial-gradient(circle at center, #0f172a 0%, #050816 100%);
    `;
    container.appendChild(stage);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'crosshair';
    stage.appendChild(canvas);

    // Overlay (Start / Upgrade Draft / Pause / Game Over)
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: absolute;
      inset: 0;
      top: 54px;
      background: rgba(5, 9, 22, 0.82);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 15;
      padding: 16px;
      color: #f8fafc;
      overflow-y: auto;
    `;
    container.appendChild(overlay);

    // 3 Super-Balanced Starting Turret Weapons
    const WEAPONS = {
      vulcan: {
        id: 'vulcan',
        name: 'Plasma Vulcan',
        icon: '🔵',
        color: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.45)',
        role: 'Balanced Rapid-Fire',
        fireInterval: 0.16,
        damage: 17,
        speed: 640,
        pierce: 0,
        chain: 0,
        spread: 0.05,
        projRadius: 4.5,
        statsTag: '6.2/s • 17 DMG • Reliable All-Rounder',
        desc: 'High fire-rate plasma bolts with tight spread. Forgiving aim and smooth crowd clear.'
      },
      rail: {
        id: 'rail',
        name: 'Rail Lancer',
        icon: '🟣',
        color: '#c084fc',
        glow: 'rgba(192, 132, 252, 0.45)',
        role: 'Piercing Precision',
        fireInterval: 0.44,
        damage: 45,
        speed: 980,
        pierce: 2,
        chain: 0,
        spread: 0.0,
        projRadius: 5.5,
        statsTag: '2.3/s • 45 DMG • Pierces 2 Targets',
        desc: 'Hyper-velocity rail slugs that punch straight through 3 enemies in a line and crack armor.'
      },
      tesla: {
        id: 'tesla',
        name: 'Tesla Arc',
        icon: '🟡',
        color: '#facc15',
        glow: 'rgba(250, 204, 21, 0.45)',
        role: 'Chain Crowd-Control',
        fireInterval: 0.27,
        damage: 25,
        speed: 680,
        pierce: 0,
        chain: 2,
        spread: 0.02,
        projRadius: 5.0,
        statsTag: '3.7/s • 25 DMG • Arcs to 2 Nearby Foes',
        desc: 'Electrified orbs that zap 2 nearby enemies for 55% arc damage and briefly slow them.'
      }
    };
    const WEAPON_ORDER = ['vulcan', 'rail', 'tesla'];
    let selectedWeaponKey = localStorage.getItem(WEAPON_KEY) || 'vulcan';
    if (!WEAPONS[selectedWeaponKey]) selectedWeaponKey = 'vulcan';

    // Between-Wave Upgrade Cards
    const UPGRADE_POOL = [
      {
        id: 'overclock',
        name: 'Overclocked Coils',
        icon: '⚡',
        rarity: 'Common',
        color: '#38bdf8',
        maxStacks: 4,
        desc: '+16% Fire Rate for your main turret.',
        apply: (st) => { st.fireRateMult *= 1.16; }
      },
      {
        id: 'amp_core',
        name: 'Amplifier Rounds',
        icon: '🔥',
        rarity: 'Common',
        color: '#fb7185',
        maxStacks: 4,
        desc: '+18% Weapon Damage on all shots.',
        apply: (st) => { st.damageMult *= 1.18; }
      },
      {
        id: 'split_barrel',
        name: 'Twin Split-Barrel',
        icon: '🔱',
        rarity: 'Rare',
        color: '#a855f7',
        maxStacks: 2,
        desc: '+1 Extra Projectile per volley (78% dmg per bolt).',
        apply: (st) => {
          st.extraProjectiles += 1;
          st.damageMult *= 0.78;
        }
      },
      {
        id: 'rear_guard',
        name: 'Rear Guard Turret',
        icon: '🔄',
        rarity: 'Rare',
        color: '#22d3ee',
        maxStacks: 2,
        desc: 'Adds a synchronized rear cannon firing 65% damage bolts behind you.',
        apply: (st) => { st.rearCannons += 1; }
      },
      {
        id: 'wingman_drone',
        name: 'Auto-Sentry Drone',
        icon: '🛰️',
        rarity: 'Rare',
        color: '#4ade80',
        maxStacks: 3,
        desc: 'Spawns an autonomous orbital drone that shoots nearby threats.',
        apply: (st) => { st.drones += 1; }
      },
      {
        id: 'pierce_upgrade',
        name: 'Tungsten Tip',
        icon: '🗡️',
        rarity: 'Common',
        color: '#c084fc',
        maxStacks: 3,
        desc: '+1 Enemy Pierce on all primary shots.',
        apply: (st) => { st.bonusPierce += 1; }
      },
      {
        id: 'arc_capacitor',
        name: 'Arc Capacitor',
        icon: '🌩️',
        rarity: 'Rare',
        color: '#facc15',
        maxStacks: 2,
        desc: '+1 Lightning Chain jump (50% dmg) on hit.',
        apply: (st) => { st.bonusChain += 1; }
      },
      {
        id: 'nova_dynamo',
        name: 'EMP Dynamo',
        icon: '💠',
        rarity: 'Common',
        color: '#60a5fa',
        maxStacks: 3,
        desc: '+28% EMP Nova charge speed & +20% blast radius.',
        apply: (st) => {
          st.ultChargeMult *= 1.28;
          st.ultRadiusMult *= 1.2;
        }
      },
      {
        id: 'nanite_repair',
        name: 'Nanite Hull Plating',
        icon: '🛡️',
        rarity: 'Common',
        color: '#34d399',
        maxStacks: 4,
        desc: 'Repair +25 Core HP now, +15 Max HP, and +1.5 HP regen per wave.',
        apply: (st) => {
          st.maxHp += 15;
          st.hp = Math.min(st.maxHp, st.hp + 25);
          st.waveRegen += 1.5;
        }
      },
      {
        id: 'cryo_aura',
        name: 'Cryo Perimeter Field',
        icon: '❄️',
        rarity: 'Rare',
        color: '#7dd3fc',
        maxStacks: 2,
        desc: 'Slows enemies near the core by 22% (stacks multiplicatively).',
        apply: (st) => { st.slowFieldLevel += 1; }
      }
    ];

    // Persistent Stats
    let highScore = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0;
    let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
    let playtimeSaveTimer = 0;

    // Viewport & Geometry
    let width = 800;
    let height = 560;
    let cx = 400;
    let cy = 280;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const CORE_RADIUS = 32;
    const TURRET_ORBIT_R = 54;

    // Game State: 'cover' | 'loading' | 'menu' | 'playing' | 'wave_clear' | 'upgrade' | 'paused' | 'gameover'
    let gameState = 'cover';
    let introTimer = 0;
    let score = 0;
    let wave = 1;
    let turretAngle = 0;
    let fireTimer = 0;
    let pointerDown = false;
    let pointerPos = { x: 400, y: 200, active: false };
    let keys = {};

    // Run Build & Upgrade State
    let runStats = {};
    let currentDraftChoices = [];

    // Combo Multiplier & Kill-Streak State
    let comboCount = 0;
    let comboTimer = 0;
    const COMBO_WINDOW = 3.2;

    // Ultimate (EMP Nova) State
    let ultCharge = 0;
    let empWaves = [];

    // Entities & Rich Animation Effects
    let bolts = [];
    let enemies = [];
    let powerups = [];
    let particles = [];
    let shockRings = [];       // Expanding explosion & hit rings
    let debrisShards = [];     // Spinning geometric enemy death fragments
    let muzzleFlashes = [];    // Directional barrel flashes & recoil
    let hitMarkers = [];       // Tactical reticle X hit-markers
    let warpPortals = [];      // Edge-of-screen enemy warp-in flashes
    let victorySweep = null;   // Golden victory energy sweep on wave clear
    let coreHealRipple = 0;    // Shield ripple animation when core heals
    let coreWarningSparkTimer = 0;
    let lightningArcs = [];
    let floatingTexts = [];
    let stars = [];
    let turretRecoil = 0;      // Turret kickback animation offset
    let screenFlashAlpha = 0;  // Full-screen impact/EMP flash
    let screenFlashColor = '#ffffff';

    // Wave Spawner State
    let enemiesToSpawn = [];
    let spawnTimer = 0;
    let waveBannerTimer = 0;

    // Juice / Feedback
    let shakeTimer = 0;
    let shakeIntensity = 0;
    let corePulse = 0;
    let coreDamageFlash = 0;

    function initStars() {
      stars = [];
      for (let i = 0; i < 95; i++) {
        stars.push({
          x: Math.random(),
          y: Math.random(),
          r: 0.7 + Math.random() * 1.7,
          alpha: 0.25 + Math.random() * 0.65,
          twinkle: Math.random() * Math.PI * 2,
          drift: 0.004 + Math.random() * 0.012
        });
      }
    }

    function resize() {
      width = Math.max(320, stage.clientWidth || container.clientWidth || 800);
      height = Math.max(260, stage.clientHeight || (container.clientHeight ? container.clientHeight - 54 : 560));
      cx = width / 2;
      cy = height / 2;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function formatPlaytime(seconds) {
      const totalSec = Math.floor(seconds);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      if (hrs > 0) {
        return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
      }
      return `${mins}m ${String(secs).padStart(2, '0')}s`;
    }

    function saveHighScore() {
      if (score > highScore) {
        highScore = score;
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(highScore));
        } catch (e) {}
      }
    }

    function savePlaytime() {
      try {
        localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
      } catch (e) {}
    }

    function getComboMultiplier() {
      if (comboCount >= 12) return 3.0;
      if (comboCount >= 7) return 2.0;
      if (comboCount >= 3) return 1.5;
      return 1.0;
    }

    function updateHud() {
      const hpVal = Math.max(0, Math.ceil(runStats.hp ?? 100));
      const maxHpVal = runStats.maxHp ?? 100;
      const hpPct = maxHpVal > 0 ? hpVal / maxHpVal : 1;
      const hpColor = hpPct > 0.5 ? '#4ade80' : hpPct > 0.25 ? '#facc15' : '#f87171';

      hpBadgeEl.innerHTML = `🛡️ <span style="color:${hpColor};">${hpVal}/${maxHpVal}</span>`;
      waveBadgeEl.innerHTML = `🌊 <span style="color:#38bdf8;">Wave ${wave}</span>`;
      scoreEl.innerHTML = `⚡ <span style="color:#fff;">${score}</span>`;

      if (comboCount >= 2) {
        const mult = getComboMultiplier();
        const cColor = mult >= 3 ? '#facc15' : mult >= 2 ? '#fb7185' : '#38bdf8';
        comboBadgeEl.innerHTML = `<span style="background:rgba(255,255,255,0.1); padding:2px 7px; border-radius:99px; color:${cColor}; font-size:11.5px;">🔥 ${comboCount}x (${mult.toFixed(1)}×)</span>`;
      } else {
        comboBadgeEl.innerHTML = '';
      }

      bestEl.innerHTML = `🏆 <span style="color:#facc15;">${highScore}</span>`;
      timeEl.textContent = `⏱ ${formatPlaytime(totalPlaytime)}`;

      const ultPct = Math.min(100, Math.floor(ultCharge));
      if (ultPct >= 100) {
        ultBtn.textContent = '💥 EMP NOVA READY! (Space)';
        ultBtn.style.background = 'linear-gradient(135deg, #06b6d4, #3b82f6)';
        ultBtn.style.borderColor = '#bae6fd';
        ultBtn.style.color = '#ffffff';
        ultBtn.style.boxShadow = '0 0 14px rgba(56, 189, 248, 0.7)';
      } else {
        ultBtn.textContent = `💥 EMP ${ultPct}%`;
        ultBtn.style.background = 'rgba(56, 189, 248, 0.12)';
        ultBtn.style.borderColor = 'rgba(56, 189, 248, 0.25)';
        ultBtn.style.color = '#94a3b8';
        ultBtn.style.boxShadow = 'none';
      }
    }

    function addScreenShake(intensity, duration) {
      shakeIntensity = Math.max(shakeIntensity, intensity);
      shakeTimer = Math.max(shakeTimer, duration);
    }

    function triggerScreenFlash(color, alpha = 0.28) {
      screenFlashColor = color;
      screenFlashAlpha = Math.max(screenFlashAlpha, alpha);
    }

    function spawnShockRing(x, y, maxR, color, lineWidth = 3, duration = 0.35) {
      shockRings.push({
        x,
        y,
        r: 4,
        maxR,
        color,
        lineWidth,
        life: duration,
        maxLife: duration
      });
    }

    function spawnMuzzleFlash(x, y, angle, color, scale = 1.0) {
      muzzleFlashes.push({
        x,
        y,
        angle,
        color,
        scale,
        life: 0.08,
        maxLife: 0.08
      });
    }

    function spawnHitMarker(x, y, color = '#ffffff', isCrit = false) {
      hitMarkers.push({
        x,
        y,
        color,
        isCrit,
        life: 0.18,
        maxLife: 0.18
      });
    }

    function spawnWarpPortal(x, y, angleToCenter, color) {
      // Clamp portal indicator onto visible screen edge so player sees incoming direction
      const pad = 18;
      const ex = Math.max(pad, Math.min(width - pad, x));
      const ey = Math.max(pad, Math.min(height - pad, y));
      warpPortals.push({
        x: ex,
        y: ey,
        angle: angleToCenter,
        color,
        life: 0.55,
        maxLife: 0.55
      });
    }

    function spawnParticles(x, y, color, count, speedScale = 1) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (60 + Math.random() * 190) * speedScale;
        const life = 0.32 + Math.random() * 0.28;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 3,
          color,
          life,
          maxLife: life
        });
      }
    }

    function spawnEnemyDeathDebris(enemy) {
      const shardCount = enemy.type === 'scout' ? 6 : enemy.type === 'mini_hex' ? 6 : 11;
      for (let i = 0; i < shardCount; i++) {
        const ang = (Math.PI * 2 * i) / shardCount + (Math.random() - 0.5) * 0.4;
        const spd = 75 + Math.random() * 165;
        const life = 0.45 + Math.random() * 0.3;
        debrisShards.push({
          x: enemy.x,
          y: enemy.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: (enemy.r * 0.45) + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
          color: enemy.color,
          sides: enemy.type === 'scout' ? 3 : 4,
          life,
          maxLife: life
        });
      }
      // Expanding explosion ring + core spark burst
      spawnShockRing(enemy.x, enemy.y, enemy.r * 2.6, enemy.color, 3.5, 0.32);
      spawnShockRing(enemy.x, enemy.y, enemy.r * 1.5, '#ffffff', 2.0, 0.22);
      spawnParticles(enemy.x, enemy.y, enemy.color, 16, 1.15);
      spawnParticles(enemy.x, enemy.y, '#ffffff', 6, 0.85);
    }

    function addFloatingText(x, y, text, color = '#ffffff') {
      floatingTexts.push({
        x,
        y,
        text,
        color,
        life: 0.85,
        maxLife: 0.85
      });
    }

    // Cover & Loading Screen State
    function startCoverSequence() {
      gameState = 'cover';
      introTimer = 0;
      overlay.style.display = 'none';
      updateHud();
    }

    function advanceIntro() {
      getAudioCtx();
      if (gameState === 'cover') {
        gameState = 'loading';
        introTimer = 0;
        playSound('powerup');
      } else if (gameState === 'loading') {
        showMenuOverlay();
      }
    }

    function drawCoverScreen(nowSec) {
      drawBackground();

      // Atmospheric radial nebula behind emblem
      const nebula = ctx.createRadialGradient(cx, cy - 10, 20, cx, cy - 10, Math.min(width, height) * 0.55);
      nebula.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
      nebula.addColorStop(0.5, 'rgba(37, 99, 235, 0.14)');
      nebula.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      // Animated demo orbital core & rotating turret ring on cover
      const demoOrbitR = 148;
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy - 20, demoOrbitR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3 orbiting weapon pods around the cover title
      const podColors = ['#38bdf8', '#c084fc', '#facc15'];
      for (let i = 0; i < 3; i++) {
        const a = nowSec * 0.9 + (i * Math.PI * 2) / 3;
        const px = cx + Math.cos(a) * demoOrbitR;
        const py = cy - 20 + Math.sin(a) * demoOrbitR;
        ctx.fillStyle = podColors[i];
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();

      // Central Cover Card Panel
      const cardW = Math.min(480, width - 36);
      const cardH = 300;
      const cardX = cx - cardW / 2;
      const cardY = cy - cardH / 2;

      ctx.save();
      ctx.fillStyle = 'rgba(10, 16, 34, 0.86)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 20);
      ctx.fill();
      ctx.stroke();

      // Top Pill Badge
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.beginPath();
      ctx.roundRect(cx - 115, cardY + 24, 230, 26, 13);
      ctx.fill();
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '800 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('360° ORBITAL TURRET SHOOTER', cx, cardY + 41);

      // Glowing Main Title
      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 26;
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 44px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('ORBITAL CORE', cx, cardY + 102);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('DEFENSE', cx, cardY + 136);
      ctx.restore();

      // Feature Strip
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('3 BALANCED WEAPONS  •  EMP NOVA  •  WAVE UPGRADES', cx, cardY + 170);

      // Pulsing Start Button
      const pulse = 0.88 + 0.12 * Math.sin(nowSec * 5);
      const btnW = 260;
      const btnH = 48;
      const btnX = cx - btnW / 2;
      const btnY = cardY + 196;

      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.6)';
      ctx.shadowBlur = 18;
      const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
      btnGrad.addColorStop(0, '#06b6d4');
      btnGrad.addColorStop(1, '#2563eb');
      ctx.fillStyle = btnGrad;
      ctx.beginPath();
      ctx.roundRect(btnX, btnY, btnW, btnH, 12);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('CLICK OR PRESS ANY KEY', cx, btnY + 29);

      // High Score & Playtime Footer
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`HIGH SCORE: ${highScore}   •   PLAYTIME: ${formatPlaytime(totalPlaytime)}`, cx, cardY + 274);
      ctx.restore();
    }

    function drawLoadingScreen(nowSec) {
      drawBackground();
      const duration = 1.75;
      const raw = Math.min(1, introTimer / duration);
      const pct = 1 - Math.pow(1 - raw, 2.3);

      const ringR = 58;
      const ringY = cy - 42;

      // Background Track Ring
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, ringY, ringR, 0, Math.PI * 2);
      ctx.stroke();

      // Animated Gradient Progress Arc
      const arcGrad = ctx.createLinearGradient(cx - ringR, ringY - ringR, cx + ringR, ringY + ringR);
      arcGrad.addColorStop(0, '#38bdf8');
      arcGrad.addColorStop(0.5, '#c084fc');
      arcGrad.addColorStop(1, '#facc15');
      ctx.strokeStyle = arcGrad;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, ringY, ringR, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
      ctx.stroke();
      ctx.lineCap = 'butt';

      // Spinning Core & Orbiting Turret inside ring
      const corePulseR = 24 + Math.sin(nowSec * 8) * 3;
      const cGrad = ctx.createRadialGradient(cx, ringY, 4, cx, ringY, corePulseR * 1.4);
      cGrad.addColorStop(0, '#ffffff');
      cGrad.addColorStop(0.5, '#38bdf8');
      cGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(cx, ringY, corePulseR * 1.4, 0, Math.PI * 2);
      ctx.fill();

      const orbAng = nowSec * 4.5;
      const tx = cx + Math.cos(orbAng) * 40;
      const ty = ringY + Math.sin(orbAng) * 40;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(tx, ty, 6, 0, Math.PI * 2);
      ctx.fill();

      // Title
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('ORBITAL CORE DEFENSE', cx, ringY + 95);

      // Dynamic Boot Status Text
      const stages = [
        'CHARGING CENTRAL ENERGY CORE...',
        'CALIBRATING 360° TURRET GIMBALS...',
        'ARMING EMP NOVA CAPACITORS...',
        'SCANNING HOSTILE SECTORS...'
      ];
      const stageIdx = Math.min(stages.length - 1, Math.floor(pct * stages.length));
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(stages[stageIdx], cx, ringY + 122);

      // Progress Bar
      const barW = Math.min(340, width - 60);
      const barH = 12;
      const bx = cx - barW / 2;
      const by = ringY + 142;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, barW, barH, 6);
      ctx.fill();
      ctx.stroke();

      if (pct > 0.01) {
        const fillW = Math.max(12, (barW - 4) * pct);
        const barGrad = ctx.createLinearGradient(bx, by, bx + barW, by);
        barGrad.addColorStop(0, '#06b6d4');
        barGrad.addColorStop(0.55, '#3b82f6');
        barGrad.addColorStop(1, '#a855f7');
        ctx.fillStyle = barGrad;
        ctx.beginPath();
        ctx.roundRect(bx + 2, by + 2, fillW, barH - 4, 4);
        ctx.fill();
      }

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`${Math.round(pct * 100)}%`, cx, by + 32);

      if (introTimer >= duration) {
        showMenuOverlay();
      }
    }

    // Balanced Wave Composer
    function buildWaveQueue(waveNum) {
      const queue = [];
      const scoutCount = 5 + Math.floor(waveNum * 2.1);
      const hexCount = waveNum >= 2 ? Math.floor((waveNum - 1) * 1.15) : 0;
      const bomberCount = waveNum >= 3 ? Math.floor((waveNum - 1) * 0.65) : 0;

      for (let i = 0; i < scoutCount; i++) queue.push('scout');
      for (let i = 0; i < hexCount; i++) queue.push('hexagon');
      for (let i = 0; i < bomberCount; i++) queue.push('bomber');

      for (let i = queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [queue[i], queue[j]] = [queue[j], queue[i]];
      }
      return queue;
    }

    function spawnEnemy(type, customPos = null) {
      const angle = Math.random() * Math.PI * 2;
      const spawnDist = Math.hypot(cx, cy) + 34;
      const x = customPos ? customPos.x : cx + Math.cos(angle) * spawnDist;
      const y = customPos ? customPos.y : cy + Math.sin(angle) * spawnDist;
      const waveScale = 1 + (wave - 1) * 0.11;

      const colorMap = {
        scout: '#fb7185',
        hexagon: '#f59e0b',
        mini_hex: '#fbbf24',
        bomber: '#a855f7'
      };
      const portalColor = colorMap[type] || '#38bdf8';

      // Edge-of-Screen Warp-In Portal Flash & Shock Ring
      if (!customPos) {
        spawnWarpPortal(x, y, Math.atan2(cy - y, cx - x), portalColor);
      }
      spawnShockRing(x, y, 28, portalColor, 2, 0.25);

      if (type === 'scout') {
        enemies.push({
          type: 'scout',
          x,
          y,
          r: 13,
          hp: Math.round(22 * waveScale),
          maxHp: Math.round(22 * waveScale),
          shield: 0,
          maxShield: 0,
          speed: Math.min(155, 86 + wave * 3.2),
          coreDmg: 8,
          scoreVal: 15,
          ultVal: 7,
          color: '#fb7185',
          rot: Math.random() * Math.PI * 2,
          trail: [],
          hitFlash: 0,
          spawnScale: 0.1,
          slowTimer: 0
        });
      } else if (type === 'hexagon') {
        enemies.push({
          type: 'hexagon',
          x,
          y,
          r: 20,
          hp: Math.round(58 * waveScale),
          maxHp: Math.round(58 * waveScale),
          shield: 0,
          maxShield: 0,
          speed: Math.min(95, 52 + wave * 1.8),
          coreDmg: 14,
          scoreVal: 35,
          ultVal: 13,
          color: '#f59e0b',
          rot: Math.random() * Math.PI * 2,
          trail: [],
          hitFlash: 0,
          spawnScale: 0.1,
          slowTimer: 0
        });
      } else if (type === 'mini_hex') {
        enemies.push({
          type: 'mini_hex',
          x,
          y,
          r: 12,
          hp: Math.round(24 * waveScale),
          maxHp: Math.round(24 * waveScale),
          shield: 0,
          maxShield: 0,
          speed: Math.min(130, 76 + wave * 2.4),
          coreDmg: 7,
          scoreVal: 15,
          ultVal: 6,
          color: '#fbbf24',
          rot: Math.random() * Math.PI * 2,
          trail: [],
          hitFlash: 0,
          spawnScale: 0.2,
          slowTimer: 0
        });
      } else if (type === 'bomber') {
        const sh = Math.round(45 * waveScale);
        enemies.push({
          type: 'bomber',
          x,
          y,
          r: 22,
          hp: Math.round(55 * waveScale),
          maxHp: Math.round(55 * waveScale),
          shield: sh,
          maxShield: sh,
          speed: Math.min(82, 44 + wave * 1.5),
          coreDmg: 20,
          scoreVal: 55,
          ultVal: 18,
          color: '#a855f7',
          rot: Math.random() * Math.PI * 2,
          trail: [],
          hitFlash: 0,
          spawnScale: 0.1,
          slowTimer: 0
        });
      }
    }

    function maybeDropPowerup(x, y) {
      if (Math.random() > 0.14 || powerups.length >= 3) return;
      const types = ['triple', 'rapid', 'repair'];
      const chosen = types[Math.floor(Math.random() * types.length)];
      const orbitDist = 92 + Math.random() * 55;
      const orbitAngle = Math.atan2(y - cy, x - cx);
      powerups.push({
        type: chosen,
        orbitDist,
        orbitAngle,
        orbitSpeed: (Math.random() < 0.5 ? 1 : -1) * 0.65,
        x: cx + Math.cos(orbitAngle) * orbitDist,
        y: cy + Math.sin(orbitAngle) * orbitDist,
        r: 13,
        life: 14.0
      });
    }

    function collectPowerup(p) {
      playSound('powerup');
      if (p.type === 'triple') {
        runStats.tempTripleTimer = 7.5;
        addFloatingText(p.x, p.y - 10, 'TRIPLE SHOT!', '#38bdf8');
        spawnShockRing(p.x, p.y, 44, '#38bdf8', 3, 0.3);
      } else if (p.type === 'rapid') {
        runStats.tempRapidTimer = 7.5;
        addFloatingText(p.x, p.y - 10, 'RAPID OVERDRIVE!', '#facc15');
        spawnShockRing(p.x, p.y, 44, '#facc15', 3, 0.3);
      } else if (p.type === 'repair') {
        const heal = 18;
        runStats.hp = Math.min(runStats.maxHp, runStats.hp + heal);
        coreHealRipple = 1.0;
        addFloatingText(p.x, p.y - 10, `+${heal} CORE HP`, '#4ade80');
        spawnShockRing(cx, cy, CORE_RADIUS + 34, '#4ade80', 4, 0.45);
      }
      spawnParticles(p.x, p.y, '#ffffff', 14, 1.0);
      updateHud();
    }

    // Ultimate Ability: EMP Nova
    function triggerEmpNova() {
      if (gameState !== 'playing' || ultCharge < 100) return;
      ultCharge = 0;
      const maxR = Math.min(width, height) * 0.48 * runStats.ultRadiusMult;
      empWaves.push({
        r: CORE_RADIUS,
        maxR,
        speed: 650,
        alpha: 1,
        hitSet: new Set()
      });
      playSound('emp');
      triggerScreenFlash('#38bdf8', 0.32);
      addScreenShake(12, 0.4);
      addFloatingText(cx, cy - 48, '💥 EMP NOVA!', '#38bdf8');
      spawnParticles(cx, cy, '#38bdf8', 34, 1.5);
      spawnShockRing(cx, cy, maxR * 0.75, '#ffffff', 4, 0.45);
      updateHud();
    }

    function damageEnemy(enemy, rawDamage, sourceColor = '#38bdf8', allowChain = false, impactAngle = null) {
      if (enemy.hp <= 0) return;

      enemy.hitFlash = 1.0;
      spawnHitMarker(enemy.x, enemy.y, sourceColor, rawDamage >= 35);

      // Subtle knockback impulse on hit
      if (impactAngle !== null) {
        const kb = enemy.type === 'scout' ? 6 : 3;
        enemy.x += Math.cos(impactAngle) * kb;
        enemy.y += Math.sin(impactAngle) * kb;
      }

      let dmg = rawDamage;
      // Shields absorb damage first
      if (enemy.shield > 0) {
        const shieldMult = selectedWeaponKey === 'rail' ? 1.35 : 1.0;
        const absorbed = Math.min(enemy.shield, dmg * shieldMult);
        enemy.shield -= absorbed;
        dmg -= absorbed / shieldMult;
        spawnParticles(enemy.x, enemy.y, '#60a5fa', 5, 0.7);
        spawnShockRing(enemy.x, enemy.y, enemy.r + 12, '#60a5fa', 2.5, 0.2);
        if (enemy.shield <= 0) {
          addFloatingText(enemy.x, enemy.y - 14, 'SHIELD BROKEN!', '#93c5fd');
          spawnShockRing(enemy.x, enemy.y, enemy.r + 24, '#93c5fd', 3.5, 0.32);
        }
      }

      if (dmg > 0) {
        enemy.hp -= dmg;
        spawnParticles(enemy.x, enemy.y, sourceColor, 4, 0.65);
      }

      // Lightning Chain Logic
      const totalChains = (allowChain ? WEAPONS[selectedWeaponKey].chain + runStats.bonusChain : 0);
      if (totalChains > 0) {
        let currentSource = enemy;
        const visited = new Set([enemy]);
        for (let c = 0; c < totalChains; c++) {
          let nearest = null;
          let nearestDist = 135;
          for (const other of enemies) {
            if (other.hp > 0 && !visited.has(other)) {
              const d = Math.hypot(other.x - currentSource.x, other.y - currentSource.y);
              if (d < nearestDist) {
                nearestDist = d;
                nearest = other;
              }
            }
          }
          if (!nearest) break;
          visited.add(nearest);
          nearest.slowTimer = Math.max(nearest.slowTimer, 1.3);
          lightningArcs.push({
            x1: currentSource.x,
            y1: currentSource.y,
            x2: nearest.x,
            y2: nearest.y,
            life: 0.16
          });
          spawnShockRing(nearest.x, nearest.y, 18, '#facc15', 2, 0.2);
          damageEnemy(nearest, rawDamage * 0.52, '#facc15', false);
          currentSource = nearest;
        }
      }

      // Check Enemy Destruction
      if (enemy.hp <= 0) {
        playSound('enemy_die');
        comboCount += 1;
        comboTimer = COMBO_WINDOW;
        const mult = getComboMultiplier();
        const gainedScore = Math.round(enemy.scoreVal * mult);
        score += gainedScore;
        saveHighScore();

        ultCharge = Math.min(100, ultCharge + enemy.ultVal * runStats.ultChargeMult);
        spawnEnemyDeathDebris(enemy);
        const label = mult > 1 ? `+${gainedScore} (${mult.toFixed(1)}×)` : `+${gainedScore}`;
        addFloatingText(enemy.x, enemy.y - 8, label, mult >= 2 ? '#facc15' : enemy.color);
        addScreenShake(enemy.type === 'scout' ? 2.5 : 5, 0.14);
        maybeDropPowerup(enemy.x, enemy.y);

        // Armored Hexagon splits into 2 Mini Hexagons
        if (enemy.type === 'hexagon') {
          const perpAngle = Math.atan2(enemy.y - cy, enemy.x - cx) + Math.PI / 2;
          spawnEnemy('mini_hex', {
            x: enemy.x + Math.cos(perpAngle) * 16,
            y: enemy.y + Math.sin(perpAngle) * 16
          });
          spawnEnemy('mini_hex', {
            x: enemy.x - Math.cos(perpAngle) * 16,
            y: enemy.y - Math.sin(perpAngle) * 16
          });
        }
        updateHud();
      } else {
        playSound('hit');
      }
    }

    function fireTurretVolley() {
      const wep = WEAPONS[selectedWeaponKey];
      const baseDmg = wep.damage * runStats.damageMult;
      const totalPierce = wep.pierce + runStats.bonusPierce;
      const projectileCount = 1 + runStats.extraProjectiles + (runStats.tempTripleTimer > 0 ? 2 : 0);
      const fanSpread = projectileCount > 1 ? 0.14 : 0;

      // Turret Recoil Kickback & Sound
      turretRecoil = wep.id === 'rail' ? 7.5 : wep.id === 'tesla' ? 5.0 : 3.5;
      playSound(`shoot_${wep.id}`);

      const spawnBolt = (angle, dmgMult = 1.0, radiusScale = 1.0) => {
        const jitter = (Math.random() - 0.5) * wep.spread;
        const finalAngle = angle + jitter;
        const muzzleDist = TURRET_ORBIT_R + 15;
        const mx = cx + Math.cos(finalAngle) * muzzleDist;
        const my = cy + Math.sin(finalAngle) * muzzleDist;

        spawnMuzzleFlash(mx, my, finalAngle, wep.color, radiusScale);
        spawnParticles(mx, my, wep.color, 2, 0.45);

        bolts.push({
          x: mx,
          y: my,
          vx: Math.cos(finalAngle) * wep.speed,
          vy: Math.sin(finalAngle) * wep.speed,
          damage: baseDmg * dmgMult,
          pierceLeft: totalPierce,
          hitEnemies: new Set(),
          trail: [{ x: mx, y: my }],
          color: wep.color,
          r: wep.projRadius * radiusScale,
          isRail: wep.id === 'rail',
          isTesla: wep.id === 'tesla',
          life: 1.5
        });
      };

      // Primary Front Volley
      for (let i = 0; i < projectileCount; i++) {
        const offset = (i - (projectileCount - 1) / 2) * fanSpread;
        spawnBolt(turretAngle + offset, 1.0, 1.0);
      }

      // Rear Guard Cannons
      if (runStats.rearCannons > 0) {
        const rearCount = runStats.rearCannons;
        for (let i = 0; i < rearCount; i++) {
          const offset = (i - (rearCount - 1) / 2) * 0.16;
          spawnBolt(turretAngle + Math.PI + offset, 0.65, 0.85);
        }
      }
    }

    function updateDrones(dt) {
      if (runStats.drones <= 0) return;
      runStats.droneAngle += dt * 1.65;
      runStats.droneFireTimer -= dt;

      if (runStats.droneFireTimer <= 0 && enemies.length > 0) {
        runStats.droneFireTimer = 0.55;
        for (let d = 0; d < runStats.drones; d++) {
          const ang = runStats.droneAngle + (d * Math.PI * 2) / runStats.drones;
          const dx = cx + Math.cos(ang) * (TURRET_ORBIT_R + 30);
          const dy = cy + Math.sin(ang) * (TURRET_ORBIT_R + 30);

          let target = null;
          let bestDist = 360;
          for (const e of enemies) {
            if (e.hp <= 0) continue;
            const dist = Math.hypot(e.x - dx, e.y - dy);
            if (dist < bestDist) {
              bestDist = dist;
              target = e;
            }
          }
          if (target) {
            const aim = Math.atan2(target.y - dy, target.x - dx);
            spawnMuzzleFlash(dx, dy, aim, '#4ade80', 0.75);
            bolts.push({
              x: dx,
              y: dy,
              vx: Math.cos(aim) * 620,
              vy: Math.sin(aim) * 620,
              damage: 14 * runStats.damageMult,
              pierceLeft: 0,
              hitEnemies: new Set(),
              trail: [{ x: dx, y: dy }],
              color: '#4ade80',
              r: 3.8,
              isRail: false,
              isTesla: false,
              life: 1.2
            });
          }
        }
      }
    }

    // Golden Victory Sweep before Upgrade Draft
    function triggerWaveClearSweep() {
      gameState = 'wave_clear';
      playSound('wave_clear');
      victorySweep = {
        r: CORE_RADIUS,
        maxR: Math.hypot(cx, cy) + 60,
        timer: 0.72
      };
      spawnShockRing(cx, cy, 260, '#facc15', 4.5, 0.6);
      addFloatingText(cx, cy - 52, `WAVE ${wave} CLEARED!`, '#facc15');
    }

    // Between-Wave Upgrade Draft Screen
    function openUpgradeDraft() {
      gameState = 'upgrade';
      if (runStats.waveRegen > 0) {
        const before = runStats.hp;
        runStats.hp = Math.min(runStats.maxHp, runStats.hp + runStats.waveRegen);
        if (runStats.hp > before) coreHealRipple = 1.0;
      }
      updateHud();

      const available = UPGRADE_POOL.filter((u) => (runStats.stacks[u.id] || 0) < u.maxStacks);
      if (available.length === 0) {
        startNextWave();
        return;
      }

      const poolCopy = [...available];
      currentDraftChoices = [];
      while (currentDraftChoices.length < 3 && poolCopy.length > 0) {
        const idx = Math.floor(Math.random() * poolCopy.length);
        currentDraftChoices.push(poolCopy.splice(idx, 1)[0]);
      }

      overlay.style.display = 'flex';
      overlay.innerHTML = `
        <div style="max-width: 620px; width: 100%; background: rgba(12, 20, 38, 0.96); border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 20px; padding: 22px 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.75); text-align: center;">
          <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #38bdf8; margin-bottom: 4px;">
            Wave ${wave} Cleared!
          </div>
          <h2 style="margin: 0 0 6px; font-size: 24px; font-weight: 800; color: #ffffff;">
            SELECT CORE UPGRADE
          </h2>
          <p style="margin: 0 0 16px; color: #94a3b8; font-size: 12.5px;">
            Choose 1 module to install before Wave ${wave + 1} begins (or press <strong>1</strong>, <strong>2</strong>, or <strong>3</strong>)
          </p>

          <div style="display: grid; grid-template-columns: repeat(${currentDraftChoices.length}, 1fr); gap: 12px;">
            ${currentDraftChoices.map((card, idx) => {
              const curStacks = runStats.stacks[card.id] || 0;
              return `
                <button class="oc-upgrade-card" data-idx="${idx}" style="
                  background: linear-gradient(180deg, rgba(30, 41, 59, 0.85), rgba(15, 23, 42, 0.95));
                  border: 2px solid rgba(148, 163, 184, 0.25);
                  border-radius: 14px;
                  padding: 16px 12px;
                  cursor: pointer;
                  text-align: center;
                  color: #f8fafc;
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
                  transition: transform 0.15s ease, border-color 0.15s ease;
                ">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                      <span style="font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 99px; background: rgba(255,255,255,0.1); color: ${card.color};">
                        ${card.rarity}
                      </span>
                      <span style="font-size: 10px; font-weight: 700; color: #94a3b8;">
                        Rank ${curStacks}/${card.maxStacks}
                      </span>
                    </div>
                    <div style="font-size: 32px; margin: 6px 0;">${card.icon}</div>
                    <div style="font-size: 14px; font-weight: 800; color: #ffffff; margin-bottom: 6px;">${card.name}</div>
                    <p style="margin: 0; font-size: 12px; color: #cbd5e1; line-height: 1.45;">${card.desc}</p>
                  </div>
                  <div style="margin-top: 14px; padding: 6px; border-radius: 8px; background: rgba(56, 189, 248, 0.16); color: #7dd3fc; font-size: 11px; font-weight: 800;">
                    Press [${idx + 1}] to Install
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;

      overlay.querySelectorAll('.oc-upgrade-card').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          btn.style.borderColor = '#38bdf8';
          btn.style.transform = 'translateY(-3px)';
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.borderColor = 'rgba(148, 163, 184, 0.25)';
          btn.style.transform = 'translateY(0)';
        });
        btn.addEventListener('click', () => {
          const i = parseInt(btn.getAttribute('data-idx'), 10);
          selectUpgradeChoice(i);
        });
      });
    }

    function selectUpgradeChoice(index) {
      if (gameState !== 'upgrade' || !currentDraftChoices[index]) return;
      const chosen = currentDraftChoices[index];
      const beforeHp = runStats.hp;
      chosen.apply(runStats);
      if (runStats.hp > beforeHp) coreHealRipple = 1.0;
      runStats.stacks[chosen.id] = (runStats.stacks[chosen.id] || 0) + 1;
      playSound('powerup');
      spawnShockRing(cx, cy, 130, chosen.color, 3.5, 0.4);
      addFloatingText(cx, cy - 42, `INSTALLED: ${chosen.name.toUpperCase()}`, chosen.color);
      startNextWave();
    }

    function startNextWave() {
      wave += 1;
      enemiesToSpawn = buildWaveQueue(wave);
      spawnTimer = 0.6;
      waveBannerTimer = 2.0;
      gameState = 'playing';
      overlay.style.display = 'none';
      updateHud();
    }

    function resetGame() {
      getAudioCtx();
      score = 0;
      wave = 1;
      comboCount = 0;
      comboTimer = 0;
      ultCharge = 35;
      empWaves = [];
      bolts = [];
      enemies = [];
      powerups = [];
      particles = [];
      shockRings = [];
      debrisShards = [];
      muzzleFlashes = [];
      hitMarkers = [];
      warpPortals = [];
      victorySweep = null;
      coreHealRipple = 0;
      lightningArcs = [];
      floatingTexts = [];
      fireTimer = 0;
      turretRecoil = 0;
      shakeTimer = 0;
      coreDamageFlash = 0;
      screenFlashAlpha = 0;

      runStats = {
        hp: 100,
        maxHp: 100,
        waveRegen: 0,
        fireRateMult: 1.0,
        damageMult: 1.0,
        extraProjectiles: 0,
        rearCannons: 0,
        drones: 0,
        droneAngle: 0,
        droneFireTimer: 0.4,
        bonusPierce: 0,
        bonusChain: 0,
        ultChargeMult: 1.0,
        ultRadiusMult: 1.0,
        slowFieldLevel: 0,
        tempTripleTimer: 0,
        tempRapidTimer: 0,
        stacks: {}
      };

      enemiesToSpawn = buildWaveQueue(1);
      spawnTimer = 0.5;
      waveBannerTimer = 2.0;
      gameState = 'playing';
      pauseBtn.textContent = '⏸ Pause (P)';
      overlay.style.display = 'none';
      spawnShockRing(cx, cy, 180, '#38bdf8', 4, 0.5);
      updateHud();
    }

    function showMenuOverlay() {
      gameState = 'menu';
      const activeWep = WEAPONS[selectedWeaponKey];
      overlay.style.display = 'flex';
      overlay.innerHTML = `
        <div style="max-width: 620px; width: 100%; background: rgba(12, 20, 38, 0.96); border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 20px; padding: 20px 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.72); text-align: center;">
          <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 4px;">
            <span style="font-size: 30px;">🛸</span>
            <h2 style="margin: 0; font-size: 25px; font-weight: 800; color: #ffffff; letter-spacing: -0.02em;">
              ORBITAL CORE DEFENSE
            </h2>
          </div>
          <p style="margin: 0 0 14px; color: #7dd3fc; font-size: 12.5px; font-weight: 600;">
            High Score: <strong>${highScore}</strong> &nbsp;•&nbsp; Playtime: <strong>${formatPlaytime(totalPlaytime)}</strong>
          </p>

          <!-- 1. Balanced Starting Turret Weapon Choice -->
          <div style="margin-bottom: 14px;">
            <div style="font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #38bdf8; margin-bottom: 6px;">
              1. Choose Turret Chassis (Balanced Loadouts)
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px;">
              ${WEAPON_ORDER.map((wKey, idx) => {
                const w = WEAPONS[wKey];
                const isSel = selectedWeaponKey === wKey;
                return `
                  <button class="oc-wep-card" data-wep="${wKey}" style="
                    padding: 10px 8px;
                    border-radius: 12px;
                    cursor: pointer;
                    text-align: center;
                    transition: all 0.15s ease;
                    border: 2px solid ${isSel ? w.color : 'rgba(255,255,255,0.14)'};
                    background: ${isSel ? 'rgba(30, 41, 59, 0.95)' : 'rgba(9, 14, 28, 0.7)'};
                    box-shadow: ${isSel ? `0 0 18px ${w.glow}` : 'none'};
                    color: #f8fafc;
                  ">
                    <div style="font-size: 20px; margin-bottom: 2px;">${w.icon}</div>
                    <div style="font-size: 12.5px; font-weight: 800; color: ${isSel ? w.color : '#ffffff'};">${idx + 1}. ${w.name}</div>
                    <div style="font-size: 10px; font-weight: 700; color: #94a3b8; margin-top: 2px;">${w.role}</div>
                    <div style="margin-top: 5px; font-size: 9.5px; font-weight: 700; color: #e2e8f0; background: rgba(255,255,255,0.07); padding: 3px 5px; border-radius: 6px;">
                      ${w.statsTag}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
            <div style="margin-top: 6px; padding: 6px 10px; border-radius: 8px; background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.22); font-size: 11.5px; color: #e0f2fe;">
              <strong>${activeWep.name}:</strong> ${activeWep.desc}
            </div>
          </div>

          <!-- How to Play & Controls -->
          <div style="display: grid; grid-template-columns: 1.25fr 1fr; gap: 10px; text-align: left; margin-bottom: 16px;">
            <div style="background: rgba(9, 14, 28, 0.7); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 12px; padding: 11px 13px;">
              <div style="font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #4ade80; margin-bottom: 4px;">How to Play</div>
              <ul style="margin: 0; padding-left: 15px; color: #cbd5e1; font-size: 11.5px; line-height: 1.48;">
                <li>Protect the central core (100 HP) from incoming enemy waves.</li>
                <li>Chain rapid kills to build your <strong>Score Combo</strong> & charge <strong>EMP Nova</strong>.</li>
                <li>Draft <strong>Upgrade Cards</strong> after every wave to evolve your turret.</li>
              </ul>
            </div>
            <div style="background: rgba(9, 14, 28, 0.7); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 12px; padding: 11px 13px;">
              <div style="font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #facc15; margin-bottom: 4px;">Controls</div>
              <div style="font-size: 11px; color: #e2e8f0; line-height: 1.55;">
                <div><strong style="color:#fff;">Mouse / A-D / Arrows:</strong> Aim 360°</div>
                <div><strong style="color:#fff;">Auto-Fire:</strong> Always Active</div>
                <div><strong style="color:#38bdf8;">Space / E / Right-Click:</strong> EMP Nova</div>
                <div><strong style="color:#fff;">1/2/3:</strong> Select &nbsp;•&nbsp; <strong style="color:#fff;">P:</strong> Pause &nbsp;•&nbsp; <strong style="color:#fff;">R:</strong> Reset</div>
              </div>
            </div>
          </div>

          <button id="oc-start-btn" style="width: 100%; padding: 12px 20px; font-size: 15.5px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #0284c7, #2563eb); border: none; border-radius: 11px; cursor: pointer; box-shadow: 0 8px 25px rgba(37, 99, 235, 0.45);">
            ▶ LAUNCH WITH ${activeWep.name.toUpperCase()}
          </button>
        </div>
      `;

      overlay.querySelectorAll('.oc-wep-card').forEach((card) => {
        card.addEventListener('click', () => {
          const w = card.getAttribute('data-wep');
          if (WEAPONS[w]) {
            selectedWeaponKey = w;
            try {
              localStorage.setItem(WEAPON_KEY, selectedWeaponKey);
            } catch (e) {}
            showMenuOverlay();
          }
        });
      });

      const startBtn = overlay.querySelector('#oc-start-btn');
      if (startBtn) startBtn.addEventListener('click', resetGame);
    }

    function showGameOverOverlay() {
      gameState = 'gameover';
      saveHighScore();
      savePlaytime();
      updateHud();

      const installedList = Object.entries(runStats.stacks || {})
        .map(([id, count]) => {
          const up = UPGRADE_POOL.find((u) => u.id === id);
          return up ? `${up.icon} ${up.name} (Lv.${count})` : null;
        })
        .filter(Boolean);

      overlay.style.display = 'flex';
      overlay.innerHTML = `
        <div style="max-width: 470px; width: 100%; background: rgba(12, 20, 38, 0.96); border: 1px solid rgba(248, 113, 113, 0.45); border-radius: 18px; padding: 24px; box-shadow: 0 24px 55px rgba(0,0,0,0.72); text-align: center;">
          <div style="font-size: 36px; margin-bottom: 4px;">💥</div>
          <h2 style="margin: 0 0 4px; font-size: 25px; font-weight: 800; color: #f87171;">CORE BREACHED</h2>
          <p style="margin: 0 0 14px; color: #94a3b8; font-size: 13px;">
            Weapon: <strong style="color:#38bdf8;">${WEAPONS[selectedWeaponKey].name}</strong> &nbsp;•&nbsp; Reached <strong style="color:#fff;">Wave ${wave}</strong>
          </p>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: rgba(9, 14, 28, 0.7); border-radius: 12px; padding: 12px 10px; margin-bottom: 14px; border: 1px solid rgba(255, 255, 255, 0.12);">
            <div>
              <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Score</div>
              <div style="font-size: 20px; font-weight: 800; color: #ffffff;">${score}</div>
            </div>
            <div>
              <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Best</div>
              <div style="font-size: 20px; font-weight: 800; color: #facc15;">${highScore}</div>
            </div>
            <div>
              <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Playtime</div>
              <div style="font-size: 14px; font-weight: 800; color: #38bdf8; margin-top: 4px;">${formatPlaytime(totalPlaytime)}</div>
            </div>
          </div>

          ${installedList.length > 0 ? `
            <div style="margin-bottom: 16px; padding: 8px 10px; border-radius: 10px; background: rgba(255,255,255,0.05); font-size: 11px; color: #cbd5e1;">
              <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: #38bdf8; margin-bottom: 4px;">Run Loadout</div>
              ${installedList.join(' &nbsp;•&nbsp; ')}
            </div>
          ` : ''}

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <button id="oc-loadout-btn" style="padding: 12px 14px; font-size: 13.5px; font-weight: 800; color: #e2e8f0; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 10px; cursor: pointer;">
              🛸 CHANGE WEAPON
            </button>
            <button id="oc-retry-btn" style="padding: 12px 14px; font-size: 13.5px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #0284c7, #2563eb); border: none; border-radius: 10px; cursor: pointer;">
              ↻ PLAY AGAIN (R)
            </button>
          </div>
        </div>
      `;
      const loadoutBtn = overlay.querySelector('#oc-loadout-btn');
      if (loadoutBtn) loadoutBtn.addEventListener('click', showMenuOverlay);
      const retryBtn = overlay.querySelector('#oc-retry-btn');
      if (retryBtn) retryBtn.addEventListener('click', resetGame);
    }

    function togglePause() {
      if (gameState === 'playing') {
        gameState = 'paused';
        pauseBtn.textContent = '▶ Resume (P)';
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 340px; width: 100%; background: rgba(12, 20, 38, 0.96); border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 16px; padding: 26px; text-align: center;">
            <h2 style="margin: 0 0 8px; font-size: 24px; font-weight: 800; color: #fff;">PAUSED</h2>
            <p style="margin: 0 0 18px; color: #7dd3fc; font-size: 13px;">Wave ${wave} • ${formatPlaytime(totalPlaytime)}</p>
            <button id="oc-resume-btn" style="width: 100%; padding: 12px 18px; font-size: 15px; font-weight: 800; color: #fff; background: #2563eb; border: none; border-radius: 10px; cursor: pointer; margin-bottom: 8px;">
              ▶ RESUME (P)
            </button>
            <button id="oc-menu-btn" style="width: 100%; padding: 10px 18px; font-size: 13px; font-weight: 700; color: #e2e8f0; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 10px; cursor: pointer;">
              🛸 WEAPON SELECT
            </button>
          </div>
        `;
        const resumeBtn = overlay.querySelector('#oc-resume-btn');
        if (resumeBtn) resumeBtn.addEventListener('click', togglePause);
        const menuBtn = overlay.querySelector('#oc-menu-btn');
        if (menuBtn) menuBtn.addEventListener('click', showMenuOverlay);
      } else if (gameState === 'paused') {
        gameState = 'playing';
        pauseBtn.textContent = '⏸ Pause (P)';
        overlay.style.display = 'none';
      }
    }

    function update(dt) {
      corePulse += dt * 3.5;
      if (gameState === 'cover' || gameState === 'loading') {
        introTimer += dt;
        return;
      }

      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (coreDamageFlash > 0) coreDamageFlash = Math.max(0, coreDamageFlash - dt * 2.5);
      if (coreHealRipple > 0) coreHealRipple = Math.max(0, coreHealRipple - dt * 2.0);
      if (waveBannerTimer > 0) waveBannerTimer = Math.max(0, waveBannerTimer - dt);
      if (turretRecoil > 0) turretRecoil = Math.max(0, turretRecoil - dt * 34);
      if (screenFlashAlpha > 0) screenFlashAlpha = Math.max(0, screenFlashAlpha - dt * 1.4);

      // Update Shockwave Rings
      for (let i = shockRings.length - 1; i >= 0; i--) {
        const sr = shockRings[i];
        sr.life -= dt;
        const t = 1 - Math.max(0, sr.life / sr.maxLife);
        sr.r = 4 + (sr.maxR - 4) * (1 - Math.pow(1 - t, 2.5));
        if (sr.life <= 0) shockRings.splice(i, 1);
      }

      // Update Muzzle Flashes
      for (let i = muzzleFlashes.length - 1; i >= 0; i--) {
        muzzleFlashes[i].life -= dt;
        if (muzzleFlashes[i].life <= 0) muzzleFlashes.splice(i, 1);
      }

      // Update Hit Markers
      for (let i = hitMarkers.length - 1; i >= 0; i--) {
        hitMarkers[i].life -= dt;
        if (hitMarkers[i].life <= 0) hitMarkers.splice(i, 1);
      }

      // Update Warp Portals
      for (let i = warpPortals.length - 1; i >= 0; i--) {
        warpPortals[i].life -= dt;
        if (warpPortals[i].life <= 0) warpPortals.splice(i, 1);
      }

      // Update Spinning Enemy Death Debris Shards
      for (let i = debrisShards.length - 1; i >= 0; i--) {
        const ds = debrisShards[i];
        ds.x += ds.vx * dt;
        ds.y += ds.vy * dt;
        ds.vx *= 0.92;
        ds.vy *= 0.92;
        ds.rot += ds.vRot * dt;
        ds.life -= dt;
        if (ds.life <= 0) debrisShards.splice(i, 1);
      }

      // Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.93;
        pt.vy *= 0.93;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      // Update Lightning Arcs
      for (let i = lightningArcs.length - 1; i >= 0; i--) {
        lightningArcs[i].life -= dt;
        if (lightningArcs[i].life <= 0) lightningArcs.splice(i, 1);
      }

      // Update Floating Texts
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 36 * dt;
        ft.life -= dt;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
      }

      // Handle Golden Wave Clear Victory Sweep Transition
      if (gameState === 'wave_clear' && victorySweep) {
        victorySweep.timer -= dt;
        const progress = 1 - Math.max(0, victorySweep.timer / 0.72);
        victorySweep.r = CORE_RADIUS + (victorySweep.maxR - CORE_RADIUS) * (1 - Math.pow(1 - progress, 2.2));
        if (victorySweep.timer <= 0) {
          victorySweep = null;
          openUpgradeDraft();
        }
        return;
      }

      if (gameState !== 'playing') return;

      // Playtime Tracking
      totalPlaytime += dt;
      playtimeSaveTimer += dt;
      if (playtimeSaveTimer >= 1.0) {
        playtimeSaveTimer = 0;
        savePlaytime();
        updateHud();
      }

      // Combo Multiplier Decay
      if (comboCount > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) {
          comboCount = 0;
          updateHud();
        }
      }

      // Core Low-HP Warning Sparks
      const hpRatio = runStats.maxHp > 0 ? runStats.hp / runStats.maxHp : 1;
      if (hpRatio <= 0.5) {
        coreWarningSparkTimer -= dt;
        if (coreWarningSparkTimer <= 0) {
          coreWarningSparkTimer = hpRatio <= 0.25 ? 0.14 : 0.34;
          const sparkCol = hpRatio <= 0.25 ? '#f87171' : '#facc15';
          spawnParticles(
            cx + (Math.random() - 0.5) * 26,
            cy + (Math.random() - 0.5) * 26,
            sparkCol,
            2,
            0.55
          );
        }
      }

      // Temp Buff Timers
      if (runStats.tempTripleTimer > 0) runStats.tempTripleTimer = Math.max(0, runStats.tempTripleTimer - dt);
      if (runStats.tempRapidTimer > 0) runStats.tempRapidTimer = Math.max(0, runStats.tempRapidTimer - dt);

      // Keyboard Turret Rotation
      const rotSpeed = 3.6;
      if (keys['KeyA'] || keys['ArrowLeft']) turretAngle -= rotSpeed * dt;
      if (keys['KeyD'] || keys['ArrowRight']) turretAngle += rotSpeed * dt;

      // Auto-Fire Weapon
      const wep = WEAPONS[selectedWeaponKey];
      const rapidMult = runStats.tempRapidTimer > 0 ? 1.45 : 1.0;
      const effectiveInterval = wep.fireInterval / (runStats.fireRateMult * rapidMult);
      fireTimer -= dt;
      if (fireTimer <= 0) {
        fireTimer = effectiveInterval;
        fireTurretVolley();
      }

      // Update Auto-Sentry Drones
      updateDrones(dt);

      // Update EMP Nova Shockwaves
      for (let i = empWaves.length - 1; i >= 0; i--) {
        const wv = empWaves[i];
        wv.r += wv.speed * dt;
        wv.alpha = Math.max(0, 1 - wv.r / wv.maxR);

        for (const e of enemies) {
          if (e.hp <= 0 || wv.hitSet.has(e)) continue;
          const dist = Math.hypot(e.x - cx, e.y - cy);
          if (dist <= wv.r + e.r) {
            wv.hitSet.add(e);
            e.shield = 0;
            e.slowTimer = 2.5;
            const pushAng = Math.atan2(e.y - cy, e.x - cx);
            e.x += Math.cos(pushAng) * 58;
            e.y += Math.sin(pushAng) * 58;
            damageEnemy(e, 70 + wave * 12, '#38bdf8', false, pushAng);
          }
        }

        if (wv.r >= wv.maxR) {
          empWaves.splice(i, 1);
        }
      }

      // Spawn Wave Enemies
      if (enemiesToSpawn.length > 0) {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          const nextType = enemiesToSpawn.shift();
          spawnEnemy(nextType);
          spawnTimer = Math.max(0.32, 1.15 - wave * 0.045);
        }
      }

      // Update Orbiting Powerups
      for (let i = powerups.length - 1; i >= 0; i--) {
        const p = powerups[i];
        p.orbitAngle += p.orbitSpeed * dt;
        p.x = cx + Math.cos(p.orbitAngle) * p.orbitDist;
        p.y = cy + Math.sin(p.orbitAngle) * p.orbitDist;
        p.life -= dt;
        if (p.life <= 0) {
          powerups.splice(i, 1);
        }
      }

      // Update Bolts & Collisions
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.trail.push({ x: b.x, y: b.y });
        if (b.trail.length > (b.isRail ? 9 : 5)) b.trail.shift();

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;

        if (b.life <= 0 || b.x < -40 || b.x > width + 40 || b.y < -40 || b.y > height + 40) {
          bolts.splice(i, 1);
          continue;
        }

        // Check Powerup Shoot Collection
        let collectedPowerup = false;
        for (let pIdx = powerups.length - 1; pIdx >= 0; pIdx--) {
          const p = powerups[pIdx];
          if (Math.hypot(b.x - p.x, b.y - p.y) <= b.r + p.r) {
            collectPowerup(p);
            powerups.splice(pIdx, 1);
            collectedPowerup = true;
            break;
          }
        }
        if (collectedPowerup && b.pierceLeft <= 0) {
          bolts.splice(i, 1);
          continue;
        }

        // Check Enemy Hit
        for (const e of enemies) {
          if (e.hp <= 0 || b.hitEnemies.has(e)) continue;
          if (Math.hypot(b.x - e.x, b.y - e.y) <= b.r + e.r) {
            b.hitEnemies.add(e);
            const impactAng = Math.atan2(b.vy, b.vx);
            spawnShockRing(b.x, b.y, 16, b.color, 2, 0.18);
            if (b.isTesla) {
              e.slowTimer = Math.max(e.slowTimer, 1.2);
            }
            damageEnemy(e, b.damage, b.color, true, impactAng);
            if (b.pierceLeft > 0) {
              b.pierceLeft -= 1;
              b.damage *= 0.85;
            } else {
              bolts.splice(i, 1);
              break;
            }
          }
        }
      }

      // Update Enemies
      const cryoRange = 175;
      const cryoMult = runStats.slowFieldLevel > 0 ? Math.pow(0.78, runStats.slowFieldLevel) : 1.0;

      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.hp <= 0) {
          enemies.splice(i, 1);
          continue;
        }

        if (e.spawnScale < 1) e.spawnScale = Math.min(1, e.spawnScale + dt * 4.5);
        if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 7.5);
        e.rot += dt * (e.type === 'scout' ? 3.5 : 1.4);
        if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);

        // Record Thruster Trail for Scouts
        if (e.type === 'scout') {
          e.trail.push({ x: e.x, y: e.y });
          if (e.trail.length > 7) e.trail.shift();
        }

        const distToCore = Math.hypot(cx - e.x, cy - e.y);
        const angleToCore = Math.atan2(cy - e.y, cx - e.x);

        let spdMult = e.slowTimer > 0 ? 0.65 : 1.0;
        if (runStats.slowFieldLevel > 0 && distToCore <= cryoRange) {
          spdMult *= cryoMult;
        }

        e.x += Math.cos(angleToCore) * e.speed * spdMult * dt;
        e.y += Math.sin(angleToCore) * e.speed * spdMult * dt;

        // Core Impact -> Breaks Combo Streak
        if (distToCore <= CORE_RADIUS + e.r - 4) {
          playSound('core_hit');
          if (comboCount > 0) {
            comboCount = 0;
            comboTimer = 0;
          }
          runStats.hp = Math.max(0, runStats.hp - e.coreDmg);
          coreDamageFlash = 1.0;
          triggerScreenFlash('#ef4444', 0.34);
          addScreenShake(10, 0.3);
          spawnShockRing(cx, cy, CORE_RADIUS + 46, '#ef4444', 5, 0.38);
          spawnParticles(e.x, e.y, '#ef4444', 20, 1.25);
          addFloatingText(cx, cy - 36, `-${e.coreDmg} HP`, '#f87171');
          enemies.splice(i, 1);
          updateHud();

          if (runStats.hp <= 0) {
            showGameOverOverlay();
            return;
          }
        }
      }

      // Check Wave Completion -> Trigger Golden Victory Sweep
      if (enemiesToSpawn.length === 0 && enemies.length === 0) {
        triggerWaveClearSweep();
      }
    }

    function drawBackground() {
      ctx.fillStyle = '#050816';
      ctx.fillRect(0, 0, width, height);

      // Subtle Radial Grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.lineWidth = 1;
      for (let r = 90; r < Math.max(width, height); r += 90) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Stars with gentle parallax twinkle
      for (const s of stars) {
        const alpha = s.alpha * (0.65 + 0.35 * Math.sin(corePulse + s.twinkle));
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cryo Perimeter Aura
      if (runStats.slowFieldLevel > 0) {
        const cryoGrad = ctx.createRadialGradient(cx, cy, CORE_RADIUS, cx, cy, 175);
        cryoGrad.addColorStop(0, 'rgba(56, 189, 248, 0.02)');
        cryoGrad.addColorStop(1, 'rgba(125, 211, 252, 0.14)');
        ctx.fillStyle = cryoGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 175, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.28)';
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    function drawCoreAndTurret() {
      const wep = WEAPONS[selectedWeaponKey];
      const hpRatio = runStats.maxHp > 0 ? runStats.hp / runStats.maxHp : 1;

      // Turret Orbit Ring
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, TURRET_ORBIT_R, 0, Math.PI * 2);
      ctx.stroke();

      // EMP Charge Arc around Orbit Ring
      if (ultCharge > 0) {
        ctx.strokeStyle = ultCharge >= 100 ? '#38bdf8' : 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = ultCharge >= 100 ? 4 : 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, TURRET_ORBIT_R + 5, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (ultCharge / 100)));
        ctx.stroke();
      }

      // Dual Counter-Rotating Reactor Containment Rings (Color shifts with Core HP)
      const reactorColor = coreDamageFlash > 0
        ? 'rgba(248, 113, 113, 0.8)'
        : hpRatio <= 0.25
        ? 'rgba(248, 113, 113, 0.65)'
        : hpRatio <= 0.5
        ? 'rgba(250, 204, 21, 0.55)'
        : 'rgba(125, 211, 252, 0.42)';

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(corePulse * (hpRatio <= 0.25 ? 1.1 : 0.45));
      ctx.strokeStyle = reactorColor;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, CORE_RADIUS + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner Counter-Rotating Geometric Reactor Polygon
      ctx.rotate(-corePulse * 0.9);
      ctx.strokeStyle = reactorColor;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = Math.cos(a) * (CORE_RADIUS * 0.52);
        const py = Math.sin(a) * (CORE_RADIUS * 0.52);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Core Heal Shield Ripple
      if (coreHealRipple > 0) {
        const ripR = CORE_RADIUS + (1 - coreHealRipple) * 32;
        ctx.save();
        ctx.globalAlpha = coreHealRipple * 0.8;
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, ripR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Central Energy Core
      const pulseSpeed = hpRatio <= 0.25 ? 2.4 : 1.0;
      const pulseR = CORE_RADIUS + Math.sin(corePulse * pulseSpeed) * 2.8;
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, pulseR * 1.45);
      if (coreDamageFlash > 0 || hpRatio <= 0.25) {
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.5, '#ef4444');
        coreGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      } else if (hpRatio <= 0.5) {
        coreGrad.addColorStop(0, '#fef9c3');
        coreGrad.addColorStop(0.5, '#f59e0b');
        coreGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      } else {
        coreGrad.addColorStop(0, '#e0f2fe');
        coreGrad.addColorStop(0.5, '#0284c7');
        coreGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = coreDamageFlash > 0 || hpRatio <= 0.25
        ? '#f87171'
        : hpRatio <= 0.5
        ? '#fbbf24'
        : '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx, cy, CORE_RADIUS * 0.72, 0, Math.PI * 2);
      ctx.fill();

      // Primary Orbiting Turret with Recoil Kickback
      const effectiveOrbitR = TURRET_ORBIT_R - turretRecoil * 0.5;
      const tx = cx + Math.cos(turretAngle) * effectiveOrbitR;
      const ty = cy + Math.sin(turretAngle) * effectiveOrbitR;

      // Tactical Laser Sight Line from Turret Barrel
      if (gameState === 'playing' || gameState === 'wave_clear') {
        const muzzleX = tx + Math.cos(turretAngle) * 14;
        const muzzleY = ty + Math.sin(turretAngle) * 14;
        const sightLen = pointerPos.active
          ? Math.max(60, Math.hypot(pointerPos.x - muzzleX, pointerPos.y - muzzleY))
          : 260;
        const endX = muzzleX + Math.cos(turretAngle) * sightLen;
        const endY = muzzleY + Math.sin(turretAngle) * sightLen;

        const laserGrad = ctx.createLinearGradient(muzzleX, muzzleY, endX, endY);
        laserGrad.addColorStop(0, wep.color);
        laserGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.save();
        ctx.globalAlpha = 0.34;
        ctx.strokeStyle = laserGrad;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(muzzleX, muzzleY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Kill-Streak Aura around Turret Pod when Combo >= 3
      if (comboCount >= 3) {
        const auraColor = comboCount >= 12 ? '#facc15' : comboCount >= 7 ? '#fb7185' : '#38bdf8';
        const auraR = 15 + Math.sin(corePulse * 2.5) * 2.5;
        ctx.save();
        ctx.strokeStyle = auraColor;
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tx, ty, auraR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(turretAngle);

      // Barrel with recoil slide
      const barrelX = -turretRecoil * 0.7;
      ctx.fillStyle = wep.color;
      ctx.fillRect(barrelX, -5, 19, 10);

      // Turret Pod
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = wep.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Rear Guard Cannons
      if (runStats.rearCannons > 0) {
        const rx = cx + Math.cos(turretAngle + Math.PI) * effectiveOrbitR;
        const ry = cy + Math.sin(turretAngle + Math.PI) * effectiveOrbitR;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(turretAngle + Math.PI);
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(-turretRecoil * 0.5, -3.5, 14, 7);
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Auto-Sentry Drones
      if (runStats.drones > 0) {
        for (let d = 0; d < runStats.drones; d++) {
          const ang = runStats.droneAngle + (d * Math.PI * 2) / runStats.drones;
          const dx = cx + Math.cos(ang) * (TURRET_ORBIT_R + 30);
          const dy = cy + Math.sin(ang) * (TURRET_ORBIT_R + 30);
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.arc(dx, dy, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    }

    function drawEnemies() {
      for (const e of enemies) {
        const distToCore = Math.hypot(cx - e.x, cy - e.y);

        // Glowing Thruster Trail for Fast Scouts
        if (e.type === 'scout' && e.trail && e.trail.length > 1) {
          for (let t = 0; t < e.trail.length - 1; t++) {
            const ratio = (t + 1) / e.trail.length;
            ctx.save();
            ctx.globalAlpha = ratio * 0.35;
            ctx.strokeStyle = '#fb7185';
            ctx.lineWidth = 4 * ratio;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(e.trail[t].x, e.trail[t].y);
            ctx.lineTo(e.trail[t + 1].x, e.trail[t + 1].y);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Danger-Zone Proximity Pulse Ring for Bombers nearing the Core
        if (e.type === 'bomber' && distToCore < 175) {
          const urgency = 1 - Math.max(0, (distToCore - CORE_RADIUS) / 143);
          const pulseR = e.r + 8 + Math.sin(corePulse * 4) * 5;
          ctx.save();
          ctx.globalAlpha = 0.25 + urgency * 0.45;
          ctx.strokeStyle = '#f87171';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.arc(e.x, e.y, pulseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.scale(e.spawnScale, e.spawnScale);

        // Shield Bubble
        if (e.shield > 0) {
          ctx.strokeStyle = 'rgba(96, 165, 250, 0.85)';
          ctx.fillStyle = 'rgba(96, 165, 250, 0.14)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, e.r + 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        ctx.rotate(e.rot);
        ctx.fillStyle = e.hitFlash > 0.25 ? '#ffffff' : e.slowTimer > 0 ? '#7dd3fc' : e.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;

        if (e.type === 'scout') {
          ctx.beginPath();
          ctx.moveTo(e.r + 3, 0);
          ctx.lineTo(-e.r, -e.r * 0.85);
          ctx.lineTo(-e.r * 0.55, 0);
          ctx.lineTo(-e.r, e.r * 0.85);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (e.type === 'hexagon' || e.type === 'mini_hex') {
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const a = (s * Math.PI) / 3;
            const px = Math.cos(a) * e.r;
            const py = Math.sin(a) * e.r;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Glowing Fracture Lines on Damaged Hexagons before they split
          if (e.type === 'hexagon' && e.hp < e.maxHp * 0.65) {
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-e.r * 0.7, 0);
            ctx.lineTo(e.r * 0.7, 0);
            ctx.stroke();
          }
        } else if (e.type === 'bomber') {
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const a = (s * Math.PI) / 4;
            const rad = s % 2 === 0 ? e.r : e.r * 0.72;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();

        // Compact HP Bar when damaged
        if (e.hp < e.maxHp) {
          const bw = e.r * 1.7;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.fillRect(e.x - bw / 2, e.y - e.r - 11, bw, 4);
          ctx.fillStyle = e.color;
          ctx.fillRect(e.x - bw / 2, e.y - e.r - 11, bw * Math.max(0, e.hp / e.maxHp), 4);
        }
      }
    }

    function drawBoltsAndEffects() {
      // Edge-of-Screen Warp-In Portals
      for (const wp of warpPortals) {
        const alpha = Math.max(0, wp.life / wp.maxLife);
        ctx.save();
        ctx.translate(wp.x, wp.y);
        ctx.rotate(wp.angle);
        ctx.globalAlpha = alpha * 0.9;
        ctx.strokeStyle = wp.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 14 + (1 - alpha) * 10, -Math.PI * 0.55, Math.PI * 0.55);
        ctx.stroke();

        // Direction chevron pointing inward
        ctx.fillStyle = wp.color;
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(4, -5);
        ctx.lineTo(4, 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Golden Victory Sweep on Wave Clear
      if (victorySweep) {
        const alpha = Math.max(0, victorySweep.timer / 0.72);
        ctx.save();
        ctx.globalAlpha = alpha * 0.75;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, victorySweep.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
        ctx.beginPath();
        ctx.arc(cx, cy, victorySweep.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // EMP Shockwaves
      for (const wv of empWaves) {
        ctx.save();
        ctx.globalAlpha = wv.alpha;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, wv.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.beginPath();
        ctx.arc(cx, cy, wv.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Expanding Hit & Explosion Shock Rings
      for (const sr of shockRings) {
        const alpha = Math.max(0, sr.life / sr.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = sr.color;
        ctx.lineWidth = sr.lineWidth * alpha;
        ctx.beginPath();
        ctx.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Muzzle Flashes
      for (const mf of muzzleFlashes) {
        const alpha = Math.max(0, mf.life / mf.maxLife);
        ctx.save();
        ctx.translate(mf.x, mf.y);
        ctx.rotate(mf.angle);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(6 * mf.scale, 0, 12 * mf.scale * alpha, 5 * mf.scale * alpha, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = mf.color;
        ctx.beginPath();
        ctx.arc(0, 0, 9 * mf.scale * alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Orbiting Powerups with Pulsing Halo
      for (const p of powerups) {
        const col = p.type === 'triple' ? '#38bdf8' : p.type === 'rapid' ? '#facc15' : '#4ade80';
        const icon = p.type === 'triple' ? '🔱' : p.type === 'rapid' ? '⚡' : '💚';
        const haloR = p.r + 4 + Math.sin(corePulse * 2) * 2.5;
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(icon, p.x, p.y + 1);
      }

      // Bolts with Glowing Motion Trails
      for (const b of bolts) {
        if (b.trail && b.trail.length > 1) {
          for (let t = 0; t < b.trail.length - 1; t++) {
            const ratio = (t + 1) / b.trail.length;
            ctx.save();
            ctx.globalAlpha = ratio * 0.45;
            ctx.strokeStyle = b.color;
            ctx.lineWidth = b.r * 1.6 * ratio;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(b.trail[t].x, b.trail[t].y);
            ctx.lineTo(b.trail[t + 1].x, b.trail[t + 1].y);
            ctx.stroke();
            ctx.restore();
          }
        }

        ctx.fillStyle = b.color;
        if (b.isRail) {
          const ang = Math.atan2(b.vy, b.vx);
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(ang);
          ctx.fillRect(-14, -3, 28, 6);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(-10, -1.2, 20, 2.4);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Tesla Lightning Arcs
      for (const arc of lightningArcs) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, arc.life / 0.16);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(arc.x1, arc.y1);
        const mx = (arc.x1 + arc.x2) / 2 + (Math.random() - 0.5) * 24;
        const my = (arc.y1 + arc.y2) / 2 + (Math.random() - 0.5) * 24;
        ctx.lineTo(mx, my);
        ctx.lineTo(arc.x2, arc.y2);
        ctx.stroke();
        ctx.restore();
      }

      // Tactical X Hit-Markers on Enemy Impacts
      for (const hm of hitMarkers) {
        const alpha = Math.max(0, hm.life / hm.maxLife);
        const sz = hm.isCrit ? 8 : 5.5;
        ctx.save();
        ctx.translate(hm.x, hm.y);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = hm.isCrit ? '#facc15' : '#ffffff';
        ctx.lineWidth = hm.isCrit ? 2.2 : 1.6;
        ctx.beginPath();
        ctx.moveTo(-sz, -sz);
        ctx.lineTo(-sz * 0.35, -sz * 0.35);
        ctx.moveTo(sz, -sz);
        ctx.lineTo(sz * 0.35, -sz * 0.35);
        ctx.moveTo(-sz, sz);
        ctx.lineTo(-sz * 0.35, sz * 0.35);
        ctx.moveTo(sz, sz);
        ctx.lineTo(sz * 0.35, sz * 0.35);
        ctx.stroke();
        ctx.restore();
      }

      // Spinning Geometric Enemy Death Shards
      for (const ds of debrisShards) {
        const alpha = Math.max(0, ds.life / ds.maxLife);
        ctx.save();
        ctx.translate(ds.x, ds.y);
        ctx.rotate(ds.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = ds.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let s = 0; s < ds.sides; s++) {
          const a = (s * Math.PI * 2) / ds.sides;
          const px = Math.cos(a) * ds.size;
          const py = Math.sin(a) * ds.size;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating Texts with Pop Scale
      for (const ft of floatingTexts) {
        const progress = 1 - ft.life / ft.maxLife;
        const scale = progress < 0.2 ? 0.7 + (progress / 0.2) * 0.45 : 1.15 - (progress - 0.2) * 0.25;
        ctx.save();
        ctx.translate(ft.x, ft.y);
        ctx.scale(scale, scale);
        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
        ctx.font = '800 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, 0, 0);
        ctx.restore();
      }

      // Rotating Tactical Cursor Aim Reticle
      if (pointerPos.active && (gameState === 'playing' || gameState === 'wave_clear')) {
        const wep = WEAPONS[selectedWeaponKey];
        const rOuter = 13 + turretRecoil * 0.65;
        ctx.save();
        ctx.translate(pointerPos.x, pointerPos.y);
        ctx.rotate(corePulse * 0.8);
        ctx.strokeStyle = wep.color;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        // 4 Reticle Ticks
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (rOuter - 3), Math.sin(a) * (rOuter - 3));
          ctx.lineTo(Math.cos(a) * (rOuter + 4), Math.sin(a) * (rOuter + 4));
          ctx.stroke();
        }

        // Center Dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Wave Banner Announcement
      if (waveBannerTimer > 0 && gameState === 'playing') {
        ctx.save();
        ctx.globalAlpha = Math.min(1, waveBannerTimer);
        ctx.font = '800 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText(`WAVE ${wave}`, cx, cy - 115);
        ctx.restore();
      }

      // Full-screen Flash Overlay (EMP / Core Damage)
      if (screenFlashAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = screenFlashAlpha;
        ctx.fillStyle = screenFlashColor;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }
    }

    function draw(nowSec) {
      if (gameState === 'cover') {
        drawCoverScreen(nowSec);
        return;
      }
      if (gameState === 'loading') {
        drawLoadingScreen(nowSec);
        return;
      }

      ctx.save();
      if (shakeTimer > 0) {
        const mag = (shakeTimer / 0.35) * shakeIntensity;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }
      drawBackground();
      drawCoreAndTurret();
      drawEnemies();
      drawBoltsAndEffects();
      ctx.restore();
    }

    // Main Game Loop
    let animId = null;
    let lastTime = performance.now();

    function loop(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      update(dt);
      draw(now / 1000);
      animId = requestAnimationFrame(loop);
    }

    // Input Listeners
    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      pointerPos = { x: mx, y: my, active: true };
      turretAngle = Math.atan2(my - cy, mx - cx);
    }

    function onMouseLeave() {
      pointerPos.active = false;
    }

    function onMouseDown(e) {
      if (gameState === 'cover' || gameState === 'loading') {
        advanceIntro();
        return;
      }
      if (e.button === 2) {
        e.preventDefault();
        triggerEmpNova();
      } else {
        pointerDown = true;
      }
    }

    function onMouseUp() {
      pointerDown = false;
    }

    function onContextMenu(e) {
      e.preventDefault();
    }

    function onKeyDown(e) {
      if (gameState === 'cover' || gameState === 'loading') {
        if (!e.repeat) advanceIntro();
        return;
      }

      keys[e.code] = true;

      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      if (e.code === 'KeyR') {
        resetGame();
        return;
      }

      if (e.code === 'KeyP') {
        if (gameState === 'playing' || gameState === 'paused') {
          togglePause();
        }
        return;
      }

      // 1 / 2 / 3 Hotkeys for Starting Weapon or Upgrade Draft Cards
      if (e.code === 'Digit1' || e.code === 'Digit2' || e.code === 'Digit3') {
        const idx = e.code === 'Digit1' ? 0 : e.code === 'Digit2' ? 1 : 2;
        if (gameState === 'menu' && WEAPON_ORDER[idx]) {
          selectedWeaponKey = WEAPON_ORDER[idx];
          try {
            localStorage.setItem(WEAPON_KEY, selectedWeaponKey);
          } catch (err) {}
          showMenuOverlay();
        } else if (gameState === 'upgrade') {
          selectUpgradeChoice(idx);
        }
        return;
      }

      if (e.code === 'Space' || e.code === 'KeyE') {
        if (gameState === 'menu' || gameState === 'gameover') {
          resetGame();
        } else if (gameState === 'playing') {
          triggerEmpNova();
        }
      }
    }

    function onKeyUp(e) {
      keys[e.code] = false;
    }

    function onUltClick(e) {
      e.stopPropagation();
      triggerEmpNova();
    }

    function onMuteClick(e) {
      e.stopPropagation();
      isMuted = !isMuted;
      muteBtn.textContent = isMuted ? '🔇' : '🔊';
    }

    function onPauseClick(e) {
      e.stopPropagation();
      togglePause();
    }

    function onRestartClick(e) {
      e.stopPropagation();
      if (gameState === 'cover' || gameState === 'loading') {
        showMenuOverlay();
      } else {
        resetGame();
      }
    }

    function onFullscreenClick(e) {
      e.stopPropagation();
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) {
          container.requestFullscreen().catch(() => {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    function onFullscreenChange() {
      fsBtn.textContent = document.fullscreenElement ? '⛶ Exit Fullscreen' : '⛶ Fullscreen';
      setTimeout(resize, 50);
    }

    // Attach Listeners
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    document.addEventListener('fullscreenchange', onFullscreenChange);

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('contextmenu', onContextMenu);

    ultBtn.addEventListener('click', onUltClick);
    muteBtn.addEventListener('click', onMuteClick);
    pauseBtn.addEventListener('click', onPauseClick);
    restartBtn.addEventListener('click', onRestartClick);
    fsBtn.addEventListener('click', onFullscreenClick);

    // Initialize
    initStars();
    resize();
    updateHud();
    startCoverSequence();
    animId = requestAnimationFrame(loop);

    // Cleanup
    return () => {
      savePlaytime();
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('fullscreenchange', onFullscreenChange);

      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('contextmenu', onContextMenu);

      ultBtn.removeEventListener('click', onUltClick);
      muteBtn.removeEventListener('click', onMuteClick);
      pauseBtn.removeEventListener('click', onPauseClick);
      restartBtn.removeEventListener('click', onRestartClick);
      fsBtn.removeEventListener('click', onFullscreenClick);

      container.innerHTML = '';
      container.style.position = prevPosition;
    };
  }
});
