(function () {
  // =========================================================================
  // 1. PROCEDURAL FULL-BLEED 16:9 COVER ARTWORK (800x450 — ZERO SIDE GAPS)
  // =========================================================================
  function createPrismLaserGridIcon() {
    const c = document.createElement('canvas');
    c.width = 800;
    c.height = 450;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 800, 450);
    bg.addColorStop(0, '#07060d');
    bg.addColorStop(0.5, '#130d1e');
    bg.addColorStop(1, '#06141f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 800, 450);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 800; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 450);
      ctx.stroke();
    }
    for (let y = 0; y <= 450; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(800, y);
      ctx.stroke();
    }

    const bloom = ctx.createRadialGradient(400, 225, 20, 400, 225, 340);
    bloom.addColorStop(0, 'rgba(248, 250, 252, 0.28)');
    bloom.addColorStop(0.45, 'rgba(56, 189, 248, 0.16)');
    bloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, 800, 450);

    function drawBeam(x1, y1, x2, y2, hex, glow, width = 9) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = glow;
      ctx.lineWidth = width * 2.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = hex;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(2, width * 0.34);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    }

    drawBeam(0, 225, 365, 225, '#f8fafc', 'rgba(248, 250, 252, 0.65)', 11);
    drawBeam(420, 205, 800, 48, '#ff3b5c', 'rgba(255, 59, 92, 0.65)', 8);
    drawBeam(432, 218, 800, 165, '#facc15', 'rgba(250, 204, 21, 0.6)', 7);
    drawBeam(436, 228, 800, 275, '#22e559', 'rgba(34, 229, 89, 0.65)', 8);
    drawBeam(424, 242, 800, 398, '#38bdf8', 'rgba(56, 189, 248, 0.65)', 8);

    [
      [165, 105, '#c084fc'],
      [655, 345, '#2dd4bf']
    ].forEach(([px, py, col]) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 18;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(px, py, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    ctx.save();
    ctx.translate(400, 225);
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 32;

    const prismGrad = ctx.createLinearGradient(-85, -85, 85, 85);
    prismGrad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
    prismGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.22)');
    prismGrad.addColorStop(1, 'rgba(232, 121, 249, 0.34)');
    ctx.fillStyle = prismGrad;

    ctx.beginPath();
    ctx.moveTo(0, -108);
    ctx.lineTo(104, 76);
    ctx.lineTo(-104, 76);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4.5;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -108);
    ctx.lineTo(0, 24);
    ctx.lineTo(104, 76);
    ctx.moveTo(0, 24);
    ctx.lineTo(-104, 76);
    ctx.stroke();
    ctx.restore();

    [
      [255, 185, '#ffffff'], [535, 130, '#ff3b5c'], [565, 235, '#22e559'],
      [525, 325, '#38bdf8'], [315, 280, '#facc15'], [680, 95, '#e879f9']
    ].forEach(([sx, sy, col]) => {
      ctx.save();
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    return c.toDataURL('image/png');
  }

  const COVER_ART_URL = createPrismLaserGridIcon();

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'prism-laser-grid',
    title: 'Prism Laser Grid',
    description: 'Rotate mirrors, triangle reflectors, cross-bridges, amplifiers, entangled twins, and quantum gates across 78 puzzles spanning 3 worlds.',
    category: 'Puzzle',
    icon: COVER_ART_URL,
    bannerGradient: 'linear-gradient(135deg, #ef4444 0%, #3b82f6 52%, #a855f7 100%)',
    controls: [
      'Left Click / Tap Tile — Rotate Optical Piece 90° Clockwise (1 Move)',
      'Right Click Tile — Rotate Optical Piece 90° Counter-Clockwise (1 Move)',
      'Double Click / Shift+Click / D Key — Double Rotate 180° Flip (Counts as 1 Move!)',
      'Z Key — Undo Last Move | R Key — Reset Level | H Key — Optimal Hint',
      'Spacebar / Enter — Advance to Next Level or Close Video Guide',
      'M Key — Toggle Procedural Synth Audio'
    ],
    start: function (container) {
      const HIGHSCORE_KEY = 'prism-laser-grid_highscore';
      const STARS_KEY = 'prism-laser-grid_stars';
      const LEVEL_STARS_KEY = 'prism-laser-grid_level_stars';
      const PLAYTIME_KEY = 'prism-laser-grid_playtime';
      const MUTE_KEY = 'prism-laser-grid_muted';
      const SEEN_TUT_KEY = 'prism-laser-grid_seen_tutorials';
      const SLOTS_KEY = 'prism-laser-grid_slots';

      container.innerHTML = '';
      const prevPosition = container.style.position;
      if (!container.style.position || container.style.position === 'static') {
        container.style.position = 'relative';
      }
      container.style.overflow = 'hidden';
      container.style.userSelect = 'none';
      container.style.background = '#0c0908';
      container.style.fontFamily = "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif";

      // =========================================================================
      // 2. PROCEDURAL WEB AUDIO SYNTHESIZER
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
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctxA.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      }

      function playRotateSound(cw = true, isDouble = false) {
        if (isDouble) {
          playTone(480, 'triangle', 0.08, 0.09, 720, 0);
          playTone(720, 'triangle', 0.1, 0.09, 1080, 0.055);
        } else {
          playTone(cw ? 540 : 430, 'triangle', 0.09, 0.09, cw ? 810 : 300);
        }
      }

      function playReceiverLockSound(litCount) {
        const scale = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        const f = scale[Math.min(litCount - 1, scale.length - 1)] || 523.25;
        playTone(f, 'sine', 0.24, 0.1, f * 1.02);
      }

      function playSolveFanfare() {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((n, idx) => playTone(n, 'triangle', 0.34, 0.11, n * 1.01, idx * 0.075));
      }

      function playUndoSound() {
        playTone(380, 'sine', 0.11, 0.07, 240);
      }

      // =========================================================================
      // 3. COLOR BITMASK & OPTICAL PHYSICS CONSTANTS (WORLDS 1, 2 & 3)
      // =========================================================================
      const COLOR_META = {
        1: { name: 'Red', hex: '#ff3b5c', glow: 'rgba(255, 59, 92, 0.65)', short: 'R' },
        2: { name: 'Green', hex: '#22e559', glow: 'rgba(34, 229, 89, 0.65)', short: 'G' },
        4: { name: 'Blue', hex: '#38bdf8', glow: 'rgba(56, 189, 248, 0.65)', short: 'B' },
        3: { name: 'Yellow', hex: '#facc15', glow: 'rgba(250, 204, 21, 0.68)', short: 'Y' },
        5: { name: 'Magenta', hex: '#e879f9', glow: 'rgba(232, 121, 249, 0.68)', short: 'M' },
        6: { name: 'Cyan', hex: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.68)', short: 'C' },
        7: { name: 'White', hex: '#f8fafc', glow: 'rgba(248, 250, 252, 0.78)', short: 'W' }
      };

      const WORLD_THEMES = {
        1: {
          name: 'WORLD 1: SOLAR FOUNDRY',
          shortTag: 'W1: SOLAR',
          accent: '#fbbf24',
          accentSoft: 'rgba(251, 191, 36, 0.34)',
          bgTop: '#1c1411',
          bgBottom: '#0b0807',
          stageBg: 'radial-gradient(circle at center, #261a15 0%, #0b0807 100%)',
          tileEven: 'rgba(28, 20, 17, 0.94)',
          tileOdd: 'rgba(36, 26, 22, 0.94)',
          gridLine: 'rgba(251, 191, 36, 0.05)',
          btnBg: 'rgba(245, 158, 11, 0.16)',
          btnText: '#fef3c7'
        },
        2: {
          name: 'WORLD 2: CRYO-QUANTUM CITADEL',
          shortTag: 'W2: CRYO',
          accent: '#38bdf8',
          accentSoft: 'rgba(56, 189, 248, 0.38)',
          bgTop: '#0b172a',
          bgBottom: '#040914',
          stageBg: 'radial-gradient(circle at center, #0e223d 0%, #040914 100%)',
          tileEven: 'rgba(13, 27, 46, 0.94)',
          tileOdd: 'rgba(18, 36, 61, 0.94)',
          gridLine: 'rgba(56, 189, 248, 0.065)',
          btnBg: 'rgba(56, 189, 248, 0.16)',
          btnText: '#e0f2fe'
        },
        3: {
          name: 'WORLD 3: HYPER-ENTANGLED NEXUS',
          shortTag: 'W3: NEXUS',
          accent: '#c084fc',
          accentSoft: 'rgba(192, 132, 252, 0.42)',
          bgTop: '#1d0d2e',
          bgBottom: '#07040e',
          stageBg: 'radial-gradient(circle at center, #24103a 0%, #07040e 100%)',
          tileEven: 'rgba(24, 13, 38, 0.94)',
          tileOdd: 'rgba(33, 18, 52, 0.94)',
          gridLine: 'rgba(192, 132, 252, 0.07)',
          btnBg: 'rgba(168, 85, 247, 0.18)',
          btnText: '#f3e8ff'
        }
      };

      // Directions: 0 = North (0,-1), 1 = East (1,0), 2 = South (0,1), 3 = West (-1,0)
      const DIRS = [
        { dx: 0, dy: -1, name: 'N' },
        { dx: 1, dy: 0, name: 'E' },
        { dx: 0, dy: 1, name: 'S' },
        { dx: -1, dy: 0, name: 'W' }
      ];

      // =========================================================================
      // 4. REPEATING VIDEO TUTORIAL CATALOG (POPS UP ON EVERY NEW MECHANIC)
      // =========================================================================
      function drawMiniBeam(vctx, x1, y1, x2, y2, col, glow, w = 5) {
        vctx.save();
        vctx.lineCap = 'round';
        vctx.strokeStyle = glow;
        vctx.lineWidth = w * 2.2;
        vctx.beginPath();
        vctx.moveTo(x1, y1);
        vctx.lineTo(x2, y2);
        vctx.stroke();

        vctx.strokeStyle = col;
        vctx.lineWidth = w;
        vctx.beginPath();
        vctx.moveTo(x1, y1);
        vctx.lineTo(x2, y2);
        vctx.stroke();

        vctx.strokeStyle = '#ffffff';
        vctx.lineWidth = 1.6;
        vctx.beginPath();
        vctx.moveTo(x1, y1);
        vctx.lineTo(x2, y2);
        vctx.stroke();
        vctx.restore();
      }

      const MECHANIC_TUTORIALS = {
        mirror: {
          world: 'WORLD 1 • BASIC OPTICS',
          title: 'Planar Optical Mirror',
          desc: 'Left/Right Click to rotate 90° (1 move), or Double-Click / Shift+Click to flip 180° (also 1 move!). Mirrors bounce beams cleanly around bulkhead walls.',
          accent: '#fbbf24',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.0) / 3.0;
            const rotated = cycle >= 0.42;
            const mx = w * 0.48, my = h * 0.45, rx = w * 0.48, ry = h * 0.82;

            vctx.fillStyle = '#0f172a';
            vctx.strokeStyle = '#2dd4bf';
            vctx.lineWidth = 2.5;
            vctx.beginPath(); vctx.arc(w * 0.14, my, 14, 0, Math.PI * 2); vctx.fill(); vctx.stroke();

            vctx.strokeStyle = '#2dd4bf';
            vctx.fillStyle = rotated ? '#2dd4bf' : '#0f172a';
            vctx.beginPath(); vctx.arc(rx, ry, 14, 0, Math.PI * 2); vctx.fill(); vctx.stroke();

            drawMiniBeam(vctx, w * 0.17, my, mx, my, '#2dd4bf', 'rgba(45,212,191,0.5)');
            if (!rotated) {
              drawMiniBeam(vctx, mx, my, mx, h * 0.12, '#2dd4bf', 'rgba(45,212,191,0.5)');
            } else {
              drawMiniBeam(vctx, mx, my, rx, ry - 14, '#2dd4bf', 'rgba(45,212,191,0.5)');
            }

            vctx.save();
            vctx.translate(mx, my);
            vctx.rotate(rotated ? Math.PI / 4 : -Math.PI / 4);
            vctx.strokeStyle = '#e0f2fe';
            vctx.lineWidth = 5;
            vctx.beginPath(); vctx.moveTo(-20, 0); vctx.lineTo(20, 0); vctx.stroke();
            vctx.restore();

            if (cycle >= 0.35 && cycle <= 0.65) {
              vctx.fillStyle = '#fde047';
              vctx.font = 'bold 12px sans-serif';
              vctx.textAlign = 'center';
              vctx.fillText('CLICK TO ROTATE 90°', mx + 76, my - 10);
            }
          }
        },
        splitter: {
          world: 'WORLD 1 • BEAM DIVISION',
          title: '50/50 Beam Splitter',
          desc: 'Beam Splitters transmit half the incoming laser straight ahead while reflecting the other half at a 90° angle—powering two paths at once.',
          accent: '#38bdf8',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.0) / 3.0;
            const aligned = cycle >= 0.4;
            const sx = w * 0.46, sy = h * 0.45;

            drawMiniBeam(vctx, w * 0.14, sy, sx, sy, '#38bdf8', 'rgba(56,189,248,0.5)');
            drawMiniBeam(vctx, sx, sy, w * 0.84, sy, '#38bdf8', 'rgba(56,189,248,0.5)');
            drawMiniBeam(vctx, sx, sy, sx, aligned ? h * 0.84 : h * 0.12, '#38bdf8', 'rgba(56,189,248,0.5)');

            vctx.save();
            vctx.translate(sx, sy);
            vctx.rotate(aligned ? Math.PI / 4 : -Math.PI / 4);
            vctx.strokeStyle = '#38bdf8';
            vctx.lineWidth = 4;
            vctx.setLineDash([5, 4]);
            vctx.beginPath(); vctx.moveTo(-20, 0); vctx.lineTo(20, 0); vctx.stroke();
            vctx.restore();

            vctx.fillStyle = '#e2e8f0';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(aligned ? 'SPLITS STRAIGHT + DOWN!' : 'CLICK TO REDIRECT SPLIT', w * 0.72, h * 0.25);
          }
        },
        filter: {
          world: 'WORLD 1 • WAVELENGTH GATE',
          title: 'Dichroic Color Filter',
          desc: 'Color Filters only allow matching color channels to pass when aligned with the beam. Rotate it perpendicular to block the beam.',
          accent: '#ff3b5c',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.0) / 3.0;
            const open = cycle >= 0.42;
            const fx = w * 0.48, fy = h * 0.52;

            drawMiniBeam(vctx, w * 0.14, fy, fx, fy, '#facc15', 'rgba(250,204,21,0.5)');
            if (open) {
              drawMiniBeam(vctx, fx, fy, w * 0.84, fy, '#ff3b5c', 'rgba(255,59,92,0.5)');
            }

            vctx.save();
            vctx.translate(fx, fy);
            vctx.rotate(open ? 0 : Math.PI / 2);
            vctx.fillStyle = '#ff3b5c';
            vctx.fillRect(-4, -22, 8, 44);
            vctx.restore();

            vctx.fillStyle = open ? '#ff3b5c' : '#94a3b8';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(open ? 'YELLOW -> FILTERED TO RED!' : 'BLOCKED (MISALIGNED)', w * 0.5, h * 0.2);
          }
        },
        prism: {
          world: 'WORLD 1 • DISPERSION',
          title: 'Refractive Spectral Prism',
          desc: 'When active, a Prism splits pure White light into Red (Left), Green (Straight), and Blue (Right)—or bends single-color beams 90° clockwise.',
          accent: '#f8fafc',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.2) / 3.2;
            const active = cycle >= 0.35;
            const px = w * 0.44, py = h * 0.5;

            drawMiniBeam(vctx, w * 0.12, py, px, py, '#f8fafc', 'rgba(248,250,252,0.6)', 6);
            if (active) {
              drawMiniBeam(vctx, px, py, px, h * 0.12, '#ff3b5c', 'rgba(255,59,92,0.55)');
              drawMiniBeam(vctx, px, py, w * 0.86, py, '#22e559', 'rgba(34,229,89,0.55)');
              drawMiniBeam(vctx, px, py, px, h * 0.88, '#38bdf8', 'rgba(56,189,248,0.55)');
            } else {
              drawMiniBeam(vctx, px, py, w * 0.86, py, '#f8fafc', 'rgba(248,250,252,0.5)');
            }

            vctx.save();
            vctx.translate(px, py);
            vctx.rotate(active ? 0 : Math.PI / 2);
            vctx.strokeStyle = active ? '#ffffff' : '#64748b';
            vctx.fillStyle = 'rgba(255,255,255,0.2)';
            vctx.lineWidth = 2.5;
            vctx.beginPath();
            vctx.moveTo(0, -20); vctx.lineTo(18, 14); vctx.lineTo(-18, 14);
            vctx.closePath(); vctx.fill(); vctx.stroke();
            vctx.restore();
          }
        },
        portal: {
          world: 'WORLD 1 • QUANTUM TUNNELING',
          title: 'Linked Wormhole Portals',
          desc: 'Beams entering one Wormhole Portal emerge instantaneously from its paired portal with the exact same color and travel direction.',
          accent: '#c084fc',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const p1x = w * 0.34, p2x = w * 0.66, py = h * 0.52;
            drawMiniBeam(vctx, w * 0.1, py, p1x, py, '#e879f9', 'rgba(232,121,249,0.5)');
            drawMiniBeam(vctx, p2x, py, w * 0.9, py, '#e879f9', 'rgba(232,121,249,0.5)');

            vctx.strokeStyle = 'rgba(192,132,252,0.35)';
            vctx.setLineDash([5, 5]);
            vctx.beginPath(); vctx.moveTo(p1x, py); vctx.lineTo(p2x, py); vctx.stroke();
            vctx.setLineDash([]);

            [p1x, p2x].forEach((x) => {
              vctx.save();
              vctx.translate(x, py);
              vctx.strokeStyle = '#c084fc';
              vctx.lineWidth = 3.5;
              vctx.beginPath(); vctx.arc(0, 0, 18, t * 3, t * 3 + Math.PI * 1.5); vctx.stroke();
              vctx.restore();
            });
          }
        },
        oneway: {
          world: 'WORLD 1 • DIRECTIONAL VALVE',
          title: 'One-Way Optical Diode',
          desc: 'Optical Diodes only permit lasers traveling in the exact direction the chevron points. Double-click or Shift+Click to flip 180° in 1 move!',
          accent: '#fbbf24',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.0) / 3.0;
            const aligned = cycle >= 0.45;
            const dx = w * 0.48, dy = h * 0.52;

            drawMiniBeam(vctx, w * 0.14, dy, dx, dy, '#facc15', 'rgba(250,204,21,0.5)');
            if (aligned) {
              drawMiniBeam(vctx, dx, dy, w * 0.86, dy, '#facc15', 'rgba(250,204,21,0.5)');
            }

            vctx.save();
            vctx.translate(dx, dy);
            vctx.rotate(aligned ? Math.PI / 2 : -Math.PI / 2);
            vctx.strokeStyle = '#fbbf24';
            vctx.lineWidth = 4;
            vctx.beginPath();
            vctx.moveTo(-12, 8); vctx.lineTo(0, -10); vctx.lineTo(12, 8);
            vctx.stroke();
            vctx.restore();

            vctx.fillStyle = aligned ? '#4ade80' : '#f87171';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(aligned ? '180° DOUBLE-ROTATE = 1 MOVE!' : 'OPPOSITE DIRECTION -> BLOCKED', w * 0.5, h * 0.2);
          }
        },
        tri_mirror: {
          world: 'WORLD 2 • NEW COMPONENT',
          title: 'Right-Triangle Corner Reflector',
          desc: 'Reflects lasers entering its two open perpendicular faces by 90°, while its solid hypotenuse back shields and blocks beams behind it. Double-click to flip 180° in 1 move!',
          accent: '#38bdf8',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.4) / 3.4;
            const step = cycle < 0.5 ? 0 : 1;
            const tx = w * 0.48, ty = h * 0.45;

            drawMiniBeam(vctx, w * 0.14, ty, tx, ty, '#38bdf8', 'rgba(56,189,248,0.55)');
            if (step === 0) {
              drawMiniBeam(vctx, tx, ty, tx, h * 0.86, '#38bdf8', 'rgba(56,189,248,0.55)');
            }

            vctx.save();
            vctx.translate(tx, ty);
            vctx.rotate(step === 0 ? Math.PI : 0);
            const s = 20;
            vctx.fillStyle = 'rgba(30, 58, 95, 0.95)';
            vctx.strokeStyle = '#64748b';
            vctx.lineWidth = 2;
            vctx.beginPath(); vctx.moveTo(-s, -s); vctx.lineTo(-s, s); vctx.lineTo(s, s); vctx.closePath();
            vctx.fill(); vctx.stroke();

            vctx.strokeStyle = '#7dd3fc';
            vctx.lineWidth = 4;
            vctx.beginPath(); vctx.moveTo(-s * 0.9, -s * 0.9); vctx.lineTo(s * 0.9, s * 0.9); vctx.stroke();
            vctx.restore();

            vctx.fillStyle = '#e0f2fe';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(step === 0 ? 'OPEN FACE: REFLECTS 90°' : 'SOLID BACK: BLOCKS BEAM!', w * 0.5, h * 0.18);
          }
        },
        sensor_gate: {
          world: 'WORLD 2 • NEW MECHANIC',
          title: 'Sensor Relay & Quantum Blast Gate',
          desc: 'Route the matching laser color into the diamond Sensor Relay (⚡A) to energize and unlock its linked Quantum Blast Gate (A)!',
          accent: '#38bdf8',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.2) / 3.2;
            const unlocked = cycle >= 0.44;
            const sx = w * 0.34, topY = h * 0.28, botY = h * 0.72, gx = w * 0.56;

            drawMiniBeam(vctx, w * 0.12, botY, unlocked ? w * 0.88 : gx - 16, botY, '#2dd4bf', 'rgba(45,212,191,0.5)');
            if (unlocked) {
              drawMiniBeam(vctx, sx, botY, sx, topY, '#2dd4bf', 'rgba(45,212,191,0.5)');
            }

            vctx.save();
            vctx.translate(sx, topY);
            vctx.fillStyle = unlocked ? '#2dd4bf' : '#0f172a';
            vctx.strokeStyle = unlocked ? '#4ade80' : '#38bdf8';
            vctx.lineWidth = 2.5;
            vctx.beginPath(); vctx.moveTo(0, -16); vctx.lineTo(16, 0); vctx.lineTo(0, 16); vctx.lineTo(-16, 0); vctx.closePath();
            vctx.fill(); vctx.stroke();
            vctx.fillStyle = unlocked ? '#050816' : '#2dd4bf';
            vctx.font = 'bold 11px sans-serif'; vctx.textAlign = 'center'; vctx.textBaseline = 'middle';
            vctx.fillText('⚡A', 0, 1);
            vctx.restore();

            vctx.save();
            vctx.translate(gx, botY);
            vctx.strokeStyle = '#38bdf8';
            vctx.lineWidth = 2.5;
            if (unlocked) {
              vctx.setLineDash([4, 4]);
              vctx.strokeRect(-16, -16, 32, 32);
            } else {
              vctx.fillStyle = 'rgba(2, 132, 199, 0.38)';
              vctx.fillRect(-16, -16, 32, 32);
              vctx.strokeRect(-16, -16, 32, 32);
            }
            vctx.fillStyle = '#fff'; vctx.font = 'bold 11px sans-serif'; vctx.textAlign = 'center'; vctx.textBaseline = 'middle';
            vctx.fillText('A', 0, 0);
            vctx.restore();

            vctx.fillStyle = unlocked ? '#4ade80' : '#38bdf8';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(unlocked ? 'SENSOR POWERED -> GATE OPEN!' : 'POWER ⚡A TO UNLOCK GATE A', w * 0.68, topY);
          }
        },
        converter: {
          world: 'WORLD 2 • NEW COMPONENT',
          title: 'Chromatic Phase Shifter',
          desc: 'When active, a Phase Shifter cycles primary laser wavelengths forward: Red → Green → Blue → Red! Click to toggle bypass mode.',
          accent: '#facc15',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.2) / 3.2;
            const active = cycle >= 0.4;
            const cx = w * 0.48, cy = h * 0.52;

            drawMiniBeam(vctx, w * 0.14, cy, cx, cy, '#ff3b5c', 'rgba(255,59,92,0.55)');
            drawMiniBeam(vctx, cx, cy, w * 0.86, cy, active ? '#22e559' : '#ff3b5c', active ? 'rgba(34,229,89,0.55)' : 'rgba(255,59,92,0.55)');

            vctx.save();
            vctx.translate(cx, cy);
            vctx.strokeStyle = active ? '#facc15' : '#64748b';
            vctx.fillStyle = active ? 'rgba(250,204,21,0.18)' : 'rgba(100,116,139,0.12)';
            vctx.lineWidth = 2.5;
            vctx.beginPath(); vctx.arc(0, 0, 19, 0, Math.PI * 2); vctx.fill(); vctx.stroke();
            vctx.restore();

            vctx.fillStyle = active ? '#22e559' : '#ff3b5c';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(active ? 'ACTIVE: RED SHIFTED -> GREEN!' : 'BYPASS MODE (CLICK TO ACTIVATE)', w * 0.5, h * 0.2);
          }
        },
        combiner: {
          world: 'WORLD 2 • NEW COMPONENT',
          title: 'Optical Beam Combiner',
          desc: 'Merges perpendicular beams entering its open funnel sides into a single unified beam exiting straight through its apex!',
          accent: '#e879f9',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cx = w * 0.48, cy = h * 0.54;

            drawMiniBeam(vctx, cx, h * 0.14, cx, cy, '#ff3b5c', 'rgba(255,59,92,0.55)');
            drawMiniBeam(vctx, cx, h * 0.9, cx, cy, '#38bdf8', 'rgba(56,189,248,0.55)');
            drawMiniBeam(vctx, cx, cy, w * 0.86, cy, '#e879f9', 'rgba(232,121,249,0.65)', 6);

            vctx.save();
            vctx.translate(cx, cy);
            vctx.strokeStyle = '#e879f9';
            vctx.fillStyle = 'rgba(232,121,249,0.2)';
            vctx.lineWidth = 2.5;
            vctx.beginPath();
            vctx.moveTo(-14, -18); vctx.lineTo(18, 0); vctx.lineTo(-14, 18); vctx.lineTo(-5, 0);
            vctx.closePath(); vctx.fill(); vctx.stroke();
            vctx.restore();

            vctx.fillStyle = '#f0abfc';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText('RED + BLUE -> COMBINED MAGENTA!', w * 0.64, h * 0.22);
          }
        },
        cryo_lens: {
          world: 'WORLD 2 • NEW COMPONENT',
          title: 'Cryo-Inverter Lens',
          desc: 'Inverts any incoming laser beam to its exact complementary RGB spectrum (Red ↔ Cyan, Green ↔ Magenta, Blue ↔ Yellow)!',
          accent: '#2dd4bf',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.2) / 3.2;
            const active = cycle >= 0.4;
            const lx = w * 0.48, ly = h * 0.52;

            drawMiniBeam(vctx, w * 0.14, ly, lx, ly, '#ff3b5c', 'rgba(255,59,92,0.55)');
            drawMiniBeam(vctx, lx, ly, w * 0.86, ly, active ? '#2dd4bf' : '#ff3b5c', active ? 'rgba(45,212,191,0.55)' : 'rgba(255,59,92,0.55)');

            vctx.save();
            vctx.translate(lx, ly);
            vctx.rotate(active ? 0 : Math.PI / 2);
            vctx.strokeStyle = '#2dd4bf';
            vctx.fillStyle = 'rgba(45,212,191,0.2)';
            vctx.lineWidth = 2.5;
            vctx.beginPath();
            vctx.ellipse(0, 0, 8, 22, 0, 0, Math.PI * 2);
            vctx.fill(); vctx.stroke();
            vctx.restore();

            vctx.fillStyle = active ? '#2dd4bf' : '#ff3b5c';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(active ? 'INVERTED: RED <-> CYAN!' : 'ALIGN LENS TO INVERT SPECTRUM', w * 0.5, h * 0.2);
          }
        },
        bridge: {
          world: 'WORLD 3 • NEW COMPONENT',
          title: 'Polarizing Cross-Bridge',
          desc: 'When aligned (+), horizontal and vertical lasers cross straight through each other without mixing! Rotate it 90° (×) to bounce both beams 90°.',
          accent: '#c084fc',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.4) / 3.4;
            const crossMode = cycle >= 0.42;
            const bx = w * 0.48, by = h * 0.52;

            drawMiniBeam(vctx, w * 0.16, by, bx, by, '#ff3b5c', 'rgba(255,59,92,0.55)');
            drawMiniBeam(vctx, bx, h * 0.14, bx, by, '#38bdf8', 'rgba(56,189,248,0.55)');

            if (crossMode) {
              drawMiniBeam(vctx, bx, by, w * 0.84, by, '#ff3b5c', 'rgba(255,59,92,0.55)');
              drawMiniBeam(vctx, bx, by, bx, h * 0.88, '#38bdf8', 'rgba(56,189,248,0.55)');
            } else {
              drawMiniBeam(vctx, bx, by, bx, h * 0.88, '#ff3b5c', 'rgba(255,59,92,0.55)');
              drawMiniBeam(vctx, bx, by, w * 0.84, by, '#38bdf8', 'rgba(56,189,248,0.55)');
            }

            vctx.save();
            vctx.translate(bx, by);
            vctx.rotate(crossMode ? 0 : Math.PI / 4);
            vctx.strokeStyle = '#c084fc';
            vctx.lineWidth = 3.5;
            vctx.beginPath();
            vctx.moveTo(-18, 0); vctx.lineTo(18, 0);
            vctx.moveTo(0, -18); vctx.lineTo(0, 18);
            vctx.stroke();
            vctx.restore();

            vctx.fillStyle = crossMode ? '#e9d5ff' : '#94a3b8';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(crossMode ? 'CROSS MODE (+): ISOLATED CROSSING!' : 'BOUNCE MODE (×): DEFLECTS BOTH 90°', w * 0.5, h * 0.16);
          }
        },
        amplifier: {
          world: 'WORLD 3 • NEW COMPONENT',
          title: 'Harmonic Color Amplifier',
          desc: 'When aligned with a beam, an Amplifier injects its harmonic color channel (e.g. +Blue) into the passing laser! Rotate it perpendicular to bypass.',
          accent: '#f472b6',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.2) / 3.2;
            const active = cycle >= 0.42;
            const ax = w * 0.48, ay = h * 0.52;

            drawMiniBeam(vctx, w * 0.14, ay, ax, ay, '#ff3b5c', 'rgba(255,59,92,0.55)');
            drawMiniBeam(vctx, ax, ay, w * 0.86, ay, active ? '#e879f9' : '#ff3b5c', active ? 'rgba(232,121,249,0.65)' : 'rgba(255,59,92,0.55)');

            vctx.save();
            vctx.translate(ax, ay);
            vctx.rotate(active ? 0 : Math.PI / 2);
            vctx.strokeStyle = '#38bdf8';
            vctx.fillStyle = 'rgba(56,189,248,0.22)';
            vctx.lineWidth = 2.5;
            vctx.beginPath();
            vctx.moveTo(-14, -16); vctx.lineTo(14, -16); vctx.lineTo(14, 16); vctx.lineTo(-14, 16); vctx.closePath();
            vctx.fill(); vctx.stroke();
            vctx.fillStyle = '#38bdf8';
            vctx.font = 'bold 12px sans-serif'; vctx.textAlign = 'center'; vctx.textBaseline = 'middle';
            vctx.fillText('+B', 0, 1);
            vctx.restore();

            vctx.fillStyle = active ? '#e879f9' : '#ff3b5c';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(active ? 'RED + (+B) = MAGENTA!' : 'BYPASS MODE (ROTATE TO INJECT +B)', w * 0.5, h * 0.2);
          }
        },
        entangled: {
          world: 'WORLD 3 • NEW MECHANIC',
          title: 'Quantum Entangled Optical Twins',
          desc: 'Tiles linked by a glowing purple tether (⚛) are Quantum Entangled: rotating either tile automatically rotates its twin in the same single move!',
          accent: '#a855f7',
          renderVideo: function (vctx, w, h, t) {
            vctx.clearRect(0, 0, w, h);
            const cycle = (t % 3.2) / 3.2;
            const rotated = cycle >= 0.42;
            const x1 = w * 0.34, x2 = w * 0.66, y = h * 0.52;

            vctx.strokeStyle = 'rgba(168,85,247,0.45)';
            vctx.lineWidth = 2;
            vctx.setLineDash([5, 5]);
            vctx.beginPath(); vctx.moveTo(x1, y); vctx.lineTo(x2, y); vctx.stroke();
            vctx.setLineDash([]);

            [x1, x2].forEach((tx) => {
              vctx.save();
              vctx.translate(tx, y);
              vctx.rotate(rotated ? Math.PI / 4 : -Math.PI / 4);
              vctx.strokeStyle = '#e0f2fe';
              vctx.lineWidth = 5;
              vctx.beginPath(); vctx.moveTo(-18, 0); vctx.lineTo(18, 0); vctx.stroke();
              vctx.restore();

              vctx.strokeStyle = '#a855f7';
              vctx.lineWidth = 2;
              vctx.strokeRect(tx - 24, y - 24, 48, 48);
            });

            vctx.fillStyle = '#d8b4fe';
            vctx.font = 'bold 12px sans-serif';
            vctx.textAlign = 'center';
            vctx.fillText(rotated ? 'BOTH ENTANGLED TWINS ROTATE TOGETHER (1 MOVE)!' : 'LINKED BY QUANTUM TETHER (⚛)', w * 0.5, h * 0.2);
          }
        }
      };

      // =========================================================================
      // 5. 78 HANDCRAFTED & BFS-OPTIMIZED LEVELS ACROSS 3 WORLDS
      //    - Levels 1-30: World 1 (Solar Foundry)
      //    - Levels 31-66: World 2 (Cryo-Quantum Citadel)
      //    - Levels 67-78: World 3 (Hyper-Entangled Nexus — Cross-Bridges,
      //      Harmonic Amplifiers & Quantum Entangled Twin Optics)
      // =========================================================================
      const LEVELS = [
        // --- WORLD 1: LEVELS 1 - 30 ---
        {
          title: 'First Reflection',
          subtitle: 'Click mirrors to bounce the cyan laser into the target receiver.',
          cols: 7, rows: 5, par: 2,
          pieces: [
            { x: 1, y: 1, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 5, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 3, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 3, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 3, type: 'receiver', reqColor: 6, fixed: true }
          ]
        },
        {
          title: 'Corridor Zig-Zag',
          subtitle: 'Weave the crimson beam around obsidian bulkhead walls.',
          cols: 7, rows: 6, par: 4,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 2, y: 3, type: 'wall', fixed: true },
            { x: 3, y: 4, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 4, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 2, type: 'mirror', rot: 0, solRot: 1 },
            { x: 4, y: 2, type: 'receiver', reqColor: 1, fixed: true }
          ]
        },
        {
          title: 'Twin Split',
          subtitle: 'Beam splitters pass half the beam straight through and reflect half 90°.',
          cols: 7, rows: 6, par: 3,
          pieces: [
            { x: 1, y: 2, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 3, y: 2, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 2, type: 'receiver', reqColor: 4, fixed: true },
            { x: 3, y: 4, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 4, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 3, type: 'receiver', reqColor: 4, fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Triple Array',
          subtitle: 'Chain two beam splitters to power three emerald receivers simultaneously.',
          cols: 8, rows: 6, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 0, y: 1, type: 'receiver', reqColor: 2, fixed: true },
            { x: 5, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 7, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 5, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 7, y: 5, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Additive Synthesis',
          subtitle: 'Cross Red and Green beams on a receiver to synthesize Yellow light!',
          cols: 7, rows: 6, par: 3,
          pieces: [
            { x: 1, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 5, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 1, y: 4, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 3, y: 4, type: 'mirror', rot: 1, solRot: 0 },
            { x: 3, y: 3, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 3, type: 'receiver', reqColor: 3, fixed: true },
            { x: 3, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Dual Spectrum',
          subtitle: 'Combine Blue with Red and Green beams using splitters to forge Magenta and Cyan.',
          cols: 8, rows: 6, par: 5,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 2, y: 2, type: 'splitter', rot: 0, solRot: 1 },
            { x: 2, y: 4, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 2, type: 'receiver', reqColor: 5, fixed: true },
            { x: 5, y: 4, type: 'receiver', reqColor: 6, fixed: true },
            { x: 5, y: 0, type: 'emitter', dir: 2, color: 1, fixed: true },
            { x: 7, y: 4, type: 'emitter', dir: 3, color: 2, fixed: true },
            { x: 3, y: 1, type: 'wall', fixed: true },
            { x: 3, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Dichroic Filters',
          subtitle: 'Color filters only pass matching wavelengths when aligned across the beam.',
          cols: 8, rows: 6, par: 4,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 2, type: 'filter', filterColor: 1, rot: 1, solRot: 0 },
            { x: 4, y: 2, type: 'splitter', rot: 1, solRot: 0 },
            { x: 7, y: 2, type: 'receiver', reqColor: 1, fixed: true },
            { x: 4, y: 0, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 0, type: 'receiver', reqColor: 1, fixed: true },
            { x: 5, y: 1, type: 'wall', fixed: true },
            { x: 3, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'White Light Forge',
          subtitle: 'Merge Red, Green, and Blue beams into a single core to create pure White light.',
          cols: 8, rows: 7, par: 5,
          pieces: [
            { x: 1, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 4, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 1, y: 5, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 4, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 7, y: 3, type: 'emitter', dir: 3, color: 4, fixed: true },
            { x: 4, y: 3, type: 'receiver', reqColor: 7, fixed: true },
            { x: 2, y: 3, type: 'wall', fixed: true },
            { x: 6, y: 1, type: 'wall', fixed: true },
            { x: 6, y: 5, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Spectral Prism',
          subtitle: 'Prisms disperse White light into Red (Left), Green (Straight), and Blue (Right)!',
          cols: 8, rows: 7, par: 4,
          pieces: [
            { x: 1, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 3, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 3, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 7, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 3, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Quantum Wormholes',
          subtitle: 'Portals teleport laser beams instantaneously while preserving direction and color.',
          cols: 8, rows: 6, par: 4,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 5, fixed: true },
            { x: 2, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 2, y: 4, type: 'portal', portalId: 'A', fixed: true },
            { x: 4, y: 0, type: 'wall', fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true },
            { x: 5, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 5, y: 4, type: 'mirror', rot: 0, solRot: 1 },
            { x: 7, y: 4, type: 'receiver', reqColor: 5, fixed: true }
          ]
        },
        {
          title: 'Optical Diodes',
          subtitle: 'One-way diodes only allow beams traveling in the direction of their chevron.',
          cols: 8, rows: 6, par: 5,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 2, y: 2, type: 'oneway', rot: 2, solRot: 1 },
            { x: 4, y: 2, type: 'splitter', rot: 1, solRot: 0 },
            { x: 4, y: 0, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 0, type: 'oneway', rot: 0, solRot: 1 },
            { x: 7, y: 0, type: 'receiver', reqColor: 3, fixed: true },
            { x: 6, y: 2, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 4, type: 'receiver', reqColor: 3, fixed: true },
            { x: 3, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Chromatic Labyrinth',
          subtitle: 'Disperse white light and route Red & Blue beams around the Green core.',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 4, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 3, type: 'receiver', reqColor: 5, fixed: true },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 3, y: 2, type: 'wall', fixed: true },
            { x: 3, y: 4, type: 'wall', fixed: true },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Twin Portal Relay',
          subtitle: 'Bridge two isolated chambers with dual wormholes to fuse Cyan light.',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 2, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 2, y: 5, type: 'portal', portalId: 'B', fixed: true },
            { x: 4, y: 0, type: 'wall', fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true },
            { x: 4, y: 6, type: 'wall', fixed: true },
            { x: 5, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 7, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 5, type: 'portal', portalId: 'B', fixed: true },
            { x: 7, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 7, y: 3, type: 'receiver', reqColor: 6, fixed: true }
          ]
        },
        {
          title: 'Quad Splitter Matrix',
          subtitle: 'Symmetrical splitter network feeding four sensor corridors.',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 1, y: 3, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 3, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 3, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 8, y: 1, type: 'receiver', reqColor: 6, fixed: true },
            { x: 6, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 8, y: 3, type: 'receiver', reqColor: 6, fixed: true },
            { x: 6, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 8, y: 5, type: 'receiver', reqColor: 6, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Filter Cascade',
          subtitle: 'Separate Yellow light into pure Red and Green channels using dichroic filters.',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'filter', filterColor: 1, rot: 0, solRot: 1 },
            { x: 2, y: 0, type: 'receiver', reqColor: 1, fixed: true },
            { x: 5, y: 3, type: 'filter', filterColor: 2, rot: 1, solRot: 0 },
            { x: 7, y: 3, type: 'mirror', rot: 0, solRot: 1 },
            { x: 7, y: 5, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Quantum Prism Reactor',
          subtitle: 'Disperse White light, teleport the Blue channel through a wormhole, and re-merge!',
          cols: 9, rows: 7, par: 7,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 3, type: 'receiver', reqColor: 5, fixed: true },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 3, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 5, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 4, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Diode Fortress',
          subtitle: 'Navigate directional diodes and mirrors to charge all three primary cores.',
          cols: 9, rows: 7, par: 7,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 1, type: 'oneway', rot: 0, solRot: 1 },
            { x: 5, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 3, type: 'receiver', reqColor: 1, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 3, y: 5, type: 'oneway', rot: 2, solRot: 1 },
            { x: 5, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 4, type: 'receiver', reqColor: 4, fixed: true },
            { x: 8, y: 3, type: 'emitter', dir: 3, color: 2, fixed: true },
            { x: 7, y: 3, type: 'oneway', rot: 1, solRot: 3 },
            { x: 6, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Grand Symphony',
          subtitle: 'Master prism dispersion, wormholes, and color synthesis in a multi-beam test.',
          cols: 10, rows: 7, par: 8,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 8, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 5, y: 3, type: 'receiver', reqColor: 3, fixed: true },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 4, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 8, y: 3, type: 'receiver', reqColor: 4, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true },
            { x: 7, y: 2, type: 'wall', fixed: true },
            { x: 7, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Refracted Bend',
          subtitle: 'Active Prisms bend non-white beams 90° clockwise!',
          cols: 9, rows: 7, par: 4,
          pieces: [
            { x: 1, y: 1, type: 'emitter', dir: 1, color: 5, fixed: true },
            { x: 4, y: 1, type: 'prism', rot: 1, solRot: 0 },
            { x: 4, y: 4, type: 'splitter', rot: 0, solRot: 1 },
            { x: 4, y: 6, type: 'receiver', reqColor: 5, fixed: true },
            { x: 7, y: 4, type: 'prism', rot: 1, solRot: 0 },
            { x: 7, y: 6, type: 'receiver', reqColor: 5, fixed: true },
            { x: 2, y: 3, type: 'wall', fixed: true },
            { x: 6, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Dual Wormhole Crossfire',
          subtitle: 'Route Red and Blue beams through twin portals to synthesize Magenta at both ends.',
          cols: 9, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 2, y: 3, type: 'portal', portalId: 'A', fixed: true },
            { x: 5, y: 1, type: 'receiver', reqColor: 5, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 2, y: 5, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 4, type: 'portal', portalId: 'B', fixed: true },
            { x: 5, y: 5, type: 'receiver', reqColor: 5, fixed: true },
            { x: 5, y: 3, type: 'portal', portalId: 'A', fixed: true },
            { x: 5, y: 2, type: 'portal', portalId: 'B', fixed: true },
            { x: 4, y: 0, type: 'wall', fixed: true },
            { x: 4, y: 6, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Dichroic Cross-Gate',
          subtitle: 'Filter Cyan light into pure Green and Blue paths across separate channels.',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'filter', filterColor: 2, rot: 0, solRot: 1 },
            { x: 2, y: 0, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 0, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 2, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 3, type: 'filter', filterColor: 4, rot: 1, solRot: 0 },
            { x: 6, y: 3, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'White Star Convergence',
          subtitle: 'Combine Yellow and Blue beams through diodes and splitters to ignite two White cores.',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 3, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'receiver', reqColor: 7, fixed: true },
            { x: 3, y: 5, type: 'receiver', reqColor: 7, fixed: true },
            { x: 6, y: 0, type: 'emitter', dir: 2, color: 4, fixed: true },
            { x: 8, y: 5, type: 'emitter', dir: 3, color: 4, fixed: true },
            { x: 6, y: 5, type: 'oneway', rot: 1, solRot: 3 },
            { x: 4, y: 3, type: 'wall', fixed: true },
            { x: 5, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Prism Triad Relay',
          subtitle: 'Split White light into R, G, and B channels, then align all three diodes.',
          cols: 10, rows: 7, par: 6,
          pieces: [
            { x: 1, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 3, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 3, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'oneway', rot: 0, solRot: 1 },
            { x: 8, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 6, y: 3, type: 'oneway', rot: 0, solRot: 1 },
            { x: 8, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 3, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'oneway', rot: 0, solRot: 1 },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Serpent Mirror Vault',
          subtitle: 'Snake a single Cyan beam through six turns inside a tightly walled vault.',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 4, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 4, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 8, y: 5, type: 'receiver', reqColor: 6, fixed: true },
            { x: 1, y: 3, type: 'wall', fixed: true },
            { x: 3, y: 3, type: 'wall', fixed: true },
            { x: 5, y: 3, type: 'wall', fixed: true },
            { x: 7, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Chromatic Portal Foundry',
          subtitle: 'Teleport White light through a wormhole directly into a dispersing Prism.',
          cols: 10, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'portal', portalId: 'A', fixed: true },
            { x: 3, y: 0, type: 'wall', fixed: true },
            { x: 3, y: 1, type: 'wall', fixed: true },
            { x: 3, y: 2, type: 'wall', fixed: true },
            { x: 3, y: 3, type: 'wall', fixed: true },
            { x: 3, y: 4, type: 'wall', fixed: true },
            { x: 3, y: 5, type: 'wall', fixed: true },
            { x: 3, y: 6, type: 'wall', fixed: true },
            { x: 4, y: 3, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 9, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 9, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 6, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 9, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Triple Synthesis Core',
          subtitle: 'Forge Yellow, Cyan, and Magenta simultaneously from primary emitters.',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 1, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'receiver', reqColor: 3, fixed: true },
            { x: 3, y: 4, type: 'receiver', reqColor: 5, fixed: true },
            { x: 8, y: 0, type: 'emitter', dir: 2, color: 2, fixed: true },
            { x: 8, y: 1, type: 'splitter', rot: 1, solRot: 0 },
            { x: 8, y: 4, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 4, type: 'receiver', reqColor: 6, fixed: true },
            { x: 1, y: 4, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 6, y: 6, type: 'emitter', dir: 0, color: 4, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Recombined White Core',
          subtitle: 'Disperse White light into R, G, and B, then bend all three back into one White receiver!',
          cols: 10, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 1, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 3, type: 'receiver', reqColor: 7, fixed: true },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 7, y: 2, type: 'wall', fixed: true },
            { x: 7, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Wormhole Diode Gauntlet',
          subtitle: 'Thread Yellow and Cyan beams through twin portals and one-way diodes.',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 2, y: 1, type: 'oneway', rot: 0, solRot: 1 },
            { x: 4, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 7, y: 1, type: 'receiver', reqColor: 3, fixed: true },
            { x: 4, y: 3, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 5, type: 'receiver', reqColor: 3, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 5, type: 'oneway', rot: 0, solRot: 1 },
            { x: 5, y: 5, type: 'receiver', reqColor: 6, fixed: true },
            { x: 6, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Spectral Citadel',
          subtitle: 'Separate White light through dichroic filters and wormholes inside the Citadel.',
          cols: 10, rows: 7, par: 7,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'filter', filterColor: 1, rot: 0, solRot: 1 },
            { x: 2, y: 0, type: 'mirror', rot: 1, solRot: 0 },
            { x: 5, y: 0, type: 'portal', portalId: 'A', fixed: true },
            { x: 7, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 9, y: 2, type: 'receiver', reqColor: 1, fixed: true },
            { x: 4, y: 3, type: 'filter', filterColor: 6, rot: 1, solRot: 0 },
            { x: 6, y: 3, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 9, y: 5, type: 'receiver', reqColor: 6, fixed: true },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Solar Foundry Core',
          subtitle: 'World 1 Finale: disperse White light, teleport Red, fuse Yellow, and guide Blue!',
          cols: 10, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0 },
            { x: 4, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 7, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 9, y: 2, type: 'receiver', reqColor: 1, fixed: true },
            { x: 4, y: 3, type: 'receiver', reqColor: 3, fixed: true },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 5, type: 'oneway', rot: 0, solRot: 1 },
            { x: 7, y: 5, type: 'mirror', rot: 1, solRot: 0 },
            { x: 7, y: 4, type: 'receiver', reqColor: 4, fixed: true },
            { x: 3, y: 2, type: 'wall', fixed: true },
            { x: 3, y: 4, type: 'wall', fixed: true },
            { x: 6, y: 2, type: 'wall', fixed: true },
            { x: 6, y: 4, type: 'wall', fixed: true }
          ]
        },

        // --- WORLD 2: CRYO-QUANTUM CITADEL (LEVELS 31 - 66) ---
        {
          title: 'Cryo Triangle Corner',
          subtitle: 'World 2: Right-Triangle Reflectors bounce two sides 90° and block their solid back!',
          cols: 8, rows: 6, par: 2,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 4, y: 1, type: 'tri_mirror', rot: 1, solRot: 2 },
            { x: 4, y: 4, type: 'tri_mirror', rot: 3, solRot: 0 },
            { x: 7, y: 4, type: 'receiver', reqColor: 4, fixed: true },
            { x: 2, y: 3, type: 'wall', fixed: true },
            { x: 6, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Quantum Blast Gate',
          subtitle: 'Hit the Cyan Sensor Relay (⚡) to unlock the linked Quantum Gate!',
          cols: 8, rows: 6, par: 2,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 2, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 0, type: 'tri_mirror', rot: 2, solRot: 1 },
            { x: 5, y: 0, type: 'sensor', gateId: 'A', reqColor: 6, fixed: true },
            { x: 5, y: 2, type: 'gate', gateId: 'A', fixed: true },
            { x: 7, y: 2, type: 'receiver', reqColor: 6, fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Hypotenuse Shield',
          subtitle: 'Use the solid back of a Triangle Reflector to block unwanted Red bleed-through!',
          cols: 8, rows: 6, par: 2,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 2, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 6, y: 2, type: 'receiver', reqColor: 2, fixed: true },
            { x: 6, y: 0, type: 'emitter', dir: 2, color: 2, fixed: true },
            { x: 3, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 7, y: 5, type: 'receiver', reqColor: 1, fixed: true }
          ]
        },
        {
          title: 'Chromatic Phase Shifter',
          subtitle: 'Phase Shifters cycle primary colors (Red → Green → Blue → Red) when active!',
          cols: 8, rows: 6, par: 3,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 2, type: 'converter', rot: 1, solRot: 0 },
            { x: 4, y: 2, type: 'splitter', rot: 0, solRot: 1 },
            { x: 7, y: 2, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 4, type: 'converter', rot: 1, solRot: 0 },
            { x: 4, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 2, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Dual Gate Interlock',
          subtitle: 'Power both Sensor A and Sensor B to open a two-stage security corridor.',
          cols: 9, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 5, y: 1, type: 'sensor', gateId: 'A', reqColor: 2, fixed: true },
            { x: 4, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 5, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 5, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 7, y: 5, type: 'sensor', gateId: 'B', reqColor: 2, fixed: true },
            { x: 7, y: 3, type: 'gate', gateId: 'B', fixed: true },
            { x: 8, y: 3, type: 'receiver', reqColor: 2, fixed: true }
          ]
        },
        {
          title: 'Cryo Triangle Labyrinth',
          subtitle: 'Route Blue light through four corner triangles inside the frozen vault.',
          cols: 9, rows: 7, par: 4,
          pieces: [
            { x: 1, y: 1, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 5, y: 1, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 5, y: 5, type: 'tri_mirror', rot: 1, solRot: 3 },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 2, y: 3, type: 'tri_mirror', rot: 3, solRot: 1 },
            { x: 7, y: 3, type: 'receiver', reqColor: 4, fixed: true },
            { x: 3, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Prismatic Gatekeeper',
          subtitle: 'Disperse White light: use Red to unlock Gate A, Green to unlock Gate B, and Blue to win!',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 5, y: 3, type: 'sensor', gateId: 'B', reqColor: 2, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 4, y: 5, type: 'gate', gateId: 'A', fixed: true },
            { x: 6, y: 5, type: 'gate', gateId: 'B', fixed: true },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Phase Shift Synthesis',
          subtitle: 'Shift a single Red laser into Green and Blue branches to forge White light!',
          cols: 9, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'converter', rot: 1, solRot: 0 },
            { x: 2, y: 0, type: 'mirror', rot: 1, solRot: 0 },
            { x: 6, y: 0, type: 'mirror', rot: 0, solRot: 1 },
            { x: 4, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 3, type: 'receiver', reqColor: 7, fixed: true },
            { x: 4, y: 5, type: 'converter', rot: 1, solRot: 0 },
            { x: 4, y: 6, type: 'mirror', rot: 0, solRot: 1 },
            { x: 5, y: 6, type: 'converter', rot: 1, solRot: 0 },
            { x: 6, y: 6, type: 'mirror', rot: 1, solRot: 0 },
            { x: 3, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Wormhole Gate Loop',
          subtitle: 'Teleport through a quantum portal to unlock a gate behind a solid wall.',
          cols: 9, rows: 7, par: 1,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 5, fixed: true },
            { x: 2, y: 2, type: 'splitter', rot: 0, solRot: 1 },
            { x: 2, y: 4, type: 'portal', portalId: 'A', fixed: true },
            { x: 4, y: 0, type: 'wall', fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 2, type: 'gate', gateId: 'A', fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true },
            { x: 4, y: 6, type: 'wall', fixed: true },
            { x: 6, y: 4, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 5, type: 'sensor', gateId: 'A', reqColor: 5, fixed: true },
            { x: 7, y: 2, type: 'receiver', reqColor: 5, fixed: true }
          ]
        },
        {
          title: 'Tri-Color Gate Matrix',
          subtitle: 'Unlock two chromatic gates in sequence using Triangle Reflectors and Phase Shifters.',
          cols: 10, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 4, y: 1, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 4, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 5, y: 3, type: 'converter', rot: 1, solRot: 0 },
            { x: 6, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 8, y: 5, type: 'sensor', gateId: 'B', reqColor: 2, fixed: true },
            { x: 8, y: 3, type: 'gate', gateId: 'B', fixed: true },
            { x: 9, y: 3, type: 'receiver', reqColor: 2, fixed: true }
          ]
        },
        {
          title: 'Cryo Splitter Diamond',
          subtitle: 'Use Triangle Reflectors to bounce split Cyan beams around central cryo pillars.',
          cols: 9, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'tri_mirror', rot: 1, solRot: 2 },
            { x: 6, y: 3, type: 'receiver', reqColor: 6, fixed: true },
            { x: 4, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 4, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 8, y: 5, type: 'receiver', reqColor: 6, fixed: true },
            { x: 3, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Inverted Diode Gate',
          subtitle: 'Combine a one-way diode with a Quantum Gate sensor relay.',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 2, y: 2, type: 'splitter', rot: 0, solRot: 1 },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 5, y: 5, type: 'oneway', rot: 0, solRot: 1 },
            { x: 7, y: 5, type: 'sensor', gateId: 'A', reqColor: 3, fixed: true },
            { x: 5, y: 2, type: 'gate', gateId: 'A', fixed: true },
            { x: 8, y: 2, type: 'receiver', reqColor: 3, fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Spectral Converter Loop',
          subtitle: 'Chain two Phase Shifters to transform Red light all the way into Blue!',
          cols: 9, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 3, type: 'converter', rot: 1, solRot: 0 },
            { x: 4, y: 3, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 4, y: 5, type: 'converter', rot: 1, solRot: 0 },
            { x: 4, y: 6, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 7, y: 6, type: 'receiver', reqColor: 4, fixed: true },
            { x: 6, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Twin Gate Cross-Lock',
          subtitle: 'Sensor A opens Gate A on the bottom; Sensor B opens Gate B on the top!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 2, y: 3, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 4, y: 3, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 6, y: 1, type: 'gate', gateId: 'B', fixed: true },
            { x: 9, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 3, y: 5, type: 'gate', gateId: 'A', fixed: true },
            { x: 5, y: 5, type: 'splitter', rot: 1, solRot: 0 },
            { x: 5, y: 3, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 7, y: 3, type: 'sensor', gateId: 'B', reqColor: 4, fixed: true },
            { x: 9, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Quantum Prism Gate',
          subtitle: 'Disperse White light: Green opens Gate A while Red and Blue merge into Magenta!',
          cols: 10, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 4, y: 3, type: 'sensor', gateId: 'A', reqColor: 2, fixed: true },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'gate', gateId: 'A', fixed: true },
            { x: 8, y: 1, type: 'tri_mirror', rot: 1, solRot: 2 },
            { x: 8, y: 3, type: 'receiver', reqColor: 5, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 8, y: 5, type: 'tri_mirror', rot: 1, solRot: 3 },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Wormhole Phase Relay',
          subtitle: 'Teleport a Red beam through Portal A, shift it to Green, and ignite the receiver!',
          cols: 10, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 4, y: 0, type: 'wall', fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true },
            { x: 4, y: 6, type: 'wall', fixed: true },
            { x: 5, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 2, type: 'converter', rot: 1, solRot: 0 },
            { x: 8, y: 2, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 8, y: 5, type: 'receiver', reqColor: 2, fixed: true }
          ]
        },
        {
          title: 'Cryo Filter Vault',
          subtitle: 'Filter White light into Blue and Yellow channels using Triangle Reflectors.',
          cols: 10, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'filter', filterColor: 4, rot: 0, solRot: 1 },
            { x: 2, y: 0, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 7, y: 0, type: 'receiver', reqColor: 4, fixed: true },
            { x: 5, y: 3, type: 'filter', filterColor: 3, rot: 1, solRot: 0 },
            { x: 7, y: 3, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 7, y: 5, type: 'receiver', reqColor: 3, fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Sentinel Triangle Grid',
          subtitle: 'Six Triangle Reflectors form a tight zig-zag conduit through the Citadel.',
          cols: 10, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 5, y: 5, type: 'tri_mirror', rot: 1, solRot: 3 },
            { x: 5, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 8, y: 1, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 8, y: 5, type: 'receiver', reqColor: 6, fixed: true },
            { x: 3, y: 3, type: 'wall', fixed: true },
            { x: 6, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Dual Phase Gateways',
          subtitle: 'Shift Blue into Red to open Gate A, then shift Green into Blue to reach the core.',
          cols: 10, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 2, y: 1, type: 'converter', rot: 1, solRot: 0 },
            { x: 5, y: 1, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 3, y: 5, type: 'gate', gateId: 'A', fixed: true },
            { x: 5, y: 5, type: 'converter', rot: 1, solRot: 0 },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Citadel Mid-Core',
          subtitle: 'Milestone 50: Combine Prisms, Quantum Gates, and Wormholes in one circuit.',
          cols: 10, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 5, y: 1, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 4, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 6, y: 3, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 9, y: 1, type: 'receiver', reqColor: 2, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Hypotenuse Crossfire',
          subtitle: 'Use Triangle Reflectors back-to-back to route two beams past each other without mixing.',
          cols: 9, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 4, y: 2, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 4, y: 5, type: 'receiver', reqColor: 1, fixed: true },
            { x: 8, y: 3, type: 'emitter', dir: 3, color: 4, fixed: true },
            { x: 5, y: 3, type: 'tri_mirror', rot: 2, solRot: 1 },
            { x: 5, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Triple Gate Cascade',
          subtitle: 'Master sequential Quantum Gates powered by split Cyan laser branches.',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 4, y: 1, type: 'sensor', gateId: 'A', reqColor: 6, fixed: true },
            { x: 4, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 5, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 5, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 7, y: 5, type: 'sensor', gateId: 'B', reqColor: 6, fixed: true },
            { x: 7, y: 3, type: 'gate', gateId: 'B', fixed: true },
            { x: 9, y: 3, type: 'receiver', reqColor: 6, fixed: true }
          ]
        },
        {
          title: 'Chromatic Tri-Shift',
          subtitle: 'Create Yellow, Cyan, and Magenta from three Red emitters using Phase Shifters!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 3, type: 'converter', rot: 1, solRot: 0 },
            { x: 2, y: 5, type: 'converter', rot: 1, solRot: 0 },
            { x: 3, y: 5, type: 'converter', rot: 1, solRot: 0 },
            { x: 5, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 5, y: 3, type: 'receiver', reqColor: 3, fixed: true },
            { x: 7, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 5, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Wormhole Gate Bridge',
          subtitle: 'Warp a beam across a chasm to power Gate A, then warp a second beam through!',
          cols: 10, rows: 7, par: 0,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 2, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 4, y: 0, type: 'wall', fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true },
            { x: 4, y: 2, type: 'wall', fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true },
            { x: 4, y: 6, type: 'wall', fixed: true },
            { x: 6, y: 1, type: 'portal', portalId: 'A', fixed: true },
            { x: 7, y: 1, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 7, y: 2, type: 'sensor', gateId: 'A', reqColor: 2, fixed: true },
            { x: 0, y: 5, type: 'emitter', dir: 1, color: 5, fixed: true },
            { x: 2, y: 5, type: 'portal', portalId: 'B', fixed: true },
            { x: 6, y: 5, type: 'portal', portalId: 'B', fixed: true },
            { x: 7, y: 5, type: 'gate', gateId: 'A', fixed: true },
            { x: 9, y: 5, type: 'receiver', reqColor: 5, fixed: true }
          ]
        },
        {
          title: 'Prism Diode Fortress',
          subtitle: 'Route all three dispersed prism channels through one-way diodes and triangle corners.',
          cols: 10, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 5, y: 1, type: 'oneway', rot: 0, solRot: 1 },
            { x: 8, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 5, y: 3, type: 'oneway', rot: 0, solRot: 1 },
            { x: 8, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 5, y: 5, type: 'oneway', rot: 0, solRot: 1 },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'White Gate Reactor',
          subtitle: 'Synthesize White light by merging Red, Green, and Blue through a Quantum Gate!',
          cols: 10, rows: 7, par: 1,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 1, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 3, y: 3, type: 'receiver', reqColor: 7, fixed: true },
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 2, fixed: true },
            { x: 9, y: 3, type: 'emitter', dir: 3, color: 4, fixed: true },
            { x: 6, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 4, y: 5, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Cryo Dichroic Matrix',
          subtitle: 'Filter White light into pure R, G, and B lines using Triangle Reflectors.',
          cols: 10, rows: 7, par: 6,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'filter', filterColor: 1, rot: 0, solRot: 1 },
            { x: 2, y: 0, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 8, y: 0, type: 'receiver', reqColor: 1, fixed: true },
            { x: 4, y: 3, type: 'splitter', rot: 0, solRot: 1 },
            { x: 6, y: 3, type: 'filter', filterColor: 2, rot: 1, solRot: 0 },
            { x: 8, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 4, y: 5, type: 'filter', filterColor: 4, rot: 0, solRot: 1 },
            { x: 4, y: 6, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 8, y: 6, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Quantum Relay Citadel',
          subtitle: 'Unlock a linked Quantum Gate across a wormhole to energize a White core.',
          cols: 10, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 2, y: 2, type: 'splitter', rot: 1, solRot: 0 },
            { x: 2, y: 0, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 5, y: 0, type: 'sensor', gateId: 'A', reqColor: 3, fixed: true },
            { x: 4, y: 2, type: 'gate', gateId: 'A', fixed: true },
            { x: 6, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 9, y: 2, type: 'receiver', reqColor: 7, fixed: true },
            { x: 9, y: 0, type: 'emitter', dir: 2, color: 4, fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Hyper-Prism Nexus',
          subtitle: 'Disperse White light, shift Green to Blue, and unlock the Citadel Gate!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 4, y: 3, type: 'converter', rot: 1, solRot: 0 },
            { x: 6, y: 3, type: 'sensor', gateId: 'A', reqColor: 4, fixed: true },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 6, y: 1, type: 'gate', gateId: 'A', fixed: true },
            { x: 9, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 9, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        {
          title: 'Omega Cryo-Quantum Core',
          subtitle: 'Master Triangle Reflectors, Phase Shifters, Gates, Portals & Prisms!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 5, y: 1, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 4, y: 3, type: 'converter', rot: 1, solRot: 0 },
            { x: 6, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 8, y: 3, type: 'receiver', reqColor: 4, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 4, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Optical Beam Combiner',
          subtitle: 'Beam Combiners merge perpendicular beams into one unified output!',
          cols: 9, rows: 7, par: 2,
          pieces: [
            { x: 4, y: 0, type: 'emitter', dir: 2, color: 1, fixed: true },
            { x: 4, y: 6, type: 'emitter', dir: 0, color: 4, fixed: true },
            { x: 4, y: 3, type: 'combiner', rot: 2, solRot: 1 },
            { x: 7, y: 3, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 7, y: 5, type: 'receiver', reqColor: 5, fixed: true },
            { x: 2, y: 2, type: 'wall', fixed: true },
            { x: 2, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Cryo-Inverter Spectrum',
          subtitle: 'Cryo-Inverter Lenses flip colors to their RGB opposite (Red ↔ Cyan, Green ↔ Magenta)!',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 2, type: 'cryo_lens', rot: 1, solRot: 0 },
            { x: 6, y: 2, type: 'splitter', rot: 0, solRot: 1 },
            { x: 8, y: 2, type: 'receiver', reqColor: 6, fixed: true },
            { x: 6, y: 5, type: 'cryo_lens', rot: 0, solRot: 1 },
            { x: 6, y: 6, type: 'receiver', reqColor: 1, fixed: true },
            { x: 4, y: 4, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Combiner Gate Relay',
          subtitle: 'Fuse Red and Green inside a Combiner to forge Yellow and unlock Gate A!',
          cols: 10, rows: 7, par: 3,
          pieces: [
            { x: 3, y: 0, type: 'emitter', dir: 2, color: 1, fixed: true },
            { x: 3, y: 6, type: 'emitter', dir: 0, color: 2, fixed: true },
            { x: 3, y: 3, type: 'combiner', rot: 0, solRot: 1 },
            { x: 5, y: 3, type: 'splitter', rot: 1, solRot: 0 },
            { x: 5, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 7, y: 1, type: 'sensor', gateId: 'A', reqColor: 3, fixed: true },
            { x: 7, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 9, y: 3, type: 'receiver', reqColor: 3, fixed: true }
          ]
        },
        {
          title: 'Inverted Prism Vault',
          subtitle: 'Disperse White light, invert Red to Cyan & Blue to Yellow, and keep Green pure!',
          cols: 10, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 5, y: 1, type: 'cryo_lens', rot: 1, solRot: 0 },
            { x: 8, y: 1, type: 'receiver', reqColor: 6, fixed: true },
            { x: 8, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 5, y: 5, type: 'cryo_lens', rot: 1, solRot: 0 },
            { x: 8, y: 5, type: 'receiver', reqColor: 3, fixed: true }
          ]
        },
        {
          title: 'Cryo Fusion Singularity',
          subtitle: 'Combine Cyan and Red beams inside a Combiner to synthesize pure White light!',
          cols: 10, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 1, type: 'cryo_lens', rot: 1, solRot: 0 },
            { x: 5, y: 1, type: 'tri_mirror', rot: 0, solRot: 2 },
            { x: 5, y: 6, type: 'emitter', dir: 0, color: 1, fixed: true },
            { x: 5, y: 3, type: 'combiner', rot: 3, solRot: 1 },
            { x: 9, y: 3, type: 'receiver', reqColor: 7, fixed: true },
            { x: 3, y: 4, type: 'wall', fixed: true },
            { x: 7, y: 2, type: 'wall', fixed: true }
          ]
        },
        {
          title: 'Apex Quantum Citadel',
          subtitle: 'World 2 Finale (Level 66): Unite Prisms, Cryo Lenses, Gates & Portals!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'tri_mirror', rot: 0, solRot: 1 },
            { x: 4, y: 1, type: 'cryo_lens', rot: 1, solRot: 0 },
            { x: 6, y: 1, type: 'sensor', gateId: 'A', reqColor: 6, fixed: true },
            { x: 6, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 8, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 2, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 },
            { x: 4, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 6, y: 5, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },

        // --- WORLD 3: HYPER-ENTANGLED NEXUS (LEVELS 67 - 78) ---
        // LEVEL 67: Polarizing Cross-Bridge Intro
        {
          title: 'Polarizing Cross-Bridge',
          subtitle: 'World 3: Cross-Bridges (+) let horizontal and vertical lasers cross without mixing!',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true }, // Red E -> (4,3) -> (8,3)
            { x: 4, y: 0, type: 'emitter', dir: 2, color: 4, fixed: true }, // Blue S -> (4,3) -> (4,6)
            { x: 4, y: 3, type: 'bridge', rot: 1, solRot: 0 },
            { x: 8, y: 3, type: 'receiver', reqColor: 1, fixed: true },
            { x: 4, y: 6, type: 'tri_mirror', rot: 2, solRot: 0 }, // S -> E
            { x: 7, y: 6, type: 'receiver', reqColor: 4, fixed: true },
            { x: 2, y: 1, type: 'wall', fixed: true },
            { x: 6, y: 5, type: 'wall', fixed: true }
          ]
        },
        // LEVEL 68: Harmonic Color Amplifier Intro
        {
          title: 'Harmonic Color Amplifier',
          subtitle: 'Amplifiers (+B / +G) inject a secondary color channel into any passing laser!',
          cols: 9, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true }, // Red E
            { x: 3, y: 3, type: 'amplifier', ampColor: 4, rot: 1, solRot: 0 }, // Adds Blue -> Magenta (5)!
            { x: 6, y: 3, type: 'splitter', rot: 0, solRot: 1 }, // E + S
            { x: 8, y: 3, type: 'receiver', reqColor: 5, fixed: true }, // Magenta
            { x: 6, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 }, // S -> E
            { x: 8, y: 5, type: 'receiver', reqColor: 5, fixed: true },
            { x: 4, y: 1, type: 'wall', fixed: true }
          ]
        },
        // LEVEL 69: Quantum Entangled Twins Intro
        {
          title: 'Quantum Entangled Twins',
          subtitle: 'Rotating one entangled piece (⚛) simultaneously rotates its linked twin in 1 move!',
          cols: 9, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 6, fixed: true },
            { x: 3, y: 1, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // Linked to (6,5)
            { x: 3, y: 5, type: 'mirror', rot: 0, solRot: 1 },
            { x: 6, y: 5, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // Rotates with (3,1)!
            { x: 6, y: 2, type: 'receiver', reqColor: 6, fixed: true },
            { x: 4, y: 3, type: 'wall', fixed: true }
          ]
        },
        // LEVEL 70: Dual-Bridge Intersection
        {
          title: 'Dual-Bridge Intersection',
          subtitle: 'Route Red, Green, and Blue lasers across two Cross-Bridges without cross-talk.',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 3, y: 0, type: 'emitter', dir: 2, color: 2, fixed: true },
            { x: 6, y: 6, type: 'emitter', dir: 0, color: 4, fixed: true },
            { x: 3, y: 3, type: 'bridge', rot: 1, solRot: 0 },
            { x: 6, y: 3, type: 'bridge', rot: 1, solRot: 0 },
            { x: 9, y: 3, type: 'receiver', reqColor: 1, fixed: true },
            { x: 3, y: 6, type: 'receiver', reqColor: 2, fixed: true },
            { x: 6, y: 0, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        // LEVEL 71: White Light Amplification
        {
          title: 'White Light Amplification',
          subtitle: 'Chain +Green and +Blue Amplifiers onto a Red laser to forge pure White light!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true }, // Red
            { x: 2, y: 3, type: 'amplifier', ampColor: 2, rot: 1, solRot: 0 }, // -> Yellow (3)
            { x: 5, y: 3, type: 'tri_mirror', rot: 0, solRot: 2 }, // E -> S
            { x: 5, y: 5, type: 'amplifier', ampColor: 4, rot: 0, solRot: 1 }, // rot 1 vertical -> White (7)
            { x: 5, y: 6, type: 'tri_mirror', rot: 2, solRot: 0 }, // S -> E
            { x: 9, y: 6, type: 'receiver', reqColor: 7, fixed: true },
            { x: 7, y: 2, type: 'wall', fixed: true }
          ]
        },
        // LEVEL 72: Entangled Gate Synchronizer
        {
          title: 'Entangled Gate Synchronizer',
          subtitle: 'Use an Entangled Mirror pair to simultaneously power Sensor A and open the path!',
          cols: 10, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 3, fixed: true },
            { x: 2, y: 2, type: 'splitter', rot: 1, solRot: 0 }, // E + N
            { x: 2, y: 0, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // N -> E
            { x: 5, y: 0, type: 'sensor', gateId: 'A', reqColor: 3, fixed: true },
            { x: 5, y: 2, type: 'gate', gateId: 'A', fixed: true },
            { x: 7, y: 2, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // E -> S
            { x: 7, y: 5, type: 'receiver', reqColor: 3, fixed: true }
          ]
        },
        // LEVEL 73: Bridge-Amplifier Synthesis
        {
          title: 'Bridge-Amplifier Synthesis',
          subtitle: 'Cross two amplified beams over a Polarizing Bridge to charge twin Cyan & Magenta cores.',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 1, fixed: true }, // Red E
            { x: 2, y: 3, type: 'amplifier', ampColor: 4, rot: 1, solRot: 0 }, // Magenta E
            { x: 5, y: 0, type: 'emitter', dir: 2, color: 2, fixed: true }, // Green S
            { x: 5, y: 1, type: 'amplifier', ampColor: 4, rot: 0, solRot: 1 }, // Cyan S
            { x: 5, y: 3, type: 'bridge', rot: 1, solRot: 0 },
            { x: 9, y: 3, type: 'receiver', reqColor: 5, fixed: true }, // Magenta
            { x: 5, y: 6, type: 'receiver', reqColor: 6, fixed: true }  // Cyan
          ]
        },
        // LEVEL 74: Entangled Triangle Vault
        {
          title: 'Entangled Triangle Vault',
          subtitle: 'Double-Click (180° flip = 1 move!) an Entangled Triangle pair to align both corners at once!',
          cols: 10, rows: 7, par: 2,
          pieces: [
            { x: 0, y: 1, type: 'emitter', dir: 1, color: 4, fixed: true },
            { x: 4, y: 1, type: 'tri_mirror', rot: 0, solRot: 2, linkGroup: '1' }, // E -> S (180° flip!)
            { x: 4, y: 5, type: 'tri_mirror', rot: 2, solRot: 0 }, // S -> E
            { x: 8, y: 5, type: 'tri_mirror', rot: 1, solRot: 3, linkGroup: '1' }, // E -> N (180° flip!)
            { x: 8, y: 2, type: 'receiver', reqColor: 4, fixed: true },
            { x: 6, y: 3, type: 'wall', fixed: true }
          ]
        },
        // LEVEL 75: Harmonic Wormhole Cross
        {
          title: 'Harmonic Wormhole Cross',
          subtitle: 'Amplify Red to Yellow, warp it through Portal A, and cross a Blue beam over a Bridge!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true },
            { x: 2, y: 2, type: 'amplifier', ampColor: 2, rot: 1, solRot: 0 }, // Yellow
            { x: 4, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 5, y: 0, type: 'wall', fixed: true },
            { x: 5, y: 1, type: 'wall', fixed: true },
            { x: 5, y: 2, type: 'wall', fixed: true },
            { x: 5, y: 3, type: 'wall', fixed: true },
            { x: 5, y: 4, type: 'wall', fixed: true },
            { x: 5, y: 5, type: 'wall', fixed: true },
            { x: 5, y: 6, type: 'wall', fixed: true },
            { x: 6, y: 2, type: 'portal', portalId: 'A', fixed: true },
            { x: 8, y: 0, type: 'emitter', dir: 2, color: 4, fixed: true },
            { x: 8, y: 2, type: 'bridge', rot: 1, solRot: 0 },
            { x: 9, y: 2, type: 'receiver', reqColor: 3, fixed: true },
            { x: 8, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        // LEVEL 76: Tri-Entangled Prism Core
        {
          title: 'Tri-Entangled Prism Core',
          subtitle: 'Disperse White light and align entangled twin mirrors in minimal moves!',
          cols: 10, rows: 7, par: 3,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 },
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0, linkGroup: '1' }, // N -> E
            { x: 7, y: 1, type: 'receiver', reqColor: 1, fixed: true },
            { x: 7, y: 3, type: 'receiver', reqColor: 2, fixed: true },
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1, linkGroup: '2' }, // S -> E
            { x: 7, y: 5, type: 'receiver', reqColor: 4, fixed: true }
          ]
        },
        // LEVEL 77: Nexus Overdrive Matrix
        {
          title: 'Nexus Overdrive Matrix',
          subtitle: 'Combine Amplifiers, Cross-Bridges, Entangled Twins, and Quantum Gates!',
          cols: 10, rows: 7, par: 4,
          pieces: [
            { x: 0, y: 2, type: 'emitter', dir: 1, color: 1, fixed: true }, // Red E
            { x: 2, y: 2, type: 'splitter', rot: 1, solRot: 0 }, // E + N
            { x: 2, y: 0, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // N -> E
            { x: 5, y: 0, type: 'sensor', gateId: 'A', reqColor: 1, fixed: true },
            { x: 4, y: 2, type: 'amplifier', ampColor: 4, rot: 1, solRot: 0 }, // Magenta E
            { x: 6, y: 0, type: 'emitter', dir: 2, color: 2, fixed: true }, // Green S
            { x: 6, y: 2, type: 'bridge', rot: 1, solRot: 0 },
            { x: 7, y: 2, type: 'gate', gateId: 'A', fixed: true },
            { x: 9, y: 2, type: 'receiver', reqColor: 5, fixed: true }, // Magenta
            { x: 6, y: 5, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // S -> W
            { x: 3, y: 5, type: 'receiver', reqColor: 2, fixed: true }  // Green
          ]
        },
        // LEVEL 78: Grand Hyper-Nexus Finale
        {
          title: 'Grand Hyper-Nexus Finale',
          subtitle: 'Master Finale (Level 78): Unite all 3 worlds of optical engineering!',
          cols: 10, rows: 7, par: 5,
          pieces: [
            { x: 0, y: 3, type: 'emitter', dir: 1, color: 7, fixed: true },
            { x: 2, y: 3, type: 'prism', rot: 1, solRot: 0 }, // N: Red, E: Green, S: Blue
            { x: 2, y: 1, type: 'mirror', rot: 1, solRot: 0, linkGroup: '1' }, // N -> E (Red)
            { x: 4, y: 1, type: 'amplifier', ampColor: 2, rot: 1, solRot: 0 }, // Red -> Yellow
            { x: 6, y: 1, type: 'sensor', gateId: 'A', reqColor: 3, fixed: true },
            { x: 5, y: 3, type: 'gate', gateId: 'A', fixed: true },
            { x: 7, y: 3, type: 'bridge', rot: 1, solRot: 0 },
            { x: 9, y: 3, type: 'receiver', reqColor: 2, fixed: true }, // Green
            { x: 2, y: 5, type: 'mirror', rot: 0, solRot: 1, linkGroup: '1' }, // S -> E (Blue)
            { x: 7, y: 5, type: 'tri_mirror', rot: 1, solRot: 3 }, // E -> N (Blue through Bridge!)
            { x: 7, y: 0, type: 'receiver', reqColor: 4, fixed: true } // Blue!
          ]
        }
      ];

      // =========================================================================
      // 6. PURE BEAM SIMULATION & EXACT OPTIMAL PAR SOLVER (BFS)
      // =========================================================================
      function simulateGridState(simGrid, simCols, simRows) {
        const portalMap = {};
        const emitters = [];
        const sensors = [];
        const receiversList = [];

        for (let y = 0; y < simRows; y++) {
          for (let x = 0; x < simCols; x++) {
            const cell = simGrid[y][x];
            if (!cell) continue;
            cell.litColor = 0;
            if (cell.type === 'emitter') emitters.push(cell);
            if (cell.type === 'sensor') sensors.push(cell);
            if (cell.type === 'receiver') receiversList.push(cell);
            if (cell.type === 'portal') {
              if (!portalMap[cell.portalId]) portalMap[cell.portalId] = [];
              portalMap[cell.portalId].push(cell);
            }
          }
        }

        function singlePass(openGates) {
          const segs = [];
          for (const s of sensors) s.litColor = 0;
          for (const r of receiversList) r.litColor = 0;

          const rayQueue = emitters.map((em) => ({
            x: em.x, y: em.y, dir: em.dir, color: em.color, depth: 0
          }));
          const visited = new Set();

          while (rayQueue.length > 0) {
            const ray = rayQueue.shift();
            if (ray.depth > 80 || ray.color === 0) continue;

            const sk = `${ray.x},${ray.y},${ray.dir},${ray.color}`;
            if (visited.has(sk)) continue;
            visited.add(sk);

            const d = DIRS[ray.dir];
            const nx = ray.x + d.dx;
            const ny = ray.y + d.dy;

            if (nx < 0 || nx >= simCols || ny < 0 || ny >= simRows) {
              segs.push({
                x1: ray.x + 0.5, y1: ray.y + 0.5,
                x2: ray.x + 0.5 + d.dx * 0.5, y2: ray.y + 0.5 + d.dy * 0.5,
                color: ray.color
              });
              continue;
            }

            segs.push({
              x1: ray.x + 0.5, y1: ray.y + 0.5,
              x2: nx + 0.5, y2: ny + 0.5,
              color: ray.color
            });

            const target = simGrid[ny][nx];
            if (!target || target.type === 'empty') {
              rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color, depth: ray.depth + 1 });
              continue;
            }

            if (target.type === 'wall' || target.type === 'emitter') continue;

            if (target.type === 'gate') {
              if (openGates.has(target.gateId)) {
                rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'sensor' || target.type === 'receiver') {
              target.litColor = (target.litColor || 0) | ray.color;
              continue;
            }

            if (target.type === 'mirror') {
              const outDir = target.rot % 2 === 0 ? [1, 0, 3, 2][ray.dir] : [3, 2, 1, 0][ray.dir];
              rayQueue.push({ x: nx, y: ny, dir: outDir, color: ray.color, depth: ray.depth + 1 });
              continue;
            }

            if (target.type === 'bridge') {
              if (target.rot % 2 === 0) {
                rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color, depth: ray.depth + 1 });
              } else {
                const outDir = [1, 0, 3, 2][ray.dir];
                rayQueue.push({ x: nx, y: ny, dir: outDir, color: ray.color, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'tri_mirror') {
              const r = (target.rot || 0) % 4;
              let outDir = -1;
              if (r === 0) {
                if (ray.dir === 2) outDir = 1;
                else if (ray.dir === 3) outDir = 0;
              } else if (r === 1) {
                if (ray.dir === 3) outDir = 2;
                else if (ray.dir === 0) outDir = 1;
              } else if (r === 2) {
                if (ray.dir === 0) outDir = 3;
                else if (ray.dir === 1) outDir = 2;
              } else if (r === 3) {
                if (ray.dir === 1) outDir = 0;
                else if (ray.dir === 2) outDir = 3;
              }
              if (outDir !== -1) {
                rayQueue.push({ x: nx, y: ny, dir: outDir, color: ray.color, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'combiner') {
              const outDir = (target.rot || 0) % 4;
              const sideA = (outDir + 1) % 4;
              const sideB = (outDir + 3) % 4;
              if (ray.dir === sideA || ray.dir === sideB) {
                rayQueue.push({ x: nx, y: ny, dir: outDir, color: ray.color, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'cryo_lens') {
              const passHorizontal = target.rot % 2 === 0;
              const dirAllowed = passHorizontal ? (ray.dir === 1 || ray.dir === 3) : (ray.dir === 0 || ray.dir === 2);
              if (dirAllowed) {
                const invColor = (7 ^ ray.color) || 7;
                rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: invColor, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'amplifier') {
              const passHorizontal = target.rot % 2 === 0;
              const dirAllowed = passHorizontal ? (ray.dir === 1 || ray.dir === 3) : (ray.dir === 0 || ray.dir === 2);
              const outColor = dirAllowed ? (ray.color | (target.ampColor || 4)) : ray.color;
              rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: outColor, depth: ray.depth + 1 });
              continue;
            }

            if (target.type === 'splitter') {
              const reflDir = target.rot % 2 === 0 ? [1, 0, 3, 2][ray.dir] : [3, 2, 1, 0][ray.dir];
              rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color, depth: ray.depth + 1 });
              rayQueue.push({ x: nx, y: ny, dir: reflDir, color: ray.color, depth: ray.depth + 1 });
              continue;
            }

            if (target.type === 'filter') {
              const passHorizontal = target.rot % 2 === 0;
              const dirAllowed = passHorizontal ? (ray.dir === 1 || ray.dir === 3) : (ray.dir === 0 || ray.dir === 2);
              if (dirAllowed) {
                const filteredColor = ray.color & target.filterColor;
                if (filteredColor > 0) {
                  rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: filteredColor, depth: ray.depth + 1 });
                }
              }
              continue;
            }

            if (target.type === 'converter') {
              let outColor = ray.color;
              if (target.rot % 2 === 0) {
                outColor = ((ray.color & 1) ? 2 : 0) | ((ray.color & 2) ? 4 : 0) | ((ray.color & 4) ? 1 : 0);
              }
              rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: outColor, depth: ray.depth + 1 });
              continue;
            }

            if (target.type === 'prism') {
              if (target.rot % 2 === 0) {
                if (ray.color === 7) {
                  const leftDir = (ray.dir + 3) % 4;
                  const rightDir = (ray.dir + 1) % 4;
                  rayQueue.push({ x: nx, y: ny, dir: leftDir, color: 1, depth: ray.depth + 1 });
                  rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: 2, depth: ray.depth + 1 });
                  rayQueue.push({ x: nx, y: ny, dir: rightDir, color: 4, depth: ray.depth + 1 });
                } else {
                  const bendDir = (ray.dir + 1) % 4;
                  rayQueue.push({ x: nx, y: ny, dir: bendDir, color: ray.color, depth: ray.depth + 1 });
                }
              } else {
                rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'oneway') {
              if (ray.dir === target.rot) {
                rayQueue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color, depth: ray.depth + 1 });
              }
              continue;
            }

            if (target.type === 'portal') {
              const pair = portalMap[target.portalId] || [];
              const exitNode = pair.find((p) => p.x !== nx || p.y !== ny);
              if (exitNode) {
                rayQueue.push({
                  x: exitNode.x, y: exitNode.y, dir: ray.dir, color: ray.color, depth: ray.depth + 1
                });
              }
              continue;
            }
          }

          const newlyOpen = new Set();
          for (const s of sensors) {
            s.active = s.litColor === s.reqColor;
            if (s.active) newlyOpen.add(s.gateId);
          }
          return { segs, newlyOpen };
        }

        let openGates = new Set();
        let res = singlePass(openGates);
        for (let iter = 0; iter < 4; iter++) {
          let changed = false;
          for (const gid of res.newlyOpen) {
            if (!openGates.has(gid)) {
              openGates.add(gid);
              changed = true;
            }
          }
          if (!changed) break;
          res = singlePass(openGates);
        }

        const allSolved = receiversList.length > 0 && receiversList.every((r) => r.litColor === r.reqColor);
        return { segs: res.segs, openGates, receiversList, allSolved };
      }

      function getPieceMod(cell) {
        return ['oneway', 'tri_mirror', 'combiner'].includes(cell.type) ? 4 : 2;
      }

      function isRotatablePiece(cell) {
        if (!cell || cell.fixed) return false;
        return ['mirror', 'tri_mirror', 'combiner', 'cryo_lens', 'bridge', 'amplifier', 'splitter', 'filter', 'prism', 'oneway', 'converter'].includes(cell.type);
      }

      // Computes exact minimum moves (accounting for 90° single rotate, 180° double-rotate = 1 move, and entangled groups!)
      function computeExactLevelPar(lvl) {
        const sCols = lvl.cols;
        const sRows = lvl.rows;
        const sGrid = Array.from({ length: sRows }, (_, y) =>
          Array.from({ length: sCols }, (_, x) => ({ x, y, type: 'empty' }))
        );
        const rotatables = [];
        for (const p of lvl.pieces) {
          const clone = { ...p };
          sGrid[p.y][p.x] = clone;
          if (isRotatablePiece(clone)) {
            rotatables.push(clone);
          }
        }
        if (rotatables.length === 0) return lvl.par || 1;

        // Group entangled pieces so each independent control group has 1 state entry
        const groups = [];
        const visitedIdx = new Set();
        for (let i = 0; i < rotatables.length; i++) {
          if (visitedIdx.has(i)) continue;
          const p = rotatables[i];
          if (p.linkGroup) {
            const members = [];
            for (let j = i; j < rotatables.length; j++) {
              if (rotatables[j].linkGroup === p.linkGroup) {
                visitedIdx.add(j);
                members.push(rotatables[j]);
              }
            }
            const mod = Math.max(...members.map(getPieceMod));
            groups.push({ members, mod });
          } else {
            visitedIdx.add(i);
            groups.push({ members: [p], mod: getPieceMod(p) });
          }
        }

        const startState = groups.map(() => 0);
        const encode = (st) => st.join(',');
        const queue = [{ state: startState, dist: 0 }];
        const seen = new Set([encode(startState)]);
        let head = 0;

        while (head < queue.length && head < 18000) {
          const { state, dist } = queue[head++];
          // Apply offsets
          for (let g = 0; g < groups.length; g++) {
            const grp = groups[g];
            for (const m of grp.members) {
              const baseRot = m.rot || 0;
              m.rot = (baseRot + state[g]) % getPieceMod(m);
            }
          }
          const check = simulateGridState(sGrid, sCols, sRows);
          // Restore base rots
          for (const p of lvl.pieces) {
            if (typeof p.rot === 'number') sGrid[p.y][p.x].rot = p.rot;
          }
          if (check.allSolved) return Math.max(1, dist);

          // Expand 1-move transitions (any delta 1..mod-1 counts as 1 move because 180° double-rotate is 1 move!)
          for (let g = 0; g < groups.length; g++) {
            const mod = groups[g].mod;
            for (let delta = 1; delta < mod; delta++) {
              const next = state.slice();
              next[g] = (next[g] + delta) % mod;
              const key = encode(next);
              if (!seen.has(key)) {
                seen.add(key);
                queue.push({ state: next, dist: dist + 1 });
              }
            }
          }
        }
        return lvl.par || 1;
      }

      // Pre-calibrate every level's `par` at startup so it is 100% mathematically accurate!
      for (let i = 0; i < LEVELS.length; i++) {
        LEVELS[i].par = computeExactLevelPar(LEVELS[i]);
      }

      // =========================================================================
      // 7. BLOOKET-STYLE 3-SLOT SAVE SYSTEM + PERSISTENT PROGRESS
      // =========================================================================
      let activeSlotIdx = 0;
      let saveSlots = [null, null, null];

      function loadSlotsFromStorage() {
        try {
          const raw = localStorage.getItem(SLOTS_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length === 3) {
              saveSlots = parsed;
            }
          }
        } catch (e) {}

        // Migrate legacy progress into Slot 1 if all slots are empty and legacy data exists
        if (!saveSlots[0] && !saveSlots[1] && !saveSlots[2]) {
          const legacyHigh = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10);
          const legacyStars = localStorage.getItem(LEVEL_STARS_KEY);
          const legacyTime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0');
          if (legacyHigh > 1 || legacyStars || legacyTime > 5) {
            let parsedStars = {};
            try { if (legacyStars) parsedStars = JSON.parse(legacyStars) || {}; } catch (e) {}
            saveSlots[0] = {
              name: 'Slot 1 (Auto-Migrated)',
              highestLevel: Math.max(1, legacyHigh || 1),
              levelStars: parsedStars,
              playtime: legacyTime || 0,
              updatedAt: Date.now()
            };
            persistSlots();
          }
        }
      }

      function persistSlots() {
        try {
          localStorage.setItem(SLOTS_KEY, JSON.stringify(saveSlots));
        } catch (e) {}
      }

      let highestLevelReached = Math.max(1, parseInt(localStorage.getItem(HIGHSCORE_KEY) || '1', 10) || 1);
      let levelStarsMap = {};
      try {
        const rawStars = localStorage.getItem(LEVEL_STARS_KEY);
        if (rawStars) levelStarsMap = JSON.parse(rawStars) || {};
      } catch (e) {}

      let seenTutorials = {};
      try {
        const rawSeen = localStorage.getItem(SEEN_TUT_KEY);
        if (rawSeen) seenTutorials = JSON.parse(rawSeen) || {};
      } catch (e) {}

      let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
      let playtimeSaveTimer = 0;

      loadSlotsFromStorage();
      if (saveSlots[activeSlotIdx]) {
        highestLevelReached = saveSlots[activeSlotIdx].highestLevel || 1;
        levelStarsMap = { ...(saveSlots[activeSlotIdx].levelStars || {}) };
        totalPlaytime = saveSlots[activeSlotIdx].playtime || 0;
      }

      function getTotalStars(mapObj = levelStarsMap) {
        return Object.values(mapObj).reduce((sum, v) => sum + (Number(v) || 0), 0);
      }

      function saveProgress() {
        try {
          localStorage.setItem(HIGHSCORE_KEY, String(highestLevelReached));
          localStorage.setItem(LEVEL_STARS_KEY, JSON.stringify(levelStarsMap));
          localStorage.setItem(STARS_KEY, String(getTotalStars()));
          localStorage.setItem(SEEN_TUT_KEY, JSON.stringify(seenTutorials));
          if (!saveSlots[activeSlotIdx]) {
            saveSlots[activeSlotIdx] = { name: `Save Slot ${activeSlotIdx + 1}` };
          }
          saveSlots[activeSlotIdx].highestLevel = highestLevelReached;
          saveSlots[activeSlotIdx].levelStars = { ...levelStarsMap };
          saveSlots[activeSlotIdx].playtime = Math.floor(totalPlaytime);
          saveSlots[activeSlotIdx].updatedAt = Date.now();
          persistSlots();
        } catch (e) {}
      }

      function savePlaytime() {
        try {
          localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
          if (saveSlots[activeSlotIdx]) {
            saveSlots[activeSlotIdx].playtime = Math.floor(totalPlaytime);
            persistSlots();
          }
        } catch (e) {}
      }

      function activateSaveSlot(slotIndex, createFresh = false) {
        activeSlotIdx = slotIndex;
        if (createFresh || !saveSlots[slotIndex]) {
          saveSlots[slotIndex] = {
            name: `Save Slot ${slotIndex + 1}`,
            highestLevel: 1,
            levelStars: {},
            playtime: 0,
            updatedAt: Date.now()
          };
          persistSlots();
        }
        const slot = saveSlots[slotIndex];
        highestLevelReached = Math.max(1, slot.highestLevel || 1);
        levelStarsMap = { ...(slot.levelStars || {}) };
        totalPlaytime = slot.playtime || 0;
        saveProgress();
      }

      let gameState = 'menu'; // 'menu' | 'levelselect' | 'playing' | 'tutorial' | 'solved'
      let currentLevelIdx = 0;
      let grid = [];
      let cols = 7;
      let rows = 5;
      let moves = 0;
      let moveHistory = [];
      let beamSegments = [];
      let receivers = [];
      let previouslyLitCount = 0;
      let hintTile = null;
      let hintTimer = 0;
      let particles = [];
      let animTime = 0;
      let doubleRotateMode = false; // Toggleable 180° flip mode (also triggered by Double-Click or Shift+Click)

      let tutorialQueue = [];
      let activeTutorialKey = null;
      let tutorialOpenedAt = 0;

      let boardX = 0;
      let boardY = 0;
      let tileSize = 64;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      function getCurrentWorldTheme() {
        if (currentLevelIdx >= 66) return WORLD_THEMES[3];
        if (currentLevelIdx >= 30) return WORLD_THEMES[2];
        return WORLD_THEMES[1];
      }

      // =========================================================================
      // 8. TOP HUD BAR & OVERLAYS
      // =========================================================================
      const topBar = document.createElement('div');
      topBar.style.cssText = `
        position: absolute; top: 0; left: 0; right: 0; height: 54px;
        background: linear-gradient(180deg, rgba(28, 20, 17, 0.97) 0%, rgba(15, 11, 9, 0.94) 100%);
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 12px; z-index: 20;
        border-bottom: 1px solid rgba(251, 191, 36, 0.32);
        box-shadow: 0 4px 16px rgba(0,0,0,0.45); color: #f8fafc;
      `;

      const statsLeft = document.createElement('div');
      statsLeft.style.cssText = 'display: flex; align-items: center; gap: 10px; font-size: 12.5px; font-weight: 800;';

      const worldBadgeEl = document.createElement('div');
      const levelBadgeEl = document.createElement('div');
      const movesBadgeEl = document.createElement('div');
      const starsBadgeEl = document.createElement('div');
      const timeEl = document.createElement('div');
      timeEl.style.cssText = 'font-size: 11px; font-weight: 600; color: #94a3b8;';

      statsLeft.appendChild(worldBadgeEl);
      statsLeft.appendChild(levelBadgeEl);
      statsLeft.appendChild(movesBadgeEl);
      statsLeft.appendChild(starsBadgeEl);
      statsLeft.appendChild(timeEl);

      const controlsRight = document.createElement('div');
      controlsRight.style.cssText = 'display: flex; align-items: center; gap: 5px;';

      const baseBtnStyle = `
        background: rgba(245, 158, 11, 0.15); color: #fef3c7;
        border: 1px solid rgba(251, 191, 36, 0.36); border-radius: 8px;
        padding: 6px 8px; font-size: 11px; font-weight: 700;
        cursor: pointer; transition: all 0.15s ease;
      `;

      const flipModeBtn = document.createElement('button');
      flipModeBtn.textContent = '↻ 90° (D:180°)';
      flipModeBtn.title = 'Toggle 180° Double-Rotate Mode (Counts as 1 Move! Or Double-Click / Shift+Click any tile)';
      flipModeBtn.style.cssText = baseBtnStyle;

      const guideBtn = document.createElement('button');
      guideBtn.textContent = '🎥 Guide';
      guideBtn.style.cssText = baseBtnStyle;

      const levelsBtn = document.createElement('button');
      levelsBtn.textContent = `☰ Worlds (${LEVELS.length})`;
      levelsBtn.style.cssText = baseBtnStyle;

      const hintBtn = document.createElement('button');
      hintBtn.textContent = '💡 Hint';
      hintBtn.style.cssText = baseBtnStyle;

      const undoBtn = document.createElement('button');
      undoBtn.textContent = '↩ Undo';
      undoBtn.style.cssText = baseBtnStyle;

      const resetBtn = document.createElement('button');
      resetBtn.textContent = '↻ Reset';
      resetBtn.style.cssText = baseBtnStyle;

      const muteBtn = document.createElement('button');
      muteBtn.style.cssText = baseBtnStyle;

      const fsBtn = document.createElement('button');
      fsBtn.textContent = '⛶ Full';
      fsBtn.style.cssText = baseBtnStyle;

      controlsRight.appendChild(flipModeBtn);
      controlsRight.appendChild(guideBtn);
      controlsRight.appendChild(levelsBtn);
      controlsRight.appendChild(hintBtn);
      controlsRight.appendChild(undoBtn);
      controlsRight.appendChild(resetBtn);
      controlsRight.appendChild(muteBtn);
      controlsRight.appendChild(fsBtn);

      topBar.appendChild(statsLeft);
      topBar.appendChild(controlsRight);
      container.appendChild(topBar);

      const stage = document.createElement('div');
      stage.style.cssText = `
        position: absolute; top: 54px; left: 0; right: 0; bottom: 0;
        overflow: hidden; background: radial-gradient(circle at center, #231915 0%, #0b0807 100%);
      `;
      container.appendChild(stage);

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      stage.appendChild(canvas);

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: absolute; inset: 0; top: 54px;
        background: rgba(10, 9, 14, 0.88); backdrop-filter: blur(8px);
        display: flex; align-items: center; justify-content: center;
        z-index: 15; padding: 14px; color: #f8fafc; overflow-y: auto;
      `;
      container.appendChild(overlay);

      function formatPlaytime(seconds) {
        const totalSec = Math.floor(seconds);
        const hrs = Math.floor(totalSec / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
        return `${mins}m ${String(secs).padStart(2, '0')}s`;
      }

      function applyWorldThemeUI() {
        const theme = getCurrentWorldTheme();
        topBar.style.background = `linear-gradient(180deg, ${theme.bgTop} 0%, ${theme.bgBottom} 100%)`;
        topBar.style.borderBottomColor = theme.accentSoft;
        stage.style.background = theme.stageBg;

        [guideBtn, levelsBtn, hintBtn, undoBtn, resetBtn, muteBtn, fsBtn].forEach((b) => {
          b.style.background = theme.btnBg;
          b.style.color = theme.btnText;
          b.style.borderColor = theme.accentSoft;
        });

        if (doubleRotateMode) {
          flipModeBtn.style.background = '#c084fc';
          flipModeBtn.style.color = '#07040e';
          flipModeBtn.style.borderColor = '#f3e8ff';
          flipModeBtn.textContent = '⇄ 180° FLIP ON';
        } else {
          flipModeBtn.style.background = theme.btnBg;
          flipModeBtn.style.color = theme.btnText;
          flipModeBtn.style.borderColor = theme.accentSoft;
          flipModeBtn.textContent = '↻ 90° (D:180°)';
        }

        worldBadgeEl.innerHTML = `<span style="padding:2px 8px;border-radius:999px;font-size:10px;background:rgba(255,255,255,0.08);border:1px solid ${theme.accent};color:${theme.accent};">${theme.shortTag}</span>`;
      }

      function updateHud() {
        applyWorldThemeUI();
        const theme = getCurrentWorldTheme();
        const lvl = LEVELS[currentLevelIdx] || LEVELS[0];
        const parColor = moves <= lvl.par ? '#4ade80' : moves <= lvl.par + 2 ? '#facc15' : '#f87171';
        levelBadgeEl.innerHTML = `<span style="color:${theme.accent};">Lvl ${currentLevelIdx + 1}/${LEVELS.length}</span>`;
        movesBadgeEl.innerHTML = `Moves: <span style="color:${parColor};">${moves}</span> <span style="color:#94a3b8;font-size:11px;">(Par ${lvl.par})</span>`;
        starsBadgeEl.innerHTML = `⭐ <span style="color:#facc15;">${getTotalStars()}/${LEVELS.length * 3}</span>`;
        timeEl.textContent = `⏱ ${formatPlaytime(totalPlaytime)}`;
        muteBtn.textContent = isMuted ? '🔇' : '🔊';
      }

      // =========================================================================
      // 9. REPEATING VIDEO TUTORIAL MODAL ENGINE
      // =========================================================================
      function showTutorialModal(key, browseMode = false) {
        const tut = MECHANIC_TUTORIALS[key];
        if (!tut) return;

        seenTutorials[key] = true;
        saveProgress();

        activeTutorialKey = key;
        tutorialOpenedAt = performance.now();
        gameState = 'tutorial';
        overlay.style.display = 'flex';

        const allKeys = Object.keys(MECHANIC_TUTORIALS);
        overlay.innerHTML = `
          <div style="max-width: 520px; width: 100%; background: rgba(13, 16, 28, 0.98); border: 2px solid ${tut.accent}; border-radius: 20px; padding: 18px 22px; box-shadow: 0 24px 64px rgba(0,0,0,0.85); text-align: center;">
            <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; background: rgba(255,255,255,0.08); color: ${tut.accent}; font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; margin-bottom: 8px;">
              <span>${browseMode ? 'OPTICAL FIELD MANUAL' : 'NEW OPTICAL FEATURE UNLOCKED'}</span>
              <span>•</span>
              <span>${tut.world}</span>
            </div>

            <h2 style="margin: 0 0 6px; font-size: 20px; font-weight: 900; color: #f8fafc;">${tut.title}</h2>
            <p style="margin: 0 0 12px; font-size: 12.5px; color: #cbd5e1; line-height: 1.5;">${tut.desc}</p>

            <div style="position: relative; background: #060812; border: 1px solid rgba(148,163,184,0.28); border-radius: 14px; padding: 8px; margin-bottom: 12px;">
              <div style="position: absolute; top: 10px; left: 12px; display: flex; align-items: center; gap: 6px; font-size: 10px; font-weight: 800; color: #ff3b5c;">
                <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #ff3b5c;"></span>
                <span>REPEATING DEMO VIDEO</span>
              </div>
              <canvas id="plg-tut-video" width="440" height="170" style="width: 100%; height: 170px; display: block; border-radius: 8px;"></canvas>
            </div>

            ${browseMode ? `
              <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin-bottom: 12px;">
                ${allKeys.map(k => `
                  <button class="plg-tut-tab" data-tkey="${k}" style="padding: 4px 8px; border-radius: 7px; font-size: 10px; font-weight: 700; cursor: pointer; border: 1px solid ${k === key ? tut.accent : 'rgba(148,163,184,0.25)'}; background: ${k === key ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.8)'}; color: #e2e8f0;">
                    ${MECHANIC_TUTORIALS[k].title.split(' ').slice(-1)[0]}
                  </button>
                `).join('')}
              </div>
            ` : ''}

            <button id="plg-tut-dismiss" style="width: 100%; padding: 11px; border: none; border-radius: 12px; background: ${tut.accent}; color: #060812; font-size: 13.5px; font-weight: 900; cursor: pointer;">
              ${tutorialQueue.length > 0 ? 'NEXT COMPONENT ▶ (Space)' : 'GOT IT — CONTINUE PUZZLE (Space)'}
            </button>
          </div>
        `;

        if (browseMode) {
          overlay.querySelectorAll('.plg-tut-tab').forEach(btn => {
            btn.addEventListener('click', () => {
              showTutorialModal(btn.getAttribute('data-tkey'), true);
            });
          });
        }

        overlay.querySelector('#plg-tut-dismiss')?.addEventListener('click', dismissTutorialModal);
      }

      function dismissTutorialModal() {
        if (tutorialQueue.length > 0) {
          const nextKey = tutorialQueue.shift();
          showTutorialModal(nextKey, false);
        } else {
          activeTutorialKey = null;
          overlay.style.display = 'none';
          gameState = 'playing';
          traceBeams();
        }
      }

      function checkAndTriggerNewTutorials(lvl) {
        const foundKeys = [];
        const seenInLevel = new Set();

        for (const p of lvl.pieces) {
          const candidateKeys = [];
          if (p.type === 'sensor' || p.type === 'gate') candidateKeys.push('sensor_gate');
          else if (MECHANIC_TUTORIALS[p.type]) candidateKeys.push(p.type);
          if (p.linkGroup) candidateKeys.push('entangled');

          for (const tutKey of candidateKeys) {
            if (!seenTutorials[tutKey] && !seenInLevel.has(tutKey)) {
              seenInLevel.add(tutKey);
              foundKeys.push(tutKey);
            }
          }
        }

        if (foundKeys.length > 0) {
          const first = foundKeys.shift();
          tutorialQueue = foundKeys;
          showTutorialModal(first, false);
        }
      }

      // =========================================================================
      // 10. LIVE BEAM TRACING & LEVEL COMPLETION
      // =========================================================================
      function traceBeams() {
        const sim = simulateGridState(grid, cols, rows);

        const mergedMap = new Map();
        for (const s of sim.segs) {
          const forward = s.x1 < s.x2 || (s.x1 === s.x2 && s.y1 <= s.y2);
          const key = forward
            ? `${s.x1},${s.y1}->${s.x2},${s.y2}`
            : `${s.x2},${s.y2}->${s.x1},${s.y1}`;
          if (mergedMap.has(key)) {
            mergedMap.get(key).color |= s.color;
          } else {
            mergedMap.set(key, { ...s });
          }
        }

        beamSegments = Array.from(mergedMap.values());
        receivers = sim.receiversList;

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const cell = grid[y][x];
            if (cell && cell.type === 'gate') {
              cell.isOpen = sim.openGates.has(cell.gateId);
            }
          }
        }

        let litCount = 0;
        for (const r of receivers) {
          r.solved = r.litColor === r.reqColor;
          if (r.solved) litCount++;
        }

        if (gameState === 'playing') {
          if (litCount > previouslyLitCount) {
            playReceiverLockSound(litCount);
          }
          previouslyLitCount = litCount;

          if (receivers.length > 0 && litCount === receivers.length) {
            onLevelSolved();
          }
        }
      }

      function spawnBurst(gx, gy, hexColor, count = 18) {
        const px = boardX + (gx + 0.5) * tileSize;
        const py = boardY + (gy + 0.5) * tileSize;
        for (let i = 0; i < count; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 40 + Math.random() * 140;
          particles.push({
            x: px, y: py,
            vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
            r: 2 + Math.random() * 3, color: hexColor,
            life: 0.45 + Math.random() * 0.3, maxLife: 0.75
          });
        }
      }

      function onLevelSolved() {
        gameState = 'solved';
        hintTile = null;
        playSolveFanfare();

        const lvl = LEVELS[currentLevelIdx];
        const earnedStars = moves <= lvl.par ? 3 : moves <= lvl.par + 2 ? 2 : 1;

        const prevBestStars = levelStarsMap[currentLevelIdx] || 0;
        if (earnedStars > prevBestStars) {
          levelStarsMap[currentLevelIdx] = earnedStars;
        }
        if (currentLevelIdx + 2 > highestLevelReached) {
          highestLevelReached = Math.min(LEVELS.length, currentLevelIdx + 2);
        }
        saveProgress();
        savePlaytime();
        updateHud();

        for (const r of receivers) {
          const meta = COLOR_META[r.reqColor] || COLOR_META[7];
          spawnBurst(r.x, r.y, meta.hex, 24);
        }

        setTimeout(() => {
          if (gameState === 'solved') showSolvedOverlay(earnedStars);
        }, 420);
      }

      // =========================================================================
      // 11. LEVEL LOADING, SINGLE/DOUBLE ROTATION, UNDO & OPTIMAL HINT
      // =========================================================================
      function loadLevel(idx, triggerTutorials = true) {
        currentLevelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
        const lvl = LEVELS[currentLevelIdx];
        cols = lvl.cols;
        rows = lvl.rows;
        moves = 0;
        moveHistory = [];
        hintTile = null;
        hintTimer = 0;
        particles = [];
        previouslyLitCount = 0;

        grid = Array.from({ length: rows }, (_, y) =>
          Array.from({ length: cols }, (_, x) => ({ x, y, type: 'empty' }))
        );

        for (const p of lvl.pieces) {
          grid[p.y][p.x] = {
            ...p,
            visualAngle: (p.rot || 0) * (Math.PI / 2)
          };
        }

        resize();
        gameState = 'playing';
        overlay.style.display = 'none';
        traceBeams();
        updateHud();

        if (triggerTutorials) {
          checkAndTriggerNewTutorials(lvl);
        }
      }

      // `delta` = +1 (90° CW), -1 (90° CCW), or +2 (180° Double-Rotate = 1 single move!)
      function rotateTile(x, y, delta = 1, recordHistory = true) {
        if (gameState !== 'playing') return;
        const cell = grid[y]?.[x];
        if (!isRotatablePiece(cell)) return;

        // Collect all affected tiles (either just [cell] or all tiles sharing `cell.linkGroup`)
        const affected = [];
        if (cell.linkGroup) {
          for (let gy = 0; gy < rows; gy++) {
            for (let gx = 0; gx < cols; gx++) {
              const candidate = grid[gy][gx];
              if (candidate && candidate.linkGroup === cell.linkGroup && isRotatablePiece(candidate)) {
                affected.push(candidate);
              }
            }
          }
        } else {
          affected.push(cell);
        }

        const snapshots = affected.map((t) => ({ x: t.x, y: t.y, prevRot: t.rot || 0 }));
        let anyChanged = false;

        for (const t of affected) {
          const mod = getPieceMod(t);
          const prevRot = t.rot || 0;
          const nextRot = (((prevRot + delta) % mod) + mod) % mod;
          if (nextRot !== prevRot) anyChanged = true;
          t.rot = nextRot;
        }

        // If a 2-state piece was double-rotated 180°, it wraps back to identical orientation—treat as a 90° toggle so double-clicking a 2-state mirror still feels responsive!
        if (!anyChanged && Math.abs(delta) === 2) {
          for (const t of affected) {
            const mod = getPieceMod(t);
            t.rot = ((t.rot || 0) + 1) % mod;
          }
        }

        if (recordHistory) {
          moveHistory.push(snapshots);
          moves += 1; // Both 90° rotate and 180° double-rotate count as 1 move!
        }

        if (hintTile && hintTile.x === x && hintTile.y === y && cell.rot === cell.solRot) {
          hintTile = null;
        }

        playRotateSound(delta > 0, Math.abs(delta) === 2);
        for (const t of affected) {
          spawnBurst(t.x, t.y, getCurrentWorldTheme().accent, 7);
        }
        traceBeams();
        updateHud();
      }

      function undoMove() {
        if (gameState !== 'playing' || moveHistory.length === 0) return;
        const snapshots = moveHistory.pop();
        for (const snap of snapshots) {
          const cell = grid[snap.y]?.[snap.x];
          if (cell) cell.rot = snap.prevRot;
        }
        moves = Math.max(0, moves - 1);
        playUndoSound();
        traceBeams();
        updateHud();
      }

      function triggerHint() {
        if (gameState !== 'playing') return;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const cell = grid[y][x];
            if (isRotatablePiece(cell) && typeof cell.solRot === 'number' && cell.rot !== cell.solRot) {
              hintTile = { x, y };
              hintTimer = 3.2;
              playTone(880, 'sine', 0.18, 0.08, 1174);
              return;
            }
          }
        }
      }

      // =========================================================================
      // 12. UI OVERLAYS (START + 3-SLOT SAVE MANAGER, 3-WORLD SELECT, SOLVED)
      // =========================================================================
      function showStartOverlay() {
        gameState = 'menu';
        overlay.style.display = 'flex';
        const isCompact = (container.clientWidth || 720) < 620;

        const slotsHtml = saveSlots.map((slot, sIdx) => {
          const isSelected = sIdx === activeSlotIdx;
          const starsCount = slot ? getTotalStars(slot.levelStars || {}) : 0;
          const lvlNum = slot ? Math.min(LEVELS.length, slot.highestLevel || 1) : 1;
          const timeStr = slot ? formatPlaytime(slot.playtime || 0) : '0m 00s';

          return `
            <div class="plg-slot-card" data-slot="${sIdx}" style="
              background: ${isSelected ? 'rgba(56, 189, 248, 0.16)' : 'rgba(10, 9, 16, 0.85)'};
              border: 1.5px solid ${isSelected ? '#38bdf8' : 'rgba(255,255,255,0.12)'};
              border-radius: 11px; padding: 8px 10px; text-align: left; cursor: pointer;
              display: flex; flex-direction: column; justify-content: space-between; gap: 5px;
            ">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 11px; font-weight: 800; color: ${isSelected ? '#38bdf8' : '#e2e8f0'};">
                  ${isSelected ? '▶ ' : ''}SLOT ${sIdx + 1}
                </span>
                ${slot ? `<span style="font-size: 10px; color: #facc15; font-weight: 800;">⭐ ${starsCount}</span>` : `<span style="font-size: 9.5px; color: #64748b;">EMPTY</span>`}
              </div>
              <div style="font-size: 10.5px; color: ${slot ? '#cbd5e1' : '#64748b'};">
                ${slot ? `Lvl ${lvlNum}/${LEVELS.length} • ${timeStr}` : 'Click to Start New Save'}
              </div>
              <div style="display: flex; gap: 4px; margin-top: 2px;">
                <button class="plg-slot-reset" data-slot="${sIdx}" style="flex: 1; padding: 3px 5px; font-size: 9.5px; font-weight: 700; border-radius: 6px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.06); color: #cbd5e1; cursor: pointer;">
                  ${slot ? 'Reset' : 'Create'}
                </button>
                ${slot ? `<button class="plg-slot-del" data-slot="${sIdx}" style="padding: 3px 6px; font-size: 9.5px; font-weight: 700; border-radius: 6px; border: 1px solid rgba(248,113,113,0.3); background: rgba(248,113,113,0.12); color: #fca5a5; cursor: pointer;">✕</button>` : ''}
              </div>
            </div>
          `;
        }).join('');

        overlay.innerHTML = `
          <div style="max-width: 780px; width: 100%; background: rgba(16, 15, 24, 0.96); border: 1px solid rgba(56, 189, 248, 0.38); border-radius: 20px; padding: 18px 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.8); box-sizing: border-box;">
            <div style="display: flex; flex-direction: ${isCompact ? 'column' : 'row'}; align-items: center; gap: ${isCompact ? '14px' : '20px'}; text-align: ${isCompact ? 'center' : 'left'};">
              <div style="flex: 0 0 auto; width: ${isCompact ? '100%' : '255px'}; max-width: ${isCompact ? '330px' : '255px'}; height: ${isCompact ? '155px' : '246px'}; border-radius: 16px; overflow: hidden; border: 2px solid rgba(56, 189, 248, 0.5); box-shadow: 0 14px 34px rgba(0,0,0,0.65); background: #07060d; position: relative;">
                <img src="${COVER_ART_URL}" alt="Prism Laser Grid Cover" style="display: block; width: 100%; height: 100%; object-fit: cover;" />
                <div style="position: absolute; bottom: 8px; left: 8px; right: 8px; background: rgba(7,6,13,0.82); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 4px 8px; display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 800;">
                  <span style="color: #94a3b8;">SLOT ${activeSlotIdx + 1} STARS</span>
                  <span style="color: #facc15;">⭐ ${getTotalStars()}/${LEVELS.length * 3}</span>
                </div>
              </div>

              <div style="flex: 1; min-width: 0; width: 100%;">
                <div style="font-size: 10px; font-weight: 800; letter-spacing: 1.6px; color: #c084fc; margin-bottom: 3px;">
                  78 PUZZLES • 3 WORLDS • EXACT OPTIMAL PARS
                </div>
                <h2 style="margin: 0 0 5px; font-size: ${isCompact ? '24px' : '28px'}; line-height: 1.08; font-weight: 900; background: linear-gradient(90deg, #ff3b5c, #facc15, #38bdf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                  PRISM LASER GRID
                </h2>
                <p style="margin: 0 0 10px; color: #cbd5e1; font-size: 12px; line-height: 1.42;">
                  Click to rotate 90° or <strong>Double-Click / Shift+Click (D)</strong> to <strong>180° Double-Rotate in 1 move</strong>! Every new optical feature opens a looping video guide.
                </p>

                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; text-align: left; background: rgba(10, 9, 16, 0.82); border: 1px solid rgba(255,255,255,0.1); padding: 8px 10px; border-radius: 11px; font-size: 10px; margin-bottom: 10px; color: #e2e8f0; line-height: 1.38;">
                  <div><strong style="color: #fbbf24;">W1 (1–30):</strong> Solar<br><span style="color: #94a3b8;">Mirrors, Splitters, Prisms, Portals</span></div>
                  <div><strong style="color: #38bdf8;">W2 (31–66):</strong> Cryo<br><span style="color: #94a3b8;">Triangles, Gates, Combiners, Lenses</span></div>
                  <div><strong style="color: #c084fc;">W3 (67–78):</strong> Nexus<br><span style="color: #94a3b8;">Cross-Bridges, Amplifiers, Twins</span></div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-bottom: 9px;">
                  ${slotsHtml}
                </div>

                <div style="display: flex; gap: 6px; margin-bottom: 10px;">
                  <button id="plg-export-save" style="flex: 1; padding: 6px 8px; font-size: 10.5px; font-weight: 700; color: #bae6fd; background: rgba(56,189,248,0.12); border: 1px solid rgba(56,189,248,0.3); border-radius: 8px; cursor: pointer;">
                    ⬇ Export Save (.json)
                  </button>
                  <button id="plg-import-save" style="flex: 1; padding: 6px 8px; font-size: 10.5px; font-weight: 700; color: #e9d5ff; background: rgba(192,132,252,0.12); border: 1px solid rgba(192,132,252,0.3); border-radius: 8px; cursor: pointer;">
                    ⬆ Import Save (.json)
                  </button>
                  <input id="plg-import-file" type="file" accept=".json" style="display: none;" />
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1.45fr; gap: 9px;">
                  <button id="plg-select-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 800; color: #e2e8f0; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 11px; cursor: pointer;">
                    ☰ ${LEVELS.length} LEVELS
                  </button>
                  <button id="plg-play-btn" style="padding: 10px 16px; font-size: 13.5px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #ef4444, #0284c7, #9333ea); border: none; border-radius: 11px; cursor: pointer; box-shadow: 0 8px 24px rgba(56, 189, 248, 0.35);">
                    ▶ PLAY LEVEL ${Math.min(LEVELS.length, highestLevelReached)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;

        overlay.querySelectorAll('.plg-slot-card').forEach((card) => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            const sIdx = parseInt(card.getAttribute('data-slot'), 10);
            activateSaveSlot(sIdx, !saveSlots[sIdx]);
            updateHud();
            showStartOverlay();
          });
        });

        overlay.querySelectorAll('.plg-slot-reset').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const sIdx = parseInt(btn.getAttribute('data-slot'), 10);
            activateSaveSlot(sIdx, true);
            updateHud();
            showStartOverlay();
          });
        });

        overlay.querySelectorAll('.plg-slot-del').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const sIdx = parseInt(btn.getAttribute('data-slot'), 10);
            saveSlots[sIdx] = null;
            persistSlots();
            if (sIdx === activeSlotIdx) {
              highestLevelReached = 1;
              levelStarsMap = {};
              totalPlaytime = 0;
            }
            updateHud();
            showStartOverlay();
          });
        });

        overlay.querySelector('#plg-export-save')?.addEventListener('click', () => {
          saveProgress();
          const payload = JSON.stringify({
            game: 'prism-laser-grid',
            slot: activeSlotIdx + 1,
            data: saveSlots[activeSlotIdx]
          }, null, 2);
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `prism-laser-grid-slot${activeSlotIdx + 1}.json`;
          a.click();
          URL.revokeObjectURL(url);
        });

        const fileInput = overlay.querySelector('#plg-import-file');
        overlay.querySelector('#plg-import-save')?.addEventListener('click', () => fileInput?.click());
        fileInput?.addEventListener('change', (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result || '{}'));
              const slotData = parsed.data || parsed;
              if (typeof slotData.highestLevel === 'number') {
                saveSlots[activeSlotIdx] = {
                  name: slotData.name || `Save Slot ${activeSlotIdx + 1}`,
                  highestLevel: Math.max(1, Math.min(LEVELS.length, slotData.highestLevel)),
                  levelStars: slotData.levelStars || {},
                  playtime: Number(slotData.playtime) || 0,
                  updatedAt: Date.now()
                };
                activateSaveSlot(activeSlotIdx, false);
                updateHud();
                showStartOverlay();
              }
            } catch (err) {}
          };
          reader.readAsText(file);
        });

        overlay.querySelector('#plg-select-btn')?.addEventListener('click', () => {
          const w = currentLevelIdx >= 66 ? 3 : currentLevelIdx >= 30 ? 2 : 1;
          showLevelSelectOverlay(w);
        });
        overlay.querySelector('#plg-play-btn')?.addEventListener('click', () => {
          if (!saveSlots[activeSlotIdx]) activateSaveSlot(activeSlotIdx, true);
          loadLevel(Math.min(LEVELS.length - 1, highestLevelReached - 1), true);
        });
      }

      function showLevelSelectOverlay(selectedWorld = 1) {
        gameState = 'levelselect';
        overlay.style.display = 'flex';
        const startIdx = selectedWorld === 3 ? 66 : selectedWorld === 2 ? 30 : 0;
        const endIdx = selectedWorld === 3 ? LEVELS.length : selectedWorld === 2 ? 66 : 30;
        const worldSlice = LEVELS.slice(startIdx, endIdx);
        const borderCol = selectedWorld === 3 ? 'rgba(192,132,252,0.5)' : selectedWorld === 2 ? 'rgba(56,189,248,0.45)' : 'rgba(251,191,36,0.45)';

        overlay.innerHTML = `
          <div style="max-width: 680px; width: 100%; background: rgba(16, 15, 24, 0.97); border: 1px solid ${borderCol}; border-radius: 20px; padding: 18px 22px; box-shadow: 0 24px 60px rgba(0,0,0,0.8); text-align: center;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; flex-wrap: wrap;">
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <button id="plg-tab-w1" style="padding: 6px 11px; border-radius: 9px; font-size: 11.5px; font-weight: 800; cursor: pointer; border: 1px solid #fbbf24; background: ${selectedWorld === 1 ? 'rgba(251,191,36,0.25)' : 'transparent'}; color: ${selectedWorld === 1 ? '#fef08a' : '#94a3b8'};">
                  ☀️ W1 (1–30)
                </button>
                <button id="plg-tab-w2" style="padding: 6px 11px; border-radius: 9px; font-size: 11.5px; font-weight: 800; cursor: pointer; border: 1px solid #38bdf8; background: ${selectedWorld === 2 ? 'rgba(56,189,248,0.25)' : 'transparent'}; color: ${selectedWorld === 2 ? '#e0f2fe' : '#94a3b8'};">
                  ❄️ W2 (31–66)
                </button>
                <button id="plg-tab-w3" style="padding: 6px 11px; border-radius: 9px; font-size: 11.5px; font-weight: 800; cursor: pointer; border: 1px solid #c084fc; background: ${selectedWorld === 3 ? 'rgba(192,132,252,0.25)' : 'transparent'}; color: ${selectedWorld === 3 ? '#f3e8ff' : '#94a3b8'};">
                  ⚛️ W3 (67–${LEVELS.length})
                </button>
              </div>
              <span style="font-size: 12px; font-weight: 800; color: #facc15;">⭐ ${getTotalStars()} / ${LEVELS.length * 3}</span>
            </div>

            <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 7px; margin-bottom: 14px;">
              ${worldSlice.map((_, offset) => {
                const idx = startIdx + offset;
                const unlocked = idx + 1 <= highestLevelReached;
                const stars = levelStarsMap[idx] || 0;
                const starStr = unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '🔒';
                const tileBg = selectedWorld === 3 ? 'rgba(32, 16, 52, 0.9)' : selectedWorld === 2 ? 'rgba(14, 30, 52, 0.9)' : 'rgba(38, 27, 22, 0.9)';
                return `
                  <button class="plg-lvl-btn" data-idx="${idx}" style="
                    padding: 8px 4px; border-radius: 10px; cursor: pointer;
                    border: 2px solid ${idx === currentLevelIdx ? '#38bdf8' : unlocked ? 'rgba(148,163,184,0.24)' : 'rgba(255,255,255,0.07)'};
                    background: ${unlocked ? tileBg : 'rgba(12, 11, 18, 0.7)'};
                    color: ${unlocked ? '#ffffff' : '#64748b'};
                  ">
                    <div style="font-size: 14px; font-weight: 800;">${idx + 1}</div>
                    <div style="font-size: 10.5px; color: ${stars > 0 ? '#facc15' : '#64748b'}; margin-top: 2px;">${starStr}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <button id="plg-back-home" style="padding: 9px 18px; font-size: 12.5px; font-weight: 800; color: #e2e8f0; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 10px; cursor: pointer;">
              ← BACK TO COVER & SAVES
            </button>
          </div>
        `;

        overlay.querySelector('#plg-tab-w1')?.addEventListener('click', () => showLevelSelectOverlay(1));
        overlay.querySelector('#plg-tab-w2')?.addEventListener('click', () => showLevelSelectOverlay(2));
        overlay.querySelector('#plg-tab-w3')?.addEventListener('click', () => showLevelSelectOverlay(3));
        overlay.querySelectorAll('.plg-lvl-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const i = parseInt(btn.getAttribute('data-idx'), 10);
            loadLevel(i, true);
          });
        });
        overlay.querySelector('#plg-back-home')?.addEventListener('click', showStartOverlay);
      }

      function showSolvedOverlay(earnedStars) {
        const lvl = LEVELS[currentLevelIdx];
        const isFinalLevel = currentLevelIdx >= LEVELS.length - 1;
        const isWorld2Unlock = currentLevelIdx === 29;
        const isWorld3Unlock = currentLevelIdx === 65;

        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 450px; width: 100%; background: rgba(16, 15, 24, 0.97); border: 1px solid rgba(74, 222, 128, 0.45); border-radius: 20px; padding: 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.8); text-align: center;">
            <div style="font-size: 32px; letter-spacing: 4px; color: #facc15; margin-bottom: 4px;">
              ${'★'.repeat(earnedStars)}${'☆'.repeat(3 - earnedStars)}
            </div>
            <h2 style="margin: 0 0 4px; font-size: 23px; font-weight: 800; color: #4ade80;">
              ${isFinalLevel ? `ALL ${LEVELS.length} LEVELS SOLVED!` : isWorld3Unlock ? 'WORLD 3 UNLOCKED!' : isWorld2Unlock ? 'WORLD 2 UNLOCKED!' : 'CIRCUIT SYNCHRONIZED!'}
            </h2>
            <p style="margin: 0 0 14px; color: #94a3b8; font-size: 13px;">
              Level ${currentLevelIdx + 1}: <strong style="color:#fff;">${lvl.title}</strong>
            </p>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: rgba(10, 9, 16, 0.85); border-radius: 12px; padding: 12px 10px; margin-bottom: 16px; border: 1px solid rgba(255, 255, 255, 0.12);">
              <div>
                <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Moves</div>
                <div style="font-size: 20px; font-weight: 800; color: ${moves <= lvl.par ? '#4ade80' : '#facc15'};">${moves}</div>
              </div>
              <div>
                <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Optimal Par</div>
                <div style="font-size: 20px; font-weight: 800; color: #38bdf8;">${lvl.par}</div>
              </div>
              <div>
                <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Total Stars</div>
                <div style="font-size: 20px; font-weight: 800; color: #facc15;">⭐ ${getTotalStars()}</div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1.55fr; gap: 10px;">
              <button id="plg-replay-btn" style="padding: 12px 14px; font-size: 13.5px; font-weight: 800; color: #e2e8f0; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 10px; cursor: pointer;">
                ↻ RETRY (R)
              </button>
              <button id="plg-next-btn" style="padding: 12px 16px; font-size: 14px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #0284c7, #10b981); border: none; border-radius: 10px; cursor: pointer; box-shadow: 0 8px 20px rgba(16, 185, 129, 0.35);">
                ${isFinalLevel ? '☰ LEVEL SELECT' : isWorld3Unlock ? 'ENTER WORLD 3 ▶' : isWorld2Unlock ? 'ENTER WORLD 2 ▶' : 'NEXT LEVEL ▶ (Space)'}
              </button>
            </div>
          </div>
        `;

        overlay.querySelector('#plg-replay-btn')?.addEventListener('click', () => loadLevel(currentLevelIdx, false));
        overlay.querySelector('#plg-next-btn')?.addEventListener('click', () => {
          if (isFinalLevel) showLevelSelectOverlay(3);
          else loadLevel(currentLevelIdx + 1, true);
        });
      }

      // =========================================================================
      // 13. CANVAS RENDERING (OPTICAL TILES, BRIDGES, AMPLIFIERS, ENTANGLEMENT)
      // =========================================================================
      function resize() {
        const stageW = Math.max(320, stage.clientWidth || container.clientWidth || 800);
        const stageH = Math.max(260, stage.clientHeight || (container.clientHeight ? container.clientHeight - 54 : 560));
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = stageW * dpr;
        canvas.height = stageH * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const headerReserve = 64;
        const availW = stageW - 48;
        const availH = stageH - headerReserve - 36;
        tileSize = Math.max(34, Math.min(82, Math.floor(Math.min(availW / cols, availH / rows))));

        boardX = Math.floor((stageW - cols * tileSize) / 2);
        boardY = Math.floor(headerReserve + (availH - rows * tileSize) / 2);
      }

      function drawEntanglementTethers() {
        const groups = {};
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const cell = grid[y][x];
            if (cell && cell.linkGroup) {
              if (!groups[cell.linkGroup]) groups[cell.linkGroup] = [];
              groups[cell.linkGroup].push({
                cx: boardX + (x + 0.5) * tileSize,
                cy: boardY + (y + 0.5) * tileSize
              });
            }
          }
        }
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        for (const [gId, nodes] of Object.entries(groups)) {
          if (nodes.length < 2) continue;
          ctx.strokeStyle = gId === '2' ? 'rgba(56, 189, 248, 0.45)' : 'rgba(192, 132, 252, 0.52)';
          for (let i = 0; i < nodes.length - 1; i++) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].cx, nodes[i].cy);
            ctx.lineTo(nodes[i + 1].cx, nodes[i + 1].cy);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      function drawTileBase(x, y, cell) {
        const theme = getCurrentWorldTheme();
        const px = boardX + x * tileSize;
        const py = boardY + y * tileSize;
        const pad = 2.5;

        ctx.fillStyle = (x + y) % 2 === 0 ? theme.tileEven : theme.tileOdd;
        ctx.beginPath();
        ctx.roundRect(px + pad, py + pad, tileSize - pad * 2, tileSize - pad * 2, 8);
        ctx.fill();

        if (isRotatablePiece(cell)) {
          ctx.strokeStyle = cell.linkGroup ? '#c084fc' : theme.accentSoft;
          ctx.lineWidth = cell.linkGroup ? 2 : 1.5;
          ctx.stroke();

          ctx.fillStyle = cell.linkGroup ? '#c084fc' : theme.accent;
          ctx.beginPath();
          ctx.arc(px + tileSize - 8, py + 8, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        if (hintTile && hintTile.x === x && hintTile.y === y && hintTimer > 0) {
          const pulse = 0.5 + 0.5 * Math.sin(animTime * 8);
          ctx.strokeStyle = `rgba(250, 204, 21, ${0.45 + 0.5 * pulse})`;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }

      function drawOpticalPieces() {
        const isW3 = currentLevelIdx >= 66;
        const isW2 = currentLevelIdx >= 30 && !isW3;

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const cell = grid[y][x];
            drawTileBase(x, y, cell);
            if (!cell || cell.type === 'empty') continue;

            const cx = boardX + (x + 0.5) * tileSize;
            const cy = boardY + (y + 0.5) * tileSize;
            const r = tileSize * 0.34;

            const targetAng = (cell.rot || 0) * (Math.PI / 2);
            if (typeof cell.visualAngle !== 'number') cell.visualAngle = targetAng;
            let diff = targetAng - cell.visualAngle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            cell.visualAngle += diff * 0.28;

            ctx.save();
            ctx.translate(cx, cy);

            if (cell.type === 'wall') {
              const wSize = tileSize * 0.78;
              ctx.fillStyle = isW3 ? '#241438' : isW2 ? '#162844' : '#1e293b';
              ctx.strokeStyle = isW3 ? '#c084fc' : isW2 ? '#38bdf8' : '#475569';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(-wSize / 2, -wSize / 2, wSize, wSize, 7);
              ctx.fill();
              ctx.stroke();

              ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
              ctx.beginPath();
              ctx.moveTo(-wSize * 0.28, -wSize * 0.28);
              ctx.lineTo(wSize * 0.28, wSize * 0.28);
              ctx.moveTo(wSize * 0.28, -wSize * 0.28);
              ctx.lineTo(-wSize * 0.28, wSize * 0.28);
              ctx.stroke();
            } else if (cell.type === 'emitter') {
              const meta = COLOR_META[cell.color] || COLOR_META[7];
              ctx.rotate(cell.dir * (Math.PI / 2));
              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = meta.hex;
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = meta.hex;
              ctx.fillRect(-5, -r * 1.18, 10, r * 0.55);
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
              ctx.fill();
            } else if (cell.type === 'receiver') {
              const meta = COLOR_META[cell.reqColor] || COLOR_META[7];
              const lit = cell.solved;
              ctx.strokeStyle = meta.hex;
              ctx.lineWidth = lit ? 4 : 2.5;
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
              ctx.stroke();

              ctx.fillStyle = lit ? meta.hex : 'rgba(15, 23, 42, 0.9)';
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = lit ? '#050816' : meta.hex;
              ctx.font = `800 ${Math.max(11, Math.floor(tileSize * 0.24))}px sans-serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(meta.short, 0, 1);
            } else if (cell.type === 'mirror') {
              ctx.rotate(cell.visualAngle - Math.PI / 4);
              ctx.strokeStyle = '#94a3b8';
              ctx.lineWidth = 6;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(-r * 1.05, 0);
              ctx.lineTo(r * 1.05, 0);
              ctx.stroke();

              ctx.strokeStyle = '#e0f2fe';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(-r * 0.98, 0);
              ctx.lineTo(r * 0.98, 0);
              ctx.stroke();
            } else if (cell.type === 'bridge') {
              ctx.rotate(cell.visualAngle);
              ctx.strokeStyle = '#c084fc';
              ctx.lineWidth = 3.5;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(-r * 1.02, 0);
              ctx.lineTo(r * 1.02, 0);
              ctx.moveTo(0, -r * 1.02);
              ctx.lineTo(0, r * 1.02);
              ctx.stroke();

              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = '#e9d5ff';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            } else if (cell.type === 'amplifier') {
              const meta = COLOR_META[cell.ampColor || 4] || COLOR_META[4];
              ctx.rotate(cell.visualAngle);
              ctx.strokeStyle = meta.hex;
              ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.roundRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7, 6);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = meta.hex;
              ctx.font = `900 ${Math.max(10, Math.floor(tileSize * 0.22))}px sans-serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(`+${meta.short}`, 0, 1);
            } else if (cell.type === 'tri_mirror') {
              ctx.rotate(cell.visualAngle);
              const s = r * 1.05;
              ctx.fillStyle = 'rgba(30, 58, 95, 0.92)';
              ctx.strokeStyle = '#64748b';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(-s, -s);
              ctx.lineTo(-s, s);
              ctx.lineTo(s, s);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              ctx.strokeStyle = '#7dd3fc';
              ctx.lineWidth = 4;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(-s * 0.92, -s * 0.92);
              ctx.lineTo(s * 0.92, s * 0.92);
              ctx.stroke();
            } else if (cell.type === 'combiner') {
              ctx.rotate(cell.visualAngle);
              ctx.strokeStyle = '#e879f9';
              ctx.fillStyle = 'rgba(232, 121, 249, 0.22)';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(-r * 0.95, r * 0.72);
              ctx.lineTo(0, -r * 0.98);
              ctx.lineTo(r * 0.95, r * 0.72);
              ctx.lineTo(0, r * 0.2);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            } else if (cell.type === 'cryo_lens') {
              ctx.rotate(cell.visualAngle);
              ctx.strokeStyle = '#2dd4bf';
              ctx.fillStyle = 'rgba(45, 212, 191, 0.22)';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.ellipse(0, 0, r * 0.42, r * 1.08, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            } else if (cell.type === 'sensor') {
              const meta = COLOR_META[cell.reqColor] || COLOR_META[6];
              const gCol = cell.gateId === 'B' ? '#e879f9' : '#38bdf8';
              ctx.strokeStyle = cell.active ? '#4ade80' : gCol;
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(0, -r);
              ctx.lineTo(r, 0);
              ctx.lineTo(0, r);
              ctx.lineTo(-r, 0);
              ctx.closePath();
              ctx.fillStyle = cell.active ? meta.hex : 'rgba(15, 23, 42, 0.92)';
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = cell.active ? '#050816' : meta.hex;
              ctx.font = `800 ${Math.max(10, Math.floor(tileSize * 0.22))}px sans-serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(`⚡${cell.gateId}`, 0, 1);
            } else if (cell.type === 'gate') {
              const gCol = cell.gateId === 'B' ? '#e879f9' : '#38bdf8';
              const s = tileSize * 0.38;
              ctx.strokeStyle = gCol;
              ctx.lineWidth = 2.5;
              if (cell.isOpen) {
                ctx.setLineDash([4, 4]);
                ctx.strokeRect(-s, -s, s * 2, s * 2);
                ctx.setLineDash([]);
              } else {
                ctx.fillStyle = cell.gateId === 'B' ? 'rgba(192, 38, 211, 0.28)' : 'rgba(2, 132, 199, 0.32)';
                ctx.fillRect(-s, -s, s * 2, s * 2);
                ctx.strokeRect(-s, -s, s * 2, s * 2);
                ctx.beginPath();
                ctx.moveTo(-s, 0);
                ctx.lineTo(s, 0);
                ctx.moveTo(0, -s);
                ctx.lineTo(0, s);
                ctx.stroke();
              }
              ctx.fillStyle = '#ffffff';
              ctx.font = '800 10px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(cell.gateId, 0, 0);
            } else if (cell.type === 'converter') {
              ctx.rotate(cell.visualAngle);
              const active = cell.rot % 2 === 0;
              ctx.strokeStyle = active ? '#facc15' : '#64748b';
              ctx.fillStyle = active ? 'rgba(250, 204, 21, 0.16)' : 'rgba(100, 116, 139, 0.1)';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              if (active) {
                ctx.fillStyle = '#ff3b5c';
                ctx.beginPath(); ctx.arc(0, -r * 0.42, 3.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#22e559';
                ctx.beginPath(); ctx.arc(r * 0.38, r * 0.25, 3.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#38bdf8';
                ctx.beginPath(); ctx.arc(-r * 0.38, r * 0.25, 3.2, 0, Math.PI * 2); ctx.fill();
              }
            } else if (cell.type === 'splitter') {
              ctx.rotate(cell.visualAngle - Math.PI / 4);
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
              ctx.lineWidth = 5;
              ctx.setLineDash([5, 4]);
              ctx.beginPath();
              ctx.moveTo(-r * 1.05, 0);
              ctx.lineTo(r * 1.05, 0);
              ctx.stroke();
              ctx.setLineDash([]);

              ctx.fillStyle = '#38bdf8';
              ctx.beginPath();
              ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
              ctx.fill();
            } else if (cell.type === 'filter') {
              const meta = COLOR_META[cell.filterColor] || COLOR_META[1];
              ctx.rotate(cell.visualAngle);
              ctx.fillStyle = meta.hex;
              ctx.globalAlpha = 0.85;
              ctx.beginPath();
              ctx.roundRect(-3.5, -r * 1.05, 7, r * 2.1, 3);
              ctx.fill();
              ctx.globalAlpha = 1;
            } else if (cell.type === 'prism') {
              ctx.rotate(cell.visualAngle);
              const active = cell.rot % 2 === 0;
              ctx.strokeStyle = active ? '#f8fafc' : '#64748b';
              ctx.fillStyle = active ? 'rgba(248, 250, 252, 0.18)' : 'rgba(100, 116, 139, 0.1)';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              for (let i = 0; i < 3; i++) {
                const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
                const px = Math.cos(a) * r * 1.05;
                const py = Math.sin(a) * r * 1.05;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            } else if (cell.type === 'oneway') {
              ctx.rotate(cell.visualAngle);
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 3;
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              ctx.beginPath();
              ctx.moveTo(-r * 0.65, r * 0.35);
              ctx.lineTo(0, -r * 0.45);
              ctx.lineTo(r * 0.65, r * 0.35);
              ctx.stroke();
            } else if (cell.type === 'portal') {
              const swirl = animTime * 3.2;
              ctx.strokeStyle = cell.portalId === 'B' ? '#f43f5e' : '#c084fc';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.88, swirl, swirl + Math.PI * 1.45);
              ctx.stroke();

              ctx.strokeStyle = '#38bdf8';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(0, 0, r * 0.56, -swirl * 1.3, -swirl * 1.3 + Math.PI * 1.45);
              ctx.stroke();
            }

            ctx.restore();
          }
        }
      }

      function drawLaserBeams() {
        ctx.save();
        ctx.lineCap = 'round';
        const pulseWidth = 1 + 0.14 * Math.sin(animTime * 9);

        for (const seg of beamSegments) {
          const meta = COLOR_META[seg.color] || COLOR_META[7];
          const x1 = boardX + seg.x1 * tileSize;
          const y1 = boardY + seg.y1 * tileSize;
          const x2 = boardX + seg.x2 * tileSize;
          const y2 = boardY + seg.y2 * tileSize;

          ctx.strokeStyle = meta.glow;
          ctx.lineWidth = 11 * pulseWidth;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.strokeStyle = meta.hex;
          ctx.lineWidth = 5 * pulseWidth;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.restore();
      }

      function draw() {
        const theme = getCurrentWorldTheme();
        const stageW = stage.clientWidth || container.clientWidth || 800;
        const stageH = stage.clientHeight || (container.clientHeight ? container.clientHeight - 54 : 560);

        ctx.fillStyle = theme.bgBottom;
        ctx.fillRect(0, 0, stageW, stageH);

        ctx.strokeStyle = theme.gridLine;
        ctx.lineWidth = 1;
        for (let gx = 0; gx < stageW; gx += 40) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, stageH);
          ctx.stroke();
        }
        for (let gy = 0; gy < stageH; gy += 40) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(stageW, gy);
          ctx.stroke();
        }

        const lvl = LEVELS[currentLevelIdx];
        if (lvl) {
          ctx.textAlign = 'center';
          ctx.fillStyle = '#f8fafc';
          ctx.font = '800 17.5px sans-serif';
          ctx.fillText(`LEVEL ${currentLevelIdx + 1}: ${lvl.title.toUpperCase()}`, stageW / 2, 26);

          ctx.fillStyle = '#94a3b8';
          ctx.font = '600 12px sans-serif';
          ctx.fillText(lvl.subtitle, stageW / 2, 46);
        }

        ctx.strokeStyle = theme.accentSoft;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(boardX - 4, boardY - 4, cols * tileSize + 8, rows * tileSize + 8, 12);
        ctx.stroke();

        drawEntanglementTethers();
        drawOpticalPieces();
        drawLaserBeams();

        for (const pt of particles) {
          ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // =========================================================================
      // 14. MAIN LOOP & INPUT HANDLERS (SINGLE ROTATE + 180° DOUBLE-ROTATE = 1 MOVE)
      // =========================================================================
      let animId = null;
      let lastTime = performance.now();
      let lastClickInfo = { x: -1, y: -1, time: 0 };

      function loop(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        animTime += dt;

        if (hintTimer > 0) {
          hintTimer = Math.max(0, hintTimer - dt);
          if (hintTimer === 0) hintTile = null;
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.life -= dt;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        if (gameState === 'playing') {
          totalPlaytime += dt;
          playtimeSaveTimer += dt;
          if (playtimeSaveTimer >= 5) {
            playtimeSaveTimer = 0;
            savePlaytime();
          }
          timeEl.textContent = `⏱ ${formatPlaytime(totalPlaytime)}`;
        }

        if (gameState === 'tutorial' && activeTutorialKey) {
          const vidCanvas = overlay.querySelector('#plg-tut-video');
          const tut = MECHANIC_TUTORIALS[activeTutorialKey];
          if (vidCanvas && tut) {
            const vctx = vidCanvas.getContext('2d');
            const elapsed = (now - tutorialOpenedAt) / 1000;
            tut.renderVideo(vctx, vidCanvas.width, vidCanvas.height, elapsed);
          }
        }

        draw();
        animId = requestAnimationFrame(loop);
      }

      function handleCanvasClick(e, forceDelta = null) {
        if (gameState !== 'playing') return;
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const gx = Math.floor((mx - boardX) / tileSize);
        const gy = Math.floor((my - boardY) / tileSize);

        if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
          if (forceDelta !== null) {
            rotateTile(gx, gy, forceDelta, true);
            return;
          }
          const now = performance.now();
          const isQuickDoubleClick =
            lastClickInfo.x === gx &&
            lastClickInfo.y === gy &&
            (now - lastClickInfo.time) < 280;

          if (isQuickDoubleClick) {
            // Undo the first 90° click so the double-click results in a clean 180° rotation for 1 single move!
            undoMove();
            rotateTile(gx, gy, 2, true);
            lastClickInfo = { x: -1, y: -1, time: 0 };
          } else if (e.shiftKey || doubleRotateMode) {
            rotateTile(gx, gy, 2, true);
            lastClickInfo = { x: -1, y: -1, time: 0 };
          } else {
            rotateTile(gx, gy, 1, true);
            lastClickInfo = { x: gx, y: gy, time: now };
          }
        }
      }

      const onPointerDown = (e) => {
        if (e.button === 2) return;
        if (e.button === 1) {
          e.preventDefault();
          handleCanvasClick(e, 2);
          return;
        }
        handleCanvasClick(e, null);
      };

      const onContextMenu = (e) => {
        e.preventDefault();
        handleCanvasClick(e, -1);
      };

      const onKeyDown = (e) => {
        const key = e.key.toLowerCase();
        if (gameState === 'tutorial') {
          if (e.code === 'Space' || key === 'enter' || key === 'escape') {
            e.preventDefault();
            dismissTutorialModal();
          }
          return;
        }
        if (key === 'd') {
          doubleRotateMode = !doubleRotateMode;
          updateHud();
        } else if (key === 'z') {
          e.preventDefault();
          undoMove();
        } else if (key === 'r') {
          e.preventDefault();
          loadLevel(currentLevelIdx, false);
        } else if (key === 'h') {
          e.preventDefault();
          triggerHint();
        } else if (key === 'm') {
          isMuted = !isMuted;
          localStorage.setItem(MUTE_KEY, isMuted ? '1' : '0');
          updateHud();
        } else if (gameState === 'solved' && (e.code === 'Space' || key === 'enter')) {
          e.preventDefault();
          if (currentLevelIdx < LEVELS.length - 1) loadLevel(currentLevelIdx + 1, true);
          else showLevelSelectOverlay(3);
        }
      };

      const onGuideClick = () => {
        const lvl = LEVELS[currentLevelIdx];
        let defaultKey = 'mirror';
        if (lvl) {
          for (const p of lvl.pieces) {
            if (p.linkGroup) { defaultKey = 'entangled'; break; }
            if (p.type === 'sensor' || p.type === 'gate') { defaultKey = 'sensor_gate'; break; }
            if (MECHANIC_TUTORIALS[p.type]) { defaultKey = p.type; break; }
          }
        }
        showTutorialModal(defaultKey, true);
      };

      const onFlipModeClick = () => {
        doubleRotateMode = !doubleRotateMode;
        updateHud();
      };

      const onLevelsClick = () => {
        if (gameState === 'levelselect') {
          overlay.style.display = 'none';
          gameState = 'playing';
        } else {
          const w = currentLevelIdx >= 66 ? 3 : currentLevelIdx >= 30 ? 2 : 1;
          showLevelSelectOverlay(w);
        }
      };

      const onHintClick = () => triggerHint();
      const onUndoClick = () => undoMove();
      const onResetClick = () => loadLevel(currentLevelIdx, false);
      const onMuteClick = () => {
        isMuted = !isMuted;
        localStorage.setItem(MUTE_KEY, isMuted ? '1' : '0');
        updateHud();
      };

      const onFsClick = () => {
        if (!document.fullscreenElement) {
          container.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      };

      const onFullscreenChange = () => {
        fsBtn.textContent = document.fullscreenElement ? '🗗 Exit' : '⛶ Full';
        resize();
      };

      const onBeforeUnload = () => {
        saveProgress();
        savePlaytime();
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('contextmenu', onContextMenu);
      flipModeBtn.addEventListener('click', onFlipModeClick);
      guideBtn.addEventListener('click', onGuideClick);
      levelsBtn.addEventListener('click', onLevelsClick);
      hintBtn.addEventListener('click', onHintClick);
      undoBtn.addEventListener('click', onUndoClick);
      resetBtn.addEventListener('click', onResetClick);
      muteBtn.addEventListener('click', onMuteClick);
      fsBtn.addEventListener('click', onFsClick);

      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', resize);
      document.addEventListener('fullscreenchange', onFullscreenChange);
      window.addEventListener('beforeunload', onBeforeUnload);

      resize();
      updateHud();
      showStartOverlay();
      animId = requestAnimationFrame(loop);

      return function cleanup() {
        saveProgress();
        savePlaytime();
        if (animId) cancelAnimationFrame(animId);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('contextmenu', onContextMenu);
        flipModeBtn.removeEventListener('click', onFlipModeClick);
        guideBtn.removeEventListener('click', onGuideClick);
        levelsBtn.removeEventListener('click', onLevelsClick);
        hintBtn.removeEventListener('click', onHintClick);
        undoBtn.removeEventListener('click', onUndoClick);
        resetBtn.removeEventListener('click', onResetClick);
        muteBtn.removeEventListener('click', onMuteClick);
        fsBtn.removeEventListener('click', onFsClick);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', resize);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        window.removeEventListener('beforeunload', onBeforeUnload);
        container.innerHTML = '';
        container.style.position = prevPosition;
      };
    }
  });
})();
