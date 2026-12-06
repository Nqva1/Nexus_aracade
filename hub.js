window.ARCADE_GAMES = window.ARCADE_GAMES || [];
window.GAMES = window.ARCADE_GAMES;
window.NEXUS_GAMES = window.ARCADE_GAMES;

// =========================================
// LIVE DEVICE, TOUCH & ORIENTATION DETECTOR
// =========================================
const DEVICE_PREVIEW_KEY = 'nexus_device_preview_v18';
window.ARCADE_DEVICE = {
  mode: 'desktop',
  isMobile: false,
  isTablet: false,
  isTouch: false,
  orientation: 'landscape',
  override: 'auto'
};

function updateDeviceMode() {
  const width = window.innerWidth || document.documentElement.clientWidth || 1280;
  const height = window.innerHeight || document.documentElement.clientHeight || 800;
  const isTouch = Boolean(
    ('ontouchstart' in window) ||
    (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
  );
  const orientation = width >= height ? 'landscape' : 'portrait';
  const override = localStorage.getItem(DEVICE_PREVIEW_KEY) || 'auto';

  let detectedMode = 'desktop';
  if (override === 'mobile' || override === 'tablet' || override === 'desktop') {
    detectedMode = override;
  } else {
    if (width < 640) {
      detectedMode = 'mobile';
    } else if (width <= 1024) {
      detectedMode = 'tablet';
    } else {
      detectedMode = 'desktop';
    }
  }

  const isMobile = detectedMode === 'mobile';
  const isTablet = detectedMode === 'tablet';

  window.ARCADE_DEVICE = {
    mode: detectedMode,
    isMobile,
    isTablet,
    isTouch: isTouch || isMobile || isTablet,
    orientation,
    override
  };

  if (document.body) {
    document.body.setAttribute('data-device', detectedMode);
    document.body.setAttribute('data-orientation', orientation);
    document.body.classList.toggle('is-touch-device', window.ARCADE_DEVICE.isTouch);
  }

  document.querySelectorAll('.device-seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setDevice === override);
  });

  // Keep active game stage viewport sized cleanly on orientation/resize changes
  const container = document.getElementById('game-container');
  const stage = document.getElementById('game-stage');
  if (container && stage && stage.style.display === 'flex' && isMobile) {
    container.style.width = '100vw';
    container.style.height = '100dvh';
  }

  return window.ARCADE_DEVICE;
}

window.updateDeviceMode = updateDeviceMode;
window.addEventListener('resize', updateDeviceMode);
window.addEventListener('orientationchange', () => {
  updateDeviceMode();
  [0, 80, 220].forEach(delay => {
    setTimeout(() => {
      updateDeviceMode();
      window.dispatchEvent(new Event('resize'));
    }, delay);
  });
});
document.addEventListener('DOMContentLoaded', updateDeviceMode);


// =========================================
// UNIVERSAL GAME & FULLSCREEN COMPATIBILITY LAYER
// =========================================
(function installUniversalCompatibility() {
  // 1. Intercept requestFullscreen on elements inside #game-container so game overlays/modals
  //    never get clipped or leave half-screen bars when toggling fullscreen repeatedly.
  const origReqFS = Element.prototype.requestFullscreen;
  if (origReqFS) {
    Element.prototype.requestFullscreen = function (...args) {
      const container = document.getElementById('game-container');
      const shell = document.getElementById('stage-shell');
      if (container && shell && this !== shell && container.contains(this)) {
        return origReqFS.apply(shell, args);
      }
      return origReqFS.apply(this, args);
    };
  }

  // 2. Broadcast resize pulses whenever fullscreen changes so every game's canvas/ResizeObserver
  //    resizes accurately both entering and exiting fullscreen.
  function syncStageOnFullscreenChange() {
    const container = document.getElementById('game-container');
    const shell = document.getElementById('stage-shell');
    if (!container || !shell) return;

    const isFS = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (isFS) {
      container.style.width = '100vw';
      container.style.height = '100vh';
    } else {
      container.style.width = '';
      container.style.height = '';
    }

    // Trigger multi-frame resize events so games using ResizeObserver, CSS transitions, or window resize update cleanly
    [0, 50, 150, 300].forEach(delay => {
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, delay);
    });
  }

  document.addEventListener('fullscreenchange', syncStageOnFullscreenChange);
  document.addEventListener('webkitfullscreenchange', syncStageOnFullscreenChange);
})();

// Active game resource tracker to prevent leaked loops/intervals from non-standard games
let trackedRafIds = new Set();
let trackedIntervalIds = new Set();
let isTrackingGameResources = false;

const _origRAF = window.requestAnimationFrame.bind(window);
const _origCancelRAF = window.cancelAnimationFrame.bind(window);
const _origSetInterval = window.setInterval.bind(window);
const _origClearInterval = window.clearInterval.bind(window);

window.requestAnimationFrame = function (cb) {
  const id = _origRAF((ts) => {
    trackedRafIds.delete(id);
    cb(ts);
  });
  if (isTrackingGameResources) trackedRafIds.add(id);
  return id;
};

window.cancelAnimationFrame = function (id) {
  trackedRafIds.delete(id);
  return _origCancelRAF(id);
};

window.setInterval = function (fn, ms, ...args) {
  const id = _origSetInterval(fn, ms, ...args);
  if (isTrackingGameResources) trackedIntervalIds.add(id);
  return id;
};

window.clearInterval = function (id) {
  trackedIntervalIds.delete(id);
  return _origClearInterval(id);
};

function purgeTrackedGameResources() {
  isTrackingGameResources = false;
  trackedRafIds.forEach(id => _origCancelRAF(id));
  trackedRafIds.clear();
  trackedIntervalIds.forEach(id => _origClearInterval(id));
  trackedIntervalIds.clear();
}

function normalizeRegisteredGame(raw, fallbackName = 'Custom Game') {
  if (!raw || typeof raw !== 'object') return null;
  const startFn = raw.start || raw.init || raw.mount || raw.run || raw.launch;
  if (typeof startFn !== 'function') return null;

  const cleanTitle = (raw.title || raw.name || fallbackName.replace(/\.js$/i, '')).trim();
  const cleanId = (raw.id || cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')).trim();

  raw.id = cleanId;
  raw.title = cleanTitle;
  raw.description = raw.description || raw.desc || 'Playable web game in your Nexus Library.';
  raw.category = raw.category || raw.genre || raw.tag || 'Arcade';
  raw.icon = raw.icon || raw.emoji || '🎮';
  raw.bannerGradient = raw.bannerGradient || raw.gradient || 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)';
  raw.start = startFn;
  return raw;
}


const IMPORTED_GAMES_KEY = 'nexus_imported_js_files_v16';
const THEME_STORAGE_KEY = 'nexus_accent_theme_v16';
const FAVORITES_KEY = 'nexus_favorite_games_v16';
const RECENT_KEY = 'nexus_recent_games_v16';
const TROPHIES_KEY = 'nexus_unlocked_trophies_v16';
const LAUNCHES_KEY = 'nexus_total_launches_v16';
const SFX_MUTED_KEY = 'nexus_sfx_muted_v16';
const HUB_PLAYTIME_KEY = 'nexus_hub_fallback_playtime_v16';
const FOLDER_DB_NAME = 'nexus_folder_access_db_v16';
const FOLDER_STORE = 'handles';
const FOLDER_HANDLE_KEY = 'games_dir_handle';

// =========================================
// V17.9: CLEAN OFFLINE PLAYER ID & UNLOCK CODE SYSTEM
// - Each player has a 4-digit Player ID (e.g. NX-4829).
// - To upgrade, player sends their Player ID to Rote and Liban.
// - Player enters the unlock code in the Store tab to unlock
//   Intermediate and/or Advanced tiers.
// =========================================
const UNLOCKED_TIERS_KEY = 'nexus_unlocked_tiers_v17';
const PLAYER_ID_KEY = 'nexus_player_id_v17';
const OWNER_SECRET_SALT = 'NEXUS_PLAYER_ID_2026_SECRET';

// Ensure any old token keys are removed
localStorage.removeItem('nexus_spent_tokens_v17');
localStorage.removeItem('nexus_bonus_tokens_v17');

function getOrCreatePlayerId() {
  let pid = localStorage.getItem(PLAYER_ID_KEY);
  if (!pid || !/^NX-[0-9]{4}$/.test(pid)) {
    const num = Math.floor(1000 + Math.random() * 9000);
    pid = `NX-${num}`;
    localStorage.setItem(PLAYER_ID_KEY, pid);
  }
  return pid;
}

const TIER_EXPIRY_KEY = 'nexus_tier_expiry_v18';
const LAST_SEEN_TS_KEY = 'nexus_last_seen_ts_v18';
const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

function getEffectiveNow() {
  const now = Date.now();
  const prev = Number(localStorage.getItem(LAST_SEEN_TS_KEY)) || 0;
  const effective = Math.max(now, prev);
  localStorage.setItem(LAST_SEEN_TS_KEY, String(effective));
  return effective;
}

function getTierExpiryMap() {
  try {
    const raw = JSON.parse(localStorage.getItem(TIER_EXPIRY_KEY) || '{}');
    const legacy = JSON.parse(localStorage.getItem(UNLOCKED_TIERS_KEY) || '[]');
    legacy.forEach(t => {
      if (t !== 'starter' && !raw[t]) raw[t] = 'lifetime';
    });
    return raw;
  } catch {
    return {};
  }
}

function getUnlockedTiers() {
  const now = getEffectiveNow();
  const expMap = getTierExpiryMap();
  const active = new Set(['starter']);
  let changed = false;

  ['intermediate', 'advanced'].forEach(tier => {
    const exp = expMap[tier];
    if (!exp) return;
    if (exp === 'lifetime' || (typeof exp === 'number' && now < exp)) {
      active.add(tier);
    } else {
      delete expMap[tier];
      changed = true;
    }
  });

  if (changed) {
    localStorage.setItem(TIER_EXPIRY_KEY, JSON.stringify(expMap));
    localStorage.setItem(UNLOCKED_TIERS_KEY, JSON.stringify([...active]));
  }
  return active;
}

function formatRemainingTierTime(tier) {
  const exp = getTierExpiryMap()[tier];
  if (!exp) return null;
  if (exp === 'lifetime') return 'Lifetime';
  const remMs = exp - getEffectiveNow();
  if (remMs <= 0) return null;
  const totalHrs = Math.floor(remMs / (1000 * 60 * 60));
  const days = Math.floor(totalHrs / 24);
  const hrs = totalHrs % 24;
  return days > 0 ? `${days}d ${hrs}h left` : `${hrs}h left`;
}

async function computeHashDigits(raw) {
  if (window.crypto && window.crypto.subtle) {
    const buf = new TextEncoder().encode(raw);
    const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
    const bytes = new Uint8Array(hashBuf);
    const num = ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0;
    return String(num % 1000000).padStart(6, '0');
  }
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return String((h >>> 0) % 1000000).padStart(6, '0');
}

async function computePlayerUnlockCode(playerId, tierPrefix, durationTag = '') {
  const cleanId = playerId.trim().toUpperCase();
  const suffix = durationTag ? `:${durationTag}` : '';
  const digits = await computeHashDigits(`${OWNER_SECRET_SALT}:${cleanId}:${tierPrefix}${suffix}`);
  return durationTag ? `${tierPrefix}-${durationTag}-${digits}` : `${tierPrefix}-${digits}`;
}

async function verifyPlayerUnlockCode(rawInput) {
  const clean = (rawInput || '').trim().toUpperCase();
  if (!clean) return { ok: false, msg: 'Enter your unlock code.' };

  const pid = getOrCreatePlayerId();
  const candidates = [
    { prefix: 'MID', tier: 'intermediate', dur: '10D', ms: TEN_DAYS_MS },
    { prefix: 'PRO', tier: 'advanced', dur: '10D', ms: TEN_DAYS_MS },
    { prefix: 'ALL', tier: 'all', dur: '10D', ms: TEN_DAYS_MS },
    { prefix: 'MID', tier: 'intermediate', dur: '', ms: null },
    { prefix: 'PRO', tier: 'advanced', dur: '', ms: null },
    { prefix: 'ALL', tier: 'all', dur: '', ms: null }
  ];

  let matched = null;
  for (const c of candidates) {
    const code = await computePlayerUnlockCode(pid, c.prefix, c.dur);
    if (clean === code) {
      matched = c;
      break;
    }
  }

  if (!matched) {
    return {
      ok: false,
      msg: `Code does not match Player ID ${pid}.`
    };
  }

  const now = getEffectiveNow();
  const expMap = getTierExpiryMap();
  const newExp = matched.ms ? (now + matched.ms) : 'lifetime';

  const applyTier = (t) => {
    if (expMap[t] === 'lifetime') return;
    if (newExp === 'lifetime') {
      expMap[t] = 'lifetime';
    } else {
      const base = typeof expMap[t] === 'number' && expMap[t] > now ? expMap[t] : now;
      expMap[t] = base + matched.ms;
    }
  };

  if (matched.tier === 'all') {
    applyTier('intermediate');
    applyTier('advanced');
  } else {
    applyTier(matched.tier);
  }

  localStorage.setItem(TIER_EXPIRY_KEY, JSON.stringify(expMap));
  const unlocked = getUnlockedTiers();
  localStorage.setItem(UNLOCKED_TIERS_KEY, JSON.stringify([...unlocked]));

  if (savedDirHandle) {
    await scanLinkedFolder(savedDirHandle, false);
  } else if (window.location.protocol.startsWith('http')) {
    await loadGamesFromWebManifest();
  } else {
    renderAllViews();
  }

  const durLabel = matched.ms ? ' (10 Days)' : ' (Lifetime)';
  return {
    ok: true,
    msg: matched.tier === 'all'
      ? `✓ Intermediate & Advanced unlocked${durLabel}!`
      : `✓ ${matched.tier.toUpperCase()} games unlocked${durLabel}!`
  };
}

