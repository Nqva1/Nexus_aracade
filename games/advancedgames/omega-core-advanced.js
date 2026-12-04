(function () {
  function createGameIcon() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, '#9f1239');
    g.addColorStop(1, '#4c0519');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 18;
    ctx.strokeRect(126, 126, 260, 260);

    ctx.fillStyle = '#ffe4e6';
    ctx.font = 'bold 48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('OMEGA', 256, 272);
    return c.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'omega-core-advanced',
    title: 'Omega Core Defense',
    description: 'Defend the central Omega reactor from 360-degree plasma drones with rapid-fire turrets.',
    category: 'Shooter',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #e11d48 0%, #881337 100%)',
    controls: ['Mouse / Tap — Fire Plasma', 'R Key — Restart'],
    start: function (container) {
      const ID = 'omega-core-advanced';
      let score = 0;
      let best = Number(localStorage.getItem(ID + '_highscore') || 0);
      let playtime = Number(localStorage.getItem(ID + '_playtime') || 0);
      let bullets = [], enemies = [], spawnTimer = 0, rafId = null, lastTs = performance.now();

      container.innerHTML = `
        <div style="width:100%;height:100%;position:relative;background:#09040a;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;overflow:hidden;">
          <div style="position:absolute;top:14px;left:16px;display:flex;gap:14px;font-weight:800;background:rgba(36,10,20,0.85);padding:8px 14px;border-radius:12px;border:1px solid rgba(253,164,175,0.35);">
            <span id="oc-score" style="color:#fda4af;">Score: 0</span>
            <span id="oc-best" style="color:#6ee7b7;">Best: ${best}</span>
            <span id="oc-time" style="color:#cbd5e1;">Time: ${Math.floor(playtime)}s</span>
          </div>
          <canvas id="oc-canvas" style="display:block;width:100%;height:100%;cursor:crosshair;"></canvas>
        </div>
      `;

      const canvas = container.querySelector('#oc-canvas');
      const ctx = canvas.getContext('2d');
      function resize() { canvas.width = container.clientWidth || window.innerWidth; canvas.height = container.clientHeight || window.innerHeight; }
      function saveStats() {
        if (score > best) { best = score; localStorage.setItem(ID + '_highscore', String(best)); }
        localStorage.setItem(ID + '_playtime', String(Math.floor(playtime)));
      }
      function onFire(e) {
        const rect = canvas.getBoundingClientRect();
        const cx = canvas.width / 2, cy = canvas.height / 2;
        const ang = Math.atan2(e.clientY - rect.top - cy, e.clientX - rect.left - cx);
        bullets.push({ x: cx, y: cy, vx: Math.cos(ang) * 620, vy: Math.sin(ang) * 620 });
      }
      function onKey(e) { if (e.key.toLowerCase() === 'r') { score = 0; bullets = []; enemies = []; } }

      resize();
      window.addEventListener('resize', resize);
      canvas.addEventListener('pointerdown', onFire);
      window.addEventListener('keydown', onKey);

      function loop(ts) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts; playtime += dt;
        container.querySelector('#oc-time').textContent = 'Time: ' + Math.floor(playtime) + 's';

        const cx = canvas.width / 2, cy = canvas.height / 2;
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnTimer = Math.max(0.35, 1.1 - score * 0.004);
          const ang = Math.random() * Math.PI * 2;
          const dist = Math.max(canvas.width, canvas.height) * 0.65;
          enemies.push({ x: cx + Math.cos(ang) * dist, y: cy + Math.sin(ang) * dist, speed: 95 + Math.min(180, score * 0.8) });
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#e11d48';
        ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();

        for (let i = bullets.length - 1; i >= 0; i--) {
          const b = bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(b.x, b.y, 5, 0, Math.PI * 2); ctx.fill();
          if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) bullets.splice(i, 1);
        }

        for (let i = enemies.length - 1; i >= 0; i--) {
          const en = enemies[i];
          const ang = Math.atan2(cy - en.y, cx - en.x);
          en.x += Math.cos(ang) * en.speed * dt;
          en.y += Math.sin(ang) * en.speed * dt;

          ctx.fillStyle = '#38bdf8';
          ctx.beginPath(); ctx.arc(en.x, en.y, 15, 0, Math.PI * 2); ctx.fill();

          if (Math.hypot(en.x - cx, en.y - cy) < 36) {
            saveStats();
            container.querySelector('#oc-best').textContent = 'Best: ' + best;
            score = 0; enemies = []; bullets = [];
            container.querySelector('#oc-score').textContent = 'Score: 0';
            break;
          }

          for (let j = bullets.length - 1; j >= 0; j--) {
            if (Math.hypot(en.x - bullets[j].x, en.y - bullets[j].y) < 19) {
              enemies.splice(i, 1); bullets.splice(j, 1);
              score += 10; saveStats();
              container.querySelector('#oc-score').textContent = 'Score: ' + score;
              container.querySelector('#oc-best').textContent = 'Best: ' + best;
              break;
            }
          }
        }
        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);

      return function cleanup() {
        cancelAnimationFrame(rafId); saveStats();
        window.removeEventListener('resize', resize);
        canvas.removeEventListener('pointerdown', onFire);
        window.removeEventListener('keydown', onKey);
      };
    }
  });
})();
