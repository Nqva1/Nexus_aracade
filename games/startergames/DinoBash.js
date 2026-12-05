window.ARCADE_GAMES = window.ARCADE_GAMES || [];
window.ARCADE_GAMES.push({
  id: 'dino-meat-war',
  title: 'Dino Meat War',
  description: 'Choose your dinosaurs in ascending Meat cost order and crush the rival prehistoric nest!',
  category: 'Strategy',
  icon: '🦖',
  bannerGradient: 'linear-gradient(135deg, #15803d 0%, #b45309 100%)',
  start: function (container) {
    'use strict';

    const STORAGE_KEY = 'nexus_dino_meat_war_highscore_v1';

    // Ordered roster: each dinosaur costs progressively more Meat
    const DINO_ROSTER = [
      {
        id: 'compy',
        key: '1',
        name: 'Compy',
        role: 'Fast Swarm',
        cost: 15,
        hp: 55,
        dmg: 11,
        speed: 88,
        range: 28,
        atkRate: 0.65,
        cooldown: 0.7,
        size: 0.72,
        color: '#22c55e',
        accent: '#bbf7d0'
      },
      {
        id: 'raptor',
        key: '2',
        name: 'Raptor',
        role: 'Swift Striker',
        cost: 35,
        hp: 120,
        dmg: 24,
        speed: 74,
        range: 34,
        atkRate: 0.85,
        cooldown: 1.3,
        size: 0.92,
        color: '#10b981',
        accent: '#fde047'
      },
      {
        id: 'spitter',
        key: '3',
        name: 'Spitter',
        role: 'Ranged Acid',
        cost: 65,
        hp: 115,
        dmg: 28,
        speed: 52,
        range: 195,
        atkRate: 1.35,
        cooldown: 1.9,
        size: 0.96,
        ranged: true,
        color: '#06b6d4',
        accent: '#a5f3fc'
      },
      {
        id: 'trike',
        key: '4',
        name: 'Triceratops',
        role: 'Armored Tank',
        cost: 110,
        hp: 360,
        dmg: 36,
        speed: 40,
        range: 42,
        atkRate: 1.3,
        cooldown: 2.6,
        size: 1.24,
        color: '#eab308',
        accent: '#fef08a'
      },
      {
        id: 'stego',
        key: '5',
        name: 'Stegosaurus',
        role: 'Tail Bruiser',
        cost: 175,
        hp: 520,
        dmg: 62,
        speed: 35,
        range: 48,
        atkRate: 1.65,
        cooldown: 3.4,
        size: 1.36,
        knockback: 22,
        color: '#f97316',
        accent: '#fed7aa'
      },
      {
        id: 'trex',
        key: '6',
        name: 'T-Rex',
        role: 'Apex Titan',
        cost: 280,
        hp: 920,
        dmg: 115,
        speed: 33,
        range: 56,
        atkRate: 1.85,
        cooldown: 4.8,
        size: 1.65,
        knockback: 34,
        color: '#ef4444',
        accent: '#fde047'
      }
    ];

    // Persistent high score helpers
    function loadHighScore() {
      try {
        const val = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
        return Number.isFinite(val) && val > 0 ? val : 0;
      } catch (e) {
        return 0;
      }
    }

    function saveHighScore(val) {
      try {
        localStorage.setItem(STORAGE_KEY, String(Math.floor(val)));
      } catch (e) {
        // Ignore storage restrictions
      }
    }

    // Lightweight procedural audio
    let audioCtx = null;
    let soundMuted = false;

    function playTone(freq, endFreq, duration, type, volume) {
      if (soundMuted) return;
      try {
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }
        gain.gain.setValueAtTime(volume || 0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch (e) {
        // Ignore audio errors
      }
    }

    // Build DOM structure inside container
    container.innerHTML = '';
    const root = document.createElement('div');
    root.style.cssText = [
      'position:relative',
      'width:100%',
      'height:100%',
      'min-height:460px',
      'overflow:hidden',
      'background:#1c1917',
      'font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif',
      'color:#fafaf9',
      'user-select:none',
      'display:flex',
      'flex-direction:column'
    ].join(';');
    container.appendChild(root);

    // Top HUD bar
    const topBar = document.createElement('div');
    topBar.style.cssText = [
      'display:flex',
      'align-items:center',
      'justify-content:space-between',
      'flex-wrap:wrap',
      'gap:8px',
      'padding:8px 12px',
      'background:linear-gradient(180deg,rgba(28,25,23,0.96),rgba(41,37,36,0.92))',
      'border-bottom:1px solid rgba(251,191,36,0.25)',
      'z-index:5'
    ].join(';');
    root.appendChild(topBar);

    const statsGroup = document.createElement('div');
    statsGroup.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:13px;font-weight:700;';
    topBar.appendChild(statsGroup);

    const meatBadge = document.createElement('div');
    meatBadge.style.cssText = 'background:rgba(180,83,9,0.35);border:1px solid #f59e0b;padding:4px 10px;border-radius:8px;color:#fde68a;';
    statsGroup.appendChild(meatBadge);

    const stageBadge = document.createElement('div');
    stageBadge.style.cssText = 'background:rgba(21,128,61,0.3);border:1px solid #22c55e;padding:4px 10px;border-radius:8px;color:#bbf7d0;';
    statsGroup.appendChild(stageBadge);

    const scoreBadge = document.createElement('div');
    scoreBadge.style.cssText = 'background:rgba(59,130,246,0.22);border:1px solid #60a5fa;padding:4px 10px;border-radius:8px;color:#dbeafe;';
    statsGroup.appendChild(scoreBadge);

    const highBadge = document.createElement('div');
    highBadge.style.cssText = 'background:rgba(168,85,247,0.22);border:1px solid #c084fc;padding:4px 10px;border-radius:8px;color:#f3e8ff;';
    statsGroup.appendChild(highBadge);

    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex;align-items:center;gap:6px;';
    topBar.appendChild(btnGroup);

    function makeTopBtn(label, title) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.title = title;
      b.style.cssText = [
        'background:#292524',
        'color:#f5f5f4',
        'border:1px solid rgba(255,255,255,0.22)',
        'border-radius:7px',
        'padding:5px 10px',
        'font-size:12px',
        'font-weight:700',
        'cursor:pointer',
        'transition:transform 0.08s,background 0.15s'
      ].join(';');
      b.onmouseenter = () => { b.style.background = '#44403c'; };
      b.onmouseleave = () => { b.style.background = '#292524'; };
      return b;
    }

    const helpBtn = makeTopBtn('? How to Play', 'View Tutorial & Controls');
    const muteBtn = makeTopBtn('🔊 Sound', 'Toggle Sound (S)');
    const restartBtn = makeTopBtn('↻ Restart [R]', 'Restart Game (R)');
    const fsBtn = makeTopBtn('⛶ Fullscreen [F]', 'Toggle Fullscreen (F)');
    btnGroup.append(helpBtn, muteBtn, restartBtn, fsBtn);

    // Canvas viewport
    const canvasWrap = document.createElement('div');
    canvasWrap.style.cssText = 'position:relative;flex:1;min-height:220px;width:100%;overflow:hidden;';
    root.appendChild(canvasWrap);

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;';
    canvasWrap.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // Bottom Dino Selection Dock
    const dock = document.createElement('div');
    dock.style.cssText = [
      'display:flex',
      'align-items:stretch',
      'gap:8px',
      'padding:8px 10px',
      'background:linear-gradient(180deg,#292524,#1c1917)',
      'border-top:2px solid rgba(245,158,11,0.35)',
      'overflow-x:auto',
      'z-index:5'
    ].join(';');
    root.appendChild(dock);

    // Create Dino Selection Cards (in ascending Meat cost order)
    const dinoCards = DINO_ROSTER.map((dino, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.style.cssText = [
        'position:relative',
        'flex:1 1 115px',
        'min-width:105px',
        'background:#292524',
        'border:2px solid #57534e',
        'border-radius:10px',
        'padding:6px 8px',
        'color:#fafaf9',
        'text-align:left',
        'cursor:pointer',
        'display:flex',
        'flex-direction:column',
        'justify-content:space-between',
        'gap:3px',
        'overflow:hidden',
        'transition:transform 0.08s,border-color 0.15s,opacity 0.15s'
      ].join(';');

      const headerRow = document.createElement('div');
      headerRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;width:100%;';

      const nameSpan = document.createElement('span');
      nameSpan.style.cssText = 'font-weight:800;font-size:12px;color:' + dino.accent + ';';
      nameSpan.textContent = dino.name;

      const keyBadge = document.createElement('span');
      keyBadge.style.cssText = 'font-size:10px;font-weight:800;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);padding:1px 5px;border-radius:4px;color:#d6d3d1;';
      keyBadge.textContent = '[' + dino.key + ']';
      headerRow.append(nameSpan, keyBadge);

      const roleSpan = document.createElement('div');
      roleSpan.style.cssText = 'font-size:10px;color:#a8a29e;';
      roleSpan.textContent = dino.role;

      const costRow = document.createElement('div');
      costRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-top:2px;font-size:12px;font-weight:800;color:#fbbf24;';
      costRow.innerHTML = '<span>🍖 ' + dino.cost + '</span><span style="font-size:10px;color:#d6d3d1;">♥' + dino.hp + '</span>';

      const cdBar = document.createElement('div');
      cdBar.style.cssText = 'position:absolute;left:0;bottom:0;height:3px;width:0%;background:#22c55e;transition:width 0.05s linear;';

      card.append(headerRow, roleSpan, costRow, cdBar);
      card.addEventListener('click', () => spawnPlayerDino(index));
      dock.appendChild(card);

      return { card, cdBar, dino };
    });

    // Utility Action Cards (Meat Upgrade + Meteor Strike)
    const utilityCol = document.createElement('div');
    utilityCol.style.cssText = 'display:flex;flex-direction:column;gap:6px;min-width:138px;flex:0 0 auto;';
    dock.appendChild(utilityCol);

    const upgradeBtn = document.createElement('button');
    upgradeBtn.type = 'button';
    upgradeBtn.style.cssText = [
      'flex:1',
      'background:linear-gradient(135deg,#78350f,#92400e)',
      'border:1px solid #f59e0b',
      'border-radius:8px',
      'padding:5px 8px',
      'color:#fef3c7',
      'font-size:11px',
      'font-weight:800',
      'cursor:pointer',
      'text-align:left'
    ].join(';');
    utilityCol.appendChild(upgradeBtn);

    const meteorBtn = document.createElement('button');
    meteorBtn.type = 'button';
    meteorBtn.style.cssText = [
      'flex:1',
      'background:linear-gradient(135deg,#7f1d1d,#991b1b)',
      'border:1px solid #f87171',
      'border-radius:8px',
      'padding:5px 8px',
      'color:#fee2e2',
      'font-size:11px',
      'font-weight:800',
      'cursor:pointer',
      'text-align:left'
    ].join(';');
    utilityCol.appendChild(meteorBtn);

    // Tutorial & End-of-Match Overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = [
      'position:absolute',
      'inset:0',
      'background:rgba(12,10,9,0.88)',
      'backdrop-filter:blur(4px)',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'padding:16px',
      'z-index:20'
    ].join(';');
    root.appendChild(overlay);

    const modal = document.createElement('div');
    modal.style.cssText = [
      'max-width:560px',
      'width:100%',
      'background:#292524',
      'border:2px solid #f59e0b',
      'border-radius:16px',
      'padding:20px 22px',
      'box-shadow:0 20px 50px rgba(0,0,0,0.65)',
      'color:#fafaf9'
    ].join(';');
    overlay.appendChild(modal);

    // Game State
    let highScore = loadHighScore();
    let gameState = 'tutorial'; // 'tutorial' | 'playing' | 'gameover'
    let stage = 1;
    let score = 0;
    let meat = 40;
    let maxMeat = 120;
    let meatLevel = 1;
    let meatRate = 9; // meat per second
    let upgradeCost = 45;

    let playerBaseHp = 1000;
    let playerBaseMaxHp = 1000;
    let enemyBaseHp = 1000;
    let enemyBaseMaxHp = 1000;

    let cooldowns = DINO_ROSTER.map(() => 0);
    let meteorCooldown = 0;
    const METEOR_MAX_CD = 18;

    let units = [];
    let projectiles = [];
    let meteors = [];
    let particles = [];
    let floatingTexts = [];
    let enemySpawnTimer = 1.6;
    let cameraShake = 0;
    let animTime = 0;
    let nextUnitId = 1;

    function showTutorialModal(isMidGame) {
      modal.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <h2 style="margin:0;font-size:22px;color:#fbbf24;">🦖 Dino Meat War — How to Play</h2>
          <span style="font-size:12px;font-weight:700;color:#c084fc;">Best Score: ${highScore}</span>
        </div>
        <p style="margin:0 0 12px;font-size:13px;line-height:1.45;color:#e7e5e4;">
          Gather <strong>Meat 🍖</strong> over time and from defeating rival dinos. Choose which dinosaur to deploy from the <strong>ordered lineup</strong>—from cheap, fast <strong>Compy (15 🍖)</strong> up to the unstoppable <strong>T-Rex (280 🍖)</strong>—to smash the enemy Volcanic Nest!
        </p>
        <div style="background:#1c1917;border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:10px 12px;margin-bottom:12px;">
          <div style="font-size:12px;font-weight:800;color:#fbbf24;margin-bottom:6px;">DINOSAUR LINEUP (ORDERED BY MEAT COST)</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11px;color:#d6d3d1;">
            <div><strong>[1] Compy</strong> — 15 🍖</div>
            <div><strong>[2] Raptor</strong> — 35 🍖</div>
            <div><strong>[3] Spitter</strong> — 65 🍖</div>
            <div><strong>[4] Trike</strong> — 110 🍖</div>
            <div><strong>[5] Stego</strong> — 175 🍖</div>
            <div><strong>[6] T-Rex</strong> — 280 🍖</div>
          </div>
        </div>
        <div style="background:#1c1917;border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:10px 12px;margin-bottom:16px;">
          <div style="font-size:12px;font-weight:800;color:#38bdf8;margin-bottom:6px;">CONTROLS (KEYBOARD, MOUSE & TOUCH)</div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px 12px;font-size:12px;color:#e7e5e4;">
            <div><strong>Click / Tap Card or [1–6]:</strong> Spawn Dino</div>
            <div><strong>Click Upgrade or [U]:</strong> Boost Meat Rate</div>
            <div><strong>Click Meteor or [M]:</strong> Rain Meteors</div>
            <div><strong>[R]:</strong> Instant Restart &nbsp;|&nbsp; <strong>[F]:</strong> Fullscreen</div>
          </div>
        </div>
        <button id="dmw-start-btn" type="button" style="width:100%;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#16a34a,#ca8a04);color:#fff;font-size:15px;font-weight:800;cursor:pointer;letter-spacing:0.3px;">
          ${isMidGame ? 'Resume Battle' : 'Start Battle'}
        </button>
      `;
      overlay.style.display = 'flex';
      const startBtn = modal.querySelector('#dmw-start-btn');
      startBtn.onclick = () => {
        overlay.style.display = 'none';
        if (gameState === 'tutorial') {
          resetGame();
        }
        gameState = 'playing';
        playTone(330, 520, 0.16, 'triangle', 0.09);
      };
    }

    function showGameOverModal() {
      modal.innerHTML = `
        <h2 style="margin:0 0 8px;font-size:24px;color:#f87171;">🌋 Your Nest Was Destroyed!</h2>
        <p style="margin:0 0 14px;font-size:14px;color:#d6d3d1;">
          You reached <strong>Stage ${stage}</strong> and scored <strong>${Math.floor(score)}</strong> points.
        </p>
        <div style="display:flex;gap:12px;margin-bottom:16px;">
          <div style="flex:1;background:#1c1917;padding:10px;border-radius:10px;border:1px solid #60a5fa;text-align:center;">
            <div style="font-size:11px;color:#93c5fd;">FINAL SCORE</div>
            <div style="font-size:20px;font-weight:800;">${Math.floor(score)}</div>
          </div>
          <div style="flex:1;background:#1c1917;padding:10px;border-radius:10px;border:1px solid #c084fc;text-align:center;">
            <div style="font-size:11px;color:#e9d5ff;">HIGH SCORE</div>
            <div style="font-size:20px;font-weight:800;">${highScore}</div>
          </div>
        </div>
        <button id="dmw-retry-btn" type="button" style="width:100%;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#ea580c,#dc2626);color:#fff;font-size:15px;font-weight:800;cursor:pointer;">
          Play Again [R]
        </button>
      `;
      overlay.style.display = 'flex';
      modal.querySelector('#dmw-retry-btn').onclick = () => {
        overlay.style.display = 'none';
        resetGame();
        gameState = 'playing';
      };
    }

    function resetGame() {
      stage = 1;
      score = 0;
      meat = 40;
      maxMeat = 120;
      meatLevel = 1;
      meatRate = 9;
      upgradeCost = 45;
      playerBaseMaxHp = 1000;
      playerBaseHp = 1000;
      enemyBaseMaxHp = 900;
      enemyBaseHp = 900;
      cooldowns = DINO_ROSTER.map(() => 0);
      meteorCooldown = 4;
      units = [];
      projectiles = [];
      meteors = [];
      particles = [];
      floatingTexts = [];
      enemySpawnTimer = 1.4;
      cameraShake = 0;
    }

    function addScore(pts) {
      score += pts;
      if (score > highScore) {
        highScore = Math.floor(score);
        saveHighScore(highScore);
      }
    }

    function addFloatingText(x, y, text, color) {
      floatingTexts.push({ x, y, text, color, life: 1.05, vy: -32 });
    }

    function spawnParticles(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 30 + Math.random() * 110;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 35,
          life: 0.45 + Math.random() * 0.3,
          maxLife: 0.75,
          size: 2.5 + Math.random() * 3.5,
          color
        });
      }
    }

    function spawnPlayerDino(index) {
      if (gameState !== 'playing') return;
      const spec = DINO_ROSTER[index];
      if (!spec) return;
      if (cooldowns[index] > 0) {
        playTone(140, 110, 0.08, 'sawtooth', 0.05);
        return;
      }
      if (meat < spec.cost) {
        playTone(150, 120, 0.09, 'sawtooth', 0.06);
        return;
      }

      meat -= spec.cost;
      cooldowns[index] = spec.cooldown;

      const laneOffset = (Math.random() - 0.5) * 18;
      units.push({
        uid: nextUnitId++,
        side: 'player',
        spec,
        x: 92,
        laneY: laneOffset,
        hp: spec.hp,
        maxHp: spec.hp,
        atkTimer: 0.15,
        atkAnim: 0,
        hurtAnim: 0,
        walkPhase: Math.random() * Math.PI * 2
      });

      playTone(220 + index * 45, 340 + index * 55, 0.14, 'triangle', 0.09);
      spawnParticles(96, getGroundY() - 16, spec.accent, 6);
    }

    function spawnEnemyDino(index) {
      const spec = DINO_ROSTER[index];
      const scale = 1 + (stage - 1) * 0.14;
      const w = canvas.clientWidth || 800;
      const laneOffset = (Math.random() - 0.5) * 18;
      units.push({
        uid: nextUnitId++,
        side: 'enemy',
        spec,
        x: Math.max(300, w - 92),
        laneY: laneOffset,
        hp: Math.round(spec.hp * scale),
        maxHp: Math.round(spec.hp * scale),
        dmgMult: 1 + (stage - 1) * 0.1,
        atkTimer: 0.2,
        atkAnim: 0,
        hurtAnim: 0,
        walkPhase: Math.random() * Math.PI * 2
      });
    }

    function upgradeMeatProduction() {
      if (gameState !== 'playing') return;
      if (meat < upgradeCost) {
        playTone(150, 120, 0.08, 'sawtooth', 0.05);
        return;
      }
      meat -= upgradeCost;
      meatLevel += 1;
      meatRate = Math.round((meatRate + 4.2) * 10) / 10;
      maxMeat += 55;
      upgradeCost = Math.round(upgradeCost * 1.48);
      addScore(35 * meatLevel);
      playTone(440, 680, 0.18, 'sine', 0.09);
      addFloatingText(110, getGroundY() - 95, 'Meat Rate Lv.' + meatLevel + '!', '#fde047');
    }

    function triggerMeteorStrike() {
      if (gameState !== 'playing' || meteorCooldown > 0) return;
      meteorCooldown = METEOR_MAX_CD;
      const w = canvas.clientWidth || 800;
      for (let i = 0; i < 6; i++) {
        meteors.push({
          x: 180 + ((w - 260) * (i + 0.3 + Math.random() * 0.4)) / 6,
          y: -80 - i * 75,
          vx: 45,
          vy: 420 + Math.random() * 90,
          radius: 16 + Math.random() * 6,
          dmg: 145 + stage * 30
        });
      }
      playTone(180, 65, 0.45, 'sawtooth', 0.11);
    }

    upgradeBtn.addEventListener('click', upgradeMeatProduction);
    meteorBtn.addEventListener('click', triggerMeteorStrike);

    helpBtn.addEventListener('click', () => {
      if (gameState === 'playing') {
        gameState = 'tutorial';
        showTutorialModal(true);
      } else if (gameState === 'tutorial') {
        showTutorialModal(false);
      }
    });

    muteBtn.addEventListener('click', () => {
      soundMuted = !soundMuted;
      muteBtn.textContent = soundMuted ? '🔇 Muted' : '🔊 Sound';
    });

    restartBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
      resetGame();
      gameState = 'playing';
      playTone(330, 520, 0.14, 'triangle', 0.08);
    });

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        if (root.requestFullscreen) {
          root.requestFullscreen().catch(() => {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    fsBtn.addEventListener('click', toggleFullscreen);

    function onFullscreenChange() {
      fsBtn.textContent = document.fullscreenElement ? '🗗 Exit Fullscreen [F]' : '⛶ Fullscreen [F]';
      resizeCanvas();
    }

    function onKeyDown(e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      const key = e.key.toLowerCase();
      if (key >= '1' && key <= '6') {
        e.preventDefault();
        spawnPlayerDino(parseInt(key, 10) - 1);
      } else if (key === 'u') {
        e.preventDefault();
        upgradeMeatProduction();
      } else if (key === 'm') {
        e.preventDefault();
        triggerMeteorStrike();
      } else if (key === 'r') {
        e.preventDefault();
        overlay.style.display = 'none';
        resetGame();
        gameState = 'playing';
      } else if (key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (key === 's') {
        soundMuted = !soundMuted;
        muteBtn.textContent = soundMuted ? '🔇 Muted' : '🔊 Sound';
      }
    }

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);

    // Responsive canvas sizing
    function getGroundY() {
      const h = canvas.clientHeight || 340;
      return Math.round(h * 0.78);
    }

    function resizeCanvas() {
      const w = Math.max(300, canvasWrap.clientWidth || container.clientWidth || 800);
      const h = Math.max(200, canvasWrap.clientHeight || 340);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => resizeCanvas())
      : null;
    if (resizeObserver) resizeObserver.observe(canvasWrap);
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Update HUD & Button States
    function updateUI() {
      meatBadge.textContent = '🍖 ' + Math.floor(meat) + ' / ' + maxMeat + ' (+' + meatRate + '/s)';
      stageBadge.textContent = '🌋 Stage ' + stage;
      scoreBadge.textContent = 'Score: ' + Math.floor(score);
      highBadge.textContent = 'Best: ' + highScore;

      dinoCards.forEach((item, idx) => {
        const canAfford = meat >= item.dino.cost;
        const onCd = cooldowns[idx] > 0;
        item.card.style.opacity = canAfford && !onCd ? '1' : '0.58';
        item.card.style.borderColor = canAfford && !onCd ? item.dino.color : '#57534e';
        const pct = onCd ? Math.min(100, (cooldowns[idx] / item.dino.cooldown) * 100) : 0;
        item.cdBar.style.width = pct + '%';
        item.cdBar.style.background = onCd ? '#f59e0b' : '#22c55e';
      });

      upgradeBtn.textContent = '🍖 Meat Lv.' + meatLevel + ' (' + upgradeCost + ') [U]';
      upgradeBtn.style.opacity = meat >= upgradeCost ? '1' : '0.58';

      if (meteorCooldown > 0) {
        meteorBtn.textContent = '☄️ Meteor (' + Math.ceil(meteorCooldown) + 's) [M]';
        meteorBtn.style.opacity = '0.58';
      } else {
        meteorBtn.textContent = '☄️ Meteor Ready! [M]';
        meteorBtn.style.opacity = '1';
      }
    }

    // Simulation step
    function update(dt) {
      animTime += dt;
      if (cameraShake > 0) cameraShake = Math.max(0, cameraShake - dt * 18);

      const w = canvas.clientWidth || 800;
      const groundY = getGroundY();

      // Passive meat generation
      meat = Math.min(maxMeat, meat + meatRate * dt);

      // Cooldowns
      for (let i = 0; i < cooldowns.length; i++) {
        if (cooldowns[i] > 0) cooldowns[i] = Math.max(0, cooldowns[i] - dt);
      }
      if (meteorCooldown > 0) meteorCooldown = Math.max(0, meteorCooldown - dt);

      // Enemy AI spawning (also chooses from ordered roster based on stage & pacing)
      enemySpawnTimer -= dt;
      if (enemySpawnTimer <= 0) {
        const maxTier = Math.min(DINO_ROSTER.length - 1, Math.floor((stage + 1) * 1.1));
        const roll = Math.random();
        let chosen = 0;
        if (roll < 0.36) chosen = 0;
        else if (roll < 0.62) chosen = Math.min(maxTier, 1);
        else if (roll < 0.80) chosen = Math.min(maxTier, 2);
        else if (roll < 0.91) chosen = Math.min(maxTier, 3);
        else if (roll < 0.97) chosen = Math.min(maxTier, 4);
        else chosen = maxTier;

        spawnEnemyDino(chosen);
        const baseInterval = Math.max(1.25, 3.2 - stage * 0.22);
        enemySpawnTimer = baseInterval * (0.75 + Math.random() * 0.55);
      }

      // Update units
      const playerBaseX = 68;
      const enemyBaseX = w - 68;

      for (let i = 0; i < units.length; i++) {
        const u = units[i];
        if (u.atkAnim > 0) u.atkAnim = Math.max(0, u.atkAnim - dt * 4);
        if (u.hurtAnim > 0) u.hurtAnim = Math.max(0, u.hurtAnim - dt * 5);

        const dir = u.side === 'player' ? 1 : -1;
        let targetUnit = null;
        let closestDist = Infinity;

        for (let j = 0; j < units.length; j++) {
          const other = units[j];
          if (other.side === u.side || other.hp <= 0) continue;
          const dist = (other.x - u.x) * dir;
          if (dist >= -10 && dist < closestDist) {
            closestDist = dist;
            targetUnit = other;
          }
        }

        const baseDist = u.side === 'player' ? (enemyBaseX - u.x) : (u.x - playerBaseX);
        const inUnitRange = targetUnit && closestDist <= u.spec.range;
        const inBaseRange = baseDist <= u.spec.range + 16;

        if (inUnitRange || inBaseRange) {
          u.atkTimer -= dt;
          if (u.atkTimer <= 0) {
            u.atkTimer = u.spec.atkRate;
            u.atkAnim = 1;
            const dmg = Math.round(u.spec.dmg * (u.dmgMult || 1));

            if (u.spec.ranged) {
              projectiles.push({
                side: u.side,
                x: u.x + dir * 18,
                y: groundY - 26 + u.laneY,
                vx: dir * 290,
                dmg,
                color: u.side === 'player' ? '#22d3ee' : '#f43f5e'
              });
              playTone(520, 310, 0.08, 'sine', 0.04);
            } else if (inUnitRange) {
              targetUnit.hp -= dmg;
              targetUnit.hurtAnim = 1;
              if (u.spec.knockback) {
                targetUnit.x += dir * u.spec.knockback;
              }
              spawnParticles(targetUnit.x, groundY - 22 + targetUnit.laneY, '#fca5a5', 4);
              playTone(135, 80, 0.07, 'square', 0.04);
            } else if (inBaseRange) {
              if (u.side === 'player') {
                enemyBaseHp = Math.max(0, enemyBaseHp - dmg);
                spawnParticles(enemyBaseX - 18, groundY - 35, '#fb923c', 5);
              } else {
                playerBaseHp = Math.max(0, playerBaseHp - dmg);
                cameraShake = Math.min(8, cameraShake + 2.5);
                spawnParticles(playerBaseX + 18, groundY - 35, '#f87171', 5);
              }
              playTone(110, 65, 0.09, 'sawtooth', 0.05);
            }
          }
        } else {
          u.x += dir * u.spec.speed * dt;
          u.walkPhase += dt * (u.spec.speed * 0.22);
        }
      }

      // Update projectiles
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.x += p.vx * dt;
        let hit = false;

        for (let j = 0; j < units.length; j++) {
          const u = units[j];
          if (u.side === p.side || u.hp <= 0) continue;
          if (Math.abs(u.x - p.x) < 22) {
            u.hp -= p.dmg;
            u.hurtAnim = 1;
            spawnParticles(p.x, p.y, p.color, 5);
            hit = true;
            break;
          }
        }

        if (!hit) {
          if (p.side === 'player' && p.x >= enemyBaseX - 16) {
            enemyBaseHp = Math.max(0, enemyBaseHp - p.dmg);
            spawnParticles(p.x, p.y, p.color, 6);
            hit = true;
          } else if (p.side === 'enemy' && p.x <= playerBaseX + 16) {
            playerBaseHp = Math.max(0, playerBaseHp - p.dmg);
            spawnParticles(p.x, p.y, p.color, 6);
            hit = true;
          }
        }

        if (hit || p.x < 0 || p.x > w) {
          projectiles.splice(i, 1);
        }
      }

      // Update meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y >= groundY - 10) {
          cameraShake = 9;
          spawnParticles(m.x, groundY - 12, '#f97316', 16);
          playTone(95, 38, 0.26, 'sawtooth', 0.09);
          for (let j = 0; j < units.length; j++) {
            const u = units[j];
            if (u.side === 'enemy' && Math.abs(u.x - m.x) < 75) {
              u.hp -= m.dmg;
              u.hurtAnim = 1;
            }
          }
          meteors.splice(i, 1);
        }
      }

      // Remove defeated units and reward Meat + Score
      for (let i = units.length - 1; i >= 0; i--) {
        const u = units[i];
        if (u.hp <= 0) {
          spawnParticles(u.x, groundY - 22 + u.laneY, u.spec.color, 11);
          if (u.side === 'enemy') {
            const meatReward = Math.max(6, Math.round(u.spec.cost * 0.45));
            meat = Math.min(maxMeat, meat + meatReward);
            addScore(u.spec.cost * 2);
            addFloatingText(u.x, groundY - 46, '+' + meatReward + ' 🍖', '#fde047');
          }
          units.splice(i, 1);
        }
      }

      // Update particles & floating texts
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 260 * dt;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.life -= dt;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
      }

      // Check Stage Clear or Game Over
      if (enemyBaseHp <= 0) {
        const stageBonus = 250 * stage;
        addScore(stageBonus);
        stage += 1;
        enemyBaseMaxHp = Math.round(900 * (1 + (stage - 1) * 0.28));
        enemyBaseHp = enemyBaseMaxHp;
        playerBaseHp = Math.min(playerBaseMaxHp, playerBaseHp + 250);
        meat = Math.min(maxMeat, meat + 50);
        cameraShake = 12;
        spawnParticles(enemyBaseX, groundY - 50, '#fbbf24', 28);
        addFloatingText(w * 0.5, groundY - 120, 'STAGE ' + stage + ' — +' + stageBonus + ' PTS!', '#4ade80');
        playTone(392, 784, 0.35, 'triangle', 0.11);
      } else if (playerBaseHp <= 0) {
        gameState = 'gameover';
        playTone(220, 55, 0.5, 'sawtooth', 0.12);
        showGameOverModal();
      }
    }

    // Draw dinosaur silhouette per species
    function drawDino(u, groundY) {
      const dir = u.side === 'player' ? 1 : -1;
      const s = u.spec.size;
      const bob = Math.abs(Math.sin(u.walkPhase)) * 3.5;
      const lunge = u.atkAnim * 8 * dir;
      const x = u.x + lunge;
      const y = groundY + u.laneY - bob;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir * s, s);

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.ellipse(0, bob, 20, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const bodyColor = u.hurtAnim > 0.2
        ? '#ffffff'
        : (u.side === 'player' ? u.spec.color : '#e11d48');
      const stripeColor = u.side === 'player' ? u.spec.accent : '#fda4af';

      // Animated legs
      const legSwing = Math.sin(u.walkPhase) * 5;
      ctx.strokeStyle = bodyColor;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, -12);
      ctx.lineTo(-8 - legSwing, 0);
      ctx.moveTo(6, -12);
      ctx.lineTo(8 + legSwing, 0);
      ctx.stroke();

      // Tail
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.moveTo(-10, -18);
      ctx.lineTo(-32, -24 + Math.sin(u.walkPhase * 0.8) * 3);
      ctx.lineTo(-10, -11);
      ctx.closePath();
      ctx.fill();

      // Torso
      ctx.beginPath();
      ctx.ellipse(0, -17, 15, 10, -0.15, 0, Math.PI * 2);
      ctx.fill();

      // Species-specific features
      if (u.spec.id === 'trike') {
        // Frill + Horns
        ctx.fillStyle = stripeColor;
        ctx.beginPath();
        ctx.ellipse(12, -23, 6, 9, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef9c3';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(15, -24);
        ctx.lineTo(26, -28);
        ctx.moveTo(16, -19);
        ctx.lineTo(25, -20);
        ctx.stroke();
      } else if (u.spec.id === 'stego') {
        // Dorsal plates
        ctx.fillStyle = stripeColor;
        for (let p = -12; p <= 8; p += 6) {
          ctx.beginPath();
          ctx.moveTo(p - 3, -25);
          ctx.lineTo(p, -34);
          ctx.lineTo(p + 3, -25);
          ctx.closePath();
          ctx.fill();
        }
      } else if (u.spec.id === 'spitter') {
        // Neck crest
        ctx.fillStyle = stripeColor;
        ctx.beginPath();
        ctx.arc(12, -27, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Head & Jaw
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.ellipse(15, -24, 9, 6.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Eye
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(17, -26, 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // HP Bar above unit
      if (u.hp < u.maxHp) {
        const bw = 28 * s;
        const bx = u.x - bw / 2;
        const by = y - 38 * s;
        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(bx, by, bw, 4);
        ctx.fillStyle = u.side === 'player' ? '#4ade80' : '#f87171';
        ctx.fillRect(bx, by, bw * Math.max(0, u.hp / u.maxHp), 4);
      }
    }

    function drawBase(x, groundY, hp, maxHp, isPlayer) {
      ctx.save();
      ctx.translate(x, groundY);

      // Stone / Volcanic Nest Mound
      ctx.fillStyle = isPlayer ? '#365314' : '#450a0a';
      ctx.beginPath();
      ctx.moveTo(-44, 0);
      ctx.lineTo(-26, -78);
      ctx.lineTo(0, -92);
      ctx.lineTo(26, -78);
      ctx.lineTo(44, 0);
      ctx.closePath();
      ctx.fill();

      // Glowing Totem Core
      ctx.fillStyle = isPlayer ? '#22c55e' : '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -48, 13 + Math.sin(animTime * 4) * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Base HP Bar
      const bw = 74;
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillRect(-bw / 2, -112, bw, 9);
      ctx.fillStyle = isPlayer ? '#22c55e' : '#ef4444';
      ctx.fillRect(-bw / 2 + 1, -111, (bw - 2) * Math.max(0, hp / maxHp), 7);

      ctx.fillStyle = '#fafaf9';
      ctx.font = 'bold 11px system-ui,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(Math.ceil(hp) + ' HP', 0, -117);
      ctx.restore();
    }

    function render() {
      const w = canvas.clientWidth || 800;
      const h = canvas.clientHeight || 340;
      const groundY = getGroundY();

      ctx.save();
      if (cameraShake > 0) {
        ctx.translate((Math.random() - 0.5) * cameraShake, (Math.random() - 0.5) * cameraShake);
      }

      // Prehistoric Sunset Sky
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.55, '#7c2d12');
      sky.addColorStop(1, '#d97706');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, groundY);

      // Sun
      ctx.fillStyle = 'rgba(254,240,138,0.85)';
      ctx.beginPath();
      ctx.arc(w * 0.5, groundY * 0.42, 38, 0, Math.PI * 2);
      ctx.fill();

      // Distant Volcanoes
      ctx.fillStyle = '#292524';
      ctx.beginPath();
      ctx.moveTo(w * 0.12, groundY);
      ctx.lineTo(w * 0.25, groundY - 95);
      ctx.lineTo(w * 0.38, groundY);
      ctx.moveTo(w * 0.62, groundY);
      ctx.lineTo(w * 0.76, groundY - 115);
      ctx.lineTo(w * 0.9, groundY);
      ctx.fill();

      // Ground Terrain
      const earth = ctx.createLinearGradient(0, groundY, 0, h);
      earth.addColorStop(0, '#3f6212');
      earth.addColorStop(0.22, '#365314');
      earth.addColorStop(1, '#1c1917');
      ctx.fillStyle = earth;
      ctx.fillRect(0, groundY, w, h - groundY);

      // Bases
      drawBase(68, groundY + 4, playerBaseHp, playerBaseMaxHp, true);
      drawBase(w - 68, groundY + 4, enemyBaseHp, enemyBaseMaxHp, false);

      // Sort units slightly by laneY for clean depth overlap
      const sortedUnits = units.slice().sort((a, b) => a.laneY - b.laneY);
      for (let i = 0; i < sortedUnits.length; i++) {
        drawDino(sortedUnits[i], groundY);
      }

      // Projectiles
      for (let i = 0; i < projectiles.length; i++) {
        const p = projectiles[i];
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Meteors
      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i];
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Particles
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      // Floating reward / stage text
      ctx.font = 'bold 13px system-ui,sans-serif';
      ctx.textAlign = 'center';
      for (let i = 0; i < floatingTexts.length; i++) {
        const ft = floatingTexts[i];
        ctx.globalAlpha = Math.min(1, ft.life);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    }

    // Main loop
    let lastTime = performance.now();
    let rafId = 0;

    function loop(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (gameState === 'playing') {
        update(dt);
      }
      updateUI();
      render();
      rafId = requestAnimationFrame(loop);
    }

    showTutorialModal(false);
    updateUI();
    rafId = requestAnimationFrame(loop);

    // Cleanup function for Nexus Game Hub
    return function cleanup() {
      cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      if (audioCtx && audioCtx.close) {
        audioCtx.close().catch(() => {});
      }
      container.innerHTML = '';
    };
  }
});