(function () {
  function createNeonPongIcon() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Deep Cyber Space Background
    const bg = ctx.createRadialGradient(256, 230, 30, 256, 256, 380);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.55, '#090d1f');
    bg.addColorStop(1, '#020617');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Perspective Cyber Floor Grid
    ctx.save();
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
    ctx.lineWidth = 2;
    for (let i = -256; i <= 768; i += 64) {
      ctx.beginPath();
      ctx.moveTo(256 + (i - 256) * 0.35, 290);
      ctx.lineTo(i, 512);
      ctx.stroke();
    }
    for (let y = 310; y <= 500; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.restore();

    // Glowing Dual-Color Energy Aura Rings
    ctx.save();
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.28)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 240, 175, Math.PI * 0.65, Math.PI * 1.45);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(251, 113, 133, 0.28)';
    ctx.beginPath();
    ctx.arc(256, 240, 175, -Math.PI * 0.45, Math.PI * 0.35);
    ctx.stroke();
    ctx.restore();

    // Helper: Draw 3D Neon Table Tennis Paddle
    function drawProPaddle(cx, cy, angle, bladeColor, glowColor, handleColor) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      // Handle
      ctx.fillStyle = handleColor;
      ctx.beginPath();
      ctx.roundRect(-13, 56, 26, 78, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Grip stripes
      ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
      ctx.fillRect(-11, 76, 22, 7);
      ctx.fillRect(-11, 94, 22, 7);

      // Outer Neon Blade Rim
      ctx.save();
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 32;
      ctx.fillStyle = glowColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, 68, 78, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Rubber Face
      const faceGrad = ctx.createLinearGradient(-55, -65, 55, 65);
      faceGrad.addColorStop(0, bladeColor);
      faceGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = faceGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 60, 70, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glossy Highlight Arc
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-8, -10, 44, Math.PI * 1.1, Math.PI * 1.65);
      ctx.stroke();

      ctx.restore();
    }

    // Left Cyan Paddle (P1) & Right Rose Paddle (P2/CPU)
    drawProPaddle(136, 245, -0.42, '#06b6d4', '#22d3ee', '#0e7490');
    drawProPaddle(376, 245, 0.42, '#e11d48', '#fb7185', '#9f1239');

    // Curving Topspin Energy Arc Between Paddles
    ctx.save();
    const arcGrad = ctx.createLinearGradient(165, 195, 340, 145);
    arcGrad.addColorStop(0, 'rgba(34, 211, 238, 0.15)');
    arcGrad.addColorStop(0.5, 'rgba(250, 204, 21, 0.85)');
    arcGrad.addColorStop(1, 'rgba(251, 113, 133, 0.95)');
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(165, 205);
    ctx.quadraticCurveTo(256, 105, 336, 158);
    ctx.stroke();
    ctx.restore();

    // Blazing Smash Ball with Star Flare
    ctx.save();
    ctx.translate(336, 158);
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 36;
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    // Cross Star Spark
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.lineTo(36, 0);
    ctx.moveTo(0, -36);
    ctx.lineTo(0, 36);
    ctx.stroke();
    ctx.restore();

    // Stylized Arcade Emblem Banner at Bottom
    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(76, 408, 360, 56, 16);
    ctx.fill();
    ctx.stroke();

    ctx.font = '900 32px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textGrad = ctx.createLinearGradient(110, 436, 402, 436);
    textGrad.addColorStop(0, '#22d3ee');
    textGrad.addColorStop(0.5, '#facc15');
    textGrad.addColorStop(1, '#fb7185');
    ctx.fillStyle = textGrad;
    ctx.fillText('NEON PONG PRO', 256, 437);
    ctx.restore();

    // Outer Neon Frame
    const borderGrad = ctx.createLinearGradient(0, 0, 512, 512);
    borderGrad.addColorStop(0, '#22d3ee');
    borderGrad.addColorStop(0.5, '#818cf8');
    borderGrad.addColorStop(1, '#fb7185');
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 12;
    ctx.strokeRect(12, 12, 488, 488);

    return c.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'neon-pong',
    title: 'Neon Pong',
    description: '1P & 2P local cyber table tennis with Power Smashes, Topspin/Slice curves, Dash Lunges, and dynamic arena modifiers.',
    category: 'Arcade',
    icon: createNeonPongIcon(),
    bannerGradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 50%, #f43f5e 100%)',
    controls: [
      'P1: W/S Move • D Forward Lunge • Space/E Smash & Spin',
      'P2: ↑/↓ Move • ← Forward Lunge • Enter/Shift Smash & Spin',
      '1P Mode: Mouse/Touch or W/S + Space/Click to Smash',
      'ESC / Menu Button — Back to Menu | R — Restart | M — Mute'
    ],
    start: function (container) {
      const GAME_ID = 'neon-pong';
      const HIGHSCORE_KEY = `${GAME_ID}_highscore`;
      const PLAYTIME_KEY = `${GAME_ID}_playtime`;

      // Container Setup
      container.innerHTML = '';
      container.style.position = 'relative';
      container.style.background = 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)';
      container.style.color = '#f8fafc';
      container.style.fontFamily = "'Inter', system-ui, -apple-system, sans-serif";
      container.style.overflow = 'hidden';
      container.style.display = 'flex';
      container.style.justifyContent = 'center';
      container.style.alignItems = 'center';
      container.style.userSelect = 'none';

      // --- WEB AUDIO SYNTHESIZER ---
      let audioCtx = null;
      let isMuted = false;

      function initAudio() {
        if (!audioCtx) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (AudioContextClass) audioCtx = new AudioContextClass();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function playTone(freq, type = 'sine', duration = 0.08, vol = 0.14, slideFreq = null) {
        if (isMuted) return;
        initAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideFreq) {
          osc.frequency.exponentialRampToValueAtTime(slideFreq, now + duration);
        }
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + duration);
      }

      const sfx = {
        paddleHit: (rally) => playTone(310 + Math.min(rally * 26, 420), 'triangle', 0.09, 0.17, 500),
        smashHit: () => {
          playTone(180, 'sawtooth', 0.16, 0.24, 680);
          playTone(520, 'square', 0.12, 0.14, 920);
        },
        spinHit: () => playTone(440, 'sine', 0.14, 0.18, 760),
        lunge: () => playTone(260, 'triangle', 0.08, 0.12, 420),
        wallHit: () => playTone(200, 'sine', 0.06, 0.1, 150),
        bumperHit: () => playTone(580, 'sine', 0.11, 0.16, 860),
        scorePoint: () => {
          playTone(523.25, 'sine', 0.11, 0.16);
          setTimeout(() => playTone(659.25, 'sine', 0.11, 0.16), 65);
          setTimeout(() => playTone(783.99, 'triangle', 0.2, 0.18), 130);
        },
        losePoint: () => playTone(210, 'sawtooth', 0.18, 0.14, 105),
        winMatch: () => {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
            setTimeout(() => playTone(f, 'triangle', 0.22, 0.18), idx * 80);
          });
        },
        uiClick: () => playTone(640, 'sine', 0.05, 0.09)
      };

      // --- MODES CONFIGURATION ---
      const MODES = {
        '1p-easy': {
          id: '1p-easy',
          label: '1P Easy',
          badge: '1P • EASY (1x)',
          desc: 'Relaxed CPU • 1x Pts',
          is2P: false,
          isSoloWall: false,
          paddleHeight: 112,
          playerSpeed: 8.4,
          aiSpeed: 4.3,
          aiReactionError: 34,
          aiPredict: false,
          aiSmashChance: 0.12,
          ballBaseSpeed: 6.0,
          ballSpeedInc: 0.24,
          ballMaxSpeed: 11.5,
          scoreMultiplier: 1,
          accent: '#10b981'
        },
        '1p-medium': {
          id: '1p-medium',
          label: '1P Medium',
          badge: '1P • MEDIUM (1.5x)',
          desc: 'Spin & Smash CPU • 1.5x Pts',
          is2P: false,
          isSoloWall: false,
          paddleHeight: 100,
          playerSpeed: 8.8,
          aiSpeed: 6.1,
          aiReactionError: 16,
          aiPredict: true,
          aiSmashChance: 0.32,
          ballBaseSpeed: 6.8,
          ballSpeedInc: 0.32,
          ballMaxSpeed: 13.2,
          scoreMultiplier: 1.5,
          accent: '#06b6d4'
        },
        '1p-hard': {
          id: '1p-hard',
          label: '1P Hard',
          badge: '1P • HARD (2x)',
          desc: 'Pro Cyber Rival • 2x Pts',
          is2P: false,
          isSoloWall: false,
          paddleHeight: 90,
          playerSpeed: 9.2,
          aiSpeed: 7.9,
          aiReactionError: 6,
          aiPredict: true,
          aiSmashChance: 0.55,
          ballBaseSpeed: 7.6,
          ballSpeedInc: 0.4,
          ballMaxSpeed: 15.0,
          scoreMultiplier: 2,
          accent: '#f43f5e'
        },
        '2p-versus': {
          id: '2p-versus',
          label: '2P Versus',
          badge: '2P LOCAL VERSUS',
          desc: 'P1 (W/S/D/Space) vs P2 (Arrows/Enter)',
          is2P: true,
          isSoloWall: false,
          paddleHeight: 102,
          playerSpeed: 8.8,
          aiSpeed: 0,
          aiReactionError: 0,
          aiPredict: false,
          aiSmashChance: 0,
          ballBaseSpeed: 6.6,
          ballSpeedInc: 0.3,
          ballMaxSpeed: 14.5,
          scoreMultiplier: 1,
          accent: '#f59e0b'
        },
        '1p-survival': {
          id: '1p-survival',
          label: '1P Rally Wall',
          badge: '1P • SURVIVAL (2x)',
          desc: '3 Lives vs Shifting Cyber Wall',
          is2P: false,
          isSoloWall: true,
          paddleHeight: 98,
          playerSpeed: 9.0,
          aiSpeed: 0,
          aiReactionError: 0,
          aiPredict: false,
          aiSmashChance: 0,
          ballBaseSpeed: 6.6,
          ballSpeedInc: 0.3,
          ballMaxSpeed: 15.5,
          scoreMultiplier: 2,
          accent: '#a855f7'
        }
      };

      let currentModeKey = '1p-medium';
      let arenaEventsEnabled = true;

      // --- PERSISTENT STATS ---
      let highScore = parseInt(localStorage.getItem(HIGHSCORE_KEY), 10) || 0;
      let totalPlaytimeSec = parseInt(localStorage.getItem(PLAYTIME_KEY), 10) || 0;

      function formatPlaytime(sec) {
        const hrs = Math.floor(sec / 3600);
        const mins = Math.floor((sec % 3600) / 60);
        const secs = sec % 60;
        if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }

      function savePlaytime() {
        localStorage.setItem(PLAYTIME_KEY, String(totalPlaytimeSec));
      }

      // --- CANVAS SETUP ---
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 540;
      canvas.style.backgroundColor = '#020617';
      canvas.style.boxShadow = '0 0 42px rgba(6, 182, 212, 0.28), inset 0 0 26px rgba(15, 23, 42, 0.92)';
      canvas.style.border = '2px solid rgba(34, 211, 238, 0.78)';
      canvas.style.borderRadius = '14px';
      canvas.style.transition = 'border-color 0.25s, box-shadow 0.25s';
      const ctx = canvas.getContext('2d');

      // --- HUD & UI LAYER ---
      const uiWrapper = document.createElement('div');
      uiWrapper.style.position = 'absolute';
      uiWrapper.style.inset = '0';
      uiWrapper.style.pointerEvents = 'none';
      uiWrapper.style.zIndex = '5';

      // Top Bar
      const topBar = document.createElement('div');
      topBar.style.position = 'absolute';
      topBar.style.top = '12px';
      topBar.style.left = '18px';
      topBar.style.right = '18px';
      topBar.style.display = 'flex';
      topBar.style.justifyContent = 'space-between';
      topBar.style.alignItems = 'center';
      topBar.style.gap = '10px';

      // Score & Match Card
      const scoreCard = document.createElement('div');
      scoreCard.style.background = 'rgba(15, 23, 42, 0.8)';
      scoreCard.style.backdropFilter = 'blur(10px)';
      scoreCard.style.border = '1px solid rgba(56, 189, 248, 0.3)';
      scoreCard.style.borderRadius = '12px';
      scoreCard.style.padding = '7px 14px';
      scoreCard.style.display = 'flex';
      scoreCard.style.flexDirection = 'column';
      scoreCard.style.gap = '3px';
      scoreCard.style.boxShadow = '0 6px 20px rgba(2, 6, 23, 0.45)';
      scoreCard.innerHTML = `
        <div style="display:flex; align-items:center; gap:9px; font-size:18px; font-weight:800; letter-spacing:0.3px;">
          <span id="np-primary-readout">SCORE <span id="np-score" style="color:#38bdf8;">0</span></span>
          <span id="np-mode-badge" style="font-size:11px; padding:2px 9px; border-radius:999px; background:#06b6d4; color:#fff; font-weight:800; letter-spacing:0.5px;">1P • MEDIUM (1.5x)</span>
          <span id="np-event-pill" style="display:none; font-size:11px; padding:2px 8px; border-radius:999px; background:rgba(168,85,247,0.22); border:1px solid #c084fc; color:#e9d5ff; font-weight:800;">GRAVITY WELL</span>
        </div>
        <div style="font-size:12px; color:#94a3b8; font-weight:600; display:flex; align-items:center; gap:9px; flex-wrap:wrap;">
          <span id="np-match-status">SET: <strong style="color:#22d3ee;">0</strong> - <strong style="color:#fb7185;">0</strong> (First to 7)</span>
          <span>•</span>
          <span>BEST: <strong id="np-highscore" style="color:#f8fafc;">${highScore}</strong></span>
          <span>•</span>
          <span>TIME: <strong id="np-playtime" style="color:#cbd5e1;">${formatPlaytime(totalPlaytimeSec)}</strong></span>
        </div>
      `;

      // Top-Right Action Buttons (including Back to Menu)
      const buttonsDiv = document.createElement('div');
      buttonsDiv.style.pointerEvents = 'auto';
      buttonsDiv.style.display = 'flex';
      buttonsDiv.style.alignItems = 'center';
      buttonsDiv.style.gap = '7px';
      buttonsDiv.style.flexWrap = 'wrap';
      buttonsDiv.style.justifyContent = 'flex-end';

      const actionBtnStyle =
        'padding: 7px 12px; border: 1px solid rgba(255,255,255,0.16); border-radius: 9px; color: #fff; cursor: pointer; font-weight: 700; font-size: 12px; font-family: inherit; backdrop-filter: blur(8px); transition: transform 0.12s, opacity 0.15s; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';

      const menuBtn = document.createElement('button');
      menuBtn.innerText = '◀ Menu (Esc)';
      menuBtn.style.cssText = actionBtnStyle + 'background: rgba(51, 65, 85, 0.9);';

      const muteBtn = document.createElement('button');
      muteBtn.innerText = 'SFX: ON';
      muteBtn.style.cssText = actionBtnStyle + 'background: rgba(30, 41, 59, 0.9);';

      const restartBtn = document.createElement('button');
      restartBtn.innerText = 'Restart (R)';
      restartBtn.style.cssText = actionBtnStyle + 'background: #0284c7;';

      const fullscreenBtn = document.createElement('button');
      fullscreenBtn.innerText = 'Fullscreen';
      fullscreenBtn.style.cssText = actionBtnStyle + 'background: #4f46e5;';

      buttonsDiv.appendChild(menuBtn);
      buttonsDiv.appendChild(muteBtn);
      buttonsDiv.appendChild(restartBtn);
      buttonsDiv.appendChild(fullscreenBtn);

      topBar.appendChild(scoreCard);
      topBar.appendChild(buttonsDiv);
      uiWrapper.appendChild(topBar);

      // Dynamic Controls Footer Pill
      const bottomHint = document.createElement('div');
      bottomHint.style.position = 'absolute';
      bottomHint.style.bottom = '10px';
      bottomHint.style.left = '50%';
      bottomHint.style.transform = 'translateX(-50%)';
      bottomHint.style.fontSize = '12px';
      bottomHint.style.color = '#cbd5e1';
      bottomHint.style.background = 'rgba(15, 23, 42, 0.78)';
      bottomHint.style.backdropFilter = 'blur(8px)';
      bottomHint.style.padding = '5px 14px';
      bottomHint.style.borderRadius = '999px';
      bottomHint.style.border = '1px solid rgba(148, 163, 184, 0.22)';
      bottomHint.style.whiteSpace = 'nowrap';
      uiWrapper.appendChild(bottomHint);

      container.appendChild(canvas);
      container.appendChild(uiWrapper);

      // --- INTERACTIVE MAIN MENU / HOW TO PLAY OVERLAY ---
      const overlay = document.createElement('div');
      overlay.style.position = 'absolute';
      overlay.style.inset = '0';
      overlay.style.background = 'radial-gradient(circle at center, rgba(15, 23, 42, 0.88) 0%, rgba(2, 6, 23, 0.97) 100%)';
      overlay.style.backdropFilter = 'blur(9px)';
      overlay.style.display = 'none';
      overlay.style.flexDirection = 'column';
      overlay.style.justifyContent = 'center';
      overlay.style.alignItems = 'center';
      overlay.style.pointerEvents = 'auto';
      overlay.style.zIndex = '15';
      overlay.style.padding = '18px';
      overlay.style.overflowY = 'auto';

      const menuCard = document.createElement('div');
      menuCard.style.maxWidth = '680px';
      menuCard.style.width = '100%';
      menuCard.style.background = 'rgba(15, 23, 42, 0.9)';
      menuCard.style.border = '1px solid rgba(34, 211, 238, 0.38)';
      menuCard.style.borderRadius = '18px';
      menuCard.style.padding = '22px 26px';
      menuCard.style.boxShadow = '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 34px rgba(6, 182, 212, 0.18)';
      menuCard.style.display = 'flex';
      menuCard.style.flexDirection = 'column';
      menuCard.style.alignItems = 'center';
      menuCard.style.textAlign = 'center';

      const overlayBadge = document.createElement('div');
      overlayBadge.innerText = '1P & 2P PRO TABLE TENNIS';
      overlayBadge.style.fontSize = '11px';
      overlayBadge.style.fontWeight = '800';
      overlayBadge.style.letterSpacing = '1.8px';
      overlayBadge.style.color = '#22d3ee';
      overlayBadge.style.background = 'rgba(34, 211, 238, 0.12)';
      overlayBadge.style.border = '1px solid rgba(34, 211, 238, 0.35)';
      overlayBadge.style.padding = '4px 12px';
      overlayBadge.style.borderRadius = '999px';
      overlayBadge.style.marginBottom = '8px';

      const overlayTitle = document.createElement('h1');
      overlayTitle.innerText = 'NEON PONG PRO';
      overlayTitle.style.fontSize = '36px';
      overlayTitle.style.fontWeight = '900';
      overlayTitle.style.letterSpacing = '1.5px';
      overlayTitle.style.margin = '0 0 8px 0';
      overlayTitle.style.background = 'linear-gradient(90deg, #22d3ee, #facc15, #fb7185)';
      overlayTitle.style.webkitBackgroundClip = 'text';
      overlayTitle.style.webkitTextFillColor = 'transparent';

      const overlayText = document.createElement('p');
      overlayText.innerHTML =
        'Master real table tennis moves! Hit while moving to curve with <strong>Topspin / Slice</strong>, tap <strong>Forward Lunge</strong> to reach wide shots, and unleash a <strong>Power Smash</strong> when your energy bar charges!';
      overlayText.style.fontSize = '13.5px';
      overlayText.style.color = '#cbd5e1';
      overlayText.style.lineHeight = '1.5';
      overlayText.style.margin = '0 0 14px 0';

      // Controls Reference Box inside Menu
      const controlsBox = document.createElement('div');
      controlsBox.style.display = 'grid';
      controlsBox.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
      controlsBox.style.gap = '10px';
      controlsBox.style.width = '100%';
      controlsBox.style.marginBottom = '16px';
      controlsBox.style.textAlign = 'left';
      controlsBox.innerHTML = `
        <div style="background:rgba(34,211,238,0.08); border:1px solid rgba(34,211,238,0.28); border-radius:11px; padding:10px 12px;">
          <div style="font-size:12px; font-weight:800; color:#22d3ee; margin-bottom:4px;">PLAYER 1 (CYAN)</div>
          <div style="font-size:11.5px; color:#e2e8f0; line-height:1.45;">
            <strong>W / S</strong> (or Mouse in 1P): Move & Curve<br>
            <strong>D</strong>: Forward Lunge Dash<br>
            <strong>Space / E</strong> (or Click in 1P): Power Smash
          </div>
        </div>
        <div style="background:rgba(251,113,133,0.08); border:1px solid rgba(251,113,133,0.28); border-radius:11px; padding:10px 12px;">
          <div style="font-size:12px; font-weight:800; color:#fb7185; margin-bottom:4px;">PLAYER 2 (ROSE — 2P MODE)</div>
          <div style="font-size:11.5px; color:#e2e8f0; line-height:1.45;">
            <strong>↑ / ↓ Arrows</strong>: Move & Curve<br>
            <strong>← Left Arrow</strong>: Forward Lunge Dash<br>
            <strong>Enter / Shift</strong>: Power Smash
          </div>
        </div>
      `;

      // Mode Selection Grid
      const modeGrid = document.createElement('div');
      modeGrid.style.display = 'grid';
      modeGrid.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
      modeGrid.style.gap = '8px';
      modeGrid.style.width = '100%';
      modeGrid.style.marginBottom = '14px';

      const modeButtons = {};
      Object.keys(MODES).forEach((key) => {
        const m = MODES[key];
        const btn = document.createElement('button');
        btn.style.cssText =
          'padding: 10px 11px; border-radius: 11px; border: 2px solid #334155; background: rgba(30, 41, 59, 0.78); color: #e2e8f0; cursor: pointer; text-align: left; font-family: inherit; transition: all 0.15s;';
        btn.innerHTML = `
          <div style="font-size:14px; font-weight:800; color:#fff;">${m.label}</div>
          <div style="font-size:10.5px; color:#94a3b8; margin-top:2px;">${m.desc}</div>
        `;
        btn.addEventListener('click', () => {
          sfx.uiClick();
          setMode(key, false);
        });
        modeGrid.appendChild(btn);
        modeButtons[key] = btn;
      });

      // Dynamic Arena Modifiers Toggle
      const modifierRow = document.createElement('div');
      modifierRow.style.width = '100%';
      modifierRow.style.display = 'flex';
      modifierRow.style.justifyContent = 'space-between';
      modifierRow.style.alignItems = 'center';
      modifierRow.style.background = 'rgba(30, 41, 59, 0.65)';
      modifierRow.style.border = '1px solid rgba(148, 163, 184, 0.22)';
      modifierRow.style.borderRadius = '10px';
      modifierRow.style.padding = '8px 14px';
      modifierRow.style.marginBottom = '16px';
      modifierRow.innerHTML = `
        <div style="text-align:left;">
          <div style="font-size:12.5px; font-weight:800; color:#f8fafc;">Dynamic Arena Events</div>
          <div style="font-size:11px; color:#94a3b8;">Spawns Neon Bumpers, Speed Gates & Gravity Wells mid-match so rallies stay fresh</div>
        </div>
      `;

      const modifierToggleBtn = document.createElement('button');
      modifierToggleBtn.innerText = 'ON';
      modifierToggleBtn.style.cssText =
        'padding: 6px 14px; border-radius: 8px; border: none; background: #10b981; color: #fff; font-weight: 800; font-size: 12px; cursor: pointer; font-family: inherit;';
      modifierToggleBtn.addEventListener('click', () => {
        sfx.uiClick();
        arenaEventsEnabled = !arenaEventsEnabled;
        modifierToggleBtn.innerText = arenaEventsEnabled ? 'ON' : 'OFF';
        modifierToggleBtn.style.background = arenaEventsEnabled ? '#10b981' : '#475569';
      });
      modifierRow.appendChild(modifierToggleBtn);

      const startBtn = document.createElement('button');
      startBtn.innerText = 'START MATCH';
      startBtn.style.cssText =
        'width: 100%; padding: 13px 28px; font-size: 16px; letter-spacing: 1px; background: linear-gradient(135deg, #06b6d4 0%, #6366f1 50%, #f43f5e 100%); border: none; border-radius: 12px; color: #fff; cursor: pointer; font-weight: 900; font-family: inherit; box-shadow: 0 8px 24px rgba(6, 182, 212, 0.4); transition: transform 0.12s;';

      menuCard.appendChild(overlayBadge);
      menuCard.appendChild(overlayTitle);
      menuCard.appendChild(overlayText);
      menuCard.appendChild(controlsBox);
      menuCard.appendChild(modeGrid);
      menuCard.appendChild(modifierRow);
      menuCard.appendChild(startBtn);
      overlay.appendChild(menuCard);
      container.appendChild(overlay);

      // --- ANIMATED LOADING SCREEN ---
      const loadingScreen = document.createElement('div');
      loadingScreen.style.position = 'absolute';
      loadingScreen.style.inset = '0';
      loadingScreen.style.background = 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)';
      loadingScreen.style.display = 'flex';
      loadingScreen.style.flexDirection = 'column';
      loadingScreen.style.justifyContent = 'center';
      loadingScreen.style.alignItems = 'center';
      loadingScreen.style.zIndex = '25';
      loadingScreen.style.transition = 'opacity 0.35s ease';

      loadingScreen.innerHTML = `
        <div style="font-size:12px; font-weight:800; letter-spacing:2.5px; color:#22d3ee; margin-bottom:8px;">LOADING CYBER ARENA</div>
        <div style="font-size:42px; font-weight:900; letter-spacing:2px; background:linear-gradient(90deg, #22d3ee, #facc15, #fb7185); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-bottom:22px;">NEON PONG PRO</div>
        <div style="width:300px; height:9px; background:rgba(30,41,59,0.9); border-radius:999px; overflow:hidden; border:1px solid rgba(56,189,248,0.38); box-shadow:0 0 20px rgba(6,182,212,0.28);">
          <div id="np-load-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #22d3ee, #facc15, #fb7185); border-radius:999px; transition:width 0.08s linear;"></div>
        </div>
        <div id="np-load-status" style="margin-top:10px; font-size:12px; color:#94a3b8; font-weight:600;">Initializing Magnus Spin Physics... 0%</div>
      `;
      container.appendChild(loadingScreen);

      // --- RESPONSIVE SCALING ---
      const resizeCanvas = () => {
        const isFs = Boolean(document.fullscreenElement);
        const padW = isFs ? 36 : 40;
        const padH = isFs ? 124 : 134;
        const availW = Math.max(container.clientWidth - padW, 300);
        const availH = Math.max(container.clientHeight - padH, 200);
        const maxScale = isFs ? 2.2 : 1.45;
        const scale = Math.min(availW / canvas.width, availH / canvas.height, maxScale);
        canvas.style.width = `${Math.floor(canvas.width * scale)}px`;
        canvas.style.height = `${Math.floor(canvas.height * scale)}px`;
      };

      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
      if (resizeObserver) resizeObserver.observe(container);
      window.addEventListener('resize', resizeCanvas);
      document.addEventListener('fullscreenchange', resizeCanvas);

      // --- GAME STATE ---
      let animationId = null;
      let loadingInterval = null;
      let playtimeInterval = null;
      let gameState = 'LOADING'; // LOADING, MENU, PLAYING, GAMEOVER
      let score = 0;
      let p1Goals = 0;
      let p2Goals = 0;
      let survivalLives = 3;
      let rallyCount = 0;
      let serveTimer = 0;
      let screenShake = 0;
      let hitStopFrames = 0;
      let aiTargetY = canvas.height / 2;
      let aiDecisionTimer = 0;
      let bgGridOffset = 0;

      // Dynamic Arena Event State
      let activeArenaEvent = null; // { type: 'BUMPER' | 'SPEED_GATE' | 'GRAVITY', timer, y, vy, radius }
      let eventCooldown = 360;

      // Input State
      const keys = {
        w: false,
        s: false,
        up: false,
        down: false
      };

      const paddleWidth = 15;
      const p1 = {
        baseX: 30,
        x: 30,
        y: canvas.height / 2 - 50,
        vy: 0,
        width: paddleWidth,
        height: 100,
        energy: 50, // 0..100 for Power Smash
        smashWindow: 0, // frames remaining in active smash swing
        lungeTimer: 0, // frames remaining in forward lunge
        lungeCooldown: 0,
        color: '#22d3ee',
        glow: 'rgba(34, 211, 238, 0.8)'
      };

      const p2 = {
        baseX: canvas.width - 30 - paddleWidth,
        x: canvas.width - 30 - paddleWidth,
        y: canvas.height / 2 - 50,
        vy: 0,
        width: paddleWidth,
        height: 100,
        energy: 50,
        smashWindow: 0,
        lungeTimer: 0,
        lungeCooldown: 0,
        color: '#fb7185',
        glow: 'rgba(251, 113, 133, 0.8)'
      };

      const ball = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: 9,
        dx: 6,
        dy: 3,
        speed: 6.5,
        spin: 0, // Magnus curve force (-1 to +1)
        isSmashed: false,
        trail: []
      };

      let particles = [];
      let floatingTexts = [];
      let shockwaves = [];

      // Active Playtime Tracker
      playtimeInterval = setInterval(() => {
        if (gameState === 'PLAYING') {
          totalPlaytimeSec++;
          const ptEl = document.getElementById('np-playtime');
          if (ptEl) ptEl.innerText = formatPlaytime(totalPlaytimeSec);
          if (totalPlaytimeSec % 5 === 0) savePlaytime();
        }
      }, 1000);

      function syncModeUI() {
        const cfg = MODES[currentModeKey];
        const badge = document.getElementById('np-mode-badge');
        if (badge) {
          badge.innerText = cfg.badge;
          badge.style.background = cfg.accent;
        }
        canvas.style.borderColor = cfg.accent;
        canvas.style.cursor = cfg.is2P ? 'default' : 'none';

        if (cfg.is2P) {
          bottomHint.innerHTML =
            '<strong style="color:#22d3ee;">P1:</strong> W/S Move • D Lunge • Space/E Smash &nbsp;|&nbsp; ' +
            '<strong style="color:#fb7185;">P2:</strong> ↑/↓ Move • ← Lunge • Enter/Shift Smash';
        } else {
          bottomHint.innerHTML =
            '<strong style="color:#e2e8f0;">W/S or Mouse</strong> Move & Curve &nbsp;•&nbsp; ' +
            '<strong style="color:#22d3ee;">D</strong> Lunge &nbsp;•&nbsp; ' +
            '<strong style="color:#facc15;">Space / Click</strong> Power Smash &nbsp;•&nbsp; ' +
            '<strong style="color:#e2e8f0;">Esc</strong> Menu';
        }

        Object.keys(modeButtons).forEach((key) => {
          const btn = modeButtons[key];
          const m = MODES[key];
          if (key === currentModeKey) {
            btn.style.borderColor = m.accent;
            btn.style.background = 'rgba(30, 41, 59, 0.98)';
            btn.style.boxShadow = `0 0 16px ${m.accent}55`;
          } else {
            btn.style.borderColor = '#334155';
            btn.style.background = 'rgba(15, 23, 42, 0.75)';
            btn.style.boxShadow = 'none';
          }
        });
      }

      function setMode(modeKey, restartIfPlaying = true) {
        if (!MODES[modeKey]) return;
        currentModeKey = modeKey;
        syncModeUI();
        updateHUD();
        if (restartIfPlaying && gameState === 'PLAYING') {
          startGame();
        }
      }

      function returnToMenu() {
        sfx.uiClick();
        savePlaytime();
        gameState = 'MENU';
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
        canvas.style.cursor = 'default';
        overlayBadge.innerText = '1P & 2P PRO TABLE TENNIS';
        overlayTitle.innerText = 'NEON PONG PRO';
        overlayText.innerHTML =
          'Master real table tennis moves! Hit while moving to curve with <strong>Topspin / Slice</strong>, tap <strong>Forward Lunge</strong> to reach wide shots, and unleash a <strong>Power Smash</strong> when your energy bar charges!';
        startBtn.innerText = 'START MATCH';
        overlay.style.display = 'flex';
        draw();
      }

      function updateHUD() {
        const cfg = MODES[currentModeKey];
        const primaryReadout = document.getElementById('np-primary-readout');
        const highEl = document.getElementById('np-highscore');
        const matchEl = document.getElementById('np-match-status');
        const eventPill = document.getElementById('np-event-pill');

        if (primaryReadout) {
          if (cfg.is2P) {
            primaryReadout.innerHTML = `<span style="color:#22d3ee;">P1 ${p1Goals}</span> <span style="color:#64748b;">VS</span> <span style="color:#fb7185;">${p2Goals} P2</span>`;
          } else {
            primaryReadout.innerHTML = `SCORE <span id="np-score" style="color:#38bdf8;">${Math.floor(score)}</span>`;
          }
        }

        if (!cfg.is2P && score > highScore) {
          highScore = Math.floor(score);
          localStorage.setItem(HIGHSCORE_KEY, String(highScore));
        }
        if (highEl) highEl.innerText = highScore;

        if (matchEl) {
          if (cfg.isSoloWall) {
            const hearts = '♥'.repeat(Math.max(0, survivalLives)) + '♡'.repeat(Math.max(0, 3 - survivalLives));
            matchEl.innerHTML = `LIVES: <strong style="color:#f43f5e; letter-spacing:2px;">${hearts}</strong> • RALLY: <strong style="color:#facc15;">${rallyCount}x</strong>`;
          } else if (cfg.is2P) {
            matchEl.innerHTML = `FIRST TO <strong style="color:#facc15;">7 GOALS</strong> (Win by 2) • RALLY: <strong style="color:#38bdf8;">${rallyCount}x</strong>`;
          } else {
            matchEl.innerHTML = `SET: <strong style="color:#22d3ee;">${p1Goals}</strong> - <strong style="color:#fb7185;">${p2Goals}</strong> (First to 7)`;
          }
        }

        if (eventPill) {
          if (activeArenaEvent) {
            eventPill.style.display = 'inline-block';
            const names = {
              BUMPER: 'CYBER BUMPER',
              SPEED_GATE: 'HYPER GATE',
              GRAVITY: 'GRAVITY WELL'
            };
            eventPill.innerText = names[activeArenaEvent.type] || 'ARENA EVENT';
          } else {
            eventPill.style.display = 'none';
          }
        }
      }

      // --- SPECIAL TABLE TENNIS MOVES ---
      function triggerSmash(paddle) {
        if (gameState !== 'PLAYING') return;
        if (paddle.energy >= 100 && paddle.smashWindow <= 0) {
          paddle.energy = 0;
          paddle.smashWindow = 22;
          sfx.smashHit();
          spawnParticles(paddle.x + paddle.width / 2, paddle.y + paddle.height / 2, '#facc15', 18);
          addFloatingText(paddle.x - 10, paddle.y - 14, 'SMASH READY!', '#facc15');
        }
      }

      function triggerLunge(paddle) {
        if (gameState !== 'PLAYING') return;
        if (paddle.lungeCooldown <= 0 && paddle.lungeTimer <= 0) {
          paddle.lungeTimer = 14;
          paddle.lungeCooldown = 55;
          sfx.lunge();
          spawnParticles(paddle.x + paddle.width / 2, paddle.y + paddle.height / 2, paddle.color, 10);
        }
      }

      function spawnParticles(x, y, color, count = 14) {
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const spd = 1.6 + Math.random() * 5.2;
          particles.push({
            x,
            y,
            dx: Math.cos(angle) * spd,
            dy: Math.sin(angle) * spd,
            life: 1,
            decay: 0.026 + Math.random() * 0.03,
            color
          });
        }
      }

      function spawnShockwave(x, y, color) {
        shockwaves.push({ x, y, radius: 10, maxRadius: 85, life: 1, color });
      }

      function addFloatingText(x, y, text, color = '#38bdf8') {
        floatingTexts.push({ x, y, text, color, life: 1 });
      }

      function resetBall(serveDirection = 1) {
        const cfg = MODES[currentModeKey];
        ball.x = canvas.width / 2;
        ball.y = canvas.height / 2;
        ball.speed = cfg.ballBaseSpeed;
        ball.spin = 0;
        ball.isSmashed = false;
        ball.trail = [];
        rallyCount = 0;
        updateHUD();

        const angle = Math.random() * 0.6 - 0.3;
        ball.dx = serveDirection * ball.speed * Math.cos(angle);
        ball.dy = ball.speed * Math.sin(angle);
        serveTimer = 38;
        aiTargetY = canvas.height / 2;
      }

      function startGame() {
        initAudio();
        const cfg = MODES[currentModeKey];
        score = 0;
        p1Goals = 0;
        p2Goals = 0;
        survivalLives = 3;
        particles = [];
        floatingTexts = [];
        shockwaves = [];
        activeArenaEvent = null;
        eventCooldown = 300;

        p1.height = cfg.paddleHeight;
        p2.height = cfg.paddleHeight;
        p1.x = p1.baseX;
        p2.x = p2.baseX;
        p1.y = canvas.height / 2 - p1.height / 2;
        p2.y = canvas.height / 2 - p2.height / 2;
        p1.vy = 0;
        p2.vy = 0;
        p1.energy = 50;
        p2.energy = 50;
        p1.smashWindow = 0;
        p2.smashWindow = 0;
        p1.lungeTimer = 0;
        p2.lungeTimer = 0;
        p1.lungeCooldown = 0;
        p2.lungeCooldown = 0;

        syncModeUI();
        updateHUD();
        resetBall(cfg.isSoloWall ? 1 : Math.random() > 0.5 ? 1 : -1);

        gameState = 'PLAYING';
        overlay.style.display = 'none';

        if (animationId) cancelAnimationFrame(animationId);
        update();
      }

      function triggerGameOver(winnerText = 'GAME OVER') {
        gameState = 'GAMEOVER';
        savePlaytime();
        canvas.style.cursor = 'default';
        const cfg = MODES[currentModeKey];
        overlayBadge.innerText = 'FINAL RESULTS';
        overlayTitle.innerText = winnerText;

        if (cfg.is2P) {
          overlayText.innerHTML =
            `Final Set Score: <strong style="color:#22d3ee;">Player 1 (${p1Goals})</strong> vs <strong style="color:#fb7185;">Player 2 (${p2Goals})</strong><br>` +
            `Total Playtime: <strong style="color:#cbd5e1;">${formatPlaytime(totalPlaytimeSec)}</strong>`;
        } else {
          overlayText.innerHTML =
            `Mode: <strong style="color:#fff;">${cfg.label}</strong> &nbsp;•&nbsp; ` +
            `Final Score: <strong style="color:#38bdf8;">${Math.floor(score)}</strong><br>` +
            `All-Time Best: <strong style="color:#facc15;">${highScore}</strong> &nbsp;•&nbsp; ` +
            `Total Playtime: <strong style="color:#cbd5e1;">${formatPlaytime(totalPlaytimeSec)}</strong>`;
        }

        startBtn.innerText = 'PLAY REMATCH';
        overlay.style.display = 'flex';
      }

      function predictBallY() {
        if (ball.dx <= 0) return canvas.height / 2;
        let simX = ball.x;
        let simY = ball.y;
        let simDx = ball.dx;
        let simDy = ball.dy;
        let simSpin = ball.spin;
        let steps = 0;
        while (simX < p2.baseX && steps < 420) {
          simDy += simSpin * 0.14;
          simX += simDx;
          simY += simDy;
          if (simY - ball.radius < 0) {
            simY = ball.radius;
            simDy = -simDy;
          } else if (simY + ball.radius > canvas.height) {
            simY = canvas.height - ball.radius;
            simDy = -simDy;
          }
          steps++;
        }
        return simY;
      }

      function updateAI() {
        const cfg = MODES[currentModeKey];
        if (cfg.is2P || cfg.isSoloWall) return;

        aiDecisionTimer--;
        if (aiDecisionTimer <= 0) {
          aiDecisionTimer = cfg.aiPredict ? 4 : 12;
          const baseTarget = cfg.aiPredict
            ? predictBallY()
            : ball.dx > 0
            ? ball.y
            : canvas.height / 2;
          const jitter = (Math.random() * 2 - 1) * cfg.aiReactionError;
          aiTargetY = baseTarget + jitter;
        }

        const prevY = p2.y;
        const cpuCenter = p2.y + p2.height / 2;
        const diff = aiTargetY - cpuCenter;
        if (Math.abs(diff) > 5) {
          p2.y += Math.sign(diff) * Math.min(Math.abs(diff), cfg.aiSpeed);
        }
        p2.y = Math.max(8, Math.min(canvas.height - p2.height - 8, p2.y));
        p2.vy = p2.y - prevY;

        // AI Smart Smash & Lunge
        if (ball.dx > 0 && ball.x > canvas.width - 140) {
          if (p2.energy >= 100 && Math.random() < cfg.aiSmashChance) {
            triggerSmash(p2);
          } else if (Math.abs(diff) > 42 && p2.lungeCooldown <= 0 && Math.random() < 0.15) {
            triggerLunge(p2);
          }
        }
      }

      function updateArenaEvents() {
        if (!arenaEventsEnabled) return;

        if (!activeArenaEvent) {
          eventCooldown--;
          if (eventCooldown <= 0 && rallyCount >= 2) {
            const types = ['BUMPER', 'SPEED_GATE', 'GRAVITY'];
            const chosen = types[Math.floor(Math.random() * types.length)];
            activeArenaEvent = {
              type: chosen,
              timer: 620,
              y: canvas.height / 2,
              vy: chosen === 'BUMPER' ? 2.4 : 1.5,
              radius: chosen === 'GRAVITY' ? 46 : 30,
              hitCooldown: 0
            };
            updateHUD();
            addFloatingText(canvas.width / 2 - 65, 65, `${chosen.replace('_', ' ')} SPAWNED!`, '#c084fc');
          }
        } else {
          activeArenaEvent.timer--;
          if (activeArenaEvent.hitCooldown > 0) activeArenaEvent.hitCooldown--;

          activeArenaEvent.y += activeArenaEvent.vy;
          if (activeArenaEvent.y < 85 || activeArenaEvent.y > canvas.height - 85) {
            activeArenaEvent.vy = -activeArenaEvent.vy;
          }

          const dx = ball.x - canvas.width / 2;
          const dy = ball.y - activeArenaEvent.y;
          const dist = Math.hypot(dx, dy);

          if (activeArenaEvent.type === 'BUMPER' && activeArenaEvent.hitCooldown <= 0) {
            if (dist <= ball.radius + activeArenaEvent.radius) {
              const nx = dx / (dist || 1);
              const ny = dy / (dist || 1);
              ball.dx = nx * ball.speed * 1.08;
              ball.dy = ny * ball.speed * 1.08;
              activeArenaEvent.hitCooldown = 14;
              sfx.bumperHit();
              spawnParticles(ball.x, ball.y, '#c084fc', 16);
              spawnShockwave(canvas.width / 2, activeArenaEvent.y, '#c084fc');
            }
          } else if (activeArenaEvent.type === 'SPEED_GATE' && activeArenaEvent.hitCooldown <= 0) {
            if (Math.abs(dx) < 16 && Math.abs(dy) < 58) {
              ball.dx *= 1.24;
              ball.dy *= 1.15;
              ball.speed = Math.min(17, Math.hypot(ball.dx, ball.dy));
              activeArenaEvent.hitCooldown = 35;
              sfx.spinHit();
              spawnParticles(ball.x, ball.y, '#facc15', 16);
              addFloatingText(canvas.width / 2 - 42, activeArenaEvent.y - 25, 'HYPER BOOST!', '#facc15');
            }
          } else if (activeArenaEvent.type === 'GRAVITY') {
            if (dist < 165 && dist > 12) {
              const pull = (1 - dist / 165) * 0.28;
              ball.dy -= (dy / dist) * pull;
            }
          }

          if (activeArenaEvent.timer <= 0) {
            activeArenaEvent = null;
            eventCooldown = 420;
            updateHUD();
          }
        }
      }

      function handlePaddleBounce(paddle, isLeft) {
        const cfg = MODES[currentModeKey];
        if (isLeft) {
          ball.x = paddle.x + paddle.width + ball.radius;
        } else {
          ball.x = paddle.x - ball.radius;
        }

        const hitOffset = (ball.y - (paddle.y + paddle.height / 2)) / (paddle.height / 2);
        const clampedOffset = Math.max(-1, Math.min(1, hitOffset));
        const bounceAngle = clampedOffset * (Math.PI / 3.1);

        // Apply Magnus Topspin / Slice from paddle vertical velocity!
        const paddleVelSpin = Math.max(-1, Math.min(1, paddle.vy / 8.5));
        ball.spin = paddleVelSpin * 0.85;

        // Check Power Smash
        const isSmash = paddle.smashWindow > 0;
        if (isSmash) {
          paddle.smashWindow = 0;
          ball.isSmashed = true;
          ball.speed = Math.min(cfg.ballMaxSpeed * 1.28, ball.speed * 1.36 + 1.8);
          screenShake = 8;
          hitStopFrames = 3;
          sfx.smashHit();
          spawnShockwave(ball.x, ball.y, '#facc15');
          spawnParticles(ball.x, ball.y, '#facc15', 26);
          addFloatingText(isLeft ? paddle.x + 28 : paddle.x - 110, ball.y - 14, 'POWER SMASH!', '#facc15');
        } else {
          ball.isSmashed = false;
          ball.speed = Math.min(cfg.ballMaxSpeed, ball.speed + cfg.ballSpeedInc);
          paddle.energy = Math.min(100, paddle.energy + 25);
          screenShake = 2.8;

          if (Math.abs(ball.spin) > 0.35) {
            sfx.spinHit();
            addFloatingText(
              isLeft ? paddle.x + 28 : paddle.x - 85,
              ball.y - 14,
              ball.spin < 0 ? 'TOPSPIN!' : 'SLICE!',
              '#c084fc'
            );
          } else {
            sfx.paddleHit(rallyCount);
          }
          spawnParticles(ball.x, ball.y, paddle.color, 14);
        }

        const dir = isLeft ? 1 : -1;
        ball.dx = dir * ball.speed * Math.cos(bounceAngle);
        ball.dy = ball.speed * Math.sin(bounceAngle) + paddle.vy * 0.22;

        rallyCount++;
        if (!cfg.is2P && isLeft) {
          const comboBonus = Math.floor(rallyCount / 3) * 6;
          const smashBonus = isSmash ? 35 : 0;
          const hitPts = Math.round((10 + comboBonus + smashBonus) * cfg.scoreMultiplier);
          score += hitPts;
          if (!isSmash) {
            addFloatingText(paddle.x + 30, ball.y + 16, `+${hitPts}`, '#22d3ee');
          }
        }
        updateHUD();
      }

      function update() {
        if (gameState !== 'PLAYING') return;

        if (hitStopFrames > 0) {
          hitStopFrames--;
          draw();
          animationId = requestAnimationFrame(update);
          return;
        }

        const cfg = MODES[currentModeKey];
        bgGridOffset = (bgGridOffset + 0.4) % 45;
        if (screenShake > 0) screenShake = Math.max(0, screenShake - 0.65);

        // --- UPDATE P1 ---
        const p1PrevY = p1.y;
        if (keys.w) p1.y -= cfg.playerSpeed;
        if (keys.s) p1.y += cfg.playerSpeed;
        p1.y = Math.max(8, Math.min(canvas.height - p1.height - 8, p1.y));
        p1.vy = p1.y - p1PrevY;

        if (p1.smashWindow > 0) p1.smashWindow--;
        if (p1.lungeCooldown > 0) p1.lungeCooldown--;
        if (p1.lungeTimer > 0) {
          p1.lungeTimer--;
          p1.x = p1.baseX + Math.sin((p1.lungeTimer / 14) * Math.PI) * 34;
        } else {
          p1.x = p1.baseX;
        }

        // --- UPDATE P2 (2P HUMAN OR CPU) ---
        if (cfg.is2P) {
          const p2PrevY = p2.y;
          if (keys.up) p2.y -= cfg.playerSpeed;
          if (keys.down) p2.y += cfg.playerSpeed;
          p2.y = Math.max(8, Math.min(canvas.height - p2.height - 8, p2.y));
          p2.vy = p2.y - p2PrevY;
        } else {
          updateAI();
        }

        if (p2.smashWindow > 0) p2.smashWindow--;
        if (p2.lungeCooldown > 0) p2.lungeCooldown--;
        if (p2.lungeTimer > 0) {
          p2.lungeTimer--;
          p2.x = p2.baseX - Math.sin((p2.lungeTimer / 14) * Math.PI) * 34;
        } else {
          p2.x = p2.baseX;
        }

        // --- BALL PHYSICS ---
        if (serveTimer > 0) {
          serveTimer--;
        } else {
          updateArenaEvents();

          ball.trail.push({ x: ball.x, y: ball.y, smashed: ball.isSmashed, spin: ball.spin });
          if (ball.trail.length > 14) ball.trail.shift();

          // Apply Magnus Spin Curve
          ball.dy += ball.spin * 0.14;
          ball.spin *= 0.994;

          ball.x += ball.dx;
          ball.y += ball.dy;

          // Top & Bottom Wall Bounce (Spin kicks off walls!)
          if (ball.y - ball.radius <= 0) {
            ball.y = ball.radius;
            ball.dy = Math.abs(ball.dy);
            ball.dx += ball.spin * 0.65;
            sfx.wallHit();
            spawnParticles(ball.x, ball.y, '#94a3b8', 7);
          } else if (ball.y + ball.radius >= canvas.height) {
            ball.y = canvas.height - ball.radius;
            ball.dy = -Math.abs(ball.dy);
            ball.dx += ball.spin * 0.65;
            sfx.wallHit();
            spawnParticles(ball.x, ball.y, '#94a3b8', 7);
          }

          // P1 Paddle Collision
          if (
            ball.dx < 0 &&
            ball.x - ball.radius <= p1.x + p1.width &&
            ball.x + ball.radius >= p1.x &&
            ball.y + ball.radius >= p1.y &&
            ball.y - ball.radius <= p1.y + p1.height
          ) {
            handlePaddleBounce(p1, true);
          }

          // Right Side: Solo Cyber Wall OR P2/CPU Paddle
          if (cfg.isSoloWall) {
            const wallX = canvas.width - 26;
            if (ball.dx > 0 && ball.x + ball.radius >= wallX) {
              ball.x = wallX - ball.radius;
              ball.dx = -Math.abs(ball.dx);
              ball.isSmashed = false;
              sfx.wallHit();
              spawnParticles(wallX, ball.y, '#a855f7', 14);
            }
          } else if (
            ball.dx > 0 &&
            ball.x + ball.radius >= p2.x &&
            ball.x - ball.radius <= p2.x + p2.width &&
            ball.y + ball.radius >= p2.y &&
            ball.y - ball.radius <= p2.y + p2.height
          ) {
            handlePaddleBounce(p2, false);
          }

          // Goal / Miss Detection
          if (ball.x - ball.radius < 0) {
            screenShake = 8;
            spawnParticles(24, ball.y, '#f43f5e', 28);
            spawnShockwave(24, ball.y, '#f43f5e');

            if (cfg.isSoloWall) {
              sfx.losePoint();
              survivalLives--;
              addFloatingText(140, canvas.height / 2, 'LIFE LOST!', '#fb7185');
              updateHUD();
              if (survivalLives <= 0) {
                draw();
                triggerGameOver('GAME OVER');
                return;
              }
              resetBall(1);
            } else {
              p2Goals++;
              p2.energy = Math.min(100, p2.energy + 35);
              if (cfg.is2P) {
                sfx.scorePoint();
                addFloatingText(canvas.width / 2 - 80, canvas.height / 2, 'PLAYER 2 SCORES!', '#fb7185');
              } else {
                sfx.losePoint();
                addFloatingText(140, canvas.height / 2, 'CPU SCORED!', '#fb7185');
              }
              updateHUD();

              if (p2Goals >= 7 && (!cfg.is2P || p2Goals - p1Goals >= 2)) {
                draw();
                if (cfg.is2P) sfx.winMatch();
                triggerGameOver(cfg.is2P ? 'PLAYER 2 WINS!' : 'GAME OVER');
                return;
              }
              resetBall(1);
            }
          } else if (!cfg.isSoloWall && ball.x + ball.radius > canvas.width) {
            p1Goals++;
            p1.energy = Math.min(100, p1.energy + 35);
            screenShake = 8;
            spawnParticles(canvas.width - 24, ball.y, '#22d3ee', 28);
            spawnShockwave(canvas.width - 24, ball.y, '#22d3ee');

            if (cfg.is2P) {
              sfx.scorePoint();
              addFloatingText(canvas.width / 2 - 80, canvas.height / 2, 'PLAYER 1 SCORES!', '#22d3ee');
              updateHUD();
              if (p1Goals >= 7 && p1Goals - p2Goals >= 2) {
                draw();
                sfx.winMatch();
                triggerGameOver('PLAYER 1 WINS!');
                return;
              }
            } else {
              const rallyBonus = Math.min(rallyCount, 12) * 12;
              const goalPts = Math.round((100 + rallyBonus) * cfg.scoreMultiplier);
              score += goalPts;
              addFloatingText(canvas.width - 210, canvas.height / 2, `+${goalPts} GOAL!`, '#38bdf8');

              if (p1Goals >= 7) {
                const setBonus = Math.round(600 * cfg.scoreMultiplier);
                score += setBonus;
                p1Goals = 0;
                p2Goals = 0;
                sfx.winMatch();
                addFloatingText(canvas.width / 2 - 105, canvas.height / 2 - 42, `SET WON! +${setBonus}`, '#facc15');
              } else {
                sfx.scorePoint();
              }
              updateHUD();
            }
            resetBall(-1);
          }
        }

        // Update Particles, Shockwaves & Floating Texts
        particles.forEach((p) => {
          p.x += p.dx;
          p.y += p.dy;
          p.life -= p.decay;
        });
        particles = particles.filter((p) => p.life > 0);

        shockwaves.forEach((sw) => {
          sw.radius += (sw.maxRadius - sw.radius) * 0.16;
          sw.life -= 0.045;
        });
        shockwaves = shockwaves.filter((sw) => sw.life > 0);

        floatingTexts.forEach((ft) => {
          ft.y -= 0.95;
          ft.life -= 0.022;
        });
        floatingTexts = floatingTexts.filter((ft) => ft.life > 0);

        draw();
        animationId = requestAnimationFrame(update);
      }

      function drawPaddle(paddle, isLeft) {
        const isSmashReady = paddle.energy >= 100;
        const isSwinging = paddle.smashWindow > 0;
        const mainColor = isSwinging ? '#facc15' : paddle.color;
        const glowColor = isSwinging ? 'rgba(250, 204, 21, 0.95)' : paddle.glow;

        // Smash Swing Aura Arc
        if (isSwinging) {
          ctx.save();
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.75)';
          ctx.lineWidth = 4;
          ctx.beginPath();
          const cx = paddle.x + paddle.width / 2;
          const cy = paddle.y + paddle.height / 2;
          ctx.arc(cx, cy, paddle.height * 0.62, isLeft ? -Math.PI * 0.45 : Math.PI * 0.55, isLeft ? Math.PI * 0.45 : Math.PI * 1.45);
          ctx.stroke();
          ctx.restore();
        }

        // Paddle Body
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(paddle.x, paddle.y, paddle.width, paddle.height, 7);
        ctx.fillStyle = mainColor;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = isSmashReady || isSwinging ? 22 : 14;
        ctx.fill();
        ctx.restore();

        // Integrated Smash Energy Meter inside Paddle
        const meterH = Math.max(4, (paddle.height - 14) * (paddle.energy / 100));
        const meterY = paddle.y + paddle.height - 7 - meterH;
        ctx.save();
        ctx.fillStyle = isSmashReady ? '#facc15' : 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.roundRect(paddle.x + 5, meterY, paddle.width - 10, meterH, 3);
        ctx.fill();
        ctx.restore();
      }

      function draw() {
        const cfg = MODES[currentModeKey];
        ctx.save();

        if (screenShake > 0) {
          const sx = (Math.random() - 0.5) * screenShake;
          const sy = (Math.random() - 0.5) * screenShake;
          ctx.translate(sx, sy);
        }

        // Arena Floor
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Animated Cyber Grid
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
        ctx.lineWidth = 1;
        for (let x = bgGridOffset; x < canvas.width; x += 45) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 45) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        // Center Net
        ctx.save();
        ctx.setLineDash([12, 12]);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, 16);
        ctx.lineTo(canvas.width / 2, canvas.height - 16);
        ctx.stroke();
        ctx.restore();

        // Center Score Watermark
        ctx.save();
        ctx.font = '900 82px system-ui, sans-serif';
        ctx.textAlign = 'center';
        if (cfg.isSoloWall) {
          ctx.fillStyle = 'rgba(168, 85, 247, 0.1)';
          ctx.fillText(`${rallyCount}`, canvas.width / 2, canvas.height / 2 + 28);
        } else {
          ctx.fillStyle = 'rgba(34, 211, 238, 0.08)';
          ctx.fillText(p1Goals, canvas.width / 2 - 105, canvas.height / 2 + 28);
          ctx.fillStyle = 'rgba(251, 113, 133, 0.08)';
          ctx.fillText(p2Goals, canvas.width / 2 + 105, canvas.height / 2 + 28);
        }
        ctx.restore();

        // Active Arena Event Visuals
        if (activeArenaEvent) {
          const evY = activeArenaEvent.y;
          ctx.save();
          if (activeArenaEvent.type === 'BUMPER') {
            ctx.beginPath();
            ctx.arc(canvas.width / 2, evY, activeArenaEvent.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
            ctx.strokeStyle = '#c084fc';
            ctx.lineWidth = 3;
            ctx.shadowColor = '#a855f7';
            ctx.shadowBlur = 18;
            ctx.fill();
            ctx.stroke();
          } else if (activeArenaEvent.type === 'SPEED_GATE') {
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 4;
            ctx.shadowColor = '#facc15';
            ctx.shadowBlur = 16;
            ctx.strokeRect(canvas.width / 2 - 10, evY - 55, 20, 110);
          } else if (activeArenaEvent.type === 'GRAVITY') {
            const grad = ctx.createRadialGradient(canvas.width / 2, evY, 6, canvas.width / 2, evY, 75);
            grad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
            grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(canvas.width / 2, evY, 75, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Shockwaves
        shockwaves.forEach((sw) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, sw.life);
          ctx.strokeStyle = sw.color;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        });

        // Ball Motion Trail
        ball.trail.forEach((pt, idx) => {
          const ratio = (idx + 1) / ball.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ball.radius * ratio * (pt.smashed ? 1.15 : 0.88), 0, Math.PI * 2);
          if (pt.smashed) {
            ctx.fillStyle = `rgba(250, 204, 21, ${ratio * 0.42})`;
          } else if (Math.abs(pt.spin) > 0.35) {
            ctx.fillStyle = `rgba(192, 132, 252, ${ratio * 0.34})`;
          } else {
            ctx.fillStyle = `rgba(56, 189, 248, ${ratio * 0.28})`;
          }
          ctx.fill();
        });

        // Paddles
        drawPaddle(p1, true);
        if (cfg.isSoloWall) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(canvas.width - 26, 12, 11, canvas.height - 24, 5);
          ctx.fillStyle = '#a855f7';
          ctx.shadowColor = 'rgba(168, 85, 247, 0.85)';
          ctx.shadowBlur = 18;
          ctx.fill();
          ctx.restore();
        } else {
          drawPaddle(p2, false);
        }

        // Energy Ball
        ctx.save();
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.isSmashed ? ball.radius + 2 : ball.radius, 0, Math.PI * 2);
        ctx.fillStyle = ball.isSmashed ? '#fef08a' : '#ffffff';
        ctx.shadowColor = ball.isSmashed ? '#facc15' : Math.abs(ball.spin) > 0.35 ? '#c084fc' : '#38bdf8';
        ctx.shadowBlur = ball.isSmashed ? 22 : 14;
        ctx.fill();
        ctx.restore();

        // Serve Countdown Ring
        if (serveTimer > 0 && gameState === 'PLAYING') {
          ctx.save();
          ctx.beginPath();
          ctx.arc(ball.x, ball.y, ball.radius + serveTimer * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(34, 211, 238, ${serveTimer / 38})`;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }

        // Particles
        particles.forEach((p) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // Floating Texts
        floatingTexts.forEach((ft) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, ft.life);
          ctx.font = '800 15px system-ui, sans-serif';
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
          ctx.restore();
        });

        ctx.restore();
      }

      // --- INPUT LISTENERS ---
      const handleKeyDown = (e) => {
        if (e.code === 'KeyW') keys.w = true;
        if (e.code === 'KeyS') keys.s = true;
        if (e.code === 'ArrowUp') keys.up = true;
        if (e.code === 'ArrowDown') keys.down = true;

        // In 1P mode, allow ArrowUp/ArrowDown to move P1 too
        if (!MODES[currentModeKey].is2P) {
          if (e.code === 'ArrowUp') keys.w = true;
          if (e.code === 'ArrowDown') keys.s = true;
        }

        // P1 Special Moves
        if (e.code === 'Space' || e.code === 'KeyE') {
          triggerSmash(p1);
        }
        if (e.code === 'KeyD') {
          triggerLunge(p1);
        }

        // P2 Special Moves (2P Mode)
        if (MODES[currentModeKey].is2P) {
          if (e.code === 'Enter' || e.code === 'ShiftRight' || e.code === 'Slash') {
            triggerSmash(p2);
          }
          if (e.code === 'ArrowLeft') {
            triggerLunge(p2);
          }
        }

        if (e.code === 'Escape' && gameState === 'PLAYING') {
          returnToMenu();
        }

        if (e.code === 'KeyM') {
          isMuted = !isMuted;
          muteBtn.innerText = isMuted ? 'SFX: OFF' : 'SFX: ON';
          muteBtn.style.opacity = isMuted ? '0.65' : '1';
        }

        if (e.code === 'KeyR' && gameState !== 'LOADING') {
          startGame();
        }

        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
      };

      const handleKeyUp = (e) => {
        if (e.code === 'KeyW') keys.w = false;
        if (e.code === 'KeyS') keys.s = false;
        if (e.code === 'ArrowUp') {
          keys.up = false;
          if (!MODES[currentModeKey].is2P) keys.w = false;
        }
        if (e.code === 'ArrowDown') {
          keys.down = false;
          if (!MODES[currentModeKey].is2P) keys.s = false;
        }
      };

      const movePaddleToClientY = (clientY) => {
        if (gameState !== 'PLAYING' || MODES[currentModeKey].is2P) return;
        const rect = canvas.getBoundingClientRect();
        if (rect.height <= 0) return;
        const relY = ((clientY - rect.top) / rect.height) * canvas.height;
        const nextY = Math.max(8, Math.min(canvas.height - p1.height - 8, relY - p1.height / 2));
        p1.vy = nextY - p1.y;
        p1.y = nextY;
      };

      const handleMouseMove = (e) => movePaddleToClientY(e.clientY);
      const handleMouseDown = () => {
        if (gameState === 'PLAYING' && !MODES[currentModeKey].is2P) {
          triggerSmash(p1);
        }
      };
      const handleTouchMove = (e) => {
        if (e.touches && e.touches.length > 0) {
          movePaddleToClientY(e.touches[0].clientY);
          e.preventDefault();
        }
      };

      const handleBeforeUnload = () => {
        savePlaytime();
      };

      document.addEventListener('keydown', handleKeyDown, { passive: false });
      document.addEventListener('keyup', handleKeyUp);
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mousedown', handleMouseDown);
      canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('beforeunload', handleBeforeUnload);

      menuBtn.addEventListener('click', () => {
        if (gameState !== 'LOADING') returnToMenu();
      });

      muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.innerText = isMuted ? 'SFX: OFF' : 'SFX: ON';
        muteBtn.style.opacity = isMuted ? '0.65' : '1';
        if (!isMuted) sfx.uiClick();
      });

      startBtn.addEventListener('click', () => {
        sfx.uiClick();
        startGame();
      });

      restartBtn.addEventListener('click', () => {
        sfx.uiClick();
        if (gameState !== 'LOADING') startGame();
      });

      fullscreenBtn.addEventListener('click', () => {
        sfx.uiClick();
        if (!document.fullscreenElement) {
          container.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });

      // --- BOOT SEQUENCE & LOADING BAR ---
      syncModeUI();
      updateHUD();
      resizeCanvas();
      draw();

      let loadProgress = 0;
      const loadStages = [
        'Initializing Magnus Spin Physics...',
        'Calibrating 1P & 2P Controls...',
        'Charging Power Smash Capacitors...',
        'Cyber Arena Online!'
      ];

      loadingInterval = setInterval(() => {
        loadProgress += 12;
        if (loadProgress > 100) loadProgress = 100;

        const bar = document.getElementById('np-load-bar');
        const status = document.getElementById('np-load-status');
        if (bar) bar.style.width = `${loadProgress}%`;
        if (status) {
          const stageIdx = Math.min(
            loadStages.length - 1,
            Math.floor((loadProgress / 100) * loadStages.length)
          );
          status.innerText = `${loadStages[stageIdx]} ${loadProgress}%`;
        }

        if (loadProgress >= 100) {
          clearInterval(loadingInterval);
          loadingInterval = null;
          setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
              loadingScreen.style.display = 'none';
              gameState = 'MENU';
              overlay.style.display = 'flex';
            }, 320);
          }, 180);
        }
      }, 65);

      // --- CLEANUP FUNCTION ---
      return () => {
        savePlaytime();
        if (loadingInterval) clearInterval(loadingInterval);
        if (playtimeInterval) clearInterval(playtimeInterval);
        if (animationId) cancelAnimationFrame(animationId);
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mousedown', handleMouseDown);
        canvas.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('resize', resizeCanvas);
        document.removeEventListener('fullscreenchange', resizeCanvas);
        window.removeEventListener('beforeunload', handleBeforeUnload);
        if (resizeObserver) resizeObserver.disconnect();
        if (audioCtx && audioCtx.state !== 'closed') {
          audioCtx.close().catch(() => {});
        }
        container.innerHTML = '';
      };
    }
  });
})();