function normalizeFolderTierName(folderName) {
  const clean = folderName.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.includes('starter')) return 'starter';
  if (clean.includes('inter') || clean.includes('inmeadte') || clean.includes('mid')) return 'intermediate';
  if (clean.includes('adv') || clean.includes('pro')) return 'advanced';
  return null;
}

// One-time migration from v15 keys so existing player progress/favorites carry over seamlessly
(function migrateFromV15() {
  const keyPairs = [
    ['nexus_imported_js_files_v15', IMPORTED_GAMES_KEY],
    ['nexus_accent_theme_v15', THEME_STORAGE_KEY],
    ['nexus_favorite_games_v15', FAVORITES_KEY],
    ['nexus_recent_games_v15', RECENT_KEY],
    ['nexus_unlocked_trophies_v15', TROPHIES_KEY],
    ['nexus_total_launches_v15', LAUNCHES_KEY],
    ['nexus_sfx_muted_v15', SFX_MUTED_KEY]
  ];
  keyPairs.forEach(([oldKey, newKey]) => {
    if (!localStorage.getItem(newKey) && localStorage.getItem(oldKey)) {
      localStorage.setItem(newKey, localStorage.getItem(oldKey));
    }
  });
})();

/* =========================================================
   WEB AUDIO API SYNTH SOUND EFFECTS (Zero external files)
   ========================================================= */
const SoundFX = (() => {
  let ctx = null;
  let muted = localStorage.getItem(SFX_MUTED_KEY) === 'true';
  let lastHover = 0;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function playTone(freq, type, duration, gainVal = 0.07, delay = 0, slideTo = null) {
    if (muted) return;
    ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      localStorage.setItem(SFX_MUTED_KEY, String(muted));
      if (!muted) this.click();
      return muted;
    },
    hover() {
      const now = performance.now();
      if (now - lastHover < 60) return;
      lastHover = now;
      playTone(620, 'sine', 0.04, 0.022, 0, 780);
    },
    click() {
      playTone(520, 'triangle', 0.065, 0.065, 0, 340);
    },
    launch() {
      playTone(330, 'triangle', 0.11, 0.08, 0);
      playTone(440, 'triangle', 0.11, 0.08, 0.07);
      playTone(660, 'sine', 0.2, 0.09, 0.14);
    },
    close() {
      playTone(500, 'sine', 0.15, 0.065, 0, 220);
    },
    trophy() {
      playTone(523.25, 'triangle', 0.13, 0.09, 0);
      playTone(659.25, 'triangle', 0.13, 0.09, 0.08);
      playTone(783.99, 'triangle', 0.13, 0.09, 0.16);
      playTone(1046.5, 'sine', 0.32, 0.11, 0.24);
    }
  };
})();

const setupGate = document.getElementById('setup-gate');
const setupTitle = document.getElementById('setup-title');
const setupLead = document.getElementById('setup-lead');
const setupLinkBtn = document.getElementById('setup-link-btn');
const setupSkipBtn = document.getElementById('setup-skip-btn');
const setupBtnText = document.getElementById('setup-btn-text');
const setupErrorBox = document.getElementById('setup-error-box');

const infoModal = document.getElementById('info-modal');
const infoModalClose = document.getElementById('info-modal-close');
const modalIcon = document.getElementById('modal-icon');
const modalCat = document.getElementById('modal-cat');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalScore = document.getElementById('modal-score');
const modalPlaytime = document.getElementById('modal-playtime');
const modalFile = document.getElementById('modal-file');
const modalControlsList = document.getElementById('modal-controls-list');
const modalPlayBtn = document.getElementById('modal-play-btn');


const studioTabs = document.querySelectorAll('.studio-tab');
const favTabCount = document.getElementById('fav-tab-count');
const trophyTabCount = document.getElementById('trophy-tab-count');
const tabPanelLibrary = document.getElementById('tab-panel-library');
const tabPanelGenres = document.getElementById('tab-panel-genres');
const tabPanelStore = document.getElementById('tab-panel-store');
const tabPanelFavorites = document.getElementById('tab-panel-favorites');
const tabPanelRecent = document.getElementById('tab-panel-recent');
const tabPanelAchievements = document.getElementById('tab-panel-achievements');
const tabPanelStats = document.getElementById('tab-panel-stats');
const tierShelvesWrapper = document.getElementById('tier-shelves-wrapper');
const genreGameCount = document.getElementById('genre-game-count');

const navRankPill = document.getElementById('nav-rank-pill');
const navPlayerLevel = document.getElementById('nav-player-level');
const navPlayerRank = document.getElementById('nav-player-rank');
const navPlayerXp = document.getElementById('nav-player-xp');
const navXpFill = document.getElementById('nav-xp-fill');
const sfxToggleBtn = document.getElementById('sfx-toggle-btn');
const sortSelect = document.getElementById('sort-select');

const quickShelvesArea = document.getElementById('quick-shelves-area');
const categoriesWrapper = document.getElementById('categories-wrapper');
const heroBanner = document.getElementById('hero-banner');
const hubView = document.getElementById('hub-view');
const gameStage = document.getElementById('game-stage');
const stageShell = document.getElementById('stage-shell');
const gameContainer = document.getElementById('game-container');
const activeGameTitle = document.getElementById('active-game-title');
const stageCategory = document.getElementById('stage-category');
const stageSessionTimer = document.getElementById('stage-session-timer');
const gameCount = document.getElementById('game-count');
const searchInput = document.getElementById('search-input');
const searchClearBtn = document.getElementById('search-clear-btn');
const searchKbd = document.getElementById('search-kbd');
const filterPills = document.getElementById('filter-pills');
const backBtn = document.getElementById('back-btn');
const stageFavBtn = document.getElementById('stage-fav-btn');
const stageControlsBtn = document.getElementById('stage-controls-btn');
const restartBtn = document.getElementById('restart-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const logoHome = document.getElementById('logo-home');
const importBtn = document.getElementById('import-btn');
const filePicker = document.getElementById('file-picker');
const dropOverlay = document.getElementById('drop-overlay');
const linkFolderBtn = document.getElementById('link-folder-btn');
const refreshFolderBtn = document.getElementById('refresh-folder-btn');
const folderBtnLabel = document.getElementById('folder-btn-label');
const randomBtn = document.getElementById('random-btn');

const settingsTriggerBtn = document.getElementById('settings-trigger-btn');
const settingsPopover = document.getElementById('settings-popover');
const sfxStateLabel = document.getElementById('sfx-state-label');
const themeOptions = document.querySelectorAll('.theme-option');
const nexusToast = document.getElementById('nexus-toast');

// =========================================
// STUDIO BOOT LOADING SCREEN CONTROLLER
// =========================================
const bootLoaderEl = document.getElementById('nexus-boot-loader');
const bootBarFillEl = document.getElementById('nexus-boot-bar-fill');
const bootStatusEl = document.getElementById('nexus-boot-status');

function updateBootLoader(pct, statusText) {
  if (bootBarFillEl && typeof pct === 'number') {
    bootBarFillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }
  if (bootStatusEl && statusText) {
    bootStatusEl.textContent = statusText;
  }
}

function hideBootLoader() {
  if (!bootLoaderEl || bootLoaderEl.classList.contains('loaded')) return;
  updateBootLoader(100, 'Ready!');
  setTimeout(() => {
    bootLoaderEl.classList.add('loaded');
  }, 180);
}


let activeTab = 'library';
let activeCategory = 'All';
let sortMode = 'category';
let searchQuery = '';
let currentCleanup = null;
let currentGame = null;
let modalGame = null;
let savedDirHandle = null;
let toastTimer = null;

// Active stage session timer state
let sessionInterval = null;
let sessionSeconds = 0;

function showToast(msg, duration = 2600) {
  nexusToast.textContent = msg;
  nexusToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => nexusToast.classList.remove('show'), duration);
}

function showSetupError(msg) {
  setupErrorBox.innerHTML = msg;
  setupErrorBox.style.display = 'block';
}

function getGameKey(game) {
  return game.id || game._folderFile || game._importedFile || game.title;
}

// =========================================
// 1. PLAYER EXP, RANKS & TROPHIES ENGINE
// =========================================
const PLAYER_RANKS = [
  { minLv: 1, title: 'Novice Player' },
  { minLv: 3, title: 'Arcade Regular' },
  { minLv: 5, title: 'Neon Challenger' },
  { minLv: 8, title: 'Cyber Veteran' },
  { minLv: 12, title: 'Grand Champion' },
  { minLv: 16, title: 'Nexus Legend' }
];

function computePlayerProgress() {
  const seenIds = new Set();
  let totalPlaySec = 0;
  let gamesWithScores = 0;

  window.ARCADE_GAMES.forEach(g => {
    if (g.id) seenIds.add(g.id);
    const s = getGameStats(g);
    totalPlaySec += s.totalPlaytimeSec;
    if (s.bestScore !== null && s.bestScore > 0) gamesWithScores++;
  });

  // Include any saved *_playtime keys in localStorage even if game isn't currently loaded
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.endsWith('_playtime') && !k.startsWith('nexus_')) {
      const id = k.slice(0, -9);
      if (!seenIds.has(id)) {
        const val = Number(localStorage.getItem(k));
        if (!Number.isNaN(val) && val > 0) totalPlaySec += val;
      }
    }
  }

  // Fallback stage playtime for games that don't track `<id>_playtime` themselves
  const fallbackSec = Number(localStorage.getItem(HUB_PLAYTIME_KEY)) || 0;
  totalPlaySec += fallbackSec;

  // 10 EXP per second of playtime (600 EXP per minute)
  const totalXP = Math.floor(totalPlaySec * 10);
  const level = Math.floor(Math.sqrt(totalXP / 300)) + 1;
  const currentLevelXP = 300 * Math.pow(level - 1, 2);
  const nextLevelXP = 300 * Math.pow(level, 2);
  const progressPct = Math.min(100, Math.max(0, ((totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100));

  let rankTitle = PLAYER_RANKS[0].title;
  for (const r of PLAYER_RANKS) {
    if (level >= r.minLv) rankTitle = r.title;
  }

  return {
    totalPlaySec,
    totalXP,
    level,
    rankTitle,
    currentLevelXP,
    nextLevelXP,
    progressPct,
    gamesWithScores
  };
}

function updatePlayerRankUI() {
  const p = computePlayerProgress();
  navPlayerLevel.textContent = `LV. ${p.level}`;
  if (navPlayerRank) navPlayerRank.textContent = p.rankTitle;
  navPlayerXp.textContent = `${p.totalXP.toLocaleString()} EXP`;
  navXpFill.style.width = `${p.progressPct.toFixed(1)}%`;
  return p;
}

function getTrophyDefinitions(progress) {
  const totalGames = window.ARCADE_GAMES.length;
  const favCount = window.ARCADE_GAMES.filter(isFavorite).length;
  const recentCount = getRecentList().length;
  const totalLaunches = Math.max(Number(localStorage.getItem(LAUNCHES_KEY)) || 0, recentCount);
  const genresPlayed = new Set(
    getRecentList()
      .map(r => window.ARCADE_GAMES.find(g => getGameKey(g) === r.key))
      .filter(Boolean)
      .map(getGameCategory)
  ).size;

  return [
    { id: 'first_game', icon: '📁', title: 'Studio Founder', desc: 'Load at least 1 game into Nexus.', unlocked: totalGames >= 1 },
    { id: 'collector_5', icon: '📚', title: 'Arcade Collector', desc: 'Build a library of 5 or more games.', unlocked: totalGames >= 5 },
    { id: 'curator_10', icon: '🏛️', title: 'Grand Curator', desc: 'Grow your collection to 10+ games.', unlocked: totalGames >= 10 },
    { id: 'fav_3', icon: '★', title: 'Hall of Fame', desc: 'Pin 3 or more games to Favorites.', unlocked: favCount >= 3 },
    { id: 'score_1', icon: '⭐', title: 'On the Board', desc: 'Set a saved high score above 0 in any game.', unlocked: progress.gamesWithScores >= 1 },
    { id: 'score_3', icon: '🏆', title: 'Record Breaker', desc: 'Set a saved high score in 3 different games.', unlocked: progress.gamesWithScores >= 3 },
    { id: 'time_5m', icon: '⏱️', title: 'Warming Up', desc: 'Accumulate 5+ minutes of total playtime.', unlocked: progress.totalPlaySec >= 300 },
    { id: 'time_30m', icon: '🔥', title: 'Dedicated Player', desc: 'Accumulate 30+ minutes of total playtime.', unlocked: progress.totalPlaySec >= 1800 },
    { id: 'hopper_4', icon: '🕹️', title: 'Session Hopper', desc: 'Launch at least 4 different games or 3 genres.', unlocked: recentCount >= 4 || genresPlayed >= 3 || totalLaunches >= 10 }
  ];
}

function evaluateTrophies(notifyNew = false) {
  const progress = updatePlayerRankUI();
  const trophies = getTrophyDefinitions(progress);
  let unlockedMap = {};
  try {
    unlockedMap = JSON.parse(localStorage.getItem(TROPHIES_KEY) || '{}');
  } catch {
    unlockedMap = {};
  }

  let newlyUnlocked = null;
  trophies.forEach(t => {
    if (t.unlocked && !unlockedMap[t.id]) {
      unlockedMap[t.id] = Date.now();
      newlyUnlocked = t;
    }
  });

  localStorage.setItem(TROPHIES_KEY, JSON.stringify(unlockedMap));
  const unlockedCount = trophies.filter(t => t.unlocked || unlockedMap[t.id]).length;
  trophyTabCount.textContent = `${unlockedCount}/${trophies.length}`;

  if (notifyNew && newlyUnlocked) {
    SoundFX.trophy();
    showToast(`🏆 Trophy Unlocked: ${newlyUnlocked.title}!`, 3500);
  }

  return { trophies, unlockedMap, progress };
}

// =========================================
// 2. FAVORITES, RECENTLY PLAYED & METADATA OVERRIDES
// =========================================
function getFavoritesSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

function isFavorite(game) {
  return getFavoritesSet().has(getGameKey(game));
}

function toggleFavorite(game, e) {
  if (e) e.stopPropagation();
  SoundFX.click();
  const key = getGameKey(game);
  const favs = getFavoritesSet();
  if (favs.has(key)) {
    favs.delete(key);
    showToast(`Removed ${getEffectiveGame(game).title} from Favorites`);
  } else {
    favs.add(key);
    showToast(`★ Pinned ${getEffectiveGame(game).title} to Favorites`);
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favs]));
  updateStageFavButton();
  evaluateTrophies(true);
  renderAllViews();
}

