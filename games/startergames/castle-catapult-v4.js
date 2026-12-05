(function () {
  'use strict';

  // Full-bleed edge-to-edge 512x512 cover artwork (no border gaps on the hub)
  function createGameIcon() {
    try {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const g = c.getContext('2d');

      // Edge-to-edge Clash-inspired twilight royal sky
      const sky = g.createLinearGradient(0, 0, 512, 512);
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.45, '#1d4ed8');
      sky.addColorStop(0.82, '#7c2d12');
      sky.addColorStop(1, '#ea580c');
      g.fillStyle = sky;
      g.fillRect(0, 0, 512, 512);

      // Sunburst rays filling entire square
      g.save();
      g.translate(350, 145);
      for (let i = 0; i < 16; i++) {
        g.rotate((Math.PI * 2) / 16);
        g.fillStyle = i % 2 === 0 ? 'rgba(253, 224, 71, 0.14)' : 'rgba(251, 146, 60, 0.06)';
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(-42, -550);
        g.lineTo(42, -550);
        g.closePath();
        g.fill();
      }
      g.restore();

      // Radiant Sun Halo
      const glow = g.createRadialGradient(350, 145, 12, 350, 145, 190);
      glow.addColorStop(0, 'rgba(254, 249, 195, 1)');
      glow.addColorStop(0.35, 'rgba(251, 191, 36, 0.65)');
      glow.addColorStop(1, 'rgba(234, 88, 12, 0)');
      g.fillStyle = glow;
      g.beginPath();
      g.arc(350, 145, 190, 0, Math.PI * 2);
      g.fill();

      // Edge-to-edge Mountain Range
      g.fillStyle = '#1e1b4b';
      g.beginPath();
      g.moveTo(-20, 410);
      g.lineTo(120, 200);
      g.lineTo(260, 330);
      g.lineTo(405, 175);
      g.lineTo(540, 320);
      g.lineTo(540, 520);
      g.lineTo(-20, 520);
      g.closePath();
      g.fill();

      // Royal Fortress Tower (Flush to left edge so no awkward margin)
      const wallGrad = g.createLinearGradient(0, 140, 230, 460);
      wallGrad.addColorStop(0, '#94a3b8');
      wallGrad.addColorStop(0.55, '#475569');
      wallGrad.addColorStop(1, '#1e293b');
      g.fillStyle = wallGrad;
      g.fillRect(0, 172, 206, 280);

      // Gold Trim & Battlements
      g.fillStyle = '#fbbf24';
      g.fillRect(0, 172, 206, 10);
      for (let bx = 8; bx <= 176; bx += 38) {
        g.fillStyle = '#cbd5e1';
        g.fillRect(bx, 138, 28, 34);
        g.fillStyle = '#334155';
        g.fillRect(bx + 20, 138, 8, 34);
      }

      // Portcullis Gate
      g.fillStyle = '#090d16';
      g.beginPath();
      g.arc(105, 376, 40, Math.PI, 0);
      g.lineTo(145, 450);
      g.lineTo(65, 450);
      g.closePath();
      g.fill();
      g.strokeStyle = '#f59e0b';
      g.lineWidth = 5;
      g.stroke();

      // Clash-Style Royal Shield Crest on Tower
      g.fillStyle = '#dc2626';
      g.beginPath();
      g.moveTo(72, 212);
      g.lineTo(138, 212);
      g.lineTo(138, 282);
      g.lineTo(105, 310);
      g.lineTo(72, 282);
      g.closePath();
      g.fill();
      g.strokeStyle = '#fde047';
      g.lineWidth = 6;
      g.stroke();

      // Crown emblem inside crest
      g.fillStyle = '#fde047';
      g.beginPath();
      g.moveTo(86, 268);
      g.lineTo(86, 242);
      g.lineTo(96, 254);
      g.lineTo(105, 236);
      g.lineTo(114, 254);
      g.lineTo(124, 242);
      g.lineTo(124, 268);
      g.closePath();
      g.fill();

      // Blazing Fireball Arc & Impact Explosion
      g.strokeStyle = 'rgba(254, 240, 138, 0.9)';
      g.lineWidth = 10;
      g.setLineDash([16, 12]);
      g.beginPath();
      g.moveTo(195, 162);
      g.quadraticCurveTo(325, 58, 432, 232);
      g.stroke();
      g.setLineDash([]);

      const fireGlow = g.createRadialGradient(432, 232, 8, 432, 232, 85);
      fireGlow.addColorStop(0, '#ffffff');
      fireGlow.addColorStop(0.28, '#fde047');
      fireGlow.addColorStop(0.62, '#f97316');
      fireGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
      g.fillStyle = fireGlow;
      g.beginPath();
      g.arc(432, 232, 85, 0, Math.PI * 2);
      g.fill();

      // Edge-to-edge Lush Emerald Battlefield Ground
      const groundGrad = g.createLinearGradient(0, 442, 0, 512);
      groundGrad.addColorStop(0, '#22c55e');
      groundGrad.addColorStop(0.22, '#15803d');
      groundGrad.addColorStop(1, '#052e16');
      g.fillStyle = groundGrad;
      g.fillRect(0, 442, 512, 70);

      return c.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'castle-catapult',
    title: 'Castle Catapult',
    description: 'Clash-style siege defense across 5 realms! Launch explosive spells & boulders, unleash Royal Rage, build defenses, and upgrade your fortress.',
    category: 'Strategy',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #1d4ed8 0%, #b45309 52%, #991b1b 100%)',
    controls: [
      'Mouse Drag & Release / Space — Aim & Launch Catapult',
      'Keys 1–4 / Click Clash Cards — Switch Equipped Spell/Ammo Card',
      'Keys Q / W / E / T — Buy In-Battle Fort Upgrades | G — Royal Rage',
      'R Key — Restart Siege | F Key — Fullscreen'
    ],
    start: function (container) {
      'use strict';

      const HS_KEY = 'castle-catapult_highscore';
      const PT_KEY = 'castle-catapult_playtime';
      const SAVE_KEY = 'castle-catapult_profile_v4';

      let highScore = 0;
      let totalPlaytime = 0;
      try {
        highScore = parseInt(localStorage.getItem(HS_KEY) || '0', 10) || 0;
        totalPlaytime = parseFloat(localStorage.getItem(PT_KEY) || '0') || 0;
      } catch (e) {}

      // Single streamlined profile (no save-slot clutter)
      function createFreshProfile() {
        return {
          crowns: 0,
          gems: 15,
          deaths: 0,
          highestWorld: 1,
          upgrades: {
            wallArmor: 0,
            heavyRocks: 0,
            fastReload: 0,
            archerSquad: 0,
            warTreasury: 0,
            flamingPitch: 0
          },
          cardLevels: {
            boulder: 1,
            scatter: 1,
            firepot: 1,
            frostorb: 1,
            chainshot: 1,
            stormcore: 1,
            meteor: 1
          },
          unlockedCards: ['boulder', 'scatter', 'firepot'],
          deck: ['boulder', 'scatter', 'firepot', null]
        };
      }

      function loadProfile() {
        try {
          const raw = localStorage.getItem(SAVE_KEY);
          if (!raw) return createFreshProfile();
          const parsed = JSON.parse(raw);
          const fresh = createFreshProfile();
          fresh.crowns = Number(parsed.crowns) || 0;
          fresh.gems = Number(parsed.gems) || 0;
          fresh.deaths = Number(parsed.deaths) || 0;
          fresh.highestWorld = Math.max(1, Math.min(5, Number(parsed.highestWorld) || 1));
          fresh.upgrades = Object.assign(fresh.upgrades, parsed.upgrades || {});
          fresh.cardLevels = Object.assign(fresh.cardLevels, parsed.cardLevels || {});
          if (Array.isArray(parsed.unlockedCards)) fresh.unlockedCards = parsed.unlockedCards;
          if (Array.isArray(parsed.deck) && parsed.deck.length === 4) fresh.deck = parsed.deck;
          return fresh;
        } catch (e) {
          return createFreshProfile();
        }
      }

      let meta = loadProfile();

      function persistAll() {
        try {
          localStorage.setItem(SAVE_KEY, JSON.stringify(meta));
          localStorage.setItem(HS_KEY, String(Math.floor(highScore)));
          localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytime)));
        } catch (e) {}
      }

      // Inject Clash-style glossy animations & UI keyframes
      const styleTag = document.createElement('style');
      styleTag.textContent = `
        @keyframes ccCardBob {
          0%, 100% { transform: translateY(-6px) scale(1.04); }
          50% { transform: translateY(-10px) scale(1.06); }
        }
        @keyframes ccElixirPulse {
          0%, 100% { box-shadow: 0 0 10px rgba(217,70,239,0.55); }
          50% { box-shadow: 0 0 20px rgba(240,171,252,0.95); }
        }
        @keyframes ccRageGlow {
          0%, 100% { transform: scale(1); box-shadow: 0 0 14px rgba(236,72,153,0.7); }
          50% { transform: scale(1.05); box-shadow: 0 0 26px rgba(244,114,182,1); }
        }
        @keyframes ccPopIn {
          0% { transform: scale(0.88); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .cc-clash-card {
          position: relative;
          transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.16s ease, filter 0.16s ease;
        }
        .cc-clash-card:hover {
          transform: translateY(-5px) scale(1.03);
          filter: brightness(1.08);
        }
        .cc-clash-card-active {
          animation: ccCardBob 1.7s ease-in-out infinite;
        }
        .cc-clash-btn {
          transition: transform 0.1s ease, filter 0.12s ease;
        }
        .cc-clash-btn:hover {
          filter: brightness(1.09);
        }
        .cc-clash-btn:active {
          transform: translateY(2px) scale(0.97);
        }
      `;
      document.head.appendChild(styleTag);

      // 5 Vibrant Clash-Inspired Realms (50 Waves Total)
      const WORLDS = [
        {
          id: 1,
          name: 'Royal Arena Meadow',
          subtitle: 'Waves 1–10 • Emerald Outpost',
          skyTop: '#0f172a',
          skyMid: '#2563eb',
          skyBot: '#93c5fd',
          sunColor: '#fef08a',
          mountainFar: '#1e3a8a',
          mountainNear: '#172554',
          groundTop: '#22c55e',
          groundBot: '#14532d',
          wallPrimary: '#94a3b8',
          wallDark: '#334155',
          bannerColor: '#2563eb',
          weather: 'birds',
          windMax: 24,
          hpMult: 1.0,
          dmgMult: 1.0,
          goldMult: 1.0,
          enemyPool: ['footman', 'shieldman', 'ram']
        },
        {
          id: 2,
          name: 'Builder Canyon',
          subtitle: 'Waves 11–20 • Sunset Bastion',
          skyTop: '#27100c',
          skyMid: '#d97706',
          skyBot: '#fed7aa',
          sunColor: '#fb923c',
          mountainFar: '#9a3412',
          mountainNear: '#431407',
          groundTop: '#d97706',
          groundBot: '#78350f',
          wallPrimary: '#78716c',
          wallDark: '#292524',
          bannerColor: '#dc2626',
          weather: 'embers',
          windMax: 42,
          hpMult: 2.35,
          dmgMult: 1.75,
          goldMult: 1.45,
          enemyPool: ['footman', 'shieldman', 'ram', 'bomber', 'trebuchet']
        },
        {
          id: 3,
          name: 'Frozen Peak',
          subtitle: 'Waves 21–30 • Glacial Citadel',
          skyTop: '#082f49',
          skyMid: '#0284c7',
          skyBot: '#e0f2fe',
          sunColor: '#ffffff',
          mountainFar: '#38bdf8',
          mountainNear: '#0369a1',
          groundTop: '#bae6fd',
          groundBot: '#0284c7',
          wallPrimary: '#cbd5e1',
          wallDark: '#475569',
          bannerColor: '#0ea5e9',
          weather: 'snow',
          windMax: 62,
          hpMult: 5.2,
          dmgMult: 3.1,
          goldMult: 2.1,
          enemyPool: ['shieldman', 'ram', 'frostgiant', 'siegetower', 'wyvern']
        },
        {
          id: 4,
          name: 'Spell Valley Marsh',
          subtitle: 'Waves 31–40 • Elixir Fortress',
          skyTop: '#2e1065',
          skyMid: '#7e22ce',
          skyBot: '#f0abfc',
          sunColor: '#f5d0fe',
          mountainFar: '#581c87',
          mountainNear: '#3b0764',
          groundTop: '#4d7c0f',
          groundBot: '#1a2e05',
          wallPrimary: '#52525b',
          wallDark: '#18181b',
          bannerColor: '#a21caf',
          weather: 'spores',
          windMax: 52,
          hpMult: 11.0,
          dmgMult: 5.4,
          goldMult: 3.0,
          enemyPool: ['bomber', 'frostgiant', 'siegetower', 'trebuchet', 'necromancer']
        },
        {
          id: 5,
          name: 'Legendary Caldera',
          subtitle: 'Waves 41–50 • Dragon King Throne',
          skyTop: '#09090b',
          skyMid: '#991b1b',
          skyBot: '#f97316',
          sunColor: '#fde047',
          mountainFar: '#450a0a',
          mountainNear: '#18181b',
          groundTop: '#27272a',
          groundBot: '#09090b',
          wallPrimary: '#3f3f46',
          wallDark: '#09090b',
          bannerColor: '#eab308',
          weather: 'ash',
          windMax: 74,
          hpMult: 22.5,
          dmgMult: 9.2,
          goldMult: 4.5,
          enemyPool: ['ram', 'siegetower', 'wyvern', 'necromancer', 'drake']
        }
      ];

      // Clash-Style Rarity Palettes (Common Silver/Blue, Rare Orange, Epic Purple, Legendary Rainbow/Gold)
      const RARITY_STYLES = {
        Common: {
          frame: 'linear-gradient(180deg, #93c5fd 0%, #2563eb 52%, #1e3a8a 100%)',
          inner: 'linear-gradient(180deg, #eff6ff 0%, #bfdbfe 100%)',
          border: '#60a5fa',
          badgeBg: '#1d4ed8',
          badgeText: '#ffffff',
          glow: 'rgba(59, 130, 246, 0.55)'
        },
        Rare: {
          frame: 'linear-gradient(180deg, #fde047 0%, #f97316 52%, #9a3412 100%)',
          inner: 'linear-gradient(180deg, #fffbeb 0%, #fed7aa 100%)',
          border: '#fb923c',
          badgeBg: '#ea580c',
          badgeText: '#ffffff',
          glow: 'rgba(249, 115, 22, 0.65)'
        },
        Epic: {
          frame: 'linear-gradient(180deg, #f5d0fe 0%, #a855f7 50%, #581c87 100%)',
          inner: 'linear-gradient(180deg, #fdf4ff 0%, #e9d5ff 100%)',
          border: '#d946ef',
          badgeBg: '#9333ea',
          badgeText: '#ffffff',
          glow: 'rgba(192, 132, 252, 0.72)'
        },
        Legendary: {
          frame: 'linear-gradient(135deg, #fde047 0%, #34d399 34%, #38bdf8 68%, #f43f5e 100%)',
          inner: 'linear-gradient(180deg, #ffffff 0%, #fef08a 100%)',
          border: '#fde047',
          badgeBg: 'linear-gradient(90deg, #eab308, #ec4899)',
          badgeText: '#ffffff',
          glow: 'rgba(253, 224, 71, 0.85)'
        }
      };

      // Clash-Style Elixir Ammo Cards (Levelable!)
      const CARDS = {
        boulder: {
          id: 'boulder',
          name: 'Royal Boulder',
          rarity: 'Common',
          color: '#60a5fa',
          ammoCost: 0,
          costCrowns: 0,
          cdMult: 1.0,
          dmgMult: 1.0,
          splash: 62,
          desc: '0-Elixir heavy stone. Unlimited shots with crisp knockback.'
        },
        scatter: {
          id: 'scatter',
          name: 'Triple Split',
          rarity: 'Common',
          color: '#38bdf8',
          ammoCost: 1,
          costCrowns: 0,
          cdMult: 0.94,
          dmgMult: 0.58,
          splash: 46,
          desc: 'Fires 3 spreading stones that shred flying Wyverns & swarms.'
        },
        firepot: {
          id: 'firepot',
          name: 'Fireball Barrel',
          rarity: 'Rare',
          color: '#fb923c',
          ammoCost: 2,
          costCrowns: 0,
          cdMult: 1.06,
          dmgMult: 0.76,
          splash: 74,
          desc: 'Blazing Clash Fireball that leaves scorched molten ground.'
        },
        frostorb: {
          id: 'frostorb',
          name: 'Freeze Spell',
          rarity: 'Epic',
          color: '#22d3ee',
          ammoCost: 2,
          costCrowns: 110,
          cdMult: 1.04,
          dmgMult: 0.92,
          splash: 90,
          desc: 'Flash-freezes enemies in a wide ring, slowing them by 68%.'
        },
        chainshot: {
          id: 'chainshot',
          name: 'Heavy Cannon',
          rarity: 'Rare',
          color: '#facc15',
          ammoCost: 3,
          costCrowns: 220,
          cdMult: 1.1,
          dmgMult: 1.62,
          splash: 58,
          desc: 'Armored cannonballs that pierce enemy shields & siege plating!'
        },
        stormcore: {
          id: 'stormcore',
          name: 'Electro Zap',
          rarity: 'Epic',
          color: '#d946ef',
          ammoCost: 3,
          costCrowns: 360,
          cdMult: 1.16,
          dmgMult: 1.32,
          splash: 100,
          desc: 'Chains royal lightning across up to 5 nearby ground or air foes.'
        },
        meteor: {
          id: 'meteor',
          name: 'Mega Meteor',
          rarity: 'Legendary',
          color: '#f43f5e',
          ammoCost: 4,
          costCrowns: 580,
          cdMult: 1.25,
          dmgMult: 2.55,
          splash: 130,
          desc: 'Cataclysmic molten star causing massive shockwave & lava.'
        }
      };

      const META_UPGRADES = [
        {
          id: 'wallArmor',
          name: 'Royal Fortress Walls',
          badge: 'DEFENSE',
          color: '#22c55e',
          max: 15,
          baseCost: 30,
          scale: 1.35,
          effectText: (lv) => `+${lv * 260} Max Wall HP & +${lv * 4}% Damage Block`,
          nextText: () => `Next: +260 Wall HP & +4% Block (Upgrades gold-trimmed walls)`
        },
        {
          id: 'heavyRocks',
          name: 'Catapult Impact Power',
          badge: 'OFFENSE',
          color: '#f97316',
          max: 15,
          baseCost: 35,
          scale: 1.37,
          effectText: (lv) => `+${lv * 25}% Shot Damage & +${lv * 4}px Blast Radius`,
          nextText: () => `Next: +25% Impact Damage & Larger Shockwave`
        },
        {
          id: 'fastReload',
          name: 'Master Siege Crew',
          badge: 'SPEED & AIM',
          color: '#38bdf8',
          max: 12,
          baseCost: 40,
          scale: 1.38,
          effectText: (lv) => `+${lv * 11}% Reload Speed & Extended Wind Sightline`,
          nextText: () => `Next: +11% Faster Reload & Longer Trajectory Guide`
        },
        {
          id: 'archerSquad',
          name: 'Princess Tower Archers',
          badge: 'AUTO-TURRET',
          color: '#eab308',
          max: 10,
          baseCost: 45,
          scale: 1.42,
          effectText: (lv) => lv === 0 ? 'Locked (Hire rapid-fire tower archers!)' : `${Math.min(4, 1 + Math.floor(lv / 3))} Princess Archers (+${lv * 30}% Arrow Dmg)`,
          nextText: () => `Next: Adds/Upgrades auto-sniping tower archers`
        },
        {
          id: 'warTreasury',
          name: 'Elixir & Gold Storage',
          badge: 'ECONOMY',
          color: '#e879f9',
          max: 12,
          baseCost: 30,
          scale: 1.35,
          effectText: (lv) => `+${lv * 50} Start Gold, +${lv * 16}% Loot & +${lv * 2} Max Elixir`,
          nextText: () => `Next: +50 Start Gold, +16% Enemy Gold & +2 Max Elixir`
        },
        {
          id: 'flamingPitch',
          name: 'Spell Mastery Lab',
          badge: 'MAGIC',
          color: '#ec4899',
          max: 10,
          baseCost: 45,
          scale: 1.4,
          effectText: (lv) => `+${lv * 22}% Burn DPS & +${(lv * 0.45).toFixed(1)}s Freeze Duration`,
          nextText: () => `Next: +22% Fire Damage & +0.45s Freeze Time`
        }
      ];

      function getMetaUpgradeCost(u, lv) {
        return Math.round(u.baseCost * Math.pow(u.scale, lv));
      }

      // Rich Web Audio Sound Effects
      let audioCtx = null;
      let muted = false;
      function playSound(freq1, freq2, dur, type, vol) {
        if (muted) return;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = type || 'triangle';
          osc.frequency.setValueAtTime(freq1, now);
          osc.frequency.exponentialRampToValueAtTime(Math.max(24, freq2), now + dur);
          gain.gain.setValueAtTime(vol || 0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + dur);
        } catch (e) {}
      }

      function playNoiseExplosion(dur, vol) {
        if (muted) return;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const bufferSize = Math.floor(audioCtx.sampleRate * dur);
          const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
          }
          const noise = audioCtx.createBufferSource();
          noise.buffer = buffer;
          const filter = audioCtx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(460, audioCtx.currentTime);
          filter.frequency.exponentialRampToValueAtTime(85, audioCtx.currentTime + dur);
          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(vol || 0.14, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          noise.start();
        } catch (e) {}
      }

      function formatTime(sec) {
        const s = Math.floor(sec);
        const m = Math.floor(s / 60);
        const h = Math.floor(m / 60);
        if (h > 0) return `${h}h ${m % 60}m`;
        return `${m}m ${s % 60}s`;
      }

      // Root DOM Setup (Clash Royale / Clash of Clans vibrant royal stone & gold aesthetic)
      container.innerHTML = '';
      const root = document.createElement('div');
      root.style.cssText = 'position:relative;width:100%;height:100%;min-height:560px;background:#0f172a;color:#ffffff;font-family:"Trebuchet MS","Segoe UI",system-ui,sans-serif;overflow:hidden;user-select:none;';
      container.appendChild(root);

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:crosshair;';
      root.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // Top Clash-Styled HUD Bar
      const topHud = document.createElement('div');
      topHud.style.cssText = 'position:absolute;top:10px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;pointer-events:none;z-index:5;flex-wrap:wrap;';
      root.appendChild(topHud);

      const worldBadge = document.createElement('div');
      worldBadge.style.cssText = 'pointer-events:auto;background:linear-gradient(180deg,#1e3a8a 0%,#172554 100%);border:2.5px solid #fbbf24;border-radius:14px;padding:6px 13px;box-shadow:0 5px 0 #0f172a, 0 8px 20px rgba(0,0,0,0.5);display:flex;align-items:center;gap:10px;';
      topHud.appendChild(worldBadge);

      const statsBar = document.createElement('div');
      statsBar.style.cssText = 'pointer-events:auto;background:linear-gradient(180deg,#292524 0%,#1c1917 100%);border:2.5px solid #f59e0b;border-radius:14px;padding:6px 14px;display:flex;gap:12px;align-items:center;font-size:12px;font-weight:900;box-shadow:0 5px 0 #0c0a09, 0 8px 20px rgba(0,0,0,0.5);flex-wrap:wrap;text-shadow:0 1px 2px #000;';
      topHud.appendChild(statsBar);

      const utilBar = document.createElement('div');
      utilBar.style.cssText = 'pointer-events:auto;display:flex;gap:6px;';
      topHud.appendChild(utilBar);

      function makeClashBtn(text, title, variant, onClick) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cc-clash-btn';
        b.textContent = text;
        b.title = title;
        const themes = {
          gold: 'background:linear-gradient(180deg,#fde047 0%,#f59e0b 52%,#b45309 100%);border:2px solid #fef9c3;box-shadow:0 4px 0 #78350f;color:#1c1917;',
          blue: 'background:linear-gradient(180deg,#60a5fa 0%,#2563eb 52%,#1e3a8a 100%);border:2px solid #bfdbfe;box-shadow:0 4px 0 #172554;color:#ffffff;',
          dark: 'background:linear-gradient(180deg,#57534e 0%,#292524 100%);border:2px solid #a8a29e;box-shadow:0 4px 0 #0c0a09;color:#fef3c7;'
        };
        b.style.cssText = `${themes[variant] || themes.dark}border-radius:11px;padding:6px 11px;font-size:12px;font-weight:900;cursor:pointer;text-shadow:${variant === 'gold' ? 'none' : '0 1px 2px rgba(0,0,0,0.85)'};`;
        b.onclick = onClick;
        return b;
      }

      const btnArmory = makeClashBtn('⬆️ Upgrades & Cards', 'Open Castle Upgrades & Clash Card Deck', 'gold', () => {
        if (state === 'playing') {
          state = 'armory';
          renderModal('armory');
        }
      });
      const btnHelp = makeClashBtn('?', 'How to Play', 'blue', () => {
        if (state === 'playing') {
          state = 'help';
          renderModal('help');
        }
      });
      const btnMute = makeClashBtn('🔊', 'Mute/Unmute Audio', 'dark', () => {
        muted = !muted;
        btnMute.textContent = muted ? '🔇' : '🔊';
      });
      const btnRestart = makeClashBtn('↻ [R]', 'Restart Siege', 'dark', () => {
        overlay.style.display = 'none';
        startRun(selectedWorldIdx);
      });
      const btnFull = makeClashBtn('⛶ [F]', 'Toggle Fullscreen', 'dark', () => {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      });

      utilBar.append(btnArmory, btnHelp, btnMute, btnRestart, btnFull);

      // Bottom Clash-Style Card Dock (Elixir Bar + Glossy Framed Cards + Royal Rage Ability)
      const bottomPanel = document.createElement('div');
      bottomPanel.style.cssText = 'position:absolute;bottom:10px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;pointer-events:none;z-index:5;';
      root.appendChild(bottomPanel);

      const deckDock = document.createElement('div');
      deckDock.style.cssText = 'pointer-events:auto;background:linear-gradient(180deg,#3b2f2f 0%,#1c1917 100%);border:3px solid #f59e0b;border-radius:18px;padding:9px 12px;box-shadow:0 6px 0 #0c0a09, 0 12px 28px rgba(0,0,0,0.75);';
      deckDock.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:7px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#f5d0fe,#c026d3);border:2px solid #fae8ff;font-size:11px;font-weight:900;box-shadow:0 0 8px #d946ef;">💧</span>
            <span id="cc-ammo-label" style="font-size:12px;font-weight:900;color:#f5d0fe;text-shadow:0 1px 2px #000;">ELIXIR: 10 / 10</span>
          </div>
          <button id="cc-rage-btn" type="button" style="padding:4px 10px;border-radius:9px;border:2px solid #fbcfe8;background:linear-gradient(180deg,#ec4899,#9d174d);color:#fff;font-size:10.5px;font-weight:900;cursor:pointer;text-shadow:0 1px 2px #000;">⚡ RAGE [G]</button>
        </div>
        <div style="height:8px;background:#090d16;border-radius:6px;border:1.5px solid #701a75;overflow:hidden;margin-bottom:8px;">
          <div id="cc-elixir-fill" style="width:100%;height:100%;background:linear-gradient(90deg,#a21caf,#e879f9,#f5d0fe);transition:width 0.15s ease;"></div>
        </div>
        <div id="cc-deck-slots" style="display:flex;gap:9px;align-items:flex-end;"></div>
      `;
      bottomPanel.appendChild(deckDock);

      const fortDock = document.createElement('div');
      fortDock.style.cssText = 'pointer-events:auto;background:linear-gradient(180deg,#292524 0%,#1c1917 100%);border:3px solid #d97706;border-radius:18px;padding:9px 12px;box-shadow:0 6px 0 #0c0a09, 0 12px 28px rgba(0,0,0,0.75);';
      fortDock.innerHTML = `<div style="font-size:11px;font-weight:900;letter-spacing:0.05em;color:#fde047;margin-bottom:7px;text-shadow:0 1px 2px #000;">🏰 BUILDER UPGRADES (BATTLE GOLD)</div><div id="cc-fort-btns" style="display:flex;gap:7px;flex-wrap:wrap;"></div>`;
      bottomPanel.appendChild(fortDock);

      // Center Modal Overlay
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at center,rgba(30,58,138,0.78),rgba(9,13,22,0.96));backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:12px;z-index:20;';
      root.appendChild(overlay);

      const modal = document.createElement('div');
      modal.style.cssText = 'max-width:860px;width:100%;max-height:94%;overflow-y:auto;background:linear-gradient(180deg,#292524 0%,#1c1917 100%);border:3px solid #fbbf24;border-radius:22px;padding:18px 20px;box-shadow:0 8px 0 #78350f, 0 26px 64px rgba(0,0,0,0.9);color:#ffffff;animation:ccPopIn 0.2s ease-out;';
      overlay.appendChild(modal);

      // Game Simulation State
      let state = 'menu';
      let selectedWorldIdx = Math.min(4, (meta?.highestWorld || 1) - 1);
      let wave = 1;
      let score = 0;
      let gold = 75;
      let ammo = 10;
      let maxAmmo = 10;
      let ammoRegenTimer = 0;
      let rageCharge = 100; // 0 to 100
      let rageActiveTimer = 0;
      let comboCount = 0;
      let comboTimer = 0;
      let runCrownsEarned = 0;
      let runKills = 0;
      let castleHp = 550;
      let castleMaxHp = 550;
      let windSpeed = 0;
      let catapultRecoil = 0;
      let fortLevels = [1, 0, 1, 1];
      let fortCosts = [45, 60, 50, 40];
      let activeDeckSlot = 0;

      let aimAngle = -0.62;
      let aimPower = 560;
      let dragging = false;
      let reloadTimer = 0;
      let maxReload = 1.0;
      let archerTimer = 0;
      let spawnTimer = 1.0;
      let waveRemaining = 6;
      let bannerFlash = 0;
      let bannerText = '';
      let shakeTimer = 0;
      let shakeMag = 0;
      let screenFlashAlpha = 0;
      let screenFlashColor = '#fde047';

      let projectiles = [];
      let enemyBoulders = [];
      let fireZones = [];
      let lightnings = [];
      let shockwaves = [];
      let arrows = [];
      let enemies = [];
      let debris = [];
      let particles = [];
      let floatingTexts = [];
      let ambientParticles = [];
      let craters = [];

      function getCurrentWorld() {
        const wIdx = Math.min(4, Math.floor((wave - 1) / 10));
        return WORLDS[wIdx];
      }

      function initAmbient(w, h) {
        ambientParticles = [];
        for (let i = 0; i < 42; i++) {
          ambientParticles.push({
            x: Math.random() * w,
            y: Math.random() * (h - 70),
            vx: -18 - Math.random() * 28,
            vy: (Math.random() - 0.5) * 14,
            size: 1.6 + Math.random() * 2.5,
            phase: Math.random() * Math.PI * 2
          });
        }
      }

      function addFloatingText(x, y, text, color) {
        floatingTexts.push({ x, y, text, color: color || '#fef08a', life: 1.05, vy: -42 });
      }

      function triggerShake(mag, dur) {
        shakeMag = Math.max(shakeMag, mag);
        shakeTimer = Math.max(shakeTimer, dur);
      }

      function triggerFlash(color, alpha) {
        screenFlashColor = color;
        screenFlashAlpha = Math.max(screenFlashAlpha, alpha);
      }

      function rollWaveWind() {
        const wObj = getCurrentWorld();
        windSpeed = Math.round((Math.random() * 2 - 1) * wObj.windMax);
      }

      function activateRoyalRage() {
        if (state !== 'playing' || rageCharge < 100 || rageActiveTimer > 0) return;
        rageCharge = 0;
        rageActiveTimer = 7.0;
        ammo = Math.min(maxAmmo, ammo + 4);
        triggerShake(7, 0.25);
        triggerFlash('#e879f9', 0.28);
        addFloatingText(115, (canvas.clientHeight || 480) - 210, '⚡ ROYAL RAGE! 2X SPEED & +4 ELIXIR!', '#f5d0fe');
        playSound(320, 960, 0.35, 'sawtooth', 0.13);
        buildDeckBar();
      }

      const rageBtn = deckDock.querySelector('#cc-rage-btn');
      if (rageBtn) rageBtn.onclick = activateRoyalRage;

      function startRun(worldIdx) {
        selectedWorldIdx = Math.max(0, Math.min(4, worldIdx));
        wave = selectedWorldIdx * 10 + 1;
        score = 0;
        runCrownsEarned = 0;
        runKills = 0;
        comboCount = 0;
        comboTimer = 0;
        rageCharge = 60;
        rageActiveTimer = 0;

        castleMaxHp = 550 + meta.upgrades.wallArmor * 260;
        castleHp = castleMaxHp;
        gold = 75 + meta.upgrades.warTreasury * 50;
        maxAmmo = 10 + meta.upgrades.warTreasury * 2;
        ammo = maxAmmo;
        ammoRegenTimer = 0;

        fortLevels = [1, meta.upgrades.archerSquad, 1, 1];
        fortCosts = [45, 60 + meta.upgrades.archerSquad * 25, 50, 40];

        if (!meta.deck[activeDeckSlot]) {
          const firstValid = meta.deck.findIndex((c) => Boolean(c));
          activeDeckSlot = firstValid >= 0 ? firstValid : 0;
        }

        aimAngle = -0.62;
        aimPower = 560;
        reloadTimer = 0;
        archerTimer = 0;
        spawnTimer = 0.85;
        waveRemaining = 6 + (wave % 10);
        projectiles = [];
        enemyBoulders = [];
        fireZones = [];
        lightnings = [];
        shockwaves = [];
        arrows = [];
        enemies = [];
        debris = [];
        particles = [];
        floatingTexts = [];
        craters = [];
        rollWaveWind();

        const wObj = getCurrentWorld();
        bannerText = `ARENA ${wObj.id}: ${wObj.name.toUpperCase()}`;
        bannerFlash = 2.6;
        state = 'playing';
        buildDeckBar();
        buildFortBar();
        playSound(240, 560, 0.22, 'triangle', 0.11);
      }

      function buyFortUpgrade(idx) {
        if (state !== 'playing') return;
        const cost = fortCosts[idx];
        if (gold < cost) return;
        gold -= cost;
        fortLevels[idx] += 1;
        if (idx === 3) {
          const heal = Math.round(castleMaxHp * 0.36) + 140;
          castleMaxHp += 140;
          castleHp = Math.min(castleMaxHp, castleHp + heal);
          addFloatingText(88, (canvas.clientHeight || 480) - 195, `+${heal} WALL HP`, '#4ade80');
        } else {
          addFloatingText(88, (canvas.clientHeight || 480) - 195, `LEVEL UP!`, '#fde047');
        }
        fortCosts[idx] = Math.round(fortCosts[idx] * 1.46);
        score += 55;
        buildFortBar();
        playSound(460, 780, 0.14, 'sine', 0.09);
      }

      function getEquippedCard() {
        const cardId = meta.deck[activeDeckSlot] || meta.deck.find((c) => Boolean(c)) || 'boulder';
        return CARDS[cardId] || CARDS.boulder;
      }

      // Detailed Clash-Style Card Illustration Canvas
      function drawCardMiniArt(c, cardId) {
        const g = c.getContext('2d');
        const w = c.width;
        const h = c.height;
        g.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;

        if (cardId === 'boulder') {
          const grd = g.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 20);
          grd.addColorStop(0, '#f8fafc');
          grd.addColorStop(0.65, '#64748b');
          grd.addColorStop(1, '#1e293b');
          g.fillStyle = grd;
          g.beginPath();
          g.arc(cx, cy, 17, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = '#fbbf24';
          g.lineWidth = 3;
          g.stroke();
        } else if (cardId === 'scatter') {
          [[-10, 6], [0, -9], [10, 6]].forEach(([ox, oy]) => {
            const sg = g.createRadialGradient(cx + ox - 2, cy + oy - 2, 1, cx + ox, cy + oy, 8);
            sg.addColorStop(0, '#ffffff');
            sg.addColorStop(0.5, '#38bdf8');
            sg.addColorStop(1, '#0369a1');
            g.fillStyle = sg;
            g.beginPath();
            g.arc(cx + ox, cy + oy, 7.5, 0, Math.PI * 2);
            g.fill();
          });
        } else if (cardId === 'firepot') {
          const fg = g.createRadialGradient(cx, cy + 2, 2, cx, cy, 20);
          fg.addColorStop(0, '#ffffff');
          fg.addColorStop(0.35, '#fde047');
          fg.addColorStop(0.7, '#f97316');
          fg.addColorStop(1, '#9a3412');
          g.fillStyle = fg;
          g.beginPath();
          g.arc(cx, cy + 2, 16, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#fef08a';
          g.beginPath();
          g.moveTo(cx - 8, cy - 10);
          g.lineTo(cx, cy - 22);
          g.lineTo(cx + 8, cy - 10);
          g.fill();
        } else if (cardId === 'frostorb') {
          const ig = g.createRadialGradient(cx, cy, 2, cx, cy, 20);
          ig.addColorStop(0, '#ffffff');
          ig.addColorStop(0.5, '#22d3ee');
          ig.addColorStop(1, '#0284c7');
          g.fillStyle = ig;
          g.beginPath();
          g.arc(cx, cy, 16, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = '#ffffff';
          g.lineWidth = 2.2;
          g.beginPath();
          g.moveTo(cx - 10, cy);
          g.lineTo(cx + 10, cy);
          g.moveTo(cx, cy - 10);
          g.lineTo(cx, cy + 10);
          g.stroke();
        } else if (cardId === 'chainshot') {
          g.strokeStyle = '#fde047';
          g.lineWidth = 3.5;
          g.beginPath();
          g.moveTo(cx - 11, cy - 7);
          g.lineTo(cx + 11, cy + 7);
          g.stroke();
          [[-11, -7], [11, 7]].forEach(([ox, oy]) => {
            g.fillStyle = '#334155';
            g.beginPath();
            g.arc(cx + ox, cy + oy, 8, 0, Math.PI * 2);
            g.fill();
            g.strokeStyle = '#fbbf24';
            g.lineWidth = 1.5;
            g.stroke();
          });
        } else if (cardId === 'stormcore') {
          g.fillStyle = '#7e22ce';
          g.beginPath();
          g.arc(cx, cy, 16, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = '#f5d0fe';
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(cx - 4, cy - 15);
          g.lineTo(cx + 4, cy - 2);
          g.lineTo(cx - 4, cy + 2);
          g.lineTo(cx + 6, cy + 15);
          g.stroke();
        } else {
          const mg = g.createRadialGradient(cx, cy, 3, cx, cy, 20);
          mg.addColorStop(0, '#ffffff');
          mg.addColorStop(0.4, '#fb7185');
          mg.addColorStop(0.8, '#e11d48');
          mg.addColorStop(1, '#881337');
          g.fillStyle = mg;
          g.beginPath();
          g.arc(cx, cy, 17, 0, Math.PI * 2);
          g.fill();
        }
      }

      // Clash-Style Glossy Card Deck Bar with Elixir Drop Badges & Level Ribbons
      function buildDeckBar() {
        const ammoLbl = deckDock.querySelector('#cc-ammo-label');
        const elixirFill = deckDock.querySelector('#cc-elixir-fill');
        const rBtn = deckDock.querySelector('#cc-rage-btn');
        if (ammoLbl) {
          ammoLbl.textContent = `ELIXIR: ${Math.floor(ammo)} / ${maxAmmo}`;
        }
        if (elixirFill) {
          elixirFill.style.width = `${Math.min(100, (ammo / maxAmmo) * 100)}%`;
        }
        if (rBtn) {
          const ready = rageCharge >= 100 && rageActiveTimer <= 0;
          rBtn.textContent = rageActiveTimer > 0 ? `⚡ RAGING (${rageActiveTimer.toFixed(1)}s)` : (ready ? '⚡ RAGE READY! [G]' : `⚡ RAGE ${Math.floor(rageCharge)}%`);
          rBtn.style.opacity = ready || rageActiveTimer > 0 ? '1' : '0.6';
          rBtn.style.animation = ready ? 'ccRageGlow 1.1s infinite' : 'none';
        }

        const holder = deckDock.querySelector('#cc-deck-slots');
        if (!holder) return;
        holder.innerHTML = '';

        for (let i = 0; i < 4; i++) {
          const cid = meta.deck[i];
          const card = cid ? CARDS[cid] : null;
          const active = i === activeDeckSlot;
          const canAfford = !card || ammo >= card.ammoCost;
          const rStyle = card ? RARITY_STYLES[card.rarity] : null;
          const cLv = card ? (meta.cardLevels[card.id] || 1) : 1;

          const slot = document.createElement('button');
          slot.type = 'button';
          slot.className = `cc-clash-card ${active && card ? 'cc-clash-card-active' : ''}`;
          slot.style.cssText = `
            width: 86px;
            height: 108px;
            border-radius: 13px;
            padding: 4px;
            border: 2.5px solid ${active ? '#fde047' : (rStyle ? rStyle.border : '#57534e')};
            background: ${rStyle ? rStyle.frame : 'linear-gradient(180deg,#44403c,#292524)'};
            box-shadow: ${active ? `0 0 18px ${rStyle ? rStyle.glow : '#fbbf24'}, 0 5px 0 #0c0a09` : '0 5px 0 #0c0a09'};
            cursor: ${card ? 'pointer' : 'default'};
            opacity: ${canAfford ? '1' : '0.52'};
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
          `;

          if (card) {
            // Top-left Pink Elixir Drop Badge (Iconic Clash look!)
            const elixirBadge = document.createElement('div');
            elixirBadge.style.cssText = `
              position: absolute;
              top: -7px;
              left: -6px;
              width: 24px;
              height: 24px;
              border-radius: 50% 50% 50% 10%;
              transform: rotate(-45deg);
              background: radial-gradient(circle at 35% 35%, #f5d0fe, #c026d3 65%, #701a75);
              border: 2px solid #ffffff;
              box-shadow: 0 2px 6px rgba(0,0,0,0.65);
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 2;
            `;
            elixirBadge.innerHTML = `<span style="transform:rotate(45deg);font-size:11px;font-weight:900;color:#fff;text-shadow:0 1px 2px #000;">${card.ammoCost}</span>`;

            // Top-right Hotkey Tag
            const keyTag = document.createElement('div');
            keyTag.style.cssText = 'position:absolute;top:3px;right:5px;background:rgba(15,23,42,0.8);color:#fde047;font-size:9px;font-weight:900;padding:1px 5px;border-radius:5px;';
            keyTag.textContent = `[${i + 1}]`;

            // Inner Glossy Artwork Plate
            const innerBox = document.createElement('div');
            innerBox.style.cssText = `width:100%;height:58px;border-radius:9px;background:${rStyle.inner};display:flex;align-items:center;justify-content:center;box-shadow:inset 0 2px 4px rgba(255,255,255,0.85), inset 0 -3px 6px rgba(0,0,0,0.2);position:relative;overflow:hidden;`;

            // Glossy diagonal shine overlay
            const gloss = document.createElement('div');
            gloss.style.cssText = 'position:absolute;top:-10px;left:-15px;width:90px;height:26px;background:rgba(255,255,255,0.42);transform:rotate(-22deg);pointer-events:none;';
            innerBox.appendChild(gloss);

            const art = document.createElement('canvas');
            art.width = 48;
            art.height = 48;
            drawCardMiniArt(art, card.id);
            innerBox.appendChild(art);

            // Bottom Level & Name Banner
            const footer = document.createElement('div');
            footer.style.cssText = 'width:100%;text-align:center;padding-top:2px;';
            footer.innerHTML = `
              <div style="font-size:9px;font-weight:900;color:#fde047;text-shadow:0 1px 2px #000;letter-spacing:0.03em;">LVL ${cLv}</div>
              <div style="font-size:9.5px;font-weight:900;color:#ffffff;text-shadow:0 1px 2px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${card.name}</div>
            `;

            slot.append(elixirBadge, keyTag, innerBox, footer);
            slot.onclick = () => {
              activeDeckSlot = i;
              buildDeckBar();
              playSound(560, 760, 0.06, 'sine', 0.05);
            };
          } else {
            slot.innerHTML = `<div style="font-size:9px;color:#a8a29e;font-weight:900;">[${i + 1}]</div><div style="font-size:22px;color:#78716c;font-weight:900;">+</div><div style="font-size:9px;color:#a8a29e;font-weight:800;">EMPTY</div>`;
          }
          holder.appendChild(slot);
        }
      }

      const fortDefs = [
        { key: 'Q', name: 'Heavy Stone', icon: '🪨' },
        { key: 'W', name: 'Archers', icon: '🏹' },
        { key: 'E', name: 'Fast Crew', icon: '⚙️' },
        { key: 'T', name: 'Repair Wall', icon: '🛡️' }
      ];
      function buildFortBar() {
        const holder = fortDock.querySelector('#cc-fort-btns');
        if (!holder) return;
        holder.innerHTML = '';
        fortDefs.forEach((f, idx) => {
          const canBuy = gold >= fortCosts[idx];
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'cc-clash-btn';
          b.style.cssText = `
            background: ${canBuy ? 'linear-gradient(180deg,#3b82f6 0%,#1d4ed8 100%)' : 'linear-gradient(180deg,#3f3f46,#27272a)'};
            border: 2px solid ${canBuy ? '#93c5fd' : '#52525b'};
            box-shadow: 0 4px 0 ${canBuy ? '#1e3a8a' : '#18181b'};
            border-radius: 11px;
            padding: 6px 10px;
            color: ${canBuy ? '#ffffff' : '#a1a1aa'};
            font-size: 11px;
            font-weight: 900;
            cursor: ${canBuy ? 'pointer' : 'not-allowed'};
            text-align: left;
            min-width: 100px;
            text-shadow: 0 1px 2px rgba(0,0,0,0.8);
          `;
          b.innerHTML = `<div style="color:#fde047;font-size:10px;">[${f.key}] ${f.icon} ${f.name} Lv.${fortLevels[idx]}</div><div style="font-size:11.5px;margin-top:2px;">🪙 ${fortCosts[idx]}g</div>`;
          b.onclick = () => buyFortUpgrade(idx);
          holder.appendChild(b);
        });
      }

      function fireCatapult() {
        if (state !== 'playing' || reloadTimer > 0) return;
        const card = getEquippedCard();
        if (ammo < card.ammoCost) {
          addFloatingText(115, (canvas.clientHeight || 480) - 185, 'NOT ENOUGH ELIXIR!', '#f472b6');
          playSound(140, 90, 0.14, 'square', 0.08);
          return;
        }
        ammo -= card.ammoCost;
        buildDeckBar();

        const groundY = (canvas.clientHeight || 480) - 74;
        const originX = 112;
        const originY = groundY - 102;

        const cLv = meta.cardLevels[card.id] || 1;
        const cardLvMult = 1 + (cLv - 1) * 0.22;
        const metaDmgBonus = 1 + meta.upgrades.heavyRocks * 0.25;
        const inRunDmg = 64 + (fortLevels[0] - 1) * 36;
        const rageDmgMult = rageActiveTimer > 0 ? 1.45 : 1.0;
        const totalBaseDmg = inRunDmg * metaDmgBonus * card.dmgMult * cardLvMult * rageDmgMult;
        const bonusSplash = meta.upgrades.heavyRocks * 4 + (fortLevels[0] - 1) * 7;

        if (card.id === 'scatter') {
          [-0.085, 0, 0.085].forEach((offset) => {
            projectiles.push({
              x: originX, y: originY,
              vx: Math.cos(aimAngle + offset) * (aimPower * 0.96),
              vy: Math.sin(aimAngle + offset) * (aimPower * 0.96),
              r: 7.5, dmg: Math.round(totalBaseDmg), splash: card.splash + bonusSplash * 0.5,
              cardId: card.id, trail: [], spin: 0
            });
          });
        } else {
          projectiles.push({
            x: originX, y: originY,
            vx: Math.cos(aimAngle) * aimPower,
            vy: Math.sin(aimAngle) * aimPower,
            r: card.id === 'meteor' ? 14 : 10,
            dmg: Math.round(totalBaseDmg),
            splash: card.splash + bonusSplash,
            cardId: card.id,
            trail: [],
            spin: 0
          });
        }

        catapultRecoil = 1.0;
        for (let s = 0; s < 8; s++) {
          particles.push({
            x: originX + (Math.random() - 0.5) * 14,
            y: originY + (Math.random() - 0.5) * 14,
            vx: 30 + Math.random() * 80,
            vy: -30 - Math.random() * 60,
            color: rageActiveTimer > 0 ? 'rgba(240, 171, 252, 0.78)' : 'rgba(248, 250, 252, 0.68)',
            size: 5 + Math.random() * 5,
            life: 0.35 + Math.random() * 0.2
          });
        }

        const speedMult = (1 + meta.upgrades.fastReload * 0.11) * (1 + (fortLevels[2] - 1) * 0.14) * (rageActiveTimer > 0 ? 1.85 : 1.0);
        maxReload = Math.max(0.24, (1.08 * card.cdMult) / speedMult);
        reloadTimer = maxReload;
        triggerShake(3.8, 0.12);
        playSound(170, 72, 0.18, 'sawtooth', 0.1);
      }

      // Modal Rendering (Clean Start Screen without save-slots + Clash Card & Castle Workshop)
      function renderModal(mode) {
        overlay.style.display = 'flex';
        if (mode === 'menu') {
          const totalUpgrades = Object.values(meta.upgrades).reduce((a, b) => a + b, 0);
          modal.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:2px solid #44403c;padding-bottom:12px;margin-bottom:14px;">
              <div>
                <h1 style="margin:0;font-size:25px;color:#fde047;letter-spacing:0.03em;text-shadow:0 2px 0 #78350f;">🏰 CASTLE CATAPULT</h1>
                <div style="font-size:12px;color:#bfdbfe;font-weight:700;">Clash Siege Cards • Royal Rage • 5 Arenas (50 Waves)</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <div style="background:linear-gradient(180deg,#1e3a8a,#172554);border:2px solid #60a5fa;border-radius:11px;padding:6px 12px;font-size:12px;font-weight:900;">
                  👑 ${meta.crowns} Crowns
                </div>
                <div style="background:linear-gradient(180deg,#065f46,#022c22);border:2px solid #34d399;border-radius:11px;padding:6px 12px;font-size:12px;font-weight:900;">
                  💎 ${meta.gems} Gems
                </div>
                <div style="background:#292524;border:2px solid #f59e0b;border-radius:11px;padding:6px 12px;font-size:12px;font-weight:900;">
                  🏆 Best: ${highScore} &nbsp;|&nbsp; ⏱️ ${formatTime(totalPlaytime)}
                </div>
              </div>
            </div>

            <div style="font-size:11.5px;font-weight:900;color:#fde047;letter-spacing:0.05em;margin-bottom:8px;">CHOOSE YOUR BATTLE ARENA (CLEAR WAVE 10 TO UNLOCK NEXT ARENA)</div>
            <div id="cc-world-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin-bottom:16px;"></div>

            <div style="background:rgba(15,23,42,0.65);border:2px solid #3b82f6;border-radius:14px;padding:10px 14px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <div style="font-size:11px;font-weight:900;color:#93c5fd;">ACTIVE BATTLE DECK</div>
                <div style="font-size:12px;color:#e2e8f0;font-weight:700;">Upgrade Clash Cards & Fortress Towers with Crowns & Gems!</div>
              </div>
              <div id="cc-menu-deck-preview" style="display:flex;gap:6px;"></div>
            </div>

            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button id="cc-start-btn" class="cc-clash-btn" type="button" style="padding:14px 32px;border-radius:14px;border:2.5px solid #fef9c3;background:linear-gradient(180deg,#fde047 0%,#f59e0b 52%,#b45309 100%);color:#1c1917;font-weight:900;font-size:16px;cursor:pointer;box-shadow:0 6px 0 #78350f, 0 10px 24px rgba(245,158,11,0.5);">⚔️ BATTLE! (ARENA ${selectedWorldIdx + 1})</button>
              <button id="cc-open-armory" class="cc-clash-btn" type="button" style="padding:14px 24px;border-radius:14px;border:2.5px solid #93c5fd;background:linear-gradient(180deg,#3b82f6 0%,#1d4ed8 100%);color:#ffffff;font-weight:900;font-size:15px;cursor:pointer;box-shadow:0 6px 0 #1e3a8a;">🃏 CARDS & UPGRADES (Lv.${totalUpgrades})</button>
            </div>
          `;

          // Mini Deck Preview on Menu
          const previewHolder = modal.querySelector('#cc-menu-deck-preview');
          meta.deck.forEach((cid) => {
            if (!cid || !CARDS[cid]) return;
            const cObj = CARDS[cid];
            const rSt = RARITY_STYLES[cObj.rarity];
            const badge = document.createElement('div');
            badge.style.cssText = `width:44px;height:52px;border-radius:8px;background:${rSt.frame};border:1.5px solid ${rSt.border};padding:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;`;
            const mini = document.createElement('canvas');
            mini.width = 30;
            mini.height = 30;
            drawCardMiniArt(mini, cObj.id);
            badge.appendChild(mini);
            const lvTag = document.createElement('div');
            lvTag.style.cssText = 'font-size:8px;font-weight:900;color:#fff;text-shadow:0 1px 1px #000;';
            lvTag.textContent = `Lv.${meta.cardLevels[cObj.id] || 1}`;
            badge.appendChild(lvTag);
            previewHolder.appendChild(badge);
          });

          // Arena Grid
          const grid = modal.querySelector('#cc-world-grid');
          WORLDS.forEach((w, idx) => {
            const unlocked = w.id <= meta.highestWorld;
            const selected = idx === selectedWorldIdx;
            const card = document.createElement('div');
            card.className = 'cc-clash-btn';
            card.style.cssText = `
              border-radius: 14px;
              padding: 11px;
              border: 2.5px solid ${selected ? '#fde047' : (unlocked ? '#3b82f6' : '#3f3f46')};
              background: ${selected ? 'linear-gradient(180deg,#1e3a8a,#172554)' : '#231f1e'};
              box-shadow: ${selected ? '0 4px 0 #0f172a, 0 0 16px rgba(253,224,71,0.4)' : '0 4px 0 #0c0a09'};
              opacity: ${unlocked ? '1' : '0.45'};
              cursor: ${unlocked ? 'pointer' : 'not-allowed'};
            `;
            card.innerHTML = `
              <div style="font-size:10px;font-weight:900;color:${unlocked ? '#fde047' : '#a1a1aa'};">${unlocked ? 'ARENA ' + w.id : '🔒 LOCKED'}</div>
              <div style="font-size:13.5px;font-weight:900;margin:3px 0;color:#fff;">${w.name}</div>
              <div style="font-size:10px;color:#cbd5e1;font-weight:700;">${w.subtitle}</div>
            `;
            if (unlocked) {
              card.onclick = () => {
                selectedWorldIdx = idx;
                renderModal('menu');
              };
            }
            grid.appendChild(card);
          });

          modal.querySelector('#cc-start-btn').onclick = () => {
            overlay.style.display = 'none';
            startRun(selectedWorldIdx);
          };
          modal.querySelector('#cc-open-armory').onclick = () => renderModal('armory');
        } else if (mode === 'armory') {
          const wallLv = meta.upgrades.wallArmor || 0;
          const rockLv = meta.upgrades.heavyRocks || 0;
          const archLv = meta.upgrades.archerSquad || 0;
          const totalPower = 100 + Object.values(meta.upgrades).reduce((a, b) => a + b * 24, 0);

          modal.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #44403c;padding-bottom:10px;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
              <div>
                <h2 style="margin:0;color:#fde047;font-size:21px;text-shadow:0 2px 0 #78350f;">🃏 CLASH CARDS & CASTLE WORKSHOP</h2>
                <div style="font-size:12px;color:#bfdbfe;font-weight:700;">Level up your Clash Cards & Fortress Towers for massive power!</div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <div style="background:#1e3a8a;border:2px solid #60a5fa;border-radius:10px;padding:6px 11px;font-size:12px;font-weight:900;">
                  🛡️ Power: ${totalPower}
                </div>
                <div style="background:#451a03;border:2px solid #fde047;border-radius:10px;padding:6px 12px;font-size:12.5px;font-weight:900;color:#fde047;">
                  👑 ${meta.crowns}
                </div>
                <div style="background:#022c22;border:2px solid #34d399;border-radius:10px;padding:6px 12px;font-size:12.5px;font-weight:900;color:#6ee7b7;">
                  💎 ${meta.gems}
                </div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:14px;">
              <div>
                <div style="font-size:11px;font-weight:900;letter-spacing:0.06em;color:#fde047;margin-bottom:8px;">FORTRESS UPGRADES</div>
                <div id="cc-meta-upgs" style="display:flex;flex-direction:column;gap:8px;"></div>
              </div>

              <div style="display:flex;flex-direction:column;gap:10px;">
                <div style="background:#172554;border:2px solid #3b82f6;border-radius:13px;padding:9px;">
                  <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:900;color:#fde047;margin-bottom:5px;">
                    <span>LIVE CASTLE PREVIEW</span>
                    <span>Wall Lv.${wallLv} • Rock Lv.${rockLv} • Archers Lv.${archLv}</span>
                  </div>
                  <canvas id="cc-castle-preview" width="320" height="106" style="width:100%;height:106px;border-radius:9px;background:linear-gradient(180deg,#0f172a,#2563eb);display:block;"></canvas>
                </div>

                <div>
                  <div style="font-size:11px;font-weight:900;letter-spacing:0.06em;color:#fde047;margin-bottom:5px;">BATTLE DECK (CLICK CARD TO UNEQUIP)</div>
                  <div id="cc-armory-deck" style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:8px;"></div>
                  <div style="font-size:11px;font-weight:900;letter-spacing:0.06em;color:#fde047;margin-bottom:5px;">CLASH CARD COLLECTION (UNLOCK & LEVEL UP!)</div>
                  <div id="cc-card-pool" style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;max-height:205px;overflow-y:auto;padding-right:3px;"></div>
                </div>
              </div>
            </div>

            <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px;">
              <button id="cc-armory-back" class="cc-clash-btn" type="button" style="padding:11px 26px;border-radius:12px;border:2px solid #fef9c3;background:linear-gradient(180deg,#fde047,#f59e0b);color:#1c1917;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 4px 0 #78350f;">✓ DONE</button>
            </div>
          `;

          // Live Castle Preview
          const prevCanvas = modal.querySelector('#cc-castle-preview');
          if (prevCanvas) {
            const pg = prevCanvas.getContext('2d');
            pg.fillStyle = '#15803d';
            pg.fillRect(0, 86, 320, 20);
            pg.fillStyle = wallLv >= 6 ? '#94a3b8' : (wallLv >= 3 ? '#78716c' : '#854d0e');
            pg.fillRect(36, 30, 94, 56);
            if (wallLv >= 2) {
              pg.strokeStyle = '#fde047';
              pg.lineWidth = 2;
              pg.strokeRect(36, 30, 94, 56);
            }
            for (let bx = 34; bx <= 116; bx += 20) {
              pg.fillStyle = wallLv >= 6 ? '#cbd5e1' : '#a8a29e';
              pg.fillRect(bx, 20, 13, 10);
            }
            const archerCount = archLv === 0 ? 0 : Math.min(4, 1 + Math.floor(archLv / 3));
            for (let a = 0; a < archerCount; a++) {
              pg.fillStyle = '#fde047';
              pg.beginPath();
              pg.arc(48 + a * 16, 15, 4, 0, Math.PI * 2);
              pg.fill();
            }
            pg.strokeStyle = '#f59e0b';
            pg.lineWidth = 4;
            pg.beginPath();
            pg.moveTo(106, 28);
            pg.lineTo(132, 12);
            pg.stroke();
            pg.fillStyle = rockLv >= 4 ? '#fb923c' : '#f8fafc';
            pg.beginPath();
            pg.arc(134, 11, 6 + Math.min(5, rockLv * 0.4), 0, Math.PI * 2);
            pg.fill();

            pg.fillStyle = '#ffffff';
            pg.font = 'bold 11px system-ui,sans-serif';
            pg.fillText(`Wall HP: ${550 + wallLv * 260}`, 152, 46);
            pg.fillText(`Catapult Power: +${rockLv * 25}%`, 152, 64);
            pg.fillText(`Princess Archers: ${archerCount}`, 152, 82);
          }

          // Fortress Upgrades List
          const upgList = modal.querySelector('#cc-meta-upgs');
          META_UPGRADES.forEach((u) => {
            const lv = meta.upgrades[u.id] || 0;
            const maxed = lv >= u.max;
            const cost = getMetaUpgradeCost(u, lv);
            const canBuy = !maxed && meta.crowns >= cost;
            const pct = Math.round((lv / u.max) * 100);

            const row = document.createElement('div');
            row.style.cssText = `background:${canBuy ? 'linear-gradient(90deg,#1e293b,#1e3a8a)' : '#231f1e'};border:2px solid ${canBuy ? '#60a5fa' : '#44403c'};border-radius:12px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;gap:10px;`;
            row.innerHTML = `
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="font-size:13px;font-weight:900;color:#fff;">${u.name}</span>
                  <span style="font-size:9px;font-weight:900;padding:2px 6px;border-radius:5px;background:rgba(0,0,0,0.5);color:${u.color};border:1px solid ${u.color};">${u.badge}</span>
                  <span style="font-size:11px;font-weight:900;color:#fde047;">Lv.${lv}/${u.max}</span>
                </div>
                <div style="font-size:11px;font-weight:800;color:${u.color};margin-top:3px;">${u.effectText(lv)}</div>
                <div style="font-size:10px;color:#cbd5e1;margin-top:1px;">${maxed ? 'Max Level!' : u.nextText()}</div>
                <div style="height:6px;background:#0f172a;border-radius:4px;margin-top:5px;overflow:hidden;">
                  <div style="width:${pct}%;height:100%;background:${u.color};"></div>
                </div>
              </div>
              <button class="cc-clash-btn" type="button" style="padding:8px 12px;border-radius:10px;border:2px solid ${canBuy ? '#fef9c3' : '#52525b'};background:${maxed ? '#3f3f46' : (canBuy ? 'linear-gradient(180deg,#fde047,#f59e0b)' : '#3f3f46')};color:${canBuy ? '#1c1917' : '#a8a29e'};font-weight:900;font-size:12px;cursor:${canBuy ? 'pointer' : 'not-allowed'};white-space:nowrap;box-shadow:${canBuy ? '0 3px 0 #78350f' : 'none'};">
                ${maxed ? 'MAXED' : 'Upgrade\n👑 ' + cost}
              </button>
            `;
            const btn = row.querySelector('button');
            if (canBuy) {
              btn.onclick = () => {
                meta.crowns -= cost;
                meta.upgrades[u.id] = lv + 1;
                persistAll();
                playSound(480, 780, 0.15, 'sine', 0.1);
                renderModal('armory');
              };
            }
            upgList.appendChild(row);
          });

          // Clash-Style Equipped Deck in Workshop
          const deckDiv = modal.querySelector('#cc-armory-deck');
          for (let i = 0; i < 4; i++) {
            const cid = meta.deck[i];
            const cObj = cid ? CARDS[cid] : null;
            const rSt = cObj ? RARITY_STYLES[cObj.rarity] : null;
            const sDiv = document.createElement('div');
            sDiv.className = cObj ? 'cc-clash-card' : '';
            sDiv.style.cssText = `
              border: 2px solid ${rSt ? rSt.border : '#57534e'};
              background: ${rSt ? rSt.frame : '#292524'};
              border-radius: 11px;
              padding: 5px;
              text-align: center;
              min-height: 72px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              cursor: ${cObj ? 'pointer' : 'default'};
              box-shadow: 0 3px 0 #0c0a09;
            `;
            if (cObj) {
              const art = document.createElement('canvas');
              art.width = 34;
              art.height = 34;
              drawCardMiniArt(art, cObj.id);
              sDiv.appendChild(art);
              const nm = document.createElement('div');
              nm.style.cssText = 'font-size:9px;font-weight:900;margin-top:2px;color:#fff;text-shadow:0 1px 2px #000;';
              nm.textContent = `${cObj.name} Lv.${meta.cardLevels[cObj.id] || 1}`;
              sDiv.appendChild(nm);
              sDiv.title = 'Click to remove from deck';
              sDiv.onclick = () => {
                const equippedCount = meta.deck.filter(Boolean).length;
                if (equippedCount <= 1) return;
                meta.deck[i] = null;
                persistAll();
                buildDeckBar();
                renderModal('armory');
              };
            } else {
              sDiv.innerHTML = `<div style="font-size:10px;color:#a8a29e;font-weight:800;">Slot ${i + 1}<br>Empty</div>`;
            }
            deckDiv.appendChild(sDiv);
          }

          // Clash-Style Card Collection with Level-Up (Gems) & Equip
          const poolDiv = modal.querySelector('#cc-card-pool');
          Object.values(CARDS).forEach((cObj) => {
            const unlocked = meta.unlockedCards.includes(cObj.id);
            const equipped = meta.deck.includes(cObj.id);
            const canUnlock = !unlocked && meta.crowns >= cObj.costCrowns;
            const rSt = RARITY_STYLES[cObj.rarity];
            const cLv = meta.cardLevels[cObj.id] || 1;
            const gemUpgradeCost = cLv * 8;
            const canLevelUp = unlocked && cLv < 10 && meta.gems >= gemUpgradeCost;

            const item = document.createElement('div');
            item.style.cssText = `
              background: linear-gradient(180deg, #1e293b, #0f172a);
              border: 2px solid ${equipped ? '#fde047' : rSt.border};
              border-radius: 12px;
              padding: 7px;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              gap: 5px;
              box-shadow: 0 3px 0 #090d16;
            `;

            const head = document.createElement('div');
            head.style.cssText = 'display:flex;align-items:center;gap:7px;';
            const artWrap = document.createElement('div');
            artWrap.style.cssText = `width:38px;height:42px;border-radius:8px;background:${rSt.frame};padding:2px;display:flex;align-items:center;justify-content:center;flex-shrink:0;`;
            const art = document.createElement('canvas');
            art.width = 32;
            art.height = 32;
            drawCardMiniArt(art, cObj.id);
            artWrap.appendChild(art);
            head.appendChild(artWrap);

            const info = document.createElement('div');
            info.innerHTML = `
              <div style="font-size:11px;font-weight:900;color:#fff;">${cObj.name} <span style="color:#fde047;">Lv.${cLv}</span></div>
              <div style="font-size:9px;font-weight:800;color:${cObj.color};">${cObj.ammoCost}💧 Elixir • ${cObj.rarity}</div>
            `;
            head.appendChild(info);

            const desc = document.createElement('div');
            desc.style.cssText = 'font-size:9.5px;color:#cbd5e1;line-height:1.25;';
            desc.textContent = cObj.desc;

            const btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex;gap:5px;';

            const act = document.createElement('button');
            act.type = 'button';
            act.className = 'cc-clash-btn';
            act.style.cssText = 'flex:1;padding:5px;border-radius:7px;border:none;font-size:10px;font-weight:900;cursor:pointer;';
            if (!unlocked) {
              act.textContent = `Unlock 👑 ${cObj.costCrowns}`;
              act.style.background = canUnlock ? 'linear-gradient(180deg,#fde047,#f59e0b)' : '#3f3f46';
              act.style.color = canUnlock ? '#1c1917' : '#a1a1aa';
              act.onclick = () => {
                if (!canUnlock) return;
                meta.crowns -= cObj.costCrowns;
                meta.unlockedCards.push(cObj.id);
                const emptyIdx = meta.deck.findIndex((x) => !x);
                if (emptyIdx >= 0) meta.deck[emptyIdx] = cObj.id;
                persistAll();
                buildDeckBar();
                playSound(520, 820, 0.18, 'triangle', 0.1);
                renderModal('armory');
              };
              btnRow.appendChild(act);
            } else {
              if (equipped) {
                act.textContent = '✓ In Deck';
                act.style.background = '#15803d';
                act.style.color = '#fff';
              } else {
                act.textContent = '+ Equip';
                act.style.background = '#2563eb';
                act.style.color = '#fff';
                act.onclick = () => {
                  const emptyIdx = meta.deck.findIndex((x) => !x);
                  if (emptyIdx >= 0) meta.deck[emptyIdx] = cObj.id;
                  else meta.deck[3] = cObj.id;
                  persistAll();
                  buildDeckBar();
                  renderModal('armory');
                };
              }
              btnRow.appendChild(act);

              if (cLv < 10) {
                const upgCardBtn = document.createElement('button');
                upgCardBtn.type = 'button';
                upgCardBtn.className = 'cc-clash-btn';
                upgCardBtn.style.cssText = `padding:5px 7px;border-radius:7px;border:none;font-size:10px;font-weight:900;cursor:${canLevelUp ? 'pointer' : 'not-allowed'};background:${canLevelUp ? 'linear-gradient(180deg,#34d399,#059669)' : '#3f3f46'};color:${canLevelUp ? '#fff' : '#a1a1aa'};`;
                upgCardBtn.textContent = `⬆ 💎${gemUpgradeCost}`;
                upgCardBtn.title = '+22% Card Damage';
                if (canLevelUp) {
                  upgCardBtn.onclick = () => {
                    meta.gems -= gemUpgradeCost;
                    meta.cardLevels[cObj.id] = cLv + 1;
                    persistAll();
                    buildDeckBar();
                    playSound(600, 920, 0.16, 'sine', 0.1);
                    renderModal('armory');
                  };
                }
                btnRow.appendChild(upgCardBtn);
              }
            }

            item.append(head, desc, btnRow);
            poolDiv.appendChild(item);
          });

          modal.querySelector('#cc-armory-back').onclick = () => {
            if (castleHp > 0 && wave >= 1 && state === 'armory' && (enemies.length + waveRemaining > 0 || score > 0)) {
              overlay.style.display = 'none';
              state = 'playing';
              buildDeckBar();
            } else {
              renderModal('menu');
            }
          };
        } else if (mode === 'help') {
          modal.innerHTML = `
            <h2 style="margin:0 0 10px;color:#fde047;">📜 CLASH SIEGE BATTLE GUIDE</h2>
            <ul style="font-size:13px;line-height:1.65;color:#e2e8f0;padding-left:18px;margin:0 0 16px;">
              <li><strong>Clash Elixir Cards:</strong> <em>Royal Boulder</em> costs 0 Elixir for unlimited shots, while tactical spell cards (<em>Triple Split, Fireball Barrel, Freeze Spell, Electro Zap, Mega Meteor</em>) spend regenerating <strong>Elixir</strong>.</li>
              <li><strong>Royal Rage [G]:</strong> Defeating enemies charges your pink <strong>Royal Rage</strong> meter. Activate it for +4 instant Elixir, 1.85x reload speed, and +45% shot damage!</li>
              <li><strong>Upgrade Cards & Towers:</strong> Earn <strong>Crowns</strong> and <strong>Gems</strong> in battle to level up your Clash Cards (+22% damage per level) and upgrade your Fortress Towers.</li>
              <li><strong>Controls:</strong> Drag & release on the battlefield (or <strong>Arrows/WASD + Space</strong>) to aim and launch. Press <strong>1–4</strong> for cards, <strong>Q/W/E/T</strong> for gold upgrades, and <strong>G</strong> for Royal Rage.</li>
            </ul>
            <button id="cc-help-ok" class="cc-clash-btn" type="button" style="padding:10px 24px;border-radius:11px;border:2px solid #fef9c3;background:linear-gradient(180deg,#fde047,#f59e0b);color:#1c1917;font-weight:900;cursor:pointer;">Resume Battle</button>
          `;
          modal.querySelector('#cc-help-ok').onclick = () => {
            overlay.style.display = 'none';
            state = 'playing';
          };
        } else if (mode === 'gameover' || mode === 'victory') {
          const isWin = mode === 'victory';
          const gemsEarned = Math.max(3, Math.floor(wave * 1.4));
          meta.gems += gemsEarned;
          persistAll();
          modal.innerHTML = `
            <div style="text-align:center;">
              <h2 style="margin:0 0 6px;font-size:25px;color:${isWin ? '#4ade80' : '#f87171'};text-shadow:0 2px 0 #000;">
                ${isWin ? '🏆 THREE-CROWN VICTORY!' : '💥 ROYAL TOWER DESTROYED!'}
              </h2>
              <p style="margin:0 0 14px;font-size:13px;color:#cbd5e1;font-weight:700;">
                Reached <strong>Wave ${wave}</strong> (${getCurrentWorld().name}) &nbsp;•&nbsp; Enemies Defeated: <strong>${runKills}</strong>
              </p>
              <div style="background:linear-gradient(180deg,#1e3a8a,#172554);border:2.5px solid #fde047;border-radius:15px;padding:14px;margin-bottom:16px;display:inline-block;min-width:310px;box-shadow:0 5px 0 #0f172a;">
                <div style="font-size:11px;color:#93c5fd;font-weight:900;">ARENA CHEST REWARDS</div>
                <div style="font-size:24px;font-weight:900;color:#fde047;margin:5px 0;">+👑 ${runCrownsEarned} Crowns &nbsp; +💎 ${gemsEarned} Gems</div>
                <div style="font-size:11px;color:#e2e8f0;font-weight:700;">Bank: 👑 ${meta.crowns} Crowns • 💎 ${meta.gems} Gems</div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button id="cc-go-armory" class="cc-clash-btn" type="button" style="padding:12px 24px;border-radius:12px;border:2px solid #fef9c3;background:linear-gradient(180deg,#fde047,#f59e0b);color:#1c1917;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 4px 0 #78350f;">🃏 Upgrade Cards & Towers</button>
                <button id="cc-go-retry" class="cc-clash-btn" type="button" style="padding:12px 22px;border-radius:12px;border:2px solid #93c5fd;background:linear-gradient(180deg,#3b82f6,#1d4ed8);color:#ffffff;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 4px 0 #1e3a8a;">↻ Battle Again [R]</button>
              </div>
            </div>
          `;
          modal.querySelector('#cc-go-armory').onclick = () => renderModal('armory');
          modal.querySelector('#cc-go-retry').onclick = () => {
            overlay.style.display = 'none';
            startRun(selectedWorldIdx);
          };
        }
      }

      // Enemy Spawning
      function spawnEnemy() {
        const w = canvas.clientWidth || 760;
        const world = getCurrentWorld();
        const localWave = ((wave - 1) % 10) + 1;
        const isBoss = localWave === 10 && waveRemaining === 0;
        const pool = world.enemyPool;
        const kind = isBoss ? 'boss' : pool[Math.floor(Math.random() * pool.length)];

        const scaleHp = world.hpMult * (1 + (localWave - 1) * 0.16);
        const scaleDmg = world.dmgMult * (1 + (localWave - 1) * 0.1);

        const specs = {
          footman:     { hp: 80,   speed: 56, dmg: 15, r: 15, gold: 14, armor: 0.0,  flying: false, ranged: false },
          shieldman:   { hp: 165,  speed: 42, dmg: 20, r: 17, gold: 22, armor: 0.50, flying: false, ranged: false },
          ram:         { hp: 290,  speed: 31, dmg: 42, r: 24, gold: 34, armor: 0.35, flying: false, ranged: false },
          bomber:      { hp: 90,   speed: 84, dmg: 70, r: 15, gold: 24, armor: 0.0,  flying: false, ranged: false },
          trebuchet:   { hp: 220,  speed: 24, dmg: 28, r: 22, gold: 42, armor: 0.2,  flying: false, ranged: true },
          wyvern:      { hp: 135,  speed: 64, dmg: 26, r: 18, gold: 36, armor: 0.0,  flying: true,  ranged: false },
          frostgiant:  { hp: 410,  speed: 27, dmg: 52, r: 27, gold: 48, armor: 0.3,  flying: false, ranged: false },
          siegetower:  { hp: 560,  speed: 21, dmg: 68, r: 32, gold: 68, armor: 0.4,  flying: false, ranged: false },
          necromancer: { hp: 230,  speed: 36, dmg: 38, r: 18, gold: 50, armor: 0.1,  flying: false, ranged: true },
          drake:       { hp: 360,  speed: 55, dmg: 58, r: 25, gold: 74, armor: 0.2,  flying: true,  ranged: false },
          boss:        { hp: 1550, speed: 19, dmg: 115, r: 38, gold: 230, armor: 0.45, flying: false, ranged: false }
        };

        const sp = specs[kind] || specs.footman;
        const maxHp = Math.round(sp.hp * scaleHp);
        enemies.push({
          x: w + 35,
          flyY: sp.flying ? (115 + Math.random() * 55) : 0,
          kind,
          isBoss,
          flying: sp.flying,
          ranged: sp.ranged,
          hp: maxHp,
          maxHp,
          speed: sp.speed * (0.94 + Math.random() * 0.14),
          dmg: Math.round(sp.dmg * scaleDmg),
          r: sp.r,
          gold: Math.round(sp.gold * world.goldMult * (1 + meta.upgrades.warTreasury * 0.16)),
          armor: sp.armor,
          slowTimer: 0,
          atkCd: 1.5,
          walkPhase: Math.random() * 6.28
        });
      }

      // Main Simulation Update
      function update(dt) {
        totalPlaytime += dt;
        const w = canvas.clientWidth || 760;
        const groundY = (canvas.clientHeight || 480) - 74;

        if (reloadTimer > 0) reloadTimer = Math.max(0, reloadTimer - dt);
        if (bannerFlash > 0) bannerFlash = Math.max(0, bannerFlash - dt);
        if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
        if (catapultRecoil > 0) catapultRecoil = Math.max(0, catapultRecoil - dt * 4.5);
        if (screenFlashAlpha > 0) screenFlashAlpha = Math.max(0, screenFlashAlpha - dt * 2.4);
        if (comboTimer > 0) {
          comboTimer = Math.max(0, comboTimer - dt);
          if (comboTimer === 0) comboCount = 0;
        }
        if (rageActiveTimer > 0) {
          rageActiveTimer = Math.max(0, rageActiveTimer - dt);
          if (rageActiveTimer === 0) buildDeckBar();
        }

        // Regenerate Elixir smoothly
        if (ammo < maxAmmo) {
          ammoRegenTimer += dt * (rageActiveTimer > 0 ? 1.8 : 1.0);
          if (ammoRegenTimer >= 2.0) {
            ammoRegenTimer = 0;
            ammo = Math.min(maxAmmo, ammo + 1);
            buildDeckBar();
          }
        }

        for (let i = 0; i < ambientParticles.length; i++) {
          const ap = ambientParticles[i];
          ap.x += (ap.vx + windSpeed * 0.85) * dt;
          ap.y += ap.vy * dt;
          ap.phase += dt * 3;
          if (ap.x < -10) ap.x = w + 10;
          if (ap.x > w + 10) ap.x = -10;
          if (ap.y < 10) ap.y = groundY - 20;
          if (ap.y > groundY - 10) ap.y = 20;
        }

        // Wave Spawner & Arena Progression
        if (waveRemaining > 0) {
          spawnTimer -= dt;
          if (spawnTimer <= 0) {
            waveRemaining -= 1;
            spawnEnemy();
            const localWave = ((wave - 1) % 10) + 1;
            spawnTimer = Math.max(0.75, 2.15 - localWave * 0.11);
          }
        } else if (enemies.length === 0) {
          if (wave >= 50) {
            const bonusCrowns = 400;
            runCrownsEarned += bonusCrowns;
            meta.crowns += bonusCrowns;
            persistAll();
            state = 'victory';
            renderModal('victory');
            return;
          }
          const prevWorldId = getCurrentWorld().id;
          wave += 1;
          rollWaveWind();
          const nextWorld = getCurrentWorld();
          if (nextWorld.id > prevWorldId) {
            meta.highestWorld = Math.max(meta.highestWorld, nextWorld.id);
            persistAll();
            bannerText = `ARENA ${nextWorld.id} UNLOCKED: ${nextWorld.name.toUpperCase()}!`;
            bannerFlash = 3.2;
            castleHp = Math.min(castleMaxHp, castleHp + Math.round(castleMaxHp * 0.42));
            playSound(330, 880, 0.35, 'triangle', 0.12);
          } else {
            bannerText = `WAVE ${wave} — ${nextWorld.name.toUpperCase()}`;
            bannerFlash = 2.0;
            playSound(392, 660, 0.2, 'triangle', 0.08);
          }
          const localWave = ((wave - 1) % 10) + 1;
          waveRemaining = localWave === 10 ? 7 : 5 + localWave * 2;
          const waveBonusGold = Math.round((38 + wave * 6) * (1 + meta.upgrades.warTreasury * 0.16));
          gold += waveBonusGold;
          ammo = Math.min(maxAmmo, ammo + 3);
          score += 120 * wave;
          if (score > highScore) highScore = Math.floor(score);
          buildDeckBar();
          buildFortBar();
        }

        // Princess Tower Archers
        if (fortLevels[1] > 0 && enemies.length > 0) {
          archerTimer -= dt * (rageActiveTimer > 0 ? 1.65 : 1.0);
          if (archerTimer <= 0) {
            archerTimer = Math.max(0.24, 1.25 - fortLevels[1] * 0.13);
            const target = enemies.reduce((best, cur) => {
              const bestScore = best.x - (best.flying ? 185 : 0);
              const curScore = cur.x - (cur.flying ? 185 : 0);
              return curScore < bestScore ? cur : best;
            });
            const arrowDmg = Math.round((30 + fortLevels[1] * 16) * (1 + meta.upgrades.archerSquad * 0.3));
            arrows.push({ x: 116, y: groundY - 122, target, speed: 640, dmg: arrowDmg });
          }
        }

        for (let i = arrows.length - 1; i >= 0; i--) {
          const ar = arrows[i];
          const targetY = ar.target.flying ? (groundY - ar.target.flyY) : (groundY - ar.target.r);
          const dx = ar.target.x - ar.x;
          const dy = targetY - ar.y;
          const dist = Math.hypot(dx, dy) || 1;
          ar.x += (dx / dist) * ar.speed * dt;
          ar.y += (dy / dist) * ar.speed * dt;
          if (dist < 18 || ar.target.hp <= 0) {
            if (ar.target.hp > 0) {
              ar.target.hp -= ar.dmg;
              addFloatingText(ar.target.x, targetY - ar.target.r - 8, `-${ar.dmg}`, '#fde047');
            }
            arrows.splice(i, 1);
          }
        }

        // Player Projectiles Physics
        const elemBonus = 1 + meta.upgrades.flamingPitch * 0.22;
        const extraSlow = meta.upgrades.flamingPitch * 0.45;

        for (let i = projectiles.length - 1; i >= 0; i--) {
          const p = projectiles[i];
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 13) p.trail.shift();

          p.vx += windSpeed * 1.45 * dt;
          p.vy += 650 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.spin += 7 * dt;

          let hit = p.y >= groundY - 4;
          if (!hit) {
            for (let j = 0; j < enemies.length; j++) {
              const en = enemies[j];
              const ey = en.flying ? (groundY - en.flyY) : (groundY - en.r);
              if (Math.hypot(en.x - p.x, ey - p.y) <= en.r + p.r + 3) {
                hit = true;
                break;
              }
            }
          }

          if (hit) {
            const pColor = CARDS[p.cardId]?.color || '#fb923c';
            triggerShake(p.cardId === 'meteor' ? 10 : 5, 0.18);
            triggerFlash(pColor, p.cardId === 'meteor' ? 0.24 : 0.11);
            shockwaves.push({ x: p.x, y: Math.min(groundY - 4, p.y), r: 8, maxR: p.splash * 1.15, color: pColor, life: 0.32 });

            if (p.y >= groundY - 8) {
              craters.push({ x: p.x, r: Math.min(34, p.splash * 0.35), life: 12 });
              if (craters.length > 14) craters.shift();
            }

            let hitCount = 0;
            for (let j = 0; j < enemies.length; j++) {
              const en = enemies[j];
              const ey = en.flying ? (groundY - en.flyY) : (groundY - en.r);
              const d = Math.hypot(en.x - p.x, ey - p.y);
              if (d <= p.splash * 1.15) {
                hitCount++;
                const falloff = 1 - (d / (p.splash * 1.45));
                const armorBypass = p.cardId === 'chainshot' ? 0 : en.armor;
                const finalDmg = Math.max(6, Math.round(p.dmg * Math.max(0.45, falloff) * (1 - armorBypass)));
                en.hp -= finalDmg;
                if (!en.flying && !en.isBoss) {
                  en.x = Math.min(w - 20, en.x + 15 * falloff);
                }
                addFloatingText(en.x, ey - en.r - 12, `-${finalDmg}`, armorBypass > 0.25 ? '#94a3b8' : '#fff');
                if (p.cardId === 'frostorb') {
                  en.slowTimer = 3.6 + extraSlow;
                }
              }
            }

            if (hitCount >= 3) {
              addFloatingText(p.x, Math.min(groundY - 35, p.y - 25), `${hitCount}X MULTI-HIT!`, '#fde047');
            }

            if (p.cardId === 'firepot' || p.cardId === 'meteor') {
              fireZones.push({
                x: p.x,
                r: p.cardId === 'meteor' ? 102 : 70,
                life: p.cardId === 'meteor' ? 5.2 : 4.2,
                dps: Math.round(p.dmg * 0.6 * elemBonus)
              });
            }

            if (p.cardId === 'stormcore') {
              const nearby = enemies.filter((e) => Math.abs(e.x - p.x) <= 195).slice(0, 5);
              nearby.forEach((tEn) => {
                const ey = tEn.flying ? (groundY - tEn.flyY) : (groundY - tEn.r);
                const zapDmg = Math.round(p.dmg * 0.82);
                tEn.hp -= zapDmg;
                lightnings.push({ x: tEn.x, y: ey, life: 0.28 });
                addFloatingText(tEn.x, ey - tEn.r - 22, `⚡-${zapDmg}`, '#f5d0fe');
              });
            }

            for (let dIdx = 0; dIdx < 6; dIdx++) {
              debris.push({
                x: p.x,
                y: Math.min(groundY - 6, p.y),
                vx: (Math.random() - 0.5) * 260,
                vy: -120 - Math.random() * 210,
                size: 3 + Math.random() * 4,
                rot: Math.random() * 6.28,
                vrot: (Math.random() - 0.5) * 14,
                color: dIdx % 2 === 0 ? '#57534e' : pColor,
                life: 0.75
              });
            }

            for (let k = 0; k < 16; k++) {
              particles.push({
                x: p.x,
                y: Math.min(groundY - 6, p.y),
                vx: (Math.random() - 0.5) * 260,
                vy: -60 - Math.random() * 200,
                color: pColor,
                size: 3.4,
                life: 0.48 + Math.random() * 0.22
              });
            }
            playNoiseExplosion(0.24, 0.14);
            playSound(105, 38, 0.24, 'sawtooth', 0.1);
            projectiles.splice(i, 1);
          } else if (p.x > w + 90 || p.x < -50 || p.y > groundY + 40) {
            projectiles.splice(i, 1);
          }
        }

        // Enemy Ranged Trebuchet Boulders
        for (let i = enemyBoulders.length - 1; i >= 0; i--) {
          const eb = enemyBoulders[i];
          eb.vy += 520 * dt;
          eb.x += eb.vx * dt;
          eb.y += eb.vy * dt;
          if (eb.x <= 142) {
            const blockMult = Math.max(0.35, 1 - meta.upgrades.wallArmor * 0.04);
            const taken = Math.max(4, Math.round(eb.dmg * blockMult));
            castleHp = Math.max(0, castleHp - taken);
            triggerShake(4.5, 0.12);
            addFloatingText(132, eb.y - 10, `-${taken}`, '#f87171');
            playSound(110, 50, 0.15, 'square', 0.08);
            enemyBoulders.splice(i, 1);
          } else if (eb.y >= groundY) {
            enemyBoulders.splice(i, 1);
          }
        }

        // Fire Zones
        for (let i = fireZones.length - 1; i >= 0; i--) {
          const fz = fireZones[i];
          fz.life -= dt;
          for (let j = 0; j < enemies.length; j++) {
            if (!enemies[j].flying && Math.abs(enemies[j].x - fz.x) <= fz.r) {
              enemies[j].hp -= fz.dps * dt;
            }
          }
          if (fz.life <= 0) fireZones.splice(i, 1);
        }

        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.life -= dt;
          sw.r += (sw.maxR - sw.r) * 12 * dt;
          if (sw.life <= 0) shockwaves.splice(i, 1);
        }
        for (let i = lightnings.length - 1; i >= 0; i--) {
          lightnings[i].life -= dt;
          if (lightnings[i].life <= 0) lightnings.splice(i, 1);
        }

        // Enemy Movement, Attacks & Death Rewards
        for (let i = enemies.length - 1; i >= 0; i--) {
          const en = enemies[i];
          en.walkPhase += dt * 7;
          if (en.slowTimer > 0) en.slowTimer = Math.max(0, en.slowTimer - dt);

          if (en.hp <= 0) {
            comboCount += 1;
            comboTimer = 2.6;
            const comboBonus = comboCount >= 3 ? Math.round(en.gold * 0.25) : 0;
            gold += en.gold + comboBonus;
            runKills += 1;
            rageCharge = Math.min(100, rageCharge + (en.isBoss ? 50 : 12));

            const crownGain = en.isBoss ? 55 : (Math.random() < 0.5 ? 2 : 1);
            runCrownsEarned += crownGain;
            meta.crowns += crownGain;
            score += (en.gold + comboBonus) * 5;
            if (score > highScore) highScore = Math.floor(score);

            if (Math.random() < 0.36 && ammo < maxAmmo) {
              ammo = Math.min(maxAmmo, ammo + 1);
              addFloatingText(en.x, groundY - en.r * 2 - 26, `+1💧`, '#f5d0fe');
            }
            addFloatingText(en.x, groundY - en.r * 2 - 12, `+${en.gold + comboBonus}g`, '#fde047');
            buildDeckBar();
            buildFortBar();
            enemies.splice(i, 1);
            continue;
          }

          const stopX = en.ranged ? Math.min(w - 130, 440) : (148 + en.r);
          if (en.x > stopX) {
            const spd = en.slowTimer > 0 ? en.speed * 0.32 : en.speed;
            en.x -= spd * dt;
          } else {
            en.atkCd -= dt;
            if (en.atkCd <= 0) {
              if (en.ranged) {
                en.atkCd = en.slowTimer > 0 ? 4.2 : 2.8;
                const dist = en.x - 128;
                const flightT = 1.15;
                enemyBoulders.push({
                  x: en.x - 10,
                  y: groundY - 26,
                  vx: -dist / flightT,
                  vy: -0.5 * 520 * flightT - 40,
                  dmg: en.dmg
                });
              } else {
                en.atkCd = en.slowTimer > 0 ? 1.8 : 1.15;
                const blockMult = Math.max(0.35, 1 - meta.upgrades.wallArmor * 0.04);
                const taken = Math.max(4, Math.round(en.dmg * blockMult));
                castleHp = Math.max(0, castleHp - taken);
                triggerShake(5, 0.12);
                addFloatingText(125, groundY - 95, `-${taken}`, '#f87171');
                playSound(115, 55, 0.12, 'square', 0.08);
                if (en.kind === 'bomber') en.hp = 0;
              }
            }
          }
        }

        for (let i = debris.length - 1; i >= 0; i--) {
          const db = debris[i];
          db.x += db.vx * dt;
          db.y += db.vy * dt;
          db.vy += 620 * dt;
          db.rot += db.vrot * dt;
          db.life -= dt;
          if (db.y >= groundY) {
            db.y = groundY;
            db.vy *= -0.35;
            db.vx *= 0.6;
          }
          if (db.life <= 0) debris.splice(i, 1);
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vy += 380 * dt;
          pt.life -= dt;
          if (pt.life <= 0) particles.splice(i, 1);
        }
        for (let i = floatingTexts.length - 1; i >= 0; i--) {
          const ft = floatingTexts[i];
          ft.y += ft.vy * dt;
          ft.life -= dt;
          if (ft.life <= 0) floatingTexts.splice(i, 1);
        }
        for (let i = craters.length - 1; i >= 0; i--) {
          craters[i].life -= dt;
          if (craters[i].life <= 0) craters.splice(i, 1);
        }

        if (castleHp <= 0) {
          meta.deaths += 1;
          const consolationCrowns = Math.max(15, wave * 4 + Math.floor(runKills * 0.75));
          runCrownsEarned += consolationCrowns;
          meta.crowns += consolationCrowns;
          persistAll();
          state = 'gameover';
          playSound(150, 40, 0.5, 'sawtooth', 0.14);
          renderModal('gameover');
        }
      }

      // Vibrant Clash-Inspired Canvas Rendering
      function render() {
        const w = canvas.clientWidth || 760;
        const h = canvas.clientHeight || 480;
        const groundY = h - 74;
        const world = getCurrentWorld();

        ctx.save();
        if (shakeTimer > 0) {
          ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
        }

        // 1. Vibrant Sky Gradient
        const sky = ctx.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, world.skyTop);
        sky.addColorStop(0.62, world.skyMid);
        sky.addColorStop(1, world.skyBot);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, groundY);

        // Celestial Body & Halo
        const sunX = w * 0.76;
        const sunY = groundY * 0.25;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 135);
        sunGlow.addColorStop(0, world.sunColor);
        sunGlow.addColorStop(0.35, 'rgba(255,255,255,0.28)');
        sunGlow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 135, 0, Math.PI * 2);
        ctx.fill();

        // 2. Parallax Mountains
        ctx.fillStyle = world.mountainFar;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        for (let mx = 0; mx <= w + 120; mx += 120) {
          const peak = groundY - 95 - Math.sin(mx * 0.015 + world.id) * 45;
          ctx.lineTo(mx, peak);
        }
        ctx.lineTo(w, groundY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = world.mountainNear;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        for (let mx = 0; mx <= w + 90; mx += 90) {
          const peak = groundY - 52 - Math.cos(mx * 0.02 + world.id * 2) * 28;
          ctx.lineTo(mx, peak);
        }
        ctx.lineTo(w, groundY);
        ctx.closePath();
        ctx.fill();

        for (let i = 0; i < ambientParticles.length; i++) {
          const ap = ambientParticles[i];
          ctx.fillStyle = world.weather === 'snow' ? 'rgba(255,255,255,0.82)' : (world.weather === 'embers' ? 'rgba(251,146,60,0.75)' : 'rgba(254,240,138,0.4)');
          ctx.beginPath();
          ctx.arc(ap.x, ap.y, ap.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3. Textured Ground & Blast Craters
        const gGrad = ctx.createLinearGradient(0, groundY, 0, h);
        gGrad.addColorStop(0, world.groundTop);
        gGrad.addColorStop(1, world.groundBot);
        ctx.fillStyle = gGrad;
        ctx.fillRect(0, groundY, w, 74);

        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.fillRect(0, groundY, w, 5);

        for (let i = 0; i < craters.length; i++) {
          const cr = craters[i];
          ctx.fillStyle = 'rgba(12, 10, 9, 0.42)';
          ctx.beginPath();
          ctx.ellipse(cr.x, groundY + 4, cr.r, 5, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // 4. Royal King's Tower Fortress
        const wallX = 24;
        const wallW = 118;
        const wallH = 142;
        const wallTop = groundY - wallH;
        const wallArmorLv = meta?.upgrades?.wallArmor || 0;

        // Royal Rage Aura around Tower
        if (rageActiveTimer > 0) {
          const rageAura = ctx.createRadialGradient(wallX + wallW / 2, wallTop + wallH / 2, 20, wallX + wallW / 2, wallTop + wallH / 2, 130);
          rageAura.addColorStop(0, 'rgba(240, 171, 252, 0.48)');
          rageAura.addColorStop(1, 'rgba(217, 70, 239, 0)');
          ctx.fillStyle = rageAura;
          ctx.beginPath();
          ctx.arc(wallX + wallW / 2, wallTop + wallH / 2, 130, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = world.wallDark;
        ctx.fillRect(wallX + 10, wallTop - 42, 46, 46);
        const flagDir = windSpeed >= 0 ? 1 : -1;
        const flagLen = 22 + Math.min(18, Math.abs(windSpeed) * 0.25);
        const flutter = Math.sin(performance.now() * 0.008) * 3;
        ctx.fillStyle = world.bannerColor;
        ctx.beginPath();
        ctx.moveTo(wallX + 33, wallTop - 68);
        ctx.lineTo(wallX + 33 + flagDir * flagLen, wallTop - 61 + flutter);
        ctx.lineTo(wallX + 33, wallTop - 50);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(wallX + 33, wallTop - 70);
        ctx.lineTo(wallX + 33, wallTop - 42);
        ctx.stroke();

        const castleGrad = ctx.createLinearGradient(wallX, wallTop, wallX + wallW, groundY);
        castleGrad.addColorStop(0, wallArmorLv >= 5 ? '#cbd5e1' : world.wallPrimary);
        castleGrad.addColorStop(1, world.wallDark);
        ctx.fillStyle = castleGrad;
        ctx.fillRect(wallX, wallTop, wallW, wallH);

        if (wallArmorLv >= 3) {
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(wallX + 1, wallTop + 1, wallW - 2, wallH - 2);
        }

        ctx.strokeStyle = 'rgba(0,0,0,0.32)';
        ctx.lineWidth = 1;
        for (let row = 0; row < 7; row++) {
          const ry = wallTop + row * 20;
          ctx.beginPath();
          ctx.moveTo(wallX, ry);
          ctx.lineTo(wallX + wallW, ry);
          ctx.stroke();
          const offset = (row % 2) * 14;
          for (let col = wallX + offset; col < wallX + wallW; col += 28) {
            ctx.beginPath();
            ctx.moveTo(col, ry);
            ctx.lineTo(col, ry + 20);
            ctx.stroke();
          }
        }

        for (let bx = wallX - 2; bx <= wallX + wallW - 14; bx += 22) {
          ctx.fillStyle = wallArmorLv >= 5 ? '#e2e8f0' : world.wallPrimary;
          ctx.fillRect(bx, wallTop - 16, 15, 16);
          ctx.fillStyle = 'rgba(255,255,255,0.2)';
          ctx.fillRect(bx, wallTop - 16, 15, 3);
        }

        // Princess Archers
        const archerCount = fortLevels[1] === 0 ? 0 : Math.min(4, 1 + Math.floor(fortLevels[1] / 2));
        for (let a = 0; a < archerCount; a++) {
          const ax = wallX + 16 + a * 18;
          const ay = wallTop - 18;
          ctx.fillStyle = '#2563eb';
          ctx.fillRect(ax - 3.5, ay - 10, 7, 10);
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(ax, ay - 13, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Portcullis Gate
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(wallX + 76, groundY - 34, 22, Math.PI, 0);
        ctx.lineTo(wallX + 98, groundY);
        ctx.lineTo(wallX + 54, groundY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Mounted Catapult
        const catX = 104 - catapultRecoil * 4;
        const catY = wallTop - 2;
        ctx.fillStyle = '#92400e';
        ctx.fillRect(catX - 18, catY - 8, 36, 8);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(catX, catY - 6);
        const armAng = reloadTimer > 0 ? -0.25 : aimAngle;
        ctx.lineTo(catX + Math.cos(armAng) * 28, catY - 6 + Math.sin(armAng) * 28);
        ctx.stroke();

        // Royal Crown Health Bar
        const hpRatio = Math.max(0, castleHp / castleMaxHp);
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.fillRect(wallX, wallTop - 39, wallW, 11);
        ctx.fillStyle = hpRatio > 0.5 ? '#22c55e' : (hpRatio > 0.25 ? '#f59e0b' : '#ef4444');
        ctx.fillRect(wallX + 1.5, wallTop - 37.5, (wallW - 3) * hpRatio, 8);
        ctx.fillStyle = '#fff';
        ctx.font = '900 10px system-ui,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`👑 ${Math.ceil(castleHp)} / ${castleMaxHp}`, wallX + wallW / 2, wallTop - 43);

        // 5. Fire Zones
        for (let i = 0; i < fireZones.length; i++) {
          const fz = fireZones[i];
          const fg = ctx.createRadialGradient(fz.x, groundY - 4, 4, fz.x, groundY - 4, fz.r);
          fg.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
          fg.addColorStop(0.5, 'rgba(249, 115, 22, 0.72)');
          fg.addColorStop(1, 'rgba(234, 88, 12, 0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.ellipse(fz.x, groundY - 4, fz.r, 16, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // 6. Predictive Aiming Arc
        if (state === 'playing') {
          const maxSteps = 0.85 + (meta?.upgrades?.fastReload || 0) * 0.045;
          const vx0 = Math.cos(aimAngle) * aimPower;
          const vy0 = Math.sin(aimAngle) * aimPower;
          for (let t = 0.08; t <= maxSteps; t += 0.085) {
            const px = 112 + vx0 * t + 0.5 * (windSpeed * 1.45) * t * t;
            const py = (groundY - 102) + vy0 * t + 0.5 * 650 * t * t;
            if (py >= groundY) break;
            ctx.fillStyle = reloadTimer > 0 ? 'rgba(148,163,184,0.35)' : (rageActiveTimer > 0 ? 'rgba(245,208,254,0.9)' : 'rgba(253,224,71,0.88)');
            ctx.beginPath();
            ctx.arc(px, py, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 7. Enemies
        for (let i = 0; i < enemies.length; i++) {
          const en = enemies[i];
          const ex = en.x;
          const ey = en.flying ? (groundY - en.flyY + Math.sin(en.walkPhase) * 6) : groundY;
          const bob = en.flying ? 0 : Math.sin(en.walkPhase) * 2.2;

          ctx.fillStyle = 'rgba(0,0,0,0.32)';
          ctx.beginPath();
          ctx.ellipse(ex, groundY, en.r * (en.flying ? 0.65 : 0.9), 5, 0, 0, Math.PI * 2);
          ctx.fill();

          if (en.flying) {
            const wingFlap = Math.sin(en.walkPhase * 1.6) * 14;
            ctx.fillStyle = en.kind === 'drake' ? '#dc2626' : '#0284c7';
            ctx.beginPath();
            ctx.moveTo(ex, ey);
            ctx.lineTo(ex - 16, ey - 18 + wingFlap);
            ctx.lineTo(ex + 14, ey - 12 + wingFlap);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = en.kind === 'drake' ? '#f87171' : '#38bdf8';
            ctx.beginPath();
            ctx.ellipse(ex, ey, en.r, en.r * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (en.kind === 'ram' || en.kind === 'siegetower' || en.kind === 'trebuchet') {
            const ew = en.r * 2.1;
            const eh = en.kind === 'siegetower' ? 58 : 30;
            ctx.fillStyle = '#78350f';
            ctx.fillRect(ex - ew / 2, ey - eh - 6, ew, eh);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.strokeRect(ex - ew / 2, ey - eh - 6, ew, eh);
            if (en.kind === 'trebuchet') {
              ctx.strokeStyle = '#fde047';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(ex, ey - eh - 6);
              ctx.lineTo(ex - 18, ey - eh - 28);
              ctx.stroke();
            } else {
              ctx.fillStyle = '#94a3b8';
              ctx.beginPath();
              ctx.moveTo(ex - ew / 2 - 12, ey - 18);
              ctx.lineTo(ex - ew / 2, ey - 26);
              ctx.lineTo(ex - ew / 2, ey - 10);
              ctx.closePath();
              ctx.fill();
            }
          } else {
            const bodyH = en.r * 1.65;
            ctx.fillStyle = en.isBoss ? '#9333ea' : (en.kind === 'frostgiant' ? '#0284c7' : (en.kind === 'bomber' ? '#ea580c' : '#dc2626'));
            ctx.beginPath();
            ctx.roundRect(ex - en.r * 0.65, ey - bodyH + bob, en.r * 1.3, bodyH - 4, 6);
            ctx.fill();

            ctx.fillStyle = en.isBoss ? '#fde047' : '#e2e8f0';
            ctx.beginPath();
            ctx.arc(ex, ey - bodyH - 5 + bob, en.r * 0.48, 0, Math.PI * 2);
            ctx.fill();

            if (en.kind === 'shieldman' || en.isBoss) {
              ctx.fillStyle = '#475569';
              ctx.fillRect(ex - en.r * 0.85, ey - bodyH + 2 + bob, 6, bodyH - 6);
              ctx.strokeStyle = '#fde047';
              ctx.lineWidth = 1.5;
              ctx.strokeRect(ex - en.r * 0.85, ey - bodyH + 2 + bob, 6, bodyH - 6);
            }
          }

          if (en.slowTimer > 0) {
            ctx.fillStyle = 'rgba(34, 211, 238, 0.38)';
            ctx.beginPath();
            ctx.arc(ex, ey - (en.flying ? 0 : en.r), en.r + 4, 0, Math.PI * 2);
            ctx.fill();
          }

          const barW = Math.max(28, en.r * 1.8);
          const barY = en.flying ? (ey - en.r - 12) : (ey - en.r * 2 - 14);
          ctx.fillStyle = 'rgba(15,23,42,0.8)';
          ctx.fillRect(ex - barW / 2, barY, barW, 5.5);
          ctx.fillStyle = en.isBoss ? '#d946ef' : '#ef4444';
          ctx.fillRect(ex - barW / 2, barY, barW * Math.max(0, en.hp / en.maxHp), 5.5);
        }

        // 8. Projectiles & Effects
        for (let i = 0; i < projectiles.length; i++) {
          const p = projectiles[i];
          const cObj = CARDS[p.cardId] || CARDS.boulder;
          for (let t = 0; t < p.trail.length; t++) {
            const pt = p.trail[t];
            ctx.fillStyle = cObj.color;
            ctx.globalAlpha = ((t + 1) / p.trail.length) * 0.52;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, p.r * (0.4 + 0.5 * (t / p.trail.length)), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          const pGlow = ctx.createRadialGradient(p.x - 2, p.y - 2, 2, p.x, p.y, p.r * 1.45);
          pGlow.addColorStop(0, '#ffffff');
          pGlow.addColorStop(0.45, cObj.color);
          pGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = pGlow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.45, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = 0; i < enemyBoulders.length; i++) {
          const eb = enemyBoulders[i];
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(eb.x, eb.y, 7, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = 0; i < shockwaves.length; i++) {
          const sw = shockwaves[i];
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = Math.max(0, sw.life / 0.32);
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.4;
        for (let i = 0; i < arrows.length; i++) {
          const ar = arrows[i];
          ctx.beginPath();
          ctx.moveTo(ar.x - 6, ar.y - 2);
          ctx.lineTo(ar.x + 6, ar.y + 2);
          ctx.stroke();
        }

        for (let i = 0; i < lightnings.length; i++) {
          const lt = lightnings[i];
          ctx.strokeStyle = '#f5d0fe';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(lt.x, 30);
          ctx.lineTo(lt.x - 10, lt.y * 0.45);
          ctx.lineTo(lt.x + 8, lt.y * 0.75);
          ctx.lineTo(lt.x, lt.y);
          ctx.stroke();
        }

        for (let i = 0; i < debris.length; i++) {
          const db = debris[i];
          ctx.save();
          ctx.translate(db.x, db.y);
          ctx.rotate(db.rot);
          ctx.fillStyle = db.color;
          ctx.fillRect(-db.size / 2, -db.size / 2, db.size, db.size);
          ctx.restore();
        }

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size || 3.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.font = '900 12.5px system-ui,sans-serif';
        ctx.textAlign = 'center';
        for (let i = 0; i < floatingTexts.length; i++) {
          const ft = floatingTexts[i];
          ctx.globalAlpha = Math.min(1, ft.life * 1.5);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
        }
        ctx.globalAlpha = 1;

        if (screenFlashAlpha > 0) {
          ctx.fillStyle = screenFlashColor;
          ctx.globalAlpha = screenFlashAlpha;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }

        // Clash-Style Ribbon Banner
        if (bannerFlash > 0 && state === 'playing') {
          ctx.globalAlpha = Math.min(1, bannerFlash);
          ctx.fillStyle = 'rgba(23, 37, 84, 0.92)';
          ctx.fillRect(w / 2 - 205, 62, 410, 36);
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(w / 2 - 205, 62, 410, 36);
          ctx.fillStyle = '#fde047';
          ctx.font = '900 14.5px system-ui,sans-serif';
          ctx.fillText(bannerText, w / 2, 85);
          ctx.globalAlpha = 1;
        }

        ctx.restore();

        // Update Top HUD DOM
        const localWave = ((wave - 1) % 10) + 1;
        const windLabel = windSpeed === 0 ? 'Calm' : (windSpeed > 0 ? `→ +${windSpeed}` : `← ${windSpeed}`);
        worldBadge.innerHTML = `
          <span style="font-size:17px;">⚔️</span>
          <div>
            <div style="font-size:11px;font-weight:900;color:#fde047;text-shadow:0 1px 2px #000;">ARENA ${world.id}: ${world.name.toUpperCase()}</div>
            <div style="font-size:10px;color:#bfdbfe;font-weight:800;">Stage ${localWave}/10 &nbsp;•&nbsp; Wave ${wave}/50</div>
          </div>
        `;
        statsBar.innerHTML = `
          <span style="color:#38bdf8;">💨 ${windLabel}</span>
          <span style="color:#fde047;">🪙 ${gold}g</span>
          <span style="color:#facc15;">👑 ${meta.crowns}</span>
          <span style="color:#6ee7b7;">💎 ${meta.gems}</span>
          <span style="color:#ffffff;">SCORE ${score}</span>
          <span style="color:#93c5fd;">⏱️ ${formatTime(totalPlaytime)}</span>
        `;
      }

      // Input & Resize Handling
      function resize() {
        const w = Math.max(320, root.clientWidth || 760);
        const h = Math.max(300, root.clientHeight || 480);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (ambientParticles.length === 0) initAmbient(w, h);
      }

      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (ro) ro.observe(root);
      window.addEventListener('resize', resize);
      document.addEventListener('fullscreenchange', resize);
      resize();

      function aimAtPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const groundY = (canvas.clientHeight || 480) - 74;
        const dx = Math.max(35, (clientX - rect.left) - 112);
        const dy = (clientY - rect.top) - (groundY - 102);
        aimAngle = Math.max(-1.38, Math.min(-0.1, Math.atan2(dy, dx)));
        aimPower = Math.max(270, Math.min(860, Math.hypot(dx, dy) * 1.48));
      }

      function onPointerDown(e) {
        if (state === 'playing' && e.target === canvas) {
          dragging = true;
          aimAtPointer(e.clientX, e.clientY);
        }
      }
      function onPointerMove(e) {
        if (state === 'playing' && dragging) {
          aimAtPointer(e.clientX, e.clientY);
        }
      }
      function onPointerUp() {
        if (dragging) {
          dragging = false;
          fireCatapult();
        }
      }
      function onKeyDown(e) {
        if (e.code === 'KeyF') {
          if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
          return;
        }
        if (state !== 'playing') return;
        if (e.code === 'ArrowUp' || (e.code === 'KeyW' && e.shiftKey)) aimAngle = Math.max(-1.38, aimAngle - 0.06);
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') aimAngle = Math.min(-0.1, aimAngle + 0.06);
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') aimPower = Math.min(860, aimPower + 30);
        else if (e.code === 'ArrowLeft' || e.code === 'KeyA') aimPower = Math.max(270, aimPower - 30);
        else if (e.code === 'Space') { e.preventDefault(); fireCatapult(); }
        else if (e.code === 'Digit1' && meta.deck[0]) { activeDeckSlot = 0; buildDeckBar(); }
        else if (e.code === 'Digit2' && meta.deck[1]) { activeDeckSlot = 1; buildDeckBar(); }
        else if (e.code === 'Digit3' && meta.deck[2]) { activeDeckSlot = 2; buildDeckBar(); }
        else if (e.code === 'Digit4' && meta.deck[3]) { activeDeckSlot = 3; buildDeckBar(); }
        else if (e.code === 'KeyQ') buyFortUpgrade(0);
        else if (e.code === 'KeyW') buyFortUpgrade(1);
        else if (e.code === 'KeyE') buyFortUpgrade(2);
        else if (e.code === 'KeyT') buyFortUpgrade(3);
        else if (e.code === 'KeyG') activateRoyalRage();
        else if (e.code === 'KeyR') startRun(selectedWorldIdx);
      }

      function onBeforeUnload() {
        persistAll();
      }

      canvas.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('beforeunload', onBeforeUnload);

      let lastTime = performance.now();
      let rafId = 0;
      function loop(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        if (state === 'playing') update(dt);
        render();
        rafId = requestAnimationFrame(loop);
      }

      buildDeckBar();
      buildFortBar();
      renderModal('menu');
      rafId = requestAnimationFrame(loop);

      return function cleanup() {
        persistAll();
        cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
        if (styleTag && styleTag.parentNode) styleTag.parentNode.removeChild(styleTag);
        window.removeEventListener('resize', resize);
        document.removeEventListener('fullscreenchange', resize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('beforeunload', onBeforeUnload);
        canvas.removeEventListener('pointerdown', onPointerDown);
        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
      };
    }
  });
})();
