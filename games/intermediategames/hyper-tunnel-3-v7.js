(function () {
  // Procedural 512x512 Cover Artwork matching the rainbow octagonal bevel tunnel & overhead crimson barrier
  function createHyperTunnelIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const cx = 256;
    const cy = 228;
    const sides = 8;
    const numRings = 16;
    const rainbowCols = [
      '#ff1e8a', '#ff6b00', '#ffe600', '#22c55e',
      '#00f5d4', '#0284c7', '#6366f1', '#a855f7'
    ];

    // Deep cosmic background
    const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 380);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.14, '#7dd3fc');
    bg.addColorStop(0.45, '#1e1b4b');
    bg.addColorStop(1, '#020617');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Draw concentric octagonal rainbow bevel rings back-to-front
    for (let r = numRings - 1; r >= 0; r--) {
      const tFar = (r + 1) / numRings;
      const tNear = r / numRings;
      const radFar = 14 + Math.pow(1 - tFar, 1.65) * 395;
      const radNear = 14 + Math.pow(1 - tNear, 1.65) * 395;

      for (let s = 0; s < sides; s++) {
        const a1 = (s / sides) * Math.PI * 2 - Math.PI / 8;
        const a2 = ((s + 1) / sides) * Math.PI * 2 - Math.PI / 8;

        const p1F = { x: cx + Math.cos(a1) * radFar, y: cy + Math.sin(a1) * radFar };
        const p2F = { x: cx + Math.cos(a2) * radFar, y: cy + Math.sin(a2) * radFar };
        const p2N = { x: cx + Math.cos(a2) * radNear, y: cy + Math.sin(a2) * radNear };
        const p1N = { x: cx + Math.cos(a1) * radNear, y: cy + Math.sin(a1) * radNear };

        const baseCol = rainbowCols[(s + r * 2) % rainbowCols.length];
        const grad = ctx.createLinearGradient(p1F.x, p1F.y, p2N.x, p2N.y);
        grad.addColorStop(0, baseCol);
        grad.addColorStop(0.55, baseCol);
        grad.addColorStop(1, '#ffffff');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(p1F.x, p1F.y);
        ctx.lineTo(p2F.x, p2F.y);
        ctx.lineTo(p2N.x, p2N.y);
        ctx.lineTo(p1N.x, p1N.y);
        ctx.closePath();
        ctx.fill();

        // Glassy bevel highlight & white neon seam
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = r < 4 ? 2.6 : 1.3;
        ctx.stroke();
      }
    }

    // Core blinding hyperspace singularity glow
    const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, 56);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.35, 'rgba(255, 255, 255, 0.92)');
    core.addColorStop(0.7, 'rgba(56, 189, 248, 0.45)');
    core.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fill();

    // Overhead glossy crimson 3D obstacle block (matching the cover composition)
    const obsGrad = ctx.createLinearGradient(0, 0, 0, 96);
    obsGrad.addColorStop(0, '#991b1b');
    obsGrad.addColorStop(0.45, '#ef4444');
    obsGrad.addColorStop(1, '#dc2626');
    ctx.fillStyle = obsGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(512, 0);
    ctx.lineTo(416, 86);
    ctx.lineTo(96, 86);
    ctx.closePath();
    ctx.fill();

    // Bottom beveled lip of the crimson obstacle
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.moveTo(96, 86);
    ctx.lineTo(416, 86);
    ctx.lineTo(408, 96);
    ctx.lineTo(104, 96);
    ctx.closePath();
    ctx.fill();

    // Crisp specular laser streaks on the crimson obstacle & lower panels
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(56, 6); ctx.lineTo(122, 74);
    ctx.moveTo(456, 6); ctx.lineTo(390, 74);
    ctx.moveTo(32, 465); ctx.lineTo(122, 378);
    ctx.moveTo(480, 465); ctx.lineTo(390, 378);
    ctx.stroke();

    // Soft atmospheric corner clouds at bottom corners
    const drawCornerCloud = (bx, by) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
      ctx.beginPath();
      ctx.arc(bx, by, 34, 0, Math.PI * 2);
      ctx.arc(bx + 28, by + 10, 26, 0, Math.PI * 2);
      ctx.arc(bx - 26, by + 12, 24, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCornerCloud(36, 496);
    drawCornerCloud(476, 498);

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'hyper-tunnel-3',
    title: 'Hyper Tunnel 3',
    description: 'Ultra-HDR 3D hyper-speed tunnel racer with prismatic specular lighting, 60 twisting stages, exterior core jumps, and endless overdrive.',
    category: '3D',
    icon: createHyperTunnelIcon(),
    bannerGradient: 'linear-gradient(135deg, #00f0ff 0%, #3b82f6 50%, #ff1e8a 100%)',
    controls: [
      'Left / Right Arrow Keys or A / D — True Non-Inverted Steering',
      'Mouse Drag / Touch Sides — Precision Smooth Steering',
      'Spacebar / Shift — Hyper Overdrive Boost',
      'Up Arrow / W Key — 180° Quick-Flip Across Tunnel',
      'P Key — Pause | R Key — Restart | M Key — Mute | F Key — Fullscreen'
    ],
    start: function (container) {
      const HIGHSCORE_KEY = 'hyper-tunnel-3_highscore';
      const CLEARED_KEY = 'hyper-tunnel-3_cleared';
      const UNLOCKED_KEY = 'hyper-tunnel-3_unlocked';
      const PLAYTIME_KEY = 'hyper-tunnel-3_playtime';
      const MUTE_KEY = 'hyper-tunnel-3_muted';
      const CUSTOM_KEY = 'hyper-tunnel-3_custom_v7';

      container.innerHTML = '';
      const prevPosition = container.style.position;
      if (!container.style.position || container.style.position === 'static') {
        container.style.position = 'relative';
      }
      container.style.overflow = 'hidden';
      container.style.userSelect = 'none';
      container.style.background = '#02040c';
      container.style.fontFamily = "'Orbitron', 'Rajdhani', 'JetBrains Mono', 'Segoe UI', sans-serif";

      // =========================================================================
      // 1. PROCEDURAL WEB AUDIO ENGINE
      // =========================================================================
      let isMuted = localStorage.getItem(MUTE_KEY) === '1';
      let audioCtx = null;

      function ensureAudio() {
        if (isMuted) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playTone(freq, type, duration, gainVal = 0.08, endFreq = null, delay = 0) {
        const ctxA = ensureAudio();
        if (!ctxA) return;
        const now = ctxA.currentTime + delay;
        const osc = ctxA.createOscillator();
        const gain = ctxA.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctxA.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      }

      function playPickupSound(kind) {
        if (kind === 'shield') {
          playTone(460, 'triangle', 0.22, 0.11, 920);
        } else if (kind === 'slowmo') {
          playTone(620, 'sine', 0.26, 0.11, 290);
        } else {
          playTone(587.33, 'sine', 0.1, 0.09, 880);
          playTone(880, 'triangle', 0.14, 0.09, 1318.5, 0.05);
        }
      }

      function playCrashSound() {
        playTone(175, 'sawtooth', 0.42, 0.16, 34);
        playTone(90, 'square', 0.36, 0.13, 24, 0.04);
      }

      function playLevelClearSound() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
          playTone(n, 'triangle', 0.26, 0.1, n * 1.01, i * 0.065);
        });
      }

      // =========================================================================
      // 2. HDR PRISMATIC THEMES & CUSTOMIZATION
      // =========================================================================
      const CUSTOM_SKINS = {
        hyper_rainbow: {
          label: 'Hyper Prism',
          colors: ['#ff1e8a', '#ff6b00', '#ffe600', '#22c55e', '#00f5d4', '#0284c7', '#6366f1', '#a855f7'],
          obsFront: '#ef4444',
          obsTop: '#fca5a5',
          obsSide: '#7f1d1d',
          obsGlow: '#ff1744',
          accent: '#00f0ff',
          skyTop: '#02040d',
          skyBot: '#091534'
        },
        cyber_neon: {
          label: 'CyberSynth',
          colors: ['#06b6d4', '#0284c7', '#8b5cf6', '#ec4899', '#22d3ee', '#6366f1', '#f43f5e', '#0ea5e9'],
          obsFront: '#facc15',
          obsTop: '#fef9c3',
          obsSide: '#854d0e',
          obsGlow: '#fde047',
          accent: '#ff2a85',
          skyTop: '#030210',
          skyBot: '#160730'
        },
        crimson_reactor: {
          label: 'Magma Core',
          colors: ['#18181b', '#27272a', '#3f3f46', '#18181b', '#27272a', '#52525b', '#18181b', '#27272a'],
          obsFront: '#ff3d00',
          obsTop: '#ff9e80',
          obsSide: '#7f0000',
          obsGlow: '#ff6d00',
          accent: '#ff6d00',
          skyTop: '#0c0303',
          skyBot: '#260808'
        },
        emerald_matrix: {
          label: 'Bio Matrix',
          colors: ['#022c22', '#064e3b', '#065f46', '#047857', '#059669', '#047857', '#065f46', '#064e3b'],
          obsFront: '#f43f5e',
          obsTop: '#fda4af',
          obsSide: '#881337',
          obsGlow: '#fb7185',
          accent: '#10b981',
          skyTop: '#020c09',
          skyBot: '#06281e'
        },
        monochrome_pro: {
          label: 'Carbon Zebra',
          colors: ['#0b101d', '#f8fafc', '#0b101d', '#f8fafc', '#0b101d', '#f8fafc', '#0b101d', '#f8fafc'],
          obsFront: '#ef4444',
          obsTop: '#fca5a5',
          obsSide: '#7f1d1d',
          obsGlow: '#f87171',
          accent: '#38bdf8',
          skyTop: '#02050c',
          skyBot: '#0c162b'
        }
      };

      let customConfig = {
        skin: 'hyper_rainbow',
        reticle: 'arc',
        sensitivity: 1.0,
        speedScale: 1.0
      };

      try {
        const saved = JSON.parse(localStorage.getItem(CUSTOM_KEY) || 'null');
        if (saved && typeof saved === 'object') {
          customConfig = { ...customConfig, ...saved };
        }
      } catch (e) {}

      function saveCustomConfig() {
        try {
          localStorage.setItem(CUSTOM_KEY, JSON.stringify(customConfig));
        } catch (e) {}
      }

      // =========================================================================
      // 3. 60 MULTI-AXIS TWISTING SECTORS
      // =========================================================================
      const THEMES = [
        { mode: 'custom' },
        { mode: 'rainbow_bw' },
        { mode: 'custom' },
        { mode: 'bw_only' }
      ];

      const BASE_NAMES = [
        'Rainbow Octagon', 'Crimson Triangles', 'Exterior Core', 'Zebra Tunnel', 'Inside-Out Flip',
        'Prism Valley', 'Hexagon Shift', 'Orbital Hull', 'Red Wedge Alley', 'Phase Inversion',
        'Hyper Corridor', 'Decagon Warp', 'Stratosphere Rim', 'Monochrome Rush', 'Vortex Flip',
        'Twin Triangles', 'Neon Half-Pipe', 'Solar Hull', 'Spiral Wedges', 'Gravity Twist',
        'Solar Vortex', 'Mach 8 Tube', 'Ion Exterior', 'Crimson Crossbars', 'Dual Flip',
        'Hyperspace Run', 'Cobalt Spine', 'Prism Labyrinth', 'Omega Flip', 'Apex Core'
      ];

      const LEVELS = Array.from({ length: 60 }, (_, idx) => {
        const id = idx + 1;
        const tier = idx >= 30 ? ' II' : '';
        const baseName = BASE_NAMES[idx % BASE_NAMES.length] + tier;
        const modeCycle = idx % 5;
        const tunnelMode = modeCycle === 2 ? 'outside' : modeCycle === 4 ? 'alternating' : 'inside';
        const sides = idx % 11 === 6 ? 6 : idx % 11 === 10 ? 10 : 8;
        const theme = THEMES[idx % THEMES.length];

        const length = 4200 + idx * 185;
        const speed = 205 + idx * 3.1;
        const spacing = Math.max(195, 270 - idx * 1.1);

        const patterns = ['single_wedge', 'twin_wedges', 'center_bar'];
        if (id >= 2) patterns.push('spinner_wedges');
        if (id >= 4) patterns.push('zigzag_wedges');
        if (id >= 7) patterns.push('spiral_wedges');

        const curveFreqX = 0.0014 + ((idx * 7) % 9) * 0.00018;
        const curveFreqY = 0.0011 + ((idx * 5) % 7) * 0.00018;
        const curveAmpX = 145 + (idx % 6) * 24;
        const curveAmpY = 95 + ((idx + 2) % 5) * 20;
        const curveDir = idx % 2 === 0 ? 1 : -1;

        return {
          id,
          name: baseName,
          tunnelMode,
          sides,
          theme,
          length,
          speed,
          spacing,
          patterns,
          curveFreqX,
          curveFreqY,
          curveAmpX,
          curveAmpY,
          curveDir
        };
      });

      // =========================================================================
      // 4. PERSISTENT PROGRESS & STATE (NO SAVE SLOTS)
      // =========================================================================
      let highScore = Math.max(0, parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0);
      let unlockedLevel = Math.max(1, Math.min(LEVELS.length, parseInt(localStorage.getItem(UNLOCKED_KEY) || '1', 10) || 1));
      let clearedLevels = {};
      try {
        clearedLevels = JSON.parse(localStorage.getItem(CLEARED_KEY) || '{}') || {};
      } catch (e) {}

      let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      let playtimeSaveTimer = 0;

      function getClearedCount() {
        return Object.values(clearedLevels).filter(Boolean).length;
      }

      function saveProgress() {
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(Math.floor(highScore)));
          localStorage.setItem(UNLOCKED_KEY, String(unlockedLevel));
          localStorage.setItem(CLEARED_KEY, JSON.stringify(clearedLevels));
        } catch (e) {}
      }

      function savePlaytime() {
        try {
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
        } catch (e) {}
      }

      // Game states: 'loading' | 'menu' | 'levelselect' | 'customize' | 'playing' | 'paused' | 'levelclear' | 'gameover'
      let gameState = 'loading';
      let loadProgress = 0;
      let mode = 'levels';
      let currentLevelIdx = 0;

      let score = 0;
      let distance = 0;
      let combo = 1;
      let comboTimer = 0;
      let playerAngle = 0;
      let angularVel = 0;
      let shipBankAngle = 0;
      let currentSpeed = 205;
      let boostEnergy = 100;
      let isBoosting = false;

      let outsideFactor = 0;
      let targetOutsideFactor = 0;
      let activeSides = 8;

      let hasShield = false;
      let slowMoTimer = 0;
      let shakeIntensity = 0;
      let flashAlpha = 0;
      let flashColor = '#ffffff';
      let animTime = 0;

      const SEGMENT_LEN = 18.0;
      const NUM_SEGMENTS = 72;
      const TUNNEL_RADIUS = 135;
      const PLAYER_Z = 22.0;
      const FOCAL_SCALE = 0.10;

      let segments = [];
      let obstacles = [];
      let pickups = [];
      let particles = [];
      let speedLines = [];
      let floatingTexts = [];
      let nextSpawnZ = 560;
      let spiralStep = 0;

      const keys = { left: false, right: false, boost: false };
      let pointerActive = false;
      let pointerLastX = 0;
      let touchSteerDir = 0;

      // =========================================================================
      // 5. TUFF TACTICAL CYBER-COCKPIT UI & ANIMATED LOADING SCREEN
      // =========================================================================
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.style.cssText = 'position:absolute; inset:0; width:100%; height:100%; display:block;';
      container.appendChild(canvas);

      // Subtle CRT Scanline & Tactical Vignette Layer
      const scanlineOverlay = document.createElement('div');
      scanlineOverlay.style.cssText = `
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 10;
        background: repeating-linear-gradient(
          0deg,
          rgba(0, 0, 0, 0.09) 0px,
          rgba(0, 0, 0, 0.09) 1px,
          transparent 1px,
          transparent 3px
        );
      `;
      container.appendChild(scanlineOverlay);

      const visorLayer = document.createElement('div');
      visorLayer.style.cssText = `
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 12;
        color: #f8fafc;
        display: none;
      `;
      container.appendChild(visorLayer);

      // Top-Left Telemetry Pod
      const leftPod = document.createElement('div');
      leftPod.style.cssText = `
        position: absolute;
        top: 12px;
        left: 14px;
        background: linear-gradient(135deg, rgba(4, 10, 24, 0.9), rgba(10, 20, 44, 0.82));
        border-left: 4px solid #00f0ff;
        border-top: 1px solid rgba(0, 240, 255, 0.45);
        border-bottom: 1px solid rgba(0, 240, 255, 0.25);
        clip-path: polygon(0 0, 100% 0, 91% 100%, 0% 100%);
        padding: 8px 28px 8px 14px;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.65);
      `;
      visorLayer.appendChild(leftPod);

      // Top-Center Tactical Sector Visor
      const centerVisor = document.createElement('div');
      centerVisor.style.cssText = `
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(180deg, rgba(4, 10, 24, 0.95), rgba(8, 18, 40, 0.86));
        border-bottom: 2.5px solid #00f0ff;
        border-left: 1px solid rgba(0, 240, 255, 0.4);
        border-right: 1px solid rgba(0, 240, 255, 0.4);
        clip-path: polygon(0 0, 100% 0, 92% 100%, 8% 100%);
        padding: 7px 36px 9px;
        backdrop-filter: blur(10px);
        text-align: center;
        min-width: 265px;
        box-shadow: 0 12px 32px rgba(0, 240, 255, 0.18);
      `;
      visorLayer.appendChild(centerVisor);

      // Top-Right Command Controls
      const rightPod = document.createElement('div');
      rightPod.style.cssText = `
        position: absolute;
        top: 12px;
        right: 14px;
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: 6px;
        background: linear-gradient(225deg, rgba(4, 10, 24, 0.9), rgba(18, 8, 32, 0.82));
        border-right: 4px solid #ff1e8a;
        border-top: 1px solid rgba(255, 30, 138, 0.45);
        border-bottom: 1px solid rgba(255, 30, 138, 0.25);
        clip-path: polygon(8% 0, 100% 0, 100% 100%, 0% 100%);
        padding: 7px 12px 7px 24px;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.65);
      `;
      visorLayer.appendChild(rightPod);

      const podBtnStyle = `
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 3px;
        padding: 5px 9px;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.06em;
        cursor: pointer;
        font-family: inherit;
        transition: all 0.15s ease;
      `;

      const customBtn = document.createElement('button');
      customBtn.textContent = '🎨 STYLE';
      customBtn.title = 'Customize Visuals & Controls';
      customBtn.style.cssText = podBtnStyle;

      const sectorsBtn = document.createElement('button');
      sectorsBtn.textContent = 'SECTORS';
      sectorsBtn.style.cssText = podBtnStyle;

      const pauseBtn = document.createElement('button');
      pauseBtn.textContent = '❚❚';
      pauseBtn.title = 'Pause (P)';
      pauseBtn.style.cssText = podBtnStyle;

      const restartBtn = document.createElement('button');
      restartBtn.textContent = '↻';
      restartBtn.title = 'Restart (R)';
      restartBtn.style.cssText = podBtnStyle;

      const muteBtn = document.createElement('button');
      muteBtn.title = 'Audio (M)';
      muteBtn.style.cssText = podBtnStyle;

      const fsBtn = document.createElement('button');
      fsBtn.textContent = '⛶';
      fsBtn.title = 'Fullscreen (F)';
      fsBtn.style.cssText = podBtnStyle;

      rightPod.appendChild(customBtn);
      rightPod.appendChild(sectorsBtn);
      rightPod.appendChild(pauseBtn);
      rightPod.appendChild(restartBtn);
      rightPod.appendChild(muteBtn);
      rightPod.appendChild(fsBtn);

      // Bottom-Left & Bottom-Right Status Bars
      const bottomLeftGauge = document.createElement('div');
      bottomLeftGauge.style.cssText = `
        position: absolute;
        bottom: 12px;
        left: 14px;
        background: rgba(4, 10, 24, 0.85);
        border-left: 3px solid #facc15;
        border-top: 1px solid rgba(250, 204, 21, 0.25);
        clip-path: polygon(0 0, 94% 0, 100% 100%, 0% 100%);
        padding: 6px 20px 6px 12px;
        font-size: 11px;
        color: #cbd5e1;
        letter-spacing: 0.05em;
        backdrop-filter: blur(8px);
      `;
      visorLayer.appendChild(bottomLeftGauge);

      const bottomRightGauge = document.createElement('div');
      bottomRightGauge.style.cssText = `
        position: absolute;
        bottom: 12px;
        right: 14px;
        background: rgba(4, 10, 24, 0.85);
        border-right: 3px solid #00f0ff;
        border-top: 1px solid rgba(0, 240, 255, 0.25);
        clip-path: polygon(6% 0, 100% 0, 100% 100%, 0% 100%);
        padding: 6px 12px 6px 20px;
        font-size: 11px;
        color: #cbd5e1;
        text-align: right;
        letter-spacing: 0.05em;
        backdrop-filter: blur(8px);
      `;
      visorLayer.appendChild(bottomRightGauge);

      // Fullscreen Modal Overlay (Used for Loading Screen, Briefing, Sectors, Customize, Game Over)
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(4, 10, 24, 0.58) 0%, rgba(2, 4, 12, 0.92) 100%);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 25;
        padding: 20px;
        color: #f8fafc;
      `;
      container.appendChild(overlay);

      function formatPlaytime(seconds) {
        const totalSec = Math.floor(seconds);
        const hrs = Math.floor(totalSec / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
        return `${mins}m ${String(secs).padStart(2, '0')}s`;
      }

      function updateHud() {
        const lvl = LEVELS[currentLevelIdx] || LEVELS[0];
        const skin = CUSTOM_SKINS[customConfig.skin] || CUSTOM_SKINS.hyper_rainbow;
        const isOut = outsideFactor > 0.5;

        leftPod.style.borderLeftColor = skin.accent;
        centerVisor.style.borderBottomColor = skin.accent;

        leftPod.innerHTML = `
          <div style="font-size:9.5px; color:${skin.accent}; letter-spacing:0.14em; font-weight:800;">SCORE TELEMETRY</div>
          <div style="font-size:21px; font-weight:900; color:#ffffff; line-height:1.1; text-shadow:0 0 12px rgba(0,240,255,0.45);">
            ${Math.floor(score).toLocaleString()}
            ${combo > 1 ? `<span style="font-size:12px; color:#facc15; margin-left:4px;">×${combo}</span>` : ''}
          </div>
        `;

        if (mode === 'levels') {
          const pct = Math.min(100, Math.floor((distance / lvl.length) * 100));
          centerVisor.innerHTML = `
            <div style="display:flex; align-items:center; justify-content:center; gap:8px; font-size:11px; font-weight:900; letter-spacing:0.08em;">
              <span style="color:${skin.accent};">SECTOR ${String(lvl.id).padStart(2, '0')}/60</span>
              <span style="padding:1px 6px; border-radius:2px; font-size:9.5px; background:${isOut ? 'rgba(255,30,138,0.28)' : 'rgba(0,240,255,0.22)'}; color:${isOut ? '#ff7ac3' : '#67e8f9'};">
                ${isOut ? 'EXTERIOR' : 'INTERIOR'}
              </span>
              <span style="color:#4ade80;">${pct}%</span>
            </div>
            <div style="margin-top:5px; width:100%; height:4px; background:rgba(255,255,255,0.14); overflow:hidden;">
              <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, ${skin.accent}, #ff1e8a);"></div>
            </div>
          `;
        } else {
          centerVisor.innerHTML = `
            <div style="display:flex; align-items:center; justify-content:center; gap:8px; font-size:11px; font-weight:900; letter-spacing:0.08em;">
              <span style="color:#ff7ac3;">ENDLESS VORTEX</span>
              <span style="color:#4ade80;">${Math.floor(distance)}M</span>
            </div>
          `;
        }

        bottomLeftGauge.innerHTML = `
          <span style="color:#94a3b8;">RECORD:</span> <strong style="color:#facc15;">${Math.floor(highScore).toLocaleString()}</strong>
          &nbsp;•&nbsp;
          <span style="color:#94a3b8;">PLAYTIME:</span> <strong style="color:#f8fafc;">${formatPlaytime(totalPlaytime)}</strong>
        `;

        bottomRightGauge.innerHTML = `
          <span style="color:#94a3b8;">VELOCITY:</span> <strong style="color:${skin.accent};">MACH ${(currentSpeed / 34).toFixed(1)}</strong>
          &nbsp;•&nbsp;
          <span style="color:#94a3b8;">CLEARED:</span> <strong style="color:#4ade80;">${getClearedCount()}/60</strong>
        `;

        muteBtn.textContent = isMuted ? '🔇' : '🔊';
        pauseBtn.textContent = gameState === 'paused' ? '▶' : '❚❚';
      }

      // =========================================================================
      // 6. COOL HYPERSPACE LOADING SCREEN
      // =========================================================================
      function showLoadingScreen() {
        gameState = 'loading';
        loadProgress = 0;
        visorLayer.style.display = 'none';
        overlay.style.display = 'flex';
        overlay.style.background = 'radial-gradient(circle at center, rgba(4, 12, 30, 0.45) 0%, rgba(2, 4, 12, 0.88) 100%)';

        overlay.innerHTML = `
          <div style="max-width: 520px; width: 100%; background: rgba(4, 10, 24, 0.92); border: 1.5px solid #00f0ff; clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px); padding: 28px 32px; box-shadow: 0 0 65px rgba(0, 240, 255, 0.25);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:10px; font-weight:900; letter-spacing:0.22em; color:#ff1e8a;">HYPER-DRIVE ENGINE v3.0</span>
              <span id="ht3-load-pct" style="font-size:14px; font-weight:900; color:#00f0ff;">0%</span>
            </div>
            <h1 style="margin:0 0 14px; font-size:32px; font-weight:900; letter-spacing:0.06em; background:linear-gradient(90deg, #ffffff, #00f0ff, #ff1e8a); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">
              HYPER TUNNEL 3
            </h1>
            <div style="width:100%; height:10px; background:rgba(255,255,255,0.08); border:1px solid rgba(0,240,255,0.4); padding:2px; margin-bottom:12px;">
              <div id="ht3-load-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #00f0ff, #3b82f6, #ff1e8a); box-shadow:0 0 16px #00f0ff; transition:width 0.06s linear;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:10.5px; color:#94a3b8; letter-spacing:0.1em;">
              <span id="ht3-load-status">CALIBRATING PRISM SHADERS...</span>
              <span>60 SECTORS READY</span>
            </div>
          </div>
        `;
      }

      // =========================================================================
      // 7. OBSTACLE & TUNNEL SEGMENT GENERATION
      // =========================================================================
      function normalizeAngle(a) {
        while (a > Math.PI) a -= Math.PI * 2;
        while (a < -Math.PI) a += Math.PI * 2;
        return a;
      }

      function spawnPattern(zPos, patternName) {
        const baseAngle = Math.random() * Math.PI * 2;

        if (patternName === 'single_wedge') {
          obstacles.push({ z: zPos, depth: 12.0, kind: 'wedge', angle: baseAngle, arc: 0.68, spinSpeed: 0, passed: false });
        } else if (patternName === 'twin_wedges') {
          obstacles.push({ z: zPos, depth: 12.0, kind: 'twin', angle: baseAngle, arc: 0.64, spinSpeed: 0, passed: false });
        } else if (patternName === 'spinner_wedges') {
          obstacles.push({ z: zPos, depth: 12.0, kind: 'twin', angle: baseAngle, arc: 0.58, spinSpeed: 1.5 * (Math.random() < 0.5 ? 1 : -1), passed: false });
        } else if (patternName === 'center_bar') {
          obstacles.push({ z: zPos, depth: 10.0, kind: 'bar', angle: baseAngle, spinSpeed: 0.85 * (Math.random() < 0.5 ? 1 : -1), passed: false });
        } else if (patternName === 'zigzag_wedges') {
          spiralStep += 1;
          obstacles.push({ z: zPos, depth: 12.0, kind: 'wedge', angle: spiralStep % 2 === 0 ? 0.35 : -0.35, arc: 0.78, spinSpeed: 0, passed: false });
        } else if (patternName === 'spiral_wedges') {
          spiralStep += 1;
          obstacles.push({ z: zPos, depth: 12.0, kind: 'wedge', angle: (spiralStep * 0.65) % (Math.PI * 2), arc: 0.74, spinSpeed: 0, passed: false });
        }

        if (Math.random() < 0.45) {
          const roll = Math.random();
          const kind = roll < 0.14 ? 'shield' : roll < 0.26 ? 'slowmo' : 'prism';
          pickups.push({
            z: zPos + 65,
            angle: normalizeAngle(baseAngle + Math.PI / 2),
            kind,
            collected: false
          });
        }
      }

      function initTunnelSegments() {
        segments = [];
        for (let i = 0; i < NUM_SEGMENTS; i++) {
          segments.push({ z: (i - 1) * SEGMENT_LEN, band: i });
        }
        speedLines = [];
        for (let i = 0; i < 110; i++) {
          speedLines.push({
            angle: Math.random() * Math.PI * 2,
            z: Math.random() * NUM_SEGMENTS * SEGMENT_LEN,
            len: 46 + Math.random() * 88,
            alpha: 0.5 + Math.random() * 0.5
          });
        }
      }

      function startLevel(idx, selectedMode = 'levels') {
        mode = selectedMode;
        currentLevelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
        const lvl = LEVELS[currentLevelIdx];

        score = 0;
        distance = 0;
        combo = 1;
        comboTimer = 0;
        playerAngle = 0;
        angularVel = 0;
        shipBankAngle = 0;
        currentSpeed = lvl.speed * customConfig.speedScale;
        boostEnergy = 100;
        isBoosting = false;
        hasShield = false;
        slowMoTimer = 0;
        shakeIntensity = 0;
        flashAlpha = 0;
        spiralStep = 0;

        if (mode === 'levels') {
          targetOutsideFactor = lvl.tunnelMode === 'outside' ? 1 : 0;
          outsideFactor = targetOutsideFactor;
          activeSides = lvl.sides;
        } else {
          targetOutsideFactor = 0;
          outsideFactor = 0;
          activeSides = 8;
        }

        obstacles = [];
        pickups = [];
        particles = [];
        floatingTexts = [];
        initTunnelSegments();

        nextSpawnZ = 560;
        const farHorizon = NUM_SEGMENTS * SEGMENT_LEN;
        const maxGenZ = mode === 'levels' ? lvl.length - 220 : farHorizon + 200;
        while (nextSpawnZ < maxGenZ) {
          const pat = lvl.patterns[Math.floor(Math.random() * lvl.patterns.length)];
          spawnPattern(nextSpawnZ, pat);
          nextSpawnZ += lvl.spacing;
        }

        gameState = 'playing';
        overlay.style.display = 'none';
        visorLayer.style.display = 'block';
        updateHud();
      }

      // =========================================================================
      // 8. COLLISION & EVENTS
      // =========================================================================
      function checkObstacleHit(obs) {
        const rel = normalizeAngle(playerAngle - obs.angle);
        const pad = 0.13;
        if (obs.kind === 'wedge') return Math.abs(rel) < obs.arc * 0.5 - pad;
        if (obs.kind === 'twin' || obs.kind === 'bar') {
          const halfArc = obs.kind === 'bar' ? 0.28 : obs.arc * 0.5;
          const d1 = Math.abs(rel);
          const d2 = Math.abs(normalizeAngle(playerAngle - (obs.angle + Math.PI)));
          return d1 < halfArc - pad || d2 < halfArc - pad;
        }
        return false;
      }

      function addFloatingText(text, color) {
        floatingTexts.push({ text, color, yOffset: 0, life: 0.9, maxLife: 0.9 });
      }

      function spawnBurst(color, count = 36) {
        const w = canvas.clientWidth || 800;
        const h = canvas.clientHeight || 560;
        const cx = w / 2;
        const cy = h * 0.65;
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 130 + Math.random() * 320;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            r: 2.5 + Math.random() * 4,
            color,
            life: 0.5 + Math.random() * 0.35,
            maxLife: 0.85
          });
        }
      }

      function onLevelComplete() {
        gameState = 'levelclear';
        playLevelClearSound();
        flashColor = '#4ade80';
        flashAlpha = 0.42;

        const lvl = LEVELS[currentLevelIdx];
        clearedLevels[lvl.id] = true;

        if (lvl.id + 1 > unlockedLevel) {
          unlockedLevel = Math.min(LEVELS.length, lvl.id + 1);
        }
        if (score > highScore) {
          highScore = Math.floor(score);
        }
        saveProgress();
        savePlaytime();
        updateHud();
        showLevelClearOverlay();
      }

      function onPlayerCrash() {
        if (hasShield) {
          hasShield = false;
          shakeIntensity = 15;
          flashColor = '#00f0ff';
          flashAlpha = 0.42;
          playTone(250, 'sawtooth', 0.25, 0.14, 70);
          spawnBurst('#00f0ff', 28);
          addFloatingText('AEGIS SHIELD ABSORBED IMPACT', '#00f0ff');
          return;
        }

        gameState = 'gameover';
        shakeIntensity = 24;
        flashColor = '#ef4444';
        flashAlpha = 0.58;
        playCrashSound();
        spawnBurst('#ff1744', 48);

        if (score > highScore) {
          highScore = Math.floor(score);
        }
        saveProgress();
        savePlaytime();
        updateHud();
        showGameOverOverlay();
      }

      // =========================================================================
      // 9. TUFF OVERLAY SCREENS (NO SAVE SLOTS)
      // =========================================================================
      function showCustomizeOverlay() {
        const prevState = gameState;
        gameState = 'customize';
        visorLayer.style.display = 'block';
        overlay.style.display = 'flex';
        const skin = CUSTOM_SKINS[customConfig.skin] || CUSTOM_SKINS.hyper_rainbow;

        overlay.innerHTML = `
          <div style="max-width: 560px; width: 100%; background: rgba(4, 10, 24, 0.96); border: 1.5px solid ${skin.accent}; clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px); padding: 24px 28px; box-shadow: 0 0 60px rgba(0, 240, 255, 0.2);">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.14); padding-bottom:12px; margin-bottom:16px;">
              <div>
                <div style="font-size:10px; letter-spacing:0.2em; color:${skin.accent}; font-weight:900;">VISUAL & FLIGHT TUNING</div>
                <h2 style="margin:0; font-size:21px; font-weight:900; color:#ffffff;">CUSTOMIZE HYPER TUNNEL</h2>
              </div>
              <span style="font-size:10.5px; color:#4ade80; font-weight:800;">AUTO-APPLIED</span>
            </div>

            <div style="margin-bottom:16px;">
              <div style="font-size:11px; font-weight:900; color:#cbd5e1; margin-bottom:8px; letter-spacing:0.08em;">TUNNEL THEME & BARRIER PALETTE</div>
              <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:8px;">
                ${Object.entries(CUSTOM_SKINS).map(([key, s]) => {
                  const active = customConfig.skin === key;
                  return `
                    <button class="ht3-skin-opt" data-skin="${key}" style="
                      padding: 9px 8px;
                      background: ${active ? 'rgba(0, 240, 255, 0.18)' : 'rgba(255,255,255,0.05)'};
                      border: 1.5px solid ${active ? s.accent : 'rgba(255,255,255,0.14)'};
                      color: #ffffff;
                      cursor: pointer;
                      text-align: left;
                      font-family: inherit;
                    ">
                      <div style="font-size:11px; font-weight:900; margin-bottom:5px;">${s.label}</div>
                      <div style="display:flex; height:6px; overflow:hidden;">
                        ${s.colors.slice(0, 5).map(c => `<span style="flex:1; background:${c};"></span>`).join('')}
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div style="margin-bottom:16px;">
              <div style="font-size:11px; font-weight:900; color:#cbd5e1; margin-bottom:8px; letter-spacing:0.08em;">COCKPIT RETICLE STYLE</div>
              <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:8px;">
                ${[
                  ['arc', 'ENERGY ARC'],
                  ['chevron', 'LASER CHEVRON'],
                  ['crosshair', 'TARGET RING']
                ].map(([id, label]) => {
                  const active = customConfig.reticle === id;
                  return `
                    <button class="ht3-ret-opt" data-ret="${id}" style="
                      padding: 8px;
                      background: ${active ? 'rgba(255, 30, 138, 0.24)' : 'rgba(255,255,255,0.05)'};
                      border: 1.5px solid ${active ? '#ff1e8a' : 'rgba(255,255,255,0.14)'};
                      color: #ffffff;
                      font-size: 11px;
                      font-weight: 900;
                      cursor: pointer;
                      font-family: inherit;
                    ">${label}</button>
                  `;
                }).join('')}
              </div>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px; margin-bottom:20px;">
              <div style="background:rgba(255,255,255,0.04); padding:10px 12px; border:1px solid rgba(255,255,255,0.1);">
                <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:6px;">
                  <span style="color:#94a3b8;">TURN SENSITIVITY</span>
                  <strong id="ht3-sens-val" style="color:${skin.accent};">${Math.round(customConfig.sensitivity * 100)}%</strong>
                </div>
                <input id="ht3-sens-slider" type="range" min="0.65" max="1.5" step="0.05" value="${customConfig.sensitivity}" style="width:100%; accent-color:${skin.accent}; cursor:pointer;" />
              </div>

              <div style="background:rgba(255,255,255,0.04); padding:10px 12px; border:1px solid rgba(255,255,255,0.1);">
                <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:6px;">
                  <span style="color:#94a3b8;">VELOCITY SCALE</span>
                  <strong id="ht3-spd-val" style="color:#facc15;">${Math.round(customConfig.speedScale * 100)}%</strong>
                </div>
                <input id="ht3-spd-slider" type="range" min="0.85" max="1.35" step="0.05" value="${customConfig.speedScale}" style="width:100%; accent-color:#facc15; cursor:pointer;" />
              </div>
            </div>

            <button id="ht3-close-custom" style="width:100%; padding:13px; font-size:13px; font-weight:900; letter-spacing:0.1em; color:#02040c; background:linear-gradient(90deg, ${skin.accent}, #4ade80); border:none; clip-path:polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%); cursor:pointer; font-family:inherit;">
              ✓ APPLY & RESUME
            </button>
          </div>
        `;

        overlay.querySelectorAll('.ht3-skin-opt').forEach(btn => {
          btn.addEventListener('click', () => {
            customConfig.skin = btn.getAttribute('data-skin');
            saveCustomConfig();
            updateHud();
            showCustomizeOverlay();
          });
        });

        overlay.querySelectorAll('.ht3-ret-opt').forEach(btn => {
          btn.addEventListener('click', () => {
            customConfig.reticle = btn.getAttribute('data-ret');
            saveCustomConfig();
            showCustomizeOverlay();
          });
        });

        overlay.querySelector('#ht3-sens-slider')?.addEventListener('input', (e) => {
          customConfig.sensitivity = parseFloat(e.target.value);
          const el = overlay.querySelector('#ht3-sens-val');
          if (el) el.textContent = `${Math.round(customConfig.sensitivity * 100)}%`;
          saveCustomConfig();
        });

        overlay.querySelector('#ht3-spd-slider')?.addEventListener('input', (e) => {
          customConfig.speedScale = parseFloat(e.target.value);
          const el = overlay.querySelector('#ht3-spd-val');
          if (el) el.textContent = `${Math.round(customConfig.speedScale * 100)}%`;
          saveCustomConfig();
        });

        overlay.querySelector('#ht3-close-custom')?.addEventListener('click', () => {
          if (prevState === 'playing' || prevState === 'paused') {
            gameState = 'playing';
            overlay.style.display = 'none';
            updateHud();
          } else {
            showStartOverlay();
          }
        });
      }

      function showStartOverlay() {
        gameState = 'menu';
        visorLayer.style.display = 'block';
        overlay.style.display = 'flex';
        overlay.style.background = 'radial-gradient(circle at center, rgba(4, 10, 24, 0.56) 0%, rgba(2, 4, 12, 0.90) 100%)';
        const skin = CUSTOM_SKINS[customConfig.skin] || CUSTOM_SKINS.hyper_rainbow;

        overlay.innerHTML = `
          <div style="max-width: 690px; width: 100%; position: relative; padding: 28px 32px; background: linear-gradient(145deg, rgba(5, 12, 28, 0.94), rgba(16, 6, 32, 0.94)); border: 1.5px solid ${skin.accent}; clip-path: polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px); box-shadow: 0 0 70px rgba(0, 240, 255, 0.22);">
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.14); padding-bottom: 14px; margin-bottom: 18px;">
              <div>
                <div style="font-size: 10.5px; font-weight: 900; letter-spacing: 0.22em; color: #ff1e8a; margin-bottom: 4px;">PRISMATIC HDR • 0.1X PANORAMIC FOV</div>
                <h1 style="margin: 0; font-size: 32px; font-weight: 900; letter-spacing: 0.05em; background: linear-gradient(90deg, #ffffff, ${skin.accent}, #ff1e8a); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                  HYPER TUNNEL 3
                </h1>
              </div>
              <div style="text-align: right; font-size: 11px; line-height: 1.65;">
                <div style="color: #4ade80; font-weight: 900;">${getClearedCount()}/60 CLEARED</div>
                <div style="color: ${skin.accent}; font-weight: 800;">BEST: ${Math.floor(highScore).toLocaleString()}</div>
                <div style="color: #94a3b8;">TIME: ${formatPlaytime(totalPlaytime)}</div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; margin-bottom: 22px;">
              <div style="background: rgba(0, 240, 255, 0.07); border-left: 3.5px solid ${skin.accent}; padding: 14px 16px;">
                <div style="font-size: 11px; font-weight: 900; letter-spacing: 0.14em; color: ${skin.accent}; margin-bottom: 8px;">HOW TO PLAY</div>
                <p style="margin: 0 0 8px; font-size: 12px; color: #e2e8f0; line-height: 1.55;">
                  Blast at Mach velocity through glossy, multi-axis twisting prism tunnels with razor-sharp depth lighting.
                </p>
                <p style="margin: 0; font-size: 12px; color: #cbd5e1; line-height: 1.55;">
                  Evade crimson barriers across 60 <strong>Interior</strong>, <strong>Exterior</strong>, and <strong>Inside-Out Flip</strong> stages.
                </p>
              </div>

              <div style="background: rgba(255, 30, 138, 0.07); border-left: 3.5px solid #ff1e8a; padding: 14px 16px;">
                <div style="font-size: 11px; font-weight: 900; letter-spacing: 0.14em; color: #ff1e8a; margin-bottom: 8px;">FLIGHT CONTROLS</div>
                <div style="display: flex; flex-direction: column; gap: 6px; font-size: 11.5px; color: #f1f5f9;">
                  <div style="display:flex; justify-content:space-between;"><span style="color:#94a3b8;">STEER LEFT / RIGHT</span> <strong>← / → or A / D</strong></div>
                  <div style="display:flex; justify-content:space-between;"><span style="color:#94a3b8;">180° QUICK-FLIP</span> <strong>↑ or W</strong></div>
                  <div style="display:flex; justify-content:space-between;"><span style="color:#94a3b8;">OVERDRIVE BOOST</span> <strong>SPACE / SHIFT</strong></div>
                  <div style="display:flex; justify-content:space-between;"><span style="color:#94a3b8;">POINTER / TOUCH</span> <strong>DRAG / TAP SIDES</strong></div>
                </div>
              </div>
            </div>

            <div style="display: flex; gap: 10px; align-items: stretch;">
              <button id="ht3-play-btn" style="flex: 2; padding: 14px 18px; font-size: 14.5px; font-weight: 900; letter-spacing: 0.08em; color: #02040c; background: linear-gradient(90deg, ${skin.accent}, #38bdf8); border: none; clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%); cursor: pointer; font-family: inherit; box-shadow: 0 0 24px rgba(0, 240, 255, 0.35);">
                ▶ LAUNCH STAGE ${unlockedLevel}
              </button>
              <button id="ht3-levels-btn" style="flex: 1; padding: 14px 10px; font-size: 12px; font-weight: 900; letter-spacing: 0.05em; color: #f8fafc; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.26); cursor: pointer; font-family: inherit;">
                60 STAGES
              </button>
              <button id="ht3-style-btn" style="flex: 1; padding: 14px 10px; font-size: 12px; font-weight: 900; letter-spacing: 0.05em; color: #facc15; background: rgba(250, 204, 21, 0.14); border: 1px solid rgba(250, 204, 21, 0.42); cursor: pointer; font-family: inherit;">
                🎨 STYLE
              </button>
              <button id="ht3-endless-btn" style="flex: 1; padding: 14px 10px; font-size: 12px; font-weight: 900; letter-spacing: 0.05em; color: #ff7ac3; background: rgba(255, 30, 138, 0.18); border: 1px solid rgba(255, 30, 138, 0.45); cursor: pointer; font-family: inherit;">
                ♾️ ENDLESS
              </button>
            </div>
          </div>
        `;

        overlay.querySelector('#ht3-levels-btn')?.addEventListener('click', showLevelSelectOverlay);
        overlay.querySelector('#ht3-style-btn')?.addEventListener('click', showCustomizeOverlay);
        overlay.querySelector('#ht3-endless-btn')?.addEventListener('click', () => startLevel(0, 'endless'));
        overlay.querySelector('#ht3-play-btn')?.addEventListener('click', () => startLevel(unlockedLevel - 1, 'levels'));
      }

      function showLevelSelectOverlay() {
        gameState = 'levelselect';
        visorLayer.style.display = 'block';
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 780px; width: 100%; max-height: 88vh; display: flex; flex-direction: column; background: rgba(4, 10, 24, 0.96); border: 1.5px solid rgba(0, 240, 255, 0.5); clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px); padding: 20px 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; flex-shrink: 0;">
              <div>
                <div style="font-size: 10px; letter-spacing: 0.18em; color: #00f0ff; font-weight: 900;">NAVIGATION MATRIX</div>
                <h2 style="margin: 0; font-size: 20px; font-weight: 900; color: #ffffff;">SELECT SECTOR (60 STAGES)</h2>
              </div>
              <div style="font-size: 12.5px; font-weight: 900; color: #4ade80;">${getClearedCount()} / 60 CLEARED</div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; overflow-y: auto; padding-right: 4px; margin-bottom: 14px;">
              ${LEVELS.map((lvl, idx) => {
                const isUnlocked = lvl.id <= unlockedLevel;
                const isDone = Boolean(clearedLevels[lvl.id]);
                const tag = lvl.tunnelMode === 'outside' ? 'EXT' : lvl.tunnelMode === 'alternating' ? 'FLIP' : `${lvl.sides}S`;
                const statusTxt = !isUnlocked ? '🔒' : isDone ? 'DONE' : 'READY';
                return `
                  <button class="ht3-lvl-card" data-idx="${idx}" ${!isUnlocked ? 'disabled' : ''} style="
                    padding: 7px 2px;
                    cursor: ${isUnlocked ? 'pointer' : 'not-allowed'};
                    border: 1px solid ${isDone ? 'rgba(74, 222, 128, 0.6)' : isUnlocked ? 'rgba(0, 240, 255, 0.45)' : 'rgba(255,255,255,0.08)'};
                    background: ${isDone ? 'rgba(20, 83, 45, 0.48)' : isUnlocked ? 'rgba(12, 26, 56, 0.92)' : 'rgba(4, 8, 18, 0.68)'};
                    color: ${isUnlocked ? '#ffffff' : '#475569'};
                    text-align: center;
                    font-family: inherit;
                  ">
                    <div style="font-size: 13px; font-weight: 900;">${String(lvl.id).padStart(2, '0')}</div>
                    <div style="font-size: 8.5px; font-weight: 900; color: ${lvl.tunnelMode !== 'inside' ? '#ff7ac3' : '#00f0ff'}; margin: 2px 0;">${tag}</div>
                    <div style="font-size: 8.5px; font-weight: 800; color: ${isDone ? '#4ade80' : isUnlocked ? '#94a3b8' : '#475569'};">${statusTxt}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <button id="ht3-back-btn" style="padding: 11px 20px; font-size: 12px; font-weight: 900; letter-spacing: 0.08em; color: #f8fafc; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.24); cursor: pointer; font-family: inherit; flex-shrink: 0;">
              ← RETURN TO BRIEFING
            </button>
          </div>
        `;

        overlay.querySelectorAll('.ht3-lvl-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            startLevel(parseInt(btn.getAttribute('data-idx'), 10), 'levels');
          });
        });
        overlay.querySelector('#ht3-back-btn')?.addEventListener('click', showStartOverlay);
      }

      function showLevelClearOverlay() {
        const lvl = LEVELS[currentLevelIdx];
        const isFinal = currentLevelIdx >= LEVELS.length - 1;
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 440px; width: 100%; background: rgba(4, 10, 24, 0.96); border: 1.5px solid rgba(74, 222, 128, 0.65); clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px); padding: 26px; text-align: center;">
            <div style="font-size: 11px; letter-spacing: 0.22em; color: #4ade80; font-weight: 900; margin-bottom: 6px;">
              ✓ SECTOR COMPLETE
            </div>
            <h2 style="margin: 0 0 4px; font-size: 24px; font-weight: 900; color: #ffffff; letter-spacing: 0.06em;">
              ${isFinal ? 'ALL 60 SECTORS CLEARED' : `STAGE ${lvl.id} CLEARED`}
            </h2>
            <p style="margin: 0 0 16px; color: #94a3b8; font-size: 12.5px;">
              ${lvl.name.toUpperCase()}
            </p>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; background: rgba(255,255,255,0.05); padding: 12px; margin-bottom: 18px; border: 1px solid rgba(255,255,255,0.12);">
              <div>
                <div style="font-size: 9.5px; letter-spacing: 0.1em; color: #94a3b8;">FINAL SCORE</div>
                <div style="font-size: 20px; font-weight: 900; color: #00f0ff;">${Math.floor(score).toLocaleString()}</div>
              </div>
              <div>
                <div style="font-size: 9.5px; letter-spacing: 0.1em; color: #94a3b8;">CAMPAIGN PROGRESS</div>
                <div style="font-size: 20px; font-weight: 900; color: #4ade80;">${getClearedCount()}/60</div>
              </div>
            </div>
            <div style="display: flex; gap: 10px;">
              <button id="ht3-retry-btn" style="flex: 1; padding: 12px; font-size: 12.5px; font-weight: 900; color: #f8fafc; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.24); cursor: pointer; font-family: inherit;">
                ↻ REPLAY
              </button>
              <button id="ht3-next-btn" style="flex: 1.6; padding: 12px; font-size: 13.5px; font-weight: 900; color: #02040c; background: linear-gradient(90deg, #00f0ff, #4ade80); border: none; cursor: pointer; font-family: inherit;">
                ${isFinal ? '♾️ ENDLESS VORTEX' : 'NEXT STAGE ▶'}
              </button>
            </div>
          </div>
        `;

        overlay.querySelector('#ht3-retry-btn')?.addEventListener('click', () => startLevel(currentLevelIdx, 'levels'));
        overlay.querySelector('#ht3-next-btn')?.addEventListener('click', () => {
          if (isFinal) startLevel(0, 'endless');
          else startLevel(currentLevelIdx + 1, 'levels');
        });
      }

      function showGameOverOverlay() {
        const lvl = LEVELS[currentLevelIdx];
        const pct = mode === 'levels' ? `${Math.min(100, Math.floor((distance / lvl.length) * 100))}%` : `${Math.floor(distance)}M`;
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 440px; width: 100%; background: rgba(4, 10, 24, 0.96); border: 1.5px solid rgba(244, 63, 94, 0.7); clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px); padding: 26px; text-align: center;">
            <div style="font-size: 10px; letter-spacing: 0.22em; color: #f43f5e; font-weight: 900; margin-bottom: 4px;">HULL INTEGRITY CRITICAL</div>
            <h2 style="margin: 0 0 6px; font-size: 26px; font-weight: 900; color: #ffffff; letter-spacing: 0.06em;">SYSTEM CRASH</h2>
            <p style="margin: 0 0 16px; color: #94a3b8; font-size: 12.5px;">
              ${mode === 'levels' ? `STAGE ${lvl.id}: ${lvl.name.toUpperCase()} — PROGRESS ${pct}` : `DISTANCE COVERED: ${pct}`}
            </p>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; background: rgba(255,255,255,0.05); padding: 12px; margin-bottom: 18px; border: 1px solid rgba(255,255,255,0.12);">
              <div>
                <div style="font-size: 9.5px; letter-spacing: 0.1em; color: #94a3b8;">RUN SCORE</div>
                <div style="font-size: 20px; font-weight: 900; color: #00f0ff;">${Math.floor(score).toLocaleString()}</div>
              </div>
              <div>
                <div style="font-size: 9.5px; letter-spacing: 0.1em; color: #94a3b8;">ALL-TIME RECORD</div>
                <div style="font-size: 20px; font-weight: 900; color: #facc15;">${Math.floor(highScore).toLocaleString()}</div>
              </div>
            </div>
            <div style="display: flex; gap: 10px;">
              <button id="ht3-menu-btn" style="flex: 1; padding: 12px; font-size: 12.5px; font-weight: 900; color: #f8fafc; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.24); cursor: pointer; font-family: inherit;">
                SECTORS
              </button>
              <button id="ht3-again-btn" style="flex: 1.6; padding: 12px; font-size: 13.5px; font-weight: 900; color: #02040c; background: linear-gradient(90deg, #00f0ff, #38bdf8); border: none; cursor: pointer; font-family: inherit;">
                ↻ RELAUNCH (R)
              </button>
            </div>
          </div>
        `;

        overlay.querySelector('#ht3-menu-btn')?.addEventListener('click', showLevelSelectOverlay);
        overlay.querySelector('#ht3-again-btn')?.addEventListener('click', () => startLevel(currentLevelIdx, mode));
      }

      // =========================================================================
      // 10. ULTRA-HD SPECULAR BEVEL 3D TUNNEL RENDERER
      // =========================================================================
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      function resize() {
        const w = Math.max(320, container.clientWidth || 800);
        const h = Math.max(240, container.clientHeight || 580);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function getTunnelBend(wz) {
        const lvl = LEVELS[currentLevelIdx] || LEVELS[0];
        const worldZ = distance + (wz - PLAYER_Z);
        const distAhead = Math.max(0, wz - PLAYER_Z);
        const t = distAhead / (NUM_SEGMENTS * SEGMENT_LEN);
        const tSafe = Math.max(0, (t - 0.18) / 0.82);
        const bendScale = tSafe * tSafe * 1.15;

        const waveX =
          Math.sin(worldZ * lvl.curveFreqX) * lvl.curveAmpX * lvl.curveDir +
          Math.cos(worldZ * lvl.curveFreqX * 0.45 + 1.2) * (lvl.curveAmpX * 0.45);

        const waveY =
          Math.cos(worldZ * lvl.curveFreqY) * lvl.curveAmpY +
          Math.sin(worldZ * lvl.curveFreqY * 0.5 - 0.8) * (lvl.curveAmpY * 0.4);

        const baseWaveX =
          Math.sin(distance * lvl.curveFreqX) * lvl.curveAmpX * lvl.curveDir +
          Math.cos(distance * lvl.curveFreqX * 0.45 + 1.2) * (lvl.curveAmpX * 0.45);

        const baseWaveY =
          Math.cos(distance * lvl.curveFreqY) * lvl.curveAmpY +
          Math.sin(distance * lvl.curveFreqY * 0.5 - 0.8) * (lvl.curveAmpY * 0.4);

        return {
          x: (waveX - baseWaveX) * bendScale,
          y: (waveY - baseWaveY) * bendScale
        };
      }

      function project3D(wx, wy, wz, w, h) {
        const zSafe = Math.max(0.35, wz);
        const focal = w * (FOCAL_SCALE * (isBoosting ? 0.88 : 1.0));
        const bend = getTunnelBend(wz);

        const camY = 92 * (1 - outsideFactor) + (-182) * outsideFactor;
        const horizonY = h * (0.48 + outsideFactor * 0.06);

        const relX = wx + bend.x;
        const relY = wy - camY + bend.y;

        const sx = w * 0.5 + (relX * focal) / zSafe;
        const sy = horizonY + (relY * focal) / zSafe;
        return { x: sx, y: sy };
      }

      function draw3DTriangleWedge(zFront, zBack, angle, arc, rWall, rTip, w, h, fillFront, fillTop, fillSide, glowColor) {
        const a1 = angle - arc * 0.5 + Math.PI / 2;
        const a2 = angle + arc * 0.5 + Math.PI / 2;
        const aMid = angle + Math.PI / 2;

        const fBase1 = project3D(Math.cos(a1) * rWall, Math.sin(a1) * rWall, zFront, w, h);
        const fBase2 = project3D(Math.cos(a2) * rWall, Math.sin(a2) * rWall, zFront, w, h);
        const fTip = project3D(Math.cos(aMid) * rTip, Math.sin(aMid) * rTip, zFront, w, h);

        const bBase1 = project3D(Math.cos(a1) * rWall, Math.sin(a1) * rWall, zBack, w, h);
        const bBase2 = project3D(Math.cos(a2) * rWall, Math.sin(a2) * rWall, zBack, w, h);
        const bTip = project3D(Math.cos(aMid) * rTip, Math.sin(aMid) * rTip, zBack, w, h);

        ctx.fillStyle = fillSide;
        for (const q of [
          [fBase1, fTip, bTip, bBase1],
          [fBase1, fBase2, bBase2, bBase1]
        ]) {
          ctx.beginPath();
          ctx.moveTo(q[0].x, q[0].y);
          ctx.lineTo(q[1].x, q[1].y);
          ctx.lineTo(q[2].x, q[2].y);
          ctx.lineTo(q[3].x, q[3].y);
          ctx.closePath();
          ctx.fill();
        }

        ctx.fillStyle = fillTop;
        ctx.beginPath();
        ctx.moveTo(fBase2.x, fBase2.y);
        ctx.lineTo(fTip.x, fTip.y);
        ctx.lineTo(bTip.x, bTip.y);
        ctx.lineTo(bBase2.x, bBase2.y);
        ctx.closePath();
        ctx.fill();

        const grad = ctx.createLinearGradient(fBase1.x, fBase1.y, fTip.x, fTip.y);
        grad.addColorStop(0, fillSide);
        grad.addColorStop(0.55, fillFront);
        grad.addColorStop(1, fillTop);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(fBase1.x, fBase1.y);
        ctx.lineTo(fBase2.x, fBase2.y);
        ctx.lineTo(fTip.x, fTip.y);
        ctx.closePath();
        ctx.fill();

        // Specular Rim & Laser Edge Highlight
        ctx.save();
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 16;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      }

      function draw3DCrossBar(zFront, zBack, angle, rSpan, w, h, fillFront, fillTop, fillSide, glowColor) {
        const a = angle + Math.PI / 2;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const px = -sinA;
        const py = cosA;
        const thick = rSpan * 0.14;
        const len = rSpan * 0.99;

        const f1 = project3D(-cosA * len + px * thick, -sinA * len + py * thick, zFront, w, h);
        const f2 = project3D(cosA * len + px * thick, sinA * len + py * thick, zFront, w, h);
        const f3 = project3D(cosA * len - px * thick, sinA * len - py * thick, zFront, w, h);
        const f4 = project3D(-cosA * len - px * thick, -sinA * len - py * thick, zFront, w, h);

        const b1 = project3D(-cosA * len + px * thick, -sinA * len + py * thick, zBack, w, h);
        const b2 = project3D(cosA * len + px * thick, sinA * len + py * thick, zBack, w, h);
        const b3 = project3D(cosA * len - px * thick, sinA * len - py * thick, zBack, w, h);
        const b4 = project3D(-cosA * len - px * thick, -sinA * len - py * thick, zBack, w, h);

        ctx.fillStyle = fillTop;
        ctx.beginPath();
        ctx.moveTo(f1.x, f1.y);
        ctx.lineTo(f2.x, f2.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.lineTo(b1.x, b1.y);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = fillSide;
        for (const q of [
          [f2, f3, b3, b2],
          [f3, f4, b4, b3],
          [f4, f1, b1, b4]
        ]) {
          ctx.beginPath();
          ctx.moveTo(q[0].x, q[0].y);
          ctx.lineTo(q[1].x, q[1].y);
          ctx.lineTo(q[2].x, q[2].y);
          ctx.lineTo(q[3].x, q[3].y);
          ctx.closePath();
          ctx.fill();
        }

        const grad = ctx.createLinearGradient(f1.x, f1.y, f3.x, f3.y);
        grad.addColorStop(0, fillTop);
        grad.addColorStop(0.5, fillFront);
        grad.addColorStop(1, fillSide);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(f1.x, f1.y);
        ctx.lineTo(f2.x, f2.y);
        ctx.lineTo(f3.x, f3.y);
        ctx.lineTo(f4.x, f4.y);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 16;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      }

      function draw() {
        const w = container.clientWidth || 800;
        const h = container.clientHeight || 580;
        const lvl = LEVELS[currentLevelIdx] || LEVELS[0];
        const theme = lvl.theme;
        const skin = CUSTOM_SKINS[customConfig.skin] || CUSTOM_SKINS.hyper_rainbow;
        const farZ = (NUM_SEGMENTS - 1) * SEGMENT_LEN;

        ctx.save();
        if (shakeIntensity > 0.2) {
          ctx.translate((Math.random() - 0.5) * shakeIntensity, (Math.random() - 0.5) * shakeIntensity);
        }

        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, skin.skyTop);
        bgGrad.addColorStop(1, skin.skyBot);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Cosmic Exterior Environment
        if (outsideFactor > 0.05) {
          const vpSky = project3D(0, 0, farZ * 0.9, w, h);
          const auroraGrad = ctx.createRadialGradient(vpSky.x, vpSky.y, 12, vpSky.x, vpSky.y, Math.max(w, h) * 0.9);
          auroraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.32)');
          auroraGrad.addColorStop(0.45, 'rgba(168, 85, 247, 0.18)');
          auroraGrad.addColorStop(1, 'rgba(2, 4, 12, 0)');
          ctx.globalAlpha = outsideFactor;
          ctx.fillStyle = auroraGrad;
          ctx.fillRect(0, 0, w, h);

          for (let i = 0; i < 140; i++) {
            const depthLayer = (i % 3) + 1;
            const sx = (i * 197 + Math.floor(distance * 0.14 * depthLayer)) % w;
            const sy = (i * 313 + Math.floor(distance * 0.05 * depthLayer)) % h;
            const sz = depthLayer === 3 ? 2.6 : depthLayer === 2 ? 1.8 : 1.1;
            ctx.fillStyle = i % 5 === 0 ? skin.accent : '#f0f9ff';
            ctx.fillRect(sx, sy, sz, sz);
          }

          ctx.strokeStyle = 'rgba(0, 240, 255, 0.26)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.ellipse(vpSky.x, vpSky.y + 42, w * 0.72, h * 0.24, -0.06, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Back-to-Front Prismatic Bevel Tunnel Rendering
        const sortedSegs = [...segments].sort((a, b) => b.z - a.z);
        const sides = Math.max(3, Math.round(activeSides));
        const stepAng = (Math.PI * 2) / sides;
        const rTunnel = TUNNEL_RADIUS * (1.0 - outsideFactor * 0.35);

        for (let i = 0; i < sortedSegs.length - 1; i++) {
          const segFar = sortedSegs[i];
          const segNear = sortedSegs[i + 1];
          if (segNear.z > segFar.z) continue;

          const zFar = segFar.z;
          const zNear = segNear.z;
          if (zFar < 0.4) continue;

          const zone = Math.floor(segFar.band / 6) % 3;
          const isBwZone = theme.mode === 'bw_only' || (theme.mode === 'rainbow_bw' && zone !== 0);
          const depthRatio = Math.min(1, Math.max(0, zFar / farZ));
          const isRingAccent = segFar.band % 4 === 0;

          for (let s = 0; s < sides; s++) {
            const a1 = (s - 0.504) * stepAng - playerAngle + Math.PI / 2;
            const a2 = (s + 0.504) * stepAng - playerAngle + Math.PI / 2;

            const p1Far = project3D(Math.cos(a1) * rTunnel, Math.sin(a1) * rTunnel, zFar, w, h);
            const p2Far = project3D(Math.cos(a2) * rTunnel, Math.sin(a2) * rTunnel, zFar, w, h);
            const p2Near = project3D(Math.cos(a2) * rTunnel, Math.sin(a2) * rTunnel, zNear, w, h);
            const p1Near = project3D(Math.cos(a1) * rTunnel, Math.sin(a1) * rTunnel, zNear, w, h);

            let faceColor;
            if (isBwZone) {
              faceColor = segFar.band % 2 === 0 ? '#0b101d' : '#f8fafc';
            } else {
              faceColor = skin.colors[(s + segFar.band * 2) % skin.colors.length];
            }

            // Glassy Panel Gradient Shading
            const tileGrad = ctx.createLinearGradient(p1Far.x, p1Far.y, p2Near.x, p2Near.y);
            tileGrad.addColorStop(0, faceColor);
            tileGrad.addColorStop(1, faceColor);

            ctx.fillStyle = tileGrad;
            ctx.beginPath();
            ctx.moveTo(p1Far.x, p1Far.y);
            ctx.lineTo(p2Far.x, p2Far.y);
            ctx.lineTo(p2Near.x, p2Near.y);
            ctx.lineTo(p1Near.x, p1Near.y);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = faceColor;
            ctx.lineWidth = 2.0;
            ctx.stroke();

            // Specular Directional Lighting
            const wallDot = Math.sin((s / sides) * Math.PI * 2 - playerAngle);
            if (wallDot > 0.1) {
              ctx.fillStyle = `rgba(255, 255, 255, ${(wallDot - 0.1) * (0.34 + outsideFactor * 0.16)})`;
              ctx.fill();
            } else if (wallDot < -0.15) {
              ctx.fillStyle = `rgba(0, 0, 0, ${(-wallDot - 0.15) * 0.34})`;
              ctx.fill();
            }

            // Glossy Inner Bevel Panel Inset (Matches cover art bevel depth!)
            if (depthRatio < 0.55) {
              const cxTile = (p1Far.x + p2Far.x + p2Near.x + p1Near.x) * 0.25;
              const cyTile = (p1Far.y + p2Far.y + p2Near.y + p1Near.y) * 0.25;
              const inset = 0.78;
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(cxTile + (p1Far.x - cxTile) * inset, cyTile + (p1Far.y - cyTile) * inset);
              ctx.lineTo(cxTile + (p2Far.x - cxTile) * inset, cyTile + (p2Far.y - cyTile) * inset);
              ctx.lineTo(cxTile + (p2Near.x - cxTile) * inset, cyTile + (p2Near.y - cyTile) * inset);
              ctx.lineTo(cxTile + (p1Near.x - cxTile) * inset, cyTile + (p1Near.y - cyTile) * inset);
              ctx.closePath();
              ctx.stroke();
            }

            // Crisp White/Neon Panel Seam Grid
            if (isRingAccent && depthRatio < 0.85) {
              ctx.strokeStyle = skin.accent;
              ctx.lineWidth = depthRatio < 0.35 ? 2.1 : 1.2;
              ctx.beginPath();
              ctx.moveTo(p1Near.x, p1Near.y);
              ctx.lineTo(p2Near.x, p2Near.y);
              ctx.stroke();
            }

            ctx.strokeStyle = isBwZone
              ? 'rgba(0, 240, 255, 0.38)'
              : 'rgba(255, 255, 255, 0.42)';
            ctx.lineWidth = depthRatio < 0.3 ? 1.5 : 1.0;
            ctx.stroke();

            if (outsideFactor > 0.25 && segFar.band % 2 === 0) {
              ctx.strokeStyle = `rgba(0, 240, 255, ${outsideFactor * 0.58})`;
              ctx.lineWidth = 1.7;
              ctx.stroke();
            }
          }
        }

        // Blinding Hyperspace Portal Core at Far End
        const vp = project3D(0, 0, farZ, w, h);
        const portalGlow = ctx.createRadialGradient(vp.x, vp.y, 1, vp.x, vp.y, 46);
        portalGlow.addColorStop(0, '#ffffff');
        portalGlow.addColorStop(0.32, 'rgba(255,255,255,0.9)');
        portalGlow.addColorStop(0.6, skin.accent);
        portalGlow.addColorStop(1, 'rgba(2, 4, 12, 0)');
        ctx.fillStyle = portalGlow;
        ctx.beginPath();
        ctx.arc(vp.x, vp.y, 46, 0, Math.PI * 2);
        ctx.fill();

        // High-Velocity Laser Streaks
        if (gameState === 'playing' || gameState === 'loading' || gameState === 'menu') {
          const rStreak = outsideFactor > 0.5 ? rTunnel * 1.42 : rTunnel * 0.91;
          ctx.lineCap = 'round';
          for (const sl of speedLines) {
            const ang = sl.angle - playerAngle + Math.PI / 2;
            const z1 = Math.max(2, sl.z);
            const z2 = Math.min(farZ * 0.92, sl.z + sl.len * (isBoosting ? 2.4 : 1.45));
            if (z1 >= z2) continue;

            const p1 = project3D(Math.cos(ang) * rStreak, Math.sin(ang) * rStreak, z1, w, h);
            const p2 = project3D(Math.cos(ang) * rStreak, Math.sin(ang) * rStreak, z2, w, h);

            ctx.strokeStyle = isBoosting
              ? skin.accent
              : `rgba(255, 255, 255, ${sl.alpha * 0.85})`;
            ctx.lineWidth = isBoosting ? 3.2 : 2.2;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Finish Gate Ring
        if (mode === 'levels' && gameState === 'playing') {
          const remZ = lvl.length - distance + PLAYER_Z;
          if (remZ > 1 && remZ < farZ) {
            ctx.save();
            ctx.shadowColor = '#4ade80';
            ctx.shadowBlur = 20;
            ctx.strokeStyle = '#4ade80';
            ctx.lineWidth = 8;
            ctx.beginPath();
            for (let s = 0; s <= sides; s++) {
              const a = (s - 0.5) * stepAng - playerAngle + Math.PI / 2;
              const pt = project3D(Math.cos(a) * rTunnel, Math.sin(a) * rTunnel, remZ, w, h);
              if (s === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            }
            ctx.stroke();
            ctx.restore();
          }
        }

        // 3D Glossy Crimson / Neon Obstacles
        const sortedObs = [...obstacles].sort((a, b) => b.z - a.z);
        for (const obs of sortedObs) {
          if (obs.z < 1 || obs.z > farZ) continue;
          const zF = obs.z;
          const zB = obs.z + obs.depth;
          const screenAng = obs.angle - playerAngle;

          const rWall = rTunnel * 0.99;
          const rTip = outsideFactor > 0.5 ? rTunnel * 1.72 : rTunnel * 0.16;

          if (obs.kind === 'wedge') {
            draw3DTriangleWedge(zF, zB, screenAng, obs.arc, rWall, rTip, w, h, skin.obsFront, skin.obsTop, skin.obsSide, skin.obsGlow);
          } else if (obs.kind === 'twin') {
            draw3DTriangleWedge(zF, zB, screenAng, obs.arc, rWall, rTip, w, h, skin.obsFront, skin.obsTop, skin.obsSide, skin.obsGlow);
            draw3DTriangleWedge(zF, zB, screenAng + Math.PI, obs.arc, rWall, rTip, w, h, skin.obsFront, skin.obsTop, skin.obsSide, skin.obsGlow);
          } else if (obs.kind === 'bar') {
            draw3DCrossBar(zF, zB, screenAng, rWall, w, h, skin.obsFront, skin.obsTop, skin.obsSide, skin.obsGlow);
          }
        }

        // Energy Prisms & Power-Ups
        const rTrack = outsideFactor > 0.5 ? rTunnel * 1.26 : rTunnel * 0.78;
        for (const p of pickups) {
          if (p.collected || p.z < 1 || p.z > farZ) continue;
          const ang = p.angle - playerAngle + Math.PI / 2;
          const pos = project3D(Math.cos(ang) * rTrack, Math.sin(ang) * rTrack, p.z, w, h);
          const size = Math.max(5, (w * 0.015 * 48) / (p.z + 10));

          ctx.save();
          ctx.translate(pos.x, pos.y);
          ctx.rotate(animTime * 5.0);
          const pColor = p.kind === 'shield' ? '#00f0ff' : p.kind === 'slowmo' ? '#facc15' : '#ffffff';
          ctx.shadowColor = pColor;
          ctx.shadowBlur = 18;
          ctx.fillStyle = pColor;
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(0, -size);
          ctx.lineTo(size * 0.75, 0);
          ctx.lineTo(0, size);
          ctx.lineTo(-size * 0.75, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Threat Proximity Warning
        if (gameState === 'playing') {
          let dangerObs = null;
          for (const obs of obstacles) {
            if (!obs.passed && obs.z > PLAYER_Z && obs.z < 360) {
              if (checkObstacleHit(obs)) {
                if (!dangerObs || obs.z < dangerObs.z) dangerObs = obs;
              }
            }
          }
          if (dangerObs) {
            const urgency = Math.max(0, 1 - (dangerObs.z - PLAYER_Z) / 340);
            ctx.save();
            ctx.fillStyle = `rgba(255, 23, 68, ${0.18 + urgency * 0.38})`;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.76 - urgency * 10);
            ctx.lineTo(w * 0.5 - 16, h * 0.79 - urgency * 10);
            ctx.lineTo(w * 0.5 + 16, h * 0.79 - urgency * 10);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
        }

        // Cockpit Reticle
        if (gameState === 'playing' || gameState === 'paused') {
          const retX = w * 0.5;
          const retY = h * 0.83;
          const pctBoost = boostEnergy / 100;

          ctx.save();
          ctx.translate(retX, retY);
          ctx.rotate(shipBankAngle * 0.65);

          if (customConfig.reticle === 'chevron') {
            ctx.strokeStyle = isBoosting ? skin.accent : '#facc15';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(-26, 8);
            ctx.lineTo(0, -10);
            ctx.lineTo(26, 8);
            ctx.stroke();

            ctx.fillStyle = skin.accent;
            ctx.fillRect(-24 * pctBoost, 14, 48 * pctBoost, 3.5);
          } else if (customConfig.reticle === 'crosshair') {
            ctx.strokeStyle = 'rgba(255,255,255,0.32)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, -4, 22, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = isBoosting ? skin.accent : '#facc15';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(0, -4, 22, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * pctBoost);
            ctx.stroke();
          } else {
            const arcR = 36;
            ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, arcR, Math.PI * 0.15, Math.PI * 0.85);
            ctx.stroke();

            ctx.strokeStyle = isBoosting ? skin.accent : '#facc15';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, arcR, Math.PI * 0.15, Math.PI * (0.15 + 0.7 * pctBoost));
            ctx.stroke();
          }

          if (hasShield) {
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.92)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, -10, 28, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Overdrive Edge Vignette
        if (isBoosting && gameState === 'playing') {
          const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.65);
          vig.addColorStop(0, 'rgba(0, 240, 255, 0)');
          vig.addColorStop(1, 'rgba(0, 240, 255, 0.28)');
          ctx.fillStyle = vig;
          ctx.fillRect(0, 0, w, h);
        }

        for (const pt of particles) {
          ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.textAlign = 'center';
        for (const ft of floatingTexts) {
          ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
          ctx.fillStyle = ft.color;
          ctx.font = '900 14px Orbitron, sans-serif';
          ctx.fillText(ft.text, w / 2, h / 2 - 48 - ft.yOffset);
        }
        ctx.globalAlpha = 1;

        if (flashAlpha > 0.01) {
          ctx.fillStyle = flashColor;
          ctx.globalAlpha = flashAlpha;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }

        ctx.restore();
      }

      // =========================================================================
      // 11. MAIN ANIMATION & LOADING LOOP
      // =========================================================================
      let animId = null;
      let lastTime = performance.now();

      function loop(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        animTime += dt;

        if (shakeIntensity > 0) shakeIntensity = Math.max(0, shakeIntensity - dt * 45);
        if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 1.6);

        // Animate live 3D tunnel flythrough behind Loading & Menu screens!
        if (gameState === 'loading' || gameState === 'menu' || gameState === 'levelselect' || gameState === 'customize') {
          const demoDz = 260 * dt;
          distance += demoDz;
          playerAngle = normalizeAngle(playerAngle + 0.35 * dt);
          for (const seg of segments) {
            seg.z -= demoDz;
            while (seg.z < -SEGMENT_LEN) {
              seg.z += NUM_SEGMENTS * SEGMENT_LEN;
              seg.band += NUM_SEGMENTS;
            }
          }
          const farHorizon = NUM_SEGMENTS * SEGMENT_LEN;
          for (const sl of speedLines) {
            sl.z -= demoDz * 1.6;
            if (sl.z < 1) sl.z += farHorizon * 0.92;
          }
        }

        // Loading screen progress bar logic
        if (gameState === 'loading') {
          loadProgress = Math.min(100, loadProgress + dt * 95);
          const pctInt = Math.floor(loadProgress);
          const barEl = overlay.querySelector('#ht3-load-bar');
          const pctEl = overlay.querySelector('#ht3-load-pct');
          const stEl = overlay.querySelector('#ht3-load-status');
          if (barEl) barEl.style.width = `${pctInt}%`;
          if (pctEl) pctEl.textContent = `${pctInt}%`;
          if (stEl) {
            if (pctInt < 35) stEl.textContent = 'CALIBRATING PRISM SHADERS...';
            else if (pctInt < 75) stEl.textContent = 'GENERATING 60 TWISTING SECTORS...';
            else stEl.textContent = 'IGNITING HYPER-DRIVE CORE...';
          }
          if (loadProgress >= 100) {
            distance = 0;
            playerAngle = 0;
            showStartOverlay();
          }
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.life -= dt;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        for (let i = floatingTexts.length - 1; i >= 0; i--) {
          const ft = floatingTexts[i];
          ft.yOffset += dt * 36;
          ft.life -= dt;
          if (ft.life <= 0) floatingTexts.splice(i, 1);
        }

        if (gameState === 'playing') {
          totalPlaytime += dt;
          playtimeSaveTimer += dt;
          if (playtimeSaveTimer >= 1.0) {
            playtimeSaveTimer = 0;
            savePlaytime();
          }

          const lvl = LEVELS[currentLevelIdx] || LEVELS[0];
          const farHorizon = NUM_SEGMENTS * SEGMENT_LEN;

          let steerInput = 0;
          if (keys.left) steerInput -= 1;
          if (keys.right) steerInput += 1;
          if (touchSteerDir !== 0) steerInput = touchSteerDir;

          const maxTurnSpeed = 6.2 * customConfig.sensitivity;
          const targetVel = steerInput * maxTurnSpeed;
          angularVel += (targetVel - angularVel) * Math.min(1, dt * 26);
          playerAngle = normalizeAngle(playerAngle + angularVel * dt);

          const targetBank = Math.max(-0.5, Math.min(0.5, angularVel * 0.11));
          shipBankAngle += (targetBank - shipBankAngle) * Math.min(1, dt * 16);

          if (keys.boost && boostEnergy > 4) {
            isBoosting = true;
            boostEnergy = Math.max(0, boostEnergy - dt * 30);
          } else {
            isBoosting = false;
            boostEnergy = Math.min(100, boostEnergy + dt * 26);
          }

          if (slowMoTimer > 0) slowMoTimer = Math.max(0, slowMoTimer - dt);
          if (comboTimer > 0) {
            comboTimer = Math.max(0, comboTimer - dt);
            if (comboTimer === 0) combo = 1;
          }

          if (mode === 'levels') {
            if (lvl.tunnelMode === 'alternating') {
              const pct = distance / lvl.length;
              const quarter = Math.floor(pct * 4);
              const newTarget = quarter % 2 === 1 ? 1 : 0;
              if (newTarget !== targetOutsideFactor) {
                targetOutsideFactor = newTarget;
                flashColor = '#00f0ff';
                flashAlpha = 0.18;
                addFloatingText(newTarget === 1 ? 'EXTERIOR CORE JUMP' : 'INTERIOR DIVE', '#00f0ff');
              }
            }
          } else {
            const phase = Math.floor(distance / 1800);
            const newTarget = phase % 2 === 1 ? 1 : 0;
            if (newTarget !== targetOutsideFactor) {
              targetOutsideFactor = newTarget;
              flashColor = '#00f0ff';
              flashAlpha = 0.18;
              addFloatingText(newTarget === 1 ? 'EXTERIOR CORE JUMP' : 'INTERIOR DIVE', '#00f0ff');
            }
          }
          outsideFactor += (targetOutsideFactor - outsideFactor) * Math.min(1, dt * 4.2);

          const ramp = mode === 'endless' ? Math.min(130, distance * 0.025) : 0;
          const baseSpd = (lvl.speed + ramp) * customConfig.speedScale;
          const speedMult = (isBoosting ? 1.65 : 1.0) * (slowMoTimer > 0 ? 0.6 : 1.0);
          currentSpeed = baseSpd * speedMult;

          const dz = currentSpeed * dt;
          distance += dz;
          score += dz * (isBoosting ? 1.2 : 0.65) * combo;

          if (score > highScore) {
            highScore = Math.floor(score);
          }

          for (const seg of segments) {
            seg.z -= dz;
            while (seg.z < -SEGMENT_LEN) {
              seg.z += NUM_SEGMENTS * SEGMENT_LEN;
              seg.band += NUM_SEGMENTS;
            }
          }

          for (const sl of speedLines) {
            sl.z -= dz * 1.65;
            if (sl.z < 1) {
              sl.z += farHorizon * 0.92;
              sl.angle = Math.random() * Math.PI * 2;
            }
          }

          for (let i = obstacles.length - 1; i >= 0; i--) {
            const obs = obstacles[i];
            obs.z -= dz;
            if (obs.spinSpeed) {
              obs.angle = normalizeAngle(obs.angle + obs.spinSpeed * dt);
            }

            if (!obs.passed && obs.z <= PLAYER_Z) {
              obs.passed = true;
              if (checkObstacleHit(obs)) {
                onPlayerCrash();
                break;
              } else {
                score += 75 * combo;
              }
            }

            if (obs.z < -12) obstacles.splice(i, 1);
          }

          for (let i = pickups.length - 1; i >= 0; i--) {
            const p = pickups[i];
            p.z -= dz;
            if (!p.collected && Math.abs(p.z - PLAYER_Z) < 7.5) {
              if (Math.abs(normalizeAngle(playerAngle - p.angle)) < 0.5) {
                p.collected = true;
                playPickupSound(p.kind);
                if (p.kind === 'shield') {
                  hasShield = true;
                  addFloatingText('AEGIS SHIELD ONLINE', '#00f0ff');
                } else if (p.kind === 'slowmo') {
                  slowMoTimer = 4.5;
                  addFloatingText('CHRONO DILATION', '#facc15');
                } else {
                  combo = Math.min(8, combo + 1);
                  comboTimer = 4.5;
                  score += 150 * combo;
                  addFloatingText(`+${150 * combo} (×${combo})`, '#ffffff');
                }
              }
            }
            if (p.z < -8) pickups.splice(i, 1);
          }

          if (mode === 'levels') {
            if (distance >= lvl.length && gameState === 'playing') {
              onLevelComplete();
            }
          } else {
            nextSpawnZ -= dz;
            while (nextSpawnZ < farHorizon + 180) {
              const allPats = ['single_wedge', 'twin_wedges', 'center_bar', 'spinner_wedges', 'zigzag_wedges', 'spiral_wedges'];
              const pat = allPats[Math.floor(Math.random() * allPats.length)];
              spawnPattern(nextSpawnZ, pat);
              nextSpawnZ += 215;
            }
          }

          updateHud();
        }

        draw();
        animId = requestAnimationFrame(loop);
      }

      // =========================================================================
      // 12. INPUT LISTENERS & CLEANUP
      // =========================================================================
      function onKeyDown(e) {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(e.code)) e.preventDefault();

        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;

        if ((e.code === 'ArrowUp' || e.code === 'KeyW') && gameState === 'playing' && !e.repeat) {
          playerAngle = normalizeAngle(playerAngle + Math.PI);
          playTone(320, 'sine', 0.16, 0.08, 720);
          addFloatingText('180° PHASE FLIP', '#00f0ff');
        }

        if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
          keys.boost = true;
          if (gameState === 'menu') startLevel(unlockedLevel - 1, 'levels');
          else if (gameState === 'levelclear') {
            if (currentLevelIdx < LEVELS.length - 1) startLevel(currentLevelIdx + 1, 'levels');
            else startLevel(0, 'endless');
          } else if (gameState === 'gameover') {
            startLevel(currentLevelIdx, mode);
          }
        }

        if (e.code === 'KeyR' && gameState !== 'loading') startLevel(currentLevelIdx, mode);

        if (e.code === 'KeyP') {
          if (gameState === 'playing') {
            gameState = 'paused';
            updateHud();
          } else if (gameState === 'paused') {
            gameState = 'playing';
            updateHud();
          }
        }

        if (e.code === 'KeyM') {
          isMuted = !isMuted;
          try {
            localStorage.setItem(MUTE_KEY, isMuted ? '1' : '0');
          } catch (err) {}
          updateHud();
        }

        if (e.code === 'KeyF') {
          if (!document.fullscreenElement) {
            if (container.requestFullscreen) container.requestFullscreen().catch(() => {});
          } else if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
        }
      }

      function onKeyUp(e) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
        if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.boost = false;
      }

      function onMouseDown(e) {
        if (gameState !== 'playing') return;
        pointerActive = true;
        pointerLastX = e.clientX;
      }

      function onMouseMove(e) {
        if (!pointerActive || gameState !== 'playing') return;
        const dx = e.clientX - pointerLastX;
        pointerLastX = e.clientX;
        playerAngle = normalizeAngle(playerAngle + dx * 0.012 * customConfig.sensitivity);
      }

      function onMouseUp() {
        pointerActive = false;
      }

      function onTouchStart(e) {
        if (gameState !== 'playing' || !e.touches.length) return;
        const rect = canvas.getBoundingClientRect();
        const tx = e.touches[0].clientX - rect.left;
        touchSteerDir = tx < rect.width / 2 ? -1 : 1;
      }

      function onTouchEnd() {
        touchSteerDir = 0;
      }

      function onCustomClick(e) {
        e.stopPropagation();
        if (gameState === 'customize') showStartOverlay();
        else showCustomizeOverlay();
      }

      function onSectorsClick(e) {
        e.stopPropagation();
        if (gameState === 'levelselect') showStartOverlay();
        else showLevelSelectOverlay();
      }

      function onPauseClick(e) {
        e.stopPropagation();
        if (gameState === 'playing') {
          gameState = 'paused';
          updateHud();
        } else if (gameState === 'paused') {
          gameState = 'playing';
          updateHud();
        }
      }

      function onRestartClick(e) {
        e.stopPropagation();
        startLevel(currentLevelIdx, mode);
      }

      function onMuteClick(e) {
        e.stopPropagation();
        isMuted = !isMuted;
        try {
          localStorage.setItem(MUTE_KEY, isMuted ? '1' : '0');
        } catch (err) {}
        updateHud();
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
        setTimeout(resize, 50);
      }

      window.addEventListener('resize', resize);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('beforeunload', savePlaytime);
      document.addEventListener('fullscreenchange', onFullscreenChange);

      canvas.addEventListener('mousedown', onMouseDown);
      canvas.addEventListener('touchstart', onTouchStart, { passive: true });
      canvas.addEventListener('touchend', onTouchEnd);

      customBtn.addEventListener('click', onCustomClick);
      sectorsBtn.addEventListener('click', onSectorsClick);
      pauseBtn.addEventListener('click', onPauseClick);
      restartBtn.addEventListener('click', onRestartClick);
      muteBtn.addEventListener('click', onMuteClick);
      fsBtn.addEventListener('click', onFullscreenClick);

      resize();
      initTunnelSegments();
      updateHud();
      showLoadingScreen();
      animId = requestAnimationFrame(loop);

      return () => {
        saveProgress();
        savePlaytime();
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('beforeunload', savePlaytime);
        document.removeEventListener('fullscreenchange', onFullscreenChange);

        canvas.removeEventListener('mousedown', onMouseDown);
        canvas.removeEventListener('touchstart', onTouchStart);
        canvas.removeEventListener('touchend', onTouchEnd);

        customBtn.removeEventListener('click', onCustomClick);
        sectorsBtn.removeEventListener('click', onSectorsClick);
        pauseBtn.removeEventListener('click', onPauseClick);
        restartBtn.removeEventListener('click', onRestartClick);
        muteBtn.removeEventListener('click', onMuteClick);
        fsBtn.removeEventListener('click', onFullscreenClick);

        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
        container.style.position = prevPosition;
      };
    }
  });
})();