function getRecentList() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    return [];
  }
}

function recordRecentlyPlayed(game) {
  const key = getGameKey(game);
  const list = getRecentList().filter(item => item.key !== key);
  list.unshift({ key, playedAt: Date.now() });
  localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 12)));

  const launches = (Number(localStorage.getItem(LAUNCHES_KEY)) || 0) + 1;
  localStorage.setItem(LAUNCHES_KEY, String(launches));
}

function getEffectiveGame(game) {
  return game;
}

function getGameCategory(game) {
  const eff = getEffectiveGame(game);
  const raw = (eff.category || eff.tag || 'Uncategorized').trim();
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function formatDuration(seconds) {
  const s = Math.floor(Number(seconds) || 0);
  if (s <= 0) return null;
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const remSecs = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${remSecs}s`;
  return `${remSecs}s`;
}

function formatClock(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function executeGameCodeSafely(code, fileName) {
  // Keep global aliases synced in case a game reassigned window.ARCADE_GAMES = [...]
  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.GAMES = window.ARCADE_GAMES;
  window.NEXUS_GAMES = window.ARCADE_GAMES;

  const snapshot = [...window.ARCADE_GAMES];
  try {
    const runner = new Function(code);
    runner();
  } catch (err) {
    console.error(`Error executing ${fileName}:`, err);
    return { added: 0, error: err?.message || 'Syntax/runtime error' };
  }

  // Re-merge if game reassigned window.ARCADE_GAMES = [...] instead of .push()
  if (window.ARCADE_GAMES.length < snapshot.length) {
    const newlyCreated = [...window.ARCADE_GAMES];
    window.ARCADE_GAMES = [...snapshot, ...newlyCreated];
  }
  window.GAMES = window.ARCADE_GAMES;
  window.NEXUS_GAMES = window.ARCADE_GAMES;

  let validAdded = 0;
  for (let i = snapshot.length; i < window.ARCADE_GAMES.length; i++) {
    const norm = normalizeRegisteredGame(window.ARCADE_GAMES[i], fileName);
    if (norm) {
      validAdded++;
    } else {
      window.ARCADE_GAMES.splice(i, 1);
      i--;
    }
  }

  if (validAdded === 0) {
    return { added: 0, error: 'Missing window.ARCADE_GAMES.push({ title, start(container) })' };
  }
  return { added: validAdded, error: null };
}

// =========================================
// 3. LIVE HIGH SCORE & PLAYTIME DETECTOR
// =========================================
function getGameStats(game) {
  const idLower = (game.id || '').toLowerCase();
  const idSlug = idLower.replace(/[^a-z0-9]/g, '');
  const titleSlug = (game.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  let bestScore = null;
  let totalPlaytimeSec = 0;

  if (idLower) {
    const exactScore = Number(localStorage.getItem(`${game.id}_highscore`));
    if (!Number.isNaN(exactScore) && exactScore > 0) bestScore = exactScore;

    const exactTime = Number(localStorage.getItem(`${game.id}_playtime`));
    if (!Number.isNaN(exactTime) && exactTime > 0) totalPlaytimeSec = exactTime;
  }

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || key.startsWith('nexus_')) continue;

    const kLower = key.toLowerCase();
    const kPrefixClean = kLower.replace(/(_highscore|_playtime|_best|_score|_time)$/i, '').replace(/[^a-z0-9]/g, '');

    const matchesExactGame =
      (idLower && (kLower.startsWith(`${idLower}_`) || kLower.startsWith(`${idLower}-`))) ||
      (idSlug && idSlug.length >= 3 && kPrefixClean === idSlug) ||
      (titleSlug && titleSlug.length >= 4 && kPrefixClean === titleSlug);

    if (matchesExactGame) {
      const numVal = Number(localStorage.getItem(key));
      if (!Number.isNaN(numVal) && numVal > 0) {
        if (kLower.includes('score') || kLower.includes('best') || kLower.includes('high')) {
          bestScore = bestScore === null ? numVal : Math.max(bestScore, numVal);
        } else if (kLower.includes('playtime') || kLower.includes('time')) {
          totalPlaytimeSec = Math.max(totalPlaytimeSec, numVal);
        }
      }
    }
  }

  return {
    bestScore,
    totalPlaytimeSec,
    playtimeFormatted: formatDuration(totalPlaytimeSec)
  };
}

// =========================================
// 4. CONTROLS MODAL & CARD CUSTOMIZER
// =========================================
function extractGameControls(game) {
  if (Array.isArray(game.controls) && game.controls.length > 0) {
    return game.controls;
  }

  const src = (game._rawCode || game.start?.toString() || '').toLowerCase();
  const detected = [];

  if (src.includes('arrow') || src.includes('wasd') || src.includes("'w'") || src.includes('"w"')) {
    detected.push('Arrow Keys / WASD — Move or steer');
  }
  if (src.includes('space') || src.includes("' '")) {
    detected.push('Spacebar — Primary action / jump / boost');
  }
  if (src.includes('mousemove') || src.includes('mousedown') || src.includes('click')) {
    detected.push('Mouse / Click — Aim, interact, or select');
  }
  if (src.includes('touchstart') || src.includes('touchmove')) {
    detected.push('Touch — Tap or drag controls supported');
  }
  if (src.includes("'r'") || src.includes('"r"') || src.includes('keyr')) {
    detected.push('R Key — Instant restart');
  }

  if (detected.length === 0) {
    detected.push('Keyboard / Mouse — See in-game How to Play screen');
  }

  return detected;
}

function isPictureIcon(iconVal) {
  if (typeof iconVal !== 'string') return false;
  const trimmed = iconVal.trim();
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('<svg') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('blob:')
  );
}

function renderIconMarkup(iconVal, variant = 'card') {
  const raw = (typeof iconVal === 'string' && iconVal.trim()) ? iconVal.trim() : '🎮';
  if (raw.startsWith('<svg')) {
    return `<span class="icon-svg-wrap icon-${variant}">${raw}</span>`;
  }
  if (isPictureIcon(raw)) {
    const safeSrc = raw.replace(/"/g, '&quot;');
    return `<img class="icon-img icon-${variant}" src="${safeSrc}" alt="" loading="lazy" />`;
  }
  return `<span class="icon-emoji icon-${variant}">${raw}</span>`;
}

function openInfoModal(game, e) {
  if (e) e.stopPropagation();
  SoundFX.click();
  modalGame = game;
  const eff = getEffectiveGame(game);
  const cat = getGameCategory(game);
  const { bestScore, playtimeFormatted } = getGameStats(game);
  const controls = extractGameControls(game);

  const hasPic = isPictureIcon(eff.icon);
  modalIcon.classList.toggle('has-picture', hasPic);
  modalIcon.innerHTML = renderIconMarkup(eff.icon, 'modal');
  modalCat.textContent = cat;
  modalTitle.textContent = eff.title;
  modalDesc.textContent = eff.description || 'No description provided.';
  modalScore.textContent = bestScore !== null ? bestScore.toLocaleString() : 'None yet';
  modalPlaytime.textContent = playtimeFormatted || '0s';
  modalFile.textContent = game._folderFile || game._importedFile || 'Built-in';

  modalControlsList.innerHTML = '';
  controls.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    modalControlsList.appendChild(li);
  });

  modalPlayBtn.onclick = () => {
    closeInfoModal();
    launchGame(game);
  };

  infoModal.classList.add('open');
}

function closeInfoModal() {
  infoModal.classList.remove('open');
}

// =========================================
// 5. DUAL LIGHT / DARK MODE & PER-MODE CUSTOMIZER
// =========================================
const MODE_KEY = 'nexus_ui_mode_v18';
const DARK_PALETTE_KEY = 'nexus_dark_palette_v18';
const LIGHT_PALETTE_KEY = 'nexus_light_palette_v18';
const DENSITY_KEY = 'nexus_density_v18';
const RADIUS_KEY = 'nexus_radius_v18';
const GRID_VIS_KEY = 'nexus_grid_vis_v18';

const quickModeBtn = document.getElementById('quick-mode-btn');
const quickModeIcon = document.getElementById('quick-mode-icon');
const quickModeLabel = document.getElementById('quick-mode-label');
const modeSegBtns = document.querySelectorAll('.mode-seg-btn');
const darkCustomizer = document.getElementById('dark-mode-customizer');
const lightCustomizer = document.getElementById('light-mode-customizer');
const densitySelect = document.getElementById('density-select');
const radiusSelect = document.getElementById('radius-select');
const gridToggleChk = document.getElementById('grid-toggle-chk');
const ambientBg = document.getElementById('ambient-bg');

function applyAppearanceSettings() {
  const mode = localStorage.getItem(MODE_KEY) || 'dark';
  const darkTheme = localStorage.getItem(DARK_PALETTE_KEY) || 'obsidian';
  const lightTheme = localStorage.getItem(LIGHT_PALETTE_KEY) || 'daylight';
  const density = localStorage.getItem(DENSITY_KEY) || 'cozy';
  const radius = localStorage.getItem(RADIUS_KEY) || 'rounded';
  const showGrid = localStorage.getItem(GRID_VIS_KEY) !== 'false';

  const root = document.documentElement;
  root.setAttribute('data-mode', mode);
  root.setAttribute('data-dark-theme', darkTheme);
  root.setAttribute('data-light-theme', lightTheme);
  root.setAttribute('data-density', density);
  root.setAttribute('data-radius', radius);

  if (ambientBg) ambientBg.classList.toggle('hide-grid', !showGrid);
  if (gridToggleChk) gridToggleChk.checked = showGrid;
  if (densitySelect) densitySelect.value = density;
  if (radiusSelect) radiusSelect.value = radius;

  if (quickModeIcon) quickModeIcon.textContent = mode === 'dark' ? '🌙' : '☀️';
  if (quickModeLabel) quickModeLabel.textContent = mode === 'dark' ? 'Dark' : 'Light';

  modeSegBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setMode === mode);
  });

  if (darkCustomizer) darkCustomizer.style.display = mode === 'dark' ? 'block' : 'none';
  if (lightCustomizer) lightCustomizer.style.display = mode === 'light' ? 'block' : 'none';

  themeOptions.forEach(opt => {
    const targetMode = opt.dataset.modeTarget;
    const isMatch = targetMode === 'dark'
      ? opt.dataset.theme === darkTheme
      : opt.dataset.theme === lightTheme;
    opt.classList.toggle('active', isMatch);
  });
}

if (quickModeBtn) {
  quickModeBtn.addEventListener('click', () => {
    SoundFX.click();
    const cur = localStorage.getItem(MODE_KEY) || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    localStorage.setItem(MODE_KEY, next);
    applyAppearanceSettings();
    showToast(next === 'light' ? '☀️ Switched to Light Mode' : '🌙 Switched to Dark Mode');
  });
}

modeSegBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    SoundFX.click();
    localStorage.setItem(MODE_KEY, btn.dataset.setMode);
    applyAppearanceSettings();
  });
});

if (settingsTriggerBtn && settingsPopover) {
  settingsTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    SoundFX.click();
    settingsPopover.classList.toggle('open');
  });

  window.addEventListener('click', (e) => {
    if (!settingsPopover.contains(e.target) && !settingsTriggerBtn.contains(e.target)) {
      settingsPopover.classList.remove('open');
    }
  });
}

themeOptions.forEach(opt => {
  opt.addEventListener('click', () => {
    SoundFX.click();
    if (opt.dataset.modeTarget === 'dark') {
      localStorage.setItem(MODE_KEY, 'dark');
      localStorage.setItem(DARK_PALETTE_KEY, opt.dataset.theme);
    } else {
      localStorage.setItem(MODE_KEY, 'light');
      localStorage.setItem(LIGHT_PALETTE_KEY, opt.dataset.theme);
    }
    applyAppearanceSettings();
    showToast(`🎨 ${opt.dataset.label}`);
  });
});

if (densitySelect) {
  densitySelect.addEventListener('change', (e) => {
    SoundFX.click();
    localStorage.setItem(DENSITY_KEY, e.target.value);
    applyAppearanceSettings();
  });
}

if (radiusSelect) {
  radiusSelect.addEventListener('change', (e) => {
    SoundFX.click();
    localStorage.setItem(RADIUS_KEY, e.target.value);
    applyAppearanceSettings();
  });
}

if (gridToggleChk) {
  gridToggleChk.addEventListener('change', (e) => {
    SoundFX.click();
    localStorage.setItem(GRID_VIS_KEY, String(e.target.checked));
    applyAppearanceSettings();
  });
}

// =========================================
// 6. STUDIO NAVIGATION TABS
// =========================================
function switchStudioTab(tabName) {
  SoundFX.click();
  activeTab = tabName;
  studioTabs.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  if (gameStage.style.display === 'flex') {
    exitGame();
  }

  tabPanelLibrary.style.display = tabName === 'library' ? 'block' : 'none';
  tabPanelGenres.style.display = tabName === 'genres' ? 'block' : 'none';
  tabPanelStore.style.display = tabName === 'store' ? 'block' : 'none';
  tabPanelFavorites.style.display = tabName === 'favorites' ? 'block' : 'none';
  tabPanelRecent.style.display = tabName === 'recent' ? 'block' : 'none';
  tabPanelAchievements.style.display = tabName === 'achievements' ? 'block' : 'none';
  tabPanelStats.style.display = tabName === 'stats' ? 'block' : 'none';

  renderAllViews();
}

studioTabs.forEach(btn => {
  btn.addEventListener('mouseenter', () => SoundFX.hover());
  btn.addEventListener('click', () => switchStudioTab(btn.dataset.tab));
});

navRankPill.addEventListener('mouseenter', () => SoundFX.hover());
navRankPill.addEventListener('click', () => switchStudioTab('stats'));

// =========================================
// 7. RANDOM GAME LAUNCHER
// =========================================
function launchRandomGame() {
  if (settingsPopover) settingsPopover.classList.remove('open');
  const unlocked = getUnlockedTiers();
  const unlockedGames = window.ARCADE_GAMES.filter(g => unlocked.has(g._tier || 'starter'));
  const pool = activeCategory === 'All'
    ? unlockedGames
    : unlockedGames.filter(g => getGameCategory(g) === activeCategory);

  if (pool.length === 0) {
    showToast('No unlocked games available to launch.');
    return;
  }

  const candidates = pool.length > 1 && currentGame
    ? pool.filter(g => g !== currentGame)
    : pool;

  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  showToast(`🎲 Launching ${getEffectiveGame(pick).title}`);
  launchGame(pick);
}

// =========================================
// 8. INDEXEDDB & LIVE FOLDER REFRESH
// =========================================
function openFolderDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(FOLDER_DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(FOLDER_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveDirHandle(handle) {
  const db = await openFolderDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(FOLDER_STORE, 'readwrite');
    tx.objectStore(FOLDER_STORE).put(handle, FOLDER_HANDLE_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadDirHandle() {
  try {
    const db = await openFolderDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(FOLDER_STORE, 'readonly');
      const req = tx.objectStore(FOLDER_STORE).get(FOLDER_HANDLE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

let lastFolderSignature = '';

async function collectGamesFromDir(rootHandle, unlockedTiers) {
  const folderFiles = [];
  const rootTier = normalizeFolderTierName(rootHandle.name) || 'starter';

  async function walk(handle, prefix, inheritedTier, depth) {
    for await (const entry of handle.values()) {
      const lowerName = entry.name.toLowerCase();
      if (entry.kind === 'file') {
        if (lowerName === 'manifest.js' || lowerName === 'hub.js') continue;
        if (lowerName.endsWith('.js') || lowerName.endsWith('.js.txt')) {
          if (unlockedTiers.has(inheritedTier)) {
            const file = await entry.getFile();
            folderFiles.push({
              file,
              lastModified: file.lastModified,
              tier: inheritedTier,
              relPath: prefix ? `${prefix}/${entry.name}` : entry.name
            });
          }
        }
      } else if (entry.kind === 'directory' && depth < 2) {
        const dirTier = normalizeFolderTierName(entry.name);
        if (dirTier) {
          if (unlockedTiers.has(dirTier)) {
            await walk(entry, prefix ? `${prefix}/${entry.name}` : entry.name, dirTier, depth + 1);
          }
        } else if (lowerName === 'games') {
          await walk(entry, prefix ? `${prefix}/${entry.name}` : entry.name, 'starter', depth + 1);
        }
      }
    }
  }

  await walk(rootHandle, '', rootTier, 0);
  return folderFiles;
}

async function scanLinkedFolder(dirHandle, notifyUser = false, silentIfUnchanged = false) {
  if (!dirHandle) return false;

  const perm = await dirHandle.queryPermission({ mode: 'read' });
  if (perm !== 'granted') {
    setupTitle.innerHTML = `Reconnect Your <code>${dirHandle.name}/</code> Folder`;
    setupLead.innerHTML = `Your browser pauses folder permissions between sessions for security. Click below once to restore access to <code>${dirHandle.name}/</code>.`;
    setupBtnText.textContent = `Reconnect ${dirHandle.name}/ Folder`;
    setupErrorBox.style.display = 'none';
    setupGate.classList.remove('hidden');
    return false;
  }

  setupGate.classList.add('hidden');
  setupErrorBox.style.display = 'none';

  const unlockedTiers = getUnlockedTiers();
  const folderFiles = await collectGamesFromDir(dirHandle, unlockedTiers);
  folderFiles.sort((a, b) => a.lastModified - b.lastModified);

  const signature = `${[...unlockedTiers].sort().join(',')}|` + folderFiles.map(f => `${f.relPath}:${f.lastModified}:${f.file.size}`).join(';');
  if (silentIfUnchanged && signature === lastFolderSignature) {
    return true;
  }
  const hadPreviousScan = lastFolderSignature !== '';
  lastFolderSignature = signature;

  window.ARCADE_GAMES = window.ARCADE_GAMES.filter(g => !g._folderFile);

  let loadedGamesCount = 0;
  const failedFiles = [];
  const totalFolderFiles = folderFiles.length;
  updateBootLoader(25, totalFolderFiles > 0 ? `Loading games (0 / ${totalFolderFiles})...` : 'Checking games folder...');

  for (let idx = 0; idx < folderFiles.length; idx++) {
    const item = folderFiles[idx];
    const code = await item.file.text();
    const beforeCount = window.ARCADE_GAMES.length;
    const res = executeGameCodeSafely(code, item.relPath);
    const pct = 25 + Math.round(((idx + 1) / Math.max(1, totalFolderFiles)) * 70);
    updateBootLoader(pct, `Loading games (${idx + 1} / ${totalFolderFiles})...`);

    if (res.added > 0) {
      loadedGamesCount += res.added;
      for (let i = beforeCount; i < window.ARCADE_GAMES.length; i++) {
        window.ARCADE_GAMES[i]._folderFile = item.relPath;
        window.ARCADE_GAMES[i]._tier = item.tier;
        window.ARCADE_GAMES[i]._rawCode = code;
      }
    } else {
      failedFiles.push(`${item.relPath} (${res.error})`);
    }
  }

  folderBtnLabel.textContent = `${dirHandle.name}/ (${loadedGamesCount})`;

  const remainingCats = new Set(window.ARCADE_GAMES.map(getGameCategory));
  if (activeCategory !== 'All' && !remainingCats.has(activeCategory)) {
    activeCategory = 'All';
  }

  randomizeLibraryOrder();
  evaluateTrophies(false);
  renderAllViews();

  if (failedFiles.length > 0) {
    showToast(`⚠️ Skipped ${failedFiles[0]}`, 4200);
  } else if (notifyUser || (silentIfUnchanged && hadPreviousScan)) {
    showToast(`✓ Synced ${loadedGamesCount} game${loadedGamesCount === 1 ? '' : 's'} from ${dirHandle.name}/`);
  }
  return true;
}

async function promptLinkGamesFolder(forceNewPicker = false) {
  setupErrorBox.style.display = 'none';

  if (!forceNewPicker && savedDirHandle) {
    try {
      const perm = await savedDirHandle.requestPermission({ mode: 'read' });
      if (perm === 'granted') {
        await scanLinkedFolder(savedDirHandle, true);
        return;
      }
    } catch (err) {
      console.warn('Reconnect failed, falling back to folder picker:', err);
    }
  }

  if (!window.showDirectoryPicker) {
    showSetupError('<strong>Browser Not Supported:</strong> Folder linking requires Chrome, Edge, or Brave. You can still click <em>Skip for now</em> below to drag-and-drop or import <code>.js</code> files directly.');
    return;
  }

  try {
    const handle = await window.showDirectoryPicker({ mode: 'read' });
    savedDirHandle = handle;
    await saveDirHandle(handle);
    await scanLinkedFolder(handle, true);
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    showSetupError(
      `<strong>Could not open folder (${err?.name || 'Error'}):</strong> Make sure you extracted <code>NexusArcade-v18.6.zip</code> to a normal folder first (do not open <code>index.html</code> from inside a <code>.zip</code> archive).`
    );
  }
}

// =========================================
// 9. DRAG & DROP / MANUAL IMPORT SUPPORT
// =========================================
function loadSavedImportedGames() {
  try {
    const saved = JSON.parse(localStorage.getItem(IMPORTED_GAMES_KEY) || '[]');
    saved.forEach(entry => {
      const beforeCount = window.ARCADE_GAMES.length;
      const res = executeGameCodeSafely(entry.code, entry.name);
      if (res.added > 0) {
        for (let i = beforeCount; i < window.ARCADE_GAMES.length; i++) {
          window.ARCADE_GAMES[i]._importedFile = entry.name;
          window.ARCADE_GAMES[i]._rawCode = entry.code;
        }
      }
    });
  } catch (err) {
    console.error('Failed to load imported games:', err);
  }
}

async function handleJsFiles(fileList) {
  const files = Array.from(fileList).filter(f => f.name.endsWith('.js'));
  if (files.length === 0) return;

  setupGate.classList.add('hidden');
  const saved = JSON.parse(localStorage.getItem(IMPORTED_GAMES_KEY) || '[]');

  for (const file of files) {
    const code = await file.text();

    const existingIdx = saved.findIndex(item => item.name === file.name);
    if (existingIdx !== -1) {
      saved.splice(existingIdx, 1);
      window.ARCADE_GAMES = window.ARCADE_GAMES.filter(g => g._importedFile !== file.name);
    }

    const beforeCount = window.ARCADE_GAMES.length;
    const res = executeGameCodeSafely(code, file.name);

    if (res.added > 0) {
      for (let i = beforeCount; i < window.ARCADE_GAMES.length; i++) {
        window.ARCADE_GAMES[i]._importedFile = file.name;
        window.ARCADE_GAMES[i]._rawCode = code;
      }
      saved.push({ name: file.name, code });
      SoundFX.click();
      showToast(`✓ Added ${file.name} to library`);
    } else {
      alert(`"${file.name}" did not register a game. Make sure it uses window.ARCADE_GAMES.push({ ... }).`);
    }
  }

  localStorage.setItem(IMPORTED_GAMES_KEY, JSON.stringify(saved));
  randomizeLibraryOrder();
  evaluateTrophies(true);
  renderAllViews();
}

function removeImportedGame(fileName, e) {
  e.stopPropagation();
  SoundFX.click();
  const saved = JSON.parse(localStorage.getItem(IMPORTED_GAMES_KEY) || '[]')
    .filter(item => item.name !== fileName);
  localStorage.setItem(IMPORTED_GAMES_KEY, JSON.stringify(saved));
  window.ARCADE_GAMES = window.ARCADE_GAMES.filter(g => g._importedFile !== fileName);

  const remainingCats = new Set(window.ARCADE_GAMES.map(getGameCategory));
  if (activeCategory !== 'All' && !remainingCats.has(activeCategory)) {
    activeCategory = 'All';
  }

  renderAllViews();
}

// =========================================
// 10. CARD BUILDER, SMART SORT & ALL STUDIO VIEWS
// =========================================
function createGameCardElement(game) {
  const eff = getEffectiveGame(game);
  const categoryName = getGameCategory(game);
  const fav = isFavorite(game);

  const card = document.createElement('div');
  card.className = 'game-card';
  card.onmouseenter = () => SoundFX.hover();
  card.onclick = () => launchGame(game);

  const { bestScore, playtimeFormatted } = getGameStats(game);
  const scoreBadgeHTML = bestScore !== null
    ? `<div class="card-score-pill">🏆 ${bestScore.toLocaleString()}</div>`
    : '';
  const timeBadgeHTML = playtimeFormatted
    ? `<div class="card-time-pill">⏱ ${playtimeFormatted}</div>`
    : '';

  const removeButtonHTML = game._importedFile
    ? `<button class="card-mini-btn danger" data-action="remove" title="Remove ${game._importedFile}">✕</button>`
    : '';

  const hasPic = isPictureIcon(eff.icon);
  card.innerHTML = `
    <div class="card-cover ${hasPic ? 'has-picture' : ''}" style="background: ${eff.bannerGradient || 'linear-gradient(135deg, #4f46e5, #7c3aed)'}">
      <span class="card-tag">${categoryName}</span>
      <div class="card-top-actions">
        <button class="card-mini-btn ${fav ? 'fav-active' : ''}" data-action="fav" title="${fav ? 'Unpin Favorite' : 'Pin to Favorites'}">${fav ? '★' : '☆'}</button>
        <button class="card-mini-btn" data-action="info" title="Controls & Details">ⓘ</button>
        ${removeButtonHTML}
      </div>
      <div class="card-badges-row">
        ${scoreBadgeHTML}
        ${timeBadgeHTML}
      </div>
      <div class="card-icon ${hasPic ? 'has-picture' : ''}">${renderIconMarkup(eff.icon, 'card')}</div>
      <div class="card-launch-dot">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="6 4 20 12 6 20 6 4"></polygon>
        </svg>
      </div>
    </div>
    <div class="card-content">
      <div class="card-title">${eff.title}${game._tier ? `<span class="tier-badge-tag ${game._tier}">${game._tier}</span>` : ''}</div>
      <div class="card-desc">${eff.description}</div>
    </div>
  `;

  card.querySelector('[data-action="fav"]').onclick = (e) => toggleFavorite(game, e);
  card.querySelector('[data-action="info"]').onclick = (e) => openInfoModal(game, e);

  if (game._importedFile) {
    card.querySelector('[data-action="remove"]').onclick = (e) => removeImportedGame(game._importedFile, e);
  }

  return card;
}

function renderHero() {
  if (window.ARCADE_GAMES.length === 0) {
    heroBanner.style.display = 'none';
    return;
  }

  const unlocked = getUnlockedTiers();
  const spotlightPool = window.ARCADE_GAMES.filter(g => unlocked.has(g._tier || 'starter'));
  const pool = spotlightPool.length > 0 ? spotlightPool : window.ARCADE_GAMES;
  const rawFeatured = pool[0];
  const featured = getEffectiveGame(rawFeatured);
  const catLabel = getGameCategory(rawFeatured);
  const { bestScore, playtimeFormatted } = getGameStats(rawFeatured);
  const hasPic = isPictureIcon(featured.icon);

  heroBanner.style.display = 'flex';
  heroBanner.innerHTML = `
    <div class="hero-info">
      <div class="hero-eyebrow">
        <span>✦ Spotlight • ${catLabel}</span>
        ${bestScore !== null ? `<span>• 🏆 ${bestScore.toLocaleString()}</span>` : ''}
        ${playtimeFormatted ? `<span>• ⏱ ${playtimeFormatted}</span>` : ''}
      </div>
      <h1 class="hero-title">${featured.title}</h1>
      <p class="hero-desc">${featured.description}</p>
      <div class="hero-actions">
        <button class="hero-cta" id="hero-play-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          Play Now
        </button>
        <button class="hero-secondary-btn" id="hero-info-btn">
          ⓘ Controls
        </button>
      </div>
    </div>
    <div class="hero-emblem ${hasPic ? 'has-picture' : ''}" style="background: ${featured.bannerGradient || 'linear-gradient(135deg, #4f46e5, #7c3aed)'}">
      ${renderIconMarkup(featured.icon, 'hero')}
    </div>
  `;

  document.getElementById('hero-play-btn').onclick = () => launchGame(rawFeatured);
  document.getElementById('hero-info-btn').onclick = (e) => openInfoModal(rawFeatured, e);
}

function renderQuickShelves() {
  quickShelvesArea.innerHTML = '';
  if (searchQuery || activeCategory !== 'All') return;

  const favGames = window.ARCADE_GAMES.filter(isFavorite);
  if (favGames.length > 0) {
    const shelf = document.createElement('div');
    shelf.className = 'category-shelf';
    shelf.innerHTML = `
      <div class="category-header">
        <h3 class="category-title">★ Pinned Favorites</h3>
        <span class="category-badge">${favGames.length}</span>
      </div>
      <div class="games-grid"></div>
    `;
    const grid = shelf.querySelector('.games-grid');
    favGames.forEach(g => grid.appendChild(createGameCardElement(g)));
    quickShelvesArea.appendChild(shelf);
  }

  const recentKeys = getRecentList().map(r => r.key).slice(0, 4);
  const recentGames = recentKeys
    .map(k => window.ARCADE_GAMES.find(g => getGameKey(g) === k))
    .filter(Boolean);

  if (recentGames.length > 0) {
    const shelf = document.createElement('div');
    shelf.className = 'category-shelf';
    shelf.innerHTML = `
      <div class="category-header">
        <h3 class="category-title">◷ Continue Playing</h3>
        <span class="category-badge">${recentGames.length}</span>
      </div>
      <div class="games-grid"></div>
    `;
    const grid = shelf.querySelector('.games-grid');
    recentGames.forEach(g => grid.appendChild(createGameCardElement(g)));
    quickShelvesArea.appendChild(shelf);
  }
}

function renderFilters() {
  const categories = ['All', ...new Set(window.ARCADE_GAMES.map(getGameCategory))];
  filterPills.innerHTML = '';

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `pill ${cat === activeCategory ? 'active' : ''}`;
    btn.textContent = cat;
    btn.onmouseenter = () => SoundFX.hover();
    btn.onclick = () => {
      SoundFX.click();
      activeCategory = cat;
      renderFilters();
      renderHub();
    };
    filterPills.appendChild(btn);
  });
}

function applySmartSort(list) {
  const copy = [...list];
  const recentOrder = new Map(getRecentList().map((r, idx) => [r.key, idx]));

  if (sortMode === 'most-played') {
    copy.sort((a, b) => getGameStats(b).totalPlaytimeSec - getGameStats(a).totalPlaytimeSec);
  } else if (sortMode === 'recent') {
    copy.sort((a, b) => {
      const ia = recentOrder.has(getGameKey(a)) ? recentOrder.get(getGameKey(a)) : 9999;
      const ib = recentOrder.has(getGameKey(b)) ? recentOrder.get(getGameKey(b)) : 9999;
      return ia - ib;
    });
  } else if (sortMode === 'high-score') {
    copy.sort((a, b) => (getGameStats(b).bestScore || 0) - (getGameStats(a).bestScore || 0));
  } else if (sortMode === 'unplayed') {
    copy.sort((a, b) => getGameStats(a).totalPlaytimeSec - getGameStats(b).totalPlaytimeSec);
  } else if (sortMode === 'az') {
    copy.sort((a, b) => getEffectiveGame(a).title.localeCompare(getEffectiveGame(b).title));
  } else if (sortMode === 'za') {
    copy.sort((a, b) => getEffectiveGame(b).title.localeCompare(getEffectiveGame(a).title));
  }
  return copy;
}


function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomizeLibraryOrder() {
  window.ARCADE_GAMES = shuffleArray(window.ARCADE_GAMES);
  window.GAMES = window.ARCADE_GAMES;
  window.NEXUS_GAMES = window.ARCADE_GAMES;
}

let activeTierFilter = 'all';

const shuffleLibraryBtn = document.getElementById('shuffle-library-btn');
if (shuffleLibraryBtn) {
  shuffleLibraryBtn.addEventListener('click', () => {
    SoundFX.click();
    randomizeLibraryOrder();
    renderAllViews();
    showToast('🔀 Library order shuffled!');
  });
}

document.querySelectorAll('[data-tier-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    SoundFX.click();
    activeTierFilter = btn.dataset.tierFilter;
    document.querySelectorAll('[data-tier-filter]').forEach(b => {
      b.classList.toggle('active', b.dataset.tierFilter === activeTierFilter);
    });
    renderTierLibrary();
  });
});

function renderTierLibrary() {
  const _unlockedCount = window.ARCADE_GAMES.filter(g => getUnlockedTiers().has(g._tier || 'starter')).length;
  gameCount.textContent = `${_unlockedCount}`;
  if (genreGameCount) genreGameCount.textContent = `${window.ARCADE_GAMES.filter(g => getUnlockedTiers().has(g._tier || 'starter')).length}`;
  if (!tierShelvesWrapper) return;
  tierShelvesWrapper.innerHTML = '';

  if (window.ARCADE_GAMES.length === 0) {
    tierShelvesWrapper.innerHTML = `
      <div class="empty-library-box">
        <h3>No Games Loaded Yet</h3>
        <p>${window.location.protocol.startsWith('http') ? 'Upload <code>.js</code> game files to your GitHub <code>games/</code> folders or drag and drop <code>.js</code> files onto this window.' : 'Click <strong>Link games/</strong> in the top bar to connect your <code>games</code> folder, or drag and drop <code>.js</code> files onto this window.'}</p>
        <button class="import-btn" id="empty-link-btn" style="margin-top:12px;">${window.location.protocol.startsWith('http') ? '↻ Sync Games' : '📁 Link games/ Folder'}</button>
      </div>
    `;
    document.getElementById('empty-link-btn').onclick = () => window.location.protocol.startsWith('http') ? loadGamesFromWebManifest() : promptLinkGamesFolder(false);
    return;
  }

  const unlocked = getUnlockedTiers();

  // Filter all unlocked games into 1 single unified grid
  const visibleGames = window.ARCADE_GAMES.filter(game => {
    const gTier = game._tier || 'starter';
    if (!unlocked.has(gTier)) return false;
    if (activeTierFilter !== 'all' && gTier !== activeTierFilter) return false;
    if (!searchQuery) return true;
    const eff = getEffectiveGame(game);
    const cat = getGameCategory(game);
    return (
      eff.title.toLowerCase().includes(searchQuery) ||
      eff.description.toLowerCase().includes(searchQuery) ||
      cat.toLowerCase().includes(searchQuery) ||
      gTier.toLowerCase().includes(searchQuery)
    );
  });

  if (visibleGames.length === 0) {
    tierShelvesWrapper.innerHTML = `
      <div class="empty-library-box">
        <h3>No Games in This Filter</h3>
        <p>${searchQuery ? `No titles matched <strong>"${searchQuery}"</strong>.` : 'No unlocked games found in this tier yet.'}</p>
        <button class="icon-pill-btn" id="reset-tier-search-btn" style="margin-top:10px;">Show All Games</button>
      </div>
    `;
    document.getElementById('reset-tier-search-btn').onclick = () => {
      searchQuery = '';
      searchInput.value = '';
      searchClearBtn.style.display = 'none';
      searchKbd.style.display = 'inline-block';
      activeTierFilter = 'all';
      document.querySelectorAll('[data-tier-filter]').forEach(b => {
        b.classList.toggle('active', b.dataset.tierFilter === 'all');
      });
      renderQuickShelves();
      renderTierLibrary();
      renderHub();
    };
  } else {
    const grid = document.createElement('div');
    grid.className = 'games-grid';
    visibleGames.forEach(game => grid.appendChild(createGameCardElement(game)));
    tierShelvesWrapper.appendChild(grid);
  }

  // Show locked tier upgrade banners neatly below the 1-list grid
  const lockedTiers = [
    {
      key: 'intermediate',
      title: '🟡 Intermediate Pack',
      desc: `40 Thai Baht, 2 Brownies, or 2 Tipcos for 10 days (2 weeks)! Player ID: <code>${getOrCreatePlayerId()}</code>.`
    },
    {
      key: 'advanced',
      title: '🔴 Advanced Pack — Coming Soon',
      desc: 'High-tier games are coming soon! Check pricing & pass details below.'
    }
  ].filter(t => !unlocked.has(t.key));

  if (lockedTiers.length > 0 && !searchQuery) {
    const lockedWrap = document.createElement('div');
    lockedWrap.className = 'locked-packs-row';
    lockedTiers.forEach(t => {
      const card = document.createElement('div');
      card.className = 'locked-tier-promo-card';
      card.innerHTML = `
        <div>
          <h4>🔒 ${t.title}</h4>
          <p>${t.desc}</p>
        </div>
        <div style="display:flex; gap:8px; flex-shrink:0; flex-wrap:wrap;">
          <button type="button" class="icon-pill-btn" data-see-pricing="1">💰 See Pricing</button>
          <button type="button" class="upgrade-ad-btn" data-go-store="1">Upgrade →</button>
        </div>
      `;
      lockedWrap.appendChild(card);
    });
    tierShelvesWrapper.appendChild(lockedWrap);
  }
}

function renderStoreTab() {
  if (!tabPanelStore) return;
  const unlocked = getUnlockedTiers();
  const pid = getOrCreatePlayerId();
  const midRem = formatRemainingTierTime('intermediate');
  const advRem = formatRemainingTierTime('advanced');

  const packs = [
    {
      key: 'starter',
      icon: '🟢',
      status: 'Free',
      title: 'Starter Pack',
      desc: 'Core games in startergames/ — unlocked for everyone.',
      featured: false,
      hasPricing: false
    },
    {
      key: 'intermediate',
      icon: '🟡',
      status: unlocked.has('intermediate') ? `⏳ Active • ${midRem || 'Unlocked'}` : '🔒 10-Day Pass',
      title: 'Intermediate Pass',
      desc: 'Unlocks all games inside intermediategames/ for 10 days (2 weeks). Contact Rote and Liban to get your code!',
      featured: true,
      hasPricing: true
    },
    {
      key: 'advanced',
      icon: '🔴',
      status: unlocked.has('advanced') ? `⏳ Active • ${advRem || 'Unlocked'}` : '🚀 Coming Soon',
      title: 'Advanced & All-Access',
      desc: 'Advanced games are Coming Soon! Click See Pricing to check current pass rates and upcoming tier details.',
      featured: false,
      hasPricing: true
    }
  ];

  tabPanelStore.innerHTML = `
    <div class="studio-view-header" style="display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:12px;">
      <div>
        <h2>🛒 Tier Store &amp; 10-Day Passes</h2>
        <p><strong>To upgrade, contact Rote and Liban</strong> with your <strong>Player ID</strong> below to receive your 10-day unlock code.</p>
      </div>
      <button type="button" class="setup-primary-btn" data-see-pricing="1" style="width:auto; padding:10px 18px;">
        💰 See Pricing
      </button>
    </div>

    <div class="sleek-unlock-bar">
      <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
        <div>
          <span style="font-size:0.68rem; text-transform:uppercase; letter-spacing:0.8px; color:var(--text-3); font-weight:700; display:block;">Your Player ID</span>
          <strong style="font-family:monospace; font-size:1.2rem; color:var(--cyan); letter-spacing:1.5px;">${pid}</strong>
        </div>
        <button type="button" class="icon-pill-btn" id="store-copy-req-btn">Copy ID</button>
        ${unlocked.size > 1 ? `<button type="button" class="dev-relock-btn" id="store-relock-btn" title="Reset unlocked tiers back to Starter only">🔒 Re-Lock Tiers</button>` : ''}
      </div>

      <div class="sleek-key-form">
        <input type="text" id="store-key-input" placeholder="Enter code (e.g. MID-10D-839204)..." />
        <button type="button" class="import-btn" id="store-activate-btn" style="padding:10px 20px; border-radius:11px;">Unlock</button>
      </div>
    </div>

    <div class="sleek-store-grid">
      ${packs.map(p => {
        const isOwned = unlocked.has(p.key);
        return `
          <div class="sleek-tier-card ${p.featured ? 'featured-tier' : ''} ${isOwned ? 'owned-tier' : ''}">
            <div>
              <div class="sleek-tier-top">
                <span style="font-size:1.75rem;">${p.icon}</span>
                <span class="sleek-tier-status">${p.status}</span>
              </div>
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${p.hasPricing ? `<button type="button" class="icon-pill-btn" data-see-pricing="1" style="width:100%; justify-content:center; padding:9px; border-color:var(--border-2);">💰 See Pricing</button>` : ''}
              <button type="button" class="${isOwned ? 'icon-pill-btn' : 'setup-primary-btn'}" data-store-pack="${p.key}" style="width:100%; justify-content:center; padding:11px;">
                ${isOwned ? 'Play Games →' : (p.key === 'advanced' ? 'Coming Soon • Copy ID' : 'Copy ID for Rote & Liban')}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const copyPid = () => {
    SoundFX.click();
    navigator.clipboard.writeText(pid).catch(() => {});
    showToast(`Copied Player ID ${pid} — send it to Rote and Liban!`);
  };

  const relockBtn = document.getElementById('store-relock-btn');
  if (relockBtn) {
    let confirmPending = false;
    let confirmTimer = null;

    relockBtn.onclick = async () => {
      SoundFX.click();
      if (!confirmPending) {
        confirmPending = true;
        relockBtn.textContent = '⚠️ Click again to confirm';
        relockBtn.style.background = 'rgba(244, 63, 94, 0.32)';
        clearTimeout(confirmTimer);
        confirmTimer = setTimeout(() => {
          confirmPending = false;
          relockBtn.textContent = '🔒 Re-Lock Tiers';
          relockBtn.style.background = '';
        }, 4000);
        return;
      }

      clearTimeout(confirmTimer);
      localStorage.removeItem(UNLOCKED_TIERS_KEY);
      localStorage.removeItem(TIER_EXPIRY_KEY);
      activeTierFilter = 'all';
      document.querySelectorAll('[data-tier-filter]').forEach(b => {
        b.classList.toggle('active', b.dataset.tierFilter === 'all');
      });
      if (savedDirHandle) {
        await scanLinkedFolder(savedDirHandle, false);
      } else if (window.location.protocol.startsWith('http')) {
        await loadGamesFromWebManifest();
      } else {
        renderAllViews();
      }
      renderStoreTab();
      showToast('🔒 Tiers re-locked to Starter only');
    };
  }

  const copyReqBtn = document.getElementById('store-copy-req-btn');
  if (copyReqBtn) {
    copyReqBtn.onclick = () => {
      copyPid();
      copyReqBtn.textContent = '✓ Copied';
      setTimeout(() => (copyReqBtn.textContent = 'Copy ID'), 1500);
    };
  }

  tabPanelStore.querySelectorAll('[data-store-pack]').forEach(btn => {
    btn.onclick = () => {
      const packKey = btn.dataset.storePack;
      if (unlocked.has(packKey)) {
        switchStudioTab('library');
      } else {
        copyPid();
      }
    };
  });

  const storeActBtn = document.getElementById('store-activate-btn');
  const storeInput = document.getElementById('store-key-input');
  if (storeActBtn && storeInput) {
    storeActBtn.onclick = async () => {
      SoundFX.click();
      const res = await verifyPlayerUnlockCode(storeInput.value);
      showToast(res.msg, 3000);
      if (res.ok) {
        storeInput.value = '';
        renderStoreTab();
      }
    };
    storeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') storeActBtn.click();
    });
  }
}

function renderHub() {
  const _unlockedCount = window.ARCADE_GAMES.filter(g => getUnlockedTiers().has(g._tier || 'starter')).length;
  gameCount.textContent = `${_unlockedCount}`;
  if (genreGameCount) genreGameCount.textContent = `${window.ARCADE_GAMES.filter(g => getUnlockedTiers().has(g._tier || 'starter')).length}`;
  categoriesWrapper.innerHTML = '';

  if (window.ARCADE_GAMES.length === 0) {
    categoriesWrapper.innerHTML = `
      <div class="empty-library-box">
        <h3>No Games Loaded Yet</h3>
        <p>Click <strong>Link games/</strong> in the top bar to connect your <code>games</code> folder, or drag and drop any <code>.js</code> game file straight onto this window.</p>
        <button class="import-btn" id="empty-link-btn">📁 Link games/ Folder</button>
      </div>
    `;
    document.getElementById('empty-link-btn').onclick = () => promptLinkGamesFolder(false);
    return;
  }

  const unlocked = getUnlockedTiers();
  const filtered = window.ARCADE_GAMES.filter(game => {
    if (!unlocked.has(game._tier || 'starter')) return false;
    const cat = getGameCategory(game);
    return activeCategory === 'All' || cat === activeCategory;
  });

  if (filtered.length === 0) {
    categoriesWrapper.innerHTML = `
      <div class="empty-library-box">
        <h3>No Matching Games</h3>
        <p>No titles matched <strong>"${searchQuery}"</strong> in <strong>${activeCategory}</strong>.</p>
        <button class="icon-pill-btn" id="reset-search-filter-btn">Reset Search &amp; Filters</button>
      </div>
    `;
    document.getElementById('reset-search-filter-btn').onclick = () => {
      searchQuery = '';
      searchInput.value = '';
      searchClearBtn.style.display = 'none';
      searchKbd.style.display = 'inline-block';
      activeCategory = 'All';
      renderFilters();
      renderQuickShelves();
      renderHub();
    };
    return;
  }

  if (sortMode !== 'category') {
    const sorted = applySmartSort(filtered);
    const sortLabels = {
      'most-played': 'Most Played',
      'recent': 'Recently Played',
      'high-score': 'Highest Score',
      'unplayed': 'Unplayed First',
      'az': 'Title (A – Z)',
      'za': 'Title (Z – A)'
    };
    const shelf = document.createElement('div');
    shelf.className = 'category-shelf';
    shelf.innerHTML = `
      <div class="category-header">
        <h3 class="category-title">Sorted by ${sortLabels[sortMode] || 'Custom'}</h3>
        <span class="category-badge">${sorted.length}</span>
      </div>
      <div class="games-grid"></div>
    `;
    const grid = shelf.querySelector('.games-grid');
    sorted.forEach(game => grid.appendChild(createGameCardElement(game)));
    categoriesWrapper.appendChild(shelf);
    return;
  }

  const grouped = {};
  filtered.forEach(game => {
    const cat = getGameCategory(game);
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(game);
  });

  Object.entries(grouped).forEach(([categoryName, gamesInCat]) => {
    const shelf = document.createElement('div');
    shelf.className = 'category-shelf';

    shelf.innerHTML = `
      <div class="category-header">
        <h3 class="category-title">${categoryName}</h3>
        <span class="category-badge">${gamesInCat.length}</span>
      </div>
      <div class="games-grid"></div>
    `;

    const grid = shelf.querySelector('.games-grid');
    gamesInCat.forEach(game => grid.appendChild(createGameCardElement(game)));
    categoriesWrapper.appendChild(shelf);
  });
}

function renderFavoritesTab() {
  const favGames = window.ARCADE_GAMES.filter(isFavorite);
  favTabCount.textContent = `${favGames.length}`;

  tabPanelFavorites.innerHTML = `
    <div class="inline-promo-strip">
      <div class="inline-promo-left">
        <span class="upgrade-ad-tag">UPGRADE</span>
        <span>Want more favorite-worthy games? Contact <strong>Rote and Liban</strong> to unlock Intermediate &amp; Advanced packs!</span>
      </div>
      <button type="button" class="upgrade-ad-btn" data-go-store="1">Upgrade →</button>
    </div>
    <div class="studio-view-header">
      <h2>★ Pinned Favorites (${favGames.length})</h2>
      <p>Your hand-picked collection. Click the star icon on any game card to pin or unpin it.</p>
    </div>
  `;

  if (favGames.length === 0) {
    tabPanelFavorites.innerHTML += `
      <div class="empty-library-box">
        <h3>No Favorites Pinned Yet</h3>
        <p>Click the <strong>☆</strong> star button on any game card in your Library to build your personal favorites shelf.</p>
      </div>
    `;
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'games-grid';
  favGames.forEach(g => grid.appendChild(createGameCardElement(g)));
  tabPanelFavorites.appendChild(grid);
}

function renderRecentTab() {
  const recentEntries = getRecentList();
  const recentGames = recentEntries
    .map(r => window.ARCADE_GAMES.find(g => getGameKey(g) === r.key))
    .filter(Boolean);

  tabPanelRecent.innerHTML = `
    <div class="inline-promo-strip">
      <div class="inline-promo-left">
        <span class="upgrade-ad-tag">UNLOCK MORE</span>
        <span>Ready for the next challenge? Contact <strong>Rote and Liban</strong> for Intermediate &amp; Advanced access!</span>
      </div>
      <button type="button" class="upgrade-ad-btn" data-go-store="1">View Store →</button>
    </div>
    <div class="studio-view-header">
      <h2>◷ Recently Played (${recentGames.length})</h2>
      <p>Jump straight back into your latest sessions.</p>
    </div>
  `;

  if (recentGames.length === 0) {
    tabPanelRecent.innerHTML += `
      <div class="empty-library-box">
        <h3>No Recent Sessions</h3>
        <p>Launch any game from your Library and it will automatically appear here for quick access.</p>
      </div>
    `;
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'games-grid';
  recentGames.forEach(g => grid.appendChild(createGameCardElement(g)));
  tabPanelRecent.appendChild(grid);
}

function renderAchievementsTab() {
  const { trophies, unlockedMap, progress } = evaluateTrophies(false);
  const unlockedCount = trophies.filter(t => t.unlocked || unlockedMap[t.id]).length;

  tabPanelAchievements.innerHTML = `
    <div class="inline-promo-strip">
      <div class="inline-promo-left">
        <span class="upgrade-ad-tag">PRO TIERS</span>
        <span>Unlock all game tiers — contact <strong>Rote and Liban</strong> with your Player ID in the Store tab!</span>
      </div>
      <button type="button" class="upgrade-ad-btn" data-go-store="1">Upgrade Now →</button>
    </div>
    <div class="studio-view-header">
      <h2>🏆 Studio Trophies (${unlockedCount} / ${trophies.length} Unlocked)</h2>
      <p>Milestones tracked automatically from your playtime (${progress.totalXP.toLocaleString()} EXP · ${progress.rankTitle}), high scores, and library.</p>
    </div>
    <div class="trophy-grid">
      ${trophies.map(t => {
        const isDone = t.unlocked || Boolean(unlockedMap[t.id]);
        return `
          <div class="trophy-card ${isDone ? 'unlocked' : ''}">
            <div class="trophy-badge">${isDone ? t.icon : '🔒'}</div>
            <div>
              <strong>${t.title}</strong>
              <span>${t.desc}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderStatsTab() {
  const totalGames = window.ARCADE_GAMES.length;
  const progress = computePlayerProgress();
  let totalScoreSum = 0;
  const genreCounts = {};

  window.ARCADE_GAMES.forEach(g => {
    const s = getGameStats(g);
    if (s.bestScore) totalScoreSum += s.bestScore;
    const cat = getGameCategory(g);
    genreCounts[cat] = (genreCounts[cat] || 0) + 1;
  });

  const sortedGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);

  tabPanelStats.innerHTML = `
    <div class="inline-promo-strip">
      <div class="inline-promo-left">
        <span class="upgrade-ad-tag">EXPAND LIBRARY</span>
        <span>Boost your stats with Intermediate &amp; Advanced games — contact <strong>Rote and Liban</strong> to upgrade!</span>
      </div>
      <button type="button" class="upgrade-ad-btn" data-go-store="1">Go to Store →</button>
    </div>
    <div class="studio-view-header">
      <h2>📊 Player Rank &amp; Studio Telemetry</h2>
      <p>Earn 10 EXP per second of active playtime across every game in your library.</p>
    </div>

    <div class="rank-banner-card">
      <div class="rank-banner-left">
        <div class="rank-emblem">LV.${progress.level}</div>
        <div>
          <div style="font-size:0.74rem; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; color:var(--cyan);">Current Hub Rank</div>
          <h3 style="font-size:1.35rem; font-weight:800;">${progress.rankTitle}</h3>
          <p style="font-size:0.82rem; color:var(--text-2);">${progress.totalXP.toLocaleString()} / ${progress.nextLevelXP.toLocaleString()} EXP to Level ${progress.level + 1}</p>
        </div>
      </div>
      <div class="rank-banner-progress">
        <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--text-2); margin-bottom:6px; font-weight:700;">
          <span>Level Progress</span>
          <span>${Math.round(progress.progressPct)}%</span>
        </div>
        <div class="rank-bar-track" style="height:10px;">
          <div class="rank-bar-fill" style="width:${progress.progressPct.toFixed(1)}%"></div>
        </div>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <span>Total Playtime</span>
        <strong>${formatDuration(progress.totalPlaySec) || '0s'}</strong>
      </div>
      <div class="kpi-card">
        <span>Player EXP</span>
        <strong>${progress.totalXP.toLocaleString()}</strong>
      </div>
      <div class="kpi-card">
        <span>Installed Titles</span>
        <strong>${totalGames}</strong>
      </div>
      <div class="kpi-card">
        <span>Combined High Scores</span>
        <strong>${totalScoreSum.toLocaleString()}</strong>
      </div>
    </div>

    <div class="studio-view-header" style="margin-bottom:14px;">
      <h2 style="font-size:1.1rem;">Genre Breakdown</h2>
    </div>
    <div class="genre-breakdown-list">
      ${sortedGenres.length === 0
        ? '<p style="color:var(--text-3); font-size:0.85rem;">No games loaded yet.</p>'
        : sortedGenres.map(([cat, count]) => {
            const pct = Math.round((count / totalGames) * 100);
            return `
              <div class="genre-bar-row">
                <div class="genre-bar-meta">
                  <span>${cat}</span>
                  <span>${count} title${count === 1 ? '' : 's'} (${pct}%)</span>
                </div>
                <div class="genre-bar-track">
                  <div class="genre-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          }).join('')
      }
    </div>
  `;
}

function renderAllViews() {
  updatePlayerRankUI();
  favTabCount.textContent = `${window.ARCADE_GAMES.filter(isFavorite).length}`;
  renderHero();
  renderQuickShelves();
  renderTierLibrary();
  renderFilters();
  renderHub();
  if (activeTab === 'store') renderStoreTab();
  if (activeTab === 'favorites') renderFavoritesTab();
  if (activeTab === 'recent') renderRecentTab();
  if (activeTab === 'achievements') renderAchievementsTab();
  if (activeTab === 'stats') renderStatsTab();
}

// =========================================
// 11. THEATER STAGE LAUNCH / EXIT & SESSION TIMER
// =========================================
function updateStageFavButton() {
  if (!currentGame) return;
  const fav = isFavorite(currentGame);
  stageFavBtn.textContent = fav ? '★ Favorited' : '☆ Favorite';
  stageFavBtn.style.borderColor = fav ? '#fbbf24' : '';
  stageFavBtn.style.color = fav ? '#fbbf24' : '';
}

function startSessionTimer() {
  stopSessionTimer();
  sessionSeconds = 0;
  stageSessionTimer.textContent = '00:00';
  sessionInterval = setInterval(() => {
    if (document.hidden) return;
    sessionSeconds++;
    stageSessionTimer.textContent = formatClock(sessionSeconds);

    // If the active game doesn't write its own `<id>_playtime`, accumulate fallback hub playtime
    if (currentGame && currentGame.id) {
      const gameKey = `${currentGame.id}_playtime`;
      if (localStorage.getItem(gameKey) === null) {
        const prev = Number(localStorage.getItem(HUB_PLAYTIME_KEY)) || 0;
        localStorage.setItem(HUB_PLAYTIME_KEY, String(prev + 1));
      }
    }
    updatePlayerRankUI();
  }, 1000);
}

function stopSessionTimer() {
  if (sessionInterval) {
    clearInterval(sessionInterval);
    sessionInterval = null;
  }
}

function runCurrentCleanup() {
  if (typeof currentCleanup === 'function') {
    try { currentCleanup(); } catch (e) { console.warn('Cleanup error:', e); }
  } else if (currentCleanup && typeof currentCleanup === 'object') {
    const fn = currentCleanup.destroy || currentCleanup.cleanup || currentCleanup.stop || currentCleanup.unmount;
    if (typeof fn === 'function') {
      try { fn.call(currentCleanup); } catch (e) { console.warn('Object cleanup error:', e); }
    }
  }
  currentCleanup = null;
  purgeTrackedGameResources();
}

function launchGame(game) {
  runCurrentCleanup();
  normalizeRegisteredGame(game);
  const device = updateDeviceMode();

  SoundFX.launch();
  currentGame = game;
  recordRecentlyPlayed(game);
  evaluateTrophies(true);

  const eff = getEffectiveGame(game);
  hubView.style.display = 'none';
  gameStage.style.display = 'flex';
  activeGameTitle.textContent = eff.title;
  const mobileTitleEl = document.getElementById('mobile-active-game-title');
  if (mobileTitleEl) mobileTitleEl.textContent = eff.title;
  stageCategory.textContent = getGameCategory(game);
  updateStageFavButton();
  gameContainer.innerHTML = '';

  if (device.isMobile) {
    document.body.classList.add('game-overlay-active');
    gameContainer.style.width = '100vw';
    gameContainer.style.height = '100dvh';
  } else {
    document.body.classList.remove('game-overlay-active');
    gameContainer.style.width = '';
    gameContainer.style.height = '';
  }

  // Force layout reflow so container.clientWidth and container.clientHeight are accurate before game.start()
  void gameContainer.offsetHeight;

  startSessionTimer();
  isTrackingGameResources = true;
  currentCleanup = game.start(gameContainer);

  // Fire resize pulses right after mount so canvas dimensions lock in accurately
  [0, 50, 150].forEach(delay => {
    setTimeout(() => window.dispatchEvent(new Event('resize')), delay);
  });
}

function restartGame() {
  if (currentGame) {
    launchGame(currentGame);
  }
}

function toggleFullscreen() {
  SoundFX.click();
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    stageShell.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

function exitGame() {
  SoundFX.close();
  stopSessionTimer();
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
  runCurrentCleanup();
  currentGame = null;
  document.body.classList.remove('game-overlay-active');
  gameContainer.innerHTML = '';
  gameContainer.style.width = '';
  gameContainer.style.height = '';
  gameStage.style.display = 'none';
  hubView.style.display = 'block';
  updateDeviceMode();

  evaluateTrophies(true);
  renderAllViews();
}

// Event Listeners
if (sfxStateLabel) sfxStateLabel.textContent = SoundFX.isMuted() ? 'OFF' : 'ON';

sfxToggleBtn.addEventListener('click', () => {
  const muted = SoundFX.toggleMute();
  if (sfxStateLabel) sfxStateLabel.textContent = muted ? 'OFF' : 'ON';
  showToast(muted ? '🔇 Sound effects muted' : '🔊 Sound effects enabled');
});

sortSelect.addEventListener('change', (e) => {
  SoundFX.click();
  sortMode = e.target.value;
  renderHub();
});

setupLinkBtn.addEventListener('click', () => {
  SoundFX.click();
  promptLinkGamesFolder(false);
});
setupSkipBtn.addEventListener('click', () => {
  SoundFX.click();
  setupGate.classList.add('hidden');
  showToast('Tip: Drag & drop any .js game file anywhere on the page!');
});
linkFolderBtn.addEventListener('click', async () => {
  SoundFX.click();
  if (window.location.protocol.startsWith('http')) {
    const ok = await loadGamesFromWebManifest();
    if (ok) showToast('✓ Games synced from GitHub!');
    return;
  }
  promptLinkGamesFolder(true);
});

refreshFolderBtn.addEventListener('click', async () => {
  SoundFX.click();
  refreshFolderBtn.classList.add('spinning');
  setTimeout(() => refreshFolderBtn.classList.remove('spinning'), 600);
  if (savedDirHandle) {
    await scanLinkedFolder(savedDirHandle, true);
  } else if (window.location.protocol.startsWith('http')) {
    const ok = await loadGamesFromWebManifest();
    if (ok) showToast('✓ Synced latest games from GitHub!');
  } else {
    await promptLinkGamesFolder(false);
  }
});

randomBtn.addEventListener('click', launchRandomGame);

infoModalClose.addEventListener('click', () => {
  SoundFX.click();
  closeInfoModal();
});
infoModal.addEventListener('click', (e) => {
  if (e.target === infoModal) closeInfoModal();
});
stageControlsBtn.addEventListener('click', (e) => {
  if (currentGame) openInfoModal(currentGame, e);
});
stageFavBtn.addEventListener('click', (e) => {
  if (currentGame) toggleFavorite(currentGame, e);
});

importBtn.addEventListener('click', () => {
  SoundFX.click();
  if (settingsPopover) settingsPopover.classList.remove('open');
  filePicker.click();
});
filePicker.addEventListener('change', (e) => {
  handleJsFiles(e.target.files);
  filePicker.value = '';
});

let dragCounter = 0;
window.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragCounter++;
  dropOverlay.classList.add('active');
});

window.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dragCounter--;
  if (dragCounter <= 0) {
    dragCounter = 0;
    dropOverlay.classList.remove('active');
  }
});

window.addEventListener('dragover', (e) => e.preventDefault());

window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragCounter = 0;
  dropOverlay.classList.remove('active');
  if (e.dataTransfer && e.dataTransfer.files) {
    handleJsFiles(e.dataTransfer.files);
  }
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase().trim();
  searchClearBtn.style.display = searchQuery ? 'flex' : 'none';
  searchKbd.style.display = searchQuery ? 'none' : 'inline-block';
  if (activeTab !== 'library') switchStudioTab('library');
  renderQuickShelves();
  renderTierLibrary();
  renderHub();
});

searchClearBtn.addEventListener('click', () => {
  SoundFX.click();
  searchQuery = '';
  searchInput.value = '';
  searchClearBtn.style.display = 'none';
  searchKbd.style.display = 'inline-block';
  renderQuickShelves();
  renderTierLibrary();
  renderHub();
  searchInput.focus();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (pricingModal && pricingModal.classList.contains('open')) {
      closePricingModal();
      return;
    }
    if (infoModal.classList.contains('open')) {
      closeInfoModal();
      return;
    }
    if (settingsPopover && settingsPopover.classList.contains('open')) {
      settingsPopover.classList.remove('open');
      return;
    }
  }
  if (e.key === '/' && document.activeElement !== searchInput && hubView.style.display !== 'none') {
    e.preventDefault();
    if (activeTab !== 'library') switchStudioTab('library');
    searchInput.focus();
  }
});

backBtn.addEventListener('click', exitGame);
restartBtn.addEventListener('click', restartGame);
fullscreenBtn.addEventListener('click', toggleFullscreen);
logoHome.addEventListener('click', () => switchStudioTab('library'));

// Global click handler for all [data-go-store] upgrade buttons across the hub
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-go-store]');
  if (btn) {
    SoundFX.click();
    switchStudioTab('store');
  }
});

