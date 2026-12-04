(function () {
  function createGameIcon() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, '#b45309');
    g.addColorStop(1, '#d97706');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(256, 120);
    ctx.lineTo(356, 360);
    ctx.lineTo(256, 310);
    ctx.lineTo(156, 360);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DRIFT', 256, 430);
    return c.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'solar-drift-intermediate',
    title: 'Solar Drift Dodger',
    description: 'Steer your interceptor through incoming asteroid waves and collect energy cores.',
    category: 'Action',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #d97706 0%, #92400e 100%)',
    controls: ['A/D or Left/Right — Steer', 'R Key — Restart'],
    start: function (container) {
      const ID = 'solar-drift-intermediate';
      let score = 0;
      let best = Number(localStorage.getItem(ID + '_highscore') || 0);
      let playtime = Number(localStorage.getItem(ID + '_playtime') || 0);
      let playerX = 0.5, keys = {}, hazards = [], spawnTimer = 0, rafId = null, lastTs = performance.now();

      container.innerHTML = `
        <div style="width:100%;height:100%;position:relative;background:#0c0a09;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;overflow:hidden;">
          <div style="position:absolute;top:14px;left:16px;display:flex;gap:14px;font-weight:800;background:rgba(28,25,23,0.85);padding:8px 14px;border-radius:12px;border:1px solid rgba(251,191,36,0.35);">
            <span id="sd-score" style="color:#fde047;">Score: 0</span>
            <span id="sd-best" style="color:#6ee7b7;">Best: ${best}</span>
            <span id="sd-time" style="color:#a8a29e;">Time: ${Math.floor(playtime)}s</span>
          </div>
          <canvas id="sd-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      `;

      const canvas = container.querySelector('#sd-canvas');
      const ctx = canvas.getContext('2d');
      function resize() { canvas.width = container.clientWidth || window.innerWidth; canvas.height = container.clientHeight || window.innerHeight; }
      function saveStats() {
        const s = Math.floor(score);
        if (s > best) { best = s; localStorage.setItem(ID + '_highscore', String(best)); }
        localStorage.setItem(ID + '_playtime', String(Math.floor(playtime)));
      }
      function onKeyDown(e) {
        keys[e.key.toLowerCase()] = true;
        if (e.key.toLowerCase() === 'r') { score = 0; hazards = []; playerX = 0.5; }
      }
      function onKeyUp(e) { keys[e.key.toLowerCase()] = false; }

      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      function loop(ts) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts; playtime += dt; score += dt * 15;
        container.querySelector('#sd-score').textContent = 'Score: ' + Math.floor(score);
        container.querySelector('#sd-time').textContent = 'Time: ' + Math.floor(playtime) + 's';

        if (keys['arrowleft'] || keys['a']) playerX = Math.max(0.06, playerX - dt * 0.85);
        if (keys['arrowright'] || keys['d']) playerX = Math.min(0.94, playerX + dt * 0.85);

        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnTimer = Math.max(0.22, 0.65 - score * 0.0008);
          hazards.push({ x: Math.random() * canvas.width, y: -30, r: 18 + Math.random() * 20, vy: 240 + Math.min(350, score * 0.6) });
        }

        const px = playerX * canvas.width;
        const py = canvas.height - 70;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.moveTo(px, py - 24); ctx.lineTo(px + 20, py + 20); ctx.lineTo(px - 20, py + 20); ctx.closePath(); ctx.fill();

        for (let i = hazards.length - 1; i >= 0; i--) {
          const h = hazards[i]; h.y += h.vy * dt;
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.fill();
          if (Math.hypot(h.x - px, h.y - py) < h.r + 16) {
            saveStats();
            container.querySelector('#sd-best').textContent = 'Best: ' + best;
            score = 0; hazards = []; break;
          }
          if (h.y > canvas.height + 50) hazards.splice(i, 1);
        }
        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);

      return function cleanup() {
        cancelAnimationFrame(rafId); saveStats();
        window.removeEventListener('resize', resize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      };
    }
  });
})();
