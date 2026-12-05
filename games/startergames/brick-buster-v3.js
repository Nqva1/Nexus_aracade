(function () {
  // Procedural 512x512 Crystal-Prism Cover Artwork
  function createBrickBusterIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep atmospheric indigo-obsidian gradient
    const bg = ctx.createRadialGradient(256, 210, 20, 256, 256, 390);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.55, '#090d1e');
    bg.addColorStop(1, '#02040a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle glowing starfield & light grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
    }

    // 3D Glossy Beveled Bricks Grid
    const rows = [
      ['#f43f5e', '#fb7185', '#9f1239'],
      ['#f97316', '#fdba74', '#9a3412'],
      ['#facc15', '#fef08a', '#854d0e'],
      ['#10b981', '#6ee7b7', '#065f46'],
      ['#06b6d4', '#67e8f9', '#155e75']
    ];

    const cols = 4;
    const bw = 102;
    const bh = 34;
    const gap = 12;
    const startX = (512 - (cols * bw + (cols - 1) * gap)) / 2;
    const startY = 46;

    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < cols; c++) {
        // Leave a dramatic shattered gap in row 3-4 for the energy orb
        if ((r === 3 && c === 2) || (r === 4 && c === 1) || (r === 4 && c === 2)) continue;

        const x = startX + c * (bw + gap);
        const y = startY + r * (bh + gap);
        const [mainCol, topCol, botCol] = rows[r];

        ctx.save();
        ctx.shadowColor = mainCol;
        ctx.shadowBlur = 16;

        // Main brick body
        const grad = ctx.createLinearGradient(x, y, x, y + bh);
        grad.addColorStop(0, topCol);
        grad.addColorStop(0.5, mainCol);
        grad.addColorStop(1, botCol);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, 7);
        ctx.fill();

        // Top specular glass highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.beginPath();
        ctx.roundRect(x + 4, y + 3, bw - 8, bh * 0.38, 4);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, 7);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Shattered crystal shards exploding from impact
    const shards = [
      { x: 295, y: 205, r: 12, a: 0.4, c: '#6ee7b7' },
      { x: 335, y: 235, r: 9, a: 1.1, c: '#10b981' },
      { x: 245, y: 245, r: 14, a: -0.5, c: '#67e8f9' },
      { x: 205, y: 215, r: 10, a: -1.2, c: '#06b6d4' },
      { x: 315, y: 175, r: 8, a: 0.8, c: '#fef08a' },
      { x: 270, y: 270, r: 11, a: 0.2, c: '#38bdf8' }
    ];
    for (const sh of shards) {
      ctx.save();
      ctx.translate(sh.x, sh.y);
      ctx.rotate(sh.a);
      ctx.shadowColor = sh.c;
      ctx.shadowBlur = 14;
      ctx.fillStyle = sh.c;
      ctx.beginPath();
      ctx.moveTo(0, -sh.r);
      ctx.lineTo(sh.r * 0.85, sh.r * 0.4);
      ctx.lineTo(-sh.r * 0.7, sh.r * 0.9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Luminous Plasma Trail & Energy Orb
    const trailGrad = ctx.createLinearGradient(256, 430, 290, 215);
    trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    trailGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.35)');
    trailGrad.addColorStop(1, 'rgba(255, 255, 255, 0.85)');
    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(232, 428);
    ctx.quadraticCurveTo(210, 325, 286, 218);
    ctx.stroke();

    // Glowing Energy Ball
    ctx.save();
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 28;
    const orbGrad = ctx.createRadialGradient(282, 212, 2, 286, 218, 22);
    orbGrad.addColorStop(0, '#ffffff');
    orbGrad.addColorStop(0.45, '#7dd3fc');
    orbGrad.addColorStop(1, '#0284c7');
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(286, 218, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sleek Chrome-Cyan Cyber Paddle at Bottom
    const px = 146;
    const py = 436;
    const pw = 220;
    const ph = 26;
    ctx.save();
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 24;
    const padGrad = ctx.createLinearGradient(px, py, px, py + ph);
    padGrad.addColorStop(0, '#e0f2fe');
    padGrad.addColorStop(0.45, '#00f0ff');
    padGrad.addColorStop(1, '#0369a1');
    ctx.fillStyle = padGrad;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 13);
    ctx.fill();

    // Paddle end-caps
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.roundRect(px + 4, py + 4, 22, ph - 8, 8);
    ctx.roundRect(px + pw - 26, py + 4, 22, ph - 8, 8);
    ctx.fill();
    ctx.restore();

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'brick-buster',
    title: 'Brick Buster',
    description: 'Ultra-HDR prismatic brick-breaker with procedural ASMR soundscapes, power-ups, combo multipliers, and deep customization.',
    category: 'Arcade',
    icon: createBrickBusterIcon(),
    bannerGradient: 'linear-gradient(135deg, #00f0ff 0%, #3b82f6 50%, #f43f5e 100%)',
    controls: [
      'Left / Right Arrows or A / D — Smooth Paddle Control',
      'Mouse Move / Touch Drag — Precision Tracking',
      'Spacebar / Click — Launch Energy Orb',
      'P Key — Pause | R Key — Restart | M Key — Mute | F Key — Fullscreen'
    ],
    start: function (container) {
      const HIGHSCORE_KEY = 'brick-buster_highscore';
      const PLAYTIME_KEY = 'brick-buster_playtime';
      const SETTINGS_KEY = 'brick-buster_settings_v3';

      container.innerHTML = '';
      const prevPosition = container.style.position;
      if (!container.style.position || container.style.position === 'static') {
        container.style.position = 'relative';
      }
      container.style.overflow = 'hidden';
      container.style.userSelect = 'none';
      container.style.background = '#040712';
      container.style.fontFamily = "'Orbitron', 'Rajdhani', 'Inter', system-ui, sans-serif";

      // =========================================================================
      // 1. PERSISTENT SETTINGS & STATS
      // =========================================================================
      let highScore = Math.max(0, parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0);
      let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      let playtimeSaveTimer = 0;

      let settings = {
        theme: 'prism_crystal',
        asmrMusic: true,
        sfxEnabled: true,
        asmrTone: 'crystal_chimes', // 'crystal_chimes' | 'marimba_wood' | 'velvet_rain'
        ballSpeedMult: 1.0,
        paddleSizeMult: 1.0,
        particlesHigh: true,
        screenShake: true
      };

      try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
        if (saved && typeof saved === 'object') {
          settings = { ...settings, ...saved };
        }
      } catch (e) {}

      function saveSettings() {
        try {
          localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        } catch (e) {}
      }

      function saveStats() {
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(Math.floor(highScore)));
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
        } catch (e) {}
      }

      const THEMES = {
        prism_crystal: {
          label: 'Prism Crystal',
          bgTop: '#050918',
          bgBot: '#0f172a',
          accent: '#00f0ff',
          paddle: ['#e0f2fe', '#00f0ff', '#0284c7'],
          rows: [
            ['#f43f5e', '#fda4af', '#9f1239'],
            ['#f97316', '#fed7aa', '#9a3412'],
            ['#facc15', '#fef08a', '#854d0e'],
            ['#10b981', '#a7f3d0', '#065f46'],
            ['#06b6d4', '#a5f3fc', '#155e75'],
            ['#8b5cf6', '#ddd6fe', '#4c1d95']
          ]
        },
        sunset_vapor: {
          label: 'Vapor Sunset',
          bgTop: '#0d0418',
          bgBot: '#230b36',
          accent: '#ff2a85',
          paddle: ['#fce7f3', '#ff2a85', '#9d174d'],
          rows: [
            ['#ff2a85', '#f9a8d4', '#831843'],
            ['#fb7185', '#fecdd3', '#9f1239'],
            ['#f59e0b', '#fde68a', '#92400e'],
            ['#a855f7', '#e9d5ff', '#581c87'],
            ['#38bdf8', '#bae6fd', '#075985'],
            ['#2dd4bf', '#99f6e4', '#115e59']
          ]
        },
        emerald_zen: {
          label: 'Jade Zen',
          bgTop: '#020e0b',
          bgBot: '#06261e',
          accent: '#34d399',
          paddle: ['#d1fae5', '#34d399', '#047857'],
          rows: [
            ['#10b981', '#a7f3d0', '#064e3b'],
            ['#14b8a6', '#99f6e4', '#115e59'],
            ['#06b6d4', '#a5f3fc', '#164e63'],
            ['#84cc16', '#d9f99d', '#3f6212'],
            ['#facc15', '#fef08a', '#854d0e'],
            ['#38bdf8', '#bae6fd', '#0c4a6e']
          ]
        }
      };

      // =========================================================================
      // 2. PROCEDURAL ASMR AMBIENT MUSIC & TACTILE SFX ENGINE
      // =========================================================================
      let audioCtx = null;
      let asmrInterval = null;
      let asmrStep = 0;
      let rainNode = null;
      let rainGain = null;

      // Pentatonic & Lydian soothing ASMR frequencies (C4, D4, E4, G4, A4, C5, D5, E5, G5)
      const ASMR_SCALE = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99];

      function ensureAudio() {
        if (!settings.asmrMusic && !settings.sfxEnabled) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function startAsmrEngine() {
        stopAsmrEngine();
        if (!settings.asmrMusic) return;
        const ctxA = ensureAudio();
        if (!ctxA) return;

        // Soft warm pink-noise breeze layer for Velvet Rain / ambient warmth
        const bufferSize = ctxA.sampleRate * 2;
        const noiseBuffer = ctxA.createBuffer(1, bufferSize, ctxA.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.025;
          b6 = white * 0.115926;
        }

        rainNode = ctxA.createBufferSource();
        rainNode.buffer = noiseBuffer;
        rainNode.loop = true;

        const filter = ctxA.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = settings.asmrTone === 'velvet_rain' ? 620 : 280;

        rainGain = ctxA.createGain();
        rainGain.gain.value = settings.asmrTone === 'velvet_rain' ? 0.18 : 0.06;

        rainNode.connect(filter);
        filter.connect(rainGain);
        rainGain.connect(ctxA.destination);
        rainNode.start();

        // Gentle generative ASMR melodic chimes every 680ms
        asmrInterval = setInterval(() => {
          if (!settings.asmrMusic || !audioCtx || audioCtx.state !== 'running') return;
          const now = audioCtx.currentTime;
          const pattern = [0, 2, 4, 7, 5, 4, 2, 3];
          const idx = pattern[asmrStep % pattern.length];
          const freq = ASMR_SCALE[idx] * (asmrStep % 16 === 0 ? 0.5 : 1.0);
          asmrStep++;

          const osc = audioCtx.createOscillator();
          const subOsc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          if (settings.asmrTone === 'marimba_wood') {
            osc.type = 'triangle';
            subOsc.type = 'sine';
          } else {
            osc.type = 'sine';
            subOsc.type = 'sine';
          }

          osc.frequency.setValueAtTime(freq, now);
          subOsc.frequency.setValueAtTime(freq * 2, now);

          const peakGain = settings.asmrTone === 'velvet_rain' ? 0.022 : 0.036;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(peakGain, now + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

          const subGain = audioCtx.createGain();
          subGain.gain.value = 0.15;

          osc.connect(gain);
          subOsc.connect(subGain);
          subGain.connect(gain);
          gain.connect(audioCtx.destination);

          osc.start(now);
          subOsc.start(now);
          osc.stop(now + 1.85);
          subOsc.stop(now + 1.85);
        }, 680);
      }

      function stopAsmrEngine() {
        if (asmrInterval) {
          clearInterval(asmrInterval);
          asmrInterval = null;
        }
        if (rainNode) {
          try { rainNode.stop(); rainNode.disconnect(); } catch (e) {}
          rainNode = null;
        }
      }

      function playAsmrBrickPop(comboCount, rowIdx) {
        if (!settings.sfxEnabled) return;
        const ctxA = ensureAudio();
        if (!ctxA) return;
        const now = ctxA.currentTime;
        const noteFreq = ASMR_SCALE[(rowIdx + comboCount) % ASMR_SCALE.length] * 1.5;

        const osc = ctxA.createOscillator();
        const gain = ctxA.createGain();
        osc.type = settings.asmrTone === 'marimba_wood' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(noteFreq, now);
        osc.frequency.exponentialRampToValueAtTime(noteFreq * 1.03, now + 0.24);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

        osc.connect(gain);
        gain.connect(ctxA.destination);
        osc.start(now);
        osc.stop(now + 0.3);
      }

      function playPaddleTap() {
        if (!settings.sfxEnabled) return;
        const ctxA = ensureAudio();
        if (!ctxA) return;
        const now = ctxA.currentTime;
        const osc = ctxA.createOscillator();
        const gain = ctxA.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.09);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        osc.connect(gain);
        gain.connect(ctxA.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      }

      function playPowerupChime() {
        if (!settings.sfxEnabled) return;
        const ctxA = ensureAudio();
        if (!ctxA) return;
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          const now = ctxA.currentTime + i * 0.055;
          const osc = ctxA.createOscillator();
          const gain = ctxA.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          osc.connect(gain);
          gain.connect(ctxA.destination);
          osc.start(now);
          osc.stop(now + 0.26);
        });
      }

      // =========================================================================
      // 3. RESPONSIVE LAYOUT, HUD & GLASSMORPHIC OVERLAYS
      // =========================================================================
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 640;
      canvas.style.cssText = `
        display: block;
        border-radius: 14px;
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.85), 0 0 36px rgba(0, 240, 255, 0.16);
        border: 1.5px solid rgba(0, 240, 255, 0.42);
      `;
      const ctx = canvas.getContext('2d');
      container.appendChild(canvas);

      const uiLayer = document.createElement('div');
      uiLayer.style.cssText = `
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 12;
        display: none;
      `;
      container.appendChild(uiLayer);

      // Top-Left Glass HUD
      const hudLeft = document.createElement('div');
      hudLeft.style.cssText = `
        position: absolute;
        top: 14px;
        left: 16px;
        background: rgba(6, 12, 28, 0.82);
        border: 1px solid rgba(0, 240, 255, 0.35);
        border-left: 4px solid #00f0ff;
        border-radius: 10px;
        padding: 10px 16px;
        backdrop-filter: blur(10px);
        color: #f8fafc;
        box-shadow: 0 10px 26px rgba(0,0,0,0.5);
      `;
      uiLayer.appendChild(hudLeft);

      // Top-Right Action Bar
      const hudRight = document.createElement('div');
      hudRight.style.cssText = `
        position: absolute;
        top: 14px;
        right: 16px;
        pointer-events: auto;
        display: flex;
        gap: 8px;
        align-items: center;
      `;
      uiLayer.appendChild(hudRight);

      const pillBtnStyle = `
        background: rgba(6, 12, 28, 0.86);
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 8px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.04em;
        cursor: pointer;
        backdrop-filter: blur(8px);
        font-family: inherit;
      `;

      const settingsBtn = document.createElement('button');
      settingsBtn.textContent = '⚙️ OPTIONS';
      settingsBtn.style.cssText = pillBtnStyle;

      const asmrQuickBtn = document.createElement('button');
      asmrQuickBtn.style.cssText = pillBtnStyle;

      const restartBtn = document.createElement('button');
      restartBtn.textContent = '↻ RESTART';
      restartBtn.style.cssText = pillBtnStyle;

      const fullscreenBtn = document.createElement('button');
      fullscreenBtn.textContent = '⛶ FULL';
      fullscreenBtn.style.cssText = pillBtnStyle;

      hudRight.appendChild(settingsBtn);
      hudRight.appendChild(asmrQuickBtn);
      hudRight.appendChild(restartBtn);
      hudRight.appendChild(fullscreenBtn);

      // Bottom-Left Playtime & Controls Pill
      const hudBottom = document.createElement('div');
      hudBottom.style.cssText = `
        position: absolute;
        bottom: 14px;
        left: 16px;
        background: rgba(6, 12, 28, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 8px;
        padding: 6px 12px;
        font-size: 11px;
        color: #cbd5e1;
        backdrop-filter: blur(8px);
      `;
      uiLayer.appendChild(hudBottom);

      // Modal Overlay (Loading Screen, Briefing, Options, Game Over)
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(6, 12, 28, 0.72) 0%, rgba(2, 4, 12, 0.94) 100%);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 25;
        padding: 20px;
        color: #f8fafc;
      `;
      container.appendChild(overlay);

      function formatPlaytime(sec) {
        const s = Math.floor(sec);
        const m = Math.floor(s / 60);
        const rem = s % 60;
        return `${m}m ${String(rem).padStart(2, '0')}s`;
      }

      function updateHud() {
        const theme = THEMES[settings.theme] || THEMES.prism_crystal;
        hudLeft.style.borderLeftColor = theme.accent;
        hudLeft.innerHTML = `
          <div style="display:flex; align-items:baseline; gap:14px;">
            <div>
              <div style="font-size:10px; letter-spacing:0.14em; color:${theme.accent}; font-weight:800;">SCORE</div>
              <div style="font-size:22px; font-weight:900;">${score.toLocaleString()}</div>
            </div>
            <div>
              <div style="font-size:10px; letter-spacing:0.14em; color:#94a3b8; font-weight:800;">WAVE</div>
              <div style="font-size:18px; font-weight:900; color:#4ade80;">${wave}</div>
            </div>
            <div>
              <div style="font-size:10px; letter-spacing:0.14em; color:#94a3b8; font-weight:800;">LIVES</div>
              <div style="font-size:16px; font-weight:900; color:#f43f5e;">${'♥'.repeat(Math.max(0, lives))}</div>
            </div>
          </div>
          <div style="margin-top:4px; font-size:11px; color:#94a3b8;">
            BEST: <strong style="color:#facc15;">${highScore.toLocaleString()}</strong>
            ${combo > 1 ? ` &nbsp;•&nbsp; <strong style="color:#00f0ff;">${combo}x COMBO</strong>` : ''}
          </div>
        `;

        asmrQuickBtn.textContent = settings.asmrMusic ? '🎧 ASMR: ON' : '🔇 ASMR: OFF';
        hudBottom.innerHTML = `
          <span>TIME: <strong style="color:#fff;">${formatPlaytime(totalPlaytime)}</strong></span>
          &nbsp;•&nbsp;
          <span>MOVE: <strong>A/D or MOUSE</strong></span>
          &nbsp;•&nbsp;
          <span>LAUNCH: <strong>SPACE / CLICK</strong></span>
        `;
      }

      function resizeCanvas() {
        const cw = Math.max(320, container.clientWidth || 900);
        const ch = Math.max(240, container.clientHeight || 640);
        const padW = cw > 760 ? 48 : 16;
        const padH = ch > 540 ? 96 : 24;
        const scale = Math.min((cw - padW) / canvas.width, (ch - padH) / canvas.height);
        canvas.style.width = `${Math.floor(canvas.width * Math.max(0.35, scale))}px`;
        canvas.style.height = `${Math.floor(canvas.height * Math.max(0.35, scale))}px`;
      }

      // =========================================================================
      // 4. GAME ENTITIES & LOGIC
      // =========================================================================
      let gameState = 'LOADING'; // 'LOADING' | 'MENU' | 'OPTIONS' | 'PLAYING' | 'PAUSED' | 'GAMEOVER'
      let loadPct = 0;
      let score = 0;
      let wave = 1;
      let lives = 3;
      let combo = 1;
      let shakeTimer = 0;
      let animTime = 0;

      const paddle = {
        baseWidth: 124,
        width: 124,
        height: 16,
        x: canvas.width / 2 - 62,
        y: canvas.height - 38,
        speed: 9.5,
        wideTimer: 0,
        laserTimer: 0
      };

      let balls = [];
      let bricks = [];
      let particles = [];
      let powerups = [];
      let lasers = [];
      let floatingPopups = [];

      const keys = { left: false, right: false };

      function createBall(x, y, active = false) {
        const spd = 6.2 * settings.ballSpeedMult + (wave - 1) * 0.35;
        const dir = Math.random() > 0.5 ? 1 : -1;
        return {
          x,
          y,
          radius: 8.5,
          speed: spd,
          dx: spd * 0.65 * dir,
          dy: -spd,
          active,
          fireTimer: 0,
          trail: []
        };
      }

      function initWaveBricks() {
        bricks = [];
        const rows = Math.min(7, 4 + Math.floor(wave / 2));
        const cols = 10;
        const padding = 10;
        const offsetLeft = 36;
        const offsetTop = 64;
        const width = (canvas.width - offsetLeft * 2 - padding * (cols - 1)) / cols;
        const height = 26;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            // Armored multi-hit bricks appear on higher waves
            const hp = wave >= 2 && r === 0 && c % 2 === 0 ? 2 : 1;
            bricks.push({
              x: offsetLeft + c * (width + padding),
              y: offsetTop + r * (height + padding),
              width,
              height,
              row: r,
              hp,
              maxHp: hp,
              flash: 0
            });
          }
        }
      }

      function spawnShardBurst(x, y, color, count = 14) {
        if (!settings.particlesHigh) count = Math.ceil(count / 3);
        for (let i = 0; i < count; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 1.8 + Math.random() * 5.2;
          particles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            size: 3 + Math.random() * 4.5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.25,
            color,
            life: 1.0
          });
        }
      }

      function maybeSpawnPowerup(x, y) {
        if (Math.random() > 0.22) return;
        const types = [
          { kind: 'WIDE', label: 'WIDE', color: '#00f0ff' },
          { kind: 'MULTI', label: '3X ORB', color: '#a855f7' },
          { kind: 'FIRE', label: 'PLASMA', color: '#f97316' },
          { kind: 'LIFE', label: '+1 ♥', color: '#f43f5e' }
        ];
        const pick = types[Math.floor(Math.random() * types.length)];
        powerups.push({
          x,
          y,
          vy: 2.8,
          radius: 14,
          ...pick
        });
      }

      function applyPowerup(p) {
        playPowerupChime();
        floatingPopups.push({ x: p.x, y: p.y - 10, text: p.label, color: p.color, life: 1.0 });

        if (p.kind === 'WIDE') {
          paddle.wideTimer = 12;
        } else if (p.kind === 'LIFE') {
          lives = Math.min(5, lives + 1);
        } else if (p.kind === 'FIRE') {
          balls.forEach(b => { b.fireTimer = 9; });
        } else if (p.kind === 'MULTI') {
          const ref = balls[0] || createBall(paddle.x + paddle.width / 2, paddle.y - 14, true);
          for (const offset of [-0.45, 0.45]) {
            const nb = createBall(ref.x, ref.y, true);
            nb.dx = Math.sin(offset) * ref.speed;
            nb.dy = -Math.abs(Math.cos(offset) * ref.speed);
            balls.push(nb);
          }
        }
      }

      function resetPaddleAndBall() {
        paddle.width = paddle.baseWidth * settings.paddleSizeMult;
        paddle.x = canvas.width / 2 - paddle.width / 2;
        paddle.wideTimer = 0;
        balls = [createBall(canvas.width / 2, paddle.y - 12, false)];
        combo = 1;
      }

      function startGame() {
        ensureAudio();
        if (settings.asmrMusic && !asmrInterval) startAsmrEngine();
        score = 0;
        wave = 1;
        lives = 3;
        combo = 1;
        particles = [];
        powerups = [];
        floatingPopups = [];
        initWaveBricks();
        resetPaddleAndBall();
        gameState = 'PLAYING';
        overlay.style.display = 'none';
        uiLayer.style.display = 'block';
        updateHud();
      }

      // =========================================================================
      // 5. COOL LOADING SCREEN WITH ARTWORK + BRIEFING & OPTIONS MODAL
      // =========================================================================
      const coverDataUrl = createBrickBusterIcon();

      function showLoadingScreen() {
        gameState = 'LOADING';
        loadPct = 0;
        uiLayer.style.display = 'none';
        overlay.style.display = 'flex';

        overlay.innerHTML = `
          <div style="max-width: 480px; width: 100%; background: rgba(7, 13, 30, 0.94); border: 1.5px solid rgba(0, 240, 255, 0.5); border-radius: 18px; padding: 26px; text-align: center; box-shadow: 0 24px 80px rgba(0, 240, 255, 0.22);">
            <div style="position:relative; width:148px; height:148px; margin:0 auto 18px; border-radius:22px; overflow:hidden; border:2px solid #00f0ff; box-shadow:0 0 32px rgba(0, 240, 255, 0.45);">
              <img src="${coverDataUrl}" alt="Brick Buster Cover" style="width:100%; height:100%; object-fit:cover; display:block;" />
            </div>
            <div style="font-size:10.5px; font-weight:900; letter-spacing:0.22em; color:#00f0ff; margin-bottom:4px;">PRISMATIC ASMR EDITION</div>
            <h1 style="margin:0 0 16px; font-size:30px; font-weight:900; background:linear-gradient(90deg, #ffffff, #00f0ff, #f43f5e); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">
              BRICK BUSTER
            </h1>
            <div style="width:100%; height:10px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden; border:1px solid rgba(0,240,255,0.35); margin-bottom:10px;">
              <div id="bb-load-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #00f0ff, #3b82f6, #f43f5e); transition:width 0.05s linear;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:11px; color:#94a3b8; font-weight:700;">
              <span id="bb-load-txt">TUNING ASMR CHIMES...</span>
              <span id="bb-load-num" style="color:#00f0ff;">0%</span>
            </div>
          </div>
        `;
      }

      function showStartOverlay() {
        gameState = 'MENU';
        uiLayer.style.display = 'block';
        overlay.style.display = 'flex';
        const theme = THEMES[settings.theme] || THEMES.prism_crystal;

        overlay.innerHTML = `
          <div style="max-width: 580px; width: 100%; background: rgba(7, 13, 30, 0.94); border: 1.5px solid ${theme.accent}; border-radius: 18px; padding: 26px 30px; box-shadow: 0 24px 80px rgba(0, 0, 0, 0.85);">
            <div style="display:flex; align-items:center; gap:18px; border-bottom:1px solid rgba(255,255,255,0.12); padding-bottom:16px; margin-bottom:18px;">
              <img src="${coverDataUrl}" alt="Cover" style="width:76px; height:76px; border-radius:14px; border:1.5px solid ${theme.accent}; flex-shrink:0;" />
              <div style="flex:1;">
                <div style="font-size:10px; font-weight:900; letter-spacing:0.2em; color:${theme.accent};">ULTRA HDR • RELAXING ASMR AUDIO</div>
                <h1 style="margin:2px 0 4px; font-size:28px; font-weight:900; color:#ffffff;">BRICK BUSTER</h1>
                <div style="font-size:12px; color:#94a3b8;">
                  BEST SCORE: <strong style="color:#facc15;">${highScore.toLocaleString()}</strong> &nbsp;•&nbsp; PLAYTIME: <strong style="color:#e2e8f0;">${formatPlaytime(totalPlaytime)}</strong>
                </div>
              </div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:20px;">
              <div style="background:rgba(255,255,255,0.04); border-left:3px solid ${theme.accent}; padding:12px 14px; border-radius:6px;">
                <div style="font-size:11px; font-weight:900; color:${theme.accent}; margin-bottom:6px; letter-spacing:0.1em;">HOW TO PLAY</div>
                <p style="margin:0; font-size:12px; color:#cbd5e1; line-height:1.5;">
                  Shatter crystal brick walls with melodic ASMR chimes. Catch falling <strong>3x Orbs</strong>, <strong>Plasma</strong>, and <strong>Wide Paddle</strong> capsules to build massive combos.
                </p>
              </div>
              <div style="background:rgba(255,255,255,0.04); border-left:3px solid #f43f5e; padding:12px 14px; border-radius:6px;">
                <div style="font-size:11px; font-weight:900; color:#f43f5e; margin-bottom:6px; letter-spacing:0.1em;">CONTROLS</div>
                <div style="font-size:11.5px; color:#e2e8f0; line-height:1.65;">
                  <div><strong>A / D or ◀ ▶</strong> — Steer Paddle</div>
                  <div><strong>Mouse / Touch</strong> — Precision Glide</div>
                  <div><strong>Space / Click</strong> — Launch Orb</div>
                  <div><strong>P / R / M</strong> — Pause / Restart / Mute</div>
                </div>
              </div>
            </div>

            <div style="display:flex; gap:10px;">
              <button id="bb-start-btn" style="flex:2; padding:14px; font-size:15px; font-weight:900; letter-spacing:0.06em; color:#040712; background:linear-gradient(90deg, ${theme.accent}, #4ade80); border:none; border-radius:10px; cursor:pointer; font-family:inherit;">
                ▶ PLAY NOW
              </button>
              <button id="bb-opt-btn" style="flex:1; padding:14px; font-size:13px; font-weight:800; color:#f8fafc; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.22); border-radius:10px; cursor:pointer; font-family:inherit;">
                ⚙️ SETTINGS
              </button>
            </div>
          </div>
        `;

        overlay.querySelector('#bb-start-btn')?.addEventListener('click', startGame);
        overlay.querySelector('#bb-opt-btn')?.addEventListener('click', () => showOptionsOverlay('MENU'));
      }

      function showOptionsOverlay(returnTo = 'MENU') {
        gameState = 'OPTIONS';
        overlay.style.display = 'flex';
        const theme = THEMES[settings.theme] || THEMES.prism_crystal;

        overlay.innerHTML = `
          <div style="max-width: 540px; width: 100%; background: rgba(7, 13, 30, 0.96); border: 1.5px solid ${theme.accent}; border-radius: 18px; padding: 24px 28px; box-shadow: 0 24px 80px rgba(0, 0, 0, 0.9);">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.12); padding-bottom:12px; margin-bottom:16px;">
              <div>
                <div style="font-size:10px; font-weight:900; letter-spacing:0.18em; color:${theme.accent};">AUDIO, VISUALS & GAMEPLAY</div>
                <h2 style="margin:0; font-size:20px; font-weight:900;">SETTINGS & OPTIONS</h2>
              </div>
              <span style="font-size:11px; color:#4ade80; font-weight:800;">AUTO-SAVED</span>
            </div>

            <div style="margin-bottom:14px;">
              <div style="font-size:11px; font-weight:800; color:#94a3b8; margin-bottom:6px;">COLOR PALETTE</div>
              <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
                ${Object.entries(THEMES).map(([k, t]) => `
                  <button class="bb-theme-btn" data-theme="${k}" style="
                    padding:8px; border-radius:8px; cursor:pointer; font-family:inherit; text-align:left;
                    background:${settings.theme === k ? 'rgba(0,240,255,0.16)' : 'rgba(255,255,255,0.05)'};
                    border:1.5px solid ${settings.theme === k ? t.accent : 'rgba(255,255,255,0.14)'};
                    color:#fff;
                  ">
                    <div style="font-size:11px; font-weight:800; margin-bottom:4px;">${t.label}</div>
                    <div style="display:flex; height:5px; border-radius:3px; overflow:hidden;">
                      ${t.rows.slice(0, 4).map(r => `<span style="flex:1; background:${r[0]};"></span>`).join('')}
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div style="margin-bottom:14px;">
              <div style="font-size:11px; font-weight:800; color:#94a3b8; margin-bottom:6px;">ASMR SOUNDSCAPE PROFILE</div>
              <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
                ${[
                  ['crystal_chimes', '✨ CRYSTAL CHIMES'],
                  ['marimba_wood', '🪵 WOOD MARIMBA'],
                  ['velvet_rain', '🌧️ VELVET RAIN']
                ].map(([id, label]) => `
                  <button class="bb-tone-btn" data-tone="${id}" style="
                    padding:8px 6px; border-radius:8px; cursor:pointer; font-family:inherit; font-size:10.5px; font-weight:800;
                    background:${settings.asmrTone === id ? 'rgba(244,63,94,0.22)' : 'rgba(255,255,255,0.05)'};
                    border:1.5px solid ${settings.asmrTone === id ? '#f43f5e' : 'rgba(255,255,255,0.14)'};
                    color:#fff;
                  ">${label}</button>
                `).join('')}
              </div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px;">
              <button id="bb-tog-music" style="padding:10px; border-radius:8px; border:1px solid rgba(255,255,255,0.18); background:rgba(255,255,255,0.06); color:#fff; font-weight:800; font-size:11.5px; cursor:pointer; font-family:inherit;">
                🎧 ASMR MUSIC: <span style="color:${settings.asmrMusic ? '#4ade80' : '#f43f5e'};">${settings.asmrMusic ? 'ON' : 'OFF'}</span>
              </button>
              <button id="bb-tog-sfx" style="padding:10px; border-radius:8px; border:1px solid rgba(255,255,255,0.18); background:rgba(255,255,255,0.06); color:#fff; font-weight:800; font-size:11.5px; cursor:pointer; font-family:inherit;">
                🔔 POP SFX: <span style="color:${settings.sfxEnabled ? '#4ade80' : '#f43f5e'};">${settings.sfxEnabled ? 'ON' : 'OFF'}</span>
              </button>
              <button id="bb-tog-part" style="padding:10px; border-radius:8px; border:1px solid rgba(255,255,255,0.18); background:rgba(255,255,255,0.06); color:#fff; font-weight:800; font-size:11.5px; cursor:pointer; font-family:inherit;">
                ✨ SHARD FX: <span style="color:${settings.particlesHigh ? '#4ade80' : '#94a3b8'};">${settings.particlesHigh ? 'ULTRA' : 'LIGHT'}</span>
              </button>
              <button id="bb-tog-shake" style="padding:10px; border-radius:8px; border:1px solid rgba(255,255,255,0.18); background:rgba(255,255,255,0.06); color:#fff; font-weight:800; font-size:11.5px; cursor:pointer; font-family:inherit;">
                📳 IMPACT SHAKE: <span style="color:${settings.screenShake ? '#4ade80' : '#94a3b8'};">${settings.screenShake ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:18px;">
              <div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">
                <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
                  <span style="color:#94a3b8;">ORB SPEED</span>
                  <strong id="bb-spd-lbl" style="color:${theme.accent};">${Math.round(settings.ballSpeedMult * 100)}%</strong>
                </div>
                <input id="bb-spd-rng" type="range" min="0.75" max="1.35" step="0.05" value="${settings.ballSpeedMult}" style="width:100%; accent-color:${theme.accent};" />
              </div>
              <div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">
                <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
                  <span style="color:#94a3b8;">PADDLE WIDTH</span>
                  <strong id="bb-pad-lbl" style="color:#facc15;">${Math.round(settings.paddleSizeMult * 100)}%</strong>
                </div>
                <input id="bb-pad-rng" type="range" min="0.8" max="1.4" step="0.05" value="${settings.paddleSizeMult}" style="width:100%; accent-color:#facc15;" />
              </div>
            </div>

            <button id="bb-close-opt" style="width:100%; padding:13px; font-size:14px; font-weight:900; color:#040712; background:linear-gradient(90deg, ${theme.accent}, #4ade80); border:none; border-radius:10px; cursor:pointer; font-family:inherit;">
              ✓ SAVE & RESUME
            </button>
          </div>
        `;

        overlay.querySelectorAll('.bb-theme-btn').forEach(b => {
          b.addEventListener('click', () => {
            settings.theme = b.getAttribute('data-theme');
            saveSettings();
            updateHud();
            showOptionsOverlay(returnTo);
          });
        });

        overlay.querySelectorAll('.bb-tone-btn').forEach(b => {
          b.addEventListener('click', () => {
            settings.asmrTone = b.getAttribute('data-tone');
            saveSettings();
            if (settings.asmrMusic) startAsmrEngine();
            showOptionsOverlay(returnTo);
          });
        });

        overlay.querySelector('#bb-tog-music')?.addEventListener('click', () => {
          settings.asmrMusic = !settings.asmrMusic;
          saveSettings();
          if (settings.asmrMusic) startAsmrEngine();
          else stopAsmrEngine();
          updateHud();
          showOptionsOverlay(returnTo);
        });

        overlay.querySelector('#bb-tog-sfx')?.addEventListener('click', () => {
          settings.sfxEnabled = !settings.sfxEnabled;
          saveSettings();
          showOptionsOverlay(returnTo);
        });

        overlay.querySelector('#bb-tog-part')?.addEventListener('click', () => {
          settings.particlesHigh = !settings.particlesHigh;
          saveSettings();
          showOptionsOverlay(returnTo);
        });

        overlay.querySelector('#bb-tog-shake')?.addEventListener('click', () => {
          settings.screenShake = !settings.screenShake;
          saveSettings();
          showOptionsOverlay(returnTo);
        });

        overlay.querySelector('#bb-spd-rng')?.addEventListener('input', (e) => {
          settings.ballSpeedMult = parseFloat(e.target.value);
          const el = overlay.querySelector('#bb-spd-lbl');
          if (el) el.textContent = `${Math.round(settings.ballSpeedMult * 100)}%`;
          saveSettings();
        });

        overlay.querySelector('#bb-pad-rng')?.addEventListener('input', (e) => {
          settings.paddleSizeMult = parseFloat(e.target.value);
          const el = overlay.querySelector('#bb-pad-lbl');
          if (el) el.textContent = `${Math.round(settings.paddleSizeMult * 100)}%`;
          saveSettings();
        });

        overlay.querySelector('#bb-close-opt')?.addEventListener('click', () => {
          if (returnTo === 'PLAYING') {
            gameState = 'PLAYING';
            overlay.style.display = 'none';
            updateHud();
          } else {
            showStartOverlay();
          }
        });
      }

      function showGameOverOverlay() {
        gameState = 'GAMEOVER';
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 420px; width: 100%; background: rgba(7, 13, 30, 0.96); border: 1.5px solid #f43f5e; border-radius: 18px; padding: 28px; text-align: center;">
            <div style="font-size:11px; font-weight:900; letter-spacing:0.2em; color:#f43f5e; margin-bottom:4px;">OUT OF ENERGY ORBS</div>
            <h2 style="margin:0 0 14px; font-size:30px; font-weight:900;">GAME OVER</h2>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; background:rgba(255,255,255,0.05); padding:12px; border-radius:10px; margin-bottom:18px;">
              <div>
                <div style="font-size:10px; color:#94a3b8;">FINAL SCORE</div>
                <div style="font-size:22px; font-weight:900; color:#00f0ff;">${score.toLocaleString()}</div>
              </div>
              <div>
                <div style="font-size:10px; color:#94a3b8;">BEST RECORD</div>
                <div style="font-size:22px; font-weight:900; color:#facc15;">${highScore.toLocaleString()}</div>
              </div>
            </div>
            <button id="bb-again-btn" style="width:100%; padding:14px; font-size:15px; font-weight:900; color:#040712; background:linear-gradient(90deg, #00f0ff, #4ade80); border:none; border-radius:10px; cursor:pointer; font-family:inherit;">
              ↻ PLAY AGAIN (R)
            </button>
          </div>
        `;
        overlay.querySelector('#bb-again-btn')?.addEventListener('click', startGame);
      }

      // =========================================================================
      // 6. HIGH-DEFINITION GRAPHICS RENDERER
      // =========================================================================
      function draw() {
        const theme = THEMES[settings.theme] || THEMES.prism_crystal;
        const w = canvas.width;
        const h = canvas.height;

        ctx.save();
        if (shakeTimer > 0 && settings.screenShake) {
          ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
        }

        // Rich Atmospheric Gradient Backdrop
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, theme.bgTop);
        bgGrad.addColorStop(1, theme.bgBot);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Subtle Ambient Grid & Floating Bokeh Motes
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < w; gx += 45) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += 45) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }

        for (let i = 0; i < 24; i++) {
          const bx = (i * 173 + animTime * 12) % w;
          const by = (i * 257 - animTime * 18 + h * 10) % h;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
          ctx.beginPath();
          ctx.arc(bx, by, (i % 3) + 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3D Beveled Crystal Bricks
        for (const b of bricks) {
          const [mainCol, topCol, botCol] = theme.rows[b.row % theme.rows.length];
          ctx.save();
          ctx.shadowColor = mainCol;
          ctx.shadowBlur = 12;

          const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.height);
          grad.addColorStop(0, topCol);
          grad.addColorStop(0.5, mainCol);
          grad.addColorStop(1, botCol);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, b.width, b.height, 6);
          ctx.fill();

          // Glossy Glass Specular Highlight
          ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
          ctx.beginPath();
          ctx.roundRect(b.x + 3, b.y + 2, b.width - 6, b.height * 0.36, 4);
          ctx.fill();

          // Armored 2-HP Metallic Border
          if (b.hp > 1) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.4;
          } else {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
            ctx.lineWidth = 1.1;
          }
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, b.width, b.height, 6);
          ctx.stroke();
          ctx.restore();
        }

        // Falling Power-Up Capsules
        for (const p of powerups) {
          ctx.save();
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 16;
          ctx.fillStyle = 'rgba(8, 16, 36, 0.92)';
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(p.x - 24, p.y - 11, 48, 22, 11);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = p.color;
          ctx.font = '900 10px Orbitron, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.label, p.x, p.y + 1);
          ctx.restore();
        }

        // Sleek Chrome-Neon Paddle
        ctx.save();
        ctx.shadowColor = theme.accent;
        ctx.shadowBlur = 20;
        const pGrad = ctx.createLinearGradient(paddle.x, paddle.y, paddle.x, paddle.y + paddle.height);
        pGrad.addColorStop(0, theme.paddle[0]);
        pGrad.addColorStop(0.5, theme.paddle[1]);
        pGrad.addColorStop(1, theme.paddle[2]);
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.roundRect(paddle.x, paddle.y, paddle.width, paddle.height, 8);
        ctx.fill();

        // Glowing Bumper End-Caps
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.roundRect(paddle.x + 3, paddle.y + 3, 14, paddle.height - 6, 5);
        ctx.roundRect(paddle.x + paddle.width - 17, paddle.y + 3, 14, paddle.height - 6, 5);
        ctx.fill();
        ctx.restore();

        // Luminous Energy Orbs + Motion Trails
        for (const ball of balls) {
          for (let i = 0; i < ball.trail.length; i++) {
            const t = ball.trail[i];
            const ratio = (i + 1) / ball.trail.length;
            ctx.fillStyle = ball.fireTimer > 0
              ? `rgba(249, 115, 22, ${ratio * 0.42})`
              : `rgba(0, 240, 255, ${ratio * 0.35})`;
            ctx.beginPath();
            ctx.arc(t.x, t.y, ball.radius * ratio * 0.9, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.save();
          const orbCol = ball.fireTimer > 0 ? '#f97316' : theme.accent;
          ctx.shadowColor = orbCol;
          ctx.shadowBlur = 22;
          const bGrad = ctx.createRadialGradient(ball.x - 2, ball.y - 2, 1, ball.x, ball.y, ball.radius);
          bGrad.addColorStop(0, '#ffffff');
          bGrad.addColorStop(0.55, orbCol);
          bGrad.addColorStop(1, '#0284c7');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Crystal Shatter Shards
        for (const pt of particles) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, pt.life);
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.moveTo(0, -pt.size);
          ctx.lineTo(pt.size * 0.85, pt.size * 0.45);
          ctx.lineTo(-pt.size * 0.75, pt.size * 0.85);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Floating Score / Powerup Popups
        ctx.textAlign = 'center';
        for (const fp of floatingPopups) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, fp.life);
          ctx.fillStyle = fp.color;
          ctx.font = '900 13px Orbitron, sans-serif';
          ctx.fillText(fp.text, fp.x, fp.y);
          ctx.restore();
        }

        if (gameState === 'PAUSED') {
          ctx.fillStyle = 'rgba(4, 7, 18, 0.72)';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 34px Orbitron, sans-serif';
          ctx.fillText('PAUSED', w / 2, h / 2);
        }

        ctx.restore();
      }

      // =========================================================================
      // 7. MAIN SIMULATION LOOP
      // =========================================================================
      let animId = null;
      let lastTime = performance.now();

      function loop(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        animTime += dt;

        if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);

        // Loading Screen Progression
        if (gameState === 'LOADING') {
          loadPct = Math.min(100, loadPct + dt * 110);
          const pctInt = Math.floor(loadPct);
          const barEl = overlay.querySelector('#bb-load-bar');
          const numEl = overlay.querySelector('#bb-load-num');
          const txtEl = overlay.querySelector('#bb-load-txt');
          if (barEl) barEl.style.width = `${pctInt}%`;
          if (numEl) numEl.textContent = `${pctInt}%`;
          if (txtEl) {
            if (pctInt < 45) txtEl.textContent = 'TUNING ASMR CHIMES...';
            else if (pctInt < 85) txtEl.textContent = 'POLISHING CRYSTAL PRISMS...';
            else txtEl.textContent = 'READY TO SHATTER';
          }
          if (loadPct >= 100) {
            showStartOverlay();
          }
        }

        // Update particles & popups
        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.14;
          pt.rot += pt.vRot;
          pt.life -= dt * 1.8;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        for (let i = floatingPopups.length - 1; i >= 0; i--) {
          const fp = floatingPopups[i];
          fp.y -= dt * 36;
          fp.life -= dt * 1.25;
          if (fp.life <= 0) floatingPopups.splice(i, 1);
        }

        if (gameState === 'PLAYING') {
          totalPlaytime += dt;
          playtimeSaveTimer += dt;
          if (playtimeSaveTimer >= 1.0) {
            playtimeSaveTimer = 0;
            saveStats();
          }

          // Paddle timers & movement
          if (paddle.wideTimer > 0) {
            paddle.wideTimer = Math.max(0, paddle.wideTimer - dt);
            paddle.width = paddle.baseWidth * settings.paddleSizeMult * 1.42;
          } else {
            paddle.width = paddle.baseWidth * settings.paddleSizeMult;
          }

          if (keys.right && paddle.x < canvas.width - paddle.width) {
            paddle.x = Math.min(canvas.width - paddle.width, paddle.x + paddle.speed);
          } else if (keys.left && paddle.x > 0) {
            paddle.x = Math.max(0, paddle.x - paddle.speed);
          }

          // Power-ups fall & catch
          for (let i = powerups.length - 1; i >= 0; i--) {
            const p = powerups[i];
            p.y += p.vy;
            if (
              p.y + p.radius >= paddle.y &&
              p.y - p.radius <= paddle.y + paddle.height &&
              p.x >= paddle.x - 10 &&
              p.x <= paddle.x + paddle.width + 10
            ) {
              applyPowerup(p);
              powerups.splice(i, 1);
              continue;
            }
            if (p.y > canvas.height + 30) powerups.splice(i, 1);
          }

          // Balls physics & collisions
          const theme = THEMES[settings.theme] || THEMES.prism_crystal;
          for (let bi = balls.length - 1; bi >= 0; bi--) {
            const ball = balls[bi];
            if (ball.fireTimer > 0) ball.fireTimer = Math.max(0, ball.fireTimer - dt);

            if (!ball.active) {
              ball.x = paddle.x + paddle.width / 2;
              ball.y = paddle.y - ball.radius - 3;
              continue;
            }

            ball.trail.push({ x: ball.x, y: ball.y });
            if (ball.trail.length > 10) ball.trail.shift();

            ball.x += ball.dx;
            ball.y += ball.dy;

            if (ball.x - ball.radius < 0) {
              ball.x = ball.radius;
              ball.dx = Math.abs(ball.dx);
              playPaddleTap();
            } else if (ball.x + ball.radius > canvas.width) {
              ball.x = canvas.width - ball.radius;
              ball.dx = -Math.abs(ball.dx);
              playPaddleTap();
            }

            if (ball.y - ball.radius < 0) {
              ball.y = ball.radius;
              ball.dy = Math.abs(ball.dy);
              playPaddleTap();
            }

            // Paddle bounce
            if (
              ball.dy > 0 &&
              ball.y + ball.radius >= paddle.y &&
              ball.y - ball.radius <= paddle.y + paddle.height &&
              ball.x >= paddle.x - 4 &&
              ball.x <= paddle.x + paddle.width + 4
            ) {
              const hitOffset = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
              const clamped = Math.max(-0.92, Math.min(0.92, hitOffset));
              const angle = clamped * (Math.PI / 3);
              ball.dx = ball.speed * Math.sin(angle);
              ball.dy = -ball.speed * Math.cos(angle);
              ball.y = paddle.y - ball.radius - 1;
              combo = 1;
              playPaddleTap();
              spawnShardBurst(ball.x, paddle.y, theme.accent, 6);
            }

            // Brick collision
            for (let k = bricks.length - 1; k >= 0; k--) {
              const b = bricks[k];
              if (
                ball.x + ball.radius > b.x &&
                ball.x - ball.radius < b.x + b.width &&
                ball.y + ball.radius > b.y &&
                ball.y - ball.radius < b.y + b.height
              ) {
                if (ball.fireTimer <= 0) {
                  const overlapLeft = ball.x + ball.radius - b.x;
                  const overlapRight = b.x + b.width - (ball.x - ball.radius);
                  const overlapTop = ball.y + ball.radius - b.y;
                  const overlapBottom = b.y + b.height - (ball.y - ball.radius);
                  const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);
                  if (minOverlap === overlapLeft || minOverlap === overlapRight) ball.dx = -ball.dx;
                  else ball.dy = -ball.dy;
                }

                b.hp -= 1;
                const bCol = theme.rows[b.row % theme.rows.length][0];
                playAsmrBrickPop(combo, b.row);

                if (b.hp <= 0) {
                  bricks.splice(k, 1);
                  const pts = 15 * combo;
                  score += pts;
                  if (score > highScore) highScore = score;
                  combo = Math.min(12, combo + 1);
                  shakeTimer = 0.08;
                  spawnShardBurst(b.x + b.width / 2, b.y + b.height / 2, bCol, 14);
                  maybeSpawnPowerup(b.x + b.width / 2, b.y + b.height / 2);
                  floatingPopups.push({
                    x: b.x + b.width / 2,
                    y: b.y,
                    text: `+${pts}`,
                    color: bCol,
                    life: 0.75
                  });
                } else {
                  spawnShardBurst(ball.x, ball.y, '#ffffff', 6);
                }
                break;
              }
            }

            // Bottom out check
            if (ball.y - ball.radius > canvas.height + 16) {
              balls.splice(bi, 1);
            }
          }

          if (balls.length === 0) {
            lives -= 1;
            shakeTimer = 0.25;
            if (lives <= 0) {
              saveStats();
              updateHud();
              showGameOverOverlay();
            } else {
              resetPaddleAndBall();
            }
          }

          // Wave cleared
          if (bricks.length === 0 && gameState === 'PLAYING') {
            wave += 1;
            playPowerupChime();
            floatingPopups.push({
              x: canvas.width / 2,
              y: canvas.height / 2,
              text: `WAVE ${wave}`,
              color: '#4ade80',
              life: 1.2
            });
            initWaveBricks();
            resetPaddleAndBall();
          }

          updateHud();
        }

        draw();
        animId = requestAnimationFrame(loop);
      }

      // =========================================================================
      // 8. INPUT HANDLERS & CLEANUP
      // =========================================================================
      function onKeyDown(e) {
        if (['ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;

        if (e.code === 'Space') {
          ensureAudio();
          if (settings.asmrMusic && !asmrInterval) startAsmrEngine();
          if (gameState === 'PLAYING') {
            balls.forEach(b => { b.active = true; });
          } else if (gameState === 'MENU' || gameState === 'GAMEOVER') {
            startGame();
          }
        }

        if (e.code === 'KeyR' && gameState !== 'LOADING') startGame();

        if (e.code === 'KeyP') {
          if (gameState === 'PLAYING') gameState = 'PAUSED';
          else if (gameState === 'PAUSED') gameState = 'PLAYING';
        }

        if (e.code === 'KeyM') {
          settings.asmrMusic = !settings.asmrMusic;
          settings.sfxEnabled = settings.asmrMusic;
          saveSettings();
          if (settings.asmrMusic) startAsmrEngine();
          else stopAsmrEngine();
          updateHud();
        }

        if (e.code === 'KeyF') toggleFullscreen();
      }

      function onKeyUp(e) {
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
      }

      function movePaddleToClientX(clientX) {
        if (gameState !== 'PLAYING') return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const targetX = (clientX - rect.left) * scaleX - paddle.width / 2;
        paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, targetX));
      }

      function onMouseMove(e) {
        movePaddleToClientX(e.clientX);
      }

      function onCanvasClick() {
        ensureAudio();
        if (settings.asmrMusic && !asmrInterval) startAsmrEngine();
        if (gameState === 'PLAYING') {
          balls.forEach(b => { b.active = true; });
        }
      }

      function onTouchMove(e) {
        if (e.touches.length) movePaddleToClientX(e.touches[0].clientX);
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) {
          if (container.requestFullscreen) container.requestFullscreen().catch(() => {});
        } else if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      }

      function onFullscreenChange() {
        setTimeout(resizeCanvas, 50);
      }

      function onSettingsClick() {
        if (gameState === 'OPTIONS') showStartOverlay();
        else showOptionsOverlay(gameState === 'PLAYING' ? 'PLAYING' : 'MENU');
      }

      function onAsmrQuickClick() {
        ensureAudio();
        settings.asmrMusic = !settings.asmrMusic;
        saveSettings();
        if (settings.asmrMusic) startAsmrEngine();
        else stopAsmrEngine();
        updateHud();
      }

      window.addEventListener('resize', resizeCanvas);
      window.addEventListener('keydown', onKeyDown, { passive: false });
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('beforeunload', saveStats);
      document.addEventListener('fullscreenchange', onFullscreenChange);

      canvas.addEventListener('mousemove', onMouseMove);
      canvas.addEventListener('click', onCanvasClick);
      canvas.addEventListener('touchmove', onTouchMove, { passive: true });
      canvas.addEventListener('touchstart', onCanvasClick, { passive: true });

      settingsBtn.addEventListener('click', onSettingsClick);
      asmrQuickBtn.addEventListener('click', onAsmrQuickClick);
      restartBtn.addEventListener('click', startGame);
      fullscreenBtn.addEventListener('click', toggleFullscreen);

      resizeCanvas();
      initWaveBricks();
      resetPaddleAndBall();
      updateHud();
      showLoadingScreen();
      animId = requestAnimationFrame(loop);

      return () => {
        saveStats();
        stopAsmrEngine();
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('resize', resizeCanvas);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('beforeunload', saveStats);
        document.removeEventListener('fullscreenchange', onFullscreenChange);

        canvas.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('click', onCanvasClick);
        canvas.removeEventListener('touchmove', onTouchMove);
        canvas.removeEventListener('touchstart', onCanvasClick);

        settingsBtn.removeEventListener('click', onSettingsClick);
        asmrQuickBtn.removeEventListener('click', onAsmrQuickClick);
        restartBtn.removeEventListener('click', startGame);
        fullscreenBtn.removeEventListener('click', toggleFullscreen);

        if (audioCtx && audioCtx.close) audioCtx.close().catch(() => {});
        container.innerHTML = '';
        container.style.position = prevPosition;
      };
    }
  });
})();