// Auto-sync linked folder whenever returning to the browser tab
window.addEventListener('focus', () => {
  if (savedDirHandle) {
    scanLinkedFolder(savedDirHandle, false, true);
  }
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && savedDirHandle) {
    scanLinkedFolder(savedDirHandle, false, true);
  }
});

// Boot Sequence
(async function initHub() {
  try {
    updateBootLoader(15, 'Applying studio theme...');
    updateDeviceMode();
    applyAppearanceSettings();

    // Wire Mobile Collapsible Search Toggle
    const mobileSearchToggleBtn = document.getElementById('mobile-search-toggle-btn');
    if (mobileSearchToggleBtn) {
      mobileSearchToggleBtn.addEventListener('click', () => {
        SoundFX.click();
        const isOpen = document.body.classList.toggle('mobile-search-open');
        mobileSearchToggleBtn.classList.toggle('active', isOpen);
        if (isOpen && searchInput) {
          setTimeout(() => searchInput.focus(), 40);
        }
      });
    }

    // Wire Mobile Floating Overlay Pill Bar Controls
    const mobileBackBtn = document.getElementById('mobile-back-btn');
    const mobileControlsBtn = document.getElementById('mobile-controls-btn');
    const mobileRestartBtn = document.getElementById('mobile-restart-btn');
    const mobileFullscreenBtn = document.getElementById('mobile-fullscreen-btn');
    if (mobileBackBtn) mobileBackBtn.addEventListener('click', exitGame);
    if (mobileControlsBtn) mobileControlsBtn.addEventListener('click', (e) => {
      if (currentGame) openInfoModal(currentGame, e);
    });
    if (mobileRestartBtn) mobileRestartBtn.addEventListener('click', restartGame);
    if (mobileFullscreenBtn) mobileFullscreenBtn.addEventListener('click', toggleFullscreen);

    // Wire Device Layout Preview Toggle (Auto / Mobile / Desktop)
    document.querySelectorAll('.device-seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        const modeChoice = btn.dataset.setDevice || 'auto';
        localStorage.setItem(DEVICE_PREVIEW_KEY, modeChoice);
        const info = updateDeviceMode();
        window.dispatchEvent(new Event('resize'));
        showToast(`📱 Layout mode: ${modeChoice.toUpperCase()} (${info.mode})`);
      });
    });

    loadSavedImportedGames();
    evaluateTrophies(false);

    if (window.location.protocol.startsWith('http')) {
      // Hosted on GitHub Pages / web server: no local Link games/ folder needed
      setupGate.classList.add('hidden');
      if (linkFolderBtn) {
        linkFolderBtn.style.cursor = 'default';
        linkFolderBtn.title = 'Games synced automatically from GitHub';
      }
      updateBootLoader(25, 'Fetching catalog...');
      const ok = await loadGamesFromWebManifest();
      if (!ok) renderAllViews();
    } else {
      updateBootLoader(25, 'Checking local library...');
      savedDirHandle = await loadDirHandle();
      if (savedDirHandle) {
        await scanLinkedFolder(savedDirHandle, false);
      } else {
        setupGate.classList.remove('hidden');
        renderAllViews();
      }
    }
  } finally {
    hideBootLoader();
  }
})();


