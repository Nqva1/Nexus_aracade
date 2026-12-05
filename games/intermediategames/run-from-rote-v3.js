(function () {
  function createGameIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Dim moody Backrooms atmosphere with warm ceiling glow
    const bg = ctx.createRadialGradient(256, 220, 18, 256, 256, 360);
    bg.addColorStop(0, '#3a2c0e');
    bg.addColorStop(0.48, '#1a0e07');
    bg.addColorStop(1, '#050203');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // 3D Backrooms perspective lines
    ctx.strokeStyle = 'rgba(190, 155, 65, 0.32)';
    ctx.lineWidth = 3;
    ctx.strokeRect(145, 130, 222, 252);
    ctx.strokeRect(65, 55, 382, 402);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(145, 130);
    ctx.moveTo(512, 0); ctx.lineTo(367, 130);
    ctx.moveTo(0, 512); ctx.lineTo(145, 382);
    ctx.moveTo(512, 512); ctx.lineTo(367, 382);
    ctx.stroke();

    // Glowing dim ceiling light fixture
    ctx.save();
    ctx.fillStyle = 'rgba(254, 249, 195, 0.8)';
    ctx.shadowColor = '#fde047';
    ctx.shadowBlur = 26;
    ctx.beginPath();
    ctx.moveTo(195, 24);
    ctx.lineTo(317, 24);
    ctx.lineTo(292, 76);
    ctx.lineTo(220, 76);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Realistic gaunt Rote silhouette with visible sinew & pale grey skin
    ctx.save();
    ctx.shadowColor = '#ff1e38';
    ctx.shadowBlur = 32;
    const bodyGrad = ctx.createLinearGradient(180, 120, 330, 512);
    bodyGrad.addColorStop(0, '#3a343b');
    bodyGrad.addColorStop(0.5, '#221e24');
    bodyGrad.addColorStop(1, '#120f14');
    ctx.fillStyle = bodyGrad;

    // Narrow gaunt skull-head
    ctx.beginPath();
    ctx.ellipse(256, 152, 38, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // Long thin neck & sunken skeletal torso
    ctx.beginPath();
    ctx.moveTo(238, 206);
    ctx.lineTo(274, 206);
    ctx.lineTo(312, 255);
    ctx.lineTo(294, 512);
    ctx.lineTo(218, 512);
    ctx.lineTo(200, 255);
    ctx.closePath();
    ctx.fill();

    // Long spindly arms reaching forward
    ctx.strokeStyle = '#2d272e';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(204, 255);
    ctx.lineTo(148, 345);
    ctx.lineTo(166, 292);
    ctx.moveTo(308, 255);
    ctx.lineTo(364, 345);
    ctx.lineTo(346, 292);
    ctx.stroke();
    ctx.restore();

    // Piercing glowing red eyes
    ctx.save();
    ctx.shadowColor = '#ff001a';
    ctx.shadowBlur = 24;
    ctx.fillStyle = '#ff1428';
    ctx.beginPath();
    ctx.ellipse(240, 142, 10, 5.5, -0.18, 0, Math.PI * 2);
    ctx.ellipse(272, 142, 10, 5.5, 0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(240, 142, 2.5, 0, Math.PI * 2);
    ctx.arc(272, 142, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Wide unhinged mouth with razor needle teeth
    ctx.fillStyle = '#2b0207';
    ctx.beginPath();
    ctx.ellipse(256, 182, 24, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    for (let tx = 238; tx <= 274; tx += 7) {
      ctx.beginPath();
      ctx.moveTo(tx - 2.5, 167);
      ctx.lineTo(tx, 179);
      ctx.lineTo(tx + 2.5, 167);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(tx - 2.5, 197);
      ctx.lineTo(tx, 185);
      ctx.lineTo(tx + 2.5, 197);
      ctx.fill();
    }

    // Long razor-sharp crimson-tipped nails/claws
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3.5;
    const drawClaws = (hx, hy, dir) => {
      for (let c = -2; c <= 2; c++) {
        ctx.beginPath();
        ctx.moveTo(hx + c * 5, hy);
        ctx.quadraticCurveTo(hx + c * 8 + dir * 10, hy - 22, hx + c * 11 + dir * 22, hy - 38);
        ctx.stroke();
      }
    };
    drawClaws(166, 292, 1);
    drawClaws(346, 292, -1);

    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, 500, 500);

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'run-from-rote',
    title: 'Run From Rote',
    description: 'Dark, relentless 3D Backrooms survival: outsmart coordinated flanking Rotes that are 10% faster than you, break their ankles with Juke Dashes, slam Fire Doors, hide in wall bunkers, and escape through the single Exit Portal.',
    category: '3D',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #2b1f08 0%, #5e0814 52%, #050102 100%)',
    controls: [
      'W A S D — Move & Strafe',
      'Mouse / Left & Right Arrows — Look Around',
      'Shift — Sprint  |  Spacebar — Juke Dash (Ankle-Breaker)',
      'F / E — Slam Fire Door (5s Hold) or Hide in Wall Locker',
      'R — Instant Restart  |  M — Mute'
    ],
    start: function (container) {
      const GAME_ID = 'run-from-rote';
      const HS_KEY = GAME_ID + '_highscore';
      const PT_KEY = GAME_ID + '_playtime';

      let bestScore = parseInt(localStorage.getItem(HS_KEY) || '0', 10) || 0;
      let totalPlaytime = parseFloat(localStorage.getItem(PT_KEY) || '0') || 0;

      // Rote is 10% faster than the player's base speed (2.05 * 1.1 = 2.255)
      const PLAYER_BASE_SPEED = 2.05;
      const ROTE_BASE_REF = PLAYER_BASE_SPEED * 1.1;

      const DIFFICULTIES = {
        easy: {
          label: 'EASY',
          color: '#a3e635',
          gridW: 61,
          gridH: 61,
          roteCount: 1,
          roteBaseSpeed: ROTE_BASE_REF,
          roteMaxSpeed: ROTE_BASE_REF * 1.12,
          escalationRate: 0.004,
          spiderCount: 28,
          powerupCount: 30,
          doorCount: 14,
          lockerCount: 12,
          shardsRequired: 5,
          fogDist: 10.6,
          scoreMult: 1
        },
        medium: {
          label: 'MEDIUM',
          color: '#facc15',
          gridW: 71,
          gridH: 71,
          roteCount: 2,
          roteBaseSpeed: ROTE_BASE_REF,
          roteMaxSpeed: ROTE_BASE_REF * 1.16,
          escalationRate: 0.006,
          spiderCount: 44,
          powerupCount: 32,
          doorCount: 18,
          lockerCount: 15,
          shardsRequired: 7,
          fogDist: 9.4,
          scoreMult: 2
        },
        hard: {
          label: 'HARD',
          color: '#f97316',
          gridW: 81,
          gridH: 81,
          roteCount: 4,
          roteBaseSpeed: ROTE_BASE_REF * 1.02,
          roteMaxSpeed: ROTE_BASE_REF * 1.20,
          escalationRate: 0.008,
          spiderCount: 62,
          powerupCount: 34,
          doorCount: 22,
          lockerCount: 18,
          shardsRequired: 9,
          fogDist: 8.4,
          scoreMult: 3.5
        },
        demon: {
          label: 'DEMON',
          color: '#ef4444',
          gridW: 91,
          gridH: 91,
          roteCount: 10,
          roteBaseSpeed: ROTE_BASE_REF * 1.04,
          roteMaxSpeed: ROTE_BASE_REF * 1.26,
          escalationRate: 0.011,
          spiderCount: 90,
          powerupCount: 36,
          doorCount: 26,
          lockerCount: 22,
          shardsRequired: 12,
          fogDist: 7.5,
          scoreMult: 6
        }
      };

      // Web Audio API Synthesizer + 3D Stereo Directional Rote Footsteps
      let audioCtx = null;
      let isMuted = false;
      let ambientTimer = 0;
      let stepTimer = 0;
      let heartbeatTimer = 0;
      let droneOsc = null;

      function ensureAudio() {
        if (isMuted) return;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        if (audioCtx && !droneOsc) {
          try {
            droneOsc = audioCtx.createOscillator();
            const buzzOsc = audioCtx.createOscillator();
            const droneGain = audioCtx.createGain();
            droneOsc.type = 'sawtooth';
            droneOsc.frequency.value = 29;
            buzzOsc.type = 'sine';
            buzzOsc.frequency.value = 118;

            const filter = audioCtx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 105;

            droneGain.gain.value = 0.062;
            droneOsc.connect(filter);
            buzzOsc.connect(filter);
            filter.connect(droneGain);
            droneGain.connect(audioCtx.destination);
            droneOsc.start();
            buzzOsc.start();
          } catch (e) {}
        }
      }

      function stopDrone() {
        if (droneOsc) {
          try { droneOsc.stop(); } catch (e) {}
          droneOsc = null;
        }
      }

      // Directional stereo audio for Rote footsteps & raspy breathing
      function playDirectionalRoteStep(pan, dist, surging) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const maxHear = 18.0;
        if (dist > maxHear) return;
        const atten = Math.pow(1 - dist / maxHear, 1.55);
        if (atten <= 0.015) return;

        const now = audioCtx.currentTime;
        const panner = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;
        if (panner) {
          panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), now);
          panner.connect(audioCtx.destination);
        }
        const dest = panner || audioCtx.destination;

        // Heavy echoing thud
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const lpf = audioCtx.createBiquadFilter();
        osc.type = surging ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(surging ? 108 : 84, now);
        osc.frequency.exponentialRampToValueAtTime(26, now + 0.18);

        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(surging ? 430 : 280, now);

        gain.gain.setValueAtTime(atten * (surging ? 0.25 : 0.18), now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

        osc.connect(lpf);
        lpf.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + 0.2);

        // Raspy breath hiss when Rote is within 10 tiles
        if (dist < 10.0) {
          const bAtten = Math.pow(1 - dist / 10.0, 1.35);
          const bOsc = audioCtx.createOscillator();
          const bGain = audioCtx.createGain();
          bOsc.type = 'sawtooth';
          bOsc.frequency.setValueAtTime(140 + Math.random() * 28, now);
          bOsc.frequency.exponentialRampToValueAtTime(68, now + 0.22);
          bGain.gain.setValueAtTime(bAtten * 0.06, now);
          bGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.23);
          bOsc.connect(bGain);
          bGain.connect(dest);
          bOsc.start(now);
          bOsc.stop(now + 0.24);
        }
      }

      function playCreepyBabyNoise() {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const syllables = 2 + Math.floor(Math.random() * 2);
        for (let s = 0; s < syllables; s++) {
          const t0 = now + s * 0.42;
          const dur = 0.34;
          const osc = audioCtx.createOscillator();
          const formant = audioCtx.createBiquadFilter();
          const gain = audioCtx.createGain();

          osc.type = 'triangle';
          const baseF = 530 + Math.random() * 190;
          osc.frequency.setValueAtTime(baseF, t0);
          osc.frequency.exponentialRampToValueAtTime(baseF * 1.28, t0 + dur * 0.35);
          osc.frequency.exponentialRampToValueAtTime(baseF * 0.6, t0 + dur);

          formant.type = 'bandpass';
          formant.frequency.setValueAtTime(1180, t0);
          formant.Q.value = 4.6;

          gain.gain.setValueAtTime(0.001, t0);
          gain.gain.linearRampToValueAtTime(0.12, t0 + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

          osc.connect(formant);
          formant.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t0);
          osc.stop(t0 + dur + 0.02);
        }
      }

      function playOccasionalShriek() {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const dur = 0.92;

        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        osc1.type = 'sawtooth';
        osc2.type = 'square';
        osc1.frequency.setValueAtTime(1520 + Math.random() * 440, now);
        osc1.frequency.exponentialRampToValueAtTime(290, now + dur);

        osc2.frequency.setValueAtTime(1590 + Math.random() * 390, now);
        osc2.frequency.exponentialRampToValueAtTime(260, now + dur);

        filter.type = 'highpass';
        filter.frequency.value = 420;

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + dur + 0.02);
        osc2.stop(now + dur + 0.02);
      }

      function playLightFlickerBuzz() {
        if (isMuted || !audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(115 + Math.random() * 45, now);
        gain.gain.setValueAtTime(0.022, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      }

      function playJumpScareBlast(isFakeout) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const dur = isFakeout ? 0.95 : 1.75;

        const freqs = isFakeout
          ? [130.8, 185.0, 277.2, 740, 1480, 2960]
          : [73.4, 98.0, 138.6, 207.6, 622.2, 1244.5, 2489, 3729];

        freqs.forEach((f) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(f, now);
          osc.frequency.linearRampToValueAtTime(f * 0.65, now + dur);
          g.gain.setValueAtTime(isFakeout ? 0.14 : 0.21, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + dur);
          osc.connect(g);
          g.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + dur);
        });

        const bufferSize = Math.floor(audioCtx.sampleRate * dur);
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * (isFakeout ? 0.35 : 0.72)));
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        const nGain = audioCtx.createGain();
        nGain.gain.setValueAtTime(isFakeout ? 0.32 : 0.48, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        noise.connect(nGain);
        nGain.connect(audioCtx.destination);
        noise.start(now);
      }

      function playSfx(type) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        if (type === 'step') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(86, now);
          osc.frequency.exponentialRampToValueAtTime(38, now + 0.06);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.08);
        } else if (type === 'juke') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
          gain.gain.setValueAtTime(0.18, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.17);
        } else if (type === 'door_slam') {
          osc.type = 'square';
          osc.frequency.setValueAtTime(140, now);
          osc.frequency.exponentialRampToValueAtTime(32, now + 0.24);
          gain.gain.setValueAtTime(0.22, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.27);
        } else if (type === 'door_bash') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(105, now);
          osc.frequency.exponentialRampToValueAtTime(36, now + 0.16);
          gain.gain.setValueAtTime(0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.19);
        } else if (type === 'door_break') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.exponentialRampToValueAtTime(26, now + 0.42);
          gain.gain.setValueAtTime(0.26, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.45);
        } else if (type === 'locker') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(230, now);
          osc.frequency.exponentialRampToValueAtTime(115, now + 0.16);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.19);
        } else if (type === 'ankle_break') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(480, now);
          osc.frequency.exponentialRampToValueAtTime(110, now + 0.28);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.31);
        } else if (type === 'heartbeat') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(64, now);
          osc.frequency.exponentialRampToValueAtTime(30, now + 0.14);
          gain.gain.setValueAtTime(0.19, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.17);
        } else if (type === 'shard') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(980, now + 0.18);
          gain.gain.setValueAtTime(0.13, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.21);
        } else if (type === 'powerup') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(340, now);
          osc.frequency.exponentialRampToValueAtTime(760, now + 0.25);
          gain.gain.setValueAtTime(0.13, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.28);
        } else if (type === 'spider') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(340, now);
          osc.frequency.exponentialRampToValueAtTime(82, now + 0.32);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.33);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.34);
        } else if (type === 'win') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(330, now);
          osc.frequency.setValueAtTime(440, now + 0.15);
          osc.frequency.setValueAtTime(660, now + 0.3);
          gain.gain.setValueAtTime(0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.72);
        }
      }

      // Build Root DOM inside container
      container.innerHTML = '';
      container.style.position = 'relative';
      container.style.overflow = 'hidden';
      container.style.backgroundColor = '#040201';
      container.style.fontFamily = "'Courier New', Courier, monospace";
      container.style.userSelect = 'none';

      const styleEl = document.createElement('style');
      styleEl.textContent = `
        @keyframes rotePulse {
          0%, 100% { text-shadow: 0 0 8px #ff0022, 0 0 20px #800011; transform: scale(1); }
          50% { text-shadow: 0 0 18px #ff1a3c, 0 0 38px #b30018; transform: scale(1.02); }
        }
        @keyframes roteJitter {
          0% { transform: translate(0, 0); }
          25% { transform: translate(-2px, 1px); }
          50% { transform: translate(2px, -1px); }
          75% { transform: translate(-1px, -2px); }
          100% { transform: translate(1px, 2px); }
        }
        @keyframes roteSpiderCrawl {
          0% { transform: translate(-50%, -50%) scale(1.02) rotate(-2deg); }
          25% { transform: translate(-48%, -52%) scale(1.06) rotate(2deg); }
          50% { transform: translate(-52%, -49%) scale(1.03) rotate(-1deg); }
          75% { transform: translate(-49%, -51%) scale(1.07) rotate(3deg); }
          100% { transform: translate(-50%, -50%) scale(1.02) rotate(-2deg); }
        }
        @keyframes roteJumpShake {
          0% { transform: translate(0, 0) scale(1.04); }
          12% { transform: translate(-26px, 20px) scale(1.18); }
          25% { transform: translate(28px, -22px) scale(1.24); }
          37% { transform: translate(-22px, -18px) scale(1.15); }
          50% { transform: translate(24px, 22px) scale(1.26); }
          62% { transform: translate(-18px, 14px) scale(1.16); }
          75% { transform: translate(20px, -15px) scale(1.22); }
          88% { transform: translate(-12px, 10px) scale(1.12); }
          100% { transform: translate(0, 0) scale(1.05); }
        }
        .rote-creepy-btn {
          background: linear-gradient(180deg, #2b060b 0%, #120205 100%);
          border: 1px solid #991b1b;
          color: #fecaca;
          padding: 8px 14px;
          font-family: 'Courier New', Courier, monospace;
          font-weight: bold;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 0 12px rgba(185, 28, 28, 0.35);
          transition: all 0.15s ease;
        }
        .rote-creepy-btn:hover {
          background: linear-gradient(180deg, #4c0b15 0%, #240308 100%);
          border-color: #ef4444;
          color: #ffffff;
          box-shadow: 0 0 18px rgba(239, 68, 68, 0.7);
        }
        .rote-diff-card {
          background: rgba(20, 4, 7, 0.92);
          border: 1px solid #69141e;
          padding: 14px 16px;
          cursor: pointer;
          transition: all 0.18s ease;
          text-align: left;
        }
        .rote-diff-card:hover {
          border-color: #ff1e38;
          background: rgba(46, 7, 13, 0.96);
          transform: translateY(-2px);
          box-shadow: 0 0 22px rgba(220, 38, 38, 0.45);
        }
      `;
      container.appendChild(styleEl);

      // 3D First-Person Raycast Viewport Canvas
      const canvas = document.createElement('canvas');
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      container.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // Permanent Top-Right 7x7 Dark Footprint & Blaring Rote Bio-Radar
      const radarWrap = document.createElement('div');
      radarWrap.style.cssText = `
        position: absolute; top: 48px; right: 14px; z-index: 18;
        display: none; flex-direction: column; align-items: center;
        background: rgba(5, 3, 6, 0.92);
        border: 1.5px solid rgba(185, 28, 28, 0.65);
        border-radius: 10px; padding: 6px;
        box-shadow: 0 0 24px rgba(0, 0, 0, 0.92), inset 0 0 16px rgba(127, 29, 29, 0.32);
        pointer-events: none;
      `;
      const radarCanvas = document.createElement('canvas');
      radarCanvas.width = 148;
      radarCanvas.height = 148;
      radarCanvas.style.cssText = 'width: 144px; height: 144px; border-radius: 6px; display: block;';
      const radarLabel = document.createElement('div');
      radarLabel.style.cssText = 'font-size: 9px; font-weight: bold; letter-spacing: 1.5px; color: #f87171; margin-top: 4px;';
      radarLabel.textContent = '7×7 BIO-RADAR';
      radarWrap.appendChild(radarCanvas);
      radarWrap.appendChild(radarLabel);
      container.appendChild(radarWrap);
      const rCtx = radarCanvas.getContext('2d');

      // Top Creepy HUD Bar
      const hudBar = document.createElement('div');
      hudBar.style.cssText = `
        position: absolute; top: 0; left: 0; right: 0;
        display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
        padding: 10px 16px; gap: 8px;
        background: linear-gradient(180deg, rgba(10,2,3,0.94) 0%, rgba(10,2,3,0.45) 85%, transparent 100%);
        color: #f87171; font-size: 13px; z-index: 15; pointer-events: none;
      `;
      hudBar.innerHTML = `
        <div style="display:flex; gap:14px; align-items:center; flex-wrap:wrap;">
          <span id="rote-hud-diff" style="font-weight:bold; color:#ef4444; letter-spacing:1.5px;">MODE: ---</span>
          <span id="rote-hud-shards" style="color:#fde047; font-weight:bold;">SOUL SHARDS: 0/0</span>
          <span id="rote-hud-rotes" style="color:#fb7185;">ROTES: 0</span>
          <span id="rote-hud-jukes" style="color:#38bdf8; font-weight:bold;">JUKES: 0</span>
          <span id="rote-hud-score" style="color:#e5e7eb;">SCORE: 0</span>
          <span id="rote-hud-best" style="color:#9ca3af;">BEST: ${bestScore}</span>
          <span id="rote-hud-time" style="color:#9ca3af;">TIME: 00:00</span>
        </div>
        <div style="display:flex; gap:8px; pointer-events:auto;">
          <button id="rote-btn-mute" class="rote-creepy-btn" style="padding:5px 10px; font-size:12px;">AUDIO: ON</button>
          <button id="rote-btn-restart" class="rote-creepy-btn" style="padding:5px 10px; font-size:12px;">RESTART [R]</button>
          <button id="rote-btn-menu" class="rote-creepy-btn" style="padding:5px 10px; font-size:12px;">MODES</button>
          <button id="rote-btn-fs" class="rote-creepy-btn" style="padding:5px 10px; font-size:12px;">FULLSCREEN</button>
        </div>
      `;
      container.appendChild(hudBar);

      // Center Crosshair
      const crosshair = document.createElement('div');
      crosshair.style.cssText = `
        position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
        width: 8px; height: 8px; border: 1px solid rgba(255, 235, 180, 0.55);
        border-radius: 50%; pointer-events: none; z-index: 14;
      `;
      container.appendChild(crosshair);

      // Door / Wall Locker Interaction Prompt (Center-Bottom)
      const interactPrompt = document.createElement('div');
      interactPrompt.style.cssText = `
        position: absolute; top: 57%; left: 50%; transform: translate(-50%, -50%);
        background: rgba(12, 4, 8, 0.9); border: 1px solid #facc15;
        color: #fef08a; padding: 6px 14px; font-size: 12px; font-weight: bold;
        letter-spacing: 1px; z-index: 17; display: none; pointer-events: none;
        box-shadow: 0 0 18px rgba(0, 0, 0, 0.85);
      `;
      container.appendChild(interactPrompt);

      // Active Powerups, Juke Cooldown & Stamina Bar
      const statusHud = document.createElement('div');
      statusHud.style.cssText = `
        position: absolute; bottom: 14px; left: 16px; right: 16px;
        display: flex; justify-content: space-between; align-items: flex-end; gap: 12px;
        pointer-events: none; z-index: 15; color: #fca5a5; font-size: 13px;
      `;
      statusHud.innerHTML = `
        <div id="rote-powerup-bar" style="display:flex; flex-direction:column; gap:5px;"></div>
        <div style="display:flex; gap:10px; align-items:flex-end; flex-wrap:wrap;">
          <div id="rote-juke-wrap" style="width:195px; background:rgba(8,18,28,0.88); border:1px solid #0284c7; padding:6px 8px; color:#7dd3fc;">
            <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
              <span>JUKE DASH [SPACE]</span>
              <span id="rote-juke-status">READY</span>
            </div>
            <div style="width:100%; height:7px; background:#04121d;">
              <div id="rote-juke-fill" style="width:100%; height:100%; background:#38bdf8;"></div>
            </div>
          </div>
          <div id="rote-stamina-wrap" style="width:195px; background:rgba(18,3,6,0.88); border:1px solid #991b1b; padding:6px 8px;">
            <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
              <span>STAMINA [SHIFT]</span>
              <span id="rote-stam-pct">100%</span>
            </div>
            <div style="width:100%; height:7px; background:#26050a;">
              <div id="rote-stam-fill" style="width:100%; height:100%; background:#ef4444;"></div>
            </div>
          </div>
        </div>
      `;
      container.appendChild(statusHud);

      // Center interaction & Juke feedback prompt
      const promptBanner = document.createElement('div');
      promptBanner.style.cssText = `
        position: absolute; top: 64px; left: 50%; transform: translateX(-50%);
        background: rgba(36, 6, 10, 0.94); border: 1px solid #ef4444;
        color: #fecaca; padding: 8px 18px; font-size: 13px; font-weight: bold;
        letter-spacing: 1px; z-index: 16; display: none; pointer-events: none;
        box-shadow: 0 0 22px rgba(239, 68, 68, 0.65);
      `;
      container.appendChild(promptBanner);

      // Start / Mode Selection Overlay
      const startOverlay = document.createElement('div');
      startOverlay.style.cssText = `
        position: absolute; inset: 0;
        background: radial-gradient(circle at center, rgba(28, 3, 8, 0.96) 0%, rgba(4, 1, 2, 0.99) 100%);
        display: flex; flex-direction: column; justify-content: center; align-items: center;
        padding: 24px; z-index: 30; color: #fecaca; overflow-y: auto;
      `;
      startOverlay.innerHTML = `
        <div style="max-width: 780px; width: 100%; text-align: center;">
          <div style="font-size: 12px; letter-spacing: 4px; color: #f87171; margin-bottom: 6px;">DARK BACKROOMS HORROR • 110% ROTE SPEED • COORDINATED PACK AI</div>
          <h1 style="font-size: clamp(28px, 4.5vw, 48px); margin: 0 0 8px 0; color: #ff1e38; letter-spacing: 4px; animation: rotePulse 2.4s infinite;">
            RUN FROM ROTE
          </h1>
          <p style="font-size: 13px; color: #e5e7eb; max-width: 690px; margin: 0 auto 18px auto; line-height: 1.5;">
            Rotes move <b>10% faster than your base stride</b> and use a <b>1.5× speed surge beyond 7 tiles</b> to circle around hallways and enclose you from multiple angles.
            Master your <b>Juke Dash [SPACE]</b>, slam <b>Fire Doors [F/E]</b>, and hide in <b>Wall Lockers</b> to survive.
          </p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px; margin-bottom: 18px;">
            <div class="rote-diff-card" data-diff="easy">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:18px; font-weight:bold; color:#a3e635;">EASY</span>
                <span style="font-size:11px; color:#9ca3af;">61×61 MAZE • 5 SHARDS</span>
              </div>
              <div style="font-size:12px; color:#fca5a5; margin-top:4px;">1 Hunting Rote (110% Speed) • 1.5× Surge >7 Tiles</div>
            </div>

            <div class="rote-diff-card" data-diff="medium">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:18px; font-weight:bold; color:#facc15;">MEDIUM</span>
                <span style="font-size:11px; color:#9ca3af;">71×71 MAZE • 7 SHARDS</span>
              </div>
              <div style="font-size:12px; color:#fca5a5; margin-top:4px;"><b>2 COORDINATED ROTES</b> • 1 Direct Chaser + 1 Flanker</div>
            </div>

            <div class="rote-diff-card" data-diff="hard">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:18px; font-weight:bold; color:#f97316;">HARD</span>
                <span style="font-size:11px; color:#9ca3af;">81×81 MAZE • 9 SHARDS</span>
              </div>
              <div style="font-size:12px; color:#fca5a5; margin-top:4px;"><b>4 PACK-HUNTING ROTES</b> • 1 Chaser + 3 Pincer Flankers</div>
            </div>

            <div class="rote-diff-card" data-diff="demon">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:18px; font-weight:bold; color:#ef4444;">DEMON (NIGHTMARE)</span>
                <span style="font-size:11px; color:#9ca3af;">91×91 MAZE • 12 SHARDS</span>
              </div>
              <div style="font-size:12px; color:#fca5a5; margin-top:4px;"><b>10 ENCLOSING ROTES</b> • 1 Chaser + 9 Multi-Angle Encirclers</div>
            </div>
          </div>

          <div style="margin-top: 12px; font-size: 12px; color: #9ca3af;">
            BEST SCORE: <span id="rote-menu-best" style="color:#f87171; font-weight:bold;">${bestScore}</span> &nbsp;|&nbsp;
            TOTAL PLAYTIME: <span id="rote-menu-time" style="color:#f87171; font-weight:bold;">00:00</span>
          </div>
        </div>
      `;
      container.appendChild(startOverlay);

      // Controls & Tactical Briefing UI Panel (Shown BETWEEN Mode Selection & Game, flanked by Loading Screens)
      const controlsOverlay = document.createElement('div');
      controlsOverlay.style.cssText = `
        position: absolute; inset: 0;
        background: radial-gradient(circle at center, rgba(24, 4, 8, 0.97) 0%, rgba(3, 1, 2, 0.99) 100%);
        display: none; flex-direction: column; justify-content: center; align-items: center;
        padding: 24px; z-index: 35; color: #fecaca; overflow-y: auto;
      `;
      controlsOverlay.innerHTML = `
        <div style="max-width: 760px; width: 100%; background: rgba(12, 2, 5, 0.95); border: 1.5px solid #991b1b; padding: 24px 28px; box-shadow: 0 0 40px rgba(185, 28, 28, 0.45);">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid #571018; padding-bottom: 12px; margin-bottom: 16px; flex-wrap:wrap; gap:8px;">
            <div>
              <div style="font-size: 11px; letter-spacing: 3px; color: #f87171;">SURVIVAL BRIEFING & CONTROLS</div>
              <h2 id="rote-ctrl-mode-title" style="margin: 4px 0 0 0; font-size: 24px; color: #ff1e38; letter-spacing: 2px;">SELECTED MODE: MEDIUM</h2>
            </div>
            <div id="rote-ctrl-mode-badge" style="font-size: 12px; color: #fde047; border: 1px solid #854d0e; background: rgba(66, 32, 6, 0.45); padding: 6px 10px;">
              2 ROTES • 7 SHARDS
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 14px; margin-bottom: 18px;">
            <div style="background: rgba(24, 5, 9, 0.85); border: 1px solid #571018; padding: 12px 14px;">
              <div style="font-size: 12px; font-weight: bold; color: #38bdf8; letter-spacing: 1px; margin-bottom: 8px;">MOVEMENT & EVASION</div>
              <div style="font-size: 12px; line-height: 1.85; color: #e5e7eb;">
                <div><b style="color:#facc15;">[W A S D] / [ARROWS]</b> — Move & Strafe</div>
                <div><b style="color:#facc15;">[MOUSE] / [◄ ►]</b> — Look Around (Click screen to lock)</div>
                <div><b style="color:#facc15;">[SHIFT]</b> — Sprint (Drains Stamina)</div>
                <div><b style="color:#38bdf8;">[SPACEBAR]</b> — <b>Juke Dash</b> (Burst dash + 2.15s Ankle-Breaker stun!)</div>
              </div>
            </div>

            <div style="background: rgba(24, 5, 9, 0.85); border: 1px solid #571018; padding: 12px 14px;">
              <div style="font-size: 12px; font-weight: bold; color: #fb7185; letter-spacing: 1px; margin-bottom: 8px;">ENVIRONMENT & HUNTER AI</div>
              <div style="font-size: 12px; line-height: 1.85; color: #e5e7eb;">
                <div><b style="color:#facc15;">[F] or [E]</b> — Slam Fire Door (5s block) / Hide in Wall Locker</div>
                <div><b style="color:#facc15;">[R]</b> — Instant Restart &nbsp;|&nbsp; <b style="color:#facc15;">[M]</b> — Toggle Audio</div>
                <div><b style="color:#ef4444;">110% SPEED & 1.5× SURGE</b> — Rotes are 10% faster & surge 1.5× outside 7 tiles</div>
                <div id="rote-ctrl-ai-note" style="color:#fca5a5;"><b>Pack Tactics:</b> 1 chases directly while others circle wide to trap you!</div>
              </div>
            </div>
          </div>

          <div style="background: rgba(38, 6, 10, 0.7); border-left: 3px solid #ef4444; padding: 10px 14px; font-size: 12px; color: #fca5a5; margin-bottom: 20px;">
            <b>TIP:</b> Watch the top-right <b>7×7 Bio-Radar</b>. When red dots appear on opposite sides, flankers are closing the loop—use <b>[SPACEBAR]</b> right as a Rote lunges to break its ankles and slip past!
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
            <button id="rote-ctrl-back" class="rote-creepy-btn" style="padding: 10px 18px; font-size: 13px;">◄ BACK TO MODES</button>
            <button id="rote-ctrl-enter" class="rote-creepy-btn" style="padding: 12px 26px; font-size: 15px; border-color: #ef4444; box-shadow: 0 0 22px rgba(239, 68, 68, 0.65);">
              ENTER THE BACKROOMS ►
            </button>
          </div>
        </div>
      `;
      container.appendChild(controlsOverlay);

      // Scary Loading Screen Overlay (Used both BEFORE and AFTER Controls UI Panel)
      const loadingOverlay = document.createElement('div');
      loadingOverlay.style.cssText = `
        position: absolute; inset: 0;
        background: #040102;
        display: none; flex-direction: column; justify-content: center; align-items: center;
        padding: 30px; z-index: 40; color: #ef4444; text-align: center;
      `;
      loadingOverlay.innerHTML = `
        <div id="rote-load-kicker" style="font-size: 11px; letter-spacing: 5px; color: #b91c1c; margin-bottom: 12px;">NOCLIPPING INTO THE SHADOWS...</div>
        <h2 id="rote-load-title" style="font-size: clamp(22px, 3.5vw, 34px); margin: 0 0 18px 0; letter-spacing: 3px; animation: roteJitter 0.25s infinite;">
          ONLY ONE EXIT REMAINS
        </h2>
        <div id="rote-load-whisper" style="font-size: 14px; color: #fca5a5; min-height: 24px; margin-bottom: 22px; font-style: italic;">
          Plunging the corridors into darkness...
        </div>
        <div style="width: min(460px, 85%); height: 14px; background: #1c0408; border: 1px solid #991b1b; padding: 2px;">
          <div id="rote-load-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #991b1b, #ef4444);"></div>
        </div>
        <div id="rote-load-pct" style="margin-top: 10px; font-size: 13px; color: #f87171; letter-spacing: 2px;">0%</div>
      `;
      container.appendChild(loadingOverlay);

      // Full-Screen Jump Scare & End Overlay
      const jumpScareOverlay = document.createElement('div');
      jumpScareOverlay.style.cssText = `
        position: absolute; inset: 0;
        background: #000000;
        display: none; flex-direction: column; justify-content: center; align-items: center;
        z-index: 50; overflow: hidden;
      `;
      jumpScareOverlay.innerHTML = `
        <canvas id="rote-jumpscare-canvas" style="position:absolute; inset:0; width:100%; height:100%;"></canvas>
        <div id="rote-end-card" style="position:relative; z-index:52; background:rgba(12,2,4,0.92); border:2px solid #ef4444; padding:24px 32px; text-align:center; color:#fecaca; max-width:440px; display:none; box-shadow: 0 0 45px #ff0022;">
          <h2 id="rote-end-title" style="font-size:32px; margin:0 0 8px 0; color:#ff1e38; letter-spacing:3px;">ROTE FOUND YOU</h2>
          <p id="rote-end-sub" style="font-size:13px; color:#d1d5db; margin:0 0 16px 0;"></p>
          <div id="rote-end-stats" style="font-size:14px; line-height:1.7; margin-bottom:18px; color:#fca5a5;"></div>
          <div style="display:flex; gap:12px; justify-content:center;">
            <button id="rote-end-retry" class="rote-creepy-btn">PLAY AGAIN [R]</button>
            <button id="rote-end-modes" class="rote-creepy-btn">CHANGE MODE</button>
          </div>
        </div>
      `;
      container.appendChild(jumpScareOverlay);

      // Random Fakeout / Joke Jumpscare Flash Layer
      const fakeScareLayer = document.createElement('div');
      fakeScareLayer.style.cssText = `
        position: absolute; inset: 0;
        display: none; pointer-events: none; z-index: 25; overflow: hidden;
      `;
      fakeScareLayer.innerHTML = `
        <canvas id="rote-fakescare-canvas" style="width:100%; height:100%; display:block;"></canvas>
      `;
      container.appendChild(fakeScareLayer);

      // Screen-blocking Spiders Layer
      const spiderScreenLayer = document.createElement('div');
      spiderScreenLayer.style.cssText = `
        position: absolute; inset: 0; pointer-events: none; z-index: 22; overflow: hidden;
      `;
      container.appendChild(spiderScreenLayer);

      // ============================================================================
      // DARKER ULTRA-HIGH-RESOLUTION 256x256 PROCEDURAL TEXTURES + DOORS + LOCKERS
      // ============================================================================
      const TEX_SIZE = 256;
      const wallTextures = [];
      let floorTexData = null;
      let ceilTexData = null;
      const spriteTextures = {};

      function buildProceduralTextures() {
        function hash2(x, y, seed) {
          const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
          return n - Math.floor(n);
        }

        // 0..3: Darker, creepier Backrooms wallpaper
        for (let variant = 0; variant < 4; variant++) {
          const wc = document.createElement('canvas');
          wc.width = TEX_SIZE;
          wc.height = TEX_SIZE;
          const wctx = wc.getContext('2d');

          const baseGrad = wctx.createLinearGradient(0, 0, 0, TEX_SIZE);
          baseGrad.addColorStop(0, '#453713');
          baseGrad.addColorStop(0.5, '#59481a');
          baseGrad.addColorStop(0.86, '#362b0f');
          baseGrad.addColorStop(1, '#171206');
          wctx.fillStyle = baseGrad;
          wctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

          const imgData = wctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);
          const pData = imgData.data;
          for (let y = 0; y < TEX_SIZE; y++) {
            const stripe = (y % 32 === 0 || (y + 1) % 32 === 0) ? -12 : 0;
            for (let x = 0; x < TEX_SIZE; x++) {
              const idx = (y * TEX_SIZE + x) * 4;
              const n1 = (hash2(x, y, variant + 1) - 0.5) * 24;
              const n2 = (hash2(x >> 2, y >> 2, variant + 7) - 0.5) * 18;
              const vPanel = (x % 32 < 6) ? -14 : 0;
              const seam = (x % 64 === 0) ? -26 : 0;
              const delta = n1 + n2 + vPanel + seam + stripe;

              pData[idx] = Math.max(8, Math.min(255, pData[idx] + delta));
              pData[idx + 1] = Math.max(6, Math.min(255, pData[idx + 1] + delta * 0.92));
              pData[idx + 2] = Math.max(3, Math.min(255, pData[idx + 2] + delta * 0.65));
            }
          }
          wctx.putImageData(imgData, 0, 0);

          // Exposed stone masonry patch
          const patchX = (variant * 58 + 24) % 148;
          const patchY = (variant * 46 + 38) % 132;
          const patchW = 92;
          const patchH = 98;
          wctx.fillStyle = '#221e1b';
          wctx.fillRect(patchX, patchY, patchW, patchH);

          for (let by = patchY; by < patchY + patchH; by += 16) {
            const rowIdx = Math.floor((by - patchY) / 16);
            const offset = (rowIdx % 2) * 16;
            for (let bx = patchX + offset; bx < patchX + patchW - 8; bx += 32) {
              const bw = Math.min(30, patchX + patchW - bx);
              const bh = Math.min(14, patchY + patchH - by);
              const tone = 32 + Math.floor(hash2(bx, by, variant + 31) * 18);
              wctx.fillStyle = `rgb(${tone + 5}, ${tone + 2}, ${tone})`;
              wctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
              wctx.fillStyle = 'rgba(255,255,255,0.06)';
              wctx.fillRect(bx + 1, by + 1, bw - 2, 2);
              wctx.fillStyle = 'rgba(0,0,0,0.65)';
              wctx.fillRect(bx + 1, by + bh - 2, bw - 2, 2);
            }
          }

          wctx.strokeStyle = '#665220';
          wctx.lineWidth = 3;
          wctx.strokeRect(patchX - 1, patchY - 1, patchW + 2, patchH + 2);

          // Baseboard
          wctx.fillStyle = '#1a1207';
          wctx.fillRect(0, TEX_SIZE - 26, TEX_SIZE, 26);
          wctx.fillStyle = '#30220e';
          wctx.fillRect(0, TEX_SIZE - 26, TEX_SIZE, 4);

          // Overgrown moss & creeping dungeon vines
          for (let m = 0; m < 24; m++) {
            const mx = Math.floor(hash2(m, variant, 11) * TEX_SIZE);
            const my = m % 2 === 0
              ? Math.floor(hash2(m, variant, 12) * 52)
              : TEX_SIZE - Math.floor(hash2(m, variant, 13) * 66);
            const mr = 10 + Math.floor(hash2(m, variant, 14) * 28);
            const mg = wctx.createRadialGradient(mx, my, 2, mx, my, mr);
            mg.addColorStop(0, 'rgba(10, 18, 5, 0.9)');
            mg.addColorStop(0.55, 'rgba(18, 30, 10, 0.5)');
            mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
            wctx.fillStyle = mg;
            wctx.beginPath();
            wctx.arc(mx, my, mr, 0, Math.PI * 2);
            wctx.fill();
          }

          for (let v = 0; v < 7; v++) {
            let vx = Math.floor(hash2(v, variant, 21) * (TEX_SIZE - 24)) + 12;
            let vy = 0;
            const maxLen = 84 + Math.floor(hash2(v, variant, 22) * 156);
            wctx.strokeStyle = v % 2 === 0 ? '#162b0d' : '#0b1a06';
            wctx.lineWidth = 3.2;
            wctx.beginPath();
            wctx.moveTo(vx, vy);
            while (vy < maxLen) {
              vy += 8;
              vx += Math.sin(vy * 0.12 + v + variant) * 3.6;
              wctx.lineTo(vx, vy);
              if (vy % 16 === 0) {
                wctx.fillStyle = '#1e3b11';
                wctx.beginPath();
                wctx.ellipse(vx + (v % 2 === 0 ? 5 : -5), vy, 5, 2.5, 0.4, 0, Math.PI * 2);
                wctx.fill();
              }
            }
            wctx.stroke();
          }

          if (variant === 1) {
            wctx.strokeStyle = '#850812';
            wctx.lineWidth = 3.5;
            for (let c = 0; c < 4; c++) {
              wctx.beginPath();
              wctx.moveTo(46 + c * 11, 72 + c * 4);
              wctx.lineTo(64 + c * 11, 174 - c * 4);
              wctx.stroke();
            }
          } else if (variant === 2) {
            wctx.fillStyle = 'rgba(165, 12, 24, 0.9)';
            wctx.font = 'bold 22px Courier New';
            wctx.fillText('NO ESCAPE', 38, 94);
            wctx.fillText('SLAM DOORS [F]', 26, 124);
          } else if (variant === 3) {
            wctx.fillStyle = '#291f18';
            wctx.fillRect(24, 0, 14, TEX_SIZE);
            wctx.fillStyle = '#3d2e23';
            wctx.fillRect(21, 64, 20, 9);
            wctx.fillRect(21, 172, 20, 9);
          }

          wallTextures.push(wctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data);
        }

        // Index 4 & 5 (Tile IDs 5 & 6): Heavy Fire Door (Intact & Cracked/Damaged)
        [false, true].forEach((damaged) => {
          const dc = document.createElement('canvas');
          dc.width = TEX_SIZE;
          dc.height = TEX_SIZE;
          const dctx = dc.getContext('2d');

          dctx.fillStyle = damaged ? '#361410' : '#422316';
          dctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

          dctx.fillStyle = '#1e2229';
          dctx.fillRect(0, 0, 18, TEX_SIZE);
          dctx.fillRect(TEX_SIZE - 18, 0, 18, TEX_SIZE);
          dctx.fillRect(0, 0, TEX_SIZE, 14);
          dctx.fillRect(0, 114, TEX_SIZE, 20);
          dctx.fillRect(0, TEX_SIZE - 22, TEX_SIZE, 22);

          dctx.fillStyle = '#64748b';
          for (let ry = 24; ry < TEX_SIZE - 20; ry += 32) {
            dctx.fillRect(7, ry, 4, 4);
            dctx.fillRect(TEX_SIZE - 11, ry, 4, 4);
          }

          dctx.fillStyle = '#d97706';
          for (let hx = 22; hx < TEX_SIZE - 30; hx += 24) {
            dctx.fillRect(hx, 118, 12, 12);
          }

          dctx.fillStyle = '#090d16';
          dctx.fillRect(84, 38, 88, 56);
          dctx.strokeStyle = '#475569';
          dctx.lineWidth = 4;
          dctx.strokeRect(84, 38, 88, 56);
          dctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
          dctx.lineWidth = 2;
          for (let gx = 98; gx < 170; gx += 14) {
            dctx.beginPath();
            dctx.moveTo(gx, 38);
            dctx.lineTo(gx, 94);
            dctx.stroke();
          }

          dctx.fillStyle = '#991b1b';
          dctx.fillRect(36, 152, TEX_SIZE - 72, 16);

          if (damaged) {
            dctx.strokeStyle = '#ff1e38';
            dctx.lineWidth = 5;
            dctx.beginPath();
            dctx.moveTo(54, 48); dctx.lineTo(116, 128); dctx.lineTo(78, 218);
            dctx.moveTo(192, 42); dctx.lineTo(148, 134); dctx.lineTo(202, 224);
            dctx.moveTo(92, 164); dctx.lineTo(172, 186);
            dctx.stroke();
          }

          wallTextures.push(dctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data);
        });

        // Index 6 (Tile ID 7): Wall-Recessed Locker / Bunker
        {
          const lc = document.createElement('canvas');
          lc.width = TEX_SIZE;
          lc.height = TEX_SIZE;
          const lctx = lc.getContext('2d');

          lctx.fillStyle = '#4f3f16';
          lctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);
          lctx.fillStyle = '#1a1207';
          lctx.fillRect(0, TEX_SIZE - 26, TEX_SIZE, 26);

          lctx.fillStyle = '#0f131a';
          lctx.fillRect(38, 22, 180, 214);

          const lGrad = lctx.createLinearGradient(44, 0, 212, 0);
          lGrad.addColorStop(0, '#1e2530');
          lGrad.addColorStop(0.5, '#2b3442');
          lGrad.addColorStop(1, '#181e27');
          lctx.fillStyle = lGrad;
          lctx.fillRect(46, 28, 164, 202);

          const tinyGlow = lctx.createRadialGradient(128, 74, 4, 128, 74, 54);
          tinyGlow.addColorStop(0, 'rgba(125, 249, 255, 0.95)');
          tinyGlow.addColorStop(0.45, 'rgba(56, 189, 248, 0.32)');
          tinyGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
          lctx.fillStyle = tinyGlow;
          lctx.fillRect(68, 36, 120, 76);

          for (let vy = 56; vy <= 88; vy += 10) {
            lctx.fillStyle = '#090d14';
            lctx.fillRect(82, vy, 92, 5);
            lctx.fillStyle = '#7dd3fc';
            lctx.fillRect(86, vy + 1, 84, 2);
          }

          lctx.fillStyle = '#94a3b8';
          lctx.fillRect(184, 122, 10, 34);
          lctx.fillStyle = '#0f172a';
          lctx.fillRect(187, 130, 4, 18);

          wallTextures.push(lctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data);
        }

        // Darker damp Backrooms carpet floor
        const fc = document.createElement('canvas');
        fc.width = TEX_SIZE; fc.height = TEX_SIZE;
        const fctx = fc.getContext('2d');
        fctx.fillStyle = '#2b210b';
        fctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);
        const fImg = fctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);
        const fp = fImg.data;
        for (let y = 0; y < TEX_SIZE; y++) {
          for (let x = 0; x < TEX_SIZE; x++) {
            const idx = (y * TEX_SIZE + x) * 4;
            const n = (hash2(x, y, 55) - 0.5) * 24;
            const weave = ((x + y) % 4 === 0) ? -7 : 4;
            fp[idx] = Math.max(4, Math.min(255, fp[idx] + n + weave));
            fp[idx + 1] = Math.max(3, Math.min(255, fp[idx + 1] + (n + weave) * 0.9));
            fp[idx + 2] = Math.max(1, Math.min(255, fp[idx + 2] + (n + weave) * 0.6));
          }
        }
        fctx.putImageData(fImg, 0, 0);
        fctx.fillStyle = 'rgba(10, 16, 6, 0.5)';
        fctx.beginPath();
        fctx.arc(84, 96, 44, 0, Math.PI * 2);
        fctx.arc(192, 176, 36, 0, Math.PI * 2);
        fctx.fill();
        floorTexData = fctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;

        // Darker ceiling texture with dim fluorescent tiles
        const cc = document.createElement('canvas');
        cc.width = TEX_SIZE; cc.height = TEX_SIZE;
        const cctx = cc.getContext('2d');
        cctx.fillStyle = '#1f1809';
        cctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);
        cctx.strokeStyle = '#0f0b04';
        cctx.lineWidth = 4;
        cctx.strokeRect(0, 0, TEX_SIZE, TEX_SIZE);
        cctx.strokeRect(0, 0, TEX_SIZE / 2, TEX_SIZE / 2);
        cctx.strokeRect(TEX_SIZE / 2, TEX_SIZE / 2, TEX_SIZE / 2, TEX_SIZE / 2);
        cctx.fillStyle = '#fde047';
        cctx.fillRect(56, 56, 144, 48);
        cctx.fillStyle = '#fef9c3';
        cctx.fillRect(64, 64, 128, 32);
        ceilTexData = cctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;

        // Realistic Rote Sprite
        const rc = document.createElement('canvas');
        rc.width = 256; rc.height = 384;
        const rctx = rc.getContext('2d');

        const rg = rctx.createRadialGradient(128, 175, 12, 128, 185, 134);
        rg.addColorStop(0, 'rgba(220, 45, 55, 0.38)');
        rg.addColorStop(0.55, 'rgba(110, 35, 35, 0.2)');
        rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        rctx.fillStyle = rg;
        rctx.fillRect(0, 0, 256, 384);

        const limbGrad = rctx.createLinearGradient(85, 0, 170, 0);
        limbGrad.addColorStop(0, '#2a262c');
        limbGrad.addColorStop(0.35, '#59525c');
        limbGrad.addColorStop(0.65, '#453f47');
        limbGrad.addColorStop(1, '#231f24');

        rctx.strokeStyle = limbGrad;
        rctx.lineWidth = 11;
        rctx.lineCap = 'round';
        rctx.beginPath();
        rctx.moveTo(116, 212);
        rctx.lineTo(106, 298);
        rctx.lineTo(110, 380);
        rctx.moveTo(140, 212);
        rctx.lineTo(150, 298);
        rctx.lineTo(146, 380);
        rctx.stroke();

        rctx.fillStyle = '#736a75';
        rctx.beginPath();
        rctx.arc(107, 298, 4.5, 0, Math.PI * 2);
        rctx.arc(149, 298, 4.5, 0, Math.PI * 2);
        rctx.fill();

        const torsoGrad = rctx.createLinearGradient(98, 96, 158, 215);
        torsoGrad.addColorStop(0, '#363038');
        torsoGrad.addColorStop(0.35, '#68606b');
        torsoGrad.addColorStop(0.7, '#4d4650');
        torsoGrad.addColorStop(1, '#262128');
        rctx.fillStyle = torsoGrad;
        rctx.beginPath();
        rctx.moveTo(100, 96);
        rctx.lineTo(156, 96);
        rctx.lineTo(142, 215);
        rctx.lineTo(114, 215);
        rctx.closePath();
        rctx.fill();

        rctx.strokeStyle = '#241f26';
        rctx.lineWidth = 3.5;
        rctx.beginPath();
        rctx.moveTo(128, 102);
        rctx.lineTo(128, 184);
        rctx.stroke();

        for (let rib = 0; rib < 5; rib++) {
          const ry = 114 + rib * 13.5;
          rctx.strokeStyle = '#231e25';
          rctx.lineWidth = 3.2;
          rctx.beginPath();
          rctx.moveTo(109, ry + 2);
          rctx.quadraticCurveTo(128, ry + 8, 147, ry + 2);
          rctx.stroke();

          rctx.strokeStyle = '#8d8391';
          rctx.lineWidth = 2.2;
          rctx.beginPath();
          rctx.moveTo(110, ry);
          rctx.quadraticCurveTo(128, ry + 5, 146, ry);
          rctx.stroke();
        }

        rctx.strokeStyle = '#948999';
        rctx.lineWidth = 2.8;
        rctx.beginPath();
        rctx.moveTo(128, 103);
        rctx.lineTo(102, 97);
        rctx.moveTo(128, 103);
        rctx.lineTo(154, 97);
        rctx.stroke();

        rctx.strokeStyle = limbGrad;
        rctx.lineWidth = 9.5;
        rctx.beginPath();
        rctx.moveTo(102, 100);
        rctx.lineTo(83, 186);
        rctx.lineTo(88, 274);
        rctx.moveTo(154, 100);
        rctx.lineTo(173, 186);
        rctx.lineTo(168, 274);
        rctx.stroke();

        rctx.strokeStyle = '#7d7480';
        rctx.lineWidth = 1.6;
        rctx.beginPath();
        rctx.moveTo(84, 192);
        rctx.lineTo(87, 268);
        rctx.moveTo(172, 192);
        rctx.lineTo(169, 268);
        rctx.stroke();

        const drawRoteClaws = (hx, hy, dir) => {
          for (let c = -1.5; c <= 1.5; c += 1) {
            rctx.strokeStyle = '#e5e7eb';
            rctx.lineWidth = 2.6;
            rctx.beginPath();
            rctx.moveTo(hx + c * 3.5, hy);
            rctx.quadraticCurveTo(hx + c * 5, hy + 18, hx + c * 6 - dir * 5, hy + 35);
            rctx.stroke();

            rctx.strokeStyle = '#dc2626';
            rctx.lineWidth = 2.4;
            rctx.beginPath();
            rctx.moveTo(hx + c * 5.5 - dir * 2, hy + 22);
            rctx.lineTo(hx + c * 6 - dir * 5, hy + 35);
            rctx.stroke();
          }
        };
        drawRoteClaws(88, 274, -1);
        drawRoteClaws(168, 274, 1);

        rctx.fillStyle = '#4a434d';
        rctx.fillRect(121, 74, 14, 24);
        rctx.strokeStyle = '#262129';
        rctx.lineWidth = 2;
        rctx.beginPath();
        rctx.moveTo(125, 76); rctx.lineTo(123, 96);
        rctx.moveTo(131, 76); rctx.lineTo(133, 96);
        rctx.stroke();

        const headGrad = rctx.createRadialGradient(124, 42, 4, 128, 48, 32);
        headGrad.addColorStop(0, '#7c7380');
        headGrad.addColorStop(0.65, '#524b54');
        headGrad.addColorStop(1, '#29242b');
        rctx.fillStyle = headGrad;
        rctx.beginPath();
        rctx.ellipse(128, 48, 21.5, 31.5, 0.06, 0, Math.PI * 2);
        rctx.fill();

        rctx.fillStyle = '#1b161d';
        rctx.beginPath();
        rctx.ellipse(119, 42, 7.5, 5.2, -0.15, 0, Math.PI * 2);
        rctx.ellipse(137, 42, 7.5, 5.2, 0.15, 0, Math.PI * 2);
        rctx.ellipse(116, 55, 4.2, 8.5, 0.2, 0, Math.PI * 2);
        rctx.ellipse(140, 55, 4.2, 8.5, -0.2, 0, Math.PI * 2);
        rctx.fill();

        rctx.shadowColor = '#ff001a';
        rctx.shadowBlur = 16;
        rctx.fillStyle = '#ff1a2e';
        rctx.beginPath();
        rctx.ellipse(119, 42, 5.5, 3.2, -0.2, 0, Math.PI * 2);
        rctx.ellipse(137, 42, 5.5, 3.2, 0.2, 0, Math.PI * 2);
        rctx.fill();

        rctx.fillStyle = '#ffffff';
        rctx.beginPath();
        rctx.arc(119, 42, 1.6, 0, Math.PI * 2);
        rctx.arc(137, 42, 1.6, 0, Math.PI * 2);
        rctx.fill();
        rctx.shadowBlur = 0;

        rctx.fillStyle = '#3b040b';
        rctx.beginPath();
        rctx.moveTo(114, 60);
        rctx.quadraticCurveTo(128, 77, 142, 60);
        rctx.quadraticCurveTo(128, 65, 114, 60);
        rctx.fill();

        rctx.fillStyle = '#f8fafc';
        for (let tx = 116; tx <= 140; tx += 4.6) {
          rctx.beginPath();
          rctx.moveTo(tx - 1.6, 61);
          rctx.lineTo(tx, 69);
          rctx.lineTo(tx + 1.6, 61);
          rctx.fill();
        }
        spriteTextures.rote = rc;

        // Small Creepy Spider Sprite
        const sc = document.createElement('canvas');
        sc.width = 128; sc.height = 128;
        const sctx = sc.getContext('2d');
        sctx.strokeStyle = '#140406';
        sctx.lineWidth = 5;
        for (let s = -1; s <= 1; s += 2) {
          for (let l = 0; l < 4; l++) {
            sctx.beginPath();
            sctx.moveTo(64, 96);
            sctx.lineTo(64 + s * (26 + l * 6), 76 + l * 7);
            sctx.lineTo(64 + s * (40 + l * 5), 118);
            sctx.stroke();
          }
        }
        sctx.fillStyle = '#0f0204';
        sctx.beginPath();
        sctx.arc(64, 96, 17, 0, Math.PI * 2);
        sctx.fill();
        sctx.fillStyle = '#ff1e38';
        sctx.fillRect(56, 89, 4, 4);
        sctx.fillRect(68, 89, 4, 4);
        spriteTextures.spider = sc;

        // Soul Shard Sprite
        const shc = document.createElement('canvas');
        shc.width = 128; shc.height = 128;
        const shctx = shc.getContext('2d');
        shctx.shadowColor = '#facc15';
        shctx.shadowBlur = 24;
        shctx.fillStyle = '#fef08a';
        shctx.beginPath();
        shctx.moveTo(64, 20);
        shctx.lineTo(96, 64);
        shctx.lineTo(64, 108);
        shctx.lineTo(32, 64);
        shctx.closePath();
        shctx.fill();
        spriteTextures.shard = shc;

        // Power-ups
        const pColors = {
          flare: '#fb923c',
          adrenaline: '#22d3ee',
          cloak: '#c084fc',
          repellent: '#4ade80'
        };
        for (const [k, col] of Object.entries(pColors)) {
          const pc = document.createElement('canvas');
          pc.width = 128; pc.height = 128;
          const pctx = pc.getContext('2d');
          pctx.shadowColor = col;
          pctx.shadowBlur = 22;
          pctx.fillStyle = col;
          pctx.beginPath();
          pctx.arc(64, 68, 28, 0, Math.PI * 2);
          pctx.fill();
          pctx.fillStyle = '#050001';
          pctx.font = 'bold 26px Courier New';
          pctx.textAlign = 'center';
          pctx.fillText(k[0].toUpperCase(), 64, 77);
          spriteTextures['pu_' + k] = pc;
        }

        // Single Exit Portal
        ['sealed', 'open'].forEach((mode) => {
          const ec = document.createElement('canvas');
          ec.width = 256; ec.height = 256;
          const ectx = ec.getContext('2d');
          const col = mode === 'open' ? '#22c55e' : '#ef4444';
          ectx.shadowColor = col;
          ectx.shadowBlur = 32;
          ectx.strokeStyle = col;
          ectx.lineWidth = 10;
          ectx.strokeRect(48, 24, 160, 224);
          ectx.fillStyle = mode === 'open' ? 'rgba(34, 197, 94, 0.45)' : 'rgba(185, 28, 28, 0.35)';
          ectx.fillRect(48, 24, 160, 224);
          ectx.fillStyle = '#ffffff';
          ectx.font = 'bold 26px Courier New';
          ectx.textAlign = 'center';
          ectx.fillText(mode === 'open' ? 'EXIT OPEN' : 'SEALED', 128, 140);
          spriteTextures['exit_' + mode] = ec;
        });
      }
      buildProceduralTextures();

      function formatTime(sec) {
        const s = Math.floor(sec);
        const m = Math.floor(s / 60);
        const rem = s % 60;
        return String(m).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
      }

      function updatePlaytimeUI() {
        const formatted = formatTime(totalPlaytime);
        const hudT = container.querySelector('#rote-hud-time');
        const menuT = container.querySelector('#rote-menu-time');
        if (hudT) hudT.textContent = 'TIME: ' + formatted;
        if (menuT) menuT.textContent = formatted;
      }
      updatePlaytimeUI();

      // Game State
      let currentDiffKey = 'medium';
      // States: 'menu' | 'loading_controls' | 'controls' | 'loading_game' | 'playing' | 'jumpscare' | 'win'
      let state = 'menu';
      let animFrameId = null;
      let loadingInterval = null;
      let lastTimestamp = 0;

      // 3D Grid, Fire Doors (Tile 5/6), Wall-Recessed Lockers (Tile 7), & Dim Ceiling Lights
      let grid = [];
      let gridW = 71;
      let gridH = 71;
      let exitTile = { x: 1, y: 1 };
      let shards = [];
      let powerups = [];
      let spiders = [];
      let rotes = [];
      let doorsMap = new Map();
      let lockersList = [];
      let footprints = [];
      let dimLights = [];
      let screenSpiders = [];

      // Random ~1-minute fakeout/joke jumpscare state
      let nextFakeScareTimer = 45 + Math.random() * 25;
      let fakeScareRemaining = 0;

      // Shared distance field from player for smart Rote pathfinding & 7-tile surge check
      let playerDistField = null;
      let distFieldTimer = 0;

      // Player with Juke Dash & Wall-Recessed Locker Hiding
      const player = {
        x: 1.5,
        y: 1.5,
        vx: 0,
        vy: 0,
        angle: 0,
        turnVel: 0,
        bobPhase: 0,
        baseSpeed: PLAYER_BASE_SPEED,
        stamina: 100,
        shardsCollected: 0,
        jukesCount: 0,
        jukeCooldown: 0,
        jukeMaxCooldown: 2.6,
        jukeActiveTimer: 0,
        jukeDirX: 0,
        jukeDirY: 0,
        jukeBannerTimer: 0,
        jukeBannerText: '',
        hiding: false,
        lockerTile: null,
        savedPos: null,
        score: 0,
        runTime: 0,
        buffs: {
          flare: 0,
          adrenaline: 0,
          cloak: 0,
          repellent: 0
        }
      };

      const keys = {};

      // ============================================================================
      // JUKE DASH / ANKLE-BREAKER MECHANIC
      // ============================================================================
      function triggerJukeDash() {
        if (state !== 'playing' || player.hiding) return;
        if (player.jukeCooldown > 0) return;

        let moveForward = 0;
        let moveStrafe = 0;
        if (keys['KeyW'] || keys['ArrowUp']) moveForward += 1;
        if (keys['KeyS'] || keys['ArrowDown']) moveForward -= 1;
        if (keys['KeyD']) moveStrafe += 1;
        if (keys['KeyA']) moveStrafe -= 1;

        const cosA = Math.cos(player.angle);
        const sinA = Math.sin(player.angle);

        let dx = cosA * moveForward - sinA * moveStrafe;
        let dy = sinA * moveForward + cosA * moveStrafe;

        if (Math.hypot(dx, dy) < 0.05) {
          dx = cosA;
          dy = sinA;
        } else {
          const mag = Math.hypot(dx, dy);
          dx /= mag;
          dy /= mag;
        }

        player.jukeDirX = dx;
        player.jukeDirY = dy;
        player.jukeActiveTimer = 0.24;
        player.jukeCooldown = player.jukeMaxCooldown;
        playSfx('juke');

        const cfg = DIFFICULTIES[currentDiffKey];
        let brokeAnkles = 0;
        for (const r of rotes) {
          const dist = Math.hypot(r.x - player.x, r.y - player.y);
          if (dist < 3.4 && r.stunTimer <= 0) {
            brokeAnkles++;
            r.stunTimer = 2.15;
            const lungeDirX = (player.x - r.x) / Math.max(0.1, dist);
            const lungeDirY = (player.y - r.y) / Math.max(0.1, dist);
            r.overshootVx = lungeDirX * (r.speed * 1.45);
            r.overshootVy = lungeDirY * (r.speed * 1.45);
            r.overshootTimer = 0.35;
          }
        }

        if (brokeAnkles > 0) {
          player.jukesCount += brokeAnkles;
          player.score += 250 * brokeAnkles * cfg.scoreMult;
          player.stamina = Math.min(100, player.stamina + 28);
          player.jukeBannerText = brokeAnkles > 1
            ? `DOUBLE ANKLE-BREAKER! +${250 * brokeAnkles * cfg.scoreMult} PTS`
            : `JUKED ROTE! ANKLES BROKEN (+${Math.round(250 * cfg.scoreMult)})`;
          player.jukeBannerTimer = 2.0;
          playSfx('ankle_break');
        } else {
          player.jukeBannerText = 'JUKE DASH!';
          player.jukeBannerTimer = 0.75;
        }
      }

      // ============================================================================
      // INTERACTION: SLAM FIRE DOORS (5s BLOCK) & WALL-RECESSED LOCKERS
      // ============================================================================
      function getFrontInteractable() {
        const cosA = Math.cos(player.angle);
        const sinA = Math.sin(player.angle);
        const checkDists = [0.75, 1.15, 1.55];
        for (const d of checkDists) {
          const tx = Math.floor(player.x + cosA * d);
          const ty = Math.floor(player.y + sinA * d);
          if (tx < 0 || tx >= gridW || ty < 0 || ty >= gridH) continue;
          const cell = grid[ty][tx];
          if (cell === 5 || cell === 6) {
            const door = doorsMap.get(`${tx},${ty}`);
            if (door && !door.broken) {
              return { type: 'door', x: tx, y: ty, door };
            }
          }
          if (cell === 7) {
            return { type: 'locker', x: tx, y: ty };
          }
        }
        const px = Math.floor(player.x);
        const py = Math.floor(player.y);
        const adj = [
          [px + 1, py],
          [px - 1, py],
          [px, py + 1],
          [px, py - 1]
        ];
        for (const [ax, ay] of adj) {
          if (ax >= 0 && ax < gridW && ay >= 0 && ay < gridH && grid[ay][ax] === 7) {
            return { type: 'locker', x: ax, y: ay };
          }
        }
        return null;
      }

      function handleInteract() {
        if (state !== 'playing') return;

        if (player.hiding) {
          player.hiding = false;
          if (player.savedPos) {
            player.x = player.savedPos.x;
            player.y = player.savedPos.y;
          }
          player.lockerTile = null;
          playSfx('locker');
          return;
        }

        const target = getFrontInteractable();
        if (!target) return;

        if (target.type === 'door') {
          target.door.hp = 5.0;
          target.door.bashSoundTimer = 0;
          grid[target.y][target.x] = 5;
          playSfx('door_slam');
          for (const r of rotes) {
            if (Math.hypot(r.x - (target.x + 0.5), r.y - (target.y + 0.5)) < 2.2) {
              r.stunTimer = Math.max(r.stunTimer, 0.55);
            }
          }
        } else if (target.type === 'locker') {
          player.hiding = true;
          player.savedPos = { x: player.x, y: player.y };
          player.lockerTile = { x: target.x, y: target.y };

          const dirs = [
            [1, 0, 0],
            [0, 1, Math.PI / 2],
            [-1, 0, Math.PI],
            [0, -1, -Math.PI / 2]
          ];
          for (const [dx, dy, ang] of dirs) {
            const nx = target.x + dx;
            const ny = target.y + dy;
            if (nx >= 0 && nx < gridW && ny >= 0 && ny < gridH && grid[ny][nx] === 0) {
              player.angle = ang;
              player.x = target.x + 0.5 + dx * 0.22;
              player.y = target.y + 0.5 + dy * 0.22;
              break;
            }
          }
          playSfx('locker');
        }
      }

      // ============================================================================
      // MASSIVE INTERCONNECTED BACKROOMS LABYRINTH + DOORS + WALL-RECESSED LOCKERS
      // ============================================================================
      function generateSolvableMaze(w, h, doorTarget, lockerTarget) {
        if (w % 2 === 0) w++;
        if (h % 2 === 0) h++;
        const pickWallType = () => 1 + Math.floor(Math.random() * 4);
        const map = Array.from({ length: h }, () => {
          const row = new Uint8Array(w);
          for (let x = 0; x < w; x++) row[x] = pickWallType();
          return row;
        });

        doorsMap.clear();
        lockersList = [];

        const stack = [[1, 1]];
        map[1][1] = 0;
        const dirs = [
          [0, -2],
          [2, 0],
          [0, 2],
          [-2, 0]
        ];

        while (stack.length > 0) {
          const [cx, cy] = stack[stack.length - 1];
          const neighbors = [];
          for (const [dx, dy] of dirs) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx > 0 && nx < w - 1 && ny > 0 && ny < h - 1 && map[ny][nx] > 0) {
              neighbors.push([nx, ny, cx + dx / 2, cy + dy / 2]);
            }
          }
          if (neighbors.length > 0) {
            const [nx, ny, mx, my] = neighbors[Math.floor(Math.random() * neighbors.length)];
            map[my][mx] = 0;
            map[ny][nx] = 0;
            stack.push([nx, ny]);
          } else {
            stack.pop();
          }
        }

        // Braiding pass: create loops & intersections so flanking Rotes have real alternate routes to surround the player
        const cardinal = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (let pass = 0; pass < 3; pass++) {
          for (let y = 1; y < h - 1; y += 2) {
            for (let x = 1; x < w - 1; x += 2) {
              if (map[y][x] !== 0) continue;
              let openNeighbors = 0;
              const closedWalls = [];
              for (const [dx, dy] of cardinal) {
                const wx = x + dx;
                const wy = y + dy;
                const nx = x + dx * 2;
                const ny = y + dy * 2;
                if (map[wy][wx] === 0) {
                  openNeighbors++;
                } else if (nx > 0 && nx < w - 1 && ny > 0 && ny < h - 1) {
                  closedWalls.push([wx, wy, nx, ny]);
                }
              }
              if (openNeighbors === 1 && closedWalls.length > 0 && Math.random() < 0.94) {
                const [wx, wy, nx, ny] = closedWalls[Math.floor(Math.random() * closedWalls.length)];
                map[wy][wx] = 0;
                map[ny][nx] = 0;
              }
            }
          }
        }

        const extraLoops = Math.floor((w * h) * 0.16);
        for (let i = 0; i < extraLoops; i++) {
          const rx = 2 + Math.floor(Math.random() * (w - 4));
          const ry = 2 + Math.floor(Math.random() * (h - 4));
          if (map[ry][rx] > 0) {
            const openN = (map[ry - 1][rx] === 0 ? 1 : 0) + (map[ry + 1][rx] === 0 ? 1 : 0);
            const openW = (map[ry][rx - 1] === 0 ? 1 : 0) + (map[ry][rx + 1] === 0 ? 1 : 0);
            if ((openN === 2 && openW === 0) || (openW === 2 && openN === 0)) {
              map[ry][rx] = 0;
            }
          }
        }

        // Carve small chambers & pillar rooms great for juking Rotes around corners
        const roomCount = Math.floor((w * h) / 135);
        for (let r = 0; r < roomCount; r++) {
          const cx = 3 + Math.floor(Math.random() * (w - 6));
          const cy = 3 + Math.floor(Math.random() * (h - 6));
          const rw = Math.random() < 0.5 ? 2 : 1;
          const rh = Math.random() < 0.5 ? 2 : 1;
          for (let dy = -1; dy <= rh; dy++) {
            for (let dx = -1; dx <= rw; dx++) {
              const tx = cx + dx;
              const ty = cy + dy;
              if (tx > 1 && tx < w - 2 && ty > 1 && ty < h - 2) {
                map[ty][tx] = 0;
              }
            }
          }
        }

        // Place Heavy Fire Doors (Tile 5) in 1-tile corridor chokepoints
        const doorwayCandidates = [];
        for (let y = 2; y < h - 2; y++) {
          for (let x = 2; x < w - 2; x++) {
            if (map[y][x] !== 0) continue;
            const chokeH = map[y - 1][x] > 0 && map[y + 1][x] > 0 && map[y][x - 1] === 0 && map[y][x + 1] === 0;
            const chokeV = map[y][x - 1] > 0 && map[y][x + 1] > 0 && map[y - 1][x] === 0 && map[y + 1][x] === 0;
            if (chokeH || chokeV) {
              doorwayCandidates.push({ x, y });
            }
          }
        }
        for (let i = doorwayCandidates.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [doorwayCandidates[i], doorwayCandidates[j]] = [doorwayCandidates[j], doorwayCandidates[i]];
        }
        for (const d of doorwayCandidates) {
          if (doorsMap.size >= doorTarget) break;
          let tooClose = false;
          doorsMap.forEach((existing) => {
            if (Math.hypot(existing.x - d.x, existing.y - d.y) < 7) tooClose = true;
          });
          if (!tooClose) {
            map[d.y][d.x] = 5;
            doorsMap.set(`${d.x},${d.y}`, {
              x: d.x,
              y: d.y,
              hp: 5.0,
              bashSoundTimer: 0,
              broken: false
            });
          }
        }

        // Place Wall-Recessed Lockers / Bunkers (Tile 7) embedded flush inside solid walls
        const lockerCandidates = [];
        for (let y = 2; y < h - 2; y++) {
          for (let x = 2; x < w - 2; x++) {
            if (map[y][x] < 1 || map[y][x] > 4) continue;
            const n0 = map[y - 1][x] === 0;
            const s0 = map[y + 1][x] === 0;
            const w0 = map[y][x - 1] === 0;
            const e0 = map[y][x + 1] === 0;
            const openSides = (n0 ? 1 : 0) + (s0 ? 1 : 0) + (w0 ? 1 : 0) + (e0 ? 1 : 0);
            if (openSides === 1) {
              lockerCandidates.push({ x, y });
            }
          }
        }
        for (let i = lockerCandidates.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [lockerCandidates[i], lockerCandidates[j]] = [lockerCandidates[j], lockerCandidates[i]];
        }
        for (const lk of lockerCandidates) {
          if (lockersList.length >= lockerTarget) break;
          const tooClose = lockersList.some((exL) => Math.hypot(exL.x - lk.x, exL.y - lk.y) < 8);
          if (!tooClose) {
            map[lk.y][lk.x] = 7;
            lockersList.push({ x: lk.x, y: lk.y });
          }
        }

        return { map, w, h };
      }

      function isPathTraversable(cell) {
        return cell === 0 || cell === 5 || cell === 6;
      }

      function computeDistances(map, w, h, startX, startY) {
        const dist = Array.from({ length: h }, () => new Int32Array(w).fill(-1));
        const q = [[startX, startY]];
        dist[startY][startX] = 0;
        let head = 0;
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        while (head < q.length) {
          const [x, y] = q[head++];
          const d = dist[y][x];
          for (const [dx, dy] of dirs) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h && isPathTraversable(map[ny][nx]) && dist[ny][nx] === -1) {
              dist[ny][nx] = d + 1;
              q.push([nx, ny]);
            }
          }
        }
        return { dist, reachable: q };
      }

      // ============================================================================
      // SMART ROTE PACK BRAIN:
      // - When roteCount > 1: Rote #0 is the Primary Direct Chaser (shortest path + predictive lead).
      // - All other Rotes (1..N-1) are Enclosing Flankers! They penalize tiles on the
      //   primary chaser's approach vector and route around wide corridors using their
      //   1.5x distant surge (>7 tiles) to approach the player from opposite/orthogonal
      //   angles (180° ambush behind/ahead in 2-Rote mode, 360° surround in Hard/Demon!).
      // ============================================================================
      function rebuildPlayerDistanceField(px, py) {
        const total = gridW * gridH;
        if (!playerDistField || playerDistField.length !== total) {
          playerDistField = new Int32Array(total);
        }
        playerDistField.fill(999999);

        const sx = Math.max(1, Math.min(gridW - 2, px));
        const sy = Math.max(1, Math.min(gridH - 2, py));
        const qx = new Int16Array(total);
        const qy = new Int16Array(total);
        let head = 0;
        let tail = 0;

        playerDistField[sy * gridW + sx] = 0;
        qx[tail] = sx;
        qy[tail] = sy;
        tail++;

        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        while (head < tail) {
          const cx = qx[head];
          const cy = qy[head];
          const nextD = playerDistField[cy * gridW + cx] + 1;
          head++;

          for (let d = 0; d < 4; d++) {
            const nx = cx + dirs[d][0];
            const ny = cy + dirs[d][1];
            if (nx > 0 && nx < gridW - 1 && ny > 0 && ny < gridH - 1 && isPathTraversable(grid[ny][nx])) {
              const nIdx = ny * gridW + nx;
              if (nextD < playerDistField[nIdx]) {
                playerDistField[nIdx] = nextD;
                qx[tail] = nx;
                qy[tail] = ny;
                tail++;
              }
            }
          }
        }
      }

      function getSmartRoteStep(r) {
        const rTx = Math.floor(r.x);
        const rTy = Math.floor(r.y);
        if (!playerDistField) return null;

        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        let bestStep = null;
        let bestScore = Infinity;

        const curDist = playerDistField[rTy * gridW + rTx] || 999;

        // Primary Chaser (role === 'chaser') hunts straight down the shortest path + anticipates player velocity
        const isFlanker = r.role === 'flanker' && rotes.length > 1;
        // Flankers actively circle around wide whenever outside 3.5 tiles so they enclose the player from opposite sides
        const flankActive = isFlanker && curDist > 3.5 && curDist < 42;

        // Primary chaser's vector relative to the player (used by flankers to avoid stacking behind the chaser)
        const leadRote = rotes[0];
        let leadDirX = 0;
        let leadDirY = 0;
        if (leadRote) {
          const ldx = leadRote.x - player.x;
          const ldy = leadRote.y - player.y;
          const lMag = Math.hypot(ldx, ldy) || 1;
          leadDirX = ldx / lMag;
          leadDirY = ldy / lMag;
        }

        // Player's current heading/velocity direction so flankers can cut off escape routes ahead of the player
        const pVelMag = Math.hypot(player.vx, player.vy);
        const pMoveX = pVelMag > 0.15 ? player.vx / pVelMag : Math.cos(player.angle);
        const pMoveY = pVelMag > 0.15 ? player.vy / pVelMag : Math.sin(player.angle);

        for (let d = 0; d < 4; d++) {
          const nx = rTx + dirs[d][0];
          const ny = rTy + dirs[d][1];
          if (nx > 0 && nx < gridW - 1 && ny > 0 && ny < gridH - 1 && isPathTraversable(grid[ny][nx])) {
            const tileDist = playerDistField[ny * gridW + nx];
            let score = tileDist;

            const candWx = nx + 0.5;
            const candWy = ny + 0.5;
            const toCandX = candWx - player.x;
            const toCandY = candWy - player.y;
            const candDist = Math.hypot(toCandX, toCandY) || 1;
            const normCandX = toCandX / candDist;
            const normCandY = toCandY / candDist;

            // Avoid stepping right back onto the previous tile unless it's a dead-end
            if (r.prevTile && r.prevTile[0] === nx && r.prevTile[1] === ny) {
              score += 0.65;
            }

            if (!isFlanker) {
              // Primary Chaser: slight preference for tiles directly intercepting player's movement vector
              const interceptDot = normCandX * pMoveX + normCandY * pMoveY;
              score -= interceptDot * 0.25;
            } else if (flankActive) {
              // 1. Repel flankers away from the Primary Chaser's corridor so they go AROUND instead of following single-file
              const alignWithChaser = normCandX * leadDirX + normCandY * leadDirY;
              if (alignWithChaser > 0.2) {
                score += alignWithChaser * 2.45;
              }

              // 2. Steer each flanker toward its assigned surround angle around the player (e.g., opposite 180° in Medium, 90°/180°/270° in Hard, 360° ring in Demon!)
              const desiredX = Math.cos(r.flankAngleOffset) * leadDirX - Math.sin(r.flankAngleOffset) * leadDirY;
              const desiredY = Math.sin(r.flankAngleOffset) * leadDirX + Math.cos(r.flankAngleOffset) * leadDirY;
              const angleMatch = normCandX * desiredX + normCandY * desiredY;
              score -= angleMatch * 1.85;

              // 3. Bonus for cutting off the corridor ahead of where the player is running
              const aheadCutDot = normCandX * pMoveX + normCandY * pMoveY;
              if (aheadCutDot > 0.25) {
                score -= aheadCutDot * 0.85;
              }
            }

            // Anti-clumping: keep all Rotes spread out across distinct corridors so they enclose every exit
            for (let j = 0; j < rotes.length; j++) {
              const other = rotes[j];
              if (other !== r) {
                const od = Math.hypot(candWx - other.x, candWy - other.y);
                if (od < 2.2) {
                  score += (2.2 - od) * 1.9;
                }
              }
            }

            if (score < bestScore) {
              bestScore = score;
              bestStep = [nx, ny];
            }
          }
        }
        return bestStep;
      }

      function hasLineOfSight(x0, y0, x1, y1) {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const dist = Math.hypot(dx, dy);
        if (dist > 14) return false;
        const steps = Math.ceil(dist * 3);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const tx = Math.floor(x0 + dx * t);
          const ty = Math.floor(y0 + dy * t);
          if (tx < 0 || tx >= gridW || ty < 0 || ty >= gridH || grid[ty][tx] > 0) {
            return false;
          }
        }
        return true;
      }

      function setupWorld(diffKey) {
        const cfg = DIFFICULTIES[diffKey];
        const generated = generateSolvableMaze(cfg.gridW, cfg.gridH, cfg.doorCount, cfg.lockerCount);
        grid = generated.map;
        gridW = generated.w;
        gridH = generated.h;

        const openTiles = [];
        for (let y = 2; y < gridH - 2; y++) {
          for (let x = 2; x < gridW - 2; x++) {
            if (grid[y][x] === 0) {
              const adj = (grid[y - 1][x] === 0 ? 1 : 0) + (grid[y + 1][x] === 0 ? 1 : 0) +
                          (grid[y][x - 1] === 0 ? 1 : 0) + (grid[y][x + 1] === 0 ? 1 : 0);
              if (adj >= 2) openTiles.push([x, y]);
            }
          }
        }
        const startTile = openTiles[Math.floor(Math.random() * openTiles.length)] || [1, 1];
        const { dist, reachable } = computeDistances(grid, gridW, gridH, startTile[0], startTile[1]);

        const openReachable = reachable.filter(([x, y]) => grid[y][x] === 0);

        player.x = startTile[0] + 0.5;
        player.y = startTile[1] + 0.5;
        player.vx = 0;
        player.vy = 0;
        const faceDirs = [[1, 0, 0], [0, 1, Math.PI / 2], [-1, 0, Math.PI], [0, -1, -Math.PI / 2]];
        for (const [dx, dy, ang] of faceDirs) {
          if (grid[startTile[1] + dy]?.[startTile[0] + dx] === 0) {
            player.angle = ang;
            break;
          }
        }
        player.turnVel = 0;
        player.bobPhase = 0;
        player.stamina = 100;
        player.shardsCollected = 0;
        player.jukesCount = 0;
        player.jukeCooldown = 0;
        player.jukeActiveTimer = 0;
        player.jukeBannerTimer = 0;
        player.hiding = false;
        player.lockerTile = null;
        player.savedPos = null;
        player.score = 0;
        player.runTime = 0;
        player.buffs = { flare: 0, adrenaline: 0, cloak: 0, repellent: 0 };

        footprints = [{ x: player.x, y: player.y, t: 0 }];

        nextFakeScareTimer = 42 + Math.random() * 28;
        fakeScareRemaining = 0;
        fakeScareLayer.style.display = 'none';

        // Single Exit Portal placed deep in the maze
        const sortedByDist = openReachable
          .slice()
          .sort((a, b) => dist[b[1]][b[0]] - dist[a[1]][a[0]]);
        const deepestPool = sortedByDist.slice(0, Math.max(8, Math.floor(sortedByDist.length * 0.08)));
        const chosenExit = deepestPool[Math.floor(Math.random() * deepestPool.length)] || sortedByDist[0];
        exitTile = { x: chosenExit[0], y: chosenExit[1] };

        const usedKeys = new Set([
          startTile[0] + ',' + startTile[1],
          exitTile.x + ',' + exitTile.y
        ]);

        function pickFreeReachableTile(minDist, maxDist) {
          const candidates = openReachable.filter(([x, y]) => {
            const k = x + ',' + y;
            const d = dist[y][x];
            return !usedKeys.has(k) && d >= minDist && (maxDist === undefined || d <= maxDist);
          });
          if (candidates.length === 0) {
            const fallback = openReachable.filter(([x, y]) => !usedKeys.has(x + ',' + y) && dist[y][x] >= 6);
            const pick = fallback[Math.floor(Math.random() * fallback.length)] || openReachable[openReachable.length - 1];
            usedKeys.add(pick[0] + ',' + pick[1]);
            return pick;
          }
          const pick = candidates[Math.floor(Math.random() * candidates.length)];
          usedKeys.add(pick[0] + ',' + pick[1]);
          return pick;
        }

        // Darker, sparser flickering fluorescent ceiling lights
        dimLights = [];
        const lightSpacing = 6;
        for (let y = 2; y < gridH - 2; y += lightSpacing) {
          for (let x = 2; x < gridW - 2; x += lightSpacing) {
            if (grid[y][x] === 0) {
              dimLights.push({
                x: x + 0.5,
                y: y + 0.5,
                baseLevel: 0.34 + Math.random() * 0.16,
                flickerMode: Math.random() < 0.42,
                timer: Math.random() * 3.5,
                on: true,
                brightness: 0.42
              });
            }
          }
        }
        dimLights.push({
          x: player.x,
          y: player.y,
          baseLevel: 0.52,
          flickerMode: false,
          timer: 0,
          on: true,
          brightness: 0.52
        });

        // Spawn Soul Shards
        shards = [];
        for (let i = 0; i < cfg.shardsRequired; i++) {
          const [sx, sy] = pickFreeReachableTile(10);
          shards.push({
            tx: sx,
            ty: sy,
            x: sx + 0.5,
            y: sy + 0.5,
            collected: false
          });
        }

        // Spawn Power-ups
        const pTypes = ['flare', 'adrenaline', 'cloak', 'repellent'];
        powerups = [];
        for (let i = 0; i < cfg.powerupCount; i++) {
          const [px, py] = pickFreeReachableTile(6);
          powerups.push({
            tx: px,
            ty: py,
            x: px + 0.5,
            y: py + 0.5,
            type: pTypes[i % pTypes.length],
            collected: false
          });
        }

        // Spawn Small Creepy Spiders
        spiders = [];
        for (let i = 0; i < cfg.spiderCount; i++) {
          const [spx, spy] = pickFreeReachableTile(9);
          const ang = Math.random() * Math.PI * 2;
          spiders.push({
            x: spx + 0.5,
            y: spy + 0.5,
            vx: Math.cos(ang) * 1.6,
            vy: Math.sin(ang) * 1.6
          });
        }

        // Build initial player pathfinding field
        rebuildPlayerDistanceField(Math.floor(player.x), Math.floor(player.y));
        distFieldTimer = 0.15;

        // Spawn Rote(s) with Coordinated Pack Roles:
        // Index 0 = Primary Direct Chaser; Indices 1..N-1 = Enclosing Flankers distributed evenly around 360°
        rotes = [];
        for (let r = 0; r < cfg.roteCount; r++) {
          const [rx, ry] = r === 0
            ? pickFreeReachableTile(12, 18)
            : r < 3
            ? pickFreeReachableTile(15, 26)
            : pickFreeReachableTile(18, 42);
          const role = r === 0 ? 'chaser' : 'flanker';
          const flankAngleOffset = cfg.roteCount > 1
            ? (r / cfg.roteCount) * Math.PI * 2
            : 0;
          rotes.push({
            id: r + 1,
            role,
            flankAngleOffset,
            x: rx + 0.5,
            y: ry + 0.5,
            prevTile: [rx, ry],
            speed: cfg.roteBaseSpeed,
            nextStep: null,
            repathTimer: 0,
            stepAccum: Math.random() * 1.4,
            surging: false,
            stunTimer: 0,
            overshootTimer: 0,
            overshootVx: 0,
            overshootVy: 0
          });
        }

        clearScreenSpiders();
        updateHud();
      }

      function clearScreenSpiders() {
        screenSpiders.forEach((s) => s.el.remove());
        screenSpiders = [];
      }

      function triggerScreenBlockingSpider() {
        playSfx('spider');
        const spEl = document.createElement('div');
        const leftPct = 44 + Math.random() * 12;
        const topPct = 44 + Math.random() * 12;
        const rot = Math.floor(Math.random() * 40) - 20;

        spEl.style.cssText = `
          position: absolute;
          left: ${leftPct}%;
          top: ${topPct}%;
          width: 84%;
          height: 84%;
          transform: translate(-50%, -50%) rotate(${rot}deg);
          animation: roteSpiderCrawl 0.16s infinite;
          filter: drop-shadow(0 0 28px #000000);
        `;

        spEl.innerHTML = `
          <svg viewBox="0 0 200 200" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
            <g stroke="#080102" stroke-width="11" fill="none" stroke-linecap="round">
              <path d="M88,92 Q35,20 2,52" />
              <path d="M84,100 Q22,72 0,112" />
              <path d="M86,110 Q28,132 4,178" />
              <path d="M92,118 Q52,165 32,199" />
              <path d="M112,92 Q165,20 198,52" />
              <path d="M116,100 Q178,72 200,112" />
              <path d="M114,110 Q172,132 196,178" />
              <path d="M108,118 Q148,165 168,199" />
            </g>
            <ellipse cx="100" cy="128" rx="38" ry="48" fill="#090102" stroke="#3b070c" stroke-width="4"/>
            <path d="M87,114 L100,130 L113,114 L100,148 Z" fill="#dc2626"/>
            <circle cx="100" cy="78" r="24" fill="#070102"/>
            <path d="M91,96 L88,112 L95,100 Z" fill="#fef2f2"/>
            <path d="M109,96 L112,112 L105,100 Z" fill="#fef2f2"/>
            <circle cx="91" cy="68" r="4.8" fill="#ff1e38"/>
            <circle cx="109" cy="68" r="4.8" fill="#ff1e38"/>
            <circle cx="82" cy="74" r="3.2" fill="#ff1e38"/>
            <circle cx="118" cy="74" r="3.2" fill="#ff1e38"/>
          </svg>
        `;
        spiderScreenLayer.appendChild(spEl);
        screenSpiders.push({ el: spEl, timer: 4.8 });
      }

      // ============================================================================
      // NIGHTMARE FULL-SCREEN JUMPSCARE FACE
      // ============================================================================
      function drawNightmareRoteFace(targetCanvas, frameTick, isFakeout) {
        if (!targetCanvas) return;
        targetCanvas.width = container.clientWidth || 800;
        targetCanvas.height = container.clientHeight || 600;
        const jctx = targetCanvas.getContext('2d');
        const w = targetCanvas.width;
        const h = targetCanvas.height;
        const cx = w / 2 + (Math.random() - 0.5) * 26;
        const cy = h / 2 + (Math.random() - 0.5) * 26;
        const lungingZoom = isFakeout ? 1.18 : 1.32 + Math.sin(frameTick * 0.9) * 0.14;
        const scale = (Math.min(w, h) / 440) * lungingZoom;

        jctx.clearRect(0, 0, w, h);
        jctx.fillStyle = isFakeout ? 'rgba(5, 0, 1, 0.88)' : '#040001';
        jctx.fillRect(0, 0, w, h);

        const grad = jctx.createRadialGradient(cx, cy, 15 * scale, cx, cy, 420 * scale);
        grad.addColorStop(0, frameTick % 2 === 0 ? '#990817' : '#4a0209');
        grad.addColorStop(0.5, '#1f0104');
        grad.addColorStop(1, '#000000');
        jctx.fillStyle = grad;
        jctx.fillRect(0, 0, w, h);

        jctx.fillStyle = 'rgba(153, 12, 24, 0.65)';
        for (let s = 0; s < 14; s++) {
          const ang = (s / 14) * Math.PI * 2 + frameTick * 0.3;
          const dist = Math.min(w, h) * (0.28 + (s % 3) * 0.08);
          jctx.beginPath();
          jctx.ellipse(
            cx + Math.cos(ang) * dist,
            cy + Math.sin(ang) * dist,
            34 + (s % 4) * 18,
            11,
            ang,
            0,
            Math.PI * 2
          );
          jctx.fill();
        }

        jctx.save();
        jctx.translate(cx, cy);
        jctx.scale(scale, scale);

        const skullGrad = jctx.createRadialGradient(-18, -35, 16, 0, -14, 210);
        skullGrad.addColorStop(0, '#786e7a');
        skullGrad.addColorStop(0.5, '#363038');
        skullGrad.addColorStop(1, '#0e0b0f');
        jctx.fillStyle = skullGrad;
        jctx.shadowColor = '#ff001e';
        jctx.shadowBlur = 50;
        jctx.beginPath();
        jctx.ellipse(0, -14, 126, 236, (Math.random() - 0.5) * 0.08, 0, Math.PI * 2);
        jctx.fill();
        jctx.shadowBlur = 0;

        jctx.fillStyle = '#0c080e';
        jctx.beginPath();
        jctx.ellipse(-62, 24, 30, 78, 0.2, 0, Math.PI * 2);
        jctx.ellipse(62, 24, 30, 78, -0.2, 0, Math.PI * 2);
        jctx.fill();

        jctx.strokeStyle = '#690914';
        jctx.lineWidth = 3;
        for (let v = -2; v <= 2; v++) {
          jctx.beginPath();
          jctx.moveTo(v * 35, -180);
          jctx.quadraticCurveTo(v * 45 + 10, -120, v * 28, -88);
          jctx.stroke();
        }

        [-50, 50].forEach((ex) => {
          jctx.fillStyle = '#050306';
          jctx.beginPath();
          jctx.ellipse(ex, -68, 40, 28, ex < 0 ? -0.18 : 0.18, 0, Math.PI * 2);
          jctx.fill();

          jctx.shadowColor = '#ff001a';
          jctx.shadowBlur = 35;
          jctx.fillStyle = '#ff0a20';
          jctx.beginPath();
          jctx.ellipse(ex, -68, 29, 18, ex < 0 ? -0.18 : 0.18, 0, Math.PI * 2);
          jctx.fill();

          jctx.fillStyle = '#ffffff';
          jctx.beginPath();
          jctx.arc(ex + (Math.random() - 0.5) * 4, -68 + (Math.random() - 0.5) * 4, 4.5, 0, Math.PI * 2);
          jctx.fill();
          jctx.shadowBlur = 0;
        });

        jctx.fillStyle = '#240105';
        jctx.beginPath();
        jctx.ellipse(0, 92, 74, 118, 0, 0, Math.PI * 2);
        jctx.fill();
        jctx.strokeStyle = '#b91c1c';
        jctx.lineWidth = 6;
        jctx.stroke();

        for (let a = -58; a <= 58; a += 11) {
          jctx.fillStyle = '#f8fafc';
          jctx.beginPath();
          jctx.moveTo(a - 4.5, -14);
          jctx.lineTo(a, 38);
          jctx.lineTo(a + 4.5, -14);
          jctx.fill();

          jctx.fillStyle = '#dc2626';
          jctx.beginPath();
          jctx.moveTo(a - 2, 18);
          jctx.lineTo(a, 38);
          jctx.lineTo(a + 2, 18);
          jctx.fill();

          jctx.fillStyle = '#f8fafc';
          jctx.beginPath();
          jctx.moveTo(a - 4.5, 196);
          jctx.lineTo(a, 142);
          jctx.lineTo(a + 4.5, 196);
          jctx.fill();
        }

        [-1, 1].forEach((side) => {
          jctx.strokeStyle = '#332d36';
          jctx.lineWidth = 26;
          jctx.lineCap = 'round';
          jctx.beginPath();
          jctx.moveTo(side * 265, 220);
          jctx.lineTo(side * 135, 42);
          jctx.stroke();

          for (let c = -2; c <= 2; c++) {
            const bx = side * 135 + c * 12;
            const by = 42;
            jctx.strokeStyle = '#f1f5f9';
            jctx.lineWidth = 6.5;
            jctx.beginPath();
            jctx.moveTo(bx, by);
            jctx.quadraticCurveTo(bx - side * 26, by - 50, bx - side * 52, by - 98);
            jctx.stroke();

            jctx.strokeStyle = '#ef4444';
            jctx.lineWidth = 6;
            jctx.beginPath();
            jctx.moveTo(bx - side * 34, by - 66);
            jctx.lineTo(bx - side * 52, by - 98);
            jctx.stroke();
          }
        });

        jctx.restore();
      }

      function triggerRandomFakeoutScare() {
        if (state !== 'playing') return;
        fakeScareRemaining = 0.62;
        fakeScareLayer.style.display = 'block';
        playJumpScareBlast(true);
        const fCanvas = container.querySelector('#rote-fakescare-canvas');
        drawNightmareRoteFace(fCanvas, 0, true);
      }

      function triggerJumpScare() {
        if (state === 'jumpscare' || state === 'win') return;
        state = 'jumpscare';
        if (document.pointerLockElement) {
          document.exitPointerLock();
        }
        promptBanner.style.display = 'none';
        interactPrompt.style.display = 'none';
        radarWrap.style.display = 'none';
        fakeScareLayer.style.display = 'none';
        clearScreenSpiders();
        playJumpScareBlast(false);

        jumpScareOverlay.style.display = 'flex';
        const jCanvas = container.querySelector('#rote-jumpscare-canvas');
        const endCard = container.querySelector('#rote-end-card');
        endCard.style.display = 'none';
        jCanvas.style.animation = 'roteJumpShake 0.1s infinite';

        let strobeTicks = 0;
        const strobeInt = setInterval(() => {
          drawNightmareRoteFace(jCanvas, strobeTicks, false);
          if (strobeTicks % 2 === 1) {
            jCanvas.style.filter = 'invert(1) contrast(250%) saturate(200%)';
          } else {
            jCanvas.style.filter = 'contrast(140%)';
          }
          strobeTicks++;
        }, 50);

        setTimeout(() => {
          clearInterval(strobeInt);
          jCanvas.style.filter = 'none';
          jCanvas.style.animation = 'none';
          drawNightmareRoteFace(jCanvas, 0, false);

          const cfg = DIFFICULTIES[currentDiffKey];
          const finalScore = Math.floor(player.score);
          if (finalScore > bestScore) {
            bestScore = finalScore;
            localStorage.setItem(HS_KEY, String(bestScore));
          }
          localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytime)));
          updateHud();

          container.querySelector('#rote-end-title').textContent = 'ROTE TORE YOU APART';
          container.querySelector('#rote-end-title').style.color = '#ff1e38';
          container.querySelector('#rote-end-sub').textContent = 'They circled your corridors and closed the trap.';
          container.querySelector('#rote-end-stats').innerHTML = `
            Mode: <b>${cfg.label}</b> (${cfg.roteCount} Rote${cfg.roteCount > 1 ? 's' : ''})<br/>
            Soul Shards: <b>${player.shardsCollected}/${cfg.shardsRequired}</b> &nbsp;|&nbsp; Jukes: <b>${player.jukesCount}</b><br/>
            Final Score: <b>${finalScore}</b> (Best: <b>${bestScore}</b>)
          `;
          endCard.style.display = 'block';
        }, 1450);
      }

      function triggerVictory() {
        if (state === 'win' || state === 'jumpscare') return;
        state = 'win';
        if (document.pointerLockElement) {
          document.exitPointerLock();
        }
        promptBanner.style.display = 'none';
        interactPrompt.style.display = 'none';
        radarWrap.style.display = 'none';
        fakeScareLayer.style.display = 'none';
        clearScreenSpiders();
        playSfx('win');

        const cfg = DIFFICULTIES[currentDiffKey];
        player.score += 1500 * cfg.scoreMult;
        const finalScore = Math.floor(player.score);
        if (finalScore > bestScore) {
          bestScore = finalScore;
          localStorage.setItem(HS_KEY, String(bestScore));
        }
        localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytime)));
        updateHud();

        jumpScareOverlay.style.display = 'flex';
        const jCanvas = container.querySelector('#rote-jumpscare-canvas');
        const jctx = jCanvas.getContext('2d');
        jCanvas.width = container.clientWidth || 800;
        jCanvas.height = container.clientHeight || 600;
        jctx.fillStyle = '#06120c';
        jctx.fillRect(0, 0, jCanvas.width, jCanvas.height);

        const endCard = container.querySelector('#rote-end-card');
        container.querySelector('#rote-end-title').textContent = 'YOU ESCAPED ROTE';
        container.querySelector('#rote-end-title').style.color = '#4ade80';
        container.querySelector('#rote-end-sub').textContent = 'You outsmarted the pack and slipped through the 1 Exit Portal!';
        container.querySelector('#rote-end-stats').innerHTML = `
          Mode: <b>${cfg.label}</b> &nbsp;|&nbsp; Rotes Juked: <b>${player.jukesCount}</b><br/>
          Survival Time: <b>${formatTime(player.runTime)}</b><br/>
          Final Score: <b>${finalScore}</b> (Best: <b>${bestScore}</b>)
        `;
        endCard.style.display = 'block';
      }

      // ============================================================================
      // TWO-STAGE LOADING FLOW:
      // Stage 1: Mode Select -> Loading Screen -> Controls & Briefing UI Panel
      // Stage 2: Controls UI Panel ("ENTER THE BACKROOMS") -> Loading Screen -> 3D Game
      // ============================================================================
      function openControlsPanelAfterLoading(diffKey) {
        currentDiffKey = diffKey;
        state = 'loading_controls';
        startOverlay.style.display = 'none';
        controlsOverlay.style.display = 'none';
        jumpScareOverlay.style.display = 'none';
        fakeScareLayer.style.display = 'none';
        radarWrap.style.display = 'none';
        loadingOverlay.style.display = 'flex';
        ensureAudio();

        const cfg = DIFFICULTIES[diffKey];
        const kickerEl = container.querySelector('#rote-load-kicker');
        const titleEl = container.querySelector('#rote-load-title');
        const bar = container.querySelector('#rote-load-bar');
        const pctEl = container.querySelector('#rote-load-pct');
        const whisperEl = container.querySelector('#rote-load-whisper');

        kickerEl.textContent = `INITIALIZING ${cfg.label} PROTOCOL...`;
        titleEl.textContent = 'PREPARING SURVIVAL BRIEFING';

        const whispers = [
          'Calibrating 7×7 Bio-Radar motion sensors...',
          'Mapping Fire Door chokepoints & wall-recessed bunkers...',
          'Analyzing Rote pack encirclement algorithms...'
        ];

        let progress = 0;
        let step = 0;
        bar.style.width = '0%';
        pctEl.textContent = '0%';
        whisperEl.textContent = whispers[0];

        if (loadingInterval) clearInterval(loadingInterval);
        loadingInterval = setInterval(() => {
          step++;
          progress += 4.5;
          if (progress > 100) progress = 100;

          bar.style.width = Math.floor(progress) + '%';
          pctEl.textContent = Math.floor(progress) + '%';
          const wIdx = Math.min(whispers.length - 1, Math.floor((progress / 100) * whispers.length));
          whisperEl.textContent = whispers[wIdx];

          if (progress >= 100) {
            clearInterval(loadingInterval);
            loadingInterval = null;
            loadingOverlay.style.display = 'none';

            // Populate Controls UI Panel with mode-specific pack AI intel
            const ctrlTitle = container.querySelector('#rote-ctrl-mode-title');
            const ctrlBadge = container.querySelector('#rote-ctrl-mode-badge');
            const ctrlAiNote = container.querySelector('#rote-ctrl-ai-note');
            if (ctrlTitle) {
              ctrlTitle.textContent = `SELECTED MODE: ${cfg.label}`;
              ctrlTitle.style.color = cfg.color;
            }
            if (ctrlBadge) {
              ctrlBadge.textContent = `${cfg.roteCount} ROTE${cfg.roteCount > 1 ? 'S' : ''} • ${cfg.shardsRequired} SHARDS • ${cfg.gridW}×${cfg.gridH}`;
            }
            if (ctrlAiNote) {
              if (cfg.roteCount === 1) {
                ctrlAiNote.innerHTML = '<b>Lone Hunter AI:</b> 10% faster than you; surges 1.5× outside 7 tiles.';
              } else if (diffKey === 'demon') {
                ctrlAiNote.innerHTML = '<b>Demon Swarm AI:</b> 1 chases directly while 9 fan out at 1.5× speed to enclose every exit!';
              } else {
                ctrlAiNote.innerHTML = `<b>Coordinated Pack AI:</b> 1 chases directly while ${cfg.roteCount - 1} circle wide at 1.5× speed (>7 tiles) to trap you!`;
              }
            }

            controlsOverlay.style.display = 'flex';
            state = 'controls';
          }
        }, 55);
      }

      function startLongCreepyLoading(diffKey) {
        currentDiffKey = diffKey;
        state = 'loading_game';
        startOverlay.style.display = 'none';
        controlsOverlay.style.display = 'none';
        jumpScareOverlay.style.display = 'none';
        fakeScareLayer.style.display = 'none';
        radarWrap.style.display = 'none';
        loadingOverlay.style.display = 'flex';
        ensureAudio();

        const kickerEl = container.querySelector('#rote-load-kicker');
        const titleEl = container.querySelector('#rote-load-title');
        kickerEl.textContent = 'NOCLIPPING INTO THE SHADOWS...';
        titleEl.textContent = 'ONLY ONE EXIT REMAINS';

        const whispers = [
          'Dimming the fluorescent ceiling lights...',
          'Sealing heavy Fire Doors & wall-recessed bunkers...',
          'Rotes are 10% faster than your stride—time your [SPACE] Juke Dash...',
          'They surge 1.5× faster outside 7 tiles to circle and enclose you...',
          diffKey === 'demon'
            ? '1 CHASER + 9 ENCLOSING ROTES ARE SWARMING THE CORRIDORS...'
            : diffKey === 'hard'
            ? '1 CHASER + 3 FLANKERS ARE CLOSING IN FROM ALL ANGLES...'
            : diffKey === 'medium'
            ? '1 CHASER IS BEHIND YOU — THE OTHER IS CIRCLING AROUND...'
            : 'Click the screen once inside for mouse look...'
        ];

        const bar = container.querySelector('#rote-load-bar');
        const pctEl = container.querySelector('#rote-load-pct');
        const whisperEl = container.querySelector('#rote-load-whisper');

        let progress = 0;
        let step = 0;
        bar.style.width = '0%';
        pctEl.textContent = '0%';
        whisperEl.textContent = whispers[0];

        if (loadingInterval) clearInterval(loadingInterval);
        loadingInterval = setInterval(() => {
          step++;
          progress += step % 7 === 0 ? 1.2 : 2.6;
          if (progress > 100) progress = 100;

          bar.style.width = Math.floor(progress) + '%';
          pctEl.textContent = Math.floor(progress) + '%';

          const wIdx = Math.min(whispers.length - 1, Math.floor((progress / 100) * whispers.length));
          whisperEl.textContent = whispers[wIdx];

          if (step === 12) playCreepyBabyNoise();
          if (step === 28) playOccasionalShriek();

          if (progress >= 100) {
            clearInterval(loadingInterval);
            loadingInterval = null;
            setupWorld(diffKey);
            loadingOverlay.style.display = 'none';
            radarWrap.style.display = 'flex';
            state = 'playing';
            lastTimestamp = performance.now();
            canvas.requestPointerLock?.();
          }
        }, 75);
      }

      // 3D Grid Collision helpers with smooth wall sliding
      function isWallAt(wx, wy) {
        const tx = Math.floor(wx);
        const ty = Math.floor(wy);
        if (tx < 0 || tx >= gridW || ty < 0 || ty >= gridH) return true;
        return grid[ty][tx] > 0;
      }

      function moveCircleWithWalls(entity, dx, dy, radius) {
        const nextX = entity.x + dx;
        if (
          !isWallAt(nextX - radius, entity.y - radius) &&
          !isWallAt(nextX + radius, entity.y - radius) &&
          !isWallAt(nextX - radius, entity.y + radius) &&
          !isWallAt(nextX + radius, entity.y + radius)
        ) {
          entity.x = nextX;
        }
        const nextY = entity.y + dy;
        if (
          !isWallAt(entity.x - radius, nextY - radius) &&
          !isWallAt(entity.x + radius, nextY - radius) &&
          !isWallAt(entity.x - radius, nextY + radius) &&
          !isWallAt(entity.x + radius, nextY + radius)
        ) {
          entity.y = nextY;
        }
      }

      function updateHud() {
        const cfg = DIFFICULTIES[currentDiffKey];
        const diffEl = container.querySelector('#rote-hud-diff');
        const shardEl = container.querySelector('#rote-hud-shards');
        const roteEl = container.querySelector('#rote-hud-rotes');
        const jukeEl = container.querySelector('#rote-hud-jukes');
        const scoreEl = container.querySelector('#rote-hud-score');
        const bestEl = container.querySelector('#rote-hud-best');

        if (diffEl) {
          diffEl.textContent = 'MODE: ' + cfg.label;
          diffEl.style.color = cfg.color;
        }
        if (shardEl) {
          const done = player.shardsCollected >= cfg.shardsRequired;
          shardEl.textContent = done
            ? 'EXIT UNSEALED! FIND THE 1 PORTAL!'
            : `SOUL SHARDS: ${player.shardsCollected}/${cfg.shardsRequired}`;
          shardEl.style.color = done ? '#4ade80' : '#fde047';
        }
        if (roteEl) {
          const anySurge = rotes.some((r) => r.surging);
          const spdPct = rotes.length ? Math.round((rotes[0].speed / PLAYER_BASE_SPEED) * 100) : 110;
          roteEl.textContent = anySurge
            ? `ROTES: ${rotes.length} (1.5× SURGE)`
            : `ROTES: ${rotes.length} (SPD ${spdPct}%)`;
        }
        if (jukeEl) {
          jukeEl.textContent = `JUKES: ${player.jukesCount}`;
        }
        if (scoreEl) scoreEl.textContent = 'SCORE: ' + Math.floor(player.score);
        if (bestEl) bestEl.textContent = 'BEST: ' + bestScore;
      }

      let nearestRoteDist = 999;

      function update(dt) {
        if (state !== 'playing') return;
        const cfg = DIFFICULTIES[currentDiffKey];

        totalPlaytime += dt;
        player.runTime += dt;
        player.score += dt * 14 * cfg.scoreMult;
        updatePlaytimeUI();

        for (let i = footprints.length - 1; i >= 0; i--) {
          footprints[i].t += dt;
          if (footprints[i].t > 9.5) {
            footprints.splice(i, 1);
          }
        }

        if (fakeScareRemaining > 0) {
          fakeScareRemaining -= dt;
          const fCanvas = container.querySelector('#rote-fakescare-canvas');
          const tick = Math.floor(fakeScareRemaining * 25);
          drawNightmareRoteFace(fCanvas, tick, true);
          fCanvas.style.filter = tick % 2 === 0 ? 'invert(1) contrast(240%)' : 'contrast(150%)';
          if (fakeScareRemaining <= 0) {
            fakeScareLayer.style.display = 'none';
            fCanvas.style.filter = 'none';
          }
        } else {
          nextFakeScareTimer -= dt;
          if (nextFakeScareTimer <= 0) {
            nextFakeScareTimer = 45 + Math.random() * 30;
            triggerRandomFakeoutScare();
          }
        }

        for (let i = 0; i < dimLights.length; i++) {
          const dl = dimLights[i];
          if (dl.flickerMode) {
            dl.timer -= dt;
            if (dl.timer <= 0) {
              if (dl.on) {
                dl.on = false;
                dl.timer = 0.08 + Math.random() * 0.28;
                if (Math.hypot(dl.x - player.x, dl.y - player.y) < 9.0) {
                  playLightFlickerBuzz();
                }
              } else {
                dl.on = true;
                dl.timer = 1.6 + Math.random() * 3.8;
              }
            }
            const targetB = dl.on ? dl.baseLevel + (Math.random() - 0.5) * 0.1 : 0.05;
            dl.brightness += (targetB - dl.brightness) * Math.min(1, dt * 22);
          } else {
            dl.brightness = dl.baseLevel + Math.sin(performance.now() * 0.003 + i) * 0.03;
          }
        }

        ambientTimer -= dt;
        if (ambientTimer <= 0) {
          ambientTimer = 5.5 + Math.random() * 7.5;
          if (Math.random() < 0.5) {
            playCreepyBabyNoise();
          } else {
            playOccasionalShriek();
          }
        }

        for (const k of Object.keys(player.buffs)) {
          if (player.buffs[k] > 0) {
            player.buffs[k] = Math.max(0, player.buffs[k] - dt);
          }
        }
        if (player.jukeCooldown > 0) {
          player.jukeCooldown = Math.max(0, player.jukeCooldown - dt);
        }
        if (player.jukeActiveTimer > 0) {
          player.jukeActiveTimer = Math.max(0, player.jukeActiveTimer - dt);
        }
        if (player.jukeBannerTimer > 0) {
          player.jukeBannerTimer = Math.max(0, player.jukeBannerTimer - dt);
        }

        for (let i = screenSpiders.length - 1; i >= 0; i--) {
          screenSpiders[i].timer -= dt;
          if (screenSpiders[i].timer <= 0) {
            screenSpiders[i].el.remove();
            screenSpiders.splice(i, 1);
          }
        }

        let targetTurn = 0;
        if (!player.hiding) {
          if (keys['ArrowLeft']) targetTurn -= 2.25;
          if (keys['ArrowRight']) targetTurn += 2.25;
        }
        player.turnVel += (targetTurn - player.turnVel) * Math.min(1, dt * 18);
        player.angle += player.turnVel * dt;

        let moveForward = 0;
        let moveStrafe = 0;
        if (!player.hiding) {
          if (keys['KeyW'] || keys['ArrowUp']) moveForward += 1;
          if (keys['KeyS'] || keys['ArrowDown']) moveForward -= 1;
          if (keys['KeyD']) moveStrafe += 1;
          if (keys['KeyA']) moveStrafe -= 1;
        }

        const inputMag = Math.hypot(moveForward, moveStrafe);
        if (inputMag > 1) {
          moveForward /= inputMag;
          moveStrafe /= inputMag;
        }

        const moving = !player.hiding && (inputMag > 0.01 || player.jukeActiveTimer > 0);
        const sprinting = !player.hiding && (keys['ShiftLeft'] || keys['ShiftRight']) && moveForward > 0.1 && (player.stamina > 2 || player.buffs.adrenaline > 0);
        let maxSpeed = player.baseSpeed;
        if (player.buffs.adrenaline > 0) {
          maxSpeed *= 1.45;
          player.stamina = 100;
        } else if (sprinting) {
          maxSpeed *= 1.45;
          player.stamina = Math.max(0, player.stamina - 28 * dt);
        } else {
          player.stamina = Math.min(100, player.stamina + 22 * dt);
        }

        if (!player.hiding) {
          if (player.jukeActiveTimer > 0) {
            const jukeSpeed = player.baseSpeed * 3.15;
            moveCircleWithWalls(player, player.jukeDirX * jukeSpeed * dt, player.jukeDirY * jukeSpeed * dt, 0.22);
            player.vx = player.jukeDirX * jukeSpeed;
            player.vy = player.jukeDirY * jukeSpeed;
          } else {
            const cosA = Math.cos(player.angle);
            const sinA = Math.sin(player.angle);
            const wishVx = (cosA * moveForward - sinA * moveStrafe) * maxSpeed;
            const wishVy = (sinA * moveForward + cosA * moveStrafe) * maxSpeed;

            const accelFactor = moving ? Math.min(1, dt * 16) : Math.min(1, dt * 18);
            player.vx += (wishVx - player.vx) * accelFactor;
            player.vy += (wishVy - player.vy) * accelFactor;

            if (Math.hypot(player.vx, player.vy) > 0.005) {
              moveCircleWithWalls(player, player.vx * dt, player.vy * dt, 0.22);
            } else {
              player.vx = 0;
              player.vy = 0;
            }
          }
        } else {
          player.vx = 0;
          player.vy = 0;
        }

        if (moving) {
          player.bobPhase += dt * (sprinting || player.jukeActiveTimer > 0 ? 11.5 : 8.0);
          stepTimer -= dt;
          if (stepTimer <= 0) {
            stepTimer = sprinting ? 0.3 : 0.44;
            playSfx('step');
          }

          const lastFp = footprints[footprints.length - 1];
          if (!lastFp || Math.hypot(player.x - lastFp.x, player.y - lastFp.y) >= 0.62) {
            footprints.push({ x: player.x, y: player.y, t: 0 });
          }
        } else {
          player.bobPhase *= Math.max(0, 1 - dt * 12);
        }

        if (player.hiding) {
          interactPrompt.style.display = 'block';
          interactPrompt.style.borderColor = '#38bdf8';
          interactPrompt.style.color = '#bae6fd';
          interactPrompt.textContent = '[F / E] EXIT WALL BUNKER (HIDDEN)';
        } else {
          const inter = getFrontInteractable();
          if (inter) {
            interactPrompt.style.display = 'block';
            if (inter.type === 'door') {
              interactPrompt.style.borderColor = '#facc15';
              interactPrompt.style.color = '#fef08a';
              interactPrompt.textContent = `[F / E] SLAM FIRE DOOR (${Math.ceil(inter.door.hp)}s BLOCK)`;
            } else {
              interactPrompt.style.borderColor = '#38bdf8';
              interactPrompt.style.color = '#bae6fd';
              interactPrompt.textContent = '[F / E] HIDE IN WALL LOCKER';
            }
          } else {
            interactPrompt.style.display = 'none';
          }
        }

        let promptText = '';
        let promptColor = '#fecaca';
        const exitWx = exitTile.x + 0.5;
        const exitWy = exitTile.y + 0.5;
        if (!player.hiding && Math.hypot(player.x - exitWx, player.y - exitWy) < 1.05) {
          if (player.shardsCollected >= cfg.shardsRequired) {
            triggerVictory();
            return;
          } else {
            promptText = `EXIT SEALED — NEED ${cfg.shardsRequired - player.shardsCollected} MORE SOUL SHARDS`;
          }
        }

        if (player.hiding) {
          promptBanner.style.display = 'block';
          promptBanner.style.borderColor = '#38bdf8';
          promptBanner.style.color = '#7dd3fc';
          promptBanner.textContent = 'INSIDE WALL BUNKER — ROTE CANNOT SEE YOU';
        } else if (player.jukeBannerTimer > 0) {
          promptBanner.style.display = 'block';
          promptBanner.style.borderColor = '#38bdf8';
          promptBanner.style.color = '#7dd3fc';
          promptBanner.textContent = player.jukeBannerText;
        } else if (promptText) {
          promptBanner.style.display = 'block';
          promptBanner.style.borderColor = '#ef4444';
          promptBanner.style.color = promptColor;
          promptBanner.textContent = promptText;
        } else if (nearestRoteDist < 3.4 && player.jukeCooldown <= 0) {
          promptBanner.style.display = 'block';
          promptBanner.style.borderColor = '#38bdf8';
          promptBanner.style.color = '#7dd3fc';
          promptBanner.textContent = 'ROTE CLOSE! PRESS [SPACEBAR] TO JUKE IT!';
        } else if (nearestRoteDist < 8.5) {
          promptBanner.style.display = 'block';
          promptBanner.style.borderColor = '#ef4444';
          promptBanner.style.color = '#fecaca';
          promptBanner.textContent = rotes.length > 1
            ? 'THEY ARE CLOSING IN FROM MULTIPLE ANGLES — KEEP MOVING!'
            : 'IT IS IN THE SHADOWS BEHIND YOU — KEEP MOVING!';
        } else {
          promptBanner.style.display = 'none';
        }

        if (!player.hiding) {
          for (const s of shards) {
            if (!s.collected && Math.hypot(player.x - s.x, player.y - s.y) < 0.72) {
              s.collected = true;
              player.shardsCollected++;
              player.score += 350 * cfg.scoreMult;
              playSfx('shard');
            }
          }

          for (const p of powerups) {
            if (!p.collected && Math.hypot(player.x - p.x, player.y - p.y) < 0.72) {
              p.collected = true;
              player.score += 150 * cfg.scoreMult;
              playSfx('powerup');
              if (p.type === 'flare') player.buffs.flare = 12;
              if (p.type === 'adrenaline') player.buffs.adrenaline = 9;
              if (p.type === 'cloak') player.buffs.cloak = 7;
              if (p.type === 'repellent') player.buffs.repellent = 14;
            }
          }
        }

        for (let i = spiders.length - 1; i >= 0; i--) {
          const sp = spiders[i];
          const nx = sp.x + sp.vx * dt;
          const ny = sp.y + sp.vy * dt;
          if (isWallAt(nx, sp.y)) sp.vx = -sp.vx;
          else sp.x = nx;
          if (isWallAt(sp.x, ny)) sp.vy = -sp.vy;
          else sp.y = ny;

          if (Math.random() < 0.02) {
            const a = Math.random() * Math.PI * 2;
            sp.vx = Math.cos(a) * 1.6;
            sp.vy = Math.sin(a) * 1.6;
          }

          if (!player.hiding && Math.hypot(player.x - sp.x, player.y - sp.y) < 0.56) {
            spiders.splice(i, 1);
            if (player.buffs.repellent > 0) {
              playSfx('shard');
              player.score += 80 * cfg.scoreMult;
            } else {
              triggerScreenBlockingSpider();
            }
          }
        }

        // ============================================================================
        // COORDINATED PACK PATHFINDING + 5s DOOR DESTRUCTION + 1.5x SURGE OUTSIDE 7 TILES
        // ============================================================================
        const playerTx = Math.floor(player.x);
        const playerTy = Math.floor(player.y);
        distFieldTimer -= dt;
        if (distFieldTimer <= 0 || !playerDistField) {
          distFieldTimer = 0.14;
          rebuildPlayerDistanceField(playerTx, playerTy);
        }

        nearestRoteDist = 999;
        const cloaked = player.buffs.cloak > 0 || player.hiding;
        const jukeEvading = player.jukeActiveTimer > 0;
        const forwardX = Math.cos(player.angle);
        const forwardY = Math.sin(player.angle);
        const rightX = -forwardY;
        const rightY = forwardX;

        for (let idx = 0; idx < rotes.length; idx++) {
          const r = rotes[idx];
          r.speed = Math.min(cfg.roteMaxSpeed, r.speed + cfg.escalationRate * dt);

          const distToPlayer = Math.hypot(player.x - r.x, player.y - r.y);
          if (distToPlayer < nearestRoteDist) nearestRoteDist = distToPlayer;

          if (r.stunTimer > 0) {
            r.stunTimer = Math.max(0, r.stunTimer - dt);
            if (r.overshootTimer > 0) {
              r.overshootTimer = Math.max(0, r.overshootTimer - dt);
              moveCircleWithWalls(r, r.overshootVx * dt, r.overshootVy * dt, 0.22);
            }
            continue;
          }

          const rTx = Math.floor(r.x);
          const rTy = Math.floor(r.y);
          const pathTileDist = (playerDistField && rTy >= 0 && rTy < gridH && rTx >= 0 && rTx < gridW)
            ? playerDistField[rTy * gridW + rTx]
            : Math.ceil(distToPlayer);

          // 1.5x speed boost when Rote is outside 7 tiles; drops to 1.0x (110% of player base speed) within 7 tiles
          r.surging = !cloaked && pathTileDist > 7 && pathTileDist < 900000;
          const activeRoteSpeed = r.speed * (r.surging ? 1.5 : 1.0);

          r.repathTimer -= dt;
          const reachedStep = r.nextStep && Math.hypot((r.nextStep[0] + 0.5) - r.x, (r.nextStep[1] + 0.5) - r.y) < 0.14;
          if (r.repathTimer <= 0 || reachedStep) {
            r.repathTimer = 0.14;
            r.prevTile = [rTx, rTy];
            if (cloaked) {
              const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
              const open = dirs.filter(([dx, dy]) => isPathTraversable(grid[rTy + dy]?.[rTx + dx]));
              if (open.length > 0) {
                const pick = open[Math.floor(Math.random() * open.length)];
                r.nextStep = [rTx + pick[0], rTy + pick[1]];
              }
            } else {
              r.nextStep = getSmartRoteStep(r);
            }
          }

          let moveDx = 0;
          let moveDy = 0;
          const directSight = !cloaked && hasLineOfSight(r.x, r.y, player.x, player.y);
          // Only sprint straight down the hallway if within 7 tiles (or primary chaser), so distant flankers still route around!
          if (directSight && (r.role === 'chaser' || pathTileDist <= 7 || rotes.length === 1)) {
            const vx = player.x - r.x;
            const vy = player.y - r.y;
            const d = Math.hypot(vx, vy);
            if (d > 0.03) {
              moveDx = (vx / d) * activeRoteSpeed * dt;
              moveDy = (vy / d) * activeRoteSpeed * dt;
            }
          } else if (r.nextStep) {
            const targetWx = r.nextStep[0] + 0.5;
            const targetWy = r.nextStep[1] + 0.5;
            const vx = targetWx - r.x;
            const vy = targetWy - r.y;
            const distToTarget = Math.hypot(vx, vy);
            if (distToTarget > 0.03) {
              moveDx = (vx / distToTarget) * activeRoteSpeed * dt;
              moveDy = (vy / distToTarget) * activeRoteSpeed * dt;
            }
          }

          // Check if Rote is blocked by an intact Fire Door (Tile 5 or 6) -> holds Rote for 5 seconds, then destroys it
          const probeX = Math.floor(r.x + (moveDx !== 0 ? Math.sign(moveDx) * 0.45 : 0));
          const probeY = Math.floor(r.y + (moveDy !== 0 ? Math.sign(moveDy) * 0.45 : 0));
          const probeCell = (probeX >= 0 && probeX < gridW && probeY >= 0 && probeY < gridH) ? grid[probeY][probeX] : 0;

          if (probeCell === 5 || probeCell === 6) {
            const dKey = `${probeX},${probeY}`;
            const door = doorsMap.get(dKey);
            if (door && !door.broken) {
              door.hp -= dt;
              door.bashSoundTimer += dt;
              if (door.hp < 4.5 && grid[probeY][probeX] === 5) {
                grid[probeY][probeX] = 6;
              }
              if (door.bashSoundTimer >= 0.85) {
                door.bashSoundTimer = 0;
                playSfx('door_bash');
              }
              if (door.hp <= 0) {
                door.broken = true;
                grid[probeY][probeX] = 0;
                playSfx('door_break');
              }
              continue;
            }
          }

          if (moveDx !== 0 || moveDy !== 0) {
            const prevX = r.x;
            const prevY = r.y;
            moveCircleWithWalls(r, moveDx, moveDy, 0.22);
            const movedDist = Math.hypot(r.x - prevX, r.y - prevY);

            r.stepAccum += movedDist;
            if (r.stepAccum >= 1.55) {
              r.stepAccum = 0;
              const toRoteX = r.x - player.x;
              const toRoteY = r.y - player.y;
              const dist = Math.hypot(toRoteX, toRoteY) || 1;
              const pan = (toRoteX / dist) * rightX + (toRoteY / dist) * rightY;
              playDirectionalRoteStep(pan, dist, r.surging);
            }
          }

          if (!cloaked && !jukeEvading && Math.hypot(player.x - r.x, player.y - r.y) < 0.66) {
            triggerJumpScare();
            return;
          }
        }

        if (nearestRoteDist < 9.5) {
          heartbeatTimer -= dt;
          if (heartbeatTimer <= 0) {
            heartbeatTimer = Math.max(0.22, nearestRoteDist * 0.072);
            playSfx('heartbeat');
          }
        }

        const stamFill = container.querySelector('#rote-stam-fill');
        const stamPct = container.querySelector('#rote-stam-pct');
        if (stamFill) stamFill.style.width = Math.round(player.stamina) + '%';
        if (stamPct) stamPct.textContent = Math.round(player.stamina) + '%';

        const jukeFill = container.querySelector('#rote-juke-fill');
        const jukeStatus = container.querySelector('#rote-juke-status');
        if (jukeFill && jukeStatus) {
          const readyRatio = 1 - player.jukeCooldown / player.jukeMaxCooldown;
          jukeFill.style.width = Math.round(readyRatio * 100) + '%';
          if (player.jukeCooldown <= 0) {
            jukeFill.style.background = '#38bdf8';
            jukeStatus.textContent = 'READY';
            jukeStatus.style.color = '#7dd3fc';
          } else {
            jukeFill.style.background = '#0369a1';
            jukeStatus.textContent = player.jukeCooldown.toFixed(1) + 's';
            jukeStatus.style.color = '#9ca3af';
          }
        }

        const pBar = container.querySelector('#rote-powerup-bar');
        if (pBar) {
          const activeLabels = [];
          if (player.buffs.flare > 0) activeLabels.push(`FLARE VISION: ${player.buffs.flare.toFixed(1)}s`);
          if (player.buffs.adrenaline > 0) activeLabels.push(`ADRENALINE RUSH: ${player.buffs.adrenaline.toFixed(1)}s`);
          if (player.buffs.cloak > 0) activeLabels.push(`SHADOW CLOAK: ${player.buffs.cloak.toFixed(1)}s`);
          if (player.buffs.repellent > 0) activeLabels.push(`SPIDER REPELLENT: ${player.buffs.repellent.toFixed(1)}s`);
          pBar.innerHTML = activeLabels
            .map((t) => `<span style="background:rgba(38,6,10,0.9); border:1px solid #ef4444; padding:3px 8px; font-size:11px; color:#fde047;">${t}</span>`)
            .join('');
        }

        updateHud();
      }

      // ============================================================================
      // PERMANENT TOP-RIGHT 7x7 DARK BIO-RADAR (NO WALLS, FOOTPRINT TRAIL, BLARING ROTE DOT)
      // ============================================================================
      function renderBioRadar() {
        const w = radarCanvas.width;
        const h = radarCanvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const tilesSpan = 7;
        const tilePx = w / tilesSpan;

        rCtx.fillStyle = '#040306';
        rCtx.fillRect(0, 0, w, h);

        rCtx.strokeStyle = 'rgba(248, 113, 113, 0.08)';
        rCtx.lineWidth = 1;
        for (let i = 1; i < tilesSpan; i++) {
          const p = i * tilePx;
          rCtx.beginPath();
          rCtx.moveTo(p, 0); rCtx.lineTo(p, h);
          rCtx.moveTo(0, p); rCtx.lineTo(w, p);
          rCtx.stroke();
        }
        rCtx.strokeStyle = 'rgba(248, 113, 113, 0.14)';
        rCtx.beginPath();
        rCtx.arc(cx, cy, tilePx * 1.65, 0, Math.PI * 2);
        rCtx.stroke();
        rCtx.beginPath();
        rCtx.arc(cx, cy, tilePx * 3.15, 0, Math.PI * 2);
        rCtx.stroke();

        const rotAngle = player.angle + Math.PI / 2;
        rCtx.save();
        rCtx.translate(cx, cy);
        rCtx.rotate(-rotAngle);

        for (let i = 0; i < footprints.length; i++) {
          const fp = footprints[i];
          const dx = (fp.x - player.x) * tilePx;
          const dy = (fp.y - player.y) * tilePx;
          if (Math.abs(dx) > w * 0.54 || Math.abs(dy) > h * 0.54) continue;

          const life = Math.max(0, 1 - fp.t / 9.5);
          rCtx.save();
          rCtx.translate(dx, dy);
          rCtx.fillStyle = `rgba(56, 189, 248, ${(life * 0.78).toFixed(3)})`;
          rCtx.shadowColor = '#38bdf8';
          rCtx.shadowBlur = life * 7;
          const sideOffset = (i % 2 === 0 ? -1 : 1) * 2.4;
          rCtx.beginPath();
          rCtx.ellipse(sideOffset, 0, 2.2, 3.6, 0, 0, Math.PI * 2);
          rCtx.fill();
          rCtx.restore();
        }

        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.015);
        const maxR = w * 0.43;

        for (const r of rotes) {
          let rdx = (r.x - player.x) * tilePx;
          let rdy = (r.y - player.y) * tilePx;
          const distPx = Math.hypot(rdx, rdy);
          const inside7x7 = distPx <= maxR;
          if (!inside7x7 && distPx > 0.001) {
            rdx = (rdx / distPx) * maxR;
            rdy = (rdy / distPx) * maxR;
          }

          rCtx.save();
          rCtx.translate(rdx, rdy);

          const haloR = (inside7x7 ? 16 : 11) + pulse * 6.5;
          const rGrad = rCtx.createRadialGradient(0, 0, 1, 0, 0, haloR);
          rGrad.addColorStop(0, 'rgba(255, 20, 45, 0.96)');
          rGrad.addColorStop(0.45, 'rgba(239, 68, 68, 0.46)');
          rGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
          rCtx.fillStyle = rGrad;
          rCtx.beginPath();
          rCtx.arc(0, 0, haloR, 0, Math.PI * 2);
          rCtx.fill();

          rCtx.fillStyle = '#ff142c';
          rCtx.beginPath();
          rCtx.arc(0, 0, inside7x7 ? 4.8 : 3.6, 0, Math.PI * 2);
          rCtx.fill();

          rCtx.fillStyle = '#ffffff';
          rCtx.beginPath();
          rCtx.arc(0, 0, 1.6, 0, Math.PI * 2);
          rCtx.fill();

          rCtx.restore();
        }

        rCtx.restore();

        rCtx.save();
        rCtx.translate(cx, cy);
        rCtx.fillStyle = player.hiding ? '#7dd3fc' : '#facc15';
        rCtx.shadowColor = player.hiding ? '#38bdf8' : '#facc15';
        rCtx.shadowBlur = 8;
        rCtx.beginPath();
        rCtx.moveTo(0, -6.5);
        rCtx.lineTo(4.8, 4.8);
        rCtx.lineTo(0, 2);
        rCtx.lineTo(-4.8, 4.8);
        rCtx.closePath();
        rCtx.fill();
        rCtx.restore();

        const vig = rCtx.createRadialGradient(cx, cy, w * 0.34, cx, cy, w * 0.54);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(0,0,0,0.82)');
        rCtx.fillStyle = vig;
        rCtx.fillRect(0, 0, w, h);
      }

      // ============================================================================
      // DARKER, CREEPIER 3D RAYCAST RENDERER
      // ============================================================================
      let renderBuffer = null;

      function render3D() {
        const w = canvas.width;
        const h = canvas.height;
        if (w <= 0 || h <= 0) return;

        if (state !== 'playing' && state !== 'jumpscare') {
          ctx.fillStyle = '#040201';
          ctx.fillRect(0, 0, w, h);
          return;
        }

        const rw = Math.min(640, Math.max(400, Math.floor(w * 0.68)));
        const rh = Math.max(250, Math.floor(rw * (h / w)));

        if (!renderBuffer || renderBuffer.width !== rw || renderBuffer.height !== rh) {
          renderBuffer = ctx.createImageData(rw, rh);
        }
        const buf32 = new Uint32Array(renderBuffer.data.buffer);
        buf32.fill(0xff020204);

        const cfg = DIFFICULTIES[currentDiffKey];
        const maxFog = player.buffs.flare > 0 ? cfg.fogDist * 1.9 : cfg.fogDist;
        const bobOffset = Math.floor(Math.sin(player.bobPhase) * (rh * 0.015));
        const horizon = Math.floor(rh / 2) + bobOffset;

        const fov = Math.PI / 2.65;
        const dirX = Math.cos(player.angle);
        const dirY = Math.sin(player.angle);
        const planeX = -dirY * Math.tan(fov / 2);
        const planeY = dirX * Math.tan(fov / 2);

        const activeLights = [];
        for (let i = 0; i < dimLights.length; i++) {
          const dl = dimLights[i];
          if (dl.brightness > 0.04) {
            const dx = dl.x - player.x;
            const dy = dl.y - player.y;
            if (dx * dx + dy * dy < 320) {
              activeLights.push(dl);
            }
          }
        }

        function computeCeilingLightBoost(wx, wy) {
          let boost = 0;
          for (let i = 0; i < activeLights.length; i++) {
            const dl = activeLights[i];
            const d2 = (wx - dl.x) * (wx - dl.x) + (wy - dl.y) * (wy - dl.y);
            if (d2 < 22) {
              boost += (dl.brightness * 0.62) / (1 + d2 * 0.34);
            }
          }
          return boost;
        }

        const rayDirX0 = dirX - planeX;
        const rayDirY0 = dirY - planeY;
        const rayDirX1 = dirX + planeX;
        const rayDirY1 = dirY + planeY;
        const posZ = 0.5 * rh;

        for (let y = 0; y < rh; y++) {
          const isFloor = y > horizon;
          const p = isFloor ? y - horizon : horizon - y;
          if (p === 0) continue;

          const rowDistance = posZ / p;
          if (rowDistance > maxFog * 2.0) continue;

          const baseAmbient = 0.08;
          const baseShade = baseAmbient + Math.max(0, Math.exp(-rowDistance * (player.buffs.flare > 0 ? 0.17 : 0.36)) * 0.54);
          const floorStepX = (rowDistance * (rayDirX1 - rayDirX0)) / rw;
          const floorStepY = (rowDistance * (rayDirY1 - rayDirY0)) / rw;

          let floorX = player.x + rowDistance * rayDirX0;
          let floorY = player.y + rowDistance * rayDirY0;

          const rowOffset = y * rw;
          const texSrc = isFloor ? floorTexData : ceilTexData;

          for (let x = 0; x < rw; x++) {
            const dlBoost = activeLights.length > 0 ? computeCeilingLightBoost(floorX, floorY) : 0;
            const totalShade = Math.min(1.05, baseShade + dlBoost);

            const tx = Math.floor((floorX - Math.floor(floorX)) * TEX_SIZE) & (TEX_SIZE - 1);
            const ty = Math.floor((floorY - Math.floor(floorY)) * TEX_SIZE) & (TEX_SIZE - 1);
            const tIdx = (ty * TEX_SIZE + tx) * 4;

            const isLightPanel = !isFloor && texSrc[tIdx] > 220 && texSrc[tIdx + 1] > 210;
            const finalLight = isLightPanel
              ? Math.min(1.05, 0.2 + dlBoost * 1.05)
              : totalShade;

            const rCol = Math.min(255, (texSrc[tIdx] * finalLight) | 0);
            const gCol = Math.min(255, (texSrc[tIdx + 1] * finalLight) | 0);
            const bCol = Math.min(255, (texSrc[tIdx + 2] * finalLight) | 0);
            buf32[rowOffset + x] = (255 << 24) | (bCol << 16) | (gCol << 8) | rCol;

            floorX += floorStepX;
            floorY += floorStepY;
          }
        }

        const zBuffer = new Float32Array(rw);

        for (let x = 0; x < rw; x++) {
          const cameraX = (2 * x) / rw - 1;
          const rayDirX = dirX + planeX * cameraX;
          const rayDirY = dirY + planeY * cameraX;

          let mapX = Math.floor(player.x);
          let mapY = Math.floor(player.y);

          const deltaDistX = rayDirX === 0 ? 1e30 : Math.abs(1 / rayDirX);
          const deltaDistY = rayDirY === 0 ? 1e30 : Math.abs(1 / rayDirY);

          let stepX, sideDistX;
          if (rayDirX < 0) {
            stepX = -1;
            sideDistX = (player.x - mapX) * deltaDistX;
          } else {
            stepX = 1;
            sideDistX = (mapX + 1.0 - player.x) * deltaDistX;
          }

          let stepY, sideDistY;
          if (rayDirY < 0) {
            stepY = -1;
            sideDistY = (player.y - mapY) * deltaDistY;
          } else {
            stepY = 1;
            sideDistY = (mapY + 1.0 - player.y) * deltaDistY;
          }

          let hit = 0;
          let side = 0;
          let steps = 0;
          while (hit === 0 && steps < 48) {
            steps++;
            if (sideDistX < sideDistY) {
              sideDistX += deltaDistX;
              mapX += stepX;
              side = 0;
            } else {
              sideDistY += deltaDistY;
              mapY += stepY;
              side = 1;
            }
            if (mapX < 0 || mapX >= gridW || mapY < 0 || mapY >= gridH) {
              hit = 1;
            } else if (grid[mapY][mapX] > 0) {
              hit = grid[mapY][mapX];
            }
          }

          const perpWallDist = hit
            ? side === 0
              ? sideDistX - deltaDistX
              : sideDistY - deltaDistY
            : maxFog * 2.0;

          zBuffer[x] = perpWallDist;

          const hitWorldX = player.x + rayDirX * perpWallDist;
          const hitWorldY = player.y + rayDirY * perpWallDist;
          const dlBoost = activeLights.length > 0 ? computeCeilingLightBoost(hitWorldX, hitWorldY) : 0;

          const centerCone = Math.max(0, 1 - Math.abs(cameraX) * 1.05);
          const personalLight = 0.08 + Math.exp(-perpWallDist * (player.buffs.flare > 0 ? 0.16 : 0.35)) * (0.3 + centerCone * 0.48);
          let shade = Math.min(1.08, personalLight + dlBoost) * (side === 1 ? 0.78 : 1.0);
          if (hit === 7) {
            shade = Math.max(shade, 0.28);
          }

          if (perpWallDist < maxFog * 2.0) {
            const lineHeight = Math.floor(rh / Math.max(0.05, perpWallDist));
            const drawStart = Math.max(0, Math.floor(-lineHeight / 2 + horizon));
            const drawEnd = Math.min(rh - 1, Math.floor(lineHeight / 2 + horizon));

            let wallX = side === 0 ? player.y + perpWallDist * rayDirY : player.x + perpWallDist * rayDirX;
            wallX -= Math.floor(wallX);

            let texX = Math.floor(wallX * TEX_SIZE);
            if (side === 0 && rayDirX > 0) texX = TEX_SIZE - texX - 1;
            if (side === 1 && rayDirY < 0) texX = TEX_SIZE - texX - 1;
            texX = Math.max(0, Math.min(TEX_SIZE - 1, texX));

            const texData = wallTextures[(hit - 1) % wallTextures.length];
            const step = TEX_SIZE / lineHeight;
            let texPos = (drawStart - horizon + lineHeight / 2) * step;

            for (let y = drawStart; y <= drawEnd; y++) {
              const texY = Math.floor(texPos) & (TEX_SIZE - 1);
              texPos += step;
              const tIdx = (texY * TEX_SIZE + texX) * 4;

              const rCol = Math.min(255, (texData[tIdx] * shade) | 0);
              const gCol = Math.min(255, (texData[tIdx + 1] * shade) | 0);
              const bCol = Math.min(255, (texData[tIdx + 2] * shade) | 0);

              buf32[y * rw + x] = (255 << 24) | (bCol << 16) | (gCol << 8) | rCol;
            }
          }
        }

        if (!render3D.offCanvas) {
          render3D.offCanvas = document.createElement('canvas');
        }
        const offC = render3D.offCanvas;
        if (offC.width !== rw || offC.height !== rh) {
          offC.width = rw;
          offC.height = rh;
        }
        offC.getContext('2d').putImageData(renderBuffer, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(offC, 0, 0, w, h);

        const sprites = [];

        const exitOpen = player.shardsCollected >= cfg.shardsRequired;
        sprites.push({
          x: exitTile.x + 0.5,
          y: exitTile.y + 0.5,
          tex: exitOpen ? spriteTextures.exit_open : spriteTextures.exit_sealed,
          scale: 1.0,
          vOffset: 0,
          glowType: 'exit',
          stunned: false
        });

        for (const s of shards) {
          if (!s.collected) {
            sprites.push({
              x: s.x,
              y: s.y,
              tex: spriteTextures.shard,
              scale: 0.54,
              vOffset: Math.sin(performance.now() * 0.005) * 0.06,
              glowType: 'shard',
              stunned: false
            });
          }
        }

        for (const p of powerups) {
          if (!p.collected) {
            sprites.push({
              x: p.x,
              y: p.y,
              tex: spriteTextures['pu_' + p.type],
              scale: 0.5,
              vOffset: 0.08 + Math.sin(performance.now() * 0.006) * 0.05,
              glowType: 'powerup',
              stunned: false
            });
          }
        }

        for (const sp of spiders) {
          sprites.push({
            x: sp.x,
            y: sp.y,
            tex: spriteTextures.spider,
            scale: 0.46,
            vOffset: 0.28,
            glowType: 'none',
            stunned: false
          });
        }

        for (const r of rotes) {
          sprites.push({
            x: r.x,
            y: r.y,
            tex: spriteTextures.rote,
            scale: 1.16,
            vOffset: r.stunTimer > 0 ? 0.14 : -0.02,
            glowType: 'rote',
            stunned: r.stunTimer > 0
          });
        }

        sprites.forEach((sp) => {
          sp.distSq = (player.x - sp.x) ** 2 + (player.y - sp.y) ** 2;
        });
        sprites.sort((a, b) => b.distSq - a.distSq);

        const invDet = 1.0 / (planeX * dirY - dirX * planeY);
        const scaleX = w / rw;
        const screenHorizon = (horizon / rh) * h;

        for (const sp of sprites) {
          const dist = Math.sqrt(sp.distSq);
          if (dist > maxFog * 2.0 || dist < 0.12) continue;

          const spriteX = sp.x - player.x;
          const spriteY = sp.y - player.y;

          const transformX = invDet * (dirY * spriteX - dirX * spriteY);
          const transformY = invDet * (-planeY * spriteX + planeX * spriteY);
          if (transformY <= 0.1) continue;

          const spriteScreenX = Math.floor((w / 2) * (1 + transformX / transformY));
          const spriteH = Math.abs(Math.floor((h / transformY) * sp.scale));
          const spriteW = Math.floor(spriteH * (sp.tex.width / sp.tex.height));
          const vMoveScreen = Math.floor((sp.vOffset * h) / transformY);

          const drawStartY = Math.floor(-spriteH / 2 + screenHorizon + vMoveScreen);
          const drawStartX = Math.floor(spriteScreenX - spriteW / 2);
          const drawEndX = drawStartX + spriteW;

          const dlBoost = activeLights.length > 0 ? computeCeilingLightBoost(sp.x, sp.y) : 0;
          const baseAlpha = Math.max(0.14, Math.exp(-dist * (player.buffs.flare > 0 ? 0.15 : 0.3)));
          let alpha = Math.min(1, baseAlpha + dlBoost * 0.5);

          if (sp.glowType === 'shard' || sp.glowType === 'exit') {
            alpha = Math.max(0.84, alpha);
          } else if (sp.glowType === 'rote') {
            alpha = Math.max(0.68, alpha);
          }

          ctx.save();
          ctx.globalAlpha = sp.stunned ? alpha * 0.72 : alpha;
          if (sp.glowType === 'shard') {
            ctx.shadowColor = '#facc15';
            ctx.shadowBlur = 18;
          } else if (sp.glowType === 'rote') {
            ctx.shadowColor = sp.stunned ? '#38bdf8' : '#ff1e38';
            ctx.shadowBlur = 20;
          }

          const startRay = Math.max(0, Math.floor(drawStartX / scaleX));
          const endRay = Math.min(rw - 1, Math.floor(drawEndX / scaleX));
          for (let ray = startRay; ray <= endRay; ray++) {
            if (transformY < zBuffer[ray]) {
              const screenX = ray * scaleX;
              const texX = Math.floor(((screenX - drawStartX) / spriteW) * sp.tex.width);
              if (texX >= 0 && texX < sp.tex.width) {
                ctx.drawImage(
                  sp.tex,
                  texX,
                  0,
                  1,
                  sp.tex.height,
                  screenX,
                  drawStartY,
                  Math.ceil(scaleX) + 1,
                  spriteH
                );
              }
            }
          }
          ctx.restore();
        }

        if (player.hiding) {
          ctx.save();
          ctx.fillStyle = 'rgba(3, 5, 9, 0.82)';
          ctx.fillRect(0, 0, w, h * 0.22);
          ctx.fillRect(0, h * 0.78, w, h * 0.22);
          ctx.fillRect(0, 0, w * 0.18, h);
          ctx.fillRect(w * 0.82, 0, w * 0.18, h);
          ctx.fillStyle = 'rgba(8, 12, 18, 0.88)';
          for (let ly = h * 0.26; ly < h * 0.76; ly += h * 0.1) {
            ctx.fillRect(w * 0.18, ly, w * 0.64, h * 0.025);
          }
          ctx.restore();
        }

        if (player.jukeActiveTimer > 0) {
          ctx.save();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
          ctx.lineWidth = 3;
          for (let l = 0; l < 18; l++) {
            const ang = (l / 18) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w / 2 + Math.cos(ang) * (w * 0.25), h / 2 + Math.sin(ang) * (h * 0.25));
            ctx.lineTo(w / 2 + Math.cos(ang) * (w * 0.55), h / 2 + Math.sin(ang) * (h * 0.55));
            ctx.stroke();
          }
          ctx.restore();
        }

        const dangerBoost = nearestRoteDist < 9 ? (1 - nearestRoteDist / 9) * 0.56 : 0;
        const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.14, w / 2, h / 2, w * 0.64);
        vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vig.addColorStop(1, dangerBoost > 0.05 ? `rgba(115, 0, 14, ${0.74 + dangerBoost * 0.25})` : 'rgba(2, 1, 1, 0.82)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);

        if (player.shardsCollected < cfg.shardsRequired) {
          let targetX = exitTile.x + 0.5;
          let targetY = exitTile.y + 0.5;
          let bestD = Infinity;
          for (const s of shards) {
            if (!s.collected) {
              const d = Math.hypot(s.x - player.x, s.y - player.y);
              if (d < bestD) {
                bestD = d;
                targetX = s.x;
                targetY = s.y;
              }
            }
          }
          let relAng = Math.atan2(targetY - player.y, targetX - player.x) - player.angle;
          while (relAng > Math.PI) relAng -= Math.PI * 2;
          while (relAng < -Math.PI) relAng += Math.PI * 2;

          const compassW = 240;
          const compassX = w / 2 - compassW / 2;
          const compassY = 48;
          ctx.fillStyle = 'rgba(18, 4, 6, 0.78)';
          ctx.fillRect(compassX, compassY, compassW, 6);
          const clamped = Math.max(-1, Math.min(1, relAng / (Math.PI * 0.65)));
          const pipX = w / 2 + clamped * (compassW / 2 - 6);
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(pipX, compassY + 3, 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const compassW = 240;
          const compassX = w / 2 - compassW / 2;
          const compassY = 48;
          ctx.fillStyle = 'rgba(18, 4, 6, 0.78)';
          ctx.fillRect(compassX, compassY, compassW, 6);
          const jitterPip = w / 2 + Math.sin(performance.now() * 0.017) * (compassW / 2 - 12);
          ctx.fillStyle = 'rgba(74, 222, 128, 0.75)';
          ctx.fillRect(jitterPip - 8, compassY + 1, 16, 4);
        }

        if (state === 'playing') {
          renderBioRadar();
        }
      }

      function loop(timestamp) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
        lastTimestamp = timestamp;

        update(dt);
        render3D();
        animFrameId = requestAnimationFrame(loop);
      }

      function handleResize() {
        if (!container) return;
        canvas.width = container.clientWidth || 800;
        canvas.height = container.clientHeight || 600;
        if (state === 'jumpscare') {
          const jCanvas = container.querySelector('#rote-jumpscare-canvas');
          drawNightmareRoteFace(jCanvas, 0, false);
        }
      }

      function handleMouseMove(e) {
        if (state !== 'playing' || player.hiding) return;
        if (document.pointerLockElement === canvas) {
          const clampedDelta = Math.max(-60, Math.min(60, e.movementX));
          player.angle += clampedDelta * 0.0022;
        }
      }

      function handleCanvasClick() {
        if (state === 'playing' && document.pointerLockElement !== canvas) {
          canvas.requestPointerLock?.();
        }
      }

      function handleKeyDown(e) {
        keys[e.code] = true;
        if (e.code === 'Space' && state === 'playing') {
          e.preventDefault();
          triggerJukeDash();
        } else if (e.code === 'Enter' && state === 'controls') {
          e.preventDefault();
          startLongCreepyLoading(currentDiffKey);
        } else if ((e.code === 'KeyF' || e.code === 'KeyE') && state === 'playing') {
          e.preventDefault();
          handleInteract();
        } else if (e.code === 'KeyR' && (state === 'playing' || state === 'jumpscare' || state === 'win')) {
          e.preventDefault();
          startLongCreepyLoading(currentDiffKey);
        } else if (e.code === 'KeyM') {
          toggleMute();
        }
      }

      function handleKeyUp(e) {
        keys[e.code] = false;
      }

      function toggleMute() {
        isMuted = !isMuted;
        const btn = container.querySelector('#rote-btn-mute');
        if (btn) btn.textContent = isMuted ? 'AUDIO: OFF' : 'AUDIO: ON';
        if (isMuted) {
          stopDrone();
        } else {
          ensureAudio();
        }
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) {
          container.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      }

      function savePersistentStats() {
        if (Math.floor(player.score) > bestScore) {
          bestScore = Math.floor(player.score);
          localStorage.setItem(HS_KEY, String(bestScore));
        }
        localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytime)));
      }

      // Wire UI Events:
      // Mode Card -> Loading Screen -> Controls UI Panel -> Loading Screen -> Game
      container.querySelectorAll('.rote-diff-card').forEach((card) => {
        card.addEventListener('click', () => {
          const diff = card.getAttribute('data-diff');
          openControlsPanelAfterLoading(diff);
        });
      });

      container.querySelector('#rote-ctrl-back').addEventListener('click', () => {
        if (loadingInterval) clearInterval(loadingInterval);
        controlsOverlay.style.display = 'none';
        loadingOverlay.style.display = 'none';
        startOverlay.style.display = 'flex';
        state = 'menu';
      });

      container.querySelector('#rote-ctrl-enter').addEventListener('click', () => {
        startLongCreepyLoading(currentDiffKey);
      });

      canvas.addEventListener('click', handleCanvasClick);
      window.addEventListener('mousemove', handleMouseMove);
      container.querySelector('#rote-btn-mute').addEventListener('click', toggleMute);
      container.querySelector('#rote-btn-restart').addEventListener('click', () => {
        if (state !== 'menu' && state !== 'loading_controls' && state !== 'loading_game' && state !== 'controls') {
          startLongCreepyLoading(currentDiffKey);
        }
      });
      container.querySelector('#rote-btn-menu').addEventListener('click', () => {
        if (loadingInterval) clearInterval(loadingInterval);
        if (document.pointerLockElement) document.exitPointerLock();
        savePersistentStats();
        clearScreenSpiders();
        state = 'menu';
        promptBanner.style.display = 'none';
        interactPrompt.style.display = 'none';
        radarWrap.style.display = 'none';
        controlsOverlay.style.display = 'none';
        loadingOverlay.style.display = 'none';
        jumpScareOverlay.style.display = 'none';
        fakeScareLayer.style.display = 'none';
        startOverlay.style.display = 'flex';
        container.querySelector('#rote-menu-best').textContent = bestScore;
      });
      container.querySelector('#rote-btn-fs').addEventListener('click', toggleFullscreen);
      container.querySelector('#rote-end-retry').addEventListener('click', () => {
        startLongCreepyLoading(currentDiffKey);
      });
      container.querySelector('#rote-end-modes').addEventListener('click', () => {
        savePersistentStats();
        clearScreenSpiders();
        state = 'menu';
        radarWrap.style.display = 'none';
        controlsOverlay.style.display = 'none';
        jumpScareOverlay.style.display = 'none';
        fakeScareLayer.style.display = 'none';
        startOverlay.style.display = 'flex';
        container.querySelector('#rote-menu-best').textContent = bestScore;
      });

      window.addEventListener('resize', handleResize);
      document.addEventListener('fullscreenchange', handleResize);
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      window.addEventListener('beforeunload', savePersistentStats);

      handleResize();
      animFrameId = requestAnimationFrame(loop);

      // Clean cleanup when exiting back to hub
      return function cleanup() {
        savePersistentStats();
        if (document.pointerLockElement) document.exitPointerLock();
        if (animFrameId) cancelAnimationFrame(animFrameId);
        if (loadingInterval) clearInterval(loadingInterval);
        stopDrone();
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('fullscreenchange', handleResize);
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        window.removeEventListener('beforeunload', savePersistentStats);
        container.innerHTML = '';
      };
    }
  });
})();
