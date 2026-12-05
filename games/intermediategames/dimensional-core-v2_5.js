function createGameIcon() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // 1. Deep Dimensional Nebula Backdrop
  const bg = ctx.createRadialGradient(256, 256, 18, 256, 256, 375);
  bg.addColorStop(0, '#3b0764');
  bg.addColorStop(0.42, '#170a36');
  bg.addColorStop(0.82, '#07061a');
  bg.addColorStop(1, '#02030a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // 2. Cosmic Starfield & Glowing Nebula Motes
  const stars = [
    [66, 82, 2.4, '#f0abfc'], [438, 74, 2.6, '#38bdf8'], [88, 418, 2.2, '#fb7185'],
    [426, 428, 2.5, '#c084fc'], [152, 58, 1.6, '#ffffff'], [366, 112, 2.0, '#bae6fd'],
    [72, 248, 1.8, '#f5d0fe'], [450, 266, 2.1, '#7dd3fc'], [188, 452, 1.8, '#ffffff'],
    [332, 442, 1.6, '#fbcfe8'], [122, 162, 1.4, '#38bdf8'], [396, 344, 1.7, '#e879f9']
  ];
  for (const [sx, sy, sr, col] of stars) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Dimensional Rift Spiral Vortex Arms
  ctx.save();
  ctx.translate(256, 256);
  for (let arm = 0; arm < 4; arm++) {
    ctx.save();
    ctx.rotate((arm * Math.PI) / 2 + 0.32);
    const armGrad = ctx.createLinearGradient(0, 0, 215, 0);
    armGrad.addColorStop(0, 'rgba(232, 121, 249, 0.62)');
    armGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.28)');
    armGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.strokeStyle = armGrad;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 148, -0.38, 0.68);
    ctx.stroke();
    ctx.restore();
  }

  // 4. Interstellar Space Station Superstructure Rings
  const rings = [
    { r: 96, dash: [], width: 4, color: 'rgba(216, 180, 254, 0.72)' },
    { r: 142, dash: [22, 8], width: 4.5, color: 'rgba(56, 189, 248, 0.7)' },
    { r: 186, dash: [10, 10], width: 3.5, color: 'rgba(250, 204, 21, 0.58)' },
    { r: 222, dash: [6, 14], width: 2.5, color: 'rgba(244, 114, 182, 0.48)' }
  ];
  for (const ring of rings) {
    ctx.setLineDash(ring.dash);
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = ring.width;
    ctx.beginPath();
    ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // 4 Radial Solar/Station Docking Pylons
  for (let p = 0; p < 4; p++) {
    ctx.save();
    ctx.rotate((p * Math.PI) / 2);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.fillRect(62, -10, 74, 20);
    ctx.strokeRect(62, -10, 74, 20);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(126, -6, 16, 12);
    ctx.restore();
  }
  ctx.restore();

  // 5. Twin Railgun Laser Beam Firing Top-Right
  const beamGlow = ctx.createLinearGradient(328, 184, 472, 68);
  beamGlow.addColorStop(0, 'rgba(56, 189, 248, 0.96)');
  beamGlow.addColorStop(0.45, 'rgba(232, 121, 249, 0.8)');
  beamGlow.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.strokeStyle = beamGlow;
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(328, 184);
  ctx.lineTo(468, 72);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(328, 184);
  ctx.lineTo(454, 83);
  ctx.stroke();

  // 6. Central Dimensional Singularity Core
  const halo = ctx.createRadialGradient(256, 256, 12, 256, 256, 110);
  halo.addColorStop(0, '#ffffff');
  halo.addColorStop(0.24, '#f0abfc');
  halo.addColorStop(0.55, 'rgba(147, 51, 234, 0.68)');
  halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(256, 256, 110, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(256, 256);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#1e1b4b';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 5;
  ctx.fillRect(-44, -44, 88, 88);
  ctx.strokeRect(-44, -44, 88, 88);

  ctx.rotate(Math.PI / 4);
  const diamondGrad = ctx.createLinearGradient(-28, -28, 28, 28);
  diamondGrad.addColorStop(0, '#ffffff');
  diamondGrad.addColorStop(0.5, '#e879f9');
  diamondGrad.addColorStop(1, '#7c3aed');
  ctx.fillStyle = diamondGrad;
  ctx.fillRect(-28, -28, 56, 56);
  ctx.strokeStyle = '#fdf4ff';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(-28, -28, 56, 56);
  ctx.restore();

  // 7. Twin-Barrel Orbital Heavy Turret
  ctx.save();
  ctx.translate(328, 184);
  ctx.rotate(-0.68);
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.fillRect(6, -15, 40, 10);
  ctx.strokeRect(6, -15, 40, 10);
  ctx.fillRect(6, 5, 40, 10);
  ctx.strokeRect(6, 5, 40, 10);

  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(0, 0, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 8. Incoming Rift Leviathan Emblem (Top-Left)
  ctx.save();
  ctx.translate(106, 134);
  ctx.rotate(0.65);
  ctx.fillStyle = '#f43f5e';
  ctx.strokeStyle = '#fecdd3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.lineTo(-18, -20);
  ctx.lineTo(-8, 0);
  ctx.lineTo(-18, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 9. Faceted Cosmic Shard Crystal (Bottom-Left)
  ctx.save();
  ctx.translate(120, 392);
  const shardGrad = ctx.createLinearGradient(-22, -32, 22, 32);
  shardGrad.addColorStop(0, '#e0f2fe');
  shardGrad.addColorStop(0.5, '#38bdf8');
  shardGrad.addColorStop(1, '#0284c7');
  ctx.fillStyle = shardGrad;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(25, 0);
  ctx.lineTo(0, 34);
  ctx.lineTo(-25, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // 10. Sleek Corner Tactical Brackets
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.8)';
  ctx.lineWidth = 8;
  const bLen = 48;
  const pad = 20;
  ctx.beginPath();
  ctx.moveTo(pad, pad + bLen); ctx.lineTo(pad, pad); ctx.lineTo(pad + bLen, pad);
  ctx.moveTo(512 - pad - bLen, pad); ctx.lineTo(512 - pad, pad); ctx.lineTo(512 - pad, pad + bLen);
  ctx.moveTo(pad, 512 - pad - bLen); ctx.lineTo(pad, 512 - pad); ctx.lineTo(pad + bLen, 512 - pad);
  ctx.moveTo(512 - pad - bLen, 512 - pad); ctx.lineTo(512 - pad, 512 - pad); ctx.lineTo(512 - pad, 512 - pad - bLen);
  ctx.stroke();

  return c.toDataURL('image/png');
}

window.ARCADE_GAMES = window.ARCADE_GAMES || [];
window.ARCADE_GAMES.push({
  id: 'dimensional-core',
  title: 'Dimensional Core: Rift Defense',
  description: 'Command a realistic modular orbital space station, unlock 20 Armory weapons with Cosmic Shards, and save active waves, cash, and upgrades across 3 pilot slots.',
  category: 'Shooter',
  icon: createGameIcon(),
  bannerGradient: 'linear-gradient(135deg, #7c3aed 0%, #db2777 52%, #0284c7 100%)',
  controls: [
    'Mouse Move — Aim Turret 360° (Auto-Fire Active)',
    'A / D or Left / Right Arrows — Rotate Turret Manually',
    'Spacebar / E / Right-Click — Trigger Dimensional Rift Nova',
    'U Key — Toggle Quick Upgrade Dock Between Waves',
    'Enter / N — Launch Next Wave from Upgrade Panel',
    'P Key — Pause / Resume  |  R Key — Restart Run'
  ],
  start: function (container) {
    const HIGHSCORE_KEY = 'dimensional-core_highscore';
    const PLAYTIME_KEY = 'dimensional-core_playtime';
    const SLOTS_KEY = 'dimensional-core_slots';

    // Reset container
    container.innerHTML = '';
    const prevPosition = container.style.position;
    if (!container.style.position || container.style.position === 'static') {
      container.style.position = 'relative';
    }
    container.style.overflow = 'hidden';
    container.style.userSelect = 'none';
    container.style.background = '#050614';
    container.style.fontFamily = "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif";

    // Lightweight Web Audio Synthesizer
    let audioCtx = null;
    let isMuted = false;
    function getAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playSound(type) {
      if (isMuted) return;
      const ac = getAudioCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain);
      gain.connect(ac.destination);

      if (type === 'shoot_rapid') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(195, now + 0.055);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (type === 'shoot_rail') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1220, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.13);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (type === 'shoot_tesla') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(310, now + 0.075);
        gain.gain.setValueAtTime(0.048, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'shoot_heavy') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.21);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'shoot_beam') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1380, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.065);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === 'hit') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.045);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'enemy_die') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.17);
        gain.gain.setValueAtTime(0.095, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (type === 'boss_warn') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(105, now);
        osc.frequency.linearRampToValueAtTime(175, now + 0.22);
        osc.frequency.linearRampToValueAtTime(88, now + 0.48);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.51);
      } else if (type === 'core_hit') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
      } else if (type === 'emp') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.48);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.start(now);
        osc.stop(now + 0.49);
      } else if (type === 'powerup' || type === 'buy') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.16);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (type === 'wave_clear') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.setValueAtTime(440, now + 0.08);
        osc.frequency.setValueAtTime(660, now + 0.16);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.37);
      }
    }

    // 20-Weapon Armory (Unlocked via Cosmic Shards 💎)
    const WEAPONS = {
      vulcan: {
        id: 'vulcan', tier: 1, name: 'Plasma Vulcan', icon: '🔵', cost: 0,
        color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.45)', sfx: 'shoot_rapid',
        role: 'Starter Rapid-Fire', fireInterval: 0.16, damage: 18, pellets: 1, fanSpread: 0,
        speed: 660, pierce: 0, chain: 0, splashRadius: 0, spread: 0.04, projRadius: 4.5,
        statsTag: '6.2/s • 18 DMG • Single Bolt',
        desc: 'Standard orbital defense plasma autocannon.'
      },
      twin_pulse: {
        id: 'twin_pulse', tier: 2, name: 'Twin Pulse Repeater', icon: '💠', cost: 45,
        color: '#60a5fa', glow: 'rgba(96, 165, 250, 0.45)', sfx: 'shoot_rapid',
        role: 'Dual-Barrel Carbine', fireInterval: 0.18, damage: 15, pellets: 2, fanSpread: 0.08,
        speed: 700, pierce: 0, chain: 0, splashRadius: 0, spread: 0.03, projRadius: 4.2,
        statsTag: '2× Bolts • 15 DMG • Fast Volley',
        desc: 'Parallel twin plasma bolts for reliable early coverage.'
      },
      needle_piercer: {
        id: 'needle_piercer', tier: 3, name: 'Kinetic Needle Driver', icon: '📌', cost: 95,
        color: '#a78bfa', glow: 'rgba(167, 139, 250, 0.48)', sfx: 'shoot_rail',
        role: 'High-Velocity Flechette', fireInterval: 0.22, damage: 28, pellets: 1, fanSpread: 0,
        speed: 960, pierce: 2, chain: 0, splashRadius: 0, spread: 0.01, projRadius: 4.4,
        statsTag: '4.5/s • 28 DMG • Pierces 2 Foes',
        desc: 'Hypersonic tungsten needles that skewer up to 3 enemies.'
      },
      rail: {
        id: 'rail', tier: 4, name: 'Rail Lancer', icon: '🟣', cost: 160,
        color: '#c084fc', glow: 'rgba(192, 132, 252, 0.5)', sfx: 'shoot_rail',
        role: 'Armor-Piercing Railgun', fireInterval: 0.36, damage: 56, pellets: 1, fanSpread: 0,
        speed: 1050, pierce: 3, chain: 0, splashRadius: 0, spread: 0.0, projRadius: 5.8,
        statsTag: '2.8/s • 56 DMG • Pierces 3 + Shield Break',
        desc: 'Magnetic rail slugs that punch through 4 targets and shields.'
      },
      shrapnel_burst: {
        id: 'shrapnel_burst', tier: 5, name: 'Scatter Flak Blaster', icon: '🧨', cost: 240,
        color: '#fb923c', glow: 'rgba(251, 146, 60, 0.5)', sfx: 'shoot_heavy',
        role: '4-Pellet Close Shredder', fireInterval: 0.34, damage: 24, pellets: 4, fanSpread: 0.14,
        speed: 680, pierce: 0, chain: 0, splashRadius: 0, spread: 0.05, projRadius: 4.6,
        statsTag: '4× Pellets • 24 DMG • Wide Arc',
        desc: 'Blasts a 4-pellet shrapnel cone that sweeps swarms.'
      },
      cryo_lance: {
        id: 'cryo_lance', tier: 6, name: 'Cryo Shard Emitter', icon: '❄️', cost: 340,
        color: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.52)', sfx: 'shoot_beam',
        role: 'Glacial Slowing Array', fireInterval: 0.21, damage: 30, pellets: 2, fanSpread: 0.09,
        speed: 780, pierce: 1, chain: 0, splashRadius: 28, spread: 0.02, projRadius: 5.0,
        statsTag: '2× Ice Bolts • 30 DMG • Frost Splash',
        desc: 'Sub-zero crystalline bolts that shatter in frost bursts.'
      },
      tesla: {
        id: 'tesla', tier: 7, name: 'Tesla Arc Coil', icon: '🟡', cost: 460,
        color: '#facc15', glow: 'rgba(250, 204, 21, 0.52)', sfx: 'shoot_tesla',
        role: 'Twin Chain-Lightning', fireInterval: 0.24, damage: 36, pellets: 2, fanSpread: 0.11,
        speed: 740, pierce: 0, chain: 3, splashRadius: 0, spread: 0.02, projRadius: 5.2,
        statsTag: '2× Bolts • 36 DMG • 3× Arc Jumps',
        desc: 'Storm orbs that leap lightning across 3 nearby enemies.'
      },
      solar_flare: {
        id: 'solar_flare', tier: 8, name: 'Solar Flare Projector', icon: '☀️', cost: 600,
        color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.55)', sfx: 'shoot_heavy',
        role: 'Incendiary Plasma Mortar', fireInterval: 0.35, damage: 64, pellets: 1, fanSpread: 0,
        speed: 690, pierce: 0, chain: 0, splashRadius: 56, spread: 0.02, projRadius: 6.8,
        statsTag: '64 DMG • 56px Solar Blast Radius',
        desc: 'Launches solar plasma spheres with wide shockwaves.'
      },
      gatling_laser: {
        id: 'gatling_laser', tier: 9, name: 'Hyperion Gatling Laser', icon: '⚡', cost: 760,
        color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.55)', sfx: 'shoot_beam',
        role: 'Ultra-RPM Rotary Beam', fireInterval: 0.075, damage: 19, pellets: 1, fanSpread: 0,
        speed: 980, pierce: 1, chain: 0, splashRadius: 0, spread: 0.06, projRadius: 4.0,
        statsTag: '13.3/s • 19 DMG • Rotary Laser Stream',
        desc: 'High-RPM rotary barrel firing a continuous laser torrent.'
      },
      scatter: {
        id: 'scatter', tier: 10, name: 'Helios Flak Cannon', icon: '🟠', cost: 940,
        color: '#fb923c', glow: 'rgba(251, 146, 60, 0.58)', sfx: 'shoot_heavy',
        role: '5-Barrel Heavy Shredder', fireInterval: 0.29, damage: 36, pellets: 5, fanSpread: 0.11,
        speed: 800, pierce: 1, chain: 0, splashRadius: 0, spread: 0.03, projRadius: 5.0,
        statsTag: '5× Pellets • 36 DMG • +1 Pierce',
        desc: '5-bolt superheated flak fan that shreds armored waves.'
      },
      ion_storm: {
        id: 'ion_storm', tier: 11, name: 'Ion Storm Conduit', icon: '🌩️', cost: 1150,
        color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.6)', sfx: 'shoot_tesla',
        role: 'Tri-Arc Electro Cannon', fireInterval: 0.22, damage: 42, pellets: 3, fanSpread: 0.12,
        speed: 820, pierce: 0, chain: 4, splashRadius: 0, spread: 0.02, projRadius: 5.3,
        statsTag: '3× Orbs • 42 DMG • 4× Chain Arcs',
        desc: 'Tri-barrel ion projector with cascading arc lightning.'
      },
      grav_cannon: {
        id: 'grav_cannon', tier: 12, name: 'Graviton Siege Mortar', icon: '🪐', cost: 1380,
        color: '#a855f7', glow: 'rgba(168, 85, 247, 0.62)', sfx: 'shoot_heavy',
        role: 'Heavy Shockwave Artillery', fireInterval: 0.36, damage: 96, pellets: 2, fanSpread: 0.14,
        speed: 740, pierce: 1, chain: 0, splashRadius: 72, spread: 0.02, projRadius: 7.2,
        statsTag: '2× Warheads • 96 DMG • 72px Splash',
        desc: 'Twin dark-matter warheads that crush clustered formations.'
      },
      prism: {
        id: 'prism', tier: 13, name: 'Prism Hyper-Lancer', icon: '💎', cost: 1640,
        color: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.62)', sfx: 'shoot_beam',
        role: 'Tri-Beam Piercing Arc', fireInterval: 0.17, damage: 48, pellets: 3, fanSpread: 0.09,
        speed: 1020, pierce: 3, chain: 2, splashRadius: 0, spread: 0.01, projRadius: 5.6,
        statsTag: '3× Beams • 48 DMG • Pierce 3 + Chain 2',
        desc: 'Refracts dimensional light into 3 piercing, chaining beams.'
      },
      void_ripper: {
        id: 'void_ripper', tier: 14, name: 'Void Ripper Sawblade', icon: '🌀', cost: 1920,
        color: '#e879f9', glow: 'rgba(232, 121, 249, 0.64)', sfx: 'shoot_rail',
        role: 'Multi-Pierce Energy Disc', fireInterval: 0.25, damage: 78, pellets: 2, fanSpread: 0.10,
        speed: 920, pierce: 6, chain: 0, splashRadius: 24, spread: 0.01, projRadius: 6.4,
        statsTag: '2× Discs • 78 DMG • Pierces 6 Foes',
        desc: 'Spinning energy discs that slice straight through 7 enemies.'
      },
      chronos_beam: {
        id: 'chronos_beam', tier: 15, name: 'Chronos Tachyon Array', icon: '⏳', cost: 2240,
        color: '#22d3ee', glow: 'rgba(34, 211, 238, 0.65)', sfx: 'shoot_beam',
        role: '4-Beam Ultra-Speed Lancer', fireInterval: 0.14, damage: 46, pellets: 4, fanSpread: 0.08,
        speed: 1120, pierce: 2, chain: 2, splashRadius: 0, spread: 0.01, projRadius: 5.2,
        statsTag: '4× Tachyons • 46 DMG • Pierce 2 + Chain 2',
        desc: 'Fires 4 high-speed tachyon needles every 0.14s.'
      },
      supernova_flak: {
        id: 'supernova_flak', tier: 16, name: 'Supernova Cluster Cannon', icon: '💥', cost: 2600,
        color: '#fb7185', glow: 'rgba(251, 113, 133, 0.66)', sfx: 'shoot_heavy',
        role: '7-Pellet Explosive Barrage', fireInterval: 0.31, damage: 52, pellets: 7, fanSpread: 0.11,
        speed: 840, pierce: 1, chain: 0, splashRadius: 36, spread: 0.02, projRadius: 5.5,
        statsTag: '7× Shells • 52 DMG • 36px Splash Each',
        desc: 'Unleashes 7 explosive plasma shells per volley.'
      },
      singularity: {
        id: 'singularity', tier: 17, name: 'Singularity Nova Cannon', icon: '🌌', cost: 3000,
        color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.68)', sfx: 'shoot_heavy',
        role: 'Tri-Antimatter Obliterator', fireInterval: 0.25, damage: 95, pellets: 3, fanSpread: 0.13,
        speed: 880, pierce: 2, chain: 3, splashRadius: 72, spread: 0.01, projRadius: 7.5,
        statsTag: '3× Orbs • 95 DMG • Splash + Pierce + Chain',
        desc: '3 antimatter spheres with shockwaves, pierce, and lightning.'
      },
      astral_seraph: {
        id: 'astral_seraph', tier: 18, name: 'Astral Seraph Wing-Array', icon: '🪽', cost: 3450,
        color: '#fde047', glow: 'rgba(253, 224, 71, 0.7)', sfx: 'shoot_beam',
        role: '5-Lance Celestial Barrage', fireInterval: 0.16, damage: 68, pellets: 5, fanSpread: 0.09,
        speed: 1080, pierce: 3, chain: 3, splashRadius: 30, spread: 0.01, projRadius: 5.8,
        statsTag: '5× Lances • 68 DMG • Pierce 3 + Chain 3',
        desc: 'Fires 5 golden star-lances with multi-pierce and chain arcs.'
      },
      omega_annihilator: {
        id: 'omega_annihilator', tier: 19, name: 'Omega Rift Annihilator', icon: '🔱', cost: 3950,
        color: '#c084fc', glow: 'rgba(192, 132, 252, 0.72)', sfx: 'shoot_heavy',
        role: '4-Warhead Cataclysm Cannon', fireInterval: 0.21, damage: 118, pellets: 4, fanSpread: 0.11,
        speed: 960, pierce: 3, chain: 3, splashRadius: 78, spread: 0.01, projRadius: 7.6,
        statsTag: '4× Warheads • 118 DMG • 78px Splash + Pierce 3',
        desc: 'Quad-chamber dimensional siege cannon.'
      },
      celestial_apocalypse: {
        id: 'celestial_apocalypse', tier: 20, name: 'Celestial Dyson Sovereign', icon: '👑', cost: 4500,
        color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.8)', sfx: 'shoot_heavy',
        role: 'Apex Interstellar Superweapon', fireInterval: 0.15, damage: 115, pellets: 6, fanSpread: 0.10,
        speed: 1120, pierce: 4, chain: 4, splashRadius: 68, spread: 0.01, projRadius: 7.0,
        statsTag: '6× Beams • 115 DMG • Pierce 4 + Chain 4 + Splash',
        desc: 'Apex station armament firing 6 cosmic annihilation bolts.'
      }
    };
    const WEAPON_ORDER = [
      'vulcan', 'twin_pulse', 'needle_piercer', 'rail', 'shrapnel_burst',
      'cryo_lance', 'tesla', 'solar_flare', 'gatling_laser', 'scatter',
      'ion_storm', 'grav_cannon', 'prism', 'void_ripper', 'chronos_beam',
      'supernova_flak', 'singularity', 'astral_seraph', 'omega_annihilator', 'celestial_apocalypse'
    ];

    // 20 Deep In-Run Credit Upgrades — Concise Stat Descriptions + Realistic Orbital Station Modules
    const CREDIT_UPGRADES = [
      // OFFENSE
      {
        id: 'amp_core', cat: 'Offense', name: 'Amplifier Rounds', icon: '🔥', color: '#fb7185',
        moduleTag: 'Plasma Cooling Pipes',
        maxStacks: 12, baseCost: 85, costGrowth: 1.48,
        statText: '+22% Weapon Damage per rank',
        apply: (st) => { st.damageMult += 0.22; }
      },
      {
        id: 'overclock', cat: 'Offense', name: 'Overclocked Coils', icon: '⚡', color: '#38bdf8',
        moduleTag: 'Gyroscopic Rotor Ring',
        maxStacks: 10, baseCost: 95, costGrowth: 1.52,
        statText: '+16% Turret Fire Rate per rank',
        apply: (st) => { st.fireRateMult += 0.16; }
      },
      {
        id: 'crit_matrix', cat: 'Offense', name: 'Quantum Crit Lens', icon: '🎯', color: '#facc15',
        moduleTag: 'Optical Sensor Pods',
        maxStacks: 8, baseCost: 130, costGrowth: 1.58,
        statText: '+6% Critical Hit Chance (2.6× DMG)',
        apply: (st) => { st.critChance = Math.min(0.85, st.critChance + 0.06); }
      },
      {
        id: 'split_barrel', cat: 'Offense', name: 'Multi-Barrel Array', icon: '🔱', color: '#a855f7',
        moduleTag: 'Quad-Linked Turret Breeches',
        maxStacks: 5, baseCost: 340, costGrowth: 2.15,
        statText: '+1 Extra Projectile per volley (90% DMG scale)',
        apply: (st) => { st.extraProjectiles += 1; st.damageMult *= 0.90; }
      },
      {
        id: 'pierce_upgrade', cat: 'Offense', name: 'Tungsten Penetrator', icon: '🗡️', color: '#c084fc',
        moduleTag: 'Reinforced Hull Prow Fins',
        maxStacks: 5, baseCost: 220, costGrowth: 1.85,
        statText: '+1 Enemy Pierce on all primary shots',
        apply: (st) => { st.bonusPierce += 1; }
      },
      {
        id: 'velocity_accelerator', cat: 'Offense', name: 'Gauss Accelerator', icon: '🚀', color: '#60a5fa',
        moduleTag: 'Truss-Mounted Magnetic Rails',
        maxStacks: 6, baseCost: 110, costGrowth: 1.62,
        statText: '+15% Projectile Speed & +12% Splash Radius',
        apply: (st) => { st.projSpeedMult += 0.15; st.splashMult += 0.12; }
      },

      // TECH & ELEMENTAL
      {
        id: 'arc_capacitor', cat: 'Tech', name: 'Arc Capacitor', icon: '🌩️', color: '#facc15',
        moduleTag: 'High-Voltage Capacitor Banks',
        maxStacks: 5, baseCost: 260, costGrowth: 1.92,
        statText: '+1 Lightning Chain jump (60% DMG) on hit',
        apply: (st) => { st.bonusChain += 1; }
      },
      {
        id: 'cryo_payload', cat: 'Tech', name: 'Cryo-Stasis Rounds', icon: '❄️', color: '#7dd3fc',
        moduleTag: 'Thermal Radiator Louvers',
        maxStacks: 6, baseCost: 150, costGrowth: 1.68,
        statText: 'Chills enemies for +0.5s (up to 45% slow)',
        apply: (st) => { st.cryoDuration += 0.5; st.cryoSlowStrength = Math.min(0.45, st.cryoSlowStrength + 0.06); }
      },
      {
        id: 'plasma_burn', cat: 'Tech', name: 'Solar Napalm Core', icon: '☄️', color: '#fb923c',
        moduleTag: 'Photovoltaic Solar Wings',
        maxStacks: 6, baseCost: 170, costGrowth: 1.72,
        statText: 'Burns enemies for +18% weapon DPS/sec (3s)',
        apply: (st) => { st.burnMult += 0.18; }
      },
      {
        id: 'shockwave_detonator', cat: 'Tech', name: 'Concussion Rounds', icon: '💣', color: '#f43f5e',
        moduleTag: 'External VLS Missile Cells',
        maxStacks: 5, baseCost: 290, costGrowth: 1.95,
        statText: '+18px Explosive Splash Radius on all bolts',
        apply: (st) => { st.bonusSplashRadius += 18; }
      },
      {
        id: 'nova_dynamo', cat: 'Tech', name: 'Rift Nova Dynamo', icon: '💠', color: '#e879f9',
        moduleTag: 'Tokamak Containment Ring',
        maxStacks: 6, baseCost: 140, costGrowth: 1.65,
        statText: '+22% Nova Charge & +18% Nova Damage',
        apply: (st) => { st.ultChargeMult += 0.22; st.ultDmgMult += 0.18; }
      },

      // DRONES & TURRETS
      {
        id: 'wingman_drone', cat: 'Drones', name: 'Auto-Sentry Drone', icon: '🛰️', color: '#4ade80',
        moduleTag: 'Orbital Drone Docking Ports',
        maxStacks: 6, baseCost: 240, costGrowth: 1.85,
        statText: '+1 Autonomous Defense Drone (max 6)',
        apply: (st) => { st.drones += 1; }
      },
      {
        id: 'drone_overdrive', cat: 'Drones', name: 'Drone AI Overdrive', icon: '🤖', color: '#2dd4bf',
        moduleTag: 'High-Gain Comms Dishes',
        maxStacks: 6, baseCost: 180, costGrowth: 1.72,
        statText: '+28% Drone Fire Rate & +25% Drone Damage',
        apply: (st) => { st.droneRateMult += 0.28; st.droneDmgMult += 0.25; }
      },
      {
        id: 'rear_guard', cat: 'Drones', name: 'Rear Guard Turrets', icon: '🔄', color: '#22d3ee',
        moduleTag: 'Counter-Orbital Rear Turret',
        maxStacks: 4, baseCost: 310, costGrowth: 2.05,
        statText: '+1 Synchronized Rear Cannon (75% DMG)',
        apply: (st) => { st.rearCannons += 1; }
      },

      // DEFENSE & STATION HULL
      {
        id: 'nanite_repair', cat: 'Defense', name: 'Nanite Hull Plating', icon: '🛡️', color: '#34d399',
        moduleTag: 'Whipple Titanium Armor Plates',
        maxStacks: 10, baseCost: 80, costGrowth: 1.48,
        statText: '+35 Max Station HP & repairs +35 HP',
        apply: (st) => { st.maxHp += 35; st.hp = Math.min(st.maxHp, st.hp + 35); }
      },
      {
        id: 'regen_matrix', cat: 'Defense', name: 'Bio-Repair Conduit', icon: '💚', color: '#4ade80',
        moduleTag: 'Pressurized Hydroponic Modules',
        maxStacks: 6, baseCost: 135, costGrowth: 1.65,
        statText: 'Repairs +8 Station HP after every wave',
        apply: (st) => { st.waveRegen += 8; st.hp = Math.min(st.maxHp, st.hp + 8); }
      },
      {
        id: 'aegis_armor', cat: 'Defense', name: 'Aegis Deflector Field', icon: '🔰', color: '#60a5fa',
        moduleTag: 'Emitter Field Grid',
        maxStacks: 6, baseCost: 165, costGrowth: 1.72,
        statText: '-8% Incoming Station Damage (max 48%)',
        apply: (st) => { st.damageReduction = Math.min(0.48, st.damageReduction + 0.08); }
      },

      // ECONOMY & ORBITAL INFRASTRUCTURE
      {
        id: 'credit_bounty', cat: 'Economy', name: 'Bounty Harvester', icon: '💰', color: '#fbbf24',
        moduleTag: 'Centrifuge Habitation Ring',
        maxStacks: 8, baseCost: 100, costGrowth: 1.56,
        statText: '+22% Credits from waves & enemy kills',
        apply: (st) => { st.creditMult += 0.22; }
      },
      {
        id: 'compound_vault', cat: 'Economy', name: 'Quantum Interest Vault', icon: '🏦', color: '#f59e0b',
        moduleTag: 'Cargo Pressurized Storage Pods',
        maxStacks: 5, baseCost: 190, costGrowth: 1.85,
        statText: '+4% Interest on unspent Credits per wave',
        apply: (st) => { st.interestRate = Math.min(0.20, st.interestRate + 0.04); }
      },
      {
        id: 'shard_magnet', cat: 'Economy', name: 'Cosmic Shard Extractor', icon: '💎', color: '#38bdf8',
        moduleTag: 'Outer Docking & Warp Truss',
        maxStacks: 5, baseCost: 220, costGrowth: 1.88,
        statText: '+25% Cosmic Shards earned per run',
        apply: (st) => { st.shardMult += 0.25; }
      }
    ];

    const TOTAL_UPGRADE_RANKS = CREDIT_UPGRADES.reduce((acc, u) => acc + u.maxStacks, 0);

    function getUpgradeCost(upg) {
      const rank = runStats.stacks[upg.id] || 0;
      return Math.round(upg.baseCost * Math.pow(upg.costGrowth, rank));
    }

    function getTotalStationRanks() {
      if (!runStats || !runStats.stacks) return 0;
      return Object.values(runStats.stacks).reduce((sum, v) => sum + v, 0);
    }

    function getStationTierTitle(ranks) {
      if (ranks >= 105) return 'CLASS VI: DYSON ORBITAL CITADEL';
      if (ranks >= 75) return 'CLASS V: HEAVY STARFORTRESS';
      if (ranks >= 50) return 'CLASS IV: CENTRIFUGE COMMAND RING';
      if (ranks >= 28) return 'CLASS III: ARMED ORBITAL PLATFORM';
      if (ranks >= 10) return 'CLASS II: REINFORCED OUTPOST';
      return 'CLASS I: ORBITAL CORE';
    }

    function createDefaultRunStats() {
      return {
        hp: 100,
        maxHp: 100,
        waveRegen: 0,
        damageReduction: 0,
        fireRateMult: 1.0,
        damageMult: 1.0,
        critChance: 0.04,
        projSpeedMult: 1.0,
        splashMult: 1.0,
        bonusSplashRadius: 0,
        extraProjectiles: 0,
        rearCannons: 0,
        drones: 0,
        droneRateMult: 1.0,
        droneDmgMult: 1.0,
        droneAngle: 0,
        droneFireTimer: 0.4,
        bonusPierce: 0,
        bonusChain: 0,
        cryoDuration: 0,
        cryoSlowStrength: 0.30,
        burnMult: 0,
        ultChargeMult: 1.0,
        ultDmgMult: 1.0,
        creditMult: 1.0,
        interestRate: 0,
        shardMult: 1.0,
        tempTripleTimer: 0,
        tempRapidTimer: 0,
        stacks: {}
      };
    }

    // Blooket-Style 3-Slot Save System (Persists Armory Gems/Weapons AND Active Run Wave, Cash & Upgrades!)
    function createDefaultProfile(name = 'Commander') {
      return {
        name,
        shards: 0,
        unlockedWeapons: ['vulcan'],
        equippedWeapon: 'vulcan',
        bestWave: 1,
        bestScore: 0,
        bossesDefeated: 0,
        playtimeSec: 0,
        activeRun: null,
        updatedAt: Date.now()
      };
    }

    function sanitizeActiveRun(ar) {
      if (!ar || typeof ar !== 'object') return null;
      const w = typeof ar.wave === 'number' && ar.wave >= 1 ? Math.floor(ar.wave) : 1;
      const cred = typeof ar.runCredits === 'number' && ar.runCredits >= 0 ? Math.floor(ar.runCredits) : 0;
      const sc = typeof ar.score === 'number' && ar.score >= 0 ? Math.floor(ar.score) : 0;
      const shEarned = typeof ar.runShardsEarned === 'number' && ar.runShardsEarned >= 0 ? Math.floor(ar.runShardsEarned) : 0;
      const ult = typeof ar.ultCharge === 'number' ? Math.max(0, Math.min(100, ar.ultCharge)) : 35;
      const stacks = ar.stacks && typeof ar.stacks === 'object' ? ar.stacks : {};

      // Rebuild deterministic runStats from saved stacks so all upgrades & visual modules restore cleanly!
      const rebuilt = createDefaultRunStats();
      for (const upg of CREDIT_UPGRADES) {
        const count = Math.max(0, Math.min(upg.maxStacks, Math.floor(Number(stacks[upg.id]) || 0)));
        for (let r = 0; r < count; r++) {
          upg.apply(rebuilt);
        }
        if (count > 0) rebuilt.stacks[upg.id] = count;
      }
      if (typeof ar.hp === 'number' && ar.hp > 0) {
        rebuilt.hp = Math.min(rebuilt.maxHp, Math.max(1, ar.hp));
      }

      return {
        wave: w,
        runCredits: cred,
        score: sc,
        runShardsEarned: shEarned,
        ultCharge: ult,
        hp: rebuilt.hp,
        stacks: { ...rebuilt.stacks },
        rebuiltStats: rebuilt
      };
    }

    function sanitizeProfile(slot, fallbackName) {
      if (!slot || typeof slot !== 'object') return null;
      const base = createDefaultProfile(fallbackName);
      const validWeapons = Array.isArray(slot.unlockedWeapons)
        ? slot.unlockedWeapons.filter((w) => Boolean(WEAPONS[w]))
        : [];
      if (validWeapons.length === 0) validWeapons.push('vulcan');
      const eq = WEAPONS[slot.equippedWeapon] && validWeapons.includes(slot.equippedWeapon)
        ? slot.equippedWeapon
        : validWeapons[0];

      const cleanRun = sanitizeActiveRun(slot.activeRun);
      return {
        name: typeof slot.name === 'string' && slot.name.trim() ? slot.name.trim().slice(0, 24) : base.name,
        shards: typeof slot.shards === 'number' && Number.isFinite(slot.shards) ? Math.max(0, Math.floor(slot.shards)) : 0,
        unlockedWeapons: validWeapons,
        equippedWeapon: eq,
        bestWave: typeof slot.bestWave === 'number' && Number.isFinite(slot.bestWave) ? Math.max(1, Math.floor(slot.bestWave)) : 1,
        bestScore: typeof slot.bestScore === 'number' && Number.isFinite(slot.bestScore) ? Math.max(0, Math.floor(slot.bestScore)) : 0,
        bossesDefeated: typeof slot.bossesDefeated === 'number' && Number.isFinite(slot.bossesDefeated) ? Math.max(0, Math.floor(slot.bossesDefeated)) : 0,
        playtimeSec: typeof slot.playtimeSec === 'number' && Number.isFinite(slot.playtimeSec) ? Math.max(0, slot.playtimeSec) : 0,
        activeRun: cleanRun ? {
          wave: cleanRun.wave,
          runCredits: cleanRun.runCredits,
          score: cleanRun.score,
          runShardsEarned: cleanRun.runShardsEarned,
          ultCharge: cleanRun.ultCharge,
          hp: cleanRun.hp,
          stacks: cleanRun.stacks
        } : null,
        updatedAt: typeof slot.updatedAt === 'number' ? slot.updatedAt : Date.now()
      };
    }

    function loadSaveSlots() {
      try {
        const raw = localStorage.getItem(SLOTS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length === 3) {
            return parsed.map((s, idx) => sanitizeProfile(s, `Pilot Slot ${idx + 1}`));
          }
        }
      } catch (e) {}
      return [createDefaultProfile('Pilot Slot 1'), null, null];
    }

    let saveSlots = loadSaveSlots();
    let activeSlotIdx = saveSlots[0] ? 0 : saveSlots.findIndex((s) => s !== null);
    if (activeSlotIdx === -1) {
      saveSlots[0] = createDefaultProfile('Pilot Slot 1');
      activeSlotIdx = 0;
    }

    function persistSaveSlots() {
      try {
        localStorage.setItem(SLOTS_KEY, JSON.stringify(saveSlots));
      } catch (e) {}
    }

    function getActiveProfile() {
      if (!saveSlots[activeSlotIdx] || typeof saveSlots[activeSlotIdx] !== 'object') {
        saveSlots[activeSlotIdx] = createDefaultProfile(`Pilot Slot ${activeSlotIdx + 1}`);
      }
      saveSlots[activeSlotIdx] = sanitizeProfile(saveSlots[activeSlotIdx], `Pilot Slot ${activeSlotIdx + 1}`);
      return saveSlots[activeSlotIdx];
    }

    let highScore = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10) || 0;
    let totalPlaytime = parseFloat(localStorage.getItem(PLAYTIME_KEY) || '0') || 0;
    let playtimeSaveTimer = 0;

    function snapshotCurrentRunToProfile() {
      const prof = getActiveProfile();
      if (runStats && runStats.hp > 0 && (gameState === 'playing' || gameState === 'wave_clear' || gameState === 'upgrade' || gameState === 'paused' || gameState === 'menu')) {
        prof.activeRun = {
          wave,
          runCredits,
          score,
          runShardsEarned,
          ultCharge,
          hp: Math.max(1, Math.ceil(runStats.hp)),
          stacks: { ...(runStats.stacks || {}) }
        };
      }
    }

    function saveAllProgress() {
      const prof = getActiveProfile();
      snapshotCurrentRunToProfile();
      prof.updatedAt = Date.now();
      persistSaveSlots();
      try {
        localStorage.setItem(HIGHSCORE_KEY, String(highScore));
        localStorage.setItem(PLAYTIME_KEY, String(Math.floor(totalPlaytime)));
      } catch (e) {}
    }

    // Top HUD Bar
    const topBar = document.createElement('div');
    topBar.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 54px;
      background: linear-gradient(180deg, rgba(16, 12, 36, 0.96) 0%, rgba(10, 8, 24, 0.92) 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      z-index: 20;
      border-bottom: 1px solid rgba(192, 132, 252, 0.3);
      box-shadow: 0 4px 16px rgba(0,0,0,0.5);
      color: #f8fafc;
    `;

    const statsLeft = document.createElement('div');
    statsLeft.style.cssText = `
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12px;
      font-weight: 800;
      flex-wrap: wrap;
    `;

    const hpBadgeEl = document.createElement('div');
    const waveBadgeEl = document.createElement('div');
    const creditsBadgeEl = document.createElement('div');
    const shardsBadgeEl = document.createElement('div');
    const scoreEl = document.createElement('div');
    const comboBadgeEl = document.createElement('div');
    const bestEl = document.createElement('div');
    const timeEl = document.createElement('div');
    timeEl.style.cssText = 'font-size: 11px; font-weight: 600; color: #94a3b8;';

    statsLeft.appendChild(hpBadgeEl);
    statsLeft.appendChild(waveBadgeEl);
    statsLeft.appendChild(creditsBadgeEl);
    statsLeft.appendChild(shardsBadgeEl);
    statsLeft.appendChild(scoreEl);
    statsLeft.appendChild(comboBadgeEl);
    statsLeft.appendChild(bestEl);
    statsLeft.appendChild(timeEl);

    const controlsRight = document.createElement('div');
    controlsRight.style.cssText = `
      display: flex;
      align-items: center;
      gap: 6px;
    `;

    const btnStyle = `
      background: rgba(168, 85, 247, 0.16);
      color: #f3e8ff;
      border: 1px solid rgba(192, 132, 252, 0.35);
      border-radius: 8px;
      padding: 6px 9px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    `;

    const ultBtn = document.createElement('button');
    ultBtn.style.cssText = btnStyle;

    const upgradePanelBtn = document.createElement('button');
    upgradePanelBtn.textContent = '🛠️ Upgrades';
    upgradePanelBtn.style.cssText = btnStyle;

    const armoryBtn = document.createElement('button');
    armoryBtn.textContent = '🛸 Armory';
    armoryBtn.style.cssText = btnStyle;

    const savesBtn = document.createElement('button');
    savesBtn.textContent = '💾 Saves';
    savesBtn.style.cssText = btnStyle;

    const muteBtn = document.createElement('button');
    muteBtn.textContent = '🔊';
    muteBtn.title = 'Toggle Sound';
    muteBtn.style.cssText = btnStyle;

    const pauseBtn = document.createElement('button');
    pauseBtn.textContent = '⏸';
    pauseBtn.title = 'Pause';
    pauseBtn.style.cssText = btnStyle;

    const restartBtn = document.createElement('button');
    restartBtn.textContent = '↻';
    restartBtn.title = 'Restart New Run';
    restartBtn.style.cssText = btnStyle;

    const fsBtn = document.createElement('button');
    fsBtn.textContent = '⛶';
    fsBtn.title = 'Fullscreen';
    fsBtn.style.cssText = btnStyle;

    controlsRight.appendChild(ultBtn);
    controlsRight.appendChild(upgradePanelBtn);
    controlsRight.appendChild(armoryBtn);
    controlsRight.appendChild(savesBtn);
    controlsRight.appendChild(muteBtn);
    controlsRight.appendChild(pauseBtn);
    controlsRight.appendChild(restartBtn);
    controlsRight.appendChild(fsBtn);

    topBar.appendChild(statsLeft);
    topBar.appendChild(controlsRight);
    container.appendChild(topBar);

    // Canvas Stage
    const stage = document.createElement('div');
    stage.style.cssText = `
      position: absolute;
      top: 54px;
      left: 0;
      right: 0;
      bottom: 0;
      overflow: hidden;
      background: radial-gradient(circle at center, #0e1329 0%, #040611 100%);
    `;
    container.appendChild(stage);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'crosshair';
    stage.appendChild(canvas);

    // Sleek Slide-In Side Upgrade Panel (Keeps Realistic Orbital Space Station visible!)
    const sideUpgradePanel = document.createElement('div');
    sideUpgradePanel.style.cssText = `
      position: absolute;
      top: 54px;
      right: 0;
      bottom: 0;
      width: min(410px, 94vw);
      background: linear-gradient(180deg, rgba(11, 14, 32, 0.96) 0%, rgba(7, 9, 22, 0.97) 100%);
      backdrop-filter: blur(12px);
      border-left: 1.5px solid rgba(56, 189, 248, 0.42);
      box-shadow: -14px 0 40px rgba(0, 0, 0, 0.82);
      z-index: 16;
      display: none;
      flex-direction: column;
      padding: 12px 14px;
      color: #f8fafc;
    `;
    container.appendChild(sideUpgradePanel);

    // Center Modal Overlay (Dedicated Separate Screens: Armory OR Save Slots OR Pause OR Game Over)
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: absolute;
      inset: 0;
      top: 54px;
      background: rgba(5, 7, 20, 0.88);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 17;
      padding: 12px;
      color: #f8fafc;
      overflow-y: auto;
    `;
    container.appendChild(overlay);

    // Hidden File Input for Save JSON Import
    const importInput = document.createElement('input');
    importInput.type = 'file';
    importInput.accept = '.json,application/json';
    importInput.style.display = 'none';
    container.appendChild(importInput);
    let importTargetSlot = 0;

    // Viewport & Geometry
    let width = 800;
    let height = 560;
    let cx = 400;
    let cy = 280;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const CORE_RADIUS = 32;
    const TURRET_ORBIT_R = 56;

    // Game State: 'cover' | 'loading' | 'armory' | 'saves' | 'playing' | 'wave_clear' | 'upgrade' | 'paused' | 'gameover'
    let gameState = 'cover';
    let shopCategory = 'Offense'; // No 'All' tab! Default to 'Offense'
    let introTimer = 0;
    let score = 0;
    let runShardsEarned = 0;
    let wave = 1;
    let turretAngle = 0;
    let fireTimer = 0;
    let pointerPos = { x: 400, y: 200, active: false };
    let keys = {};

    // In-Game Run Economy & Upgrade State
    let runCredits = 0;
    let roundCreditsEarned = 0;
    let lastTurnPayout = {
      waveBase: 0,
      killCredits: 0,
      interest: 0,
      total: 0
    };
    let runStats = createDefaultRunStats();

    // Combo Multiplier & Kill-Streak State
    let comboCount = 0;
    let comboTimer = 0;
    const COMBO_WINDOW = 3.2;

    // Ultimate (Dimensional Rift Nova) State
    let ultCharge = 35;
    let empWaves = [];

    // Entities & Rich Animation Effects
    let bolts = [];
    let enemyProjectiles = [];
    let enemies = [];
    let powerups = [];
    let particles = [];
    let shockRings = [];
    let debrisShards = [];
    let muzzleFlashes = [];
    let hitMarkers = [];
    let warpPortals = [];
    let victorySweep = null;
    let coreHealRipple = 0;
    let coreWarningSparkTimer = 0;
    let lightningArcs = [];
    let floatingTexts = [];
    let stars = [];
    let turretRecoil = 0;
    let screenFlashAlpha = 0;
    let screenFlashColor = '#ffffff';

    // Wave Spawner State
    let enemiesToSpawn = [];
    let spawnTimer = 0;
    let waveBannerTimer = 0;

    // Juice / Feedback
    let shakeTimer = 0;
    let shakeIntensity = 0;
    let corePulse = 0;
    let coreDamageFlash = 0;

    function initStars() {
      stars = [];
      for (let i = 0; i < 120; i++) {
        stars.push({
          x: Math.random(),
          y: Math.random(),
          r: 0.6 + Math.random() * 1.6,
          alpha: 0.25 + Math.random() * 0.7,
          twinkle: Math.random() * Math.PI * 2,
          hue: Math.random() < 0.3 ? '#bae6fd' : Math.random() < 0.55 ? '#e2e8f0' : '#fde68a'
        });
      }
    }

    function drawRoundRect(context, x, y, w, h, r) {
      const radius = Math.max(0, Math.min(r, w / 2, h / 2));
      context.beginPath();
      context.moveTo(x + radius, y);
      context.lineTo(x + w - radius, y);
      context.quadraticCurveTo(x + w, y, x + w, y + radius);
      context.lineTo(x + w, y + h - radius);
      context.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      context.lineTo(x + radius, y + h);
      context.quadraticCurveTo(x, y + h, x, y + h - radius);
      context.lineTo(x, y + radius);
      context.quadraticCurveTo(x, y, x + radius, y);
      context.closePath();
    }

    function getStageCenterX() {
      if (sideUpgradePanel.style.display === 'flex' && width > 640) {
        const panelW = Math.min(410, width * 0.94);
        return Math.max(155, (width - panelW) / 2);
      }
      return width / 2;
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      const cRect = container.getBoundingClientRect();
      const rawW = stage.clientWidth || rect.width || container.clientWidth || cRect.width || window.innerWidth || 800;
      const rawH = stage.clientHeight || rect.height || (container.clientHeight ? container.clientHeight - 54 : 0) || (cRect.height ? cRect.height - 54 : 0) || (window.innerHeight - 54) || 560;
      width = Math.max(320, Math.floor(rawW));
      height = Math.max(260, Math.floor(rawH));
      cx = getStageCenterX();
      cy = height / 2;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(width * dpr);
      const targetH = Math.floor(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function formatPlaytime(seconds) {
      const totalSec = Math.floor(seconds);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      if (hrs > 0) {
        return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
      }
      return `${mins}m ${String(secs).padStart(2, '0')}s`;
    }

    function formatCompactNum(num) {
      if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
      if (num >= 10000) return `${(num / 1000).toFixed(1)}k`;
      return String(Math.floor(num));
    }

    function getComboMultiplier() {
      if (comboCount >= 12) return 3.0;
      if (comboCount >= 7) return 2.0;
      if (comboCount >= 3) return 1.5;
      return 1.0;
    }

    // ×10 Gem (Cosmic Shard) Gain Multiplier!
    function grantCosmicShards(baseAmount) {
      const mult = runStats.shardMult || 1.0;
      const gained = Math.max(10, Math.round(baseAmount * 10 * mult));
      const prof = getActiveProfile();
      prof.shards += gained;
      runShardsEarned += gained;
      saveAllProgress();
      return gained;
    }

    function grantInGameCredits(baseAmount) {
      const mult = runStats.creditMult || 1.0;
      const gained = Math.max(1, Math.round(baseAmount * mult));
      runCredits += gained;
      roundCreditsEarned += gained;
      return gained;
    }

    function updateHud() {
      const prof = getActiveProfile();
      const hpVal = Math.max(0, Math.ceil(runStats.hp ?? 100));
      const maxHpVal = runStats.maxHp ?? 100;
      const hpPct = maxHpVal > 0 ? hpVal / maxHpVal : 1;
      const hpColor = hpPct > 0.5 ? '#4ade80' : hpPct > 0.25 ? '#facc15' : '#f87171';

      hpBadgeEl.innerHTML = `🛡️ <span style="color:${hpColor};">${hpVal}/${maxHpVal}</span>`;
      waveBadgeEl.innerHTML = `🌀 <span style="color:#c084fc;">W${wave}</span>`;
      creditsBadgeEl.innerHTML = `💰 <span style="color:#fbbf24;">${formatCompactNum(runCredits)}</span>`;
      shardsBadgeEl.innerHTML = `💎 <span style="color:#38bdf8;">${prof.shards.toLocaleString()}</span>`;
      scoreEl.innerHTML = `⚡ <span style="color:#fff;">${formatCompactNum(score)}</span>`;

      if (comboCount >= 2) {
        const mult = getComboMultiplier();
        const cColor = mult >= 3 ? '#facc15' : mult >= 2 ? '#fb7185' : '#38bdf8';
        comboBadgeEl.innerHTML = `<span style="background:rgba(255,255,255,0.1); padding:2px 6px; border-radius:99px; color:${cColor}; font-size:10.5px;">🔥 ${comboCount}x</span>`;
      } else {
        comboBadgeEl.innerHTML = '';
      }

      bestEl.innerHTML = `🏆 <span style="color:#facc15;">${formatCompactNum(highScore)}</span>`;
      timeEl.textContent = `⏱ ${formatPlaytime(totalPlaytime)}`;

      const ultPct = Math.min(100, Math.floor(ultCharge));
      if (ultPct >= 100) {
        ultBtn.textContent = '💥 NOVA!';
        ultBtn.style.background = 'linear-gradient(135deg, #9333ea, #ec4899)';
        ultBtn.style.borderColor = '#f5d0fe';
        ultBtn.style.color = '#ffffff';
        ultBtn.style.boxShadow = '0 0 14px rgba(217, 70, 239, 0.75)';
      } else {
        ultBtn.textContent = `💥 ${ultPct}%`;
        ultBtn.style.background = 'rgba(168, 85, 247, 0.14)';
        ultBtn.style.borderColor = 'rgba(192, 132, 252, 0.28)';
        ultBtn.style.color = '#94a3b8';
        ultBtn.style.boxShadow = 'none';
      }

      const ranks = getTotalStationRanks();
      upgradePanelBtn.textContent = `🛠️ Base (${ranks}/${TOTAL_UPGRADE_RANKS})`;
      savesBtn.textContent = `💾 Slot ${activeSlotIdx + 1}`;
    }

    function addScreenShake(intensity, duration) {
      shakeIntensity = Math.max(shakeIntensity, intensity);
      shakeTimer = Math.max(shakeTimer, duration);
    }

    function triggerScreenFlash(color, alpha = 0.28) {
      screenFlashColor = color;
      screenFlashAlpha = Math.max(screenFlashAlpha, alpha);
    }

    function spawnShockRing(x, y, maxR, color, lineWidth = 3, duration = 0.35) {
      shockRings.push({
        x, y, r: 4, maxR, color, lineWidth,
        life: duration, maxLife: duration
      });
    }

    function spawnMuzzleFlash(x, y, angle, color, scale = 1.0) {
      muzzleFlashes.push({
        x, y, angle, color, scale,
        life: 0.08, maxLife: 0.08
      });
    }

    function spawnHitMarker(x, y, color = '#ffffff', isCrit = false) {
      hitMarkers.push({
        x, y, color, isCrit,
        life: 0.18, maxLife: 0.18
      });
    }

    function spawnWarpPortal(x, y, angleToCenter, color) {
      const pad = 18;
      const ex = Math.max(pad, Math.min(width - pad, x));
      const ey = Math.max(pad, Math.min(height - pad, y));
      warpPortals.push({
        x: ex, y: ey, angle: angleToCenter, color,
        life: 0.55, maxLife: 0.55
      });
    }

    function spawnParticles(x, y, color, count, speedScale = 1) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (60 + Math.random() * 190) * speedScale;
        const life = 0.32 + Math.random() * 0.28;
        particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 3,
          color,
          life,
          maxLife: life
        });
      }
    }

    function spawnEnemyDeathDebris(enemy) {
      const shardCount = enemy.isBoss ? 28 : enemy.type === 'scout' ? 6 : 12;
      for (let i = 0; i < shardCount; i++) {
        const ang = (Math.PI * 2 * i) / shardCount + (Math.random() - 0.5) * 0.4;
        const spd = (enemy.isBoss ? 120 : 75) + Math.random() * 185;
        const life = 0.48 + Math.random() * 0.35;
        debrisShards.push({
          x: enemy.x, y: enemy.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: (enemy.r * 0.42) + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
          color: enemy.color,
          sides: enemy.isBoss ? 6 : enemy.type === 'scout' ? 3 : 4,
          life,
          maxLife: life
        });
      }
      spawnShockRing(enemy.x, enemy.y, enemy.r * (enemy.isBoss ? 4.4 : 2.6), enemy.color, enemy.isBoss ? 6 : 3.5, 0.38);
      spawnShockRing(enemy.x, enemy.y, enemy.r * 1.6, '#ffffff', 2.2, 0.24);
      spawnParticles(enemy.x, enemy.y, enemy.color, enemy.isBoss ? 48 : 16, enemy.isBoss ? 1.55 : 1.15);
    }

    function addFloatingText(x, y, text, color = '#ffffff') {
      floatingTexts.push({
        x, y, text, color,
        life: 0.95, maxLife: 0.95
      });
    }

    // Cover & Loading Intro Screens
    function startCoverSequence() {
      gameState = 'cover';
      introTimer = 0;
      overlay.style.display = 'none';
      sideUpgradePanel.style.display = 'none';
      cx = getStageCenterX();
      updateHud();
    }

    function advanceIntro() {
      getAudioCtx();
      if (gameState === 'cover') {
        gameState = 'loading';
        introTimer = 0;
        playSound('powerup');
      } else if (gameState === 'loading') {
        showSaveSlotsScreen();
      }
    }

    function drawCoverScreen(nowSec) {
      drawBackground();

      const nebula = ctx.createRadialGradient(cx, cy, 18, cx, cy, Math.min(width, height) * 0.62);
      nebula.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
      nebula.addColorStop(0.48, 'rgba(168, 85, 247, 0.18)');
      nebula.addColorStop(1, 'rgba(5, 6, 20, 0)');
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      const demoOrbitR = Math.min(185, Math.min(width, height) * 0.34);
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
      ctx.lineWidth = 2;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy, demoOrbitR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const podColors = ['#38bdf8', '#c084fc', '#facc15', '#fb923c', '#2dd4bf', '#f43f5e'];
      for (let i = 0; i < 6; i++) {
        const a = nowSec * 0.85 + (i * Math.PI * 2) / 6;
        const px = cx + Math.cos(a) * demoOrbitR;
        const py = cy + Math.sin(a) * demoOrbitR;
        ctx.fillStyle = podColors[i];
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();

      const cardW = Math.min(540, width - 32);
      const cardH = 340;
      const cardX = cx - cardW / 2;
      const cardY = cy - cardH / 2;

      ctx.save();
      ctx.fillStyle = 'rgba(10, 14, 32, 0.92)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 2;
      drawRoundRect(ctx, cardX, cardY, cardW, cardH, 22);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      drawRoundRect(ctx, cx - 165, cardY + 20, 330, 26, 13);
      ctx.fill();
      ctx.fillStyle = '#bae6fd';
      ctx.font = '800 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ORBITAL STATION EDITION • ×10 GEM REWARDS', cx, cardY + 37);

      const embY = cardY + 78;
      ctx.save();
      ctx.translate(cx, embY);
      ctx.rotate(nowSec * 1.6);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-14, -14, 28, 28);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#e879f9';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.restore();

      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 26;
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 35px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('DIMENSIONAL CORE', cx, cardY + 132);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('INTERSTELLAR STATION DEFENSE', cx, cardY + 160);
      ctx.restore();

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('REALISTIC ORBITAL STATION  •  20 ARMORY WEAPONS  •  FULL RUN SAVES', cx, cardY + 192);

      const pulse = 0.9 + 0.1 * Math.sin(nowSec * 5);
      const btnW = 280;
      const btnH = 48;
      const btnX = cx - btnW / 2;
      const btnY = cardY + 216;

      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.65)';
      ctx.shadowBlur = 20;
      const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
      btnGrad.addColorStop(0, '#0284c7');
      btnGrad.addColorStop(1, '#7c3aed');
      ctx.fillStyle = btnGrad;
      drawRoundRect(ctx, btnX, btnY, btnW, btnH, 12);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 14.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('CLICK OR PRESS SPACE TO LAUNCH', cx, btnY + 29);

      const prof = getActiveProfile();
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`COSMIC SHARDS: ${prof.shards.toLocaleString()} 💎   •   HIGH SCORE: ${highScore.toLocaleString()}`, cx, cardY + 302);
      ctx.restore();
    }

    function drawLoadingScreen(nowSec) {
      drawBackground();
      const duration = 1.4;
      const raw = Math.min(1, introTimer / duration);
      const pct = 1 - Math.pow(1 - raw, 2.2);

      const ringR = 68;
      const ringY = cy - 58;

      ctx.save();
      ctx.translate(cx, ringY);
      ctx.rotate(-nowSec * 1.5);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, ringR + 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.strokeStyle = 'rgba(192, 132, 252, 0.2)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(cx, ringY, ringR, 0, Math.PI * 2);
      ctx.stroke();

      const arcGrad = ctx.createLinearGradient(cx - ringR, ringY - ringR, cx + ringR, ringY + ringR);
      arcGrad.addColorStop(0, '#38bdf8');
      arcGrad.addColorStop(0.5, '#c084fc');
      arcGrad.addColorStop(1, '#f43f5e');
      ctx.strokeStyle = arcGrad;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, ringY, ringR, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
      ctx.stroke();
      ctx.lineCap = 'butt';

      ctx.save();
      ctx.translate(cx, ringY);
      ctx.rotate(nowSec * 2.4);
      const pulse = 1 + Math.sin(nowSec * 9) * 0.08;
      ctx.scale(pulse, pulse);
      const coreGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
      coreGlow.addColorStop(0, '#ffffff');
      coreGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.7)');
      coreGlow.addColorStop(1, 'rgba(192, 132, 252, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.fillRect(-16, -16, 32, 32);
      ctx.strokeRect(-16, -16, 32, 32);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 24px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('DIMENSIONAL CORE: RIFT DEFENSE', cx, ringY + 104);

      const stages = [
        'ASSEMBLING REALISTIC ORBITAL SPACE STATION HULL...',
        'LOADING 3-SLOT PERSISTENT PILOT TELEMETRY...',
        'CALIBRATING ×10 COSMIC SHARD EXTRACTORS...',
        'READY FOR COMMAND DECK LAUNCH...'
      ];
      const stageIdx = Math.min(stages.length - 1, Math.floor(pct * stages.length));
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(stages[stageIdx], cx, ringY + 130);

      const barW = Math.min(360, width - 60);
      const barH = 14;
      const bx = cx - barW / 2;
      const by = ringY + 148;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 1.5;
      drawRoundRect(ctx, bx, by, barW, barH, 7);
      ctx.fill();
      ctx.stroke();

      if (pct > 0.01) {
        const fillW = Math.max(14, (barW - 4) * pct);
        const barGrad = ctx.createLinearGradient(bx, by, bx + barW, by);
        barGrad.addColorStop(0, '#0284c7');
        barGrad.addColorStop(0.55, '#7c3aed');
        barGrad.addColorStop(1, '#38bdf8');
        ctx.fillStyle = barGrad;
        drawRoundRect(ctx, bx + 2, by + 2, fillW, barH - 4, 5);
        ctx.fill();
      }

      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`${Math.round(pct * 100)}% READY`, cx, by + 34);

      if (introTimer >= duration) {
        showSaveSlotsScreen();
      }
    }

    // Wave Composer
    function buildWaveQueue(waveNum) {
      const queue = [];

      if (waveNum % 5 === 0) {
        if (waveNum >= 35 && waveNum % 15 === 0) {
          queue.push('boss_void_titan');
          queue.push('boss_leviathan');
        } else if (waveNum >= 20 && waveNum % 10 === 0) {
          queue.push('boss_leviathan');
          if (waveNum >= 40) queue.push('boss_overlord');
        } else if (waveNum % 10 === 0) {
          queue.push('boss_overlord');
        } else {
          queue.push('boss_dreadnought');
          if (waveNum >= 30) queue.push('boss_overlord');
        }

        const escortCount = Math.min(34, 5 + Math.floor(waveNum * 0.65));
        for (let i = 0; i < escortCount; i++) {
          if (waveNum >= 15 && i % 4 === 0) queue.push('carrier');
          else if (waveNum >= 12 && i % 3 === 0) queue.push('void_weaver');
          else if (waveNum >= 8 && i % 2 === 0) queue.push('juggernaut');
          else queue.push(i % 2 === 0 ? 'vanguard' : 'stalker');
        }
        return queue;
      }

      const scoutCount = Math.min(36, 5 + Math.floor(waveNum * 1.1));
      const hexCount = waveNum >= 2 ? Math.min(18, Math.floor((waveNum - 1) * 0.52)) : 0;
      const stalkerCount = waveNum >= 2 ? Math.min(22, Math.floor(waveNum * 0.55)) : 0;
      const bomberCount = waveNum >= 3 ? Math.min(16, Math.floor((waveNum - 1) * 0.42)) : 0;
      const vanguardCount = waveNum >= 4 ? Math.min(15, Math.floor((waveNum - 2) * 0.38)) : 0;
      const juggernautCount = waveNum >= 7 ? Math.min(14, Math.floor((waveNum - 5) * 0.34)) : 0;
      const weaverCount = waveNum >= 10 ? Math.min(14, Math.floor((waveNum - 8) * 0.32)) : 0;
      const carrierCount = waveNum >= 14 ? Math.min(10, Math.floor((waveNum - 12) * 0.26)) : 0;

      for (let i = 0; i < scoutCount; i++) queue.push('scout');
      for (let i = 0; i < hexCount; i++) queue.push('hexagon');
      for (let i = 0; i < stalkerCount; i++) queue.push('stalker');
      for (let i = 0; i < bomberCount; i++) queue.push('bomber');
      for (let i = 0; i < vanguardCount; i++) queue.push('vanguard');
      for (let i = 0; i < juggernautCount; i++) queue.push('juggernaut');
      for (let i = 0; i < weaverCount; i++) queue.push('void_weaver');
      for (let i = 0; i < carrierCount; i++) queue.push('carrier');

      for (let i = queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [queue[i], queue[j]] = [queue[j], queue[i]];
      }
      return queue;
    }

    function getEnemyWaveScale(w) {
      return 1 + (w - 1) * 0.17 + Math.pow(Math.max(0, w - 1), 1.46) * 0.05;
    }

    function spawnEnemy(type, customPos = null) {
      const angle = Math.random() * Math.PI * 2;
      const spawnDist = Math.hypot(Math.max(cx, width - cx), cy) + 42;
      const x = customPos ? customPos.x : cx + Math.cos(angle) * spawnDist;
      const y = customPos ? customPos.y : cy + Math.sin(angle) * spawnDist;
      const waveScale = getEnemyWaveScale(wave);
      const creditScale = 1 + (wave - 1) * 0.22 + Math.pow(Math.max(0, wave - 1), 1.32) * 0.04;

      const colorMap = {
        scout: '#fb7185',
        hexagon: '#f59e0b',
        mini_hex: '#fbbf24',
        stalker: '#22d3ee',
        bomber: '#a855f7',
        vanguard: '#f43f5e',
        juggernaut: '#f97316',
        void_weaver: '#818cf8',
        carrier: '#10b981',
        boss_dreadnought: '#f43f5e',
        boss_overlord: '#d946ef',
        boss_leviathan: '#38bdf8',
        boss_void_titan: '#facc15'
      };
      const portalColor = colorMap[type] || '#38bdf8';

      if (!customPos) {
        spawnWarpPortal(x, y, Math.atan2(cy - y, cx - x), portalColor);
      }
      spawnShockRing(x, y, type.startsWith('boss') ? 76 : 28, portalColor, 2.5, 0.28);

      if (type === 'scout') {
        enemies.push({
          type: 'scout', x, y, r: 13,
          hp: Math.round(24 * waveScale), maxHp: Math.round(24 * waveScale),
          shield: 0, maxShield: 0,
          speed: Math.min(210, 92 + wave * 2.2),
          coreDmg: Math.round(8 + wave * 0.55),
          scoreVal: Math.round(15 * (1 + wave * 0.1)),
          creditVal: Math.round(8 * creditScale),
          ultVal: 7, color: '#fb7185', rot: Math.random() * Math.PI * 2,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'stalker') {
        enemies.push({
          type: 'stalker', x, y, r: 14,
          hp: Math.round(38 * waveScale), maxHp: Math.round(38 * waveScale),
          shield: 0, maxShield: 0,
          speed: Math.min(220, 100 + wave * 2.1),
          coreDmg: Math.round(11 + wave * 0.65),
          scoreVal: Math.round(28 * (1 + wave * 0.1)),
          creditVal: Math.round(13 * creditScale),
          ultVal: 10, color: '#22d3ee', rot: Math.random() * Math.PI * 2,
          blinkCooldown: 2.0 + Math.random() * 1.2,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'hexagon') {
        enemies.push({
          type: 'hexagon', x, y, r: 20,
          hp: Math.round(66 * waveScale), maxHp: Math.round(66 * waveScale),
          shield: 0, maxShield: 0,
          speed: Math.min(136, 56 + wave * 1.4),
          coreDmg: Math.round(14 + wave * 0.8),
          scoreVal: Math.round(35 * (1 + wave * 0.1)),
          creditVal: Math.round(16 * creditScale),
          ultVal: 13, color: '#f59e0b', rot: Math.random() * Math.PI * 2,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'mini_hex') {
        enemies.push({
          type: 'mini_hex', x, y, r: 12,
          hp: Math.round(28 * waveScale), maxHp: Math.round(28 * waveScale),
          shield: 0, maxShield: 0,
          speed: Math.min(176, 82 + wave * 1.7),
          coreDmg: Math.round(7 + wave * 0.45),
          scoreVal: Math.round(15 * (1 + wave * 0.1)),
          creditVal: Math.round(6 * creditScale),
          ultVal: 6, color: '#fbbf24', rot: Math.random() * Math.PI * 2,
          trail: [], hitFlash: 0, spawnScale: 0.2, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'bomber') {
        const sh = Math.round(55 * waveScale);
        enemies.push({
          type: 'bomber', x, y, r: 22,
          hp: Math.round(65 * waveScale), maxHp: Math.round(65 * waveScale),
          shield: sh, maxShield: sh,
          speed: Math.min(120, 48 + wave * 1.25),
          coreDmg: Math.round(20 + wave * 0.9),
          scoreVal: Math.round(55 * (1 + wave * 0.1)),
          creditVal: Math.round(22 * creditScale),
          ultVal: 18, color: '#a855f7', rot: Math.random() * Math.PI * 2,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'vanguard') {
        const sh = Math.round(72 * waveScale);
        enemies.push({
          type: 'vanguard', x, y, r: 23,
          hp: Math.round(90 * waveScale), maxHp: Math.round(90 * waveScale),
          shield: sh, maxShield: sh,
          speed: Math.min(110, 48 + wave * 1.1),
          stopRange: 195 + Math.random() * 45,
          fireCooldown: 2.3,
          orbitDir: Math.random() < 0.5 ? 1 : -1,
          coreDmg: Math.round(16 + wave * 0.8),
          scoreVal: Math.round(75 * (1 + wave * 0.1)),
          creditVal: Math.round(28 * creditScale),
          ultVal: 22, color: '#f43f5e', rot: Math.random() * Math.PI * 2,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'juggernaut') {
        const sh = Math.round(150 * waveScale);
        enemies.push({
          type: 'juggernaut', x, y, r: 28,
          hp: Math.round(195 * waveScale), maxHp: Math.round(195 * waveScale),
          shield: sh, maxShield: sh,
          shieldRegenRate: 14 * waveScale,
          speed: Math.min(82, 34 + wave * 0.75),
          coreDmg: Math.round(32 + wave * 1.2),
          scoreVal: Math.round(130 * (1 + wave * 0.12)),
          creditVal: Math.round(46 * creditScale),
          ultVal: 28, color: '#f97316', rot: 0,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'void_weaver') {
        const sh = Math.round(115 * waveScale);
        enemies.push({
          type: 'void_weaver', x, y, r: 24,
          hp: Math.round(135 * waveScale), maxHp: Math.round(135 * waveScale),
          shield: sh, maxShield: sh,
          speed: Math.min(128, 54 + wave * 1.15),
          stopRange: 230 + Math.random() * 40,
          orbitDir: Math.random() < 0.5 ? 1 : -1,
          blinkCooldown: 3.1,
          fireCooldown: 2.1,
          coreDmg: Math.round(24 + wave * 0.95),
          scoreVal: Math.round(145 * (1 + wave * 0.12)),
          creditVal: Math.round(52 * creditScale),
          ultVal: 30, color: '#818cf8', rot: 0,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type === 'carrier') {
        const sh = Math.round(180 * waveScale);
        enemies.push({
          type: 'carrier', x, y, r: 30,
          hp: Math.round(240 * waveScale), maxHp: Math.round(240 * waveScale),
          shield: sh, maxShield: sh,
          speed: Math.min(76, 32 + wave * 0.7),
          stopRange: 265,
          orbitDir: Math.random() < 0.5 ? 1 : -1,
          summonCooldown: 4.2,
          coreDmg: Math.round(35 + wave * 1.25),
          scoreVal: Math.round(170 * (1 + wave * 0.12)),
          creditVal: Math.round(62 * creditScale),
          ultVal: 34, color: '#10b981', rot: 0,
          trail: [], hitFlash: 0, spawnScale: 0.1, slowTimer: 0, burnTimer: 0, burnDps: 0
        });
      } else if (type.startsWith('boss_')) {
        const bossConfigs = {
          boss_dreadnought: { name: 'RIFT DREADNOUGHT', hpM: 640, shM: 260, r: 38, col: '#f43f5e', shardBase: 14, credBase: 185 },
          boss_overlord: { name: 'DIMENSIONAL OVERLORD', hpM: 980, shM: 450, r: 44, col: '#d946ef', shardBase: 22, credBase: 275 },
          boss_leviathan: { name: 'COSMIC LEVIATHAN', hpM: 1480, shM: 720, r: 50, col: '#38bdf8', shardBase: 32, credBase: 390 },
          boss_void_titan: { name: 'ETERNAL VOID TITAN', hpM: 2200, shM: 1100, r: 56, col: '#facc15', shardBase: 45, credBase: 540 }
        };
        const cfg = bossConfigs[type] || bossConfigs.boss_dreadnought;
        const baseHp = cfg.hpM * waveScale;
        const baseSh = cfg.shM * waveScale;
        playSound('boss_warn');
        triggerScreenFlash(cfg.col, 0.35);
        addScreenShake(15, 0.48);
        addFloatingText(cx, cy - 135, `⚠️ BOSS: ${cfg.name}!`, cfg.col);

        enemies.push({
          type,
          isBoss: true,
          bossName: cfg.name,
          x, y,
          r: cfg.r,
          hp: Math.round(baseHp),
          maxHp: Math.round(baseHp),
          shield: Math.round(baseSh),
          maxShield: Math.round(baseSh),
          shieldRegenRate: type === 'boss_void_titan' ? 28 * waveScale : 0,
          speed: 35 + Math.min(22, wave * 0.38),
          stopRange: 220,
          orbitDir: 1,
          fireCooldown: 1.65,
          summonCooldown: 5.0,
          coreDmg: Math.round(50 + wave * 1.6),
          scoreVal: Math.round(cfg.hpM * 0.7 * (1 + wave * 0.12)),
          creditVal: Math.round(cfg.credBase * creditScale),
          shardVal: cfg.shardBase + Math.floor(wave * 0.45),
          ultVal: 55,
          color: cfg.col,
          rot: 0,
          trail: [],
          hitFlash: 0,
          spawnScale: 0.2,
          slowTimer: 0,
          burnTimer: 0,
          burnDps: 0
        });
      }
    }

    function maybeDropPowerup(x, y) {
      if (Math.random() > 0.15 || powerups.length >= 3) return;
      const types = ['triple', 'rapid', 'repair'];
      const chosen = types[Math.floor(Math.random() * types.length)];
      const orbitDist = 96 + Math.random() * 55;
      const orbitAngle = Math.atan2(y - cy, x - cx);
      powerups.push({
        type: chosen,
        orbitDist,
        orbitAngle,
        orbitSpeed: (Math.random() < 0.5 ? 1 : -1) * 0.65,
        x: cx + Math.cos(orbitAngle) * orbitDist,
        y: cy + Math.sin(orbitAngle) * orbitDist,
        r: 13,
        life: 14.0
      });
    }

    function collectPowerup(p) {
      playSound('powerup');
      if (p.type === 'triple') {
        runStats.tempTripleTimer = 7.5;
        addFloatingText(p.x, p.y - 10, 'TRIPLE SHOT!', '#38bdf8');
        spawnShockRing(p.x, p.y, 44, '#38bdf8', 3, 0.3);
      } else if (p.type === 'rapid') {
        runStats.tempRapidTimer = 7.5;
        addFloatingText(p.x, p.y - 10, 'RAPID OVERDRIVE!', '#facc15');
        spawnShockRing(p.x, p.y, 44, '#facc15', 3, 0.3);
      } else if (p.type === 'repair') {
        const heal = Math.round(25 + runStats.maxHp * 0.12);
        runStats.hp = Math.min(runStats.maxHp, runStats.hp + heal);
        coreHealRipple = 1.0;
        addFloatingText(p.x, p.y - 10, `+${heal} STATION HP`, '#4ade80');
        spawnShockRing(cx, cy, CORE_RADIUS + 34, '#4ade80', 4, 0.45);
      }
      spawnParticles(p.x, p.y, '#ffffff', 14, 1.0);
      updateHud();
    }

    // Ultimate Ability: Dimensional Rift Nova
    function triggerEmpNova() {
      if (gameState !== 'playing' || ultCharge < 100) return;
      ultCharge = 0;
      const maxR = Math.min(width, height) * 0.55;
      empWaves.push({
        r: CORE_RADIUS,
        maxR,
        speed: 680,
        alpha: 1,
        hitSet: new Set()
      });
      enemyProjectiles = [];
      playSound('emp');
      triggerScreenFlash('#c084fc', 0.34);
      addScreenShake(13, 0.42);
      addFloatingText(cx, cy - 48, '💥 DIMENSIONAL RIFT NOVA!', '#e879f9');
      spawnParticles(cx, cy, '#c084fc', 38, 1.55);
      spawnShockRing(cx, cy, maxR * 0.78, '#ffffff', 4, 0.45);
      updateHud();
    }

    function damageEnemy(enemy, rawDamage, sourceColor = '#38bdf8', allowChain = false, impactAngle = null, isCrit = false) {
      if (enemy.hp <= 0) return;

      enemy.hitFlash = 1.0;
      spawnHitMarker(enemy.x, enemy.y, isCrit ? '#facc15' : sourceColor, isCrit || rawDamage >= 45);

      if (impactAngle !== null && !enemy.isBoss && enemy.type !== 'juggernaut') {
        const kb = enemy.type === 'scout' ? 6 : 3;
        enemy.x += Math.cos(impactAngle) * kb;
        enemy.y += Math.sin(impactAngle) * kb;
      }

      if (runStats.cryoDuration > 0) {
        enemy.slowTimer = Math.max(enemy.slowTimer, runStats.cryoDuration);
      }
      if (runStats.burnMult > 0) {
        enemy.burnTimer = 3.0;
        enemy.burnDps = Math.max(enemy.burnDps, rawDamage * runStats.burnMult);
      }

      const prof = getActiveProfile();
      const wep = WEAPONS[prof.equippedWeapon];

      let dmg = rawDamage;
      if (enemy.shield > 0) {
        const shieldMult = wep.id === 'rail' || wep.id === 'prism' || wep.id === 'needle_piercer' ? 1.4 : 1.0;
        const absorbed = Math.min(enemy.shield, dmg * shieldMult);
        enemy.shield -= absorbed;
        dmg -= absorbed / shieldMult;
        spawnParticles(enemy.x, enemy.y, '#60a5fa', 5, 0.7);
        spawnShockRing(enemy.x, enemy.y, enemy.r + 12, '#60a5fa', 2.5, 0.2);
        if (enemy.shield <= 0) {
          addFloatingText(enemy.x, enemy.y - 16, 'SHIELD SHATTERED!', '#93c5fd');
          spawnShockRing(enemy.x, enemy.y, enemy.r + 26, '#93c5fd', 3.5, 0.32);
        }
      }

      if (dmg > 0) {
        enemy.hp -= dmg;
        spawnParticles(enemy.x, enemy.y, isCrit ? '#facc15' : sourceColor, isCrit ? 7 : 4, 0.65);
      }

      // Lightning Chain Logic
      const totalChains = allowChain ? wep.chain + runStats.bonusChain : 0;
      if (totalChains > 0) {
        let currentSource = enemy;
        const visited = new Set([enemy]);
        for (let c = 0; c < totalChains; c++) {
          let nearest = null;
          let nearestDist = 158;
          for (const other of enemies) {
            if (other.hp > 0 && !visited.has(other)) {
              const d = Math.hypot(other.x - currentSource.x, other.y - currentSource.y);
              if (d < nearestDist) {
                nearestDist = d;
                nearest = other;
              }
            }
          }
          if (!nearest) break;
          visited.add(nearest);
          nearest.slowTimer = Math.max(nearest.slowTimer, 1.3);
          lightningArcs.push({
            x1: currentSource.x, y1: currentSource.y,
            x2: nearest.x, y2: nearest.y,
            life: 0.16
          });
          spawnShockRing(nearest.x, nearest.y, 18, '#facc15', 2, 0.2);
          damageEnemy(nearest, rawDamage * 0.6, '#facc15', false);
          currentSource = nearest;
        }
      }

      // Check Enemy Destruction
      if (enemy.hp <= 0) {
        playSound('enemy_die');
        comboCount += 1;
        comboTimer = COMBO_WINDOW;
        const mult = getComboMultiplier();
        const gainedScore = Math.round(enemy.scoreVal * mult);
        score += gainedScore;

        if (score > highScore) highScore = score;
        if (score > prof.bestScore) prof.bestScore = score;
        if (enemy.isBoss) {
          prof.bossesDefeated = (prof.bossesDefeated || 0) + 1;
          triggerScreenFlash('#facc15', 0.35);
        }

        const gainedCredits = grantInGameCredits(enemy.creditVal || 8);
        // ×10 Gem Drops on Bosses, Elites, and 18% of standard enemies!
        let gainedShards = 0;
        if (enemy.isBoss) {
          gainedShards = grantCosmicShards(enemy.shardVal);
        } else if (enemy.type === 'juggernaut' || enemy.type === 'void_weaver' || enemy.type === 'carrier') {
          gainedShards = grantCosmicShards(2);
        } else if (Math.random() < 0.18) {
          gainedShards = grantCosmicShards(1);
        }
        saveAllProgress();

        ultCharge = Math.min(100, ultCharge + enemy.ultVal * runStats.ultChargeMult);
        spawnEnemyDeathDebris(enemy);

        const label = gainedShards > 0
          ? `${enemy.isBoss ? 'BOSS SLAIN! ' : ''}+${gainedCredits}💰 +${gainedShards}💎`
          : `+${gainedCredits}💰`;
        addFloatingText(enemy.x, enemy.y - 10, label, gainedShards > 0 ? '#38bdf8' : '#fde047');
        addScreenShake(enemy.isBoss ? 16 : enemy.type === 'scout' ? 2.5 : 5, enemy.isBoss ? 0.5 : 0.15);
        maybeDropPowerup(enemy.x, enemy.y);

        if (enemy.type === 'hexagon') {
          const perpAngle = Math.atan2(enemy.y - cy, enemy.x - cx) + Math.PI / 2;
          spawnEnemy('mini_hex', {
            x: enemy.x + Math.cos(perpAngle) * 16,
            y: enemy.y + Math.sin(perpAngle) * 16
          });
          spawnEnemy('mini_hex', {
            x: enemy.x - Math.cos(perpAngle) * 16,
            y: enemy.y - Math.sin(perpAngle) * 16
          });
        }
        updateHud();
      } else {
        playSound('hit');
      }
    }

    function fireTurretVolley() {
      const prof = getActiveProfile();
      const wep = WEAPONS[prof.equippedWeapon];
      const baseDmg = wep.damage * runStats.damageMult;
      const totalPierce = wep.pierce + runStats.bonusPierce;
      const projectileCount = wep.pellets + runStats.extraProjectiles + (runStats.tempTripleTimer > 0 ? 2 : 0);
      const fanSpread = projectileCount > 1 ? (wep.fanSpread || 0.11) : 0;
      const totalSplash = ((wep.splashRadius || 0) + runStats.bonusSplashRadius) * runStats.splashMult;

      turretRecoil = wep.sfx === 'shoot_heavy' ? 8.5 : wep.sfx === 'shoot_rail' ? 7.0 : 3.6;
      playSound(wep.sfx || 'shoot_rapid');

      const spawnBolt = (angle, dmgMult = 1.0, radiusScale = 1.0) => {
        const jitter = (Math.random() - 0.5) * wep.spread;
        const finalAngle = angle + jitter;
        const muzzleDist = TURRET_ORBIT_R + 18;
        const mx = cx + Math.cos(finalAngle) * muzzleDist;
        const my = cy + Math.sin(finalAngle) * muzzleDist;
        const isCrit = Math.random() < runStats.critChance;
        const boltDamage = baseDmg * dmgMult * (isCrit ? 2.6 : 1.0);
        const boltSpeed = wep.speed * runStats.projSpeedMult;

        spawnMuzzleFlash(mx, my, finalAngle, isCrit ? '#facc15' : wep.color, radiusScale);
        spawnParticles(mx, my, wep.color, 2, 0.45);

        bolts.push({
          x: mx, y: my,
          vx: Math.cos(finalAngle) * boltSpeed,
          vy: Math.sin(finalAngle) * boltSpeed,
          damage: boltDamage,
          isCrit,
          pierceLeft: totalPierce,
          splashRadius: totalSplash,
          hitEnemies: new Set(),
          trail: [{ x: mx, y: my }],
          color: isCrit ? '#facc15' : wep.color,
          r: wep.projRadius * radiusScale * (isCrit ? 1.18 : 1.0),
          isRail: wep.sfx === 'shoot_rail' || wep.sfx === 'shoot_beam',
          isTesla: wep.sfx === 'shoot_tesla',
          isSingularity: wep.sfx === 'shoot_heavy',
          life: 1.55
        });
      };

      for (let i = 0; i < projectileCount; i++) {
        const offset = (i - (projectileCount - 1) / 2) * fanSpread;
        spawnBolt(turretAngle + offset, 1.0, 1.0);
      }

      if (runStats.rearCannons > 0) {
        const rearCount = runStats.rearCannons;
        for (let i = 0; i < rearCount; i++) {
          const offset = (i - (rearCount - 1) / 2) * 0.16;
          spawnBolt(turretAngle + Math.PI + offset, 0.75, 0.88);
        }
      }
    }

    function updateDrones(dt) {
      if (runStats.drones <= 0) return;
      runStats.droneAngle += dt * 1.65;
      runStats.droneFireTimer -= dt;

      if (runStats.droneFireTimer <= 0 && enemies.length > 0) {
        runStats.droneFireTimer = 0.52 / runStats.droneRateMult;
        for (let d = 0; d < runStats.drones; d++) {
          const ang = runStats.droneAngle + (d * Math.PI * 2) / runStats.drones;
          const dx = cx + Math.cos(ang) * (TURRET_ORBIT_R + 34);
          const dy = cy + Math.sin(ang) * (TURRET_ORBIT_R + 34);

          let target = null;
          let bestDist = 440;
          for (const e of enemies) {
            if (e.hp <= 0) continue;
            const dist = Math.hypot(e.x - dx, e.y - dy);
            if (dist < bestDist) {
              bestDist = dist;
              target = e;
            }
          }
          if (target) {
            const aim = Math.atan2(target.y - dy, target.x - dx);
            spawnMuzzleFlash(dx, dy, aim, '#4ade80', 0.75);
            bolts.push({
              x: dx, y: dy,
              vx: Math.cos(aim) * 690,
              vy: Math.sin(aim) * 690,
              damage: 18 * runStats.damageMult * runStats.droneDmgMult,
              isCrit: false,
              pierceLeft: 0,
              splashRadius: runStats.bonusSplashRadius * 0.5,
              hitEnemies: new Set(),
              trail: [{ x: dx, y: dy }],
              color: '#4ade80',
              r: 4.0,
              isRail: false, isTesla: false, isSingularity: false,
              life: 1.2
            });
          }
        }
      }
    }

    // End-of-Turn Credit & ×10 Shard Payout + Auto-Save Wave Checkpoint!
    function triggerWaveClearSweep() {
      gameState = 'wave_clear';
      playSound('wave_clear');

      const rawWaveBase = 110 + wave * 68 + Math.pow(wave, 1.85) * 4.2;
      const waveBaseCredits = grantInGameCredits(rawWaveBase);
      const interestCredits = Math.floor(runCredits * (runStats.interestRate || 0));
      if (interestCredits > 0) {
        runCredits += interestCredits;
      }

      lastTurnPayout = {
        waveBase: waveBaseCredits,
        killCredits: roundCreditsEarned,
        interest: interestCredits,
        total: waveBaseCredits + roundCreditsEarned + interestCredits
      };

      // ×10 Gems per wave clear!
      const baseShards = (wave % 5 === 0 ? 5 : 2) + Math.floor(wave * 0.25);
      const waveBonusShards = grantCosmicShards(baseShards);
      const prof = getActiveProfile();
      if (wave + 1 > prof.bestWave) prof.bestWave = wave + 1;
      saveAllProgress();

      victorySweep = {
        r: CORE_RADIUS,
        maxR: Math.hypot(Math.max(cx, width - cx), cy) + 60,
        timer: 0.72
      };
      spawnShockRing(cx, cy, 260, '#facc15', 4.5, 0.58);
      addFloatingText(
        cx,
        cy - 58,
        `WAVE ${wave} CLEAR! +${waveBaseCredits + interestCredits}💰 +${waveBonusShards}💎`,
        '#facc15'
      );
      updateHud();
    }

    // Sleek Slide-In Side Upgrade Panel (No 'All' Tab + Concise Stat Descriptions + High-Tech Orbital Styling!)
    function renderSideUpgradePanel(isBetweenWaves = true) {
      const totalPurchasedRanks = getTotalStationRanks();
      const maxPct = Math.min(100, Math.round((totalPurchasedRanks / TOTAL_UPGRADE_RANKS) * 100));
      const stationTier = getStationTierTitle(totalPurchasedRanks);
      const categories = ['Offense', 'Tech', 'Drones', 'Defense', 'Economy'];
      if (!categories.includes(shopCategory)) shopCategory = 'Offense';
      const visibleUpgrades = CREDIT_UPGRADES.filter((u) => u.cat === shopCategory);

      sideUpgradePanel.style.display = 'flex';
      resize();

      sideUpgradePanel.innerHTML = `
        <!-- Orbital Engineering Dock Header -->
        <div style="background: linear-gradient(135deg, rgba(14, 116, 144, 0.28), rgba(109, 40, 217, 0.28)); border: 1px solid rgba(56, 189, 248, 0.45); border-radius: 12px; padding: 10px 12px; margin-bottom: 9px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.12);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 9.5px; font-weight: 900; letter-spacing: 0.08em; color: #38bdf8; text-transform: uppercase;">
              🛰️ ${stationTier}
            </span>
            <span style="font-size: 10px; font-weight: 800; color: #e2e8f0; background: rgba(15, 23, 42, 0.7); padding: 2px 7px; border-radius: 99px; border: 1px solid rgba(56, 189, 248, 0.3);">
              ${totalPurchasedRanks}/${TOTAL_UPGRADE_RANKS} (${maxPct}%)
            </span>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 7px;">
            <div>
              <div style="font-size: 10px; color: #94a3b8; font-weight: 700;">
                ${isBetweenWaves ? `Wave ${wave} Saved • Payout: +${lastTurnPayout.total.toLocaleString()}💰` : `Active Wave ${wave} Engineering Bay`}
              </div>
              <div style="font-size: 18px; font-weight: 900; color: #facc15; text-shadow: 0 0 12px rgba(250, 204, 21, 0.35);">💰 ${runCredits.toLocaleString()}</div>
            </div>
            ${!isBetweenWaves ? `
              <button id="dc-close-dock-btn" style="padding: 5px 9px; border-radius: 7px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.1); color: #fff; font-size: 10.5px; font-weight: 800; cursor: pointer;">✕ Close</button>
            ` : ''}
          </div>
        </div>

        <!-- 5 Category Tabs (No 'All' Tab) -->
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin-bottom: 9px; background: rgba(15, 23, 42, 0.8); padding: 4px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.08);">
          ${categories.map((cat) => `
            <button class="dc-shop-cat" data-cat="${cat}" style="
              padding: 6px 4px;
              border-radius: 7px;
              border: 1px solid ${shopCategory === cat ? '#38bdf8' : 'transparent'};
              background: ${shopCategory === cat ? 'linear-gradient(135deg, rgba(2, 132, 199, 0.45), rgba(124, 58, 237, 0.45))' : 'transparent'};
              color: ${shopCategory === cat ? '#ffffff' : '#94a3b8'};
              font-size: 10px;
              font-weight: 800;
              cursor: pointer;
              transition: all 0.15s ease;
            ">${cat}</button>
          `).join('')}
        </div>

        <!-- Cool Tactical Upgrade Cards (Short, Crisp What-It-Does Stats + Rank Progress Bar) -->
        <div id="dc-upgrade-grid" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; padding-right: 4px; margin-bottom: 10px;">
          ${visibleUpgrades.map((u) => {
            const curRank = runStats.stacks[u.id] || 0;
            const isMaxed = curRank >= u.maxStacks;
            const cost = getUpgradeCost(u);
            const canAfford = !isMaxed && runCredits >= cost;
            const pctFill = Math.round((curRank / u.maxStacks) * 100);

            return `
              <div style="
                position: relative;
                overflow: hidden;
                background: ${isMaxed ? 'linear-gradient(135deg, rgba(6, 78, 59, 0.55), rgba(15, 23, 42, 0.9))' : canAfford ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.96))' : 'rgba(12, 16, 33, 0.82)'};
                border: 1px solid ${isMaxed ? 'rgba(74, 222, 128, 0.6)' : canAfford ? 'rgba(56, 189, 248, 0.48)' : 'rgba(255, 255, 255, 0.08)'};
                border-left: 3.5px solid ${isMaxed ? '#4ade80' : u.color};
                border-radius: 10px;
                padding: 9px 10px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 9px;
                box-shadow: ${canAfford ? '0 4px 14px rgba(2, 132, 199, 0.15)' : 'none'};
              ">
                <div style="flex: 1; min-width: 0; text-align: left;">
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <div style="width: 26px; height: 26px; border-radius: 7px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0;">
                      ${u.icon}
                    </div>
                    <div style="min-width: 0; flex: 1;">
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                        <span style="font-size: 12px; font-weight: 800; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${u.name}</span>
                        <span style="font-size: 9.5px; font-weight: 800; color: ${isMaxed ? '#4ade80' : u.color}; background: rgba(0,0,0,0.35); padding: 1px 6px; border-radius: 6px; flex-shrink: 0;">
                          ${curRank}/${u.maxStacks}
                        </span>
                      </div>
                      <div style="font-size: 11px; font-weight: 700; color: #e2e8f0; margin-top: 2px;">
                        ${u.statText}
                      </div>
                    </div>
                  </div>

                  <!-- Visual Rank Progress Bar -->
                  <div style="height: 3.5px; background: rgba(255,255,255,0.08); border-radius: 99px; margin-top: 6px; overflow: hidden;">
                    <div style="width: ${pctFill}%; height: 100%; background: ${isMaxed ? '#4ade80' : u.color}; border-radius: 99px;"></div>
                  </div>
                </div>

                <button class="dc-buy-upg" data-id="${u.id}" ${!canAfford ? 'disabled' : ''} style="
                  flex-shrink: 0;
                  min-width: 82px;
                  padding: 8px 8px;
                  border-radius: 8px;
                  border: 1px solid ${isMaxed ? 'rgba(74, 222, 128, 0.4)' : canAfford ? 'rgba(250, 204, 21, 0.6)' : 'rgba(255,255,255,0.08)'};
                  font-size: 11px;
                  font-weight: 900;
                  cursor: ${canAfford ? 'pointer' : 'not-allowed'};
                  background: ${isMaxed ? 'rgba(74, 222, 128, 0.16)' : canAfford ? 'linear-gradient(135deg, #f59e0b, #eab308)' : 'rgba(255,255,255,0.05)'};
                  color: ${isMaxed ? '#4ade80' : canAfford ? '#0f172a' : '#475569'};
                  box-shadow: ${canAfford ? '0 3px 10px rgba(245, 158, 11, 0.3)' : 'none'};
                ">
                  ${isMaxed ? 'MAXED' : `${cost.toLocaleString()} 💰`}
                </button>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Bottom Launch / Resume Button -->
        ${isBetweenWaves ? `
          <button id="dc-next-wave-btn" style="width: 100%; padding: 11px 14px; font-size: 13.5px; font-weight: 900; color: #fff; background: linear-gradient(135deg, #0284c7, #7c3aed); border: none; border-radius: 11px; cursor: pointer; box-shadow: 0 8px 22px rgba(2, 132, 199, 0.45);">
            ▶ LAUNCH WAVE ${wave + 1} ${(wave + 1) % 5 === 0 ? '⚠️ (BOSS!)' : ''} [ENTER]
          </button>
        ` : `
          <button id="dc-resume-combat-btn" style="width: 100%; padding: 10px 14px; font-size: 13px; font-weight: 900; color: #fff; background: linear-gradient(135deg, #0284c7, #7c3aed); border: none; border-radius: 11px; cursor: pointer;">
            ▶ RESUME COMBAT [U]
          </button>
        `}
      `;

      sideUpgradePanel.querySelectorAll('.dc-shop-cat').forEach((btn) => {
        btn.addEventListener('click', () => {
          shopCategory = btn.getAttribute('data-cat');
          renderSideUpgradePanel(isBetweenWaves);
        });
      });

      sideUpgradePanel.querySelectorAll('.dc-buy-upg').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          buyCreditUpgrade(id, isBetweenWaves);
        });
      });

      const nextWaveBtn = sideUpgradePanel.querySelector('#dc-next-wave-btn');
      if (nextWaveBtn) nextWaveBtn.addEventListener('click', startNextWave);

      const closeDockBtn = sideUpgradePanel.querySelector('#dc-close-dock-btn');
      const resumeCombatBtn = sideUpgradePanel.querySelector('#dc-resume-combat-btn');
      if (closeDockBtn) closeDockBtn.addEventListener('click', closeSideUpgradePanel);
      if (resumeCombatBtn) resumeCombatBtn.addEventListener('click', closeSideUpgradePanel);
    }

    function openUpgradeShop() {
      gameState = 'upgrade';
      overlay.style.display = 'none';
      if (runStats.waveRegen > 0) {
        const before = runStats.hp;
        runStats.hp = Math.min(runStats.maxHp, runStats.hp + runStats.waveRegen);
        if (runStats.hp > before) coreHealRipple = 1.0;
      }
      saveAllProgress();
      updateHud();
      renderSideUpgradePanel(true);
    }

    function toggleSideUpgradeDock() {
      if (gameState === 'playing') {
        gameState = 'paused';
        pauseBtn.textContent = '▶';
        saveAllProgress();
        renderSideUpgradePanel(false);
      } else if (gameState === 'paused' && sideUpgradePanel.style.display === 'flex') {
        closeSideUpgradePanel();
      }
    }

    function closeSideUpgradePanel() {
      sideUpgradePanel.style.display = 'none';
      resize();
      if (gameState === 'paused') {
        gameState = 'playing';
        pauseBtn.textContent = '⏸';
      }
    }

    function buyCreditUpgrade(id, isBetweenWaves = true) {
      if (gameState !== 'upgrade' && gameState !== 'paused') return;
      const upg = CREDIT_UPGRADES.find((u) => u.id === id);
      if (!upg) return;
      const curRank = runStats.stacks[upg.id] || 0;
      if (curRank >= upg.maxStacks) return;
      const cost = getUpgradeCost(upg);
      if (runCredits < cost) return;

      const gridEl = sideUpgradePanel.querySelector('#dc-upgrade-grid');
      const prevScroll = gridEl ? gridEl.scrollTop : 0;

      runCredits -= cost;
      const beforeHp = runStats.hp;
      upg.apply(runStats);
      if (runStats.hp > beforeHp) coreHealRipple = 1.0;
      runStats.stacks[upg.id] = curRank + 1;

      playSound('buy');
      spawnShockRing(cx, cy, 130, upg.color, 3.5, 0.4);
      addFloatingText(cx, cy - 68, `+ ${upg.name.toUpperCase()}`, upg.color);
      saveAllProgress();
      updateHud();
      renderSideUpgradePanel(isBetweenWaves);

      const newGridEl = sideUpgradePanel.querySelector('#dc-upgrade-grid');
      if (newGridEl) newGridEl.scrollTop = prevScroll;
    }

    function startNextWave() {
      sideUpgradePanel.style.display = 'none';
      wave += 1;
      roundCreditsEarned = 0;
      enemiesToSpawn = buildWaveQueue(wave);
      spawnTimer = 0.55;
      waveBannerTimer = 2.2;
      gameState = 'playing';
      overlay.style.display = 'none';
      saveAllProgress();
      resize();
      updateHud();
    }

    // Load an existing Slot's Active Run (Wave, Cash, Upgrades, Station Modules) or start fresh if none
    function launchFromActiveProfile(forceNewRun = false) {
      getAudioCtx();
      sideUpgradePanel.style.display = 'none';
      const prof = getActiveProfile();
      const savedRun = !forceNewRun ? sanitizeActiveRun(prof.activeRun) : null;

      score = savedRun ? savedRun.score : 0;
      runShardsEarned = savedRun ? savedRun.runShardsEarned : 0;
      runCredits = savedRun ? savedRun.runCredits : 0;
      roundCreditsEarned = 0;
      lastTurnPayout = { waveBase: 0, killCredits: 0, interest: 0, total: 0 };
      wave = savedRun ? savedRun.wave : 1;
      comboCount = 0;
      comboTimer = 0;
      ultCharge = savedRun ? savedRun.ultCharge : 35;

      empWaves = [];
      bolts = [];
      enemyProjectiles = [];
      enemies = [];
      powerups = [];
      particles = [];
      shockRings = [];
      debrisShards = [];
      muzzleFlashes = [];
      hitMarkers = [];
      warpPortals = [];
      victorySweep = null;
      coreHealRipple = 0;
      lightningArcs = [];
      floatingTexts = [];
      fireTimer = 0;
      turretRecoil = 0;
      shakeTimer = 0;
      coreDamageFlash = 0;
      screenFlashAlpha = 0;

      runStats = savedRun ? savedRun.rebuiltStats : createDefaultRunStats();

      enemiesToSpawn = buildWaveQueue(wave);
      spawnTimer = 0.5;
      waveBannerTimer = 2.0;
      gameState = 'playing';
      pauseBtn.textContent = '⏸';
      overlay.style.display = 'none';
      saveAllProgress();
      resize();
      spawnShockRing(cx, cy, 180, '#38bdf8', 4, 0.5);
      updateHud();
    }

    function resetGame() {
      const prof = getActiveProfile();
      prof.activeRun = null;
      persistSaveSlots();
      launchFromActiveProfile(true);
    }

    // Export / Import Save JSON Helpers (Includes Active Run Wave, Cash, Upgrades & Armory!)
    function exportSlotJson(slotIdx) {
      saveAllProgress();
      const slot = saveSlots[slotIdx];
      if (!slot) return;
      const blob = new Blob([JSON.stringify(slot, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dimensional-core-slot${slotIdx + 1}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          const cleaned = sanitizeProfile(data, `Pilot Slot ${importTargetSlot + 1}`);
          if (cleaned) {
            saveSlots[importTargetSlot] = cleaned;
            activeSlotIdx = importTargetSlot;
            persistSaveSlots();
            playSound('powerup');
            showSaveSlotsScreen();
          }
        } catch (err) {}
      };
      reader.readAsText(file);
      importInput.value = '';
    });

    // DEDICATED SCREEN 1: 20-WEAPON ARMORY (Completely separate from Save Slots!)
    function showArmoryScreen() {
      saveAllProgress();
      gameState = 'armory';
      sideUpgradePanel.style.display = 'none';
      resize();
      const prof = getActiveProfile();
      const activeWep = WEAPONS[prof.equippedWeapon];
      const savedRun = sanitizeActiveRun(prof.activeRun);
      updateHud();

      overlay.style.display = 'flex';
      overlay.innerHTML = `
        <div style="max-width: 840px; width: 100%; max-height: 92%; display: flex; flex-direction: column; background: rgba(11, 14, 32, 0.97); border: 1px solid rgba(56, 189, 248, 0.45); border-radius: 20px; padding: 16px 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.85); text-align: center;">
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 10px;">
            <div style="text-align: left;">
              <div style="font-size: 10px; font-weight: 800; letter-spacing: 0.1em; color: #38bdf8; text-transform: uppercase;">
                ${prof.name} • ${prof.unlockedWeapons.length}/20 Turrets Unlocked
              </div>
              <h2 style="margin: 0; font-size: 20px; font-weight: 900; color: #ffffff;">🛸 ORBITAL WEAPON ARMORY</h2>
            </div>

            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 10px; padding: 5px 11px; text-align: right;">
                <div style="font-size: 9px; font-weight: 800; color: #7dd3fc; text-transform: uppercase;">Cosmic Shards (×10)</div>
                <div style="font-size: 15px; font-weight: 900; color: #38bdf8;">💎 ${prof.shards.toLocaleString()}</div>
              </div>

              <button id="dc-goto-saves-btn" style="padding: 8px 12px; border-radius: 10px; border: 1px solid rgba(192, 132, 252, 0.45); background: rgba(168, 85, 247, 0.22); color: #f3e8ff; font-size: 11px; font-weight: 800; cursor: pointer;">
                💾 Switch Save Slot
              </button>
            </div>
          </div>

          <div style="flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 8px; padding-right: 4px; margin-bottom: 10px;">
            ${WEAPON_ORDER.map((wKey) => {
              const w = WEAPONS[wKey];
              const isUnlocked = prof.unlockedWeapons.includes(wKey);
              const isEquipped = prof.equippedWeapon === wKey;
              const canAfford = prof.shards >= w.cost;

              let btnText = '';
              let btnBg = '';
              let btnCol = '#fff';
              if (isEquipped) {
                btnText = '✓ EQUIPPED';
                btnBg = 'rgba(74, 222, 128, 0.22)';
                btnCol = '#4ade80';
              } else if (isUnlocked) {
                btnText = 'EQUIP TURRET';
                btnBg = 'rgba(56, 189, 248, 0.26)';
                btnCol = '#bae6fd';
              } else if (canAfford) {
                btnText = `UNLOCK • ${w.cost} 💎`;
                btnBg = 'linear-gradient(135deg, #0284c7, #2563eb)';
                btnCol = '#ffffff';
              } else {
                btnText = `LOCKED • ${w.cost} 💎`;
                btnBg = 'rgba(255, 255, 255, 0.06)';
                btnCol = '#64748b';
              }

              return `
                <div style="
                  padding: 9px 8px;
                  border-radius: 12px;
                  text-align: center;
                  border: 1.5px solid ${isEquipped ? w.color : isUnlocked ? 'rgba(56, 189, 248, 0.32)' : 'rgba(255, 255, 255, 0.1)'};
                  background: ${isEquipped ? 'rgba(20, 34, 64, 0.96)' : 'rgba(10, 14, 28, 0.8)'};
                  box-shadow: ${isEquipped ? `0 0 16px ${w.glow}` : 'none'};
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
                ">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3px;">
                      <span style="font-size: 9px; font-weight: 800; color: ${w.color}; background: rgba(255,255,255,0.08); padding: 1px 6px; border-radius: 99px;">TIER ${w.tier}</span>
                      <span style="font-size: 16px;">${w.icon}</span>
                    </div>
                    <div style="font-size: 11.5px; font-weight: 800; color: #ffffff;">${w.name}</div>
                    <div style="font-size: 9px; font-weight: 700; color: #94a3b8; margin-bottom: 4px;">${w.role}</div>
                    <div style="font-size: 9px; font-weight: 700; color: #e2e8f0; background: rgba(255,255,255,0.07); padding: 3px 4px; border-radius: 6px;">
                      ${w.statsTag}
                    </div>
                  </div>
                  <button class="dc-wep-action" data-wep="${wKey}" style="
                    margin-top: 7px;
                    width: 100%;
                    padding: 5px;
                    border-radius: 7px;
                    border: 1px solid ${isEquipped ? '#4ade80' : 'rgba(255,255,255,0.14)'};
                    background: ${btnBg};
                    color: ${btnCol};
                    font-size: 10px;
                    font-weight: 800;
                    cursor: ${isUnlocked || canAfford ? 'pointer' : 'not-allowed'};
                  ">${btnText}</button>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; background: rgba(10, 14, 28, 0.85); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 11px; padding: 8px 12px; margin-bottom: 10px; text-align: left;">
            <div style="font-size: 11px; color: #e2e8f0;">
              <strong style="color:${activeWep.color};">${activeWep.name}:</strong> ${activeWep.desc}
            </div>
            ${savedRun ? `
              <div style="font-size: 10.5px; color: #4ade80; font-weight: 800;">
                Saved Run Ready: Wave ${savedRun.wave} • 💰 ${savedRun.runCredits.toLocaleString()} • ${Object.values(savedRun.stacks).reduce((a, b) => a + b, 0)} Modules
              </div>
            ` : ''}
          </div>

          <button id="dc-start-btn" style="width: 100%; padding: 12px 20px; font-size: 14.5px; font-weight: 900; color: #fff; background: linear-gradient(135deg, #0284c7, #7c3aed); border: none; border-radius: 12px; cursor: pointer; box-shadow: 0 8px 25px rgba(2, 132, 199, 0.45);">
            ▶ ${savedRun ? `CONTINUE WAVE ${savedRun.wave} (💰 ${savedRun.runCredits.toLocaleString()})` : `LAUNCH STATION DEFENSE`} WITH ${activeWep.name.toUpperCase()}
          </button>
        </div>
      `;

      const gotoSavesBtn = overlay.querySelector('#dc-goto-saves-btn');
      if (gotoSavesBtn) gotoSavesBtn.addEventListener('click', showSaveSlotsScreen);

      overlay.querySelectorAll('.dc-wep-action').forEach((btn) => {
        btn.addEventListener('click', () => {
          const wKey = btn.getAttribute('data-wep');
          const w = WEAPONS[wKey];
          if (!w) return;
          const p = getActiveProfile();
          if (p.unlockedWeapons.includes(wKey)) {
            p.equippedWeapon = wKey;
            playSound('powerup');
            saveAllProgress();
            showArmoryScreen();
          } else if (p.shards >= w.cost) {
            p.shards -= w.cost;
            p.unlockedWeapons.push(wKey);
            p.equippedWeapon = wKey;
            playSound('buy');
            saveAllProgress();
            showArmoryScreen();
          }
        });
      });

      const startBtn = overlay.querySelector('#dc-start-btn');
      if (startBtn) startBtn.addEventListener('click', () => launchFromActiveProfile(false));
    }

    // DEDICATED SCREEN 2: 3-SLOT SAVE MANAGER (Completely separate screen from Armory!)
    function showSaveSlotsScreen() {
      saveAllProgress();
      gameState = 'saves';
      sideUpgradePanel.style.display = 'none';
      resize();
      updateHud();

      overlay.style.display = 'flex';
      overlay.innerHTML = `
        <div style="max-width: 820px; width: 100%; max-height: 92%; display: flex; flex-direction: column; background: rgba(11, 14, 32, 0.97); border: 1px solid rgba(192, 132, 252, 0.45); border-radius: 20px; padding: 18px 22px; box-shadow: 0 24px 60px rgba(0,0,0,0.85); text-align: center;">
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 14px;">
            <div style="text-align: left;">
              <div style="font-size: 10px; font-weight: 800; letter-spacing: 0.1em; color: #c084fc; text-transform: uppercase;">
                Persistent Pilot Telemetry • Auto-Saves Cash, Upgrades & Wave
              </div>
              <h2 style="margin: 0; font-size: 21px; font-weight: 900; color: #ffffff;">💾 SELECT PILOT SAVE SLOT</h2>
            </div>

            <button id="dc-goto-armory-btn" style="padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(56, 189, 248, 0.45); background: rgba(56, 189, 248, 0.18); color: #bae6fd; font-size: 11.5px; font-weight: 800; cursor: pointer;">
              🛸 Open Weapon Armory
            </button>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; margin-bottom: 16px;">
            ${[0, 1, 2].map((sIdx) => {
              const slot = saveSlots[sIdx];
              const isCurrent = sIdx === activeSlotIdx;
              if (!slot) {
                return `
                  <div style="background: rgba(10, 14, 28, 0.78); border: 2px dashed rgba(148, 163, 184, 0.32); border-radius: 14px; padding: 16px 12px; display: flex; flex-direction: column; justify-content: space-between; min-height: 225px;">
                    <div>
                      <div style="font-size: 11px; font-weight: 900; color: #94a3b8; margin-bottom: 8px;">SLOT ${sIdx + 1}</div>
                      <div style="font-size: 30px; margin: 12px 0;">➕</div>
                      <div style="font-size: 14px; font-weight: 800; color: #cbd5e1;">Empty — New Save</div>
                      <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Create a new Pilot Slot or import a .json save file.</div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 6px; margin-top: 14px;">
                      <button class="dc-slot-new" data-slot="${sIdx}" style="padding: 8px; border-radius: 8px; border: none; background: #0284c7; color: #fff; font-size: 11.5px; font-weight: 800; cursor: pointer;">+ Create New Save</button>
                      <button class="dc-slot-import" data-slot="${sIdx}" style="padding: 6px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.08); color: #cbd5e1; font-size: 11px; font-weight: 700; cursor: pointer;">📥 Import .JSON</button>
                    </div>
                  </div>
                `;
              }

              const eqWep = WEAPONS[slot.equippedWeapon] || WEAPONS.vulcan;
              const ar = sanitizeActiveRun(slot.activeRun);
              const savedModules = ar ? Object.values(ar.stacks).reduce((a, b) => a + b, 0) : 0;

              return `
                <div style="background: ${isCurrent ? 'rgba(24, 34, 68, 0.96)' : 'rgba(10, 14, 28, 0.85)'}; border: 2px solid ${isCurrent ? '#38bdf8' : 'rgba(255,255,255,0.14)'}; border-radius: 14px; padding: 14px 12px; text-align: left; display: flex; flex-direction: column; justify-content: space-between; min-height: 225px; box-shadow: ${isCurrent ? '0 0 22px rgba(56, 189, 248, 0.25)' : 'none'};">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                      <span style="font-size: 11px; font-weight: 900; color: ${isCurrent ? '#38bdf8' : '#94a3b8'};">SLOT ${sIdx + 1} ${isCurrent ? '• ACTIVE' : ''}</span>
                      <span style="font-size: 11.5px; font-weight: 900; color: #38bdf8;">💎 ${slot.shards.toLocaleString()}</span>
                    </div>
                    <div style="font-size: 15px; font-weight: 900; color: #fff; margin-bottom: 6px;">${slot.name}</div>

                    ${ar ? `
                      <div style="background: rgba(74, 222, 128, 0.14); border: 1px solid rgba(74, 222, 128, 0.35); border-radius: 8px; padding: 6px 8px; margin-bottom: 7px; font-size: 11px; color: #dcfce7;">
                        <div style="font-weight: 800; color: #4ade80;">● Saved Run: Wave ${ar.wave}</div>
                        <div>💰 ${ar.runCredits.toLocaleString()} Cash • 🛠️ ${savedModules} Upgrades</div>
                      </div>
                    ` : `
                      <div style="background: rgba(255, 255, 255, 0.05); border-radius: 8px; padding: 6px 8px; margin-bottom: 7px; font-size: 11px; color: #94a3b8;">
                        No active run in progress (Wave 1)
                      </div>
                    `}

                    <div style="font-size: 11px; color: #cbd5e1; line-height: 1.5;">
                      <div>Turret: <strong style="color:${eqWep.color};">${eqWep.name}</strong></div>
                      <div>Best Wave: <strong>W${slot.bestWave}</strong> • Armory: <strong>${slot.unlockedWeapons.length}/20</strong></div>
                      <div>Playtime: <strong>${formatPlaytime(slot.playtimeSec || 0)}</strong></div>
                    </div>
                  </div>

                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-top: 10px;">
                    <button class="dc-slot-load" data-slot="${sIdx}" style="grid-column: span 2; padding: 7px; border-radius: 7px; border: none; background: ${isCurrent ? '#4ade80' : '#0284c7'}; color: ${isCurrent ? '#052e16' : '#fff'}; font-size: 11.5px; font-weight: 900; cursor: pointer;">
                      ${isCurrent ? '✓ Selected Slot' : 'Load Pilot Slot'}
                    </button>
                    <button class="dc-slot-export" data-slot="${sIdx}" style="padding: 5px; border-radius: 7px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.08); color: #e2e8f0; font-size: 10px; font-weight: 700; cursor: pointer;">📤 Export</button>
                    <button class="dc-slot-import" data-slot="${sIdx}" style="padding: 5px; border-radius: 7px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.08); color: #e2e8f0; font-size: 10px; font-weight: 700; cursor: pointer;">📥 Import</button>
                    <button class="dc-slot-reset" data-slot="${sIdx}" style="padding: 5px; border-radius: 7px; border: 1px solid rgba(250, 204, 21, 0.35); background: rgba(250, 204, 21, 0.12); color: #fde047; font-size: 10px; font-weight: 700; cursor: pointer;">↻ Reset</button>
                    <button class="dc-slot-delete" data-slot="${sIdx}" style="padding: 5px; border-radius: 7px; border: 1px solid rgba(248, 113, 113, 0.35); background: rgba(248, 113, 113, 0.12); color: #fca5a5; font-size: 10px; font-weight: 700; cursor: pointer;">🗑 Delete</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <button id="dc-saves-armory-btn" style="padding: 12px 16px; font-size: 13.5px; font-weight: 800; color: #bae6fd; background: rgba(56, 189, 248, 0.16); border: 1px solid rgba(56, 189, 248, 0.45); border-radius: 12px; cursor: pointer;">
              🛸 GO TO WEAPON ARMORY
            </button>
            <button id="dc-saves-play-btn" style="padding: 12px 16px; font-size: 14px; font-weight: 900; color: #fff; background: linear-gradient(135deg, #0284c7, #7c3aed); border: none; border-radius: 12px; cursor: pointer; box-shadow: 0 8px 25px rgba(2, 132, 199, 0.45);">
              ▶ PLAY SLOT ${activeSlotIdx + 1}
            </button>
          </div>
        </div>
      `;

      const gotoArmoryBtn = overlay.querySelector('#dc-goto-armory-btn');
      const savesArmoryBtn = overlay.querySelector('#dc-saves-armory-btn');
      const savesPlayBtn = overlay.querySelector('#dc-saves-play-btn');
      if (gotoArmoryBtn) gotoArmoryBtn.addEventListener('click', showArmoryScreen);
      if (savesArmoryBtn) savesArmoryBtn.addEventListener('click', showArmoryScreen);
      if (savesPlayBtn) savesPlayBtn.addEventListener('click', () => launchFromActiveProfile(false));

      overlay.querySelectorAll('.dc-slot-new').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-slot'), 10);
          saveSlots[idx] = createDefaultProfile(`Pilot Slot ${idx + 1}`);
          activeSlotIdx = idx;
          persistSaveSlots();
          playSound('powerup');
          showSaveSlotsScreen();
        });
      });

      overlay.querySelectorAll('.dc-slot-load').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-slot'), 10);
          if (saveSlots[idx]) {
            activeSlotIdx = idx;
            const loaded = getActiveProfile();
            const ar = sanitizeActiveRun(loaded.activeRun);
            wave = ar ? ar.wave : 1;
            runCredits = ar ? ar.runCredits : 0;
            score = ar ? ar.score : 0;
            runStats = ar ? ar.rebuiltStats : createDefaultRunStats();
            playSound('powerup');
            showSaveSlotsScreen();
          }
        });
      });

      overlay.querySelectorAll('.dc-slot-export').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-slot'), 10);
          exportSlotJson(idx);
        });
      });

      overlay.querySelectorAll('.dc-slot-import').forEach((btn) => {
        btn.addEventListener('click', () => {
          importTargetSlot = parseInt(btn.getAttribute('data-slot'), 10);
          importInput.click();
        });
      });

      overlay.querySelectorAll('.dc-slot-reset').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-slot'), 10);
          if (btn.getAttribute('data-confirm') !== '1') {
            btn.setAttribute('data-confirm', '1');
            btn.textContent = 'Confirm?';
            return;
          }
          saveSlots[idx] = createDefaultProfile(`Pilot Slot ${idx + 1}`);
          activeSlotIdx = idx;
          persistSaveSlots();
          showSaveSlotsScreen();
        });
      });

      overlay.querySelectorAll('.dc-slot-delete').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-slot'), 10);
          if (btn.getAttribute('data-confirm') !== '1') {
            btn.setAttribute('data-confirm', '1');
            btn.textContent = 'Confirm?';
            return;
          }
          saveSlots[idx] = null;
          const nextValid = saveSlots.findIndex((s) => s !== null);
          if (nextValid === -1) {
            saveSlots[0] = createDefaultProfile('Pilot Slot 1');
            activeSlotIdx = 0;
          } else {
            activeSlotIdx = nextValid;
          }
          persistSaveSlots();
          showSaveSlotsScreen();
        });
      });
    }

    function showGameOverOverlay() {
      gameState = 'gameover';
      sideUpgradePanel.style.display = 'none';
      resize();
      const finishBonus = grantCosmicShards(Math.max(1, Math.floor(wave / 2)));
      const prof = getActiveProfile();
      if (wave > prof.bestWave) prof.bestWave = wave;
      // Clear active run only when destroyed so next run starts fresh at Wave 1 (Armory & Gems stay saved!)
      prof.activeRun = null;
      persistSaveSlots();
      updateHud();

      const activeWep = WEAPONS[prof.equippedWeapon];
      const totalPurchasedRanks = getTotalStationRanks();
      const stationTier = getStationTierTitle(totalPurchasedRanks);

      overlay.style.display = 'flex';
      overlay.innerHTML = `
        <div style="max-width: 520px; width: 100%; background: rgba(11, 14, 32, 0.97); border: 1px solid rgba(244, 63, 94, 0.5); border-radius: 18px; padding: 24px; box-shadow: 0 24px 55px rgba(0,0,0,0.78); text-align: center;">
          <div style="font-size: 36px; margin-bottom: 4px;">💥</div>
          <h2 style="margin: 0 0 4px; font-size: 24px; font-weight: 900; color: #f87171;">STATION CORE DESTROYED</h2>
          <p style="margin: 0 0 12px; color: #cbd5e1; font-size: 12.5px;">
            ${stationTier} &nbsp;•&nbsp; Reached <strong style="color:#fff;">Wave ${wave}</strong> (${totalPurchasedRanks}/${TOTAL_UPGRADE_RANKS} Modules)
          </p>

          <div style="background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 12px; padding: 10px; margin-bottom: 14px;">
            <div style="font-size: 10.5px; font-weight: 800; color: #7dd3fc; text-transform: uppercase;">Mission Shard Payout (+${finishBonus} Salvage Bonus)</div>
            <div style="font-size: 19px; font-weight: 900; color: #38bdf8;">+${runShardsEarned.toLocaleString()} Cosmic Shards 💎 <span style="font-size:12.5px; color:#cbd5e1;">(Bank: ${prof.shards.toLocaleString()} 💎)</span></div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: rgba(10, 14, 28, 0.8); border-radius: 12px; padding: 12px 10px; margin-bottom: 16px; border: 1px solid rgba(255, 255, 255, 0.12);">
            <div>
              <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Score</div>
              <div style="font-size: 18px; font-weight: 800; color: #ffffff;">${score.toLocaleString()}</div>
            </div>
            <div>
              <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Best Score</div>
              <div style="font-size: 18px; font-weight: 800; color: #facc15;">${highScore.toLocaleString()}</div>
            </div>
            <div>
              <div style="font-size: 10px; text-transform: uppercase; color: #94a3b8;">Turret</div>
              <div style="font-size: 12.5px; font-weight: 800; color: ${activeWep.color}; margin-top: 4px;">${activeWep.name}</div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <button id="dc-armory-btn" style="padding: 12px 14px; font-size: 13.5px; font-weight: 800; color: #bae6fd; background: rgba(56, 189, 248, 0.2); border: 1px solid rgba(56, 189, 248, 0.45); border-radius: 10px; cursor: pointer;">
              🛸 WEAPON ARMORY
            </button>
            <button id="dc-retry-btn" style="padding: 12px 14px; font-size: 13.5px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #0284c7, #7c3aed); border: none; border-radius: 10px; cursor: pointer;">
              ↻ PLAY AGAIN (R)
            </button>
          </div>
        </div>
      `;
      const armBtn = overlay.querySelector('#dc-armory-btn');
      if (armBtn) armBtn.addEventListener('click', showArmoryScreen);
      const retryBtn = overlay.querySelector('#dc-retry-btn');
      if (retryBtn) retryBtn.addEventListener('click', resetGame);
    }

    function togglePause() {
      if (gameState === 'playing') {
        saveAllProgress();
        gameState = 'paused';
        pauseBtn.textContent = '▶';
        overlay.style.display = 'flex';
        overlay.innerHTML = `
          <div style="max-width: 340px; width: 100%; background: rgba(11, 14, 32, 0.96); border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 16px; padding: 26px; text-align: center;">
            <h2 style="margin: 0 0 8px; font-size: 24px; font-weight: 800; color: #fff;">PAUSED</h2>
            <p style="margin: 0 0 18px; color: #bae6fd; font-size: 13px;">Wave ${wave} • 💰 ${runCredits.toLocaleString()} Credits (Auto-Saved)</p>
            <button id="dc-resume-btn" style="width: 100%; padding: 12px 18px; font-size: 15px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #0284c7, #7c3aed); border: none; border-radius: 10px; cursor: pointer; margin-bottom: 8px;">
              ▶ RESUME (P)
            </button>
            <button id="dc-menu-btn" style="width: 100%; padding: 10px 18px; font-size: 13px; font-weight: 700; color: #e2e8f0; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 10px; cursor: pointer; margin-bottom: 8px;">
              🛸 WEAPON ARMORY
            </button>
            <button id="dc-saves-pause-btn" style="width: 100%; padding: 10px 18px; font-size: 13px; font-weight: 700; color: #e9d5ff; background: rgba(168, 85, 247, 0.18); border: 1px solid rgba(192, 132, 252, 0.35); border-radius: 10px; cursor: pointer;">
              💾 CHANGE SAVE SLOT
            </button>
          </div>
        `;
        const resumeBtn = overlay.querySelector('#dc-resume-btn');
        if (resumeBtn) resumeBtn.addEventListener('click', togglePause);
        const menuBtn = overlay.querySelector('#dc-menu-btn');
        if (menuBtn) menuBtn.addEventListener('click', showArmoryScreen);
        const savesPauseBtn = overlay.querySelector('#dc-saves-pause-btn');
        if (savesPauseBtn) savesPauseBtn.addEventListener('click', showSaveSlotsScreen);
      } else if (gameState === 'paused') {
        sideUpgradePanel.style.display = 'none';
        gameState = 'playing';
        pauseBtn.textContent = '⏸';
        overlay.style.display = 'none';
        resize();
      }
    }

    function update(dt) {
      corePulse += dt * 3.5;
      if (gameState === 'cover' || gameState === 'loading') {
        introTimer += dt;
        return;
      }

      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (coreDamageFlash > 0) coreDamageFlash = Math.max(0, coreDamageFlash - dt * 2.5);
      if (coreHealRipple > 0) coreHealRipple = Math.max(0, coreHealRipple - dt * 2.0);
      if (waveBannerTimer > 0) waveBannerTimer = Math.max(0, waveBannerTimer - dt);
      if (turretRecoil > 0) turretRecoil = Math.max(0, turretRecoil - dt * 36);
      if (screenFlashAlpha > 0) screenFlashAlpha = Math.max(0, screenFlashAlpha - dt * 1.4);

      for (let i = shockRings.length - 1; i >= 0; i--) {
        const sr = shockRings[i];
        sr.life -= dt;
        const t = 1 - Math.max(0, sr.life / sr.maxLife);
        sr.r = 4 + (sr.maxR - 4) * (1 - Math.pow(1 - t, 2.5));
        if (sr.life <= 0) shockRings.splice(i, 1);
      }

      for (let i = muzzleFlashes.length - 1; i >= 0; i--) {
        muzzleFlashes[i].life -= dt;
        if (muzzleFlashes[i].life <= 0) muzzleFlashes.splice(i, 1);
      }

      for (let i = hitMarkers.length - 1; i >= 0; i--) {
        hitMarkers[i].life -= dt;
        if (hitMarkers[i].life <= 0) hitMarkers.splice(i, 1);
      }

      for (let i = warpPortals.length - 1; i >= 0; i--) {
        warpPortals[i].life -= dt;
        if (warpPortals[i].life <= 0) warpPortals.splice(i, 1);
      }

      for (let i = debrisShards.length - 1; i >= 0; i--) {
        const ds = debrisShards[i];
        ds.x += ds.vx * dt;
        ds.y += ds.vy * dt;
        ds.vx *= 0.92;
        ds.vy *= 0.92;
        ds.rot += ds.vRot * dt;
        ds.life -= dt;
        if (ds.life <= 0) debrisShards.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.93;
        pt.vy *= 0.93;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = lightningArcs.length - 1; i >= 0; i--) {
        lightningArcs[i].life -= dt;
        if (lightningArcs[i].life <= 0) lightningArcs.splice(i, 1);
      }

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 36 * dt;
        ft.life -= dt;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
      }

      if (gameState === 'wave_clear' && victorySweep) {
        victorySweep.timer -= dt;
        const progress = 1 - Math.max(0, victorySweep.timer / 0.72);
        victorySweep.r = CORE_RADIUS + (victorySweep.maxR - CORE_RADIUS) * (1 - Math.pow(1 - progress, 2.2));
        if (victorySweep.timer <= 0) {
          victorySweep = null;
          openUpgradeShop();
        }
        return;
      }

      if (gameState !== 'playing') return;

      // Playtime & Continuous Auto-Save
      totalPlaytime += dt;
      const prof = getActiveProfile();
      prof.playtimeSec = (prof.playtimeSec || 0) + dt;
      playtimeSaveTimer += dt;
      if (playtimeSaveTimer >= 1.0) {
        playtimeSaveTimer = 0;
        saveAllProgress();
        updateHud();
      }

      if (comboCount > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) {
          comboCount = 0;
          updateHud();
        }
      }

      const hpRatio = runStats.maxHp > 0 ? runStats.hp / runStats.maxHp : 1;
      if (hpRatio <= 0.5) {
        coreWarningSparkTimer -= dt;
        if (coreWarningSparkTimer <= 0) {
          coreWarningSparkTimer = hpRatio <= 0.25 ? 0.14 : 0.34;
          const sparkCol = hpRatio <= 0.25 ? '#f87171' : '#facc15';
          spawnParticles(cx + (Math.random() - 0.5) * 26, cy + (Math.random() - 0.5) * 26, sparkCol, 2, 0.55);
        }
      }

      if (runStats.tempTripleTimer > 0) runStats.tempTripleTimer = Math.max(0, runStats.tempTripleTimer - dt);
      if (runStats.tempRapidTimer > 0) runStats.tempRapidTimer = Math.max(0, runStats.tempRapidTimer - dt);

      const rotSpeed = 3.6;
      if (keys['KeyA'] || keys['ArrowLeft']) turretAngle -= rotSpeed * dt;
      if (keys['KeyD'] || keys['ArrowRight']) turretAngle += rotSpeed * dt;

      const wep = WEAPONS[prof.equippedWeapon];
      const rapidMult = runStats.tempRapidTimer > 0 ? 1.45 : 1.0;
      const effectiveInterval = wep.fireInterval / (runStats.fireRateMult * rapidMult);
      fireTimer -= dt;
      if (fireTimer <= 0) {
        fireTimer = effectiveInterval;
        fireTurretVolley();
      }

      updateDrones(dt);

      // Update Rift Nova Shockwaves
      for (let i = empWaves.length - 1; i >= 0; i--) {
        const wv = empWaves[i];
        wv.r += wv.speed * dt;
        wv.alpha = Math.max(0, 1 - wv.r / wv.maxR);

        for (const e of enemies) {
          if (e.hp <= 0 || wv.hitSet.has(e)) continue;
          const dist = Math.hypot(e.x - cx, e.y - cy);
          if (dist <= wv.r + e.r) {
            wv.hitSet.add(e);
            if (!e.isBoss && e.type !== 'juggernaut') {
              e.shield = 0;
              const pushAng = Math.atan2(e.y - cy, e.x - cx);
              e.x += Math.cos(pushAng) * 60;
              e.y += Math.sin(pushAng) * 60;
            }
            e.slowTimer = 2.5;
            damageEnemy(e, (105 + wave * 28) * runStats.ultDmgMult, '#e879f9', false);
          }
        }

        if (wv.r >= wv.maxR) {
          empWaves.splice(i, 1);
        }
      }

      // Spawn Wave Enemies
      if (enemiesToSpawn.length > 0) {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          const nextType = enemiesToSpawn.shift();
          spawnEnemy(nextType);
          spawnTimer = Math.max(0.22, 1.12 - wave * 0.022);
        }
      }

      // Update Orbiting Powerups
      for (let i = powerups.length - 1; i >= 0; i--) {
        const p = powerups[i];
        p.orbitAngle += p.orbitSpeed * dt;
        p.x = cx + Math.cos(p.orbitAngle) * p.orbitDist;
        p.y = cy + Math.sin(p.orbitAngle) * p.orbitDist;
        p.life -= dt;
        if (p.life <= 0) powerups.splice(i, 1);
      }

      // Update Player Bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.trail.push({ x: b.x, y: b.y });
        if (b.trail.length > (b.isRail ? 9 : 5)) b.trail.shift();

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;

        if (b.life <= 0 || b.x < -45 || b.x > width + 45 || b.y < -45 || b.y > height + 45) {
          bolts.splice(i, 1);
          continue;
        }

        let collectedPowerup = false;
        for (let pIdx = powerups.length - 1; pIdx >= 0; pIdx--) {
          const p = powerups[pIdx];
          if (Math.hypot(b.x - p.x, b.y - p.y) <= b.r + p.r) {
            collectPowerup(p);
            powerups.splice(pIdx, 1);
            collectedPowerup = true;
            break;
          }
        }
        if (collectedPowerup && b.pierceLeft <= 0) {
          bolts.splice(i, 1);
          continue;
        }

        let interceptedProj = false;
        for (let epIdx = enemyProjectiles.length - 1; epIdx >= 0; epIdx--) {
          const ep = enemyProjectiles[epIdx];
          if (Math.hypot(b.x - ep.x, b.y - ep.y) <= b.r + ep.r + 3) {
            spawnShockRing(ep.x, ep.y, 18, '#f43f5e', 2, 0.2);
            spawnParticles(ep.x, ep.y, '#f43f5e', 6, 0.8);
            enemyProjectiles.splice(epIdx, 1);
            interceptedProj = true;
            break;
          }
        }
        if (interceptedProj && b.pierceLeft <= 0) {
          bolts.splice(i, 1);
          continue;
        }

        for (const e of enemies) {
          if (e.hp <= 0 || b.hitEnemies.has(e)) continue;
          if (Math.hypot(b.x - e.x, b.y - e.y) <= b.r + e.r) {
            b.hitEnemies.add(e);
            const impactAng = Math.atan2(b.vy, b.vx);
            spawnShockRing(b.x, b.y, b.splashRadius || 16, b.color, 2.5, 0.22);

            if (b.isTesla || b.isSingularity) {
              e.slowTimer = Math.max(e.slowTimer, 1.3);
            }

            if (b.splashRadius > 0) {
              for (const splashTarget of enemies) {
                if (splashTarget !== e && splashTarget.hp > 0) {
                  if (Math.hypot(splashTarget.x - b.x, splashTarget.y - b.y) <= b.splashRadius + splashTarget.r) {
                    damageEnemy(splashTarget, b.damage * 0.65, '#f43f5e', false);
                  }
                }
              }
            }

            damageEnemy(e, b.damage, b.color, true, impactAng, b.isCrit);
            if (b.pierceLeft > 0) {
              b.pierceLeft -= 1;
              b.damage *= 0.88;
            } else {
              bolts.splice(i, 1);
              break;
            }
          }
        }
      }

      // Update Enemy Plasma Projectiles
      for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        const ep = enemyProjectiles[i];
        ep.x += ep.vx * dt;
        ep.y += ep.vy * dt;
        const distToCore = Math.hypot(cx - ep.x, cy - ep.y);
        if (distToCore <= CORE_RADIUS + ep.r) {
          playSound('core_hit');
          const taken = Math.max(1, Math.round(ep.damage * (1 - runStats.damageReduction)));
          runStats.hp = Math.max(0, runStats.hp - taken);
          coreDamageFlash = 1.0;
          triggerScreenFlash('#ef4444', 0.26);
          addScreenShake(7, 0.22);
          spawnShockRing(ep.x, ep.y, 32, '#f43f5e', 3.5, 0.28);
          addFloatingText(cx, cy - 34, `-${taken} HP`, '#f87171');
          enemyProjectiles.splice(i, 1);
          updateHud();
          if (runStats.hp <= 0) {
            showGameOverOverlay();
            return;
          }
        }
      }

      // Update Enemies & Endgame Boss AI
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.hp <= 0) {
          enemies.splice(i, 1);
          continue;
        }

        if (e.shieldRegenRate > 0 && e.shield > 0 && e.shield < e.maxShield) {
          e.shield = Math.min(e.maxShield, e.shield + e.shieldRegenRate * dt);
        }

        if (e.burnTimer > 0) {
          e.burnTimer -= dt;
          e.hp -= e.burnDps * dt;
          if (Math.random() < 0.25) {
            spawnParticles(e.x, e.y, '#fb923c', 1, 0.4);
          }
          if (e.hp <= 0) {
            damageEnemy(e, 1, '#fb923c', false);
            enemies.splice(i, 1);
            continue;
          }
        }

        if (e.spawnScale < 1) e.spawnScale = Math.min(1, e.spawnScale + dt * 4.5);
        if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 7.5);
        e.rot += dt * (e.isBoss ? 0.65 : e.type === 'scout' || e.type === 'stalker' ? 3.5 : 1.4);
        if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);

        if (e.type === 'scout' || e.type === 'stalker') {
          e.trail.push({ x: e.x, y: e.y });
          if (e.trail.length > 7) e.trail.shift();
        }

        const distToCore = Math.hypot(cx - e.x, cy - e.y);
        const angleToCore = Math.atan2(cy - e.y, cx - e.x);
        const spdMult = e.slowTimer > 0 ? (1 - runStats.cryoSlowStrength) : 1.0;

        if ((e.type === 'stalker' || e.type === 'void_weaver') && distToCore > 135) {
          e.blinkCooldown -= dt;
          if (e.blinkCooldown <= 0) {
            e.blinkCooldown = e.type === 'void_weaver' ? 3.2 : 2.6;
            spawnShockRing(e.x, e.y, 26, e.color, 2, 0.25);
            if (e.type === 'void_weaver') {
              const warpAng = angleToCore + (Math.random() < 0.5 ? 0.75 : -0.75);
              e.x = cx - Math.cos(warpAng) * Math.max(195, distToCore - 35);
              e.y = cy - Math.sin(warpAng) * Math.max(195, distToCore - 35);
            } else {
              const blinkDist = Math.min(68, distToCore - 85);
              const sideJitter = (Math.random() - 0.5) * 0.5;
              e.x += Math.cos(angleToCore + sideJitter) * blinkDist;
              e.y += Math.sin(angleToCore + sideJitter) * blinkDist;
            }
            spawnShockRing(e.x, e.y, 28, e.color, 2.5, 0.25);
          }
        }

        if (e.type === 'vanguard' || e.type === 'void_weaver' || e.type === 'carrier' || e.isBoss) {
          if (distToCore > e.stopRange) {
            e.x += Math.cos(angleToCore) * e.speed * spdMult * dt;
            e.y += Math.sin(angleToCore) * e.speed * spdMult * dt;
          } else {
            const orbitAng = angleToCore + (Math.PI / 2) * e.orbitDir;
            e.x += Math.cos(orbitAng) * (e.speed * 0.75) * spdMult * dt;
            e.y += Math.sin(orbitAng) * (e.speed * 0.75) * spdMult * dt;
          }

          if (e.type !== 'carrier') {
            e.fireCooldown -= dt * spdMult;
            if (e.fireCooldown <= 0) {
              e.fireCooldown = e.isBoss ? 1.75 : e.type === 'void_weaver' ? 2.1 : 2.6;
              const aim = Math.atan2(cy - e.y, cx - e.x);
              const count = e.type === 'boss_void_titan' ? 5 : e.type === 'boss_leviathan' ? 4 : e.type === 'boss_overlord' || e.type === 'void_weaver' ? 3 : e.isBoss ? 2 : 1;
              for (let p = 0; p < count; p++) {
                const offset = (p - (count - 1) / 2) * 0.17;
                const projSpd = e.isBoss ? 225 : 195;
                enemyProjectiles.push({
                  x: e.x + Math.cos(aim + offset) * e.r,
                  y: e.y + Math.sin(aim + offset) * e.r,
                  vx: Math.cos(aim + offset) * projSpd,
                  vy: Math.sin(aim + offset) * projSpd,
                  r: e.isBoss ? 7.5 : 5.5,
                  damage: Math.round((e.isBoss ? 13 : 9) * (1 + wave * 0.04)),
                  color: e.color
                });
              }
            }
          }

          if (e.isBoss || e.type === 'carrier') {
            e.summonCooldown -= dt;
            if (e.summonCooldown <= 0) {
              e.summonCooldown = e.type === 'carrier' ? 4.4 : 5.8;
              spawnEnemy('scout', { x: e.x + 28, y: e.y });
              spawnEnemy(e.type === 'boss_void_titan' ? 'stalker' : 'scout', { x: e.x - 28, y: e.y });
            }
          }
        } else {
          e.x += Math.cos(angleToCore) * e.speed * spdMult * dt;
          e.y += Math.sin(angleToCore) * e.speed * spdMult * dt;
        }

        if (distToCore <= CORE_RADIUS + e.r - 4) {
          playSound('core_hit');
          if (comboCount > 0) {
            comboCount = 0;
            comboTimer = 0;
          }
          const taken = Math.max(1, Math.round(e.coreDmg * (1 - runStats.damageReduction)));
          runStats.hp = Math.max(0, runStats.hp - taken);
          coreDamageFlash = 1.0;
          triggerScreenFlash('#ef4444', 0.34);
          addScreenShake(10, 0.3);
          spawnShockRing(cx, cy, CORE_RADIUS + 46, '#ef4444', 5, 0.38);
          spawnParticles(e.x, e.y, '#ef4444', 20, 1.25);
          addFloatingText(cx, cy - 36, `-${taken} HP`, '#f87171');
          enemies.splice(i, 1);
          updateHud();

          if (runStats.hp <= 0) {
            showGameOverOverlay();
            return;
          }
        }
      }

      if (enemiesToSpawn.length === 0 && enemies.length === 0) {
        triggerWaveClearSweep();
      }
    }

    function drawBackground() {
      ctx.fillStyle = '#040611';
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric orbital horizon glow behind station
      const atm = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.min(width, height) * 0.52);
      atm.addColorStop(0, 'rgba(14, 116, 144, 0.14)');
      atm.addColorStop(0.55, 'rgba(30, 27, 75, 0.08)');
      atm.addColorStop(1, 'rgba(4, 6, 17, 0)');
      ctx.fillStyle = atm;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.lineWidth = 1;
      for (let r = 90; r < Math.max(width, height); r += 90) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const s of stars) {
        const alpha = s.alpha * (0.65 + 0.35 * Math.sin(corePulse + s.twinkle));
        ctx.fillStyle = s.hue;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Helper to draw a realistic aerospace truss beam between two points
    function drawStructuralTruss(x1, y1, x2, y2, thickness = 7) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const len = Math.hypot(x2 - x1, y2 - y1);
      ctx.save();
      ctx.translate(x1, y1);
      ctx.rotate(ang);

      // Outer structural rails
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -thickness / 2);
      ctx.lineTo(len, -thickness / 2);
      ctx.moveTo(0, thickness / 2);
      ctx.lineTo(len, thickness / 2);
      ctx.stroke();

      // Cross-bracing zig-zag struts
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      const step = 9;
      for (let x = 0; x < len; x += step) {
        const nx = Math.min(len, x + step);
        ctx.moveTo(x, -thickness / 2);
        ctx.lineTo(nx, thickness / 2);
        ctx.moveTo(x, thickness / 2);
        ctx.lineTo(nx, -thickness / 2);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Realistic Modular Aerospace Space Station Renderer (Metallic Hulls, Trusses, Solar Wings, Centrifuge Ring, Docking Ports, Nav Beacons!)
    function drawCoreAndTurret() {
      const prof = getActiveProfile();
      const wep = WEAPONS[prof.equippedWeapon];
      const hpRatio = runStats.maxHp > 0 ? runStats.hp / runStats.maxHp : 1;
      const st = runStats.stacks || {};

      const rAmp = st.amp_core || 0;
      const rOverclock = st.overclock || 0;
      const rCrit = st.crit_matrix || 0;
      const rMulti = st.split_barrel || 0;
      const rPierce = st.pierce_upgrade || 0;
      const rGauss = st.velocity_accelerator || 0;
      const rArc = st.arc_capacitor || 0;
      const rCryo = st.cryo_payload || 0;
      const rSolar = st.plasma_burn || 0;
      const rShock = st.shockwave_detonator || 0;
      const rNova = st.nova_dynamo || 0;
      const rDrones = st.wingman_drone || 0;
      const rDroneAI = st.drone_overdrive || 0;
      const rRear = st.rear_guard || 0;
      const rHull = st.nanite_repair || 0;
      const rRegen = st.regen_matrix || 0;
      const rAegis = st.aegis_armor || 0;
      const rBounty = st.credit_bounty || 0;
      const rVault = st.compound_vault || 0;
      const rWarp = st.shard_magnet || 0;

      // Grounded Base Station Foundation (Always looks like a real orbital space station even at Lv 0!)
      ctx.save();
      ctx.translate(cx, cy);

      // 4 Base Aerospace Truss Spars extending from Central Hub to Orbital Ring (R = 56)
      for (let t = 0; t < 4; t++) {
        const ta = (t * Math.PI) / 2 + Math.PI / 4;
        drawStructuralTruss(
          Math.cos(ta) * 26,
          Math.sin(ta) * 26,
          Math.cos(ta) * TURRET_ORBIT_R,
          Math.sin(ta) * TURRET_ORBIT_R,
          7
        );
      }

      // Base Photovoltaic Solar Wings (2 Realistic Deep-Blue Silicon Solar Arrays on Port & Starboard, expanding with Solar upgrade!)
      ctx.save();
      ctx.rotate(Math.sin(corePulse * 0.18) * 0.04);
      const baseWingLen = 52 + rSolar * 9;
      const wingArrays = rSolar >= 3 ? 4 : 2;
      for (let w = 0; w < wingArrays; w++) {
        ctx.save();
        ctx.rotate((w * Math.PI * 2) / wingArrays);
        // Truss mast
        drawStructuralTruss(32, 0, 44 + baseWingLen, 0, 5);
        // Twin realistic silicon photovoltaic panels
        for (const side of [-1, 1]) {
          const py = side * 5;
          const ph = side * (12 + Math.min(6, rSolar));
          const panelGrad = ctx.createLinearGradient(44, py, 44 + baseWingLen, py + ph);
          panelGrad.addColorStop(0, '#0f294a');
          panelGrad.addColorStop(0.5, '#1d4ed8');
          panelGrad.addColorStop(1, '#1e3a8a');
          ctx.fillStyle = panelGrad;
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.2;
          ctx.fillRect(44, Math.min(py, py + ph), baseWingLen, Math.abs(ph));
          ctx.strokeRect(44, Math.min(py, py + ph), baseWingLen, Math.abs(ph));

          // Photovoltaic gold busbars & cell grid
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          for (let gx = 54; gx < 44 + baseWingLen; gx += 10) {
            ctx.moveTo(gx, Math.min(py, py + ph));
            ctx.lineTo(gx, Math.max(py, py + ph));
          }
          ctx.stroke();
        }
        // Wingtip navigation strobe beacon
        const blink = Math.sin(corePulse * 4 + w) > 0.3;
        ctx.fillStyle = blink ? (w % 2 === 0 ? '#ef4444' : '#22c55e') : '#334155';
        ctx.beginPath();
        ctx.arc(46 + baseWingLen, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // 20. Cosmic Shard Extractor -> Outer Spaceframe Truss Ring & Docking Clamps (R = 128)
      if (rWarp > 0) {
        ctx.save();
        ctx.rotate(corePulse * 0.1);
        const outerR = 124 + rWarp * 2.5;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, outerR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, outerR + 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const clamps = Math.min(8, 2 + rWarp);
        for (let g = 0; g < clamps; g++) {
          const ga = (g * Math.PI * 2) / clamps;
          ctx.save();
          ctx.rotate(ga);
          // Metallic Docking Clamp Module
          ctx.fillStyle = '#334155';
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.4;
          ctx.fillRect(outerR - 8, -7, 16, 14);
          ctx.strokeRect(outerR - 8, -7, 16, 14);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(outerR + 4, -3, 4, 6);
          ctx.restore();
        }
        ctx.restore();
      }

      // 18. Bounty Harvester -> Rotating Centrifuge Habitation Ring with Illuminated Viewport Windows (R = 102)
      if (rBounty > 0) {
        ctx.save();
        ctx.rotate(-corePulse * 0.16);
        const habR = 98 + rBounty * 1.2;
        const segCount = Math.min(8, rBounty);
        for (let h = 0; h < segCount; h++) {
          const aStart = (h * Math.PI * 2) / 8 + 0.09;
          const aEnd = ((h + 1) * Math.PI * 2) / 8 - 0.09;
          // Pressurized Titanium Hull Segment
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 11;
          ctx.beginPath();
          ctx.arc(0, 0, habR, aStart, aEnd);
          ctx.stroke();

          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, habR + 5.5, aStart, aEnd);
          ctx.arc(0, 0, habR - 5.5, aStart, aEnd);
          ctx.stroke();

          // Warm illuminated cabin viewport windows along the centrifuge hull
          const midA = (aStart + aEnd) / 2;
          for (const off of [-0.14, 0, 0.14]) {
            const wa = midA + off;
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(Math.cos(wa) * habR, Math.sin(wa) * habR, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 6. Gauss Accelerator -> Truss-Mounted Magnetic Railgun Pylons
      if (rGauss > 0) {
        ctx.save();
        ctx.rotate(corePulse * 0.1);
        const pylons = Math.min(6, 2 + rGauss);
        const pLen = 34 + rGauss * 5;
        for (let p = 0; p < pylons; p++) {
          ctx.save();
          ctx.rotate((p * Math.PI * 2) / pylons);
          drawStructuralTruss(34, 0, 34 + pLen, 0, 6);
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 1.5;
          ctx.fillRect(34 + pLen - 10, -4, 12, 8);
          ctx.strokeRect(34 + pLen - 10, -4, 12, 8);
          ctx.restore();
        }
        ctx.restore();
      }

      // 8. Cryo-Stasis Rounds -> White Aerospace Thermal Radiator Panels
      if (rCryo > 0) {
        ctx.save();
        ctx.rotate(-corePulse * 0.18);
        const fins = Math.min(6, 2 + Math.ceil(rCryo / 1.5));
        for (let f = 0; f < fins; f++) {
          ctx.save();
          ctx.rotate((f * Math.PI * 2) / fins + 0.5);
          ctx.fillStyle = '#e2e8f0';
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.2;
          ctx.fillRect(36, -6, 18 + rCryo * 3, 12);
          ctx.strokeRect(36, -6, 18 + rCryo * 3, 12);
          // Radiator coolant ribs
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(38, -2);
          ctx.lineTo(52 + rCryo * 3, -2);
          ctx.moveTo(38, 2);
          ctx.lineTo(52 + rCryo * 3, 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // 19. Quantum Interest Vault -> Cylindrical Pressurized Cargo Pods
      if (rVault > 0) {
        ctx.save();
        ctx.rotate(corePulse * 0.15);
        const pods = Math.min(6, rVault + 1);
        for (let v = 0; v < pods; v++) {
          const va = (v * Math.PI * 2) / pods + 0.35;
          ctx.save();
          ctx.rotate(va);
          ctx.fillStyle = '#475569';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.4;
          drawRoundRect(ctx, 68, -5, 14, 10, 3);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // 10. Concussion Rounds -> External VLS Missile Cell Pods
      if (rShock > 0) {
        ctx.save();
        ctx.rotate(-corePulse * 0.25);
        const pods = Math.min(6, rShock + 1);
        for (let m = 0; m < pods; m++) {
          const ma = (m * Math.PI * 2) / pods;
          const mx = Math.cos(ma) * 65;
          const my = Math.sin(ma) * 65;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 1.4;
          ctx.fillRect(mx - 5, my - 5, 10, 10);
          ctx.strokeRect(mx - 5, my - 5, 10, 10);
          ctx.fillStyle = '#fb7185';
          ctx.fillRect(mx - 2, my - 2, 4, 4);
        }
        ctx.restore();
      }

      // 13. Drone AI Overdrive -> Parabolic High-Gain Comms Dishes
      if (rDroneAI > 0) {
        ctx.save();
        ctx.rotate(corePulse * 0.5);
        const dishes = Math.min(4, Math.ceil(rDroneAI / 1.5));
        for (let d = 0; d < dishes; d++) {
          const da = (d * Math.PI * 2) / dishes;
          ctx.save();
          ctx.rotate(da);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(46, 0, 8, -Math.PI * 0.45, Math.PI * 0.45);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(46, 0);
          ctx.lineTo(52, 0);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // 12. Auto-Sentry Drone -> Mechanical Docking Ports on Orbital Track
      if (rDrones > 0) {
        for (let b = 0; b < rDrones; b++) {
          const ba = (b * Math.PI * 2) / rDrones;
          const bx = Math.cos(ba) * TURRET_ORBIT_R;
          const by = Math.sin(ba) * TURRET_ORBIT_R;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(bx, by, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // 17. Aegis Deflector Field -> Subtle Hexagonal Emitter Grid
      if (rAegis > 0) {
        ctx.save();
        ctx.rotate(-corePulse * 0.14);
        const shieldR = 45 + rAegis * 1.4;
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.28 + rAegis * 0.07})`;
        ctx.lineWidth = 1.8 + rAegis * 0.3;
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const sa = (s * Math.PI) / 3;
          const px = Math.cos(sa) * shieldR;
          const py = Math.sin(sa) * shieldR;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      // 15. Nanite Hull Plating -> Layered Whipple Titanium Armor Bulkhead Octagon
      const hullR = 32 + Math.min(9, rHull * 0.85);
      const hullGrad = ctx.createRadialGradient(-8, -8, 4, 0, 0, hullR);
      hullGrad.addColorStop(0, '#475569');
      hullGrad.addColorStop(0.55, '#1e293b');
      hullGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = hullGrad;
      ctx.strokeStyle = rHull > 0 ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 2 + Math.min(2, rHull * 0.2);
      ctx.beginPath();
      for (let o = 0; o < 8; o++) {
        const oa = (o * Math.PI) / 4 + Math.PI / 8;
        const ox = Math.cos(oa) * hullR;
        const oy = Math.sin(oa) * hullR;
        if (o === 0) ctx.moveTo(ox, oy);
        else ctx.lineTo(ox, oy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Panel seam lines & rivets on the main station hull for realism
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1;
      for (let s = 0; s < 4; s++) {
        const sa = (s * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(sa) * 16, Math.sin(sa) * 16);
        ctx.lineTo(Math.cos(sa) * (hullR - 2), Math.sin(sa) * (hullR - 2));
        ctx.stroke();
      }

      // 5. Tungsten Penetrator -> Titanium Armor Prow Fins
      if (rPierce > 0) {
        const spCount = Math.min(4, rPierce);
        for (let sp = 0; sp < spCount; sp++) {
          ctx.save();
          ctx.rotate((sp * Math.PI * 2) / spCount);
          ctx.fillStyle = '#334155';
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(hullR - 2, -4);
          ctx.lineTo(hullR + 10 + rPierce * 1.5, 0);
          ctx.lineTo(hullR - 2, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // 1. Amplifier Rounds -> Glowing Thermal Plasma Conduits
      if (rAmp > 0) {
        const condCount = Math.min(8, 2 + Math.ceil(rAmp / 1.5));
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 1.8;
        for (let c = 0; c < condCount; c++) {
          const ca = (c * Math.PI * 2) / condCount + Math.PI / 8;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ca) * 15, Math.sin(ca) * 15);
          ctx.lineTo(Math.cos(ca) * (hullR - 4), Math.sin(ca) * (hullR - 4));
          ctx.stroke();
        }
      }

      // 2. Overclocked Coils -> Gyroscopic Accelerator Ring
      if (rOverclock > 0) {
        ctx.save();
        ctx.rotate(corePulse * (0.8 + rOverclock * 0.15));
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, hullR + 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // 3. Quantum Crit Lens & 7. Arc Capacitor -> Hull Sensor & Capacitor Nodes
      if (rCrit > 0 || rArc > 0) {
        const nodes = Math.min(6, Math.max(rCrit, rArc));
        for (let n = 0; n < nodes; n++) {
          const na = (n * Math.PI * 2) / nodes;
          const nx = Math.cos(na) * (hullR - 6);
          const ny = Math.sin(na) * (hullR - 6);
          ctx.fillStyle = n % 2 === 0 && rCrit > 0 ? '#facc15' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(nx, ny, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 16. Bio-Repair Conduit -> Pressurized Green Hydroponic Viewports
      if (rRegen > 0) {
        const domes = Math.min(4, rRegen);
        for (let g = 0; g < domes; g++) {
          const ga = (g * Math.PI) / 2 + Math.PI / 4;
          const gx = Math.cos(ga) * 22;
          const gy = Math.sin(ga) * 22;
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.arc(gx, gy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      // Main Turret Orbital Guide Rail (Metallic Dual-Track Ring)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, TURRET_ORBIT_R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, TURRET_ORBIT_R - 3, 0, Math.PI * 2);
      ctx.stroke();

      // Rift Nova Ultimate Charge Arc
      if (ultCharge > 0) {
        ctx.strokeStyle = ultCharge >= 100 ? '#e879f9' : 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = ultCharge >= 100 ? 4.5 : 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, TURRET_ORBIT_R + 5, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (ultCharge / 100)));
        ctx.stroke();
      }

      if (coreHealRipple > 0) {
        const ripR = CORE_RADIUS + (1 - coreHealRipple) * 34;
        ctx.save();
        ctx.globalAlpha = coreHealRipple * 0.8;
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, ripR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Central Tokamak Containment Reactor Core
      const haloScale = 1.2 + rNova * 0.14;
      const pulseR = 16 + Math.sin(corePulse) * 1.8;
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, pulseR * haloScale);
      if (coreDamageFlash > 0 || hpRatio <= 0.25) {
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.5, '#ef4444');
        coreGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      } else {
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.45, '#38bdf8');
        coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR * haloScale, 0, Math.PI * 2);
      ctx.fill();

      // Metallic Reactor Containment Collar
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.stroke();

      // Orbiting Turret Carriage
      const effectiveOrbitR = TURRET_ORBIT_R - turretRecoil * 0.5;
      const tx = cx + Math.cos(turretAngle) * effectiveOrbitR;
      const ty = cy + Math.sin(turretAngle) * effectiveOrbitR;

      if (gameState === 'playing' || gameState === 'wave_clear') {
        const muzzleX = tx + Math.cos(turretAngle) * 14;
        const muzzleY = ty + Math.sin(turretAngle) * 14;
        const sightLen = pointerPos.active
          ? Math.max(60, Math.hypot(pointerPos.x - muzzleX, pointerPos.y - muzzleY))
          : 260;
        const endX = muzzleX + Math.cos(turretAngle) * sightLen;
        const endY = muzzleY + Math.sin(turretAngle) * sightLen;

        const laserGrad = ctx.createLinearGradient(muzzleX, muzzleY, endX, endY);
        laserGrad.addColorStop(0, wep.color);
        laserGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = laserGrad;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(muzzleX, muzzleY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(turretAngle);

      const barrelX = -turretRecoil * 0.7;
      // Metallic Gun Barrel Housing
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = wep.color;
      ctx.lineWidth = 1.6;
      ctx.fillRect(barrelX, -5.5, 22, 11);
      ctx.strokeRect(barrelX, -5.5, 22, 11);

      // Multi-Barrel Array Visual Pods
      if (rMulti > 0) {
        ctx.fillStyle = '#475569';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.1;
        ctx.fillRect(barrelX + 2, -10.5, 16, 4);
        ctx.strokeRect(barrelX + 2, -10.5, 16, 4);
        ctx.fillRect(barrelX + 2, 6.5, 16, 4);
        ctx.strokeRect(barrelX + 2, 6.5, 16, 4);
      }

      // Armored Turret Housing
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = wep.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 10.5 + Math.min(3, rMulti * 0.6), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = wep.color;
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 14. Rear Guard Turrets
      if (rRear > 0) {
        const rx = cx + Math.cos(turretAngle + Math.PI) * effectiveOrbitR;
        const ry = cy + Math.sin(turretAngle + Math.PI) * effectiveOrbitR;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(turretAngle + Math.PI);
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.4;
        ctx.fillRect(-turretRecoil * 0.5, -4, 16, 8);
        ctx.strokeRect(-turretRecoil * 0.5, -4, 16, 8);
        ctx.beginPath();
        ctx.arc(0, 0, 7.5 + rRear * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 12. Auto-Sentry Drones (Realistic Mini-Satellites with Solar Wings)
      if (runStats.drones > 0) {
        for (let d = 0; d < runStats.drones; d++) {
          const ang = runStats.droneAngle + (d * Math.PI * 2) / runStats.drones;
          const dx = cx + Math.cos(ang) * (TURRET_ORBIT_R + 34);
          const dy = cy + Math.sin(ang) * (TURRET_ORBIT_R + 34);
          ctx.save();
          ctx.translate(dx, dy);
          ctx.rotate(ang + Math.PI / 2);
          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(-11, -2.5, 22, 5);
          ctx.fillStyle = '#e2e8f0';
          ctx.strokeStyle = rDroneAI > 0 ? '#2dd4bf' : '#4ade80';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    function drawEnemies() {
      let activeBoss = null;

      for (const e of enemies) {
        if (e.isBoss) activeBoss = e;

        if ((e.type === 'scout' || e.type === 'stalker') && e.trail && e.trail.length > 1) {
          for (let t = 0; t < e.trail.length - 1; t++) {
            const ratio = (t + 1) / e.trail.length;
            ctx.save();
            ctx.globalAlpha = ratio * 0.35;
            ctx.strokeStyle = e.color;
            ctx.lineWidth = 4 * ratio;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(e.trail[t].x, e.trail[t].y);
            ctx.lineTo(e.trail[t + 1].x, e.trail[t + 1].y);
            ctx.stroke();
            ctx.restore();
          }
        }

        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.scale(e.spawnScale, e.spawnScale);

        if (e.shield > 0) {
          ctx.strokeStyle = 'rgba(96, 165, 250, 0.88)';
          ctx.fillStyle = 'rgba(96, 165, 250, 0.14)';
          ctx.lineWidth = e.isBoss ? 3.5 : 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, e.r + 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        ctx.rotate(e.rot);
        ctx.fillStyle = e.hitFlash > 0.25 ? '#ffffff' : e.slowTimer > 0 ? '#7dd3fc' : e.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = e.isBoss ? 2.8 : 1.8;

        if (e.isBoss) {
          const spikes = e.type === 'boss_void_titan' ? 14 : e.type === 'boss_leviathan' ? 12 : 10;
          ctx.beginPath();
          for (let s = 0; s < spikes; s++) {
            const a = (s * Math.PI * 2) / spikes;
            const rad = s % 2 === 0 ? e.r : e.r * 0.68;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (e.type === 'juggernaut') {
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const a = (s * Math.PI) / 4;
            const px = Math.cos(a) * e.r;
            const py = Math.sin(a) * e.r;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-e.r * 0.4, -e.r * 0.4, e.r * 0.8, e.r * 0.8);
        } else if (e.type === 'carrier') {
          ctx.beginPath();
          ctx.moveTo(e.r, 0);
          ctx.lineTo(0, -e.r * 0.85);
          ctx.lineTo(-e.r, -e.r * 0.45);
          ctx.lineTo(-e.r * 0.65, 0);
          ctx.lineTo(-e.r, e.r * 0.45);
          ctx.lineTo(0, e.r * 0.85);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (e.type === 'void_weaver') {
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const a = (s * Math.PI) / 4;
            const rad = s % 2 === 0 ? e.r : e.r * 0.48;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (e.type === 'scout' || e.type === 'stalker') {
          ctx.beginPath();
          ctx.moveTo(e.r + 4, 0);
          ctx.lineTo(-e.r, -e.r * 0.85);
          ctx.lineTo(-e.r * 0.5, 0);
          ctx.lineTo(-e.r, e.r * 0.85);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (e.type === 'hexagon' || e.type === 'mini_hex') {
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const a = (s * Math.PI) / 3;
            const px = Math.cos(a) * e.r;
            const py = Math.sin(a) * e.r;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const a = (s * Math.PI) / 4;
            const rad = s % 2 === 0 ? e.r : e.r * 0.72;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();

        if (!e.isBoss && e.hp < e.maxHp) {
          const bw = e.r * 1.7;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.fillRect(e.x - bw / 2, e.y - e.r - 11, bw, 4);
          ctx.fillStyle = e.color;
          ctx.fillRect(e.x - bw / 2, e.y - e.r - 11, bw * Math.max(0, e.hp / e.maxHp), 4);
        }
      }

      if (activeBoss) {
        const barW = Math.min(420, width - 60);
        const bx = cx - barW / 2;
        const by = 14;
        ctx.fillStyle = 'rgba(15, 10, 34, 0.9)';
        ctx.strokeStyle = activeBoss.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        drawRoundRect(ctx, bx, by, barW, 18, 9);
        ctx.fill();
        ctx.stroke();

        const hpPct = Math.max(0, activeBoss.hp / activeBoss.maxHp);
        ctx.fillStyle = activeBoss.color;
        ctx.beginPath();
        drawRoundRect(ctx, bx + 2, by + 2, Math.max(8, (barW - 4) * hpPct), 14, 7);
        ctx.fill();

        if (activeBoss.shield > 0) {
          const shPct = Math.max(0, activeBoss.shield / activeBoss.maxShield);
          ctx.fillStyle = '#60a5fa';
          ctx.fillRect(bx + 4, by + 13, (barW - 8) * shPct, 3);
        }

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 10.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${activeBoss.bossName} — ${Math.ceil(activeBoss.hp).toLocaleString()} / ${activeBoss.maxHp.toLocaleString()} HP`, cx, by + 12.5);
      }
    }

    function drawBoltsAndEffects() {
      for (const wp of warpPortals) {
        const alpha = Math.max(0, wp.life / wp.maxLife);
        ctx.save();
        ctx.translate(wp.x, wp.y);
        ctx.rotate(wp.angle);
        ctx.globalAlpha = alpha * 0.9;
        ctx.strokeStyle = wp.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 14 + (1 - alpha) * 10, -Math.PI * 0.55, Math.PI * 0.55);
        ctx.stroke();
        ctx.restore();
      }

      if (victorySweep) {
        const alpha = Math.max(0, victorySweep.timer / 0.72);
        ctx.save();
        ctx.globalAlpha = alpha * 0.75;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, victorySweep.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (const wv of empWaves) {
        ctx.save();
        ctx.globalAlpha = wv.alpha;
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, wv.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(217, 70, 239, 0.15)';
        ctx.beginPath();
        ctx.arc(cx, cy, wv.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const sr of shockRings) {
        const alpha = Math.max(0, sr.life / sr.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = sr.color;
        ctx.lineWidth = sr.lineWidth * alpha;
        ctx.beginPath();
        ctx.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (const mf of muzzleFlashes) {
        const alpha = Math.max(0, mf.life / mf.maxLife);
        ctx.save();
        ctx.translate(mf.x, mf.y);
        ctx.rotate(mf.angle);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(6 * mf.scale, 0, 12 * mf.scale * alpha, 5 * mf.scale * alpha, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = mf.color;
        ctx.beginPath();
        ctx.arc(0, 0, 9 * mf.scale * alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const ep of enemyProjectiles) {
        ctx.fillStyle = ep.color;
        ctx.beginPath();
        ctx.arc(ep.x, ep.y, ep.r + 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ep.x, ep.y, ep.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of powerups) {
        const col = p.type === 'triple' ? '#38bdf8' : p.type === 'rapid' ? '#facc15' : '#4ade80';
        const icon = p.type === 'triple' ? '🔱' : p.type === 'rapid' ? '⚡' : '💚';
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(icon, p.x, p.y + 1);
      }

      for (const b of bolts) {
        if (b.trail && b.trail.length > 1) {
          for (let t = 0; t < b.trail.length - 1; t++) {
            const ratio = (t + 1) / b.trail.length;
            ctx.save();
            ctx.globalAlpha = ratio * 0.45;
            ctx.strokeStyle = b.color;
            ctx.lineWidth = b.r * 1.6 * ratio;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(b.trail[t].x, b.trail[t].y);
            ctx.lineTo(b.trail[t + 1].x, b.trail[t + 1].y);
            ctx.stroke();
            ctx.restore();
          }
        }

        ctx.fillStyle = b.color;
        if (b.isRail) {
          const ang = Math.atan2(b.vy, b.vx);
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(ang);
          ctx.fillRect(-14, -3, 28, 6);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(-10, -1.2, 20, 2.4);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const arc of lightningArcs) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, arc.life / 0.16);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(arc.x1, arc.y1);
        const mx = (arc.x1 + arc.x2) / 2 + (Math.random() - 0.5) * 24;
        const my = (arc.y1 + arc.y2) / 2 + (Math.random() - 0.5) * 24;
        ctx.lineTo(mx, my);
        ctx.lineTo(arc.x2, arc.y2);
        ctx.stroke();
        ctx.restore();
      }

      for (const hm of hitMarkers) {
        const alpha = Math.max(0, hm.life / hm.maxLife);
        const sz = hm.isCrit ? 8 : 5.5;
        ctx.save();
        ctx.translate(hm.x, hm.y);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = hm.isCrit ? '#facc15' : '#ffffff';
        ctx.lineWidth = hm.isCrit ? 2.2 : 1.6;
        ctx.beginPath();
        ctx.moveTo(-sz, -sz);
        ctx.lineTo(-sz * 0.35, -sz * 0.35);
        ctx.moveTo(sz, -sz);
        ctx.lineTo(sz * 0.35, -sz * 0.35);
        ctx.moveTo(-sz, sz);
        ctx.lineTo(-sz * 0.35, sz * 0.35);
        ctx.moveTo(sz, sz);
        ctx.lineTo(sz * 0.35, sz * 0.35);
        ctx.stroke();
        ctx.restore();
      }

      for (const ds of debrisShards) {
        const alpha = Math.max(0, ds.life / ds.maxLife);
        ctx.save();
        ctx.translate(ds.x, ds.y);
        ctx.rotate(ds.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = ds.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let s = 0; s < ds.sides; s++) {
          const a = (s * Math.PI * 2) / ds.sides;
          const px = Math.cos(a) * ds.size;
          const py = Math.sin(a) * ds.size;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const ft of floatingTexts) {
        const progress = 1 - ft.life / ft.maxLife;
        const scale = progress < 0.2 ? 0.7 + (progress / 0.2) * 0.45 : 1.15 - (progress - 0.2) * 0.25;
        ctx.save();
        ctx.translate(ft.x, ft.y);
        ctx.scale(scale, scale);
        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
        ctx.font = '800 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, 0, 0);
        ctx.restore();
      }

      if (pointerPos.active && (gameState === 'playing' || gameState === 'wave_clear')) {
        const prof = getActiveProfile();
        const wep = WEAPONS[prof.equippedWeapon];
        const rOuter = 13 + turretRecoil * 0.65;
        ctx.save();
        ctx.translate(pointerPos.x, pointerPos.y);
        ctx.rotate(corePulse * 0.8);
        ctx.strokeStyle = wep.color;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (rOuter - 3), Math.sin(a) * (rOuter - 3));
          ctx.lineTo(Math.cos(a) * (rOuter + 4), Math.sin(a) * (rOuter + 4));
          ctx.stroke();
        }

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (waveBannerTimer > 0 && gameState === 'playing') {
        const alpha = Math.min(1, waveBannerTimer / 0.5);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = wave % 5 === 0 ? '#f43f5e' : '#38bdf8';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(wave % 5 === 0 ? `⚠️ WAVE ${wave} — BOSS ENCOUNTER ⚠️` : `WAVE ${wave}`, cx, cy - 115);
        ctx.restore();
      }
    }

    function render() {
      const nowSec = performance.now() * 0.001;
      if (gameState === 'cover') {
        drawCoverScreen(nowSec);
        return;
      }
      if (gameState === 'loading') {
        drawLoadingScreen(nowSec);
        return;
      }

      ctx.save();
      if (shakeTimer > 0) {
        const dx = (Math.random() - 0.5) * shakeIntensity;
        const dy = (Math.random() - 0.5) * shakeIntensity;
        ctx.translate(dx, dy);
      }
      drawBackground();
      drawCoreAndTurret();
      drawEnemies();
      drawBoltsAndEffects();

      if (screenFlashAlpha > 0.005) {
        ctx.fillStyle = screenFlashColor;
        ctx.globalAlpha = screenFlashAlpha;
        ctx.fillRect(0, 0, width, height);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
    }

    // Main Animation Loop
    let lastTime = performance.now();
    let rafId = null;

    function loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      update(dt);
      render();
      rafId = requestAnimationFrame(loop);
    }

    // Input Event Handlers
    function updatePointerAngle(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      pointerPos.x = px;
      pointerPos.y = py;
      pointerPos.active = true;
      turretAngle = Math.atan2(py - cy, px - cx);
    }

    const onPointerMove = (e) => {
      updatePointerAngle(e.clientX, e.clientY);
    };

    const onPointerDown = (e) => {
      if (gameState === 'cover' || gameState === 'loading') {
        advanceIntro();
        return;
      }
      getAudioCtx();
      if (e.button === 2) {
        triggerEmpNova();
        return;
      }
      updatePointerAngle(e.clientX, e.clientY);
    };

    const onContextMenu = (e) => {
      e.preventDefault();
      if (gameState === 'playing') triggerEmpNova();
    };

    const onKeyDown = (e) => {
      keys[e.code] = true;
      if (gameState === 'cover' || gameState === 'loading') {
        if (['Space', 'Enter'].includes(e.code)) {
          e.preventDefault();
          advanceIntro();
        }
        return;
      }
      if (['ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'Space' || e.code === 'KeyE') {
        if (gameState === 'playing') triggerEmpNova();
      } else if (e.code === 'KeyU') {
        if (gameState === 'playing' || (gameState === 'paused' && sideUpgradePanel.style.display === 'flex')) {
          toggleSideUpgradeDock();
        }
      } else if (e.code === 'Enter' || e.code === 'KeyN') {
        if (gameState === 'upgrade') startNextWave();
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        if (gameState === 'playing' || gameState === 'paused') togglePause();
      } else if (e.code === 'KeyR') {
        if (gameState === 'playing' || gameState === 'paused' || gameState === 'gameover') {
          resetGame();
        }
      }
    };

    const onKeyUp = (e) => {
      keys[e.code] = false;
    };

    const onResize = () => {
      resize();
    };

    const onBeforeUnload = () => {
      saveAllProgress();
    };

    ultBtn.addEventListener('click', triggerEmpNova);
    upgradePanelBtn.addEventListener('click', toggleSideUpgradeDock);
    armoryBtn.addEventListener('click', () => {
      if (gameState === 'armory') {
        launchFromActiveProfile(false);
      } else {
        showArmoryScreen();
      }
    });
    savesBtn.addEventListener('click', () => {
      if (gameState === 'saves') {
        launchFromActiveProfile(false);
      } else {
        showSaveSlotsScreen();
      }
    });
    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      muteBtn.textContent = isMuted ? '🔇' : '🔊';
    });
    pauseBtn.addEventListener('click', togglePause);
    restartBtn.addEventListener('click', resetGame);
    fsBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        (container.requestFullscreen || stage.requestFullscreen).call(container).catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('fullscreenchange', onResize);

    // Initialize & Boot into Cover -> Loading -> Save Slots Screen
    initStars();
    resize();
    updateHud();
    startCoverSequence();
    rafId = requestAnimationFrame(loop);

    // Cleanup Function
    return function cleanup() {
      saveAllProgress();
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('fullscreenchange', onResize);
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
      container.innerHTML = '';
      container.style.position = prevPosition;
    };
  }
});