// =========================================
// PRICING & PASS MODAL CONTROLLER
// =========================================
const pricingModal = document.getElementById('pricing-modal');
const pricingModalClose = document.getElementById('pricing-modal-close');
const pricingModalPid = document.getElementById('pricing-modal-pid');
const pricingCopyIdBtn = document.getElementById('pricing-copy-id-btn');
const pricingGoStoreBtn = document.getElementById('pricing-go-store-btn');

function openPricingModal() {
  if (!pricingModal) return;
  SoundFX.click();
  if (pricingModalPid) pricingModalPid.textContent = getOrCreatePlayerId();
  pricingModal.classList.add('open');
}

function closePricingModal() {
  if (!pricingModal) return;
  pricingModal.classList.remove('open');
}

if (pricingModalClose) pricingModalClose.addEventListener('click', () => { SoundFX.click(); closePricingModal(); });
if (pricingModal) pricingModal.addEventListener('click', (e) => { if (e.target === pricingModal) closePricingModal(); });
if (pricingCopyIdBtn) {
  pricingCopyIdBtn.addEventListener('click', () => {
    SoundFX.click();
    const pid = getOrCreatePlayerId();
    navigator.clipboard.writeText(pid).catch(() => {});
    showToast(`Copied Player ID ${pid} — send to Rote & Liban!`);
  });
}
if (pricingGoStoreBtn) {
  pricingGoStoreBtn.addEventListener('click', () => {
    SoundFX.click();
    closePricingModal();
    switchStudioTab('store');
  });
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-see-pricing]');
  if (btn) {
    openPricingModal();
  }
});

