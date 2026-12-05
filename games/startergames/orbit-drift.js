(function () {
  // Procedural 512x512 Cover Artwork (Starfighter Slingshotting Past Ringed Exoplanet & Nebula)
  function createOrbitDriftIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep Cosmic Nebula Background
    const bg = ctx.createRadialGradient(290, 210, 24, 256, 256, 390);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.5, '#090d1f');
    bg.addColorStop(1, '#02040a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Nebula Auroras
    const neb1 = ctx.createRadialGradient(130, 140, 10, 130, 140, 220);
    neb1.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
    neb1.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, 512, 512);

    const neb2 = ctx.createRadialGradient(390, 380, 10, 390, 380, 220);
    neb2.addColorStop(0, 'rgba(244, 63, 94, 0.24)');
    neb2.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, 512, 512);

    // Crisp Starfield
    for (let i = 0; i < 65; i++) {
      const sx = (i * 197) % 512;
      const sy = (i * 313) % 512;
      const r = (i % 3 === 0) ? 2.1 : 1.1;
      ctx.fillStyle = i % 5 === 0 ? '#7dd3fc' : 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gravity Well Ringed Exoplanet
    const px = 318;
    const py = 205;
    const pr = 78;

    // Gravity Field Concentric Rings
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.arc(px, py, 145, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, 195, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Planet Back Ring
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.42);
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.55)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.ellipse(0, 0, 134, 34, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Planet Sphere with Rim Lighting
    ctx.save();
    ctx.shadowColor = '#8b5cf6';
    ctx.shadowBlur = 32;
    const pGrad = ctx.createRadialGradient(px - 26, py - 26, 8, px, py, pr);
    pGrad.addColorStop(0, '#fde047');
    pGrad.addColorStop(0.35, '#f97316');
    pGrad.addColorStop(0.75, '#7c3aed');
    pGrad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Planet Front Ring
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.42);
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.85)';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.ellipse(0, 0, 134, 34, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();

    // Glowing Slingshot Arc & Plasma Exhaust Trail
    const sx = 164;
    const sy = 336;
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 18;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Curved Plasma Wake
    const wakeGrad = ctx.createLinearGradient(52, 430, sx, sy);
    wakeGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    wakeGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
    wakeGrad.addColorStop(1, '#facc15');
    ctx.strokeStyle = wakeGrad;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(46, 420);
    ctx.quadraticCurveTo(96, 395, sx, sy);
    ctx.stroke();
    ctx.restore();

    // Detailed Starfighter Spaceship
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.62);
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 22;

    // Twin Wing Thrusters
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(-28, -32);
    ctx.lineTo(-18, -10);
    ctx.lineTo(-18, 10);
    ctx.lineTo(-28, 32);
    ctx.closePath();
    ctx.fill();

    // Main Fuselage
    const hullGrad = ctx.createLinearGradient(-26, 0, 34, 0);
    hullGrad.addColorStop(0, '#94a3b8');
    hullGrad.addColorStop(0.5, '#f8fafc');
    hullGrad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.moveTo(36, 0);
    ctx.lineTo(-14, -14);
    ctx.lineTo(-24, -8);
    ctx.lineTo(-24, 8);
    ctx.lineTo(-14, 14);
    ctx.closePath();
    ctx.fill();

    // Glowing Cockpit Canopy
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.ellipse(6, 0, 12, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Engine Exhaust Flare
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(-26, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'orbit-drift',
    title: 'Orbit Drift',
    description: 'Pilot an armed starfighter through deep space—latch onto ringed gravity wells, dodge pursuing drones and laser grids, and blast through cosmic warp gates!',
    category: 'Racing',
    icon: createOrbitDriftIcon(),
    bannerGradient: 'linear-gradient(135deg, #0284c7 0%, #6d28d9 55%, #f43f5e 100%)',
    controls: [
      'A / D or Left / Right — Steer & Bank Starfighter',
      'W / Up / Space / Left-Click — Gravity Grapple Beam (Slingshot)',
      'Shift / E / Right-Click — Fire Twin Pulse Cannons & Dash',
      'P Key — Pause | R Key — Restart | M Key — Mute | F Key — Fullscreen'
    ],
    start: function (container) {
      'use strict';

      const HIGHSCORE_KEY = 'orbit-drift_highscore';
      const PLAYTIME_KEY = 'orbit-drift_playtime';
      const SLOTS_KEY = 'orbit-drift_slots';

      // =========================================================================
      // 1. PERSISTENT HIGH SCORE, PLAYTIME & 3-SLOT SAVE SYSTEM (BLOOKET-STYLE)
      // =========================================================================
      let highScore = Math.max(0, parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0);
      let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      let playtimeSaveTick = 0;

      const SHIP_MODELS = [
        { id: 'viper', name: 'VIPER MK-I', hull: '#f8fafc', wing: '#0284c7', glow: '#38bdf8', cost: 0 },
        { id: 'solar', name: 'SOLAR FALCON', hull: '#fef08a', wing: '#ea580c', glow: '#facc15', cost: 150 },
        { id: 'phantom', name: 'VOID PHANTOM', hull: '#f3e8ff', wing: '#7c3aed', glow: '#e879f9', cost: 350 }
      ];

      function defaultSlotData(name) {
        return {
          name: name || 'Pilot',
          crystals: 0,
          bestDist: 0,
          sector: 1,
          playtime: 0,
          shipId: 'viper',
          unlockedShips: ['viper'],
          upgrades: {
            thruster: 1, // Max 5: increases steering agility & top speed
            grapple: 1,  // Max 5: increases gravity tether range & charge speed
            cannons: 1   // Max 5: faster pulse laser reload & wider blasts
          },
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

      function saveAllSlots(slotsArr) {
        try {
          localStorage.setItem(SLOTS_KEY, JSON.stringify(slotsArr));
        } catch (e) {}
      }

      let slots = loadAllSlots();
      let activeSlotIndex = -1;
      let activeProfile = defaultSlotData('Cadet');

      function persistActiveSlot() {
        if (activeSlotIndex >= 0 && activeSlotIndex < 3) {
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
      // 2. WEB AUDIO SYNTHESIZER (THRUSTER, GRAPPLE, LASER, CRYSTAL, EXPLOSION)
      // =========================================================================
      let audioCtx = null;
      let muted = false;

      function ensureAudio() {
        if (muted) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playSound(kind) {
        if (muted) return;
        const ac = ensureAudio();
        if (!ac) return;
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();

        if (kind === 'laser') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.exponentialRampToValueAtTime(210, now + 0.11);
          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
          osc.connect(gain); gain.connect(ac.destination);
          osc.start(now); osc.stop(now + 0.12);
        } else if (kind === 'grapple') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(280, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
          osc.connect(gain); gain.connect(ac.destination);
          osc.start(now); osc.stop(now + 0.13);
        } else if (kind === 'slingshot') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(420, now);
          osc.frequency.exponentialRampToValueAtTime(980, now + 0.22);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
          osc.connect(gain); gain.connect(ac.destination);
          osc.start(now); osc.stop(now + 0.24);
        } else if (kind === 'crystal') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(740, now);
          osc.frequency.exponentialRampToValueAtTime(1180, now + 0.14);
          gain.gain.setValueAtTime(0.065, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
          osc.connect(gain); gain.connect(ac.destination);
          osc.start(now); osc.stop(now + 0.15);
        } else if (kind === 'gate') {
          [523.25, 659.25, 1046.5].forEach((f, idx) => {
            const o2 = ac.createOscillator();
            const g2 = ac.createGain();
            o2.type = 'triangle';
            o2.frequency.setValueAtTime(f, now + idx * 0.045);
            g2.gain.setValueAtTime(0.06, now + idx * 0.045);
            g2.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.2);
            o2.connect(g2); g2.connect(ac.destination);
            o2.start(now + idx * 0.045); o2.stop(now + idx * 0.045 + 0.21);
          });
        } else if (kind === 'boom') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(160, now);
          osc.frequency.exponentialRampToValueAtTime(34, now + 0.36);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
          osc.connect(gain); gain.connect(ac.destination);
          osc.start(now); osc.stop(now + 0.38);
        }
      }

      // =========================================================================
      // 3. REWORKED FLIGHT-DECK UI & RESPONSIVE CONTAINER SETUP
      // =========================================================================
      container.innerHTML = '';
      const prevPos = container.style.position;
      if (!container.style.position || container.style.position === 'static') {
        container.style.position = 'relative';
      }
      container.style.overflow = 'hidden';
      container.style.userSelect = 'none';
      container.style.background = '#030614';

      const root = document.createElement('div');
      root.style.cssText = `
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 460px;
        background: radial-gradient(circle at center, #091128 0%, #02040c 100%);
        color: #f8fafc;
        font-family: 'Orbitron', 'Rajdhani', system-ui, sans-serif;
        overflow: hidden;
      `;
      container.appendChild(root);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:crosshair;';
      root.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // Reworked Cockpit HUD (Top Strip + Bottom Energy Dock)
      const hudTop = document.createElement('div');
      hudTop.style.cssText = `
        position: absolute;
        top: 12px;
        left: 14px;
        right: 14px;
        display: none;
        justify-content: space-between;
        align-items: flex-start;
        pointer-events: none;
        z-index: 8;
        gap: 10px;
      `;
      root.appendChild(hudTop);

      const hudStats = document.createElement('div');
      hudStats.style.cssText = `
        display: flex;
        align-items: center;
        gap: 14px;
        background: rgba(5, 10, 26, 0.84);
        border: 1px solid rgba(56, 189, 248, 0.42);
        border-left: 4px solid #38bdf8;
        border-radius: 10px;
        padding: 8px 14px;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6);
      `;
      hudTop.appendChild(hudStats);

      const hudBtns = document.createElement('div');
      hudBtns.style.cssText = 'display:flex; gap:6px; pointer-events:auto;';
      hudTop.appendChild(hudBtns);

      const actionBtnCss = `
        background: rgba(8, 15, 36, 0.88);
        color: #e0f2fe;
        border: 1px solid rgba(56, 189, 248, 0.38);
        border-radius: 8px;
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.04em;
        cursor: pointer;
        font-family: inherit;
        backdrop-filter: blur(8px);
      `;

      const hangarBtn = document.createElement('button');
      hangarBtn.textContent = '🚀 HANGAR';
      hangarBtn.style.cssText = actionBtnCss;

      const muteBtn = document.createElement('button');
      muteBtn.textContent = '🔊 SFX';
      muteBtn.style.cssText = actionBtnCss;

      const restartBtn = document.createElement('button');
      restartBtn.textContent = '↻ [R]';
      restartBtn.style.cssText = actionBtnCss;

      const fullBtn = document.createElement('button');
      fullBtn.textContent = '⛶ [F]';
      fullBtn.style.cssText = actionBtnCss;

      hudBtns.appendChild(hangarBtn);
      hudBtns.appendChild(muteBtn);
      hudBtns.appendChild(restartBtn);
      hudBtns.appendChild(fullBtn);

      // Bottom Cockpit Thruster, Shield & Weapons Bar
      const hudBottom = document.createElement('div');
      hudBottom.style.cssText = `
        position: absolute;
        bottom: 12px;
        left: 14px;
        right: 14px;
        display: none;
        justify-content: space-between;
        align-items: center;
        pointer-events: none;
        z-index: 8;
        gap: 10px;
      `;
      root.appendChild(hudBottom);

      const dockLeft = document.createElement('div');
      dockLeft.style.cssText = `
        background: rgba(5, 10, 26, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 10px;
        padding: 7px 14px;
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 11px;
        backdrop-filter: blur(8px);
      `;
      hudBottom.appendChild(dockLeft);

      const dockRight = document.createElement('div');
      dockRight.style.cssText = `
        background: rgba(5, 10, 26, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 10px;
        padding: 7px 12px;
        font-size: 10.5px;
        color: #cbd5e1;
        backdrop-filter: blur(8px);
      `;
      dockRight.innerHTML = `
        <strong style="color:#38bdf8;">A/D</strong> Steer &nbsp;•&nbsp;
        <strong style="color:#facc15;">W/SPACE/CLICK</strong> Grapple &nbsp;•&nbsp;
        <strong style="color:#f43f5e;">SHIFT/E/R-CLICK</strong> Fire & Boost
      `;
      hudBottom.appendChild(dockRight);

      // Modal Overlay (Loading Screen, 3-Slot Save Hangar, Tutorial, Game Over)
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(6, 12, 28, 0.78) 0%, rgba(2, 4, 12, 0.96) 100%);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        z-index: 20;
        overflow-y: auto;
      `;
      root.appendChild(overlay);

      // =========================================================================
      // 4. GAME STATE & ANTI-CAMPING DYNAMIC WORLD ENTITIES
      // =========================================================================
      const coverDataUrl = createOrbitDriftIcon();
      let state = 'LOADING'; // 'LOADING' | 'SLOTS' | 'BRIEFING' | 'PLAYING' | 'GAMEOVER'
      let loadProgress = 0;

      let score = 0;
      let runCrystals = 0;
      let gatesCleared = 0;
      let shield = 100;
      let weaponEnergy = 100;
      let orbitCharge = 0;
      let boostTimer = 0;
      let fireCooldown = 0;
      let shakeTimer = 0;
      let animTime = 0;

      // Anti-Camping Hunter Swarm & Sweeping Collapse Wall
      let wallX = -320;
      let campTimer = 0;
      let lastCheckX = 0;

      let tethering = false;
      let activePlanet = null;

      const ship = {
        x: 0,
        y: 0,
        vx: 250,
        vy: 0,
        angle: 0,
        bank: 0
      };

      let planets = [];
      let gates = [];
      let crystals = [];
      let asteroids = [];
      let drones = [];
      let laserBeams = [];
      let particles = [];
      let trail = [];
      let popups = [];

      let nextSpawnX = 0;
      let lastPlanetY = 0;

      const keys = { left: false, right: false, grapple: false, fire: false };

      function getShipSpec() {
        return SHIP_MODELS.find(m => m.id === activeProfile.shipId) || SHIP_MODELS[0];
      }

      function spawnBurst(x, y, color, count = 14, speedMult = 1) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = (45 + Math.random() * 190) * speedMult;
          particles.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            size: 2 + Math.random() * 3.5,
            color,
            life: 0.45 + Math.random() * 0.4
          });
        }
      }

      function addPopup(x, y, text, color) {
        popups.push({ x, y, text, color, life: 0.95 });
      }

      function spawnSegment() {
        const sign = lastPlanetY > 0 ? -1 : 1;
        const py = sign * (75 + Math.random() * 95);
        const r = 26 + Math.random() * 16;
        const palettes = [
          { core: '#f97316', rim: '#fde047', ring: '#fb923c', ringed: true },
          { core: '#38bdf8', rim: '#bae6fd', ring: '#7dd3fc', ringed: false },
          { core: '#8b5cf6', rim: '#e9d5ff', ring: '#c084fc', ringed: true },
          { core: '#10b981', rim: '#a7f3d0', ring: '#34d399', ringed: false },
          { core: '#f43f5e', rim: '#fecdd3', ring: '#fb7185', ringed: true }
        ];
        const pal = palettes[planets.length % palettes.length];
        planets.push({
          x: nextSpawnX,
          y: py,
          r,
          ...pal,
          rot: Math.random() * Math.PI * 2
        });

        // Warp Boost Gate
        gates.push({
          x: nextSpawnX + 42,
          y: py - sign * (r + 64),
          r: 36,
          passed: false,
          pulse: Math.random() * Math.PI
        });

        // Collectible Cosmic Crystals arc
        for (let c = 0; c < 3; c++) {
          crystals.push({
            x: nextSpawnX + 95 + c * 34,
            y: -sign * (35 + c * 22),
            r: 9,
            collected: false,
            bob: c * 0.8
          });
        }

        // Jagged Rotating Asteroid (Destructible with Ship Cannons!)
        if (planets.length > 1) {
          const verts = [];
          const pts = 9;
          for (let v = 0; v < pts; v++) {
            verts.push(0.76 + Math.random() * 0.42);
          }
          asteroids.push({
            x: nextSpawnX + 145,
            y: -sign * (65 + Math.random() * 95),
            r: 16 + Math.random() * 10,
            hp: 2,
            vy: (Math.random() - 0.5) * 65,
            rot: 0,
            vRot: (Math.random() - 0.5) * 2.4,
            verts
          });
        }

        // Pursuing Interceptor Drone (Anti-Camping Threat)
        if (planets.length > 2 && planets.length % 2 === 0) {
          drones.push({
            x: nextSpawnX + 210,
            y: sign * 110,
            vx: -70,
            vy: 0,
            r: 13,
            hp: 1
          });
        }

        lastPlanetY = py;
        nextSpawnX += 285 + Math.random() * 55;
      }

      function resetRun() {
        score = 0;
        runCrystals = 0;
        gatesCleared = 0;
        shield = 100;
        weaponEnergy = 100;
        orbitCharge = 0;
        boostTimer = 0;
        fireCooldown = 0;
        tethering = false;
        activePlanet = null;

        const thrLvl = activeProfile.upgrades.thruster || 1;
        ship.x = 0;
        ship.y = 0;
        ship.vx = 245 + thrLvl * 14;
        ship.vy = 0;
        ship.angle = 0;
        ship.bank = 0;

        wallX = -320;
        campTimer = 0;
        lastCheckX = 0;

        planets = [];
        gates = [];
        crystals = [];
        asteroids = [];
        drones = [];
        laserBeams = [];
        particles = [];
        trail = [];
        popups = [];

        nextSpawnX = 240;
        lastPlanetY = -85;
        for (let i = 0; i < 8; i++) spawnSegment();
      }

      // =========================================================================
      // 5. LOADING SCREEN, 3-SLOT SAVE MANAGER & HANGAR UPGRADE UI
      // =========================================================================
      function showLoadingScreen() {
        state = 'LOADING';
        loadProgress = 0;
        hudTop.style.display = 'none';
        hudBottom.style.display = 'none';
        overlay.style.display = 'flex';

        overlay.innerHTML = `
          <div style="max-width:460px;width:100%;background:rgba(6,12,28,0.94);border:1.5px solid rgba(56,189,248,0.55);border-radius:18px;padding:26px;text-align:center;box-shadow:0 24px 80px rgba(56,189,248,0.25);">
            <div style="width:144px;height:144px;margin:0 auto 16px;border-radius:22px;overflow:hidden;border:2px solid #38bdf8;box-shadow:0 0 32px rgba(56,189,248,0.45);">
              <img src="${coverDataUrl}" alt="Orbit Drift Cover" style="width:100%;height:100%;object-fit:cover;display:block;" />
            </div>
            <div style="font-size:10px;font-weight:900;letter-spacing:0.22em;color:#38bdf8;margin-bottom:4px;">STARFIGHTER GRAVITY RACER</div>
            <h1 style="margin:0 0 16px;font-size:28px;font-weight:900;background:linear-gradient(90deg,#ffffff,#38bdf8,#e879f9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
              ORBIT DRIFT
            </h1>
            <div style="width:100%;height:10px;background:rgba(255,255,255,0.08);border-radius:99px;overflow:hidden;border:1px solid rgba(56,189,248,0.35);margin-bottom:10px;">
              <div id="od-load-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#38bdf8,#8b5cf6,#f43f5e);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;font-weight:700;">
              <span id="od-load-msg">CALIBRATING GRAVITY BEAMS...</span>
              <span id="od-load-pct" style="color:#38bdf8;">0%</span>
            </div>
          </div>
        `;
      }

      function showSlotManager() {
        state = 'SLOTS';
        hudTop.style.display = 'none';
        hudBottom.style.display = 'none';
        overlay.style.display = 'flex';
        slots = loadAllSlots();

        overlay.innerHTML = `
          <div style="max-width:660px;width:100%;background:rgba(6,12,28,0.95);border:1.5px solid #38bdf8;border-radius:18px;padding:24px 26px;box-shadow:0 24px 80px rgba(0,0,0,0.9);">
            <div style="display:flex;align-items:center;gap:16px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:14px;margin-bottom:16px;">
              <img src="${coverDataUrl}" alt="Cover" style="width:68px;height:68px;border-radius:14px;border:1.5px solid #38bdf8;flex-shrink:0;" />
              <div style="flex:1;">
                <div style="font-size:10px;font-weight:900;letter-spacing:0.2em;color:#38bdf8;">PILOT FLIGHT LOGS • 3 SAVE SLOTS</div>
                <h1 style="margin:2px 0;font-size:24px;font-weight:900;color:#fff;">ORBIT DRIFT</h1>
                <div style="font-size:11.5px;color:#94a3b8;">
                  ALL-TIME BEST: <strong style="color:#facc15;">${highScore.toLocaleString()}m</strong> &nbsp;•&nbsp; TOTAL FLIGHT TIME: <strong style="color:#e2e8f0;">${formatTime(totalPlaytime)}</strong>
                </div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;">
              ${[0, 1, 2].map(idx => {
                const s = slots[idx];
                if (!s) {
                  return `
                    <div style="background:rgba(255,255,255,0.03);border:1.5px dashed rgba(56,189,248,0.35);border-radius:12px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;min-height:175px;">
                      <div>
                        <div style="font-size:10px;font-weight:900;color:#64748b;letter-spacing:0.12em;">SLOT 0${idx + 1}</div>
                        <div style="font-size:15px;font-weight:900;color:#94a3b8;margin-top:8px;">Empty — New Save</div>
                        <p style="font-size:11px;color:#64748b;line-height:1.4;margin-top:6px;">Start a fresh starfighter career, earn crystals & unlock ships.</p>
                      </div>
                      <button class="od-new-slot" data-slot="${idx}" style="width:100%;padding:9px;border:none;border-radius:8px;background:linear-gradient(90deg,#38bdf8,#34d399);color:#030712;font-weight:900;font-size:11.5px;cursor:pointer;font-family:inherit;">
                        + CREATE PILOT
                      </button>
                    </div>
                  `;
                }
                const shipObj = SHIP_MODELS.find(m => m.id === s.shipId) || SHIP_MODELS[0];
                return `
                  <div style="background:rgba(56,189,248,0.07);border:1.5px solid rgba(56,189,248,0.5);border-radius:12px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;min-height:175px;">
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:10px;font-weight:900;color:#38bdf8;letter-spacing:0.12em;">SLOT 0${idx + 1}</span>
                        <span style="font-size:10px;color:#facc15;font-weight:800;">💎 ${s.crystals}</span>
                      </div>
                      <div style="font-size:14px;font-weight:900;color:#fff;margin-top:4px;">${s.name}</div>
                      <div style="font-size:10.5px;color:#7dd3fc;margin-top:2px;">${shipObj.name}</div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:8px;line-height:1.5;">
                        <div>Best: <strong>${Math.floor(s.bestDist)}m</strong></div>
                        <div>Time: <strong>${formatTime(s.playtime)}</strong></div>
                      </div>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:5px;margin-top:10px;">
                      <button class="od-play-slot" data-slot="${idx}" style="width:100%;padding:8px;border:none;border-radius:7px;background:#38bdf8;color:#030712;font-weight:900;font-size:11.5px;cursor:pointer;font-family:inherit;">
                        ▶ LAUNCH
                      </button>
                      <div style="display:flex;gap:5px;">
                        <button class="od-reset-slot" data-slot="${idx}" style="flex:1;padding:5px;border:1px solid rgba(255,255,255,0.2);border-radius:6px;background:rgba(255,255,255,0.06);color:#cbd5e1;font-size:10px;font-weight:700;cursor:pointer;font-family:inherit;">
                          Reset
                        </button>
                        <button class="od-del-slot" data-slot="${idx}" style="flex:1;padding:5px;border:1px solid rgba(244,63,94,0.45);border-radius:6px;background:rgba(244,63,94,0.14);color:#fda4af;font-size:10px;font-weight:700;cursor:pointer;font-family:inherit;">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid rgba(255,255,255,0.1);padding-top:12px;">
              <div style="display:flex;gap:8px;">
                <button id="od-export-btn" style="padding:8px 12px;border-radius:8px;border:1px solid rgba(56,189,248,0.4);background:rgba(56,189,248,0.12);color:#bae6fd;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;">
                  ⬇ EXPORT SAVE (.JSON)
                </button>
                <button id="od-import-btn" style="padding:8px 12px;border-radius:8px;border:1px solid rgba(168,85,247,0.45);background:rgba(168,85,247,0.14);color:#e9d5ff;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;">
                  ⬆ IMPORT SAVE (.JSON)
                </button>
                <input id="od-import-file" type="file" accept=".json,application/json" style="display:none;" />
              </div>
              <div style="font-size:10.5px;color:#64748b;">Auto-saves on milestones & hub exit</div>
            </div>
          </div>
        `;

        overlay.querySelectorAll('.od-new-slot').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            activeSlotIndex = idx;
            activeProfile = defaultSlotData(`Pilot 0${idx + 1}`);
            persistActiveSlot();
            showBriefingAndHangar();
          };
        });

        overlay.querySelectorAll('.od-play-slot').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            activeSlotIndex = idx;
            activeProfile = JSON.parse(JSON.stringify(slots[idx]));
            showBriefingAndHangar();
          };
        });

        overlay.querySelectorAll('.od-reset-slot').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            if (!window.confirm(`Reset Slot 0${idx + 1} progress back to Level 1?`)) return;
            slots[idx] = defaultSlotData(`Pilot 0${idx + 1}`);
            saveAllSlots(slots);
            showSlotManager();
          };
        });

        overlay.querySelectorAll('.od-del-slot').forEach(btn => {
          btn.onclick = () => {
            const idx = parseInt(btn.getAttribute('data-slot'), 10);
            if (!window.confirm(`Delete Slot 0${idx + 1} permanently?`)) return;
            slots[idx] = null;
            saveAllSlots(slots);
            showSlotManager();
          };
        });

        overlay.querySelector('#od-export-btn').onclick = () => {
          const payload = JSON.stringify({ game: 'orbit-drift', slots }, null, 2);
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'orbit-drift-save.json';
          a.click();
          URL.revokeObjectURL(url);
        };

        const fileInput = overlay.querySelector('#od-import-file');
        overlay.querySelector('#od-import-btn').onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result || '{}'));
              const targetSlot = window.prompt('Import into which slot? Enter 1, 2, or 3:', '1');
              const idx = Math.max(0, Math.min(2, (parseInt(targetSlot || '1', 10) || 1) - 1));
              if (Array.isArray(parsed.slots) && parsed.slots[idx]) {
                slots[idx] = parsed.slots[idx];
              } else if (parsed.name && parsed.upgrades) {
                slots[idx] = parsed;
              } else if (Array.isArray(parsed.slots)) {
                const firstValid = parsed.slots.find(Boolean);
                if (firstValid) slots[idx] = firstValid;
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

      function showBriefingAndHangar() {
        state = 'BRIEFING';
        hudTop.style.display = 'none';
        hudBottom.style.display = 'none';
        overlay.style.display = 'flex';

        const upgCost = (lvl) => lvl * 45;

        overlay.innerHTML = `
          <div style="max-width:680px;width:100%;background:rgba(6,12,28,0.96);border:1.5px solid #38bdf8;border-radius:18px;padding:22px 26px;box-shadow:0 24px 80px rgba(0,0,0,0.92);">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:12px;margin-bottom:14px;">
              <div>
                <div style="font-size:10px;font-weight:900;letter-spacing:0.18em;color:#38bdf8;">SLOT 0${activeSlotIndex + 1} • ${activeProfile.name.toUpperCase()}</div>
                <h2 style="margin:2px 0 0;font-size:21px;font-weight:900;">STARFIGHTER HANGAR & BRIEFING</h2>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="background:rgba(250,204,21,0.14);border:1px solid #facc15;padding:6px 12px;border-radius:8px;font-size:13px;font-weight:900;color:#facc15;">
                  💎 ${activeProfile.crystals}
                </div>
                <button id="od-switch-slot" style="padding:7px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#fff;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;">
                  ⇄ SLOTS
                </button>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
              <div style="background:rgba(255,255,255,0.04);border-left:3px solid #38bdf8;padding:10px 12px;border-radius:6px;">
                <div style="font-size:10.5px;font-weight:900;color:#38bdf8;margin-bottom:4px;">HOW TO PLAY (NO CAMPING!)</div>
                <p style="margin:0;font-size:11.5px;color:#cbd5e1;line-height:1.45;">
                  Steer freely with <strong>A/D</strong>, latch onto planets to slingshot through <strong>Warp Gates</strong>, and blast asteroids & hunter drones. Keep moving forward—a <strong>Collapse Wall</strong> sweeps from behind!
                </p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border-left:3px solid #f43f5e;padding:10px 12px;border-radius:6px;">
                <div style="font-size:10.5px;font-weight:900;color:#f43f5e;margin-bottom:4px;">FLIGHT CONTROLS</div>
                <div style="font-size:11px;color:#e2e8f0;line-height:1.55;">
                  <div><strong>A / D or ◀ ▶</strong> — Bank & Steer Ship</div>
                  <div><strong>W / Space / Left-Click</strong> — Gravity Grapple</div>
                  <div><strong>Shift / E / Right-Click</strong> — Pulse Laser & Dash</div>
                  <div><strong>R / P / F</strong> — Restart / Pause / Fullscreen</div>
                </div>
              </div>
            </div>

            <div style="font-size:10.5px;font-weight:900;color:#94a3b8;margin-bottom:6px;letter-spacing:0.1em;">SELECT STARFIGHTER HULL</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;">
              ${SHIP_MODELS.map(m => {
                const owned = activeProfile.unlockedShips.includes(m.id);
                const selected = activeProfile.shipId === m.id;
                return `
                  <button class="od-ship-btn" data-ship="${m.id}" style="
                    padding:9px;border-radius:9px;cursor:pointer;font-family:inherit;text-align:left;
                    background:${selected ? 'rgba(56,189,248,0.18)' : 'rgba(255,255,255,0.04)'};
                    border:1.5px solid ${selected ? m.glow : 'rgba(255,255,255,0.14)'};
                    color:#fff;
                  ">
                    <div style="font-size:11px;font-weight:900;color:${m.glow};">${m.name}</div>
                    <div style="font-size:10.5px;color:#cbd5e1;margin-top:3px;">
                      ${selected ? '✓ EQUIPPED' : owned ? 'CLICK TO EQUIP' : `UNLOCK: 💎 ${m.cost}`}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <div style="font-size:10.5px;font-weight:900;color:#94a3b8;margin-bottom:6px;letter-spacing:0.1em;">SYSTEM UPGRADES</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;">
              ${[
                ['thruster', 'THRUSTERS', 'Agility & Speed'],
                ['grapple', 'GRAV-BEAM', 'Range & Charge'],
                ['cannons', 'CANNONS', 'Rapid Pulse Fire']
              ].map(([key, title, desc]) => {
                const lvl = activeProfile.upgrades[key] || 1;
                const cost = upgCost(lvl);
                return `
                  <button class="od-upg-btn" data-upg="${key}" style="
                    padding:9px;border-radius:9px;cursor:pointer;font-family:inherit;text-align:left;
                    background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.16);color:#fff;
                  ">
                    <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;">
                      <span>${title}</span>
                      <span style="color:#34d399;">LV.${lvl}/5</span>
                    </div>
                    <div style="font-size:10px;color:#94a3b8;margin:2px 0 4px;">${desc}</div>
                    <div style="font-size:10.5px;font-weight:800;color:#facc15;">
                      ${lvl >= 5 ? 'MAXED' : `UPGRADE: 💎 ${cost}`}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <button id="od-launch-btn" style="width:100%;padding:14px;font-size:15px;font-weight:900;letter-spacing:0.06em;color:#030712;background:linear-gradient(90deg,#38bdf8,#34d399);border:none;border-radius:10px;cursor:pointer;font-family:inherit;">
              🚀 IGNITE ENGINES & LAUNCH
            </button>
          </div>
        `;

        overlay.querySelector('#od-switch-slot').onclick = () => showSlotManager();

        overlay.querySelectorAll('.od-ship-btn').forEach(btn => {
          btn.onclick = () => {
            const id = btn.getAttribute('data-ship');
            const model = SHIP_MODELS.find(m => m.id === id);
            if (!model) return;
            if (activeProfile.unlockedShips.includes(id)) {
              activeProfile.shipId = id;
              persistActiveSlot();
              playSound('crystal');
              showBriefingAndHangar();
            } else if (activeProfile.crystals >= model.cost) {
              activeProfile.crystals -= model.cost;
              activeProfile.unlockedShips.push(id);
              activeProfile.shipId = id;
              persistActiveSlot();
              playSound('gate');
              showBriefingAndHangar();
            }
          };
        });

        overlay.querySelectorAll('.od-upg-btn').forEach(btn => {
          btn.onclick = () => {
            const key = btn.getAttribute('data-upg');
            const lvl = activeProfile.upgrades[key] || 1;
            const cost = upgCost(lvl);
            if (lvl < 5 && activeProfile.crystals >= cost) {
              activeProfile.crystals -= cost;
              activeProfile.upgrades[key] = lvl + 1;
              persistActiveSlot();
              playSound('gate');
              showBriefingAndHangar();
            }
          };
        });

        overlay.querySelector('#od-launch-btn').onclick = () => {
          ensureAudio();
          resetRun();
          state = 'PLAYING';
          overlay.style.display = 'none';
          hudTop.style.display = 'flex';
          hudBottom.style.display = 'flex';
          playSound('slingshot');
        };
      }

      function showGameOver(reason) {
        state = 'GAMEOVER';
        persistActiveSlot();
        hudTop.style.display = 'none';
        hudBottom.style.display = 'none';
        overlay.style.display = 'flex';

        overlay.innerHTML = `
          <div style="max-width:440px;width:100%;background:rgba(6,12,28,0.96);border:1.5px solid #f43f5e;border-radius:18px;padding:26px;text-align:center;">
            <div style="font-size:10.5px;font-weight:900;letter-spacing:0.2em;color:#f43f5e;margin-bottom:4px;">${reason || 'STARFIGHTER LOST'}</div>
            <h2 style="margin:0 0 14px;font-size:28px;font-weight:900;">FLIGHT TERMINATED</h2>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:rgba(255,255,255,0.05);padding:12px;border-radius:10px;margin-bottom:18px;">
              <div>
                <div style="font-size:9.5px;color:#94a3b8;">DISTANCE</div>
                <div style="font-size:18px;font-weight:900;color:#38bdf8;">${Math.floor(score)}m</div>
              </div>
              <div>
                <div style="font-size:9.5px;color:#94a3b8;">CRYSTALS</div>
                <div style="font-size:18px;font-weight:900;color:#facc15;">+${runCrystals} 💎</div>
              </div>
              <div>
                <div style="font-size:9.5px;color:#94a3b8;">BEST</div>
                <div style="font-size:18px;font-weight:900;color:#34d399;">${highScore}m</div>
              </div>
            </div>
            <div style="display:flex;gap:10px;">
              <button id="od-retry-btn" style="flex:2;padding:13px;border:none;border-radius:10px;background:linear-gradient(90deg,#38bdf8,#34d399);color:#030712;font-weight:900;font-size:14px;cursor:pointer;font-family:inherit;">
                ↻ RELAUNCH [R]
              </button>
              <button id="od-hangar-btn" style="flex:1;padding:13px;border:1px solid rgba(255,255,255,0.22);border-radius:10px;background:rgba(255,255,255,0.08);color:#fff;font-weight:800;font-size:12px;cursor:pointer;font-family:inherit;">
                🚀 HANGAR
              </button>
            </div>
          </div>
        `;

        overlay.querySelector('#od-retry-btn').onclick = () => {
          resetRun();
          state = 'PLAYING';
          overlay.style.display = 'none';
          hudTop.style.display = 'flex';
          hudBottom.style.display = 'flex';
          playSound('slingshot');
        };
        overlay.querySelector('#od-hangar-btn').onclick = () => showBriefingAndHangar();
      }

      // =========================================================================
      // 6. SHIP ACTIONS: GRAVITY GRAPPLE, TWIN CANNONS & AFTERBURNER DASH
      // =========================================================================
      function engageGrapple() {
        if (state !== 'PLAYING' || tethering) return;
        tethering = true;
        const maxRange = 260 + (activeProfile.upgrades.grapple - 1) * 28;
        let best = null;
        let bestDist = maxRange;
        for (const p of planets) {
          if (p.x < ship.x - 110) continue;
          const d = Math.hypot(p.x - ship.x, p.y - ship.y);
          if (d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        activePlanet = best;
        if (activePlanet) playSound('grapple');
      }

      function releaseGrapple() {
        if (tethering && activePlanet && orbitCharge > 0.2) {
          boostTimer = 0.45 * orbitCharge;
          const mult = 1 + orbitCharge * 0.44;
          ship.vx *= mult;
          ship.vy *= mult;
          const bonus = Math.round(orbitCharge * 90);
          score += bonus;
          addPopup(ship.x, ship.y - 18, `SLINGSHOT +${bonus}`, '#facc15');
          spawnBurst(ship.x, ship.y, '#38bdf8', 16, 1.2);
          playSound('slingshot');
        }
        tethering = false;
        activePlanet = null;
        orbitCharge = 0;
      }

      function fireCannonsAndDash() {
        if (state !== 'PLAYING' || fireCooldown > 0 || weaponEnergy < 18) return;
        const canLvl = activeProfile.upgrades.cannons || 1;
        fireCooldown = Math.max(0.11, 0.26 - canLvl * 0.03);
        weaponEnergy = Math.max(0, weaponEnergy - 18);

        const cos = Math.cos(ship.angle);
        const sin = Math.sin(ship.angle);
        const perpX = -sin * 9;
        const perpY = cos * 9;

        // Twin Wing Pulse Lasers
        for (const side of [-1, 1]) {
          laserBeams.push({
            x: ship.x + cos * 16 + perpX * side,
            y: ship.y + sin * 16 + perpY * side,
            vx: cos * 740 + ship.vx * 0.35,
            vy: sin * 740 + ship.vy * 0.35,
            life: 0.75
          });
        }

        // Micro Afterburner Dash Kick
        ship.vx += cos * 42;
        ship.vy += sin * 42;
        boostTimer = Math.max(boostTimer, 0.16);
        spawnBurst(ship.x - cos * 14, ship.y - sin * 14, '#f43f5e', 7, 0.8);
        playSound('laser');
      }

      // =========================================================================
      // 7. SIMULATION UPDATE & ANTI-CAMPING ENFORCEMENT
      // =========================================================================
      function update(dt) {
        animTime += dt;
        totalPlaytime += dt;
        activeProfile.playtime = (activeProfile.playtime || 0) + dt;
        playtimeSaveTick += dt;
        if (playtimeSaveTick >= 2.0) {
          playtimeSaveTick = 0;
          persistActiveSlot();
        }

        if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
        if (fireCooldown > 0) fireCooldown = Math.max(0, fireCooldown - dt);
        if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);

        weaponEnergy = Math.min(100, weaponEnergy + dt * (22 + activeProfile.upgrades.cannons * 4));
        if (keys.fire) fireCannonsAndDash();

        const thrLvl = activeProfile.upgrades.thruster || 1;
        const grpLvl = activeProfile.upgrades.grapple || 1;
        const baseCruise = 245 + thrLvl * 14 + Math.min(170, gatesCleared * 7);

        // Active Ship Steering (A/D or Left/Right) so player has true starfighter flight control!
        const turnRate = 2.65 + thrLvl * 0.25;
        let steer = 0;
        if (keys.left) steer -= 1;
        if (keys.right) steer += 1;
        ship.bank += (steer - ship.bank) * Math.min(1, dt * 10);

        let spd = Math.hypot(ship.vx, ship.vy) || baseCruise;
        if (steer !== 0 && !tethering) {
          const curAng = Math.atan2(ship.vy, ship.vx) + steer * turnRate * dt;
          ship.vx = Math.cos(curAng) * spd;
          ship.vy = Math.sin(curAng) * spd;
        }

        if (tethering && activePlanet) {
          orbitCharge = Math.min(1, orbitCharge + dt * (1.1 + grpLvl * 0.14));
          const dx = activePlanet.x - ship.x;
          const dy = activePlanet.y - ship.y;
          const dist = Math.hypot(dx, dy) || 1;
          const pull = (spd * spd) / Math.max(46, dist);
          ship.vx += (dx / dist) * pull * dt;
          ship.vy += (dy / dist) * pull * dt;
          const ns = Math.hypot(ship.vx, ship.vy) || 1;
          ship.vx = (ship.vx / ns) * spd;
          ship.vy = (ship.vy / ns) * spd;
        } else if (boostTimer <= 0) {
          spd += (baseCruise - spd) * 2.3 * dt;
          const cur = Math.hypot(ship.vx, ship.vy) || 1;
          ship.vx = (ship.vx / cur) * spd;
          ship.vy = (ship.vy / cur) * spd;
        }

        ship.x += ship.vx * dt;
        ship.y += ship.vy * dt;
        ship.angle = Math.atan2(ship.vy, ship.vx);

        // ANTI-CAMPING SYSTEM:
        // 1) Advancing Red Collapse Wall sweeps behind the ship (cannot loop infinitely in place!)
        const minWallSpeed = baseCruise * 0.76;
        wallX = Math.max(ship.x - 420, wallX + minWallSpeed * dt);
        if (ship.x <= wallX + 12) {
          playSound('boom');
          showGameOver('CONSUMED BY COLLAPSE WALL (KEEP MOVING!)');
          return;
        }

        // 2) Stagnation Detector spawns Hunter Interceptor Drones if orbiting in place too long
        if (ship.x - lastCheckX > 140) {
          lastCheckX = ship.x;
          campTimer = 0;
        } else {
          campTimer += dt;
          if (campTimer > 2.8) {
            campTimer = 1.4;
            drones.push({
              x: ship.x + 360,
              y: ship.y + (Math.random() - 0.5) * 140,
              vx: -140,
              vy: 0,
              r: 13,
              hp: 1
            });
            addPopup(ship.x, ship.y - 26, '⚠ HUNTER DRONE INBOUND', '#f43f5e');
          }
        }

        // Engine Exhaust Trail
        const spec = getShipSpec();
        trail.push({
          x: ship.x - Math.cos(ship.angle) * 14,
          y: ship.y - Math.sin(ship.angle) * 14,
          life: 0.42,
          color: boostTimer > 0 || orbitCharge > 0.65 ? '#facc15' : spec.glow
        });
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= dt;
          if (trail[i].life <= 0) trail.splice(i, 1);
        }

        // Distance Score
        score += Math.max(0, ship.vx * dt * 0.14);
        if (score > highScore) highScore = Math.floor(score);
        if (score > (activeProfile.bestDist || 0)) activeProfile.bestDist = Math.floor(score);

        while (nextSpawnX < ship.x + 1150) spawnSegment();

        // Update Laser Beams
        for (let i = laserBeams.length - 1; i >= 0; i--) {
          const b = laserBeams[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.life -= dt;
          if (b.life <= 0) {
            laserBeams.splice(i, 1);
            continue;
          }

          let hit = false;
          for (let j = asteroids.length - 1; j >= 0; j--) {
            const a = asteroids[j];
            if (Math.hypot(b.x - a.x, b.y - a.y) < a.r + 6) {
              a.hp -= 1;
              hit = true;
              spawnBurst(b.x, b.y, '#38bdf8', 8, 0.9);
              if (a.hp <= 0) {
                asteroids.splice(j, 1);
                score += 60;
                activeProfile.crystals += 2;
                runCrystals += 2;
                addPopup(a.x, a.y, '+60 // +2 💎', '#38bdf8');
                spawnBurst(a.x, a.y, '#94a3b8', 18, 1.3);
                playSound('boom');
              }
              break;
            }
          }

          if (!hit) {
            for (let j = drones.length - 1; j >= 0; j--) {
              const d = drones[j];
              if (Math.hypot(b.x - d.x, b.y - d.y) < d.r + 8) {
                drones.splice(j, 1);
                hit = true;
                score += 85;
                activeProfile.crystals += 3;
                runCrystals += 3;
                addPopup(d.x, d.y, 'DRONE DESTROYED +3 💎', '#f43f5e');
                spawnBurst(d.x, d.y, '#f43f5e', 18, 1.3);
                playSound('boom');
                break;
              }
            }
          }

          if (hit) laserBeams.splice(i, 1);
        }

        // Cosmic Warp Gates
        for (const g of gates) {
          g.pulse += dt * 4;
          if (!g.passed && Math.hypot(ship.x - g.x, ship.y - g.y) < g.r + 14) {
            g.passed = true;
            gatesCleared += 1;
            score += 150;
            activeProfile.crystals += 3;
            runCrystals += 3;
            shield = Math.min(100, shield + 12);
            boostTimer = 0.4;
            ship.vx *= 1.15;
            ship.vy *= 1.15;
            addPopup(g.x, g.y - 20, 'WARP GATE +150', '#34d399');
            spawnBurst(g.x, g.y, '#34d399', 20, 1.3);
            playSound('gate');
            persistActiveSlot();
          }
        }

        // Collectible Crystals
        for (const c of crystals) {
          c.bob += dt * 4;
          if (!c.collected && Math.hypot(ship.x - c.x, ship.y - c.y) < c.r + 18) {
            c.collected = true;
            activeProfile.crystals += 1;
            runCrystals += 1;
            score += 25;
            addPopup(c.x, c.y - 12, '+1 💎', '#facc15');
            spawnBurst(c.x, c.y, '#facc15', 10, 0.9);
            playSound('crystal');
          }
        }

        // Asteroids
        for (let i = asteroids.length - 1; i >= 0; i--) {
          const a = asteroids[i];
          a.y += a.vy * dt;
          a.rot += a.vRot * dt;
          if (Math.abs(a.y) > 215) a.vy = -a.vy;
          if (Math.hypot(ship.x - a.x, ship.y - a.y) < a.r + 11) {
            asteroids.splice(i, 1);
            shield -= 45;
            shakeTimer = 0.25;
            spawnBurst(ship.x, ship.y, '#f43f5e', 20, 1.4);
            playSound('boom');
            if (shield <= 0) {
              showGameOver('HULL SHATTERED BY ASTEROID');
              return;
            }
          }
        }

        // Pursuing Hunter Drones
        for (let i = drones.length - 1; i >= 0; i--) {
          const d = drones[i];
          const toShipY = ship.y - d.y;
          d.y += Math.sign(toShipY) * Math.min(Math.abs(toShipY), 95 * dt);
          d.x += d.vx * dt;
          if (Math.hypot(ship.x - d.x, ship.y - d.y) < d.r + 11) {
            drones.splice(i, 1);
            shield -= 50;
            shakeTimer = 0.28;
            spawnBurst(ship.x, ship.y, '#f43f5e', 22, 1.4);
            playSound('boom');
            if (shield <= 0) {
              showGameOver('INTERCEPTED BY HUNTER DRONE');
              return;
            }
          }
        }

        // Planet Core Impact
        for (const p of planets) {
          p.rot += dt * 0.4;
          if (Math.hypot(ship.x - p.x, ship.y - p.y) < p.r + 9) {
            playSound('boom');
            showGameOver('CRASHED INTO GRAVITY WELL');
            return;
          }
        }

        // Sector Perimeter Bounds
        if (Math.abs(ship.y) > 255) {
          playSound('boom');
          showGameOver('BREACHED SECTOR PLASMA FENCE');
          return;
        }

        // Particles & Popups
        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.life -= dt;
          if (pt.life <= 0) particles.splice(i, 1);
        }
        for (let i = popups.length - 1; i >= 0; i--) {
          const pp = popups[i];
          pp.y -= 34 * dt;
          pp.life -= dt;
          if (pp.life <= 0) popups.splice(i, 1);
        }
      }

      // =========================================================================
      // 8. HIGH-DEFINITION COSMIC RENDERER
      // =========================================================================
      function render() {
        const w = canvas.clientWidth || 800;
        const h = canvas.clientHeight || 480;
        ctx.clearRect(0, 0, w, h);

        // Deep Space Gradient
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#030714');
        sky.addColorStop(0.5, '#091128');
        sky.addColorStop(1, '#040816');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        const camX = ship.x - w * 0.28;
        const camY = -h * 0.5;

        // Multi-Layer Parallax Stars & Nebula Clouds
        for (let i = 0; i < 70; i++) {
          const layer = (i % 3) + 1;
          const sx = ((i * 233 - camX * (0.08 * layer)) % w + w) % w;
          const sy = (i * 137) % h;
          ctx.fillStyle = layer === 3 ? 'rgba(125,211,252,0.75)' : 'rgba(255,255,255,0.4)';
          ctx.fillRect(sx, sy, layer * 0.9, layer * 0.9);
        }

        ctx.save();
        if (shakeTimer > 0) {
          ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
        }
        ctx.translate(-camX, -camY);

        // Top & Bottom Sector Laser Fences
        ctx.fillStyle = 'rgba(244, 63, 94, 0.1)';
        ctx.fillRect(camX, -650, w, 395);
        ctx.fillRect(camX, 255, w, 395);
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(camX, -255); ctx.lineTo(camX + w, -255);
        ctx.moveTo(camX, 255); ctx.lineTo(camX + w, 255);
        ctx.stroke();

        // Anti-Camping Advancing Collapse Wall
        const wallGrad = ctx.createLinearGradient(wallX - 180, 0, wallX + 18, 0);
        wallGrad.addColorStop(0, 'rgba(244, 63, 94, 0.05)');
        wallGrad.addColorStop(0.85, 'rgba(244, 63, 94, 0.45)');
        wallGrad.addColorStop(1, '#fb7185');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(wallX - 180, -255, 198, 510);

        // Gravity Grapple Tractor Beam
        if (tethering && activePlanet) {
          ctx.save();
          ctx.strokeStyle = orbitCharge > 0.7 ? '#facc15' : '#38bdf8';
          ctx.shadowColor = orbitCharge > 0.7 ? '#facc15' : '#38bdf8';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 2.5 + orbitCharge * 3.5;
          ctx.beginPath();
          ctx.moveTo(ship.x, ship.y);
          ctx.lineTo(activePlanet.x, activePlanet.y);
          ctx.stroke();
          ctx.restore();
        }

        // Cosmic Warp Boost Gates
        for (const g of gates) {
          ctx.save();
          const col = g.passed ? '#34d399' : '#facc15';
          ctx.strokeStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = 14;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r + Math.sin(g.pulse) * 2.5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.setLineDash([6, 6]);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r * 0.65, -g.pulse, -g.pulse + Math.PI * 1.5);
          ctx.stroke();
          ctx.restore();
        }

        // Ringed Exoplanets & Gravity Fields
        const maxRange = 260 + (activeProfile.upgrades.grapple - 1) * 28;
        for (const p of planets) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.arc(p.x, p.y, maxRange, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.save();
          ctx.shadowColor = p.core;
          ctx.shadowBlur = 22;
          const pGrad = ctx.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.35, 3, p.x, p.y, p.r);
          pGrad.addColorStop(0, p.rim);
          pGrad.addColorStop(0.55, p.core);
          pGrad.addColorStop(1, '#090d1f');
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();

          if (p.ringed) {
            ctx.translate(p.x, p.y);
            ctx.rotate(-0.35);
            ctx.strokeStyle = p.ring;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 1.75, p.r * 0.42, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Collectible Cosmic Crystals
        for (const c of crystals) {
          if (c.collected) continue;
          const cy = c.y + Math.sin(c.bob) * 4;
          ctx.save();
          ctx.translate(c.x, cy);
          ctx.shadowColor = '#facc15';
          ctx.shadowBlur = 12;
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(7, 0);
          ctx.lineTo(0, 10);
          ctx.lineTo(-7, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Jagged Rotating Asteroids
        for (const a of asteroids) {
          ctx.save();
          ctx.translate(a.x, a.y);
          ctx.rotate(a.rot);
          ctx.fillStyle = '#475569';
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let v = 0; v < a.verts.length; v++) {
            const ang = (v / a.verts.length) * Math.PI * 2;
            const rad = a.r * a.verts[v];
            if (v === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Pursuing Hunter Drones
        for (const d of drones) {
          ctx.save();
          ctx.translate(d.x, d.y);
          ctx.shadowColor = '#f43f5e';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.moveTo(-14, 0);
          ctx.lineTo(10, -10);
          ctx.lineTo(5, 0);
          ctx.lineTo(10, 10);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Twin Pulse Laser Beams
        for (const b of laserBeams) {
          ctx.save();
          ctx.strokeStyle = '#38bdf8';
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 12;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y);
          ctx.lineTo(b.x - b.vx * 0.03, b.y - b.vy * 0.03);
          ctx.stroke();
          ctx.restore();
        }

        // Engine Plasma Trail
        for (const tr of trail) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, tr.life * 1.8);
          ctx.fillStyle = tr.color;
          ctx.beginPath();
          ctx.arc(tr.x, tr.y, tr.life * 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Detailed Starfighter Spaceship
        const spec = getShipSpec();
        ctx.save();
        ctx.translate(ship.x, ship.y);
        ctx.rotate(ship.angle);
        ctx.scale(1, 1 - Math.abs(ship.bank) * 0.18);
        ctx.shadowColor = spec.glow;
        ctx.shadowBlur = 18;

        // Swept Wings
        ctx.fillStyle = spec.wing;
        ctx.beginPath();
        ctx.moveTo(4, 0);
        ctx.lineTo(-15, -16);
        ctx.lineTo(-10, -5);
        ctx.lineTo(-10, 5);
        ctx.lineTo(-15, 16);
        ctx.closePath();
        ctx.fill();

        // Main Fuselage
        ctx.fillStyle = spec.hull;
        ctx.beginPath();
        ctx.moveTo(19, 0);
        ctx.lineTo(-8, -7);
        ctx.lineTo(-13, -4);
        ctx.lineTo(-13, 4);
        ctx.lineTo(-8, 7);
        ctx.closePath();
        ctx.fill();

        // Cockpit Canopy
        ctx.fillStyle = spec.glow;
        ctx.beginPath();
        ctx.ellipse(3, 0, 6, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Thruster Core Flare
        ctx.fillStyle = boostTimer > 0 ? '#fef08a' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(-14, 0, boostTimer > 0 ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Particles & Floating Popups
        for (const pt of particles) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, pt.life * 1.5);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.textAlign = 'center';
        for (const pp of popups) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, pp.life);
          ctx.fillStyle = pp.color;
          ctx.font = '900 12px Orbitron, sans-serif';
          ctx.fillText(pp.text, pp.x, pp.y);
          ctx.restore();
        }

        ctx.restore();

        // Update Cockpit HUD DOM
        if (state === 'PLAYING') {
          hudStats.innerHTML = `
            <div>
              <div style="font-size:9px;color:#7dd3fc;letter-spacing:0.14em;">DISTANCE</div>
              <div style="font-size:18px;font-weight:900;">${Math.floor(score)}m</div>
            </div>
            <div>
              <div style="font-size:9px;color:#94a3b8;letter-spacing:0.14em;">BEST</div>
              <div style="font-size:15px;font-weight:900;color:#34d399;">${highScore}m</div>
            </div>
            <div>
              <div style="font-size:9px;color:#94a3b8;letter-spacing:0.14em;">CRYSTALS</div>
              <div style="font-size:15px;font-weight:900;color:#facc15;">💎 ${activeProfile.crystals}</div>
            </div>
            <div>
              <div style="font-size:9px;color:#94a3b8;letter-spacing:0.14em;">TIME</div>
              <div style="font-size:13px;font-weight:800;color:#cbd5e1;">${formatTime(totalPlaytime)}</div>
            </div>
          `;

          dockLeft.innerHTML = `
            <div>
              <div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">SHIELD</div>
              <div style="width:76px;height:6px;background:#1e293b;border-radius:4px;overflow:hidden;">
                <div style="width:${Math.max(0, shield)}%;height:100%;background:${shield > 40 ? '#34d399' : '#f43f5e'};"></div>
              </div>
            </div>
            <div>
              <div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">CANNONS</div>
              <div style="width:76px;height:6px;background:#1e293b;border-radius:4px;overflow:hidden;">
                <div style="width:${Math.round(weaponEnergy)}%;height:100%;background:#38bdf8;"></div>
              </div>
            </div>
            <div>
              <div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">SLINGSHOT</div>
              <div style="width:76px;height:6px;background:#1e293b;border-radius:4px;overflow:hidden;">
                <div style="width:${Math.round(orbitCharge * 100)}%;height:100%;background:${orbitCharge > 0.7 ? '#facc15' : '#a855f7'};"></div>
              </div>
            </div>
          `;
        }
      }

      // =========================================================================
      // 9. RESIZE, INPUTS, MAIN LOOP & CLEANUP
      // =========================================================================
      function resize() {
        const w = Math.max(280, root.clientWidth || 800);
        const h = Math.max(240, root.clientHeight || 480);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (ro) ro.observe(root);
      window.addEventListener('resize', resize);
      resize();

      function toggleFullscreen() {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      }

      function onFullscreenChange() {
        setTimeout(resize, 50);
      }

      function onPointerDown(e) {
        if (e.target !== canvas) return;
        e.preventDefault();
        ensureAudio();
        if (e.button === 2) fireCannonsAndDash();
        else engageGrapple();
      }

      function onPointerUp(e) {
        if (e.button !== 2) releaseGrapple();
      }

      function onContextMenu(e) {
        if (e.target === canvas) e.preventDefault();
      }

      function onKeyDown(e) {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(e.code)) e.preventDefault();
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          if (!keys.grapple) {
            keys.grapple = true;
            engageGrapple();
          }
        }
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
          keys.fire = true;
          fireCannonsAndDash();
        }
        if (e.code === 'KeyR' && (state === 'PLAYING' || state === 'GAMEOVER')) {
          resetRun();
          state = 'PLAYING';
          overlay.style.display = 'none';
          hudTop.style.display = 'flex';
          hudBottom.style.display = 'flex';
        }
        if (e.code === 'KeyM') {
          muted = !muted;
          muteBtn.textContent = muted ? '🔇 MUTE' : '🔊 SFX';
        }
        if (e.code === 'KeyF') toggleFullscreen();
      }

      function onKeyUp(e) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          keys.grapple = false;
          releaseGrapple();
        }
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
          keys.fire = false;
        }
      }

      hangarBtn.onclick = () => {
        persistActiveSlot();
        showBriefingAndHangar();
      };
      muteBtn.onclick = () => {
        muted = !muted;
        muteBtn.textContent = muted ? '🔇 MUTE' : '🔊 SFX';
      };
      restartBtn.onclick = () => {
        resetRun();
        state = 'PLAYING';
        overlay.style.display = 'none';
        hudTop.style.display = 'flex';
        hudBottom.style.display = 'flex';
      };
      fullBtn.onclick = toggleFullscreen;

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('contextmenu', onContextMenu);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('keydown', onKeyDown, { passive: false });
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('beforeunload', persistActiveSlot);
      document.addEventListener('fullscreenchange', onFullscreenChange);

      let last = performance.now();
      let raf = 0;

      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        if (state === 'LOADING') {
          loadProgress = Math.min(100, loadProgress + dt * 115);
          const pct = Math.floor(loadProgress);
          const bar = overlay.querySelector('#od-load-bar');
          const txt = overlay.querySelector('#od-load-pct');
          const msg = overlay.querySelector('#od-load-msg');
          if (bar) bar.style.width = `${pct}%`;
          if (txt) txt.textContent = `${pct}%`;
          if (msg) {
            if (pct < 45) msg.textContent = 'CALIBRATING GRAVITY BEAMS...';
            else if (pct < 85) msg.textContent = 'CHARGING STARFIGHTER CANNONS...';
            else msg.textContent = 'FLIGHT DECK ONLINE';
          }
          if (loadProgress >= 100) {
            showSlotManager();
          }
        } else if (state === 'PLAYING') {
          update(dt);
        }

        render();
        raf = requestAnimationFrame(loop);
      }

      showLoadingScreen();
      raf = requestAnimationFrame(loop);

      return () => {
        persistActiveSlot();
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('beforeunload', persistActiveSlot);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('contextmenu', onContextMenu);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
        container.style.position = prevPos;
      };
    }
  });
})();
