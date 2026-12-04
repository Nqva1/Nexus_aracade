(function () {
  function createGameIcon() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, '#5b21b6');
    g.addColorStop(1, '#312e81');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(196, 181, 253, 0.35)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 256, 175, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#c4b5fd';
    ctx.beginPath();
    ctx.arc(256, 256, 118, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e1b4b';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PULSE', 256, 274);
    return c.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'neon-pulse-starter',
    title: 'Neon Pulse Target',
    description: 'Hit the glowing reactor orbs with combo multipliers, particle bursts, and screen shake.',
    category: 'Arcade',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #6d28d9 0%, #4338ca 100%)',
    controls: ['Mouse / Tap — Hit Target', 'R Key — Restart', 'M Key — Mute Audio'],
    start: function (container) {
      const ID = 'neon-pulse-starter';
      let score = 0, combo = 0;
      let best = Number(localStorage.getItem(ID + '_highscore') || 0);
      let playtime = Number(localStorage.getItem(ID + '_playtime') || 0);
      let radius = 52, tx = 200, ty = 200;
      let rafId = null, lastTs = performance.now(), shakeTime = 0, muted = false;
      const particles = [], shockwaves = [], floatTexts = [];
      let audioCtx = null;

      function playHitSound(comboLevel) {
        if (muted) return;
        try {
          audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(320 + Math.min(comboLevel, 15) * 45, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(680 + Math.min(comboLevel, 15) * 55, audioCtx.currentTime + 0.09);
          gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.11);
          osc.connect(gain); gain.connect(audioCtx.destination);
          osc.start(); osc.stop(audioCtx.currentTime + 0.12);
        } catch {}
      }

      container.innerHTML = `
        <div style="width:100%;height:100%;position:relative;background:#070914;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;overflow:hidden;">
          <div style="position:absolute;top:14px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:center;z-index:2;pointer-events:none;">
            <div style="display:flex;gap:14px;font-weight:800;background:rgba(16,21,38,0.82);padding:8px 14px;border-radius:12px;border:1px solid rgba(196,181,253,0.28);">
              <span id="np-score" style="color:#c4b5fd;">Score: 0</span>
              <span id="np-combo" style="color:#fde047;">Combo: 0x</span>
              <span id="np-best" style="color:#6ee7b7;">Best: ${best}</span>
              <span id="np-time" style="color:#94a3b8;">Time: ${Math.floor(playtime)}s</span>
            </div>
            <button id="np-mute-btn" style="pointer-events:auto;background:rgba(16,21,38,0.85);color:#fff;border:1px solid rgba(255,255,255,0.18);padding:8px 12px;border-radius:10px;font-weight:700;cursor:pointer;">🔊 Sound</button>
          </div>
          <canvas id="np-canvas" style="display:block;width:100%;height:100%;cursor:crosshair;"></canvas>
        </div>
      `;

      const canvas = container.querySelector('#np-canvas');
      const ctx = canvas.getContext('2d');
      const muteBtn = container.querySelector('#np-mute-btn');
      muteBtn.addEventListener('click', () => { muted = !muted; muteBtn.textContent = muted ? '🔇 Muted' : '🔊 Sound'; });

      function resize() {
        canvas.width = container.clientWidth || window.innerWidth;
        canvas.height = container.clientHeight || window.innerHeight;
      }
      function spawn() {
        tx = 80 + Math.random() * Math.max(120, canvas.width - 160);
        ty = 100 + Math.random() * Math.max(120, canvas.height - 180);
        radius = 54;
      }
      function saveStats() {
        if (score > best) { best = score; localStorage.setItem(ID + '_highscore', String(best)); }
        localStorage.setItem(ID + '_playtime', String(Math.floor(playtime)));
      }
      function spawnBurst(x, y, color) {
        shockwaves.push({ x, y, r: 14, alpha: 0.9, color });
        for (let i = 0; i < 18; i++) {
          const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
          const spd = 120 + Math.random() * 240;
          particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.5, maxLife: 0.5, size: 4, color });
        }
      }
      function onClick(e) {
        const rect = canvas.getBoundingClientRect();
        if (Math.hypot(e.clientX - rect.left - tx, e.clientY - rect.top - ty) <= radius + 6) {
          combo += 1;
          const pts = 10 + Math.min(combo, 10) * 2;
          score += pts; shakeTime = 0.1;
          playHitSound(combo);
          spawnBurst(tx, ty, combo >= 5 ? '#fde047' : '#a78bfa');
          floatTexts.push({ x: tx, y: ty - 14, text: `+${pts}`, alpha: 1 });
          saveStats();
          container.querySelector('#np-score').textContent = 'Score: ' + score;
          container.querySelector('#np-combo').textContent = 'Combo: ' + combo + 'x';
          container.querySelector('#np-best').textContent = 'Best: ' + best;
          spawn();
        } else {
          combo = 0;
          container.querySelector('#np-combo').textContent = 'Combo: 0x';
        }
      }
      function onKey(e) {
        if (e.key.toLowerCase() === 'r') {
          score = 0; combo = 0;
          container.querySelector('#np-score').textContent = 'Score: 0';
          container.querySelector('#np-combo').textContent = 'Combo: 0x';
          spawn();
        } else if (e.key.toLowerCase() === 'm') {
          muted = !muted; muteBtn.textContent = muted ? '🔇 Muted' : '🔊 Sound';
        }
      }

      resize(); spawn();
      window.addEventListener('resize', resize);
      canvas.addEventListener('pointerdown', onClick);
      window.addEventListener('keydown', onKey);

      function loop(ts) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts; playtime += dt;
        container.querySelector('#np-time').textContent = 'Time: ' + Math.floor(playtime) + 's';
        radius -= dt * (15 + Math.min(combo, 12) * 1.1);
        if (radius <= 12) {
          score = 0; combo = 0;
          container.querySelector('#np-score').textContent = 'Score: 0';
          container.querySelector('#np-combo').textContent = 'Combo: 0x';
          spawn();
        }
        ctx.save();
        if (shakeTime > 0) { shakeTime -= dt; ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8); }
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i]; sw.r += dt * 320; sw.alpha -= dt * 2.1;
          if (sw.alpha <= 0) { shockwaves.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = sw.alpha; ctx.strokeStyle = sw.color; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
          if (p.life <= 0) { particles.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife); ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }

        const r = Math.max(10, radius);
        ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2);
        ctx.fillStyle = '#7c3aed'; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = '#fde047'; ctx.stroke();

        for (let i = floatTexts.length - 1; i >= 0; i--) {
          const ft = floatTexts[i]; ft.y -= dt * 55; ft.alpha -= dt * 1.6;
          if (ft.alpha <= 0) { floatTexts.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = ft.alpha; ctx.fillStyle = '#fde047';
          ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore();
        }
        ctx.restore();
        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);

      return function cleanup() {
        cancelAnimationFrame(rafId); saveStats();
        window.removeEventListener('resize', resize);
        canvas.removeEventListener('pointerdown', onClick);
        window.removeEventListener('keydown', onKey);
      };
    }
  });
})();