// Upgrade-Only Promo Banner Controls
const adBanner = document.getElementById('nexus-ad-banner');
const adBadge = document.getElementById('ad-badge');
const adHeadline = document.getElementById('ad-headline');
const adSubtext = document.getElementById('ad-subtext');
const adCtaBtn = document.getElementById('ad-cta-btn');
const adDismissBtn = document.getElementById('ad-dismiss-btn');

const UPGRADE_ADS = [
  {
    badge: '10-DAY PASS',
    headline: 'Intermediate Pass: 40 Thai Baht, 2 Brownies, or 2 Tipcos!',
    subtext: 'Unlock Intermediate games for 10 days (2 weeks) • Advanced Pass Coming Soon! Contact Rote and Liban.',
    cta: 'Upgrade Now →'
  },
  {
    badge: 'SNACK DEAL',
    headline: 'Trade 40฿, 2 Brownies 🍫, or 2 Tipcos 🧃 for VIP Games!',
    subtext: 'Copy your Player ID and message Rote and Liban to get your 10-day unlock code.',
    cta: 'Go to Store →'
  },
  {
    badge: 'COMING SOON',
    headline: '🟡 Intermediate Available Now • 🔴 Advanced Coming Soon!',
    subtext: 'Click See Pricing for full pass details or redeem your code in the Store tab.',
    cta: 'Redeem Code →'
  }
];

