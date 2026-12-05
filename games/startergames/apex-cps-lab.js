(function () {
  function createGameIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep obsidian & cyber-teal radial backdrop
    const bg = ctx.createRadialGradient(256, 256, 20, 256, 256, 360);
    bg.addColorStop(0, '#0f2936');
    bg.addColorStop(0.55, '#07131a');
    bg.addColorStop(1, '#020609');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Concentric shockwave rings
    ctx.lineWidth = 3;
    [195, 155, 115].forEach((r, idx) => {
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.15 + idx * 0.14})`;
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Precision speedometer arc
    ctx.save();
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.arc(256, 256, 175, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    const arcGrad = ctx.createLinearGradient(80, 360, 430, 120);
    arcGrad.addColorStop(0, '#22d3ee');
    arcGrad.addColorStop(0.5, '#a855f7');
    arcGrad.addColorStop(1, '#f43f5e');
    ctx.strokeStyle = arcGrad;
    ctx.shadowColor = '#22d3ee';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(256, 256, 175, Math.PI * 0.78, Math.PI * 1.92);
    ctx.stroke();
    ctx.restore();

    // Stylized geometric lightning / cursor emblem in center
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 28;
    const boltGrad = ctx.createLinearGradient(200, 140, 310, 370);
    boltGrad.addColorStop(0, '#ffffff');
    boltGrad.addColorStop(0.5, '#67e8f9');
    boltGrad.addColorStop(1, '#06b6d4');
    ctx.fillStyle = boltGrad;

    ctx.beginPath();
    ctx.moveTo(276, 134);
    ctx.lineTo(196, 266);
    ctx.lineTo(252, 266);
    ctx.lineTo(232, 378);
    ctx.lineTo(320, 240);
    ctx.lineTo(262, 240);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Crisp outer border
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 488, 488);

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'apex-cps-lab',
    title: 'Apex CPS Lab',
    description: 'Precision click-speed & spacebar reflex benchmark with live rolling CPS telemetry, custom test durations, and animal spirit-tier ranking.',
    category: 'Arcade',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #082f49 0%, #311042 52%, #090d16 100%)',
    controls: [
      'Left Click (inside Reactor Pad) — Register Click',
      'Spacebar — Register Key Press (Anti-Hold Verified)',
      '1s / 5s / 10s / 15s / 30s / Custom — Select Duration',
      'R Key — Reset / Run Again',
      'M Key — Toggle Sound Effects'
    ],
    start: function (container) {
      const GAME_ID = 'apex-cps-lab';
      const HS_KEY = GAME_ID + '_highscore'; // Stores best CPS * 100 as integer
      const PT_KEY = GAME_ID + '_playtime';

      let bestCpsScaled = parseInt(localStorage.getItem(HS_KEY) || '0', 10) || 0;
      let totalPlaytime = parseFloat(localStorage.getItem(PT_KEY) || '0') || 0;

      // Animal Spirit Tiers ordered from lowest to highest CPS
      const ANIMAL_TIERS = [
        {
          minCps: 0,
          name: 'Sleepy Sloth',
          emoji: '🦥',
          badge: 'TIER I • CHILL',
          color: '#94a3b8',
          glow: 'rgba(148, 163, 184, 0.35)',
          desc: 'Taking life one slow, peaceful branch at a time. Warm up those fingers and try again!'
        },
        {
          minCps: 3.5,
          name: 'Garden Turtle',
          emoji: '🐢',
          badge: 'TIER II • STEADY',
          color: '#34d399',
          glow: 'rgba(52, 211, 153, 0.35)',
          desc: 'Calm, deliberate, and unhurried. Consistent rhythm, plenty of room to accelerate.'
        },
        {
          minCps: 5.5,
          name: 'Swift Rabbit',
          emoji: '🐇',
          badge: 'TIER III • AGILE',
          color: '#38bdf8',
          glow: 'rgba(56, 189, 248, 0.4)',
          desc: 'Quick reflexes and snappy finger taps! Above average everyday clicking speed.'
        },
        {
          minCps: 7.5,
          name: 'Hunting Wolf',
          emoji: '🐺',
          badge: 'TIER IV • SHARP',
          color: '#818cf8',
          glow: 'rgba(129, 140, 248, 0.45)',
          desc: 'Focused, relentless, and locked in. Strong jitter-free cadence across the timer.'
        },
        {
          minCps: 9.5,
          name: 'Sprint Cheetah',
          emoji: '🐆',
          badge: 'TIER V • BLAZING',
          color: '#facc15',
          glow: 'rgba(250, 204, 21, 0.48)',
          desc: 'Explosive burst speed! Your fingers move faster than most competitive players.'
        },
        {
          minCps: 12.0,
          name: 'Peregrine Falcon',
          emoji: '🦅',
          badge: 'TIER VI • SUPERSONIC',
          color: '#fb923c',
          glow: 'rgba(251, 146, 60, 0.52)',
          desc: 'Dive-bombing the click pad at astonishing velocity. Elite-grade click mastery.'
        },
        {
          minCps: 15.0,
          name: 'Mantis Shrimp',
          emoji: '🦐',
          badge: 'TIER VII • HYPER-SONIC',
          color: '#f43f5e',
          glow: 'rgba(244, 63, 94, 0.6)',
          desc: 'Shockwave-inducing kinetic strikes! Superhuman butterfly/drag-click territory.'
        }
      ];

      function getAnimalForCps(cps) {
        let chosen = ANIMAL_TIERS[0];
        for (let i = 0; i < ANIMAL_TIERS.length; i++) {
          if (cps >= ANIMAL_TIERS[i].minCps) {
            chosen = ANIMAL_TIERS[i];
          }
        }
        return chosen;
      }

      // Lightweight Web Audio API tactile click & finish synth
      let audioCtx = null;
      let isMuted = false;

      function ensureAudio() {
        if (isMuted) return;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function playClickTick(currentCps) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        const freq = Math.min(1150, 320 + currentCps * 38);
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + 0.035);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      }

      function playFinishChord(isNewRecord) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const notes = isNewRecord ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
        notes.forEach((f, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          const t0 = now + idx * 0.07;
          osc.frequency.setValueAtTime(f, t0);
          gain.gain.setValueAtTime(0.001, t0);
          gain.gain.linearRampToValueAtTime(0.11, t0 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.44);
        });
      }

      function formatPlaytime(sec) {
        const s = Math.floor(sec);
        const m = Math.floor(s / 60);
        const rem = s % 60;
        return String(m).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
      }

      // Build Sleek, Clean Glassmorphic UI inside container
      container.innerHTML = '';
      container.style.position = 'relative';
      container.style.overflow = 'hidden';
      container.style.background = 'radial-gradient(circle at 20% 15%, #0c1e2e 0%, #060b14 55%, #03050a 100%)';
      container.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      container.style.color = '#f8fafc';
      container.style.userSelect = 'none';

      const styleEl = document.createElement('style');
      styleEl.textContent = `
        @keyframes cpsRippleExpand {
          0% { transform: translate(-50%, -50%) scale(0.15); opacity: 0.85; }
          100% { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
        }
        @keyframes cpsPopIn {
          0% { opacity: 0; transform: scale(0.92) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .cps-pill-btn {
          background: rgba(15, 23, 42, 0.72);
          border: 1px solid rgba(148, 163, 184, 0.22);
          color: #cbd5e1;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.16s ease;
          backdrop-filter: blur(8px);
        }
        .cps-pill-btn:hover {
          border-color: #38bdf8;
          color: #ffffff;
          background: rgba(56, 189, 248, 0.14);
        }
        .cps-pill-btn.active {
          background: linear-gradient(135deg, #0284c7 0%, #7c3aed 100%);
          border-color: #7dd3fc;
          color: #ffffff;
          box-shadow: 0 0 16px rgba(56, 189, 248, 0.45);
        }
        .cps-stat-card {
          background: rgba(15, 23, 42, 0.62);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 14px;
          padding: 10px 14px;
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .cps-ripple {
          position: absolute;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          border: 2px solid rgba(56, 189, 248, 0.85);
          background: radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, transparent 70%);
          pointer-events: none;
          animation: cpsRippleExpand 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `;
      container.appendChild(styleEl);

      // Main Layout Shell
      const root = document.createElement('div');
      root.style.cssText = `
        position: absolute; inset: 0;
        display: flex; flex-direction: column; justify-content: space-between;
        padding: 14px 18px; gap: 12px; box-sizing: border-box;
      `;

      root.innerHTML = `
        <!-- Top Header & Controls -->
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; z-index:10;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:10px; height:10px; border-radius:50%; background:#22d3ee; box-shadow:0 0 12px #22d3ee;"></div>
            <span style="font-weight:800; font-size:15px; letter-spacing:1.2px; color:#f1f5f9;">APEX CPS LAB</span>
            <span id="cps-badge-mode" style="font-size:11px; padding:3px 9px; border-radius:999px; background:rgba(34,211,238,0.12); border:1px solid rgba(34,211,238,0.3); color:#67e8f9; font-weight:600;">MOUSE + SPACEBAR</span>
          </div>

          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <div style="font-size:12px; color:#94a3b8; margin-right:6px;">
              BEST: <strong id="cps-best-val" style="color:#38bdf8;">${(bestCpsScaled / 100).toFixed(2)}</strong> CPS
              &nbsp;•&nbsp;
              TIME: <strong id="cps-playtime-val" style="color:#cbd5e1;">${formatPlaytime(totalPlaytime)}</strong>
            </div>
            <button id="cps-btn-help" class="cps-pill-btn">HOW TO PLAY</button>
            <button id="cps-btn-mute" class="cps-pill-btn">SOUND: ON</button>
            <button id="cps-btn-reset" class="cps-pill-btn">RESET [R]</button>
            <button id="cps-btn-fs" class="cps-pill-btn">FULLSCREEN</button>
          </div>
        </div>

        <!-- Duration Selector Bar -->
        <div style="display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:7px; z-index:10;">
          <span style="font-size:11px; font-weight:700; letter-spacing:1px; color:#64748b; margin-right:4px;">DURATION:</span>
          <button class="cps-pill-btn cps-dur-btn" data-sec="1">1s</button>
          <button class="cps-pill-btn cps-dur-btn active" data-sec="5">5s</button>
          <button class="cps-pill-btn cps-dur-btn" data-sec="10">10s</button>
          <button class="cps-pill-btn cps-dur-btn" data-sec="15">15s</button>
          <button class="cps-pill-btn cps-dur-btn" data-sec="30">30s</button>
          <div style="display:flex; align-items:center; gap:4px; background:rgba(15,23,42,0.72); border:1px solid rgba(148,163,184,0.22); border-radius:999px; padding:2px 8px;">
            <input id="cps-custom-sec" type="number" min="1" max="120" value="5" aria-label="Custom seconds"
              style="width:42px; background:transparent; border:none; color:#f8fafc; font-size:12px; font-weight:700; text-align:center; outline:none;" />
            <span style="font-size:11px; color:#94a3b8;">sec</span>
            <button id="cps-btn-set-custom" class="cps-pill-btn" style="padding:3px 9px; font-size:11px;">SET</button>
          </div>
        </div>

        <!-- Live Telemetry Strip -->
        <div style="display:grid; grid-template-columns: repeat(4, minmax(110px, 1fr)); gap:10px; max-width:760px; width:100%; margin:0 auto; z-index:10;">
          <div class="cps-stat-card">
            <span style="font-size:10px; font-weight:700; letter-spacing:1px; color:#94a3b8;">FORMULA CPS</span>
            <span id="cps-live-rate" style="font-size:22px; font-weight:800; color:#38bdf8;">0.00</span>
          </div>
          <div class="cps-stat-card">
            <span style="font-size:10px; font-weight:700; letter-spacing:1px; color:#94a3b8;">TOTAL INPUTS</span>
            <span id="cps-total-clicks" style="font-size:22px; font-weight:800; color:#f8fafc;">0</span>
          </div>
          <div class="cps-stat-card">
            <span style="font-size:10px; font-weight:700; letter-spacing:1px; color:#94a3b8;">TIME LEFT</span>
            <span id="cps-time-left" style="font-size:22px; font-weight:800; color:#a855f7;">5.00s</span>
          </div>
          <div class="cps-stat-card">
            <span style="font-size:10px; font-weight:700; letter-spacing:1px; color:#94a3b8;">LIVE ANIMAL</span>
            <span id="cps-live-animal" style="font-size:15px; font-weight:800; color:#34d399; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">READY</span>
          </div>
        </div>

        <!-- Interactive Kinetic Click / Spacebar Pad + Live Waveform Canvas -->
        <div id="cps-pad" style="
          position: relative; flex: 1; min-height: 210px; max-width: 760px; width: 100%; margin: 0 auto;
          border-radius: 22px;
          background: radial-gradient(circle at center, rgba(14, 116, 144, 0.22) 0%, rgba(15, 23, 42, 0.78) 100%);
          border: 2px solid rgba(56, 189, 248, 0.35);
          box-shadow: inset 0 0 40px rgba(6, 182, 212, 0.12), 0 12px 35px rgba(0, 0, 0, 0.45);
          display: flex; flex-direction: column; justify-content: center; align-items: center;
          cursor: pointer; overflow: hidden; transition: transform 0.05s ease, border-color 0.15s ease;
        ">
          <!-- Background Real-Time CPS Sparkline Graph -->
          <canvas id="cps-graph-canvas" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none; opacity:0.65;"></canvas>

          <!-- Center Prompt -->
          <div id="cps-pad-content" style="position:relative; z-index:5; text-align:center; pointer-events:none; padding:16px;">
            <div id="cps-pad-icon" style="font-size:44px; margin-bottom:6px; filter:drop-shadow(0 0 16px rgba(56,189,248,0.5));">⚡</div>
            <div id="cps-pad-title" style="font-size:clamp(20px, 3vw, 28px); font-weight:800; letter-spacing:1px; color:#ffffff;">
              CLICK HERE OR PRESS SPACE TO START
            </div>
            <div id="cps-pad-sub" style="font-size:13px; color:#94a3b8; margin-top:6px;">
              Timer starts on your very first click or spacebar press • Formula: <code>CPS = N / Δt</code>
            </div>
          </div>

          <!-- Progress Bar at Bottom of Pad -->
          <div style="position:absolute; bottom:0; left:0; right:0; height:6px; background:rgba(15,23,42,0.9);">
            <div id="cps-progress-fill" style="width:100%; height:100%; background:linear-gradient(90deg, #22d3ee, #a855f7, #f43f5e); transition:width 0.04s linear;"></div>
          </div>
        </div>

        <!-- Bottom Formula & Input Breakdown Strip -->
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; max-width:760px; width:100%; margin:0 auto; font-size:12px; color:#64748b; gap:8px;">
          <div>
            FORMULA: <span style="color:#94a3b8;">CPS = Total Valid Inputs ÷ Exact Elapsed Seconds</span>
          </div>
          <div id="cps-input-split" style="color:#94a3b8;">
            Mouse: 0 &nbsp;|&nbsp; Spacebar: 0 &nbsp;|&nbsp; Peak Instant CPS: 0.00
          </div>
        </div>
      `;
      container.appendChild(root);

      // Animal Spirit Result Modal Overlay
      const resultOverlay = document.createElement('div');
      resultOverlay.style.cssText = `
        position: absolute; inset: 0;
        background: rgba(2, 6, 14, 0.86);
        backdrop-filter: blur(12px);
        display: none; justify-content: center; align-items: center;
        padding: 20px; z-index: 30;
      `;
      resultOverlay.innerHTML = `
        <div id="cps-result-card" style="
          max-width: 480px; width: 100%;
          background: linear-gradient(160deg, rgba(15, 23, 42, 0.96) 0%, rgba(9, 13, 24, 0.98) 100%);
          border: 2px solid #38bdf8;
          border-radius: 24px;
          padding: 26px 28px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.75);
          animation: cpsPopIn 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        ">
          <div id="cps-res-record" style="display:none; font-size:11px; font-weight:800; letter-spacing:1.5px; color:#facc15; background:rgba(250,204,21,0.14); border:1px solid rgba(250,204,21,0.4); border-radius:999px; padding:4px 12px; width:fit-content; margin:0 auto 10px auto;">
            ★ NEW PERSONAL RECORD ★
          </div>
          <div id="cps-res-badge" style="font-size:11px; font-weight:800; letter-spacing:2px; color:#38bdf8; margin-bottom:6px;">TIER</div>
          <div id="cps-res-emoji" style="font-size:68px; line-height:1.1; margin:4px 0;">🐆</div>
          <h2 id="cps-res-animal" style="font-size:28px; font-weight:900; margin:4px 0 6px 0; color:#ffffff;">SPRINT CHEETAH</h2>
          <p id="cps-res-desc" style="font-size:13px; color:#cbd5e1; margin:0 0 18px 0; line-height:1.5;"></p>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-bottom:18px;">
            <div style="background:rgba(30,41,59,0.55); border-radius:12px; padding:10px 8px;">
              <div style="font-size:10px; color:#94a3b8; font-weight:700;">FINAL CPS</div>
              <div id="cps-res-cps" style="font-size:21px; font-weight:900; color:#38bdf8;">0.00</div>
            </div>
            <div style="background:rgba(30,41,59,0.55); border-radius:12px; padding:10px 8px;">
              <div style="font-size:10px; color:#94a3b8; font-weight:700;">TOTAL CLICKS</div>
              <div id="cps-res-clicks" style="font-size:21px; font-weight:900; color:#f8fafc;">0</div>
            </div>
            <div style="background:rgba(30,41,59,0.55); border-radius:12px; padding:10px 8px;">
              <div style="font-size:10px; color:#94a3b8; font-weight:700;">PEAK BURST</div>
              <div id="cps-res-peak" style="font-size:21px; font-weight:900; color:#f43f5e;">0.00</div>
            </div>
          </div>

          <div id="cps-res-formula" style="font-size:12px; color:#94a3b8; background:rgba(2,6,23,0.6); border-radius:10px; padding:8px 12px; margin-bottom:18px;">
            Formula Calculation: 0 clicks ÷ 5.00s = 0.00 CPS
          </div>

          <div style="display:flex; gap:10px; justify-content:center;">
            <button id="cps-res-again" class="cps-pill-btn active" style="padding:10px 22px; font-size:13px;">TEST AGAIN [R]</button>
            <button id="cps-res-close" class="cps-pill-btn" style="padding:10px 18px; font-size:13px;">VIEW GRAPH</button>
          </div>
        </div>
      `;
      container.appendChild(resultOverlay);

      // How to Play / Animal Tier Guide Overlay
      const helpOverlay = document.createElement('div');
      helpOverlay.style.cssText = `
        position: absolute; inset: 0;
        background: rgba(2, 6, 14, 0.88);
        backdrop-filter: blur(12px);
        display: none; justify-content: center; align-items: center;
        padding: 20px; z-index: 35;
      `;
      const tierRowsHtml = ANIMAL_TIERS.map(
        (t) => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; border-radius:8px; background:rgba(30,41,59,0.45); font-size:12px;">
            <span><strong style="font-size:15px;">${t.emoji}</strong> &nbsp;<strong style="color:${t.color};">${t.name}</strong></span>
            <span style="color:#94a3b8; font-weight:700;">${t.minCps.toFixed(1)}+ CPS</span>
          </div>
        `
      ).join('');
      helpOverlay.innerHTML = `
        <div style="max-width:480px; width:100%; background:#0f172a; border:1px solid rgba(56,189,248,0.4); border-radius:20px; padding:22px 24px; color:#e2e8f0;">
          <h3 style="margin:0 0 8px 0; font-size:20px; color:#38bdf8;">HOW TO PLAY & ANIMAL TIERS</h3>
          <p style="font-size:12px; color:#94a3b8; margin:0 0 12px 0; line-height:1.5;">
            Choose any test duration (1s to 120s), then <b>Left Click</b> inside the reactor pad or tap <b>Spacebar</b> as fast as possible.
            Your exact speed is calculated using <code>CPS = Total Inputs ÷ Exact Elapsed Time</code> (holding Spacebar does not auto-repeat).
          </p>
          <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
            ${tierRowsHtml}
          </div>
          <button id="cps-help-close" class="cps-pill-btn active" style="width:100%; padding:10px;">GOT IT</button>
        </div>
      `;
      container.appendChild(helpOverlay);

      // Game State Variables
      let selectedDuration = 5.0; // seconds
      let state = 'idle'; // 'idle' | 'running' | 'finished'
      let startTimeMs = 0;
      let endTimeMs = 0;
      let totalInputs = 0;
      let mouseInputs = 0;
      let spaceInputs = 0;
      let peakRollingCps = 0;
      let clickTimestamps = []; // exact ms timestamps of each input
      let cpsHistory = []; // sampled points for sparkline chart
      let spaceHeld = false;
      let animFrameId = null;
      let lastFrameMs = 0;
      let resultTimeoutId = null;

      // DOM References
      const padEl = container.querySelector('#cps-pad');
      const padIconEl = container.querySelector('#cps-pad-icon');
      const padTitleEl = container.querySelector('#cps-pad-title');
      const padSubEl = container.querySelector('#cps-pad-sub');
      const progressFillEl = container.querySelector('#cps-progress-fill');
      const liveRateEl = container.querySelector('#cps-live-rate');
      const totalClicksEl = container.querySelector('#cps-total-clicks');
      const timeLeftEl = container.querySelector('#cps-time-left');
      const liveAnimalEl = container.querySelector('#cps-live-animal');
      const inputSplitEl = container.querySelector('#cps-input-split');
      const bestValEl = container.querySelector('#cps-best-val');
      const playtimeValEl = container.querySelector('#cps-playtime-val');
      const graphCanvas = container.querySelector('#cps-graph-canvas');
      const graphCtx = graphCanvas.getContext('2d');

      function saveStats() {
        localStorage.setItem(HS_KEY, String(bestCpsScaled));
        localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytime)));
      }

      // Exact CPS calculation formula:
      // During active run: uses exact elapsed time clamped to at least 0.15s on the very first instant so it never divides by zero
      // At finish: uses exact selectedDuration
      function computeExactCps(nowMs) {
        if (totalInputs === 0 || state === 'idle') return 0;
        if (state === 'finished') {
          return totalInputs / selectedDuration;
        }
        const elapsedSec = Math.max(0.15, Math.min(selectedDuration, (nowMs - startTimeMs) / 1000));
        return totalInputs / elapsedSec;
      }

      // Rolling 1-second window peak CPS
      function computeRolling1sCps(nowMs) {
        const cutoff = nowMs - 1000;
        let count = 0;
        for (let i = clickTimestamps.length - 1; i >= 0; i--) {
          if (clickTimestamps[i] >= cutoff) count++;
          else break;
        }
        return count;
      }

      function spawnRipple(clientX, clientY) {
        const rect = padEl.getBoundingClientRect();
        const x = clientX !== null ? clientX - rect.left : rect.width * (0.3 + Math.random() * 0.4);
        const y = clientY !== null ? clientY - rect.top : rect.height * (0.3 + Math.random() * 0.4);
        const rip = document.createElement('div');
        rip.className = 'cps-ripple';
        rip.style.left = x + 'px';
        rip.style.top = y + 'px';
        padEl.appendChild(rip);
        setTimeout(() => rip.remove(), 500);
      }

      function resetSession(newDuration) {
        if (resultTimeoutId) {
          clearTimeout(resultTimeoutId);
          resultTimeoutId = null;
        }
        if (typeof newDuration === 'number' && newDuration >= 1 && newDuration <= 120) {
          selectedDuration = newDuration;
        }
        state = 'idle';
        startTimeMs = 0;
        endTimeMs = 0;
        totalInputs = 0;
        mouseInputs = 0;
        spaceInputs = 0;
        peakRollingCps = 0;
        clickTimestamps = [];
        cpsHistory = [];

        resultOverlay.style.display = 'none';
        liveRateEl.textContent = '0.00';
        totalClicksEl.textContent = '0';
        timeLeftEl.textContent = selectedDuration.toFixed(2) + 's';
        liveAnimalEl.textContent = 'READY';
        liveAnimalEl.style.color = '#34d399';
        progressFillEl.style.width = '100%';
        inputSplitEl.textContent = 'Mouse: 0  |  Spacebar: 0  |  Peak Instant CPS: 0.00';

        padEl.style.borderColor = 'rgba(56, 189, 248, 0.35)';
        padIconEl.textContent = '⚡';
        padTitleEl.textContent = 'CLICK HERE OR PRESS SPACE TO START';
        padSubEl.innerHTML = `Duration set to <b>${selectedDuration}s</b> • Formula: <code>CPS = Total Inputs ÷ ${selectedDuration}s</code>`;
        drawSparkline();
      }

      function finishSession() {
        if (state !== 'running') return;
        state = 'finished';
        const finalCps = totalInputs / selectedDuration;
        const animal = getAnimalForCps(finalCps);
        const scaled = Math.round(finalCps * 100);
        let isNewRecord = false;
        if (scaled > bestCpsScaled) {
          bestCpsScaled = scaled;
          isNewRecord = true;
        }
        saveStats();
        bestValEl.textContent = (bestCpsScaled / 100).toFixed(2);

        liveRateEl.textContent = finalCps.toFixed(2);
        timeLeftEl.textContent = '0.00s';
        progressFillEl.style.width = '0%';
        liveAnimalEl.textContent = animal.emoji + ' ' + animal.name.toUpperCase();
        liveAnimalEl.style.color = animal.color;

        padEl.style.borderColor = animal.color;
        padIconEl.textContent = animal.emoji;
        padTitleEl.textContent = `${finalCps.toFixed(2)} CPS — ${animal.name.toUpperCase()}`;
        padSubEl.textContent = 'Session complete! Press [R] or Reset to run again.';

        playFinishChord(isNewRecord);

        // Populate & show Animal Result Card after brief anti-accidental-click buffer (320ms)
        resultTimeoutId = setTimeout(() => {
          const card = container.querySelector('#cps-result-card');
          card.style.borderColor = animal.color;
          card.style.boxShadow = `0 20px 60px ${animal.glow}`;

          container.querySelector('#cps-res-record').style.display = isNewRecord ? 'block' : 'none';
          const badgeEl = container.querySelector('#cps-res-badge');
          badgeEl.textContent = animal.badge;
          badgeEl.style.color = animal.color;

          container.querySelector('#cps-res-emoji').textContent = animal.emoji;
          const nameEl = container.querySelector('#cps-res-animal');
          nameEl.textContent = animal.name.toUpperCase();
          nameEl.style.color = animal.color;

          container.querySelector('#cps-res-desc').textContent = animal.desc;
          const resCpsEl = container.querySelector('#cps-res-cps');
          resCpsEl.textContent = finalCps.toFixed(2);
          resCpsEl.style.color = animal.color;

          container.querySelector('#cps-res-clicks').textContent = String(totalInputs);
          container.querySelector('#cps-res-peak').textContent = peakRollingCps.toFixed(2);
          container.querySelector('#cps-res-formula').textContent =
            `Formula: ${totalInputs} inputs ÷ ${selectedDuration.toFixed(2)}s = ${finalCps.toFixed(2)} CPS (Mouse: ${mouseInputs}, Space: ${spaceInputs})`;

          resultOverlay.style.display = 'flex';
        }, 320);
      }

      function registerInput(source, clientX, clientY) {
        if (helpOverlay.style.display === 'flex') return;
        const now = performance.now();

        if (state === 'finished') {
          return;
        }

        if (state === 'idle') {
          state = 'running';
          startTimeMs = now;
          endTimeMs = now + selectedDuration * 1000;
          padTitleEl.textContent = 'KEEP GOING! CLICK / TAP SPACE!';
          padSubEl.textContent = 'Measuring exact input cadence...';
        }

        if (now >= endTimeMs) {
          finishSession();
          return;
        }

        totalInputs++;
        if (source === 'mouse') mouseInputs++;
        else spaceInputs++;

        clickTimestamps.push(now);
        const rolling = computeRolling1sCps(now);
        if (rolling > peakRollingCps) peakRollingCps = rolling;

        const exactCps = computeExactCps(now);
        const animal = getAnimalForCps(exactCps);

        totalClicksEl.textContent = String(totalInputs);
        liveRateEl.textContent = exactCps.toFixed(2);
        liveAnimalEl.textContent = animal.emoji + ' ' + animal.name.toUpperCase();
        liveAnimalEl.style.color = animal.color;
        padIconEl.textContent = animal.emoji;
        padEl.style.borderColor = animal.color;
        inputSplitEl.textContent = `Mouse: ${mouseInputs}  |  Spacebar: ${spaceInputs}  |  Peak Instant CPS: ${peakRollingCps.toFixed(2)}`;

        // Tactile scale pulse & ripple
        padEl.style.transform = 'scale(0.988)';
        setTimeout(() => {
          if (padEl) padEl.style.transform = 'scale(1)';
        }, 45);

        spawnRipple(clientX, clientY);
        playClickTick(exactCps);
      }

      // Real-time CPS Sparkline Renderer
      function drawSparkline() {
        const w = graphCanvas.width;
        const h = graphCanvas.height;
        if (w <= 0 || h <= 0) return;
        graphCtx.clearRect(0, 0, w, h);

        // Subtle horizontal grid lines
        graphCtx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
        graphCtx.lineWidth = 1;
        for (let i = 1; i <= 3; i++) {
          const gy = (h / 4) * i;
          graphCtx.beginPath();
          graphCtx.moveTo(0, gy);
          graphCtx.lineTo(w, gy);
          graphCtx.stroke();
        }

        if (cpsHistory.length < 2) return;

        const maxVal = Math.max(12, ...cpsHistory.map((p) => p.cps));
        const grad = graphCtx.createLinearGradient(0, h, 0, 0);
        grad.addColorStop(0, 'rgba(34, 211, 238, 0.02)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0.34)');

        graphCtx.beginPath();
        cpsHistory.forEach((pt, idx) => {
          const px = (pt.t / selectedDuration) * w;
          const py = h - Math.min(0.92, pt.cps / maxVal) * (h * 0.85) - 10;
          if (idx === 0) graphCtx.moveTo(px, py);
          else graphCtx.lineTo(px, py);
        });

        graphCtx.strokeStyle = '#38bdf8';
        graphCtx.lineWidth = 2.5;
        graphCtx.stroke();

        // Fill under curve
        const lastPt = cpsHistory[cpsHistory.length - 1];
        const firstPt = cpsHistory[0];
        graphCtx.lineTo((lastPt.t / selectedDuration) * w, h);
        graphCtx.lineTo((firstPt.t / selectedDuration) * w, h);
        graphCtx.closePath();
        graphCtx.fillStyle = grad;
        graphCtx.fill();
      }

      let sampleAccumulator = 0;

      function loop(nowMs) {
        if (!lastFrameMs) lastFrameMs = nowMs;
        const dt = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
        lastFrameMs = nowMs;

        if (state === 'running') {
          totalPlaytime += dt;
          playtimeValEl.textContent = formatPlaytime(totalPlaytime);

          const remainingMs = Math.max(0, endTimeMs - nowMs);
          const remainingSec = remainingMs / 1000;
          const elapsedSec = selectedDuration - remainingSec;

          timeLeftEl.textContent = remainingSec.toFixed(2) + 's';
          progressFillEl.style.width = ((remainingSec / selectedDuration) * 100).toFixed(1) + '%';

          const exactCps = computeExactCps(nowMs);
          liveRateEl.textContent = exactCps.toFixed(2);

          sampleAccumulator += dt;
          if (sampleAccumulator >= 0.06) {
            sampleAccumulator = 0;
            cpsHistory.push({ t: elapsedSec, cps: exactCps });
            drawSparkline();
          }

          if (remainingMs <= 0) {
            cpsHistory.push({ t: selectedDuration, cps: totalInputs / selectedDuration });
            drawSparkline();
            finishSession();
          }
        }

        animFrameId = requestAnimationFrame(loop);
      }

      function handleResize() {
        if (!padEl) return;
        graphCanvas.width = padEl.clientWidth || 600;
        graphCanvas.height = padEl.clientHeight || 240;
        drawSparkline();
      }

      // Mouse Down handler on the Reactor Pad (fires immediately on press for zero latency)
      function handlePadMouseDown(e) {
        if (e.button !== 0) return;
        e.preventDefault();
        registerInput('mouse', e.clientX, e.clientY);
      }

      // Keyboard handler (Spacebar click + R reset + M mute)
      function handleKeyDown(e) {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') {
          if (e.code === 'Enter') {
            document.activeElement.blur();
          }
          return;
        }
        if (e.code === 'Space') {
          e.preventDefault();
          if (!spaceHeld && !e.repeat) {
            spaceHeld = true;
            registerInput('space', null, null);
          }
        } else if (e.code === 'KeyR') {
          e.preventDefault();
          resetSession();
        } else if (e.code === 'KeyM') {
          toggleMute();
        }
      }

      function handleKeyUp(e) {
        if (e.code === 'Space') {
          spaceHeld = false;
        }
      }

      function toggleMute() {
        isMuted = !isMuted;
        const btn = container.querySelector('#cps-btn-mute');
        if (btn) btn.textContent = isMuted ? 'SOUND: OFF' : 'SOUND: ON';
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) {
          container.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      }

      // Duration preset buttons
      const durBtns = container.querySelectorAll('.cps-dur-btn');
      durBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          durBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const sec = parseFloat(btn.getAttribute('data-sec'));
          container.querySelector('#cps-custom-sec').value = sec;
          resetSession(sec);
        });
      });

      container.querySelector('#cps-btn-set-custom').addEventListener('click', () => {
        const inputEl = container.querySelector('#cps-custom-sec');
        let val = parseFloat(inputEl.value);
        if (isNaN(val) || val < 1) val = 1;
        if (val > 120) val = 120;
        inputEl.value = val;
        durBtns.forEach((b) => {
          b.classList.toggle('active', parseFloat(b.getAttribute('data-sec')) === val);
        });
        resetSession(val);
      });

      padEl.addEventListener('mousedown', handlePadMouseDown);
      container.querySelector('#cps-btn-reset').addEventListener('click', () => resetSession());
      container.querySelector('#cps-btn-mute').addEventListener('click', toggleMute);
      container.querySelector('#cps-btn-fs').addEventListener('click', toggleFullscreen);
      container.querySelector('#cps-btn-help').addEventListener('click', () => {
        helpOverlay.style.display = 'flex';
      });
      container.querySelector('#cps-help-close').addEventListener('click', () => {
        helpOverlay.style.display = 'none';
      });
      container.querySelector('#cps-res-again').addEventListener('click', () => resetSession());
      container.querySelector('#cps-res-close').addEventListener('click', () => {
        resultOverlay.style.display = 'none';
      });

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      window.addEventListener('resize', handleResize);
      document.addEventListener('fullscreenchange', handleResize);
      window.addEventListener('beforeunload', saveStats);

      handleResize();
      resetSession(5);
      animFrameId = requestAnimationFrame(loop);

      // Clean teardown when exiting game in hub
      return function cleanup() {
        saveStats();
        if (animFrameId) cancelAnimationFrame(animFrameId);
        if (resultTimeoutId) clearTimeout(resultTimeoutId);
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('fullscreenchange', handleResize);
        window.removeEventListener('beforeunload', saveStats);
        container.innerHTML = '';
      };
    }
  });
})();
