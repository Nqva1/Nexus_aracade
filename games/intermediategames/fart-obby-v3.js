(function () {
  'use strict';

  // ============================================================================
  // 1. 512x512 PROCEDURAL GAME ARTWORK ICON GENERATOR (3RD-PERSON OVER-SHOULDER)
  // ============================================================================
  function createGameIcon() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Vibrant Roblox Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, '#0369a1');
    sky.addColorStop(0.5, '#38bdf8');
    sky.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 512);

    // Sunburst Rays
    ctx.save();
    ctx.translate(415, 92);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.fillStyle = 'rgba(254, 249, 195, 0.16)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-22, -260);
      ctx.lineTo(22, -260);
      ctx.closePath();
      ctx.fill();
    }
    const sun = ctx.createRadialGradient(0, 0, 8, 0, 0, 110);
    sun.addColorStop(0, '#fef9c3');
    sun.addColorStop(0.45, 'rgba(253, 224, 71, 0.65)');
    sun.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Fluffy Blocky Clouds
    function drawCloud(cx, cy, s) {
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath();
      ctx.roundRect(cx - 50 * s, cy - 16 * s, 100 * s, 32 * s, 14 * s);
      ctx.roundRect(cx - 28 * s, cy - 32 * s, 56 * s, 36 * s, 14 * s);
      ctx.fill();
    }
    drawCloud(110, 125, 1.0);
    drawCloud(335, 175, 0.8);

    // Floating Island 1 (Bottom Left)
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.moveTo(28, 376);
    ctx.lineTo(214, 376);
    ctx.lineTo(172, 474);
    ctx.lineTo(70, 474);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(20, 348, 202, 34, 10);
    ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.roundRect(20, 344, 202, 24, 10);
    ctx.fill();

    // Floating Island 2 (Top Right)
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.moveTo(304, 246);
    ctx.lineTo(480, 246);
    ctx.lineTo(440, 338);
    ctx.lineTo(344, 338);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(296, 220, 192, 32, 10);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.roundRect(296, 216, 192, 22, 10);
    ctx.fill();

    // Checkpoint Flag on Island 2
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(434, 146, 8, 74);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(442, 148);
    ctx.lineTo(486, 165);
    ctx.lineTo(442, 182);
    ctx.closePath();
    ctx.fill();

    // Green Fart Gas Cloud Jet from Character Rear
    const gas = ctx.createRadialGradient(84, 305, 6, 75, 305, 65);
    gas.addColorStop(0, '#ecfccb');
    gas.addColorStop(0.5, '#84cc16');
    gas.addColorStop(1, 'rgba(132, 204, 22, 0)');
    ctx.fillStyle = gas;
    [[96, 308, 28], [72, 296, 25], [68, 320, 24], [46, 305, 20]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Blocky 3D Roblox Obbier Character (Viewed from Behind)
    ctx.save();
    ctx.translate(126, 296);
    ctx.rotate(0.24);
    // Blue Jeans Legs
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.roundRect(-18, 8, 16, 36, 5);
    ctx.roundRect(2, 8, 16, 36, 5);
    ctx.fill();
    // Green Torso + Backpack
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.roundRect(-20, -28, 40, 38, 7);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(-14, -22, 28, 24, 6);
    ctx.fill();
    // Yellow Head + Cap
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.roundRect(-14, -54, 28, 26, 8);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.roundRect(-16, -58, 32, 11, 5);
    ctx.fill();
    ctx.restore();

    // Toilet Paper Grapple Arc + Target Ring
    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(132, 296);
    ctx.quadraticCurveTo(240, 175, 372, 222);
    ctx.stroke();

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 14]);
    ctx.beginPath();
    ctx.moveTo(132, 296);
    ctx.quadraticCurveTo(240, 175, 372, 222);
    ctx.stroke();
    ctx.restore();

    // Glowing Landing Target Ring on Island 2
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(372, 224, 28, 11, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Toilet Paper Roll Hook
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(372, 214, 17, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.ellipse(372, 214, 6, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Title Header Badge
    ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
    ctx.beginPath();
    ctx.roundRect(42, 24, 428, 62, 18);
    ctx.fill();
    ctx.strokeStyle = '#a3e635';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#bef264';
    ctx.font = '900 35px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FART OBBY 3D', 256, 56);

    return c.toDataURL('image/png');
  }

  // ============================================================================
  // 2. ARCADE HUB REGISTRATION
  // ============================================================================
  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'fart-obby',
    title: 'Fart Obby',
    description: '3rd-person over-shoulder Roblox-style sky obby: see your character charge, lean forward, and blast a physical fart jet from behind while aiming your toilet-paper hook across floating islands.',
    category: '3D',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #0284c7 0%, #22c55e 52%, #a3e635 100%)',
    controls: [
      'Mouse Move (Click Screen to Lock) or Drag — Smooth Over-Shoulder Camera Aim',
      'Arrow Keys / WASD — Fine-Tune Launch Yaw & Pitch Angle',
      'Hold Left Click or Spacebar — Squat & Charge Fart Jet (Shows Live Trajectory & Landing Ring)',
      'Release Click / Spacebar — Physical Fart Blast & Launch Toilet Paper Roll',
      'Click PULL Button / E / Spacebar — Reel Character Across Toilet Paper Zipline',
      'R Key — Respawn at Current Island Checkpoint | C Key — Toggle Camera Distance'
    ],
    start: function (container) {
      const GAME_ID = 'fart-obby';
      const HS_KEY = GAME_ID + '_highscore';
      const PT_KEY = GAME_ID + '_playtime';
      const SLOTS_KEY = GAME_ID + '_slots';

      // ========================================================================
      // 3. PROCEDURAL WEB AUDIO SYNTHESIZER (MULTI-LAYERED FART, ZIP, CHIMES)
      // ========================================================================
      let audioCtx = null;
      let muted = false;

      function ensureAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function playSound(type, param) {
        if (muted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;

        if (type === 'charge_tick') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          const freq = 140 + (param || 0.5) * 260;
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.15, now + 0.055);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.065);
        } else if (type === 'fart_launch') {
          const pwr = Math.max(0.25, param || 0.8);
          const osc1 = audioCtx.createOscillator();
          const osc2 = audioCtx.createOscillator();
          const sub = audioCtx.createOscillator();
          const lfo = audioCtx.createOscillator();
          const lfoGain = audioCtx.createGain();
          const filter = audioCtx.createBiquadFilter();
          const gain = audioCtx.createGain();

          const dur = 0.36 + pwr * 0.28;
          osc1.type = 'sawtooth';
          osc1.frequency.setValueAtTime(165 + pwr * 35, now);
          osc1.frequency.exponentialRampToValueAtTime(44, now + dur);

          osc2.type = 'square';
          osc2.frequency.setValueAtTime(82 + pwr * 18, now);
          osc2.frequency.exponentialRampToValueAtTime(28, now + dur);

          sub.type = 'triangle';
          sub.frequency.setValueAtTime(64, now);
          sub.frequency.exponentialRampToValueAtTime(26, now + dur);

          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(44, now);
          lfo.frequency.linearRampToValueAtTime(15, now + dur);
          lfoGain.gain.setValueAtTime(38, now);

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(320, now);
          filter.Q.setValueAtTime(2.4, now);

          lfo.connect(lfoGain);
          lfoGain.connect(osc1.frequency);
          lfoGain.connect(osc2.frequency);
          osc1.connect(filter);
          osc2.connect(filter);
          sub.connect(gain);
          filter.connect(gain);
          gain.connect(audioCtx.destination);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.26 + pwr * 0.1, now + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.03);

          osc1.start(now);
          osc2.start(now);
          sub.start(now);
          lfo.start(now);
          osc1.stop(now + dur + 0.04);
          osc2.stop(now + dur + 0.04);
          sub.stop(now + dur + 0.04);
          lfo.stop(now + dur + 0.04);
        } else if (type === 'hook_land') {
          [440, 659.25, 880, 1174.66].forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + idx * 0.04);
            gain.gain.setValueAtTime(0.16, now + idx * 0.04);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.18);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + idx * 0.04);
            osc.stop(now + idx * 0.04 + 0.19);
          });
        } else if (type === 'pull_zip') {
          const osc = audioCtx.createOscillator();
          const overtone = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(840, now + 0.64);
          overtone.type = 'triangle';
          overtone.frequency.setValueAtTime(440, now);
          overtone.frequency.exponentialRampToValueAtTime(1260, now + 0.64);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
          osc.connect(gain);
          overtone.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          overtone.start(now);
          osc.stop(now + 0.7);
          overtone.stop(now + 0.7);
        } else if (type === 'checkpoint') {
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + idx * 0.06);
            gain.gain.setValueAtTime(0.16, now + idx * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.3);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + idx * 0.06);
            osc.stop(now + idx * 0.06 + 0.32);
          });
        } else if (type === 'miss') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.linearRampToValueAtTime(75, now + 0.42);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.45);
        }
      }

      // ========================================================================
      // 4. PERSISTENT STORAGE & 3-SLOT SAVE SYSTEM
      // ========================================================================
      let bestIslandReached = parseInt(localStorage.getItem(HS_KEY) || '1', 10) || 1;
      let totalPlaytimeSec = parseFloat(localStorage.getItem(PT_KEY) || '0') || 0;

      function loadSlots() {
        try {
          const raw = localStorage.getItem(SLOTS_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          if (Array.isArray(parsed) && parsed.length === 3) return parsed;
        } catch (e) {}
        return [null, null, null];
      }

      function saveSlots(s) {
        try {
          localStorage.setItem(SLOTS_KEY, JSON.stringify(s));
        } catch (e) {}
      }

      let slots = loadSlots();
      let activeSlotIndex = null;

      function defaultSaveData(name) {
        return {
          name: name || 'Obbier',
          islandIndex: 0,
          coins: 0,
          playtime: 0,
          powerUpgrade: 0,
          tpSkin: 'classic',
          outfitId: 'classic_noob',
          unlockedSkins: ['classic'],
          unlockedOutfits: ['classic_noob'],
          updatedAt: Date.now()
        };
      }

      let currentSave = defaultSaveData('Player 1');

      function persistActiveSlot() {
        if (activeSlotIndex !== null && slots[activeSlotIndex]) {
          currentSave.updatedAt = Date.now();
          slots[activeSlotIndex] = Object.assign({}, currentSave);
          saveSlots(slots);
        }
        if (currentSave.islandIndex + 1 > bestIslandReached) {
          bestIslandReached = currentSave.islandIndex + 1;
          localStorage.setItem(HS_KEY, String(bestIslandReached));
        }
        localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytimeSec)));
      }

      function formatTime(sec) {
        const s = Math.floor(sec || 0);
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const rem = s % 60;
        if (h > 0) return h + 'h ' + String(m).padStart(2, '0') + 'm';
        return String(m).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
      }

      // ========================================================================
      // 5. ROBLOX SKY BIOMES, ISLAND GENERATOR & OUTFIT PALETTES
      // ========================================================================
      const OUTFITS = [
        { id: 'classic_noob', label: '🟡 Classic Roblox Noob', cost: 0, skin: '#facc15', shirt: '#2563eb', pants: '#65a30d', pack: '#ef4444', hat: '#2563eb' },
        { id: 'bean_king', label: '🫘 Baked Bean Champion', cost: 12, skin: '#fde047', shirt: '#ea580c', pants: '#78350f', pack: '#facc15', hat: '#9a3412' },
        { id: 'ninja_ob', label: '🥷 Shadow Parkour Ninja', cost: 24, skin: '#fed7aa', shirt: '#1e293b', pants: '#0f172a', pack: '#38bdf8', hat: '#0f172a' },
        { id: 'golden_god', label: '👑 24K Golden Farter', cost: 40, skin: '#fef08a', shirt: '#eab308', pants: '#ca8a04', pack: '#ffffff', hat: '#fef08a' }
      ];

      function getActiveOutfit() {
        const id = currentSave.outfitId || 'classic_noob';
        return OUTFITS.find((o) => o.id === id) || OUTFITS[0];
      }

      const BIOMES = [
        {
          name: 'Baseplate Meadow',
          top: '#22c55e',
          topLight: '#4ade80',
          side: '#15803d',
          dirt: '#78350f',
          dirtDark: '#5c280b',
          skyTop: '#0369a1',
          skyMid: '#38bdf8',
          skyBot: '#e0f2fe',
          sunColor: 'rgba(254, 249, 195, 0.96)'
        },
        {
          name: 'Cotton Candy Obby',
          top: '#ec4899',
          topLight: '#f472b6',
          side: '#be185d',
          dirt: '#701a75',
          dirtDark: '#4a044e',
          skyTop: '#6d28d9',
          skyMid: '#c084fc',
          skyBot: '#fae8ff',
          sunColor: 'rgba(253, 224, 71, 0.92)'
        },
        {
          name: 'Radioactive Bean Lab',
          top: '#84cc16',
          topLight: '#a3e635',
          side: '#4d7c0f',
          dirt: '#365314',
          dirtDark: '#1a2e05',
          skyTop: '#065f46',
          skyMid: '#34d399',
          skyBot: '#d1fae5',
          sunColor: 'rgba(217, 249, 157, 0.95)'
        },
        {
          name: 'Magma Taco Caldera',
          top: '#f97316',
          topLight: '#fb923c',
          side: '#c2410c',
          dirt: '#431407',
          dirtDark: '#270a02',
          skyTop: '#7f1d1d',
          skyMid: '#f87171',
          skyBot: '#fed7aa',
          sunColor: 'rgba(254, 215, 170, 0.95)'
        },
        {
          name: 'Crystal Stratosphere',
          top: '#0ea5e9',
          topLight: '#38bdf8',
          side: '#0369a1',
          dirt: '#1e1b4b',
          dirtDark: '#0f172a',
          skyTop: '#0f172a',
          skyMid: '#0284c7',
          skyBot: '#bae6fd',
          sunColor: 'rgba(224, 242, 254, 0.96)'
        }
      ];

      const islands = [];
      function seededRand(seed) {
        const x = Math.sin(seed * 9999.13) * 10000;
        return x - Math.floor(x);
      }

      function ensureIslandsUpTo(targetIndex) {
        while (islands.length <= targetIndex + 10) {
          const i = islands.length;
          if (i === 0) {
            islands.push({
              index: 0,
              baseX: 0,
              x: 0,
              y: 0,
              z: 0,
              radius: 8.6,
              height: 4.2,
              biome: BIOMES[0],
              moveAmpX: 0,
              moveSpeed: 0,
              phase: 0,
              hasCoin: false,
              coinCollected: false,
              props: [
                { type: 'tree', ox: -4.6, oz: -2.4, scale: 1.15 },
                { type: 'tree', ox: 4.8, oz: 2.3, scale: 0.95 },
                { type: 'sign', ox: -3.2, oz: 3.6, scale: 1.0 }
              ]
            });
          } else {
            const prev = islands[i - 1];
            const r1 = seededRand(i * 5 + 1);
            const r2 = seededRand(i * 5 + 2);
            const r3 = seededRand(i * 5 + 3);
            const r4 = seededRand(i * 5 + 4);

            const difficulty = Math.min(1, i / 42);
            const dist = 18.0 + r1 * (10.5 + difficulty * 9.5);
            const angle = (r2 - 0.5) * (0.85 + difficulty * 0.35);
            const dy = (r3 - 0.38) * 6.0;

            const radius = Math.max(4.1, 7.3 - difficulty * 2.4 + (r1 - 0.5) * 1.2);
            const biome = BIOMES[Math.floor(i / 5) % BIOMES.length];
            const isMoving = i >= 4 && i % 3 === 0;

            const props = [];
            if (r4 > 0.28) {
              const pa = r2 * Math.PI * 2;
              const pr = radius * 0.64;
              props.push({
                type: r4 > 0.62 ? 'tree' : 'crystal',
                ox: Math.cos(pa) * pr,
                oz: Math.sin(pa) * pr,
                scale: 0.82 + r3 * 0.45
              });
            }

            islands.push({
              index: i,
              baseX: prev.baseX + Math.sin(angle) * dist,
              x: prev.baseX + Math.sin(angle) * dist,
              y: Math.max(-14, prev.y + dy),
              z: prev.z + Math.cos(angle) * dist,
              radius: radius,
              height: 3.3 + r2 * 2.3,
              biome: biome,
              moveAmpX: isMoving ? 2.4 + difficulty * 3.4 : 0,
              moveSpeed: isMoving ? 1.05 + r3 * 0.8 : 0,
              phase: r2 * Math.PI * 2,
              hasCoin: true,
              coinCollected: false,
              props: props
            });
          }
        }
      }

      ensureIslandsUpTo(20);

      // Volumetric Sky Clouds & Distant Floating Pillars
      const skyClouds = [];
      for (let c = 0; c < 34; c++) {
        skyClouds.push({
          x: (seededRand(c * 7 + 1) - 0.5) * 280,
          y: 11 + seededRand(c * 7 + 2) * 38,
          z: -25 + seededRand(c * 7 + 3) * 340,
          w: 14 + seededRand(c * 7 + 4) * 20,
          h: 3.6 + seededRand(c * 7 + 5) * 3.2
        });
      }

      const distantPillars = [];
      for (let p = 0; p < 16; p++) {
        const side = p % 2 === 0 ? -1 : 1;
        distantPillars.push({
          x: side * (45 + seededRand(p * 11 + 1) * 90),
          y: -35 + seededRand(p * 11 + 2) * 30,
          z: 20 + p * 38,
          w: 7 + seededRand(p * 11 + 3) * 8,
          h: 45 + seededRand(p * 11 + 4) * 40
        });
      }

      // ========================================================================
      // 6. DOM CONTAINER & HIGH-CLARITY ROBLOX OBBY HUD
      // ========================================================================
      container.innerHTML = '';
      const root = document.createElement('div');
      root.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;background:#0369a1;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;user-select:none;touch-action:none;';
      container.appendChild(root);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:crosshair;';
      root.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // Top HUD Bar
      const hudTop = document.createElement('div');
      hudTop.style.cssText = 'position:absolute;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;gap:8px;flex-wrap:wrap;z-index:10;';
      root.appendChild(hudTop);

      const statsPill = document.createElement('div');
      statsPill.style.cssText = 'pointer-events:auto;display:flex;align-items:center;gap:14px;background:rgba(15,23,42,0.82);backdrop-filter:blur(8px);color:#f8fafc;padding:9px 16px;border-radius:14px;border:2px solid rgba(255,255,255,0.2);font-size:13px;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,0.3);';
      hudTop.appendChild(statsPill);

      const controlsBar = document.createElement('div');
      controlsBar.style.cssText = 'pointer-events:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;';
      hudTop.appendChild(controlsBar);

      function makeHudBtn(label, bg) {
        const b = document.createElement('button');
        b.textContent = label;
        b.style.cssText = 'background:' + (bg || 'rgba(15,23,42,0.84)') + ';color:#fff;border:2px solid rgba(255,255,255,0.22);border-radius:11px;padding:8px 12px;font-size:12px;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.28);transition:transform 0.1s;';
        b.onmousedown = () => { b.style.transform = 'scale(0.95)'; };
        b.onmouseup = () => { b.style.transform = 'scale(1)'; };
        return b;
      }

      const shopBtn = makeHudBtn('🧻 Shop & Outfits', '#0284c7');
      const savesBtn = makeHudBtn('💾 Slots', '#4f46e5');
      const camBtn = makeHudBtn('🎥 Cam: Over-Shoulder', '#0f766e');
      const restartBtn = makeHudBtn('↻ Respawn (R)', '#d97706');
      const muteBtn = makeHudBtn('🔊 SFX', 'rgba(15,23,42,0.84)');
      const fsBtn = makeHudBtn('⛶ Fullscreen', 'rgba(15,23,42,0.84)');

      controlsBar.appendChild(shopBtn);
      controlsBar.appendChild(savesBtn);
      controlsBar.appendChild(camBtn);
      controlsBar.appendChild(restartBtn);
      controlsBar.appendChild(muteBtn);
      controlsBar.appendChild(fsBtn);

      // Bottom Action Box (Pull Button + Status Pill)
      const actionBox = document.createElement('div');
      actionBox.style.cssText = 'position:absolute;bottom:20px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none;z-index:10;';
      root.appendChild(actionBox);

      const pullBtn = document.createElement('button');
      pullBtn.textContent = '🧻 CLICK TO PULL! (E / SPACE)';
      pullBtn.style.cssText = 'pointer-events:auto;display:none;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;border:3px solid #fef08a;border-radius:18px;padding:15px 32px;font-size:19px;font-weight:900;letter-spacing:0.6px;cursor:pointer;box-shadow:0 0 32px rgba(34,197,94,0.92),0 10px 24px rgba(0,0,0,0.45);animation:pulsePull 0.65s infinite alternate;';
      actionBox.appendChild(pullBtn);

      const statusBanner = document.createElement('div');
      statusBanner.style.cssText = 'background:rgba(15,23,42,0.84);backdrop-filter:blur(6px);color:#bef264;padding:7px 18px;border-radius:999px;font-size:13px;font-weight:800;border:1.5px solid rgba(190,242,100,0.45);text-align:center;box-shadow:0 4px 14px rgba(0,0,0,0.34);';
      statusBanner.textContent = 'Move Mouse to Aim • Hold Click / Space to Charge Fart Jet!';
      actionBox.appendChild(statusBanner);

      const styleTag = document.createElement('style');
      styleTag.textContent = '@keyframes pulsePull { from { transform: scale(1); } to { transform: scale(1.07); } }';
      root.appendChild(styleTag);

      // Modal Overlay (Save Slots & Shop)
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;background:rgba(2,6,23,0.78);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:30;';
      root.appendChild(overlay);

      const modalCard = document.createElement('div');
      modalCard.style.cssText = 'background:#0f172a;color:#f8fafc;border:2px solid #334155;border-radius:20px;max-width:650px;width:100%;max-height:90%;overflow-y:auto;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,0.65);';
      overlay.appendChild(modalCard);

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.json,application/json';
      fileInput.style.display = 'none';
      root.appendChild(fileInput);
      let pendingImportSlot = 0;

      // ========================================================================
      // 7. 3RD-PERSON OVER-SHOULDER CAMERA, CHARACTER RIG & PHYSICS STATE
      // ========================================================================
      let gameState = 'AIMING'; // 'AIMING' | 'CHARGING' | 'HOOK_FLYING' | 'HOOK_LANDED' | 'PULLING'
      let yaw = 0;
      let pitch = 0.24;
      let targetYaw = 0;
      let targetPitch = 0.24;
      let fovKick = 0;
      let screenShake = 0;
      let camZoomMode = 0; // 0 = Over-Shoulder Tactical, 1 = Wide Action View

      let charge = 0; // 0..1
      let chargeDir = 1;
      let lastChargeTick = 0;

      // Player character world coordinates (feet at island.y)
      const player = {
        x: 0,
        y: 0,
        z: 0,
        islandIndex: 0,
        squat: 0,
        leanPitch: 0,
        recoilKick: 0,
        cheekFlutter: 0
      };

      const hook = {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        spin: 0,
        targetIslandIndex: -1,
        localOffsetX: 0,
        localOffsetZ: 0
      };

      const pullAnim = {
        startX: 0,
        startY: 0,
        startZ: 0,
        endX: 0,
        endY: 0,
        endZ: 0,
        t: 0,
        targetIslandIndex: 1
      };

      const particles = [];
      const shockwaves = [];

      function getCharacterRearWorld() {
        const sinY = Math.sin(yaw);
        const cosY = Math.cos(yaw);
        const hipH = 1.18 - player.squat * 0.34;
        const backOffset = 0.34 + player.squat * 0.14;
        return {
          x: player.x - sinY * backOffset,
          y: player.y + hipH,
          z: player.z - cosY * backOffset
        };
      }

      function getCharacterLaunchOrigin() {
        const rear = getCharacterRearWorld();
        const sinY = Math.sin(yaw);
        const cosY = Math.cos(yaw);
        return {
          x: rear.x + sinY * 0.12,
          y: rear.y + 0.06,
          z: rear.z + cosY * 0.12
        };
      }

      function spawnFartJet(origin, dirX, dirY, dirZ, count, speedScale) {
        const spd = speedScale || 5.0;
        for (let i = 0; i < count; i++) {
          const spread = 0.42;
          const vx = (dirX + (Math.random() - 0.5) * spread) * spd * (0.65 + Math.random() * 0.7);
          const vy = (dirY + (Math.random() - 0.5) * spread) * spd * (0.65 + Math.random() * 0.7) + 0.5;
          const vz = (dirZ + (Math.random() - 0.5) * spread) * spd * (0.65 + Math.random() * 0.7);
          const palette = ['#84cc16', '#a3e635', '#bef264', '#65a30d', '#fef08a'];
          particles.push({
            x: origin.x + (Math.random() - 0.5) * 0.22,
            y: origin.y + (Math.random() - 0.5) * 0.18,
            z: origin.z + (Math.random() - 0.5) * 0.22,
            vx: vx,
            vy: vy,
            vz: vz,
            size: 0.28 + Math.random() * 0.52,
            grow: 0.65 + Math.random() * 0.55,
            life: 1.0,
            decay: 0.95 + Math.random() * 0.45,
            color: palette[Math.floor(Math.random() * palette.length)]
          });
        }
      }

      function spawnShockwaveRing(x, y, z, color) {
        shockwaves.push({
          x: x,
          y: y,
          z: z,
          yaw: yaw,
          radius: 0.25,
          maxRadius: 2.35,
          life: 1.0,
          color: color || '#bef264'
        });
      }

      function spawnLandingSparkles(x, y, z, color) {
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const r = 2.6 + Math.random() * 3.8;
          particles.push({
            x: x,
            y: y + 0.18,
            z: z,
            vx: Math.cos(a) * r,
            vy: 2.2 + Math.random() * 3.2,
            vz: Math.sin(a) * r,
            size: 0.22 + Math.random() * 0.22,
            grow: 0.1,
            life: 1.0,
            decay: 1.25,
            color: color || '#fef08a'
          });
        }
      }

      function faceNextIsland() {
        ensureIslandsUpTo(player.islandIndex + 8);
        const cur = islands[player.islandIndex];
        const next = islands[player.islandIndex + 1];
        if (cur && next) {
          const dx = next.x - cur.x;
          const dz = next.z - cur.z;
          targetYaw = Math.atan2(dx, dz);
          yaw = targetYaw;
          targetPitch = 0.24;
          pitch = targetPitch;
        }
      }

      function respawnAtCheckpoint(keepYaw) {
        ensureIslandsUpTo(currentSave.islandIndex + 8);
        player.islandIndex = currentSave.islandIndex;
        const isl = islands[player.islandIndex];
        player.x = isl.x;
        player.y = isl.y;
        player.z = isl.z;
        player.squat = 0;
        player.leanPitch = 0;
        player.recoilKick = 0;
        charge = 0;
        gameState = 'AIMING';
        pullBtn.style.display = 'none';
        statusBanner.style.color = '#bef264';
        statusBanner.textContent = 'Island #' + (player.islandIndex + 1) + ' Checkpoint — Aim & Hold Click / Space!';
        if (!keepYaw) faceNextIsland();
      }

      // ========================================================================
      // 8. SHARED TRAJECTORY PHYSICS (EXACT MATCH BETWEEN PREVIEW & HOOK FLIGHT)
      // ========================================================================
      const GRAVITY = 21.0;

      function getLaunchVelocity(powerRatio) {
        const maxBonus = (currentSave.powerUpgrade || 0) * 3.6;
        const speed = 13.8 + powerRatio * (28.8 + maxBonus);
        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);
        return {
          vx: Math.sin(yaw) * cosP * speed,
          vy: sinP * speed + 3.4,
          vz: Math.cos(yaw) * cosP * speed
        };
      }

      function simulateTrajectory(powerRatio) {
        const origin = getCharacterLaunchOrigin();
        const vel = getLaunchVelocity(powerRatio);

        const points = [];
        let x = origin.x;
        let y = origin.y;
        let z = origin.z;
        let vx = vel.vx;
        let vy = vel.vy;
        let vz = vel.vz;
        const dt = 0.03;
        let hitIsland = null;
        let hitPos = null;

        for (let step = 0; step < 118; step++) {
          points.push({ x, y, z });
          const nx = x + vx * dt;
          const ny = y + vy * dt;
          const nz = z + vz * dt;
          vy -= GRAVITY * dt;

          for (let idx = Math.max(0, player.islandIndex - 1); idx < Math.min(islands.length, player.islandIndex + 9); idx++) {
            if (idx === player.islandIndex) continue;
            const isl = islands[idx];
            const horizDist = Math.hypot(nx - isl.x, nz - isl.z);
            if (horizDist <= isl.radius && y >= isl.y - 0.45 && ny <= isl.y + 0.55) {
              hitIsland = isl;
              hitPos = { x: nx, y: isl.y + 0.08, z: nz };
              points.push(hitPos);
              return { points, hitIsland, hitPos };
            }
          }

          x = nx;
          y = ny;
          z = nz;
          if (y < player.y - 28) break;
        }
        return { points, hitIsland: null, hitPos: points[points.length - 1] };
      }

      // ========================================================================
      // 9. 3-SLOT SAVE MANAGER & UPGRADE / OUTFIT SHOP MODALS
      // ========================================================================
      function openSaveModal() {
        if (document.pointerLockElement === canvas) {
          document.exitPointerLock();
        }
        overlay.style.display = 'flex';
        const slotsHtml = [0, 1, 2].map((idx) => {
          const s = slots[idx];
          const isCurrent = activeSlotIndex === idx && s;
          if (!s) {
            return `
              <div style="background:#1e293b;border:2px dashed #475569;border-radius:14px;padding:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div>
                  <div style="font-weight:800;font-size:15px;color:#94a3b8;">Slot ${idx + 1} — Empty — New Save</div>
                  <div style="font-size:12px;color:#64748b;">Start a fresh 3rd-person Fart Obby climb from Island 1</div>
                </div>
                <div style="display:flex;gap:6px;">
                  <button data-action="create" data-slot="${idx}" style="background:#22c55e;color:#052e16;border:none;border-radius:10px;padding:8px 14px;font-weight:900;cursor:pointer;">+ New Game</button>
                  <button data-action="import" data-slot="${idx}" style="background:#334155;color:#e2e8f0;border:none;border-radius:10px;padding:8px 10px;font-weight:700;cursor:pointer;font-size:12px;">Import JSON</button>
                </div>
              </div>
            `;
          }
          return `
            <div style="background:${isCurrent ? 'rgba(34,197,94,0.14)' : '#1e293b'};border:2px solid ${isCurrent ? '#22c55e' : '#334155'};border-radius:14px;padding:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <div style="font-weight:900;font-size:15px;color:#f8fafc;">
                  Slot ${idx + 1}: ${s.name} ${isCurrent ? '<span style="color:#4ade80;font-size:12px;">(ACTIVE)</span>' : ''}
                </div>
                <div style="font-size:12px;color:#cbd5e1;margin-top:3px;">
                  🏝️ Island <b>#${(s.islandIndex || 0) + 1}</b> &nbsp;•&nbsp; 🪙 <b>${s.coins || 0}</b> Coins &nbsp;•&nbsp; ⏱️ <b>${formatTime(s.playtime || 0)}</b>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button data-action="play" data-slot="${idx}" style="background:#22c55e;color:#052e16;border:none;border-radius:9px;padding:7px 13px;font-weight:900;cursor:pointer;">▶ Play</button>
                <button data-action="export" data-slot="${idx}" style="background:#0284c7;color:#fff;border:none;border-radius:9px;padding:7px 10px;font-weight:700;cursor:pointer;font-size:12px;">Export</button>
                <button data-action="import" data-slot="${idx}" style="background:#475569;color:#fff;border:none;border-radius:9px;padding:7px 10px;font-weight:700;cursor:pointer;font-size:12px;">Import</button>
                <button data-action="reset" data-slot="${idx}" style="background:#d97706;color:#fff;border:none;border-radius:9px;padding:7px 10px;font-weight:700;cursor:pointer;font-size:12px;">Reset</button>
                <button data-action="delete" data-slot="${idx}" style="background:#dc2626;color:#fff;border:none;border-radius:9px;padding:7px 10px;font-weight:700;cursor:pointer;font-size:12px;">Delete</button>
              </div>
            </div>
          `;
        }).join('');

        modalCard.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div>
              <h2 style="margin:0;font-size:24px;font-weight:900;color:#a3e635;">💨 FART OBBY — 3P SKY CLIMB</h2>
              <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Best Island Ever: <b>#${bestIslandReached}</b> &nbsp;•&nbsp; Total Playtime: <b>${formatTime(totalPlaytimeSec)}</b></div>
            </div>
            ${activeSlotIndex !== null ? '<button id="fo-close-modal" style="background:#334155;color:#fff;border:none;border-radius:10px;padding:8px 12px;font-weight:800;cursor:pointer;">Resume ✕</button>' : ''}
          </div>

          <div style="background:rgba(14,165,233,0.14);border:1px solid rgba(56,189,248,0.35);border-radius:12px;padding:12px;margin-bottom:14px;font-size:13px;line-height:1.45;color:#e0f2fe;">
            <b>How to Play (Over-Shoulder 3rd-Person View):</b><br>
            1. <b>Aim Behind Your Character:</b> Move mouse (click canvas for Roblox mouse-look, or drag / use <b>WASD / Arrows</b>) to line up your angle.<br>
            2. <b>Squat & Charge Fart:</b> Hold <b>Left Click</b> or <b>Spacebar</b> — watch your character lean forward, pressurize, and project the <b>Toilet Paper Trajectory & Landing Ring</b>!<br>
            3. <b>Blast & Pull:</b> Release to fire a physical fart jet & TP roll. When it hooks onto an island, click <b>PULL!</b> (or press <b>E / Space</b>) to zipline across!
          </div>

          <div style="font-weight:800;font-size:14px;color:#e2e8f0;margin-bottom:8px;">Save Slots (Auto-Saves at Every Island Checkpoint):</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${slotsHtml}
          </div>
        `;

        const closeBtn = modalCard.querySelector('#fo-close-modal');
        if (closeBtn) {
          closeBtn.onclick = () => {
            overlay.style.display = 'none';
          };
        }

        modalCard.querySelectorAll('button[data-action]').forEach((btn) => {
          btn.onclick = () => {
            const action = btn.getAttribute('data-action');
            const idx = parseInt(btn.getAttribute('data-slot'), 10);

            if (action === 'create') {
              slots[idx] = defaultSaveData('Obbier #' + (idx + 1));
              saveSlots(slots);
              activeSlotIndex = idx;
              currentSave = Object.assign({}, slots[idx]);
              overlay.style.display = 'none';
              respawnAtCheckpoint(false);
            } else if (action === 'play') {
              activeSlotIndex = idx;
              currentSave = Object.assign({}, slots[idx]);
              overlay.style.display = 'none';
              respawnAtCheckpoint(false);
            } else if (action === 'reset') {
              if (window.confirm('Reset Slot ' + (idx + 1) + ' back to Island 1?')) {
                const keepName = slots[idx] ? slots[idx].name : 'Obbier #' + (idx + 1);
                slots[idx] = defaultSaveData(keepName);
                saveSlots(slots);
                if (activeSlotIndex === idx) {
                  currentSave = Object.assign({}, slots[idx]);
                  respawnAtCheckpoint(false);
                }
                openSaveModal();
              }
            } else if (action === 'delete') {
              if (window.confirm('Delete Slot ' + (idx + 1) + ' permanently?')) {
                slots[idx] = null;
                saveSlots(slots);
                if (activeSlotIndex === idx) {
                  activeSlotIndex = null;
                  currentSave = defaultSaveData('Player');
                }
                openSaveModal();
              }
            } else if (action === 'export') {
              const dataStr = JSON.stringify(slots[idx], null, 2);
              const blob = new Blob([dataStr], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'fart-obby-slot-' + (idx + 1) + '.json';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            } else if (action === 'import') {
              pendingImportSlot = idx;
              fileInput.value = '';
              fileInput.click();
            }
          };
        });
      }

      fileInput.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result));
            if (typeof imported === 'object' && imported !== null) {
              const clean = Object.assign(defaultSaveData('Imported Obbier'), imported);
              clean.islandIndex = Math.max(0, parseInt(clean.islandIndex, 10) || 0);
              clean.coins = Math.max(0, parseInt(clean.coins, 10) || 0);
              clean.playtime = Math.max(0, parseFloat(clean.playtime) || 0);
              slots[pendingImportSlot] = clean;
              saveSlots(slots);
              activeSlotIndex = pendingImportSlot;
              currentSave = Object.assign({}, clean);
              openSaveModal();
            }
          } catch (err) {
            window.alert('Invalid JSON save file.');
          }
        };
        reader.readAsText(file);
      };

      function openShopModal() {
        if (document.pointerLockElement === canvas) {
          document.exitPointerLock();
        }
        overlay.style.display = 'flex';
        const powerLvl = currentSave.powerUpgrade || 0;
        const powerCost = (powerLvl + 1) * 5;
        const skins = [
          { id: 'classic', label: '🧻 Classic 2-Ply White', cost: 0 },
          { id: 'golden', label: '👑 Royal Gold Roll', cost: 10 },
          { id: 'rainbow', label: '🌈 Neon Rainbow Roll', cost: 20 }
        ];

        modalCard.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h2 style="margin:0;font-size:22px;font-weight:900;color:#38bdf8;">🧻 FART & OBBY SHOP</h2>
            <button id="fo-close-shop" style="background:#334155;color:#fff;border:none;border-radius:10px;padding:8px 12px;font-weight:800;cursor:pointer;">Back to Obby ✕</button>
          </div>
          <div style="margin-bottom:14px;font-size:14px;color:#fde047;font-weight:800;">Your Balance: 🪙 ${currentSave.coins} Coins</div>

          <div style="background:#1e293b;border:2px solid #334155;border-radius:14px;padding:14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:900;font-size:15px;">💨 Super Bean Pressure (Lv. ${powerLvl}/5)</div>
              <div style="font-size:12px;color:#94a3b8;">Boosts maximum fart blast distance for distant islands</div>
            </div>
            <button id="fo-buy-power" ${powerLvl >= 5 || currentSave.coins < powerCost ? 'disabled' : ''} style="background:${powerLvl >= 5 ? '#475569' : '#22c55e'};color:${powerLvl >= 5 ? '#cbd5e1' : '#052e16'};border:none;border-radius:10px;padding:9px 14px;font-weight:900;cursor:pointer;opacity:${powerLvl >= 5 || currentSave.coins < powerCost ? '0.6' : '1'};">
              ${powerLvl >= 5 ? 'MAXED' : 'Upgrade (' + powerCost + ' 🪙)'}
            </button>
          </div>

          <div style="font-weight:800;font-size:14px;margin-bottom:8px;">Toilet Paper Zipline Skins:</div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
            ${skins.map((sk) => {
              const unlocked = (currentSave.unlockedSkins || ['classic']).includes(sk.id);
              const equipped = currentSave.tpSkin === sk.id;
              return `
                <div style="background:#1e293b;border:2px solid ${equipped ? '#38bdf8' : '#334155'};border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                  <div style="font-weight:800;font-size:14px;">${sk.label}</div>
                  <button data-skin="${sk.id}" data-cost="${sk.cost}" style="background:${equipped ? '#0284c7' : unlocked ? '#334155' : '#eab308'};color:${unlocked ? '#fff' : '#1e293b'};border:none;border-radius:9px;padding:7px 13px;font-weight:900;cursor:pointer;">
                    ${equipped ? 'Equipped' : unlocked ? 'Equip' : 'Unlock (' + sk.cost + ' 🪙)'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>

          <div style="font-weight:800;font-size:14px;margin-bottom:8px;">3rd-Person Character Outfits:</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${OUTFITS.map((of) => {
              const unlocked = (currentSave.unlockedOutfits || ['classic_noob']).includes(of.id);
              const equipped = (currentSave.outfitId || 'classic_noob') === of.id;
              return `
                <div style="background:#1e293b;border:2px solid ${equipped ? '#a3e635' : '#334155'};border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                  <div style="font-weight:800;font-size:14px;">${of.label}</div>
                  <button data-outfit="${of.id}" data-cost="${of.cost}" style="background:${equipped ? '#65a30d' : unlocked ? '#334155' : '#eab308'};color:${unlocked ? '#fff' : '#1e293b'};border:none;border-radius:9px;padding:7px 13px;font-weight:900;cursor:pointer;">
                    ${equipped ? 'Equipped' : unlocked ? 'Equip' : 'Unlock (' + of.cost + ' 🪙)'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        `;

        modalCard.querySelector('#fo-close-shop').onclick = () => {
          overlay.style.display = 'none';
        };

        const buyPowerBtn = modalCard.querySelector('#fo-buy-power');
        if (buyPowerBtn) {
          buyPowerBtn.onclick = () => {
            if (powerLvl < 5 && currentSave.coins >= powerCost) {
              currentSave.coins -= powerCost;
              currentSave.powerUpgrade = powerLvl + 1;
              persistActiveSlot();
              playSound('checkpoint');
              openShopModal();
            }
          };
        }

        modalCard.querySelectorAll('button[data-skin]').forEach((btn) => {
          btn.onclick = () => {
            const id = btn.getAttribute('data-skin');
            const cost = parseInt(btn.getAttribute('data-cost'), 10);
            const unlocked = currentSave.unlockedSkins || ['classic'];
            if (unlocked.includes(id)) {
              currentSave.tpSkin = id;
              persistActiveSlot();
              openShopModal();
            } else if (currentSave.coins >= cost) {
              currentSave.coins -= cost;
              unlocked.push(id);
              currentSave.unlockedSkins = unlocked;
              currentSave.tpSkin = id;
              persistActiveSlot();
              playSound('checkpoint');
              openShopModal();
            }
          };
        });

        modalCard.querySelectorAll('button[data-outfit]').forEach((btn) => {
          btn.onclick = () => {
            const id = btn.getAttribute('data-outfit');
            const cost = parseInt(btn.getAttribute('data-cost'), 10);
            const unlocked = currentSave.unlockedOutfits || ['classic_noob'];
            if (unlocked.includes(id)) {
              currentSave.outfitId = id;
              persistActiveSlot();
              openShopModal();
            } else if (currentSave.coins >= cost) {
              currentSave.coins -= cost;
              unlocked.push(id);
              currentSave.unlockedOutfits = unlocked;
              currentSave.outfitId = id;
              persistActiveSlot();
              playSound('checkpoint');
              openShopModal();
            }
          };
        });
      }

      // ========================================================================
      // 10. GAMEPLAY ACTIONS (CHARGE, PHYSICAL FART BLAST, ZIPLINE PULL)
      // ========================================================================
      function startCharge() {
        if (overlay.style.display !== 'none') return;
        if (gameState === 'AIMING') {
          ensureAudio();
          gameState = 'CHARGING';
          charge = 0.08;
          chargeDir = 1;
          lastChargeTick = performance.now();
          statusBanner.style.color = '#fde047';
          statusBanner.textContent = 'Squatting & Pressurizing... Line Up the GREEN Landing Ring & Release!';
        }
      }

      function releaseFartLaunch() {
        if (gameState !== 'CHARGING') return;
        const origin = getCharacterLaunchOrigin();
        const vel = getLaunchVelocity(charge);

        hook.x = origin.x;
        hook.y = origin.y;
        hook.z = origin.z;
        hook.vx = vel.vx;
        hook.vy = vel.vy;
        hook.vz = vel.vz;
        hook.spin = 0;
        hook.targetIslandIndex = -1;

        gameState = 'HOOK_FLYING';
        screenShake = 0.22 + charge * 0.25;
        player.recoilKick = 0.45 + charge * 0.45;
        player.leanPitch = 0.42;

        playSound('fart_launch', charge);

        // Directional physical fart plume shooting backwards behind the character!
        const rear = getCharacterRearWorld();
        const backDirX = -Math.sin(yaw) * Math.cos(pitch);
        const backDirY = -Math.sin(pitch) * 0.65 + 0.15;
        const backDirZ = -Math.cos(yaw) * Math.cos(pitch);
        spawnFartJet(rear, backDirX, backDirY, backDirZ, Math.round(22 + charge * 26), 5.5 + charge * 6.0);
        spawnShockwaveRing(rear.x, rear.y, rear.z, '#bef264');

        statusBanner.style.color = '#38bdf8';
        statusBanner.textContent = 'Toilet Paper Roll Flying Across the Sky...';
      }

      function triggerPull() {
        if (gameState !== 'HOOK_LANDED') return;
        const targetIsl = islands[hook.targetIslandIndex];
        if (!targetIsl) return;

        playSound('pull_zip');
        gameState = 'PULLING';
        pullBtn.style.display = 'none';
        pullAnim.startX = player.x;
        pullAnim.startY = player.y;
        pullAnim.startZ = player.z;
        pullAnim.endX = targetIsl.x;
        pullAnim.endY = targetIsl.y;
        pullAnim.endZ = targetIsl.z;
        pullAnim.t = 0;
        pullAnim.targetIslandIndex = targetIsl.index;

        // Booster fart burst on zipline take-off
        const rear = getCharacterRearWorld();
        spawnFartJet(rear, -Math.sin(yaw), 0.1, -Math.cos(yaw), 16, 4.5);

        statusBanner.style.color = '#4ade80';
        statusBanner.textContent = 'Reeling Across Toilet Paper Zipline!';
      }

      // ========================================================================
      // 11. NON-INVERTED MOUSE-LOOK, DRAG & KEYBOARD CONTROLS
      // ========================================================================
      const keys = {};
      let isDragging = false;
      let lastPointerX = 0;
      let lastPointerY = 0;

      function applyLookDelta(dx, dy) {
        const sens = 0.0026;
        targetYaw += dx * sens;
        targetPitch = Math.max(-0.55, Math.min(0.86, targetPitch - dy * sens));
      }

      function onKeyDown(e) {
        keys[e.code] = true;
        if (overlay.style.display !== 'none') return;

        if (e.code === 'Space') {
          e.preventDefault();
          if (gameState === 'AIMING') {
            startCharge();
          } else if (gameState === 'HOOK_LANDED') {
            triggerPull();
          }
        } else if (e.code === 'KeyE') {
          if (gameState === 'HOOK_LANDED') {
            triggerPull();
          }
        } else if (e.code === 'KeyR') {
          respawnAtCheckpoint(false);
        } else if (e.code === 'KeyC') {
          camZoomMode = (camZoomMode + 1) % 2;
          camBtn.textContent = camZoomMode === 0 ? '🎥 Cam: Over-Shoulder' : '🎥 Cam: Wide Action';
        }
      }

      function onKeyUp(e) {
        keys[e.code] = false;
        if (e.code === 'Space' && gameState === 'CHARGING') {
          releaseFartLaunch();
        }
      }

      function onPointerDown(e) {
        if (e.target !== canvas) return;
        if (overlay.style.display !== 'none') return;

        if (canvas.requestPointerLock && document.pointerLockElement !== canvas && e.pointerType === 'mouse') {
          try {
            canvas.requestPointerLock();
          } catch (err) {}
        }

        isDragging = true;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        if (gameState === 'AIMING') {
          startCharge();
        }
      }

      function onPointerMove(e) {
        if (overlay.style.display !== 'none') return;
        if (document.pointerLockElement === canvas) {
          applyLookDelta(e.movementX || 0, e.movementY || 0);
        } else if (isDragging) {
          const dx = e.clientX - lastPointerX;
          const dy = e.clientY - lastPointerY;
          lastPointerX = e.clientX;
          lastPointerY = e.clientY;
          applyLookDelta(dx * 1.45, dy * 1.45);
        }
      }

      function onPointerUp() {
        isDragging = false;
        if (gameState === 'CHARGING') {
          releaseFartLaunch();
        }
      }

      function onResize() {
        const w = container.clientWidth || 800;
        const h = container.clientHeight || 500;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function onBeforeUnload() {
        persistActiveSlot();
      }

      pullBtn.onclick = () => triggerPull();
      restartBtn.onclick = () => respawnAtCheckpoint(false);
      camBtn.onclick = () => {
        camZoomMode = (camZoomMode + 1) % 2;
        camBtn.textContent = camZoomMode === 0 ? '🎥 Cam: Over-Shoulder' : '🎥 Cam: Wide Action';
      };
      savesBtn.onclick = () => {
        persistActiveSlot();
        openSaveModal();
      };
      shopBtn.onclick = () => openShopModal();
      muteBtn.onclick = () => {
        muted = !muted;
        muteBtn.textContent = muted ? '🔇 Muted' : '🔊 SFX';
      };
      fsBtn.onclick = () => {
        if (!document.fullscreenElement) {
          root.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      };

      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      canvas.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('resize', onResize);
      document.addEventListener('fullscreenchange', onResize);
      window.addEventListener('beforeunload', onBeforeUnload);

      onResize();

      if (slots[0]) {
        activeSlotIndex = 0;
        currentSave = Object.assign({}, slots[0]);
      }
      respawnAtCheckpoint(false);
      openSaveModal();

      // ========================================================================
      // 12. 3D CAMERA RIG & FULL-BODY ARTICULATED CHARACTER RENDERER
      // ========================================================================
      function getThirdPersonCamera() {
        const sinY = Math.sin(yaw);
        const cosY = Math.cos(yaw);
        const rightX = cosY;
        const rightZ = -sinY;

        const distBack = camZoomMode === 0 ? 4.45 : 6.8;
        const shoulderOffset = camZoomMode === 0 ? 0.92 : 1.15;
        const heightOffset = (camZoomMode === 0 ? 2.45 : 3.25) - player.squat * 0.25;
        const pitchLift = Math.max(0, pitch) * 0.65;

        const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 0.45 : 0;
        const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 0.45 : 0;

        return {
          x: player.x - sinY * distBack + rightX * shoulderOffset + shakeX,
          y: player.y + heightOffset + pitchLift + shakeY,
          z: player.z - cosY * distBack + rightZ * shoulderOffset
        };
      }

      function worldToCamera(wx, wy, wz, cam) {
        const dx = wx - cam.x;
        const dy = wy - cam.y;
        const dz = wz - cam.z;

        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const rx = dx * cosY - dz * sinY;
        const rz1 = dx * sinY + dz * cosY;

        const viewPitch = pitch - 0.14;
        const cosP = Math.cos(viewPitch);
        const sinP = Math.sin(viewPitch);
        const ry = dy * cosP - rz1 * sinP;
        const rz = dy * sinP + rz1 * cosP;

        return { x: rx, y: ry, z: rz };
      }

      function projectPoint(camPt, width, height) {
        if (camPt.z <= 0.15) return null;
        const fov = Math.min(width, height) * (0.88 + fovKick);
        return {
          x: width * 0.5 + (camPt.x / camPt.z) * fov,
          y: height * 0.5 - (camPt.y / camPt.z) * fov,
          scale: fov / camPt.z,
          z: camPt.z
        };
      }

      function projectLocalBodyPoint(lx, ly, lz, cam, width, height) {
        const pivotY = 1.05 - player.squat * 0.3;
        const dy = ly - pivotY;
        const cosL = Math.cos(player.leanPitch);
        const sinL = Math.sin(player.leanPitch);
        const tiltedY = pivotY + dy * cosL - lz * sinL;
        const tiltedZ = dy * sinL + lz * cosL + player.recoilKick;

        const sinY = Math.sin(yaw);
        const cosY = Math.cos(yaw);
        const rightX = cosY;
        const rightZ = -sinY;

        const wx = player.x + rightX * lx + sinY * tiltedZ;
        const wy = player.y + tiltedY;
        const wz = player.z + rightZ * lx + cosY * tiltedZ;

        return projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
      }

      function draw3DBoxPart(xMin, xMax, yMin, yMax, zMin, zMax, colors, cam, width, height) {
        const corners = [
          projectLocalBodyPoint(xMin, yMin, zMin, cam, width, height),
          projectLocalBodyPoint(xMax, yMin, zMin, cam, width, height),
          projectLocalBodyPoint(xMax, yMax, zMin, cam, width, height),
          projectLocalBodyPoint(xMin, yMax, zMin, cam, width, height),
          projectLocalBodyPoint(xMin, yMin, zMax, cam, width, height),
          projectLocalBodyPoint(xMax, yMin, zMax, cam, width, height),
          projectLocalBodyPoint(xMax, yMax, zMax, cam, width, height),
          projectLocalBodyPoint(xMin, yMax, zMax, cam, width, height)
        ];
        if (corners.some((c) => !c)) return;

        function fillQuad(i0, i1, i2, i3, fill, stroke) {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.moveTo(corners[i0].x, corners[i0].y);
          ctx.lineTo(corners[i1].x, corners[i1].y);
          ctx.lineTo(corners[i2].x, corners[i2].y);
          ctx.lineTo(corners[i3].x, corners[i3].y);
          ctx.closePath();
          ctx.fill();
          if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }

        fillQuad(0, 4, 7, 3, colors.side, 'rgba(15,23,42,0.45)');
        fillQuad(1, 5, 6, 2, colors.side, 'rgba(15,23,42,0.45)');
        fillQuad(3, 2, 6, 7, colors.top, 'rgba(15,23,42,0.35)');
        fillQuad(0, 1, 2, 3, colors.back, 'rgba(15,23,42,0.55)');
      }

      function drawCharacter3D(cam, width, height, nowSec) {
        const outfit = getActiveOutfit();

        if (gameState !== 'PULLING') {
          const shadowP = projectPoint(worldToCamera(player.x, player.y + 0.03, player.z, cam), width, height);
          if (shadowP) {
            const sr = Math.max(8, shadowP.scale * (0.72 + player.squat * 0.18));
            ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
            ctx.beginPath();
            ctx.ellipse(shadowP.x, shadowP.y, sr, sr * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        const sq = player.squat;
        const rumbleX = player.cheekFlutter > 0 ? Math.sin(nowSec * 68) * 0.045 * player.cheekFlutter : 0;
        const legSwing = gameState === 'PULLING' ? Math.sin(nowSec * 22) * 0.32 : 0;

        const hipY = 1.02 - sq * 0.32;
        const shoulderY = hipY + 1.05;
        const headBotY = shoulderY + 0.06;
        const headTopY = headBotY + 0.62;

        // 1. Left & Right Blocky Legs
        const kneeBendZ = -sq * 0.24;
        draw3DBoxPart(
          -0.38, -0.04, 0.0, hipY, -0.2 + kneeBendZ + legSwing, 0.2 + kneeBendZ + legSwing,
          { back: outfit.pants, side: outfit.pants, top: outfit.pants },
          cam, width, height
        );
        draw3DBoxPart(
          0.04, 0.38, 0.0, hipY, -0.2 + kneeBendZ - legSwing, 0.2 + kneeBendZ - legSwing,
          { back: outfit.pants, side: outfit.pants, top: outfit.pants },
          cam, width, height
        );

        // 2. Animated Glutes / Rear Cheeks
        const puff = sq * 0.08 + player.cheekFlutter * 0.05;
        draw3DBoxPart(
          -0.37 + rumbleX, -0.02 + rumbleX, hipY - 0.06, hipY + 0.26, -0.28 - puff, -0.14,
          { back: outfit.pants, side: outfit.pants, top: outfit.pants },
          cam, width, height
        );
        draw3DBoxPart(
          0.02 - rumbleX, 0.37 - rumbleX, hipY - 0.06, hipY + 0.26, -0.28 - puff, -0.14,
          { back: outfit.pants, side: outfit.pants, top: outfit.pants },
          cam, width, height
        );

        // 3. Torso
        draw3DBoxPart(
          -0.42, 0.42, hipY, shoulderY, -0.22, 0.22,
          { back: outfit.shirt, side: outfit.shirt, top: outfit.shirt },
          cam, width, height
        );

        // 4. Bean-Fuel Jet Backpack
        draw3DBoxPart(
          -0.28, 0.28, hipY + 0.2, shoulderY - 0.08, -0.38, -0.22,
          { back: outfit.pack, side: outfit.pack, top: '#fef08a' },
          cam, width, height
        );

        // 5. Left & Right Arms
        const armForwardZ = gameState === 'PULLING' ? 0.55 : sq * 0.28;
        const armLiftY = gameState === 'PULLING' ? 0.42 : sq * 0.14;
        const armSpreadX = sq * 0.12;

        draw3DBoxPart(
          -0.68 - armSpreadX, -0.44, hipY + 0.15 + armLiftY, shoulderY, -0.16 + armForwardZ, 0.18 + armForwardZ,
          { back: outfit.skin, side: outfit.skin, top: outfit.skin },
          cam, width, height
        );
        draw3DBoxPart(
          0.44, 0.68 + armSpreadX, hipY + 0.15 + armLiftY, shoulderY, -0.16 + armForwardZ, 0.18 + armForwardZ,
          { back: outfit.skin, side: outfit.skin, top: outfit.skin },
          cam, width, height
        );

        // 6. Blocky Roblox Head + Cap
        draw3DBoxPart(
          -0.28, 0.28, headBotY, headTopY, -0.26, 0.26,
          { back: outfit.skin, side: outfit.skin, top: outfit.skin },
          cam, width, height
        );
        draw3DBoxPart(
          -0.31, 0.31, headTopY - 0.14, headTopY + 0.08, -0.29, 0.34,
          { back: outfit.hat, side: outfit.hat, top: outfit.hat },
          cam, width, height
        );

        // 7. Ready Toilet Paper Roll Tucked Behind Rear
        if (gameState === 'AIMING' || gameState === 'CHARGING') {
          const tpPos = projectLocalBodyPoint(0, hipY + 0.08, -0.34 - puff, cam, width, height);
          if (tpPos) {
            const rr = Math.max(7, tpPos.scale * (0.28 + sq * 0.06));
            const skin = currentSave.tpSkin || 'classic';
            ctx.fillStyle = skin === 'golden' ? '#facc15' : skin === 'rainbow' ? '#f472b6' : '#ffffff';
            ctx.beginPath();
            ctx.ellipse(tpPos.x, tpPos.y, rr * 1.15, rr * 0.85, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#78350f';
            ctx.beginPath();
            ctx.ellipse(tpPos.x + rr * 0.45, tpPos.y, rr * 0.32, rr * 0.48, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // ========================================================================
      // 13. 3D ISLANDS, PROPS, SHOCKWAVES & TOILET PAPER ZIPLINE RENDERING
      // ========================================================================
      function drawRobloxProp(prop, isl, cam, width, height) {
        const wx = isl.x + prop.ox;
        const wy = isl.y;
        const wz = isl.z + prop.oz;
        const s = prop.scale;

        if (prop.type === 'tree') {
          const pBase = projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
          const pMid = projectPoint(worldToCamera(wx, wy + 1.85 * s, wz, cam), width, height);
          const pTop = projectPoint(worldToCamera(wx, wy + 3.5 * s, wz, cam), width, height);
          if (!pBase || !pMid || !pTop) return;

          const trunkW = Math.max(4, pBase.scale * 0.46 * s);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(pBase.x - trunkW * 0.5, pMid.y, trunkW, pBase.y - pMid.y);

          const leafW = Math.max(12, pMid.scale * 1.95 * s);
          const leafH = Math.max(10, pMid.scale * 1.38 * s);
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.roundRect(pMid.x - leafW * 0.5, pMid.y - leafH * 0.85, leafW, leafH, 6);
          ctx.fill();

          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.roundRect(pTop.x - leafW * 0.36, pTop.y - leafH * 0.65, leafW * 0.72, leafH * 0.85, 6);
          ctx.fill();
        } else if (prop.type === 'sign') {
          const pBase = projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
          const pTop = projectPoint(worldToCamera(wx, wy + 2.1 * s, wz, cam), width, height);
          if (!pBase || !pTop) return;
          const postW = Math.max(3, pBase.scale * 0.16);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(pBase.x - postW * 0.5, pTop.y, postW, pBase.y - pTop.y);
          const boardW = Math.max(18, pTop.scale * 1.35);
          const boardH = Math.max(11, pTop.scale * 0.75);
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath();
          ctx.roundRect(pTop.x - boardW * 0.5, pTop.y - boardH * 0.5, boardW, boardH, 4);
          ctx.fill();
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          const pBase = projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
          const pTip = projectPoint(worldToCamera(wx, wy + 2.2 * s, wz, cam), width, height);
          if (!pBase || !pTip) return;
          const w = Math.max(5, pBase.scale * 0.46 * s);
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(pBase.x - w, pBase.y);
          ctx.lineTo(pTip.x, pTip.y);
          ctx.lineTo(pBase.x + w, pBase.y);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      function drawIsland3D(isl, cam, width, height, isNextTarget, isPreviewHovered) {
        const centerCam = worldToCamera(isl.x, isl.y, isl.z, cam);
        if (centerCam.z < -isl.radius * 2 || centerCam.z > 250) return;

        const sides = 16;
        const topPts = [];
        const rimPts = [];
        const botPts = [];

        for (let i = 0; i < sides; i++) {
          const a = (i / sides) * Math.PI * 2;
          const ox = Math.cos(a) * isl.radius;
          const oz = Math.sin(a) * isl.radius;

          const pTop = projectPoint(worldToCamera(isl.x + ox, isl.y, isl.z + oz, cam), width, height);
          const pRim = projectPoint(worldToCamera(isl.x + ox, isl.y - 0.65, isl.z + oz, cam), width, height);
          const pBot = projectPoint(worldToCamera(isl.x + ox * 0.48, isl.y - isl.height, isl.z + oz * 0.48, cam), width, height);

          if (!pTop || !pRim || !pBot) return;
          topPts.push(pTop);
          rimPts.push(pRim);
          botPts.push(pBot);
        }

        for (let i = 0; i < sides; i++) {
          const next = (i + 1) % sides;
          ctx.fillStyle = i % 2 === 0 ? isl.biome.dirt : isl.biome.dirtDark;
          ctx.beginPath();
          ctx.moveTo(rimPts[i].x, rimPts[i].y);
          ctx.lineTo(rimPts[next].x, rimPts[next].y);
          ctx.lineTo(botPts[next].x, botPts[next].y);
          ctx.lineTo(botPts[i].x, botPts[i].y);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = isl.biome.side;
          ctx.beginPath();
          ctx.moveTo(topPts[i].x, topPts[i].y);
          ctx.lineTo(topPts[next].x, topPts[next].y);
          ctx.lineTo(rimPts[next].x, rimPts[next].y);
          ctx.lineTo(rimPts[i].x, rimPts[i].y);
          ctx.closePath();
          ctx.fill();
        }

        ctx.fillStyle = isl.biome.top;
        ctx.beginPath();
        topPts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fill();

        ctx.lineWidth = isPreviewHovered ? 4.5 : isNextTarget ? 3 : 1.5;
        ctx.strokeStyle = isPreviewHovered ? '#4ade80' : isNextTarget ? '#fef08a' : 'rgba(255,255,255,0.35)';
        ctx.stroke();

        // Roblox Studs
        const centerProj = projectPoint(centerCam, width, height);
        if (centerProj && centerProj.z < 80) {
          const studR = Math.max(2, centerProj.scale * 0.34);
          ctx.fillStyle = isl.biome.topLight;
          for (let sx = -1; sx <= 1; sx++) {
            for (let sz = -1; sz <= 1; sz++) {
              const sp = projectPoint(
                worldToCamera(isl.x + sx * (isl.radius * 0.44), isl.y + 0.03, isl.z + sz * (isl.radius * 0.44), cam),
                width,
                height
              );
              if (sp) {
                ctx.beginPath();
                ctx.ellipse(sp.x, sp.y, studR, studR * 0.52, 0, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }

        // Checkpoint Spawn Pad
        const padPts = [];
        for (let k = 0; k < 4; k++) {
          const pa = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
          const pp = projectPoint(worldToCamera(isl.x + Math.cos(pa) * 1.45, isl.y + 0.04, isl.z + Math.sin(pa) * 1.45, cam), width, height);
          if (pp) padPts.push(pp);
        }
        if (padPts.length === 4) {
          ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
          ctx.beginPath();
          ctx.moveTo(padPts[0].x, padPts[0].y);
          ctx.lineTo(padPts[1].x, padPts[1].y);
          ctx.lineTo(padPts[2].x, padPts[2].y);
          ctx.lineTo(padPts[3].x, padPts[3].y);
          ctx.closePath();
          ctx.fill();
        }

        if (isl.props) {
          isl.props.forEach((prop) => drawRobloxProp(prop, isl, cam, width, height));
        }

        // Checkpoint Flag & Island Number
        const flagBase = projectPoint(worldToCamera(isl.x, isl.y + 0.04, isl.z, cam), width, height);
        const flagTop = projectPoint(worldToCamera(isl.x, isl.y + 3.4, isl.z, cam), width, height);
        const flagTip = projectPoint(worldToCamera(isl.x + 1.35, isl.y + 2.9, isl.z, cam), width, height);
        const flagMid = projectPoint(worldToCamera(isl.x, isl.y + 2.4, isl.z, cam), width, height);

        if (flagBase && flagTop && flagTip && flagMid) {
          const reached = isl.index <= currentSave.islandIndex;
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = Math.max(2, flagBase.scale * 0.14);
          ctx.beginPath();
          ctx.moveTo(flagBase.x, flagBase.y);
          ctx.lineTo(flagTop.x, flagTop.y);
          ctx.stroke();

          ctx.fillStyle = reached ? '#22c55e' : '#ef4444';
          ctx.beginPath();
          ctx.moveTo(flagTop.x, flagTop.y);
          ctx.lineTo(flagTip.x, flagTip.y);
          ctx.lineTo(flagMid.x, flagMid.y);
          ctx.closePath();
          ctx.fill();

          if (flagTop.z < 95) {
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 ' + Math.max(12, Math.min(22, Math.round(flagTop.scale * 0.68))) + 'px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('#' + (isl.index + 1), flagTop.x, flagTop.y - 10);
          }
        }

        // Spinning Gold Coin
        if (isl.hasCoin && !isl.coinCollected && isl.index > 0) {
          const bobY = isl.y + 1.45 + Math.sin(performance.now() * 0.005 + isl.index) * 0.28;
          const coinP = projectPoint(worldToCamera(isl.x + 1.5, bobY, isl.z - 1.2, cam), width, height);
          if (coinP && coinP.z < 95) {
            const r = Math.max(5, coinP.scale * 0.44);
            const spinW = Math.max(2, Math.abs(Math.cos(performance.now() * 0.004 + isl.index)) * r);
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.ellipse(coinP.x, coinP.y, spinW, r, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#fef9c3';
            ctx.stroke();
          }
        }
      }

      function drawToiletPaperLine(p1World, p2World, cam, width, height) {
        const segments = 26;
        const pts = [];
        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const sag = gameState === 'PULLING' ? Math.sin(t * Math.PI) * 0.22 : Math.sin(t * Math.PI) * 0.72;
          const wx = p1World.x + (p2World.x - p1World.x) * t;
          const wy = p1World.y + (p2World.y - p1World.y) * t - sag;
          const wz = p1World.z + (p2World.z - p1World.z) * t;
          const proj = projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
          if (proj) pts.push(proj);
        }
        if (pts.length < 2) return;

        const skin = currentSave.tpSkin || 'classic';
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Subtle shadow ribbon under toilet paper strip for crisp contrast against bright sky
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const w = Math.max(6, Math.min(30, a.scale * 0.34));
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
          ctx.lineWidth = w + 3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y + 2);
          ctx.lineTo(b.x, b.y + 2);
          ctx.stroke();
        }

        // 2-Ply Segmented Toilet Paper Ribbon
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const w = Math.max(6, Math.min(30, a.scale * 0.34));
          if (skin === 'rainbow') {
            ctx.strokeStyle = 'hsl(' + ((i * 24 + performance.now() * 0.18) % 360) + ', 92%, 60%)';
          } else if (skin === 'golden') {
            ctx.strokeStyle = i % 2 === 0 ? '#facc15' : '#fde047';
          } else {
            ctx.strokeStyle = i % 2 === 0 ? '#ffffff' : '#e2e8f0';
          }
          ctx.lineWidth = w;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.restore();

        // Spinning 3D Toilet Paper Roll Hook at Landing End
        const endP = pts[pts.length - 1];
        const rollR = Math.max(8, Math.min(38, endP.scale * 0.52));
        ctx.save();
        ctx.translate(endP.x, endP.y);
        ctx.rotate(hook.spin);
        ctx.fillStyle = skin === 'golden' ? '#facc15' : '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, rollR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-rollR * 0.85, 0);
        ctx.lineTo(rollR * 0.85, 0);
        ctx.stroke();
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(0, 0, rollR * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // ========================================================================
      // 14. MAIN SIMULATION & ANIMATION LOOP
      // ========================================================================
      let rafId = null;
      let lastTime = performance.now();

      function update(dt) {
        if (overlay.style.display === 'none' && activeSlotIndex !== null) {
          totalPlaytimeSec += dt;
          currentSave.playtime = (currentSave.playtime || 0) + dt;
        }

        const nowSec = performance.now() * 0.001;

        // Smooth Exponential Camera Interpolation
        const camLerp = 1 - Math.exp(-24 * dt);
        yaw += (targetYaw - yaw) * camLerp;
        pitch += (targetPitch - pitch) * camLerp;

        // Smooth FOV Kick & Screen Shake Decay
        const desiredFovKick = gameState === 'PULLING' ? 0.14 : gameState === 'CHARGING' ? -0.05 * charge : 0;
        fovKick += (desiredFovKick - fovKick) * (1 - Math.exp(-10 * dt));
        screenShake = Math.max(0, screenShake - dt * 1.4);

        // Character Pose & Recoil Spring Physics
        const targetSquat = gameState === 'CHARGING' ? 0.35 + charge * 0.65 : 0;
        const targetLean =
          gameState === 'CHARGING'
            ? 0.22 + charge * 0.42
            : gameState === 'PULLING'
              ? 0.62
              : gameState === 'HOOK_FLYING'
                ? 0.35
                : 0.04;

        player.squat += (targetSquat - player.squat) * (1 - Math.exp(-16 * dt));
        player.leanPitch += (targetLean - player.leanPitch) * (1 - Math.exp(-14 * dt));
        player.recoilKick *= Math.exp(-12 * dt);
        player.cheekFlutter =
          gameState === 'CHARGING'
            ? 0.35 + charge * 0.65
            : Math.max(0, player.cheekFlutter - dt * 1.8);

        // Update Moving Islands
        for (let i = 0; i < islands.length; i++) {
          const isl = islands[i];
          if (isl.moveAmpX > 0) {
            isl.x = isl.baseX + Math.sin(nowSec * isl.moveSpeed + isl.phase) * isl.moveAmpX;
          }
        }

        // Anchor Player to Standing Island
        if (gameState === 'AIMING' || gameState === 'CHARGING' || gameState === 'HOOK_LANDED') {
          const standIsl = islands[player.islandIndex];
          if (standIsl) {
            player.x = standIsl.x;
            player.y = standIsl.y;
            player.z = standIsl.z;
          }
        }

        // Non-Inverted Keyboard Look
        if (overlay.style.display === 'none') {
          const turnSpeed = 1.75;
          if (keys['ArrowLeft'] || keys['KeyA']) targetYaw -= turnSpeed * dt;
          if (keys['ArrowRight'] || keys['KeyD']) targetYaw += turnSpeed * dt;
          if (keys['ArrowUp'] || keys['KeyW']) targetPitch = Math.min(0.86, targetPitch + 1.2 * dt);
          if (keys['ArrowDown'] || keys['KeyS']) targetPitch = Math.max(-0.55, targetPitch - 1.2 * dt);
        }

        // Charging Fart Power + Continuous Pressure Gas Leaks from Rear
        if (gameState === 'CHARGING') {
          charge += chargeDir * dt * 0.92;
          if (charge >= 1) {
            charge = 1;
            chargeDir = -1;
          } else if (charge <= 0.08) {
            charge = 0.08;
            chargeDir = 1;
          }

          if (performance.now() - lastChargeTick > 95) {
            lastChargeTick = performance.now();
            playSound('charge_tick', charge);
          }

          if (Math.random() < 0.45 + charge * 0.45) {
            const rear = getCharacterRearWorld();
            spawnFartJet(rear, -Math.sin(yaw), 0.15, -Math.cos(yaw), 1, 2.2 + charge * 2.5);
          }
        }

        // Hook Flying Physics
        if (gameState === 'HOOK_FLYING') {
          const prevY = hook.y;
          hook.x += hook.vx * dt;
          hook.y += hook.vy * dt;
          hook.z += hook.vz * dt;
          hook.vy -= GRAVITY * dt;
          hook.spin += dt * 16;

          let landed = false;
          for (let idx = Math.max(0, player.islandIndex - 1); idx < Math.min(islands.length, player.islandIndex + 9); idx++) {
            if (idx === player.islandIndex) continue;
            const isl = islands[idx];
            const horiz = Math.hypot(hook.x - isl.x, hook.z - isl.z);
            if (horiz <= isl.radius && prevY >= isl.y - 0.45 && hook.y <= isl.y + 0.55) {
              hook.targetIslandIndex = idx;
              hook.localOffsetX = hook.x - isl.x;
              hook.localOffsetZ = hook.z - isl.z;
              hook.y = isl.y + 0.08;
              gameState = 'HOOK_LANDED';
              landed = true;
              playSound('hook_land');
              spawnLandingSparkles(hook.x, hook.y, hook.z, '#4ade80');
              pullBtn.style.display = 'block';
              statusBanner.style.color = '#4ade80';
              statusBanner.textContent = 'Hook Locked on Island #' + (idx + 1) + '! Click PULL to Zipline Across!';
              break;
            }
          }

          if (!landed && hook.y < player.y - 28) {
            playSound('miss');
            gameState = 'AIMING';
            statusBanner.style.color = '#fca5a5';
            statusBanner.textContent = 'Missed into the Sky Void! Adjust Aim & Try Again!';
          }
        }

        // Keep Hook Attached to Moving Island
        if (gameState === 'HOOK_LANDED') {
          const targetIsl = islands[hook.targetIslandIndex];
          if (targetIsl) {
            hook.x = targetIsl.x + hook.localOffsetX;
            hook.y = targetIsl.y + 0.08;
            hook.z = targetIsl.z + hook.localOffsetZ;
          }
        }

        // Reeling Character Across Toilet Paper Zipline
        if (gameState === 'PULLING') {
          const targetIsl = islands[pullAnim.targetIslandIndex];
          if (targetIsl) {
            pullAnim.endX = targetIsl.x;
            pullAnim.endY = targetIsl.y;
            pullAnim.endZ = targetIsl.z;
          }
          pullAnim.t += dt * 1.55;
          const t = Math.min(1, pullAnim.t);
          const ease = 1 - Math.pow(1 - t, 3);
          const arcY = Math.sin(t * Math.PI) * 3.1;

          player.x = pullAnim.startX + (pullAnim.endX - pullAnim.startX) * ease;
          player.y = pullAnim.startY + (pullAnim.endY - pullAnim.startY) * ease + arcY;
          player.z = pullAnim.startZ + (pullAnim.endZ - pullAnim.startZ) * ease;

          if (Math.random() < 0.72) {
            const rear = getCharacterRearWorld();
            spawnFartJet(rear, -Math.sin(yaw), -0.1, -Math.cos(yaw), 1, 3.0);
          }

          if (t >= 1) {
            player.islandIndex = pullAnim.targetIslandIndex;
            gameState = 'AIMING';
            charge = 0;

            const arrivedIsl = islands[player.islandIndex];
            if (arrivedIsl && arrivedIsl.hasCoin && !arrivedIsl.coinCollected) {
              arrivedIsl.coinCollected = true;
              currentSave.coins = (currentSave.coins || 0) + 2;
            }

            if (player.islandIndex > currentSave.islandIndex) {
              currentSave.islandIndex = player.islandIndex;
              currentSave.coins = (currentSave.coins || 0) + 1;
              playSound('checkpoint');
              spawnLandingSparkles(arrivedIsl.x, arrivedIsl.y + 0.2, arrivedIsl.z, '#fef08a');
              statusBanner.style.color = '#fde047';
              statusBanner.textContent = '⭐ CHECKPOINT SAVED! Island #' + (player.islandIndex + 1) + ' (+3 Coins)';
            } else {
              statusBanner.style.color = '#bef264';
              statusBanner.textContent = 'Landed on Island #' + (player.islandIndex + 1) + '!';
            }

            ensureIslandsUpTo(player.islandIndex + 10);
            persistActiveSlot();
            faceNextIsland();
          }
        }

        // Update Particles & Pressure Shockwaves
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          p.vx *= Math.exp(-2.2 * dt);
          p.vz *= Math.exp(-2.2 * dt);
          p.size += p.grow * dt;
          p.life -= p.decay * dt;
          if (p.life <= 0) particles.splice(i, 1);
        }

        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.radius += (sw.maxRadius - sw.radius) * (1 - Math.exp(-9 * dt));
          sw.life -= dt * 2.2;
          if (sw.life <= 0) shockwaves.splice(i, 1);
        }

        // Update Top Stats Pill
        const curBiome = islands[player.islandIndex] ? islands[player.islandIndex].biome.name : 'Sky';
        statsPill.innerHTML =
          '<span>🏝️ Island <b>#' + (player.islandIndex + 1) + '</b></span>' +
          '<span>🏆 Best <b>#' + bestIslandReached + '</b></span>' +
          '<span>🪙 <b>' + (currentSave.coins || 0) + '</b></span>' +
          '<span>⏱️ <b>' + formatTime(currentSave.playtime || 0) + '</b></span>' +
          '<span style="color:#7dd3fc;">' + curBiome + '</span>';
      }

      // ========================================================================
      // 15. MAIN 3D SCENE RENDERER
      // ========================================================================
      function render() {
        const width = container.clientWidth || 800;
        const height = container.clientHeight || 500;
        const nowSec = performance.now() * 0.001;

        const curBiome = islands[player.islandIndex] ? islands[player.islandIndex].biome : BIOMES[0];

        // Dynamic Sky Gradient
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, curBiome.skyTop);
        sky.addColorStop(0.55, curBiome.skyMid);
        sky.addColorStop(1, curBiome.skyBot);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);

        const cam = getThirdPersonCamera();

        // Sun & Atmospheric Sky Clouds
        const sunProj = projectPoint(worldToCamera(cam.x + 80, cam.y + 60, cam.z + 150, cam), width, height);
        if (sunProj) {
          const sunGrad = ctx.createRadialGradient(sunProj.x, sunProj.y, 10, sunProj.x, sunProj.y, 130);
          sunGrad.addColorStop(0, curBiome.sunColor);
          sunGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
          ctx.fillStyle = sunGrad;
          ctx.beginPath();
          ctx.arc(sunProj.x, sunProj.y, 130, 0, Math.PI * 2);
          ctx.fill();
        }

        // Distant Parallax Sky Pillars
        distantPillars.forEach((pil) => {
          const pTop = projectPoint(worldToCamera(cam.x + pil.x, cam.y + pil.y + pil.h, cam.z + pil.z, cam), width, height);
          const pBot = projectPoint(worldToCamera(cam.x + pil.x, cam.y + pil.y, cam.z + pil.z, cam), width, height);
          if (pTop && pBot && pTop.z > 20 && pTop.z < 360) {
            const pw = pTop.scale * pil.w;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
            ctx.fillRect(pTop.x - pw * 0.5, pTop.y, pw, Math.max(10, pBot.y - pTop.y));
          }
        });

        skyClouds.forEach((cl) => {
          const wx = cam.x + cl.x + Math.sin(nowSec * 0.08 + cl.y) * 6;
          const wy = cam.y + cl.y;
          const wz = cam.z + cl.z;
          const cp = projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
          if (cp && cp.z > 15 && cp.z < 300) {
            const cw = cp.scale * cl.w;
            const ch = cp.scale * cl.h;
            ctx.fillStyle = 'rgba(255,255,255,0.45)';
            ctx.beginPath();
            ctx.roundRect(cp.x - cw * 0.5, cp.y - ch * 0.5, cw, ch, ch * 0.45);
            ctx.fill();
          }
        });

        // Compute Live Trajectory Preview First
        let sim = null;
        if (gameState === 'AIMING' || gameState === 'CHARGING') {
          const previewPower = gameState === 'CHARGING' ? charge : 0.48;
          sim = simulateTrajectory(previewPower);
        }

        // Sort & Draw Floating Islands Back-to-Front
        const visibleIslands = [];
        for (let i = Math.max(0, player.islandIndex - 2); i < Math.min(islands.length, player.islandIndex + 10); i++) {
          const isl = islands[i];
          const d = Math.hypot(isl.x - cam.x, isl.y - cam.y, isl.z - cam.z);
          visibleIslands.push({ isl, dist: d });
        }
        visibleIslands.sort((a, b) => b.dist - a.dist);

        visibleIslands.forEach(({ isl }) => {
          const isHovered = sim && sim.hitIsland && sim.hitIsland.index === isl.index;
          drawIsland3D(isl, cam, width, height, isl.index === player.islandIndex + 1, isHovered);
        });

        // Draw Live Trajectory Arc & Pulsing Landing Target Ring
        if (sim) {
          for (let i = 1; i < sim.points.length; i += 2) {
            const pt = sim.points[i];
            const proj = projectPoint(worldToCamera(pt.x, pt.y, pt.z, cam), width, height);
            if (proj) {
              const r = Math.max(2.5, Math.min(10, proj.scale * 0.14));
              ctx.fillStyle = sim.hitIsland ? 'rgba(74, 222, 128, 0.94)' : 'rgba(250, 204, 21, 0.85)';
              ctx.beginPath();
              ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          if (sim.hitPos) {
            const pulse = 1 + Math.sin(nowSec * 8) * 0.12;
            const ringRadius = (sim.hitIsland ? 1.55 : 0.95) * pulse;
            const ringPts = [];
            for (let s = 0; s <= 20; s++) {
              const a = (s / 20) * Math.PI * 2;
              const rp = projectPoint(
                worldToCamera(sim.hitPos.x + Math.cos(a) * ringRadius, sim.hitPos.y + 0.06, sim.hitPos.z + Math.sin(a) * ringRadius, cam),
                width,
                height
              );
              if (rp) ringPts.push(rp);
            }
            if (ringPts.length > 2) {
              ctx.strokeStyle = sim.hitIsland ? '#22c55e' : '#ef4444';
              ctx.lineWidth = 4;
              ctx.beginPath();
              ringPts.forEach((p, idx) => {
                if (idx === 0) ctx.moveTo(p.x, p.y);
                else ctx.lineTo(p.x, p.y);
              });
              ctx.stroke();

              const centerLanding = projectPoint(worldToCamera(sim.hitPos.x, sim.hitPos.y + 0.55, sim.hitPos.z, cam), width, height);
              if (centerLanding) {
                ctx.fillStyle = sim.hitIsland ? '#4ade80' : '#fca5a5';
                ctx.font = '900 13px system-ui, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(
                  sim.hitIsland ? '✔ LAND ON ISLAND #' + (sim.hitIsland.index + 1) : '✖ VOID — HOLD LONGER / AIM UP',
                  centerLanding.x,
                  centerLanding.y - 10
                );
              }
            }
          }
        }

        // Draw Toilet Paper Zipline Directly Connected to Character's Rear / Hands!
        if (gameState === 'HOOK_FLYING' || gameState === 'HOOK_LANDED' || gameState === 'PULLING') {
          const origin = getCharacterLaunchOrigin();
          drawToiletPaperLine(origin, { x: hook.x, y: hook.y, z: hook.z }, cam, width, height);
        }

        // Draw Full 3D Articulated Character from Behind (Over-the-Shoulder)
        drawCharacter3D(cam, width, height, nowSec);

        // Draw Expanding Fart Shockwave Rings
        shockwaves.forEach((sw) => {
          const rightX = Math.cos(sw.yaw);
          const rightZ = -Math.sin(sw.yaw);
          const ringPts = [];
          for (let s = 0; s <= 18; s++) {
            const a = (s / 18) * Math.PI * 2;
            const wx = sw.x + rightX * Math.cos(a) * sw.radius;
            const wy = sw.y + Math.sin(a) * sw.radius;
            const wz = sw.z + rightZ * Math.cos(a) * sw.radius;
            const proj = projectPoint(worldToCamera(wx, wy, wz, cam), width, height);
            if (proj) ringPts.push(proj);
          }
          if (ringPts.length > 2) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, sw.life * 0.85);
            ctx.strokeStyle = sw.color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ringPts.forEach((p, idx) => {
              if (idx === 0) ctx.moveTo(p.x, p.y);
              else ctx.lineTo(p.x, p.y);
            });
            ctx.stroke();
            ctx.restore();
          }
        });

        // Draw Physical Green Fart Clouds & Sparkles
        particles.forEach((p) => {
          const proj = projectPoint(worldToCamera(p.x, p.y, p.z, cam), width, height);
          if (proj) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life * 0.82);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, Math.max(4, proj.scale * p.size), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });

        // Diegetic Fart Power Arc Beside Character When Charging
        if (gameState === 'CHARGING') {
          const rearProj = projectPoint(worldToCamera(getCharacterRearWorld().x, getCharacterRearWorld().y, getCharacterRearWorld().z, cam), width, height);
          const gaugeX = rearProj ? rearProj.x - 56 : width * 0.35;
          const gaugeY = rearProj ? rearProj.y : height * 0.62;

          ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.arc(gaugeX, gaugeY, 26, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = sim && sim.hitIsland ? '#4ade80' : '#facc15';
          ctx.lineWidth = 8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(gaugeX, gaugeY, 26, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * charge);
          ctx.stroke();

          ctx.fillStyle = '#fef9c3';
          ctx.font = '900 13px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(Math.round(charge * 100) + '%', gaugeX, gaugeY + 5);
        }

        // Subtle Aim Crosshair in Upper-Center Sky
        const cx = width * 0.5;
        const cy = height * 0.44;
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      function loop(now) {
        const dt = Math.min(0.05, (now - lastTime) * 0.001);
        lastTime = now;
        update(dt);
        render();
        rafId = requestAnimationFrame(loop);
      }

      rafId = requestAnimationFrame(loop);

      // ========================================================================
      // 16. CLEAN SHUTDOWN & RESOURCE DISPOSAL
      // ========================================================================
      return function cleanup() {
        persistActiveSlot();
        if (document.pointerLockElement === canvas) {
          try {
            document.exitPointerLock();
          } catch (e) {}
        }
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        canvas.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('fullscreenchange', onResize);
        window.removeEventListener('beforeunload', onBeforeUnload);
        if (audioCtx && audioCtx.close) {
          audioCtx.close().catch(() => {});
        }
        container.innerHTML = '';
      };
    }
  });
})();