let currentAdIndex = 0;
if (adBanner && adCtaBtn && adDismissBtn) {
  adCtaBtn.addEventListener('click', () => {
    SoundFX.click();
    switchStudioTab('store');
  });
  adDismissBtn.addEventListener('click', () => {
    SoundFX.click();
    adBanner.style.display = 'none';
  });
  setInterval(() => {
    if (adBanner.style.display === 'none') return;
    currentAdIndex = (currentAdIndex + 1) % UPGRADE_ADS.length;
    if (adBadge) adBadge.textContent = UPGRADE_ADS[currentAdIndex].badge;
    if (adHeadline) adHeadline.textContent = UPGRADE_ADS[currentAdIndex].headline;
    if (adSubtext) adSubtext.innerHTML = UPGRADE_ADS[currentAdIndex].subtext;
    adCtaBtn.textContent = UPGRADE_ADS[currentAdIndex].cta;
  }, 8000);
}


// =========================================
// EXPORT / IMPORT ALL MEMORY & GITHUB PAGES MANIFEST LOADER
// =========================================
const exportMemoryBtn = document.getElementById('export-memory-btn');
const importMemoryBtn = document.getElementById('import-memory-btn');
const memoryFilePicker = document.getElementById('memory-file-picker');

function exportAllMemoryBackup() {
  SoundFX.click();
  const backup = {
    app: 'NEXUS_STUDIO_MEMORY_BACKUP',
    version: 'v18.6',
    exportedAt: new Date().toISOString(),
    playerId: getOrCreatePlayerId(),
    storage: {}
  };
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      backup.storage[key] = localStorage.getItem(key);
    }
  }
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `nexus-memory-backup-${backup.playerId}-${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`💾 Exported all memory (${Object.keys(backup.storage).length} save entries)!`, 3200);
}

async function importAllMemoryBackup(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const entries = (parsed && typeof parsed.storage === 'object' && parsed.storage !== null)
      ? parsed.storage
      : parsed;

    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
      throw new Error('Invalid memory backup file');
    }

    let restoredCount = 0;
    Object.entries(entries).forEach(([k, v]) => {
      if (typeof v === 'string') {
        localStorage.setItem(k, v);
        restoredCount++;
      }
    });

    applyAppearanceSettings();
    evaluateTrophies(false);
    if (savedDirHandle) {
      await scanLinkedFolder(savedDirHandle, false);
    } else if (window.location.protocol.startsWith('http')) {
      await loadGamesFromWebManifest();
    } else {
      renderAllViews();
    }
    SoundFX.trophy();
    showToast(`✓ Restored ${restoredCount} memory entries!`, 3200);
  } catch (err) {
    showToast('⚠️ Could not import memory file (invalid JSON).', 3500);
  }
}

if (exportMemoryBtn) {
  exportMemoryBtn.addEventListener('click', exportAllMemoryBackup);
}
if (importMemoryBtn && memoryFilePicker) {
  importMemoryBtn.addEventListener('click', () => {
    SoundFX.click();
    memoryFilePicker.click();
  });
  memoryFilePicker.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      importAllMemoryBackup(e.target.files[0]);
    }
    e.target.value = '';
  });
}

async function loadGamesFromWebManifest() {
  try {
    const res = await fetch(`games/manifest.json?v=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return false;
    const manifest = await res.json();
    const unlockedTiers = getUnlockedTiers();

    window.ARCADE_GAMES = window.ARCADE_GAMES.filter(g => !g._webManifestFile);

    const tierMap = [
      { key: 'startergames', tier: 'starter' },
      { key: 'intermediategames', tier: 'intermediate' },
      { key: 'advancedgames', tier: 'advanced' }
    ];

    const queue = [];
    for (const { key, tier } of tierMap) {
      if (!unlockedTiers.has(tier)) continue;
      const files = Array.isArray(manifest[key]) ? manifest[key] : [];
      for (const fileName of files) {
        if (typeof fileName === 'string' && fileName.endsWith('.js')) {
          queue.push({ tier, relPath: `games/${key}/${fileName}` });
        }
      }
    }

    const totalQueue = queue.length;
    updateBootLoader(30, totalQueue > 0 ? `Loading games (0 / ${totalQueue})...` : 'Finalizing library...');

    let loadedCount = 0;
    for (let idx = 0; idx < queue.length; idx++) {
      const { tier, relPath } = queue[idx];
      try {
        const jsRes = await fetch(`${relPath}?v=${Date.now()}`, { cache: 'no-store' });
        if (jsRes.ok) {
          const code = await jsRes.text();
          const beforeCount = window.ARCADE_GAMES.length;
          const execRes = executeGameCodeSafely(code, relPath);
          if (execRes.added > 0) {
            loadedCount += execRes.added;
            for (let i = beforeCount; i < window.ARCADE_GAMES.length; i++) {
              window.ARCADE_GAMES[i]._webManifestFile = relPath;
              window.ARCADE_GAMES[i]._folderFile = relPath;
              window.ARCADE_GAMES[i]._tier = tier;
              window.ARCADE_GAMES[i]._rawCode = code;
            }
          }
        }
      } catch (e) {
        console.warn('Failed to load game from manifest:', relPath, e);
      }
      const pct = 30 + Math.round(((idx + 1) / Math.max(1, totalQueue)) * 65);
      updateBootLoader(pct, `Loading games (${idx + 1} / ${totalQueue})...`);
    }

    setupGate.classList.add('hidden');
    folderBtnLabel.textContent = `GitHub Online (${loadedCount})`;
    randomizeLibraryOrder();
    evaluateTrophies(false);
    renderAllViews();
    return true;
  } catch (err) {
    return false;
  }
}
