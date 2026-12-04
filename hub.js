window.ARCADE_GAMES = window.ARCADE_GAMES || [];

function createNexusOfficialLogo() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, '#1e1035');
  bg.addColorStop(1, '#3b1578');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.shadowColor = '#a855f7';
  ctx.shadowBlur = 28;
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(256, 256, 178, Math.PI * 0.68, Math.PI * 2.18);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#7c3aed';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(256, 256, 146, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.fillStyle = '#f5f3ff';
  ctx.shadowColor = 'rgba(192, 132, 252, 0.65)';
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.roundRect(148, 212, 216, 94, 44);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#4c1d95';
  ctx.fillRect(184, 249, 44, 16);
  ctx.fillRect(198, 235, 16, 44);

  const btns = [
    { x: 308, y: 241, color: '#7c3aed' },
    { x: 326, y: 259, color: '#a855f7' },
    { x: 290, y: 259, color: '#6366f1' },
    { x: 308, y: 277, color: '#c084fc' }
  ];
  btns.forEach(b => {
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(b.x, b.y, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  return c.toDataURL('image/png');
}

window.NEXUS_OFFICIAL_LOGO = createNexusOfficialLogo();

const TIERS = ['startergames', 'intermediategames', 'advancedgames'];
let activeTierFilter = 'all';
let searchQuery = '';
let activeCleanup = null;

function applyOfficialBranding() {
  const logo = window.NEXUS_OFFICIAL_LOGO;
  const brandImg = document.getElementById('brand-logo-img');
  const heroImg = document.getElementById('hero-logo-img');
  const modalImg = document.getElementById('modal-mini-logo');
  const favicon = document.getElementById('dynamic-favicon');
  if (brandImg) brandImg.src = logo;
  if (heroImg) heroImg.src = logo;
  if (modalImg) modalImg.src = logo;
  if (favicon) favicon.href = logo;
}

function getPlayerId() {
  let id = localStorage.getItem('nexus_player_id');
  if (!id) {
    const num = Math.floor(1000 + Math.random() * 9000);
    id = 'NX-' + num;
    localStorage.setItem('nexus_player_id', id);
  }
  return id;
}

function getUnlockedTiers() {
  try {
    const saved = JSON.parse(localStorage.getItem('nexus_unlocked_tiers') || '{}');
    const now = Date.now();
    return {
      startergames: true,
      intermediategames: !!(saved.intermediategames && saved.intermediategames > now),
      advancedgames: !!(saved.advancedgames && saved.advancedgames > now)
    };
  } catch {
    return { startergames: true, intermediategames: false, advancedgames: false };
  }
}

function formatTime(sec) {
  const s = Math.floor(Number(sec) || 0);
  if (s < 60) return s + 's';
  const m = Math.floor(s / 60);
  if (m < 60) return m + 'm ' + (s % 60) + 's';
  return Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
}

function loadScript(src, tier) {
  return new Promise((resolve) => {
    const beforeLen = window.ARCADE_GAMES.length;
    const s = document.createElement('script');
    s.src = src + '?v=' + Date.now();
    s.onload = () => {
      for (let i = beforeLen; i < window.ARCADE_GAMES.length; i++) {
        window.ARCADE_GAMES[i]._tier = tier;
      }
      resolve();
    };
    s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

async function loadAllGamesFromManifest() {
  try {
    const res = await fetch('games/manifest.json?v=' + Date.now());
    const manifest = await res.json();
    for (const tier of TIERS) {
      const files = Array.isArray(manifest[tier]) ? manifest[tier] : [];
      for (const file of files) {
        await loadScript(`games/${tier}/${file}`, tier);
      }
    }
  } catch (err) {
    console.error('Could not read games/manifest.json:', err);
  }
  renderGames();
  updateTierBadges();
}

function renderGames() {
  const grid = document.getElementById('games-grid');
  const unlocked = getUnlockedTiers();
  const list = window.ARCADE_GAMES.filter((g) => {
    const matchTier = activeTierFilter === 'all' || g._tier === activeTierFilter;
    const q = searchQuery.toLowerCase();
    const matchText = !q || g.title.toLowerCase().includes(q) || (g.category || '').toLowerCase().includes(q);
    return matchTier && matchText;
  });

  if (!list.length) {
    grid.innerHTML = '<p style="color:#94a3b8;">No games found in this filter yet. Upload .js game files into games/ on GitHub!</p>';
    return;
  }

  grid.innerHTML = '';
  list.forEach((game) => {
    const isUnlocked = unlocked[game._tier];
    const best = localStorage.getItem(`${game.id}_highscore`) || '0';
    const played = formatTime(localStorage.getItem(`${game.id}_playtime`) || 0);
    const tierLabel = game._tier === 'startergames' ? '🟢 Starter' : game._tier === 'intermediategames' ? '🟡 Intermediate' : '🔴 Advanced';

    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <div class="game-banner" style="background:${game.bannerGradient || 'linear-gradient(135deg,#5b21b6,#4338ca)'}">
        <span class="tier-pill">${tierLabel}</span>
        <span class="cat-pill">${game.category || 'Arcade'}</span>
        <img class="game-icon-img" src="${game.icon || window.NEXUS_OFFICIAL_LOGO}" alt="${game.title}" />
      </div>
      <div class="game-body">
        <h3>${game.title}</h3>
        <p>${game.description || ''}</p>
        <div class="game-stats">
          <span>🏆 Best: ${best}</span>
          <span>⏱ ${played}</span>
        </div>
        <button class="btn-primary ${isUnlocked ? '' : 'locked'}">
          ${isUnlocked ? '▶ Play Now' : '🔒 Unlock in Store'}
        </button>
      </div>
    `;

    card.querySelector('button').addEventListener('click', () => {
      if (!isUnlocked) {
        switchTab('store');
        return;
      }
      launchGame(game);
    });

    grid.appendChild(card);
  });
}

function launchGame(game) {
  exitActiveGame();
  const modal = document.getElementById('game-modal');
  const stage = document.getElementById('game-stage');
  document.getElementById('modal-game-title').textContent = game.title;
  document.getElementById('modal-game-cat').textContent = game.category || 'Arcade';
  stage.innerHTML = '';
  modal.hidden = false;
  if (typeof game.start === 'function') {
    activeCleanup = game.start(stage);
  }
}

function exitActiveGame() {
  if (typeof activeCleanup === 'function') {
    try { activeCleanup(); } catch (e) { console.error(e); }
    activeCleanup = null;
  }
  const stage = document.getElementById('game-stage');
  stage.innerHTML = '';
  document.getElementById('game-modal').hidden = true;
  renderGames();
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.getElementById('tab-arcade').hidden = tabName !== 'arcade';
  document.getElementById('tab-store').hidden = tabName !== 'store';
}

function updateTierBadges() {
  const u = getUnlockedTiers();
  const intEl = document.getElementById('status-intermediategames');
  const advEl = document.getElementById('status-advancedgames');
  if (intEl) { intEl.textContent = u.intermediategames ? 'Unlocked ✓' : 'Locked'; intEl.className = 'badge ' + (u.intermediategames ? 'green' : 'amber'); }
  if (advEl) { advEl.textContent = u.advancedgames ? 'Unlocked ✓' : 'Locked'; advEl.className = 'badge ' + (u.advancedgames ? 'green' : 'rose'); }
}

document.addEventListener('DOMContentLoaded', () => {
  applyOfficialBranding();

  const pid = getPlayerId();
  document.getElementById('player-id-badge').textContent = pid;
  document.getElementById('store-player-id').textContent = pid;

  document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeTierFilter = chip.dataset.tier;
      renderGames();
    });
  });

  document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderGames();
  });

  document.getElementById('modal-exit-btn').addEventListener('click', exitActiveGame);
  document.getElementById('modal-fullscreen-btn').addEventListener('click', () => {
    const stage = document.getElementById('game-stage');
    if (!document.fullscreenElement) stage.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  document.getElementById('redeem-btn').addEventListener('click', () => {
    const code = document.getElementById('unlock-code-input').value.trim().toUpperCase();
    const msg = document.getElementById('redeem-msg');
    const saved = JSON.parse(localStorage.getItem('nexus_unlocked_tiers') || '{}');
    const tenDays = Date.now() + 10 * 24 * 60 * 60 * 1000;
    if (code.startsWith('NX-INT-')) {
      saved.intermediategames = tenDays;
      localStorage.setItem('nexus_unlocked_tiers', JSON.stringify(saved));
      msg.style.color = '#6ee7b7';
      msg.textContent = '✅ Intermediate Tier unlocked for 10 days!';
      updateTierBadges(); renderGames();
    } else if (code.startsWith('NX-ADV-')) {
      saved.advancedgames = tenDays;
      localStorage.setItem('nexus_unlocked_tiers', JSON.stringify(saved));
      msg.style.color = '#6ee7b7';
      msg.textContent = '✅ Advanced Tier unlocked for 10 days!';
      updateTierBadges(); renderGames();
    } else {
      msg.style.color = '#fda4af';
      msg.textContent = '❌ Invalid code. Ask Rote and Liban with your Player ID (' + pid + ').';
    }
  });

  document.getElementById('export-save-btn').addEventListener('click', () => {
    const dump = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      dump[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `nexus-arcade-save-${pid}.json`;
    a.click();
  });

  document.getElementById('import-save-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, v));
        alert('✅ Save backup restored! Refreshing hub...');
        location.reload();
      } catch {
        alert('❌ Invalid save JSON file.');
      }
    };
    reader.readAsText(file);
  });

  loadAllGamesFromManifest();
});
