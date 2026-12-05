(function () {
  function createGameIcon() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Sunset Architectural Sky
    const bg = ctx.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0, '#0f172a');
    bg.addColorStop(0.45, '#4c1d95');
    bg.addColorStop(0.75, '#ea580c');
    bg.addColorStop(1, '#14532d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Glowing Sun
    const sun = ctx.createRadialGradient(256, 185, 8, 256, 185, 145);
    sun.addColorStop(0, 'rgba(254, 240, 138, 1)');
    sun.addColorStop(0.45, 'rgba(251, 146, 60, 0.5)');
    sun.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 512, 512);

    // 2-Story Architectural Cross-Section House
    ctx.save();
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 5;
    ctx.fillRect(96, 185, 320, 175);
    ctx.strokeRect(96, 185, 320, 175);

    // Floor divider & room wall
    ctx.fillStyle = '#78350f';
    ctx.fillRect(96, 270, 320, 10);
    ctx.fillRect(252, 185, 8, 175);

    // Pitched Roof
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(74, 188);
    ctx.lineTo(256, 98);
    ctx.lineTo(438, 188);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Warm Interior Room Glow
    ctx.fillStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.fillRect(102, 191, 148, 77);
    ctx.fillRect(262, 191, 148, 77);
    ctx.fillRect(102, 282, 148, 74);
    ctx.fillRect(262, 282, 148, 74);

    // Mini sofa, bed, chandelier silhouettes
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(120, 325, 76, 26);
    ctx.fillStyle = '#7c3aed';
    ctx.fillRect(285, 322, 88, 28);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(135, 232, 58, 34);
    ctx.restore();

    // Infinity Pool in Foreground
    const pool = ctx.createLinearGradient(0, 368, 0, 430);
    pool.addColorStop(0, '#38bdf8');
    pool.addColorStop(1, '#0284c7');
    ctx.fillStyle = pool;
    ctx.fillRect(88, 368, 336, 48);
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 3;
    ctx.strokeRect(88, 368, 336, 48);

    // Glossy Candy Gems at Bottom
    function drawGem(cx, cy, r, c1, c2, c3) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 14;
      const g = ctx.createRadialGradient(-r * 0.3, -r * 0.35, 2, 0, 0, r);
      g.addColorStop(0, c1);
      g.addColorStop(0.55, c2);
      g.addColorStop(1, c3);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.28, -r * 0.32, r * 0.3, r * 0.15, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawGem(168, 435, 38, '#fda4af', '#f43f5e', '#881337');
    drawGem(256, 442, 44, '#fde047', '#f59e0b', '#78350f');
    drawGem(344, 435, 38, '#7dd3fc', '#0ea5e9', '#0c4a6e');

    ctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 488, 488);

    return canvas.toDataURL('image/png');
  }

  window.ARCADE_GAMES = window.ARCADE_GAMES || [];
  window.ARCADE_GAMES.push({
    id: 'gem-manor-tycoon',
    title: 'Gem Manor Tycoon',
    description: 'Crush glossy candies across 1,000 levels, earn passive estate income per second, and furnish a detailed architectural house from a 1-room studio to a 2-story mansion.',
    category: 'Puzzle',
    icon: createGameIcon(),
    bannerGradient: 'linear-gradient(135deg, #4c1d95 0%, #be185d 52%, #d97706 100%)',
    controls: [
      'Click / Swipe Candies — Swap Adjacent Candies to Match 3+',
      'Click Rooms & Furniture Inside House — Interact, Turn On TV/Lights/Fountain & Collect Tips',
      'R Key — Restart Current Puzzle Level',
      'H Key — Switch Between Estate & Candy Puzzle',
      'M Key — Mute / Unmute Audio'
    ],
    start: function (container) {
      const GAME_ID = 'gem-manor-tycoon';
      const HS_KEY = GAME_ID + '_highscore';
      const PT_KEY = GAME_ID + '_playtime';
      const SLOTS_KEY = GAME_ID + '_slots';

      let bestHighScore = parseInt(localStorage.getItem(HS_KEY) || '0', 10) || 0;
      let totalPlaytime = parseFloat(localStorage.getItem(PT_KEY) || '0') || 0;

      // ---------------------------------------------------------
      // 7 ARCHITECTURAL HOUSES (1 Room -> 2 Floors + Super Pool + Driveway)
      // ---------------------------------------------------------
      const HOUSES = [
        {
          id: 'cabin',
          tier: 1,
          name: '1-Room Starter Studio',
          cost: 0,
          incomePerSec: 2,
          puzzleMult: 1.0,
          floors: 1,
          zones: ['living'],
          sky: ['#38bdf8', '#e0f2fe'],
          lawn: '#4d7c0f',
          exteriorWall: '#e7e5e4',
          roofColor: '#7c2d12',
          trimColor: '#ffffff',
          livingWall: '#fef3c7',
          floorWood: '#92400e',
          desc: 'Cozy 1-room timber-floor studio with arched window. Earns $2/sec passive rent.'
        },
        {
          id: 'cottage',
          tier: 2,
          name: 'Porch & Garden Cottage',
          cost: 900,
          incomePerSec: 8,
          puzzleMult: 1.25,
          floors: 1,
          zones: ['living', 'porch'],
          sky: ['#0284c7', '#bae6fd'],
          lawn: '#3f6212',
          exteriorWall: '#fafaf9',
          roofColor: '#991b1b',
          trimColor: '#fef3c7',
          livingWall: '#ecfdf5',
          floorWood: '#78350f',
          desc: 'Adds a covered Front Veranda & Patio Deck! Earns $8/sec + 1.25x puzzle cash.'
        },
        {
          id: 'suburban',
          tier: 3,
          name: 'Suburban Family Residence',
          cost: 3200,
          incomePerSec: 24,
          puzzleMult: 1.55,
          floors: 1,
          zones: ['living', 'porch', 'bedroom'],
          sky: ['#0369a1', '#7dd3fc'],
          lawn: '#365314',
          exteriorWall: '#f1f5f9',
          roofColor: '#1e293b',
          trimColor: '#e2e8f0',
          livingWall: '#eff6ff',
          floorWood: '#6b4423',
          desc: 'Expands with a dedicated Master Bedroom Wing! Earns $24/sec + 1.55x puzzle cash.'
        },
        {
          id: 'poolvilla',
          tier: 4,
          name: 'Palm Poolside Villa',
          cost: 11000,
          incomePerSec: 68,
          puzzleMult: 1.95,
          floors: 1,
          zones: ['living', 'porch', 'bedroom', 'pool'],
          sky: ['#f97316', '#fde047'],
          lawn: '#4d7c0f',
          exteriorWall: '#fffbeb',
          roofColor: '#b45309',
          trimColor: '#fef08a',
          livingWall: '#fef9c3',
          floorWood: '#a16207',
          desc: 'Unlocks the Backyard Swimming Pool & Travertine Deck! Earns $68/sec.'
        },
        {
          id: 'twostory',
          tier: 5,
          name: '2-Story Modern Residence',
          cost: 34000,
          incomePerSec: 185,
          puzzleMult: 2.45,
          floors: 2,
          zones: ['living', 'porch', 'bedroom', 'pool', 'upstairs'],
          sky: ['#2563eb', '#93c5fd'],
          lawn: '#15803d',
          exteriorWall: '#f8fafc',
          roofColor: '#0f172a',
          trimColor: '#38bdf8',
          livingWall: '#f1f5f9',
          floorWood: '#475569',
          desc: 'Constructs a full 2nd Story with Spiral Staircase & Upper Entertainment Loft!'
        },
        {
          id: 'drivewaymansion',
          tier: 6,
          name: 'Beverly Hills Grand Estate',
          cost: 95000,
          incomePerSec: 480,
          puzzleMult: 3.1,
          floors: 2,
          zones: ['living', 'porch', 'bedroom', 'pool', 'upstairs', 'driveway'],
          sky: ['#6d28d9', '#f472b6'],
          lawn: '#166534',
          exteriorWall: '#fefce8',
          roofColor: '#451a03',
          trimColor: '#fbbf24',
          livingWall: '#faf5ff',
          floorWood: '#854d0e',
          desc: 'Paves a Grand Motor-Court Driveway for supercars & tiered fountains! Earns $480/sec.'
        },
        {
          id: 'megamansion',
          tier: 7,
          name: '2-Story Super-Pool Megamansion',
          cost: 260000,
          incomePerSec: 1350,
          puzzleMult: 4.2,
          floors: 2,
          zones: ['living', 'porch', 'bedroom', 'pool', 'upstairs', 'driveway'],
          sky: ['#1e1b4b', '#c084fc'],
          lawn: '#14532d',
          exteriorWall: '#ffffff',
          roofColor: '#090d16',
          trimColor: '#fde047',
          livingWall: '#eef2ff',
          floorWood: '#312e81',
          desc: 'The ultimate 2-floor architectural estate with Super Infinity Pool & Rooftop Helipad ($1,350/sec!).'
        }
      ];

      // ---------------------------------------------------------
      // 20 FULL-SCALE ARCHITECTURAL FURNITURE & EXTERIOR ITEMS
      // (Rendered as real 2.5D furniture inside rooms & yard — NO floating icon boxes!)
      // ---------------------------------------------------------
      const ESTATE_OBJECTS = [
        // TIER 1 — LIVING ROOM
        { id: 'obj_rug', name: 'Woven Persian Area Rug', zone: 'living', unlockHouseTier: 1, cost: 120, incomeAdd: 2, desc: 'Intricate crimson & gold woven rug laid flat across the hardwood floor.' },
        { id: 'obj_sofa', name: 'Tufted Navy Velvet Sofa', zone: 'living', unlockHouseTier: 1, cost: 240, incomeAdd: 4, desc: 'Deep-cushioned 3-seat sofa with throw pillows and oak legs.' },
        { id: 'obj_tv', name: '65" Wall-Mounted OLED TV', zone: 'living', unlockHouseTier: 1, cost: 420, incomeAdd: 7, desc: 'Ultra-thin cinema display mounted above a walnut media console (click to toggle channel!).' },
        { id: 'obj_plant', name: 'Fiddle-Leaf Fig & Bookshelf', zone: 'living', unlockHouseTier: 1, cost: 180, incomeAdd: 3, desc: 'Tall potted fig tree beside a stocked oak bookcase.' },

        // TIER 2 — FRONT PORCH & PATIO
        { id: 'obj_porch_swing', name: 'Suspended Oak Porch Swing', zone: 'porch', unlockHouseTier: 2, cost: 650, incomeAdd: 11, desc: 'Hanging timber porch swing with plush cushions gently swaying on chains.' },
        { id: 'obj_bbq', name: 'Stainless Steel BBQ Grill', zone: 'porch', unlockHouseTier: 2, cost: 980, incomeAdd: 16, desc: 'Hooded gourmet grill with side prep shelves on the veranda.' },
        { id: 'obj_lanterns', name: 'Warm Copper Porch Lanterns', zone: 'porch', unlockHouseTier: 2, cost: 520, incomeAdd: 9, desc: 'Glowing architectural wall sconces illuminating the front entrance.' },

        // TIER 3 — MASTER BEDROOM WING
        { id: 'obj_bed', name: 'King Four-Poster Canopy Bed', zone: 'bedroom', unlockHouseTier: 3, cost: 1850, incomeAdd: 28, desc: 'Mahogany four-poster bed with quilted duvet, pillows & headboard.' },
        { id: 'obj_wardrobe', name: 'Illuminated Glass Wardrobe', zone: 'bedroom', unlockHouseTier: 3, cost: 2400, incomeAdd: 36, desc: 'Floor-to-ceiling closet with hanging designer suits & dresses.' },
        { id: 'obj_vanity', name: 'Hollywood Vanity & Lamp', zone: 'bedroom', unlockHouseTier: 3, cost: 1600, incomeAdd: 24, desc: 'Bulbed dressing mirror desk with velvet cushioned stool.' },

        // TIER 4 — BACKYARD SWIMMING POOL
        { id: 'obj_pool_slide', name: 'Resort Curved Water Slide', zone: 'pool', unlockHouseTier: 4, cost: 4800, incomeAdd: 65, desc: 'Twisting turquoise water slide with ladder cascading into the pool.' },
        { id: 'obj_loungers', name: 'Twin Cabana Loungers & Umbrella', zone: 'pool', unlockHouseTier: 4, cost: 3600, incomeAdd: 48, desc: 'Reclining teak sunbeds shaded by a striped resort umbrella.' },
        { id: 'obj_hottub', name: 'Steaming Cedar Spa Jacuzzi', zone: 'pool', unlockHouseTier: 4, cost: 6400, incomeAdd: 85, desc: 'Elevated redwood hot tub bubbling beside the pool deck.' },

        // TIER 5 — 2ND STORY UPSTAIRS LOFT & BALCONY
        { id: 'obj_piano', name: 'Ebony Concert Grand Piano', zone: 'upstairs', unlockHouseTier: 5, cost: 12500, incomeAdd: 160, desc: 'Open-lid glossy black grand piano with bench on the 2nd floor.' },
        { id: 'obj_arcade', name: 'Championship Billiards Table', zone: 'upstairs', unlockHouseTier: 5, cost: 15000, incomeAdd: 195, desc: 'Emerald-felt mahogany pool table with cue rack in the upper loft.' },
        { id: 'obj_telescope', name: 'Brass Balcony Telescope', zone: 'upstairs', unlockHouseTier: 5, cost: 9800, incomeAdd: 125, desc: 'Tripod-mounted astronomical refractor telescope overlooking the sky.' },

        // TIER 6 & 7 — GRAND DRIVEWAY & SUPER ESTATE
        { id: 'obj_sportscar', name: 'Crimson V12 Mid-Engine Supercar', zone: 'driveway', unlockHouseTier: 6, cost: 32000, incomeAdd: 420, desc: 'Sleek aerodynamic supercar with alloy wheels & LED headlights on the driveway.' },
        { id: 'obj_fountain', name: '3-Tier Marble Courtyard Fountain', zone: 'driveway', unlockHouseTier: 6, cost: 24000, incomeAdd: 310, desc: 'Sculpted stone fountain spraying sparkling water arcs in the motor court.' },
        { id: 'obj_helipad', name: 'Rooftop VIP Helipad & Chopper', zone: 'upstairs', unlockHouseTier: 7, cost: 85000, incomeAdd: 1100, desc: 'Reinforced H-pad on the 2-story roof with a gold-trimmed executive helicopter!' },
        { id: 'obj_superyacht_pool', name: 'LED Infinity Waterfall Wall', zone: 'pool', unlockHouseTier: 7, cost: 68000, incomeAdd: 890, desc: 'Illuminated glass infinity edge & cascading waterfall on the Super Pool.' }
      ];

      // ---------------------------------------------------------
      // DEDICATED REALISTIC 2.5D FURNITURE RENDERER
      // Draws actual architectural furniture scaled to room dimensions
      // ---------------------------------------------------------
      function renderActualFurniture(ctx, id, metrics, t) {
        const {
          livingX, livingW, groundY, floorH,
          bedX, bedW, hasBedroom,
          porchX, porchW, hasPorch,
          poolX, poolY, poolW, poolH, hasPool,
          houseX, houseW, upY, isTwoStory, houseTopY,
          dwCenterX, dwY, hasDriveway,
          tvChannel, lightsOn
        } = metrics;

        ctx.save();

        // 1. LIVING ROOM FURNITURE
        if (id === 'obj_rug') {
          const rw = livingW * 0.62;
          const rx = livingX + (livingW - rw) * 0.5;
          const ry = groundY - 11;
          ctx.fillStyle = '#9f1239';
          ctx.beginPath();
          ctx.moveTo(rx + 10, ry - 4);
          ctx.lineTo(rx + rw - 10, ry - 4);
          ctx.lineTo(rx + rw, ry + 5);
          ctx.lineTo(rx, ry + 5);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        if (id === 'obj_sofa') {
          const sw = Math.min(115, livingW * 0.44);
          const sh = Math.min(34, floorH * 0.34);
          const sx = livingX + livingW * 0.08;
          const sy = groundY - 12 - sh;

          // Wooden sofa legs
          ctx.fillStyle = '#451a03';
          ctx.fillRect(sx + 5, sy + sh - 3, 4, 5);
          ctx.fillRect(sx + sw - 9, sy + sh - 3, 4, 5);

          // Backrest
          const backGrad = ctx.createLinearGradient(sx, sy, sx, sy + sh);
          backGrad.addColorStop(0, '#1d4ed8');
          backGrad.addColorStop(1, '#1e3a8a');
          ctx.fillStyle = backGrad;
          ctx.beginPath();
          ctx.roundRect(sx + 4, sy, sw - 8, sh * 0.62, [7, 7, 2, 2]);
          ctx.fill();

          // Seat cushions (3 segmented cushions)
          ctx.fillStyle = '#2563eb';
          const cw = (sw - 16) / 3;
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.roundRect(sx + 7 + i * (cw + 1), sy + sh * 0.45, cw, sh * 0.36, 4);
            ctx.fill();
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }

          // Left & Right Rolled Armrests
          ctx.fillStyle = '#1e40af';
          ctx.beginPath();
          ctx.roundRect(sx, sy + sh * 0.28, 9, sh * 0.65, 4);
          ctx.roundRect(sx + sw - 9, sy + sh * 0.28, 9, sh * 0.65, 4);
          ctx.fill();

          // Decorative accent throw pillows
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.roundRect(sx + 10, sy + sh * 0.24, 11, 10, 3);
          ctx.fill();
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.roundRect(sx + sw - 21, sy + sh * 0.24, 11, 10, 3);
          ctx.fill();
        }

        if (id === 'obj_tv') {
          const tw = Math.min(82, livingW * 0.34);
          const th = Math.min(44, floorH * 0.42);
          const tx = livingX + livingW * 0.58;
          const ty = groundY - 12 - floorH * 0.76;

          // Walnut Media Credenza Cabinet on Floor
          const cabH = Math.min(18, floorH * 0.18);
          const cabY = groundY - 12 - cabH;
          ctx.fillStyle = '#451a03';
          ctx.fillRect(tx - 4, cabY, tw + 8, cabH);
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 1;
          ctx.strokeRect(tx - 4, cabY, tw + 8, cabH);
          // Cabinet drawers
          ctx.fillStyle = '#78350f';
          ctx.fillRect(tx, cabY + 3, tw * 0.46, cabH - 6);
          ctx.fillRect(tx + tw * 0.52, cabY + 3, tw * 0.46, cabH - 6);

          // Wall-Mounted 65" OLED Bezel
          ctx.fillStyle = '#090d16';
          ctx.beginPath();
          ctx.roundRect(tx, ty, tw, th, 3);
          ctx.fill();
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Live Animated OLED Screen Content
          const scrGrad = ctx.createLinearGradient(tx + 3, ty + 3, tx + tw - 3, ty + th - 3);
          if (tvChannel % 3 === 0) {
            scrGrad.addColorStop(0, '#0284c7');
            scrGrad.addColorStop(1, '#34d399');
          } else if (tvChannel % 3 === 1) {
            scrGrad.addColorStop(0, '#be185d');
            scrGrad.addColorStop(1, '#f59e0b');
          } else {
            scrGrad.addColorStop(0, '#4f46e5');
            scrGrad.addColorStop(1, '#ec4899');
          }
          ctx.fillStyle = scrGrad;
          ctx.fillRect(tx + 3, ty + 3, tw - 6, th - 6);

          // Subtle screen cinema wave
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.beginPath();
          ctx.arc(tx + tw * 0.35 + Math.sin(t * 2) * 8, ty + th * 0.48, 6, 0, Math.PI * 2);
          ctx.fill();
        }

        if (id === 'obj_plant') {
          const px = livingX + livingW * 0.91;
          const py = groundY - 12;

          // Tall Oak Bookshelf behind plant
          const bw = Math.min(28, livingW * 0.12);
          const bh = Math.min(62, floorH * 0.62);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(px - bw - 6, py - bh, bw, bh);
          const bookColors = ['#ef4444', '#3b82f6', '#eab308', '#10b981', '#a855f7'];
          for (let shelf = 1; shelf <= 3; shelf++) {
            const sy = py - bh + (bh / 4) * shelf;
            ctx.fillStyle = '#451a03';
            ctx.fillRect(px - bw - 6, sy, bw, 2.5);
            for (let b = 0; b < 4; b++) {
              ctx.fillStyle = bookColors[(shelf + b) % bookColors.length];
              ctx.fillRect(px - bw - 3 + b * 5.5, sy - 9, 4, 9);
            }
          }

          // Terracotta Ceramic Planter
          ctx.fillStyle = '#c2410c';
          ctx.beginPath();
          ctx.moveTo(px - 8, py - 14);
          ctx.lineTo(px + 8, py - 14);
          ctx.lineTo(px + 6, py);
          ctx.lineTo(px - 6, py);
          ctx.closePath();
          ctx.fill();

          // Trunk & Lush Fiddle-Leaf Canopy
          ctx.strokeStyle = '#713f12';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(px, py - 14);
          ctx.lineTo(px, py - 34);
          ctx.stroke();

          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.arc(px, py - 36, 11, 0, Math.PI * 2);
          ctx.arc(px - 7, py - 29, 8, 0, Math.PI * 2);
          ctx.arc(px + 7, py - 29, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(px - 2, py - 38, 6, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. FRONT PORCH & PATIO FURNITURE
        if (id === 'obj_porch_swing' && hasPorch) {
          const cx = porchX + porchW * 0.56;
          const topY = groundY - floorH * 0.76;
          const sway = Math.sin(t * 2.1) * 3;
          const seatY = groundY - 26;

          // Hanging metal chains
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(cx - 14, topY);
          ctx.lineTo(cx - 14 + sway, seatY);
          ctx.moveTo(cx + 14, topY);
          ctx.lineTo(cx + 14 + sway, seatY);
          ctx.stroke();

          // Timber Porch Swing Bench
          ctx.fillStyle = '#92400e';
          ctx.fillRect(cx - 17 + sway, seatY - 10, 34, 10);
          ctx.fillStyle = '#b45309';
          ctx.fillRect(cx - 18 + sway, seatY, 36, 5);
          // Cream cushion
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(cx - 15 + sway, seatY - 3, 30, 3);
        }

        if (id === 'obj_bbq' && hasPorch) {
          const bx = porchX + porchW * 0.16;
          const by = groundY - 8;
          // Cart legs & wheels
          ctx.fillStyle = '#334155';
          ctx.fillRect(bx - 11, by - 16, 22, 14);
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(bx - 8, by - 2, 3, 0, Math.PI * 2);
          ctx.arc(bx + 8, by - 2, 3, 0, Math.PI * 2);
          ctx.fill();
          // Stainless steel dome hood
          const steel = ctx.createLinearGradient(bx - 12, by - 28, bx + 12, by - 16);
          steel.addColorStop(0, '#e2e8f0');
          steel.addColorStop(1, '#64748b');
          ctx.fillStyle = steel;
          ctx.beginPath();
          ctx.arc(bx, by - 16, 11, Math.PI, 0);
          ctx.fill();
          // Side prep shelves
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(bx - 17, by - 16, 5, 2.5);
          ctx.fillRect(bx + 12, by - 16, 5, 2.5);
        }

        if (id === 'obj_lanterns' && hasPorch) {
          const lx1 = porchX + 8;
          const lx2 = porchX + porchW - 10;
          const ly = groundY - floorH * 0.56;
          [lx1, lx2].forEach((lx) => {
            if (lightsOn) {
              const glow = ctx.createRadialGradient(lx, ly + 4, 2, lx, ly + 4, 22);
              glow.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
              glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
              ctx.fillStyle = glow;
              ctx.beginPath();
              ctx.arc(lx, ly + 4, 22, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(lx - 4, ly, 8, 10);
            ctx.fillStyle = lightsOn ? '#fef08a' : '#94a3b8';
            ctx.fillRect(lx - 2.5, ly + 2, 5, 6);
          });
        }

        // 3. MASTER BEDROOM WING FURNITURE
        if (id === 'obj_bed' && hasBedroom) {
          const bw = Math.min(108, bedW * 0.52);
          const bh = Math.min(48, floorH * 0.48);
          const bx = bedX + bedW * 0.24;
          const by = groundY - 12;

          // 4 Mahogany Canopy Posts & Top Frame
          ctx.fillStyle = '#451a03';
          ctx.fillRect(bx, by - bh, 4, bh);
          ctx.fillRect(bx + bw - 4, by - bh, 4, bh);
          ctx.fillRect(bx, by - bh, bw, 4);

          // Headboard
          ctx.fillStyle = '#78350f';
          ctx.fillRect(bx + 3, by - bh * 0.65, 6, bh * 0.45);

          // Mattress & Silk Duvet
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(bx + 4, by - 18, bw - 8, 12);
          ctx.fillStyle = '#7c3aed';
          ctx.beginPath();
          ctx.roundRect(bx + 22, by - 19, bw - 25, 13, [4, 4, 0, 0]);
          ctx.fill();
          ctx.fillStyle = '#c4b5fd';
          ctx.fillRect(bx + 22, by - 19, 10, 13);

          // Fluffy Pillows
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.roundRect(bx + 9, by - 22, 13, 6, 3);
          ctx.fill();
        }

        if (id === 'obj_wardrobe' && hasBedroom) {
          const ww = Math.min(44, bedW * 0.22);
          const wh = Math.min(68, floorH * 0.68);
          const wx = bedX + bedW * 0.76;
          const wy = groundY - 12 - wh;

          ctx.fillStyle = '#451a03';
          ctx.fillRect(wx, wy, ww, wh);
          // Warm LED interior closet glow
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(wx + 3, wy + 3, ww - 6, wh - 6);
          // Clothes rod & hanging garments
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(wx + 3, wy + 12, ww - 6, 2);
          const outfitColors = ['#f43f5e', '#0ea5e9', '#10b981', '#eab308', '#8b5cf6'];
          for (let i = 0; i < 5; i++) {
            const ox = wx + 5 + i * ((ww - 10) / 5);
            ctx.fillStyle = outfitColors[i];
            ctx.fillRect(ox, wy + 14, 4.5, wh * 0.42);
          }
        }

        if (id === 'obj_vanity' && hasBedroom) {
          const vw = Math.min(36, bedW * 0.18);
          const vx = bedX + bedW * 0.04;
          const vy = groundY - 12;

          // Desk legs & top
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(vx, vy - 22, vw, 4);
          ctx.fillRect(vx + 2, vy - 22, 3, 22);
          ctx.fillRect(vx + vw - 5, vy - 22, 3, 22);

          // Hollywood Lit Mirror
          ctx.fillStyle = '#bae6fd';
          ctx.fillRect(vx + 5, vy - 44, vw - 10, 22);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.strokeRect(vx + 5, vy - 44, vw - 10, 22);

          // Velvet Stool
          ctx.fillStyle = '#ec4899';
          ctx.beginPath();
          ctx.roundRect(vx + vw * 0.25, vy - 13, vw * 0.5, 6, 3);
          ctx.fill();
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(vx + vw * 0.35, vy - 7, 2, 7);
          ctx.fillRect(vx + vw * 0.62, vy - 7, 2, 7);
        }

        // 4. BACKYARD SWIMMING POOL ITEMS
        if (id === 'obj_pool_slide' && hasPool) {
          const sx = poolX + poolW * 0.72;
          const sy = poolY + 4;
          // Ladder
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(sx + 16, sy);
          ctx.lineTo(sx + 16, sy - 34);
          ctx.moveTo(sx + 23, sy);
          ctx.lineTo(sx + 23, sy - 34);
          ctx.stroke();
          // Curved Turquoise Water Slide Flume
          ctx.strokeStyle = '#06b6d4';
          ctx.lineWidth = 9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(sx + 18, sy - 32);
          ctx.bezierCurveTo(sx - 4, sy - 32, sx + 4, sy - 8, sx - 16, sy + 6);
          ctx.stroke();
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        if (id === 'obj_loungers' && hasPool) {
          const lx = poolX + 4;
          const ly = poolY - 12;
          // Striped Resort Umbrella
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(lx + 24, ly + 4);
          ctx.lineTo(lx + 24, ly - 28);
          ctx.stroke();
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.arc(lx + 24, ly - 26, 20, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(lx + 24, ly - 26, 11, Math.PI, 0);
          ctx.fill();

          // Twin Sun Loungers
          [0, 26].forEach((off) => {
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(lx + off, ly, 20, 5);
            ctx.beginPath();
            ctx.moveTo(lx + off, ly);
            ctx.lineTo(lx + off - 5, ly - 8);
            ctx.lineTo(lx + off - 2, ly - 9);
            ctx.lineTo(lx + off + 3, ly);
            ctx.fill();
          });
        }

        if (id === 'obj_hottub' && hasPool) {
          const hx = poolX - 6;
          const hy = poolY + poolH + 14;
          // Cedar Jacuzzi Tub
          ctx.fillStyle = '#92400e';
          ctx.beginPath();
          ctx.roundRect(hx, hy - 18, 44, 18, 5);
          ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(hx + 3, hy - 16, 38, 5);
          // Rising steam wisps
          ctx.strokeStyle = 'rgba(255,255,255,0.55)';
          ctx.lineWidth = 1.5;
          for (let s = 0; s < 3; s++) {
            const wx = hx + 10 + s * 11 + Math.sin(t * 2.5 + s) * 2;
            ctx.beginPath();
            ctx.moveTo(wx, hy - 18);
            ctx.quadraticCurveTo(wx + 3, hy - 26, wx - 1, hy - 33);
            ctx.stroke();
          }
        }

        if (id === 'obj_superyacht_pool' && hasPool) {
          // Glowing Neon Infinity Waterfall Edge along bottom of pool
          const grad = ctx.createLinearGradient(poolX, poolY + poolH - 4, poolX + poolW, poolY + poolH + 8);
          grad.addColorStop(0, '#38bdf8');
          grad.addColorStop(0.5, '#c084fc');
          grad.addColorStop(1, '#38bdf8');
          ctx.fillStyle = grad;
          ctx.fillRect(poolX, poolY + poolH - 3, poolW, 10);
        }

        // 5. 2ND FLOOR UPSTAIRS LOFT & ROOFTOP ITEMS
        if (id === 'obj_piano' && isTwoStory) {
          const px = houseX + houseW * 0.14;
          const py = upY + floorH - 8;
          // Ebony Grand Piano Body & Legs
          ctx.fillStyle = '#090d16';
          ctx.fillRect(px + 4, py - 14, 3, 14);
          ctx.fillRect(px + 28, py - 14, 3, 14);
          ctx.fillRect(px + 44, py - 14, 3, 14);
          ctx.beginPath();
          ctx.roundRect(px, py - 24, 52, 12, [4, 12, 2, 2]);
          ctx.fill();
          // Open Angled Piano Lid
          ctx.beginPath();
          ctx.moveTo(px + 6, py - 24);
          ctx.lineTo(px + 46, py - 38);
          ctx.lineTo(px + 50, py - 35);
          ctx.lineTo(px + 12, py - 24);
          ctx.fill();
          // White & Black Keys
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(px + 2, py - 18, 18, 3);
        }

        if (id === 'obj_arcade' && isTwoStory) {
          const bx = houseX + houseW * 0.46;
          const by = upY + floorH - 8;
          // Championship Mahogany & Emerald Billiards Table
          ctx.fillStyle = '#451a03';
          ctx.fillRect(bx + 4, by - 14, 5, 14);
          ctx.fillRect(bx + 54, by - 14, 5, 14);
          ctx.fillRect(bx, by - 20, 64, 8);
          ctx.fillStyle = '#10b981';
          ctx.fillRect(bx + 3, by - 23, 58, 4);
          // Billiard balls
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(bx + 16, by - 24, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(bx + 44, by - 24, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        if (id === 'obj_telescope' && isTwoStory) {
          const tx = houseX + houseW * 0.82;
          const ty = upY + floorH - 8;
          // Brass Tripod
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tx, ty - 22);
          ctx.lineTo(tx - 9, ty);
          ctx.moveTo(tx, ty - 22);
          ctx.lineTo(tx + 9, ty);
          ctx.stroke();
          // Brass Refractor Tube angled to sky
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(tx - 10, ty - 18);
          ctx.lineTo(tx + 14, ty - 34);
          ctx.stroke();
        }

        if (id === 'obj_helipad' && isTwoStory) {
          const hx = houseX + houseW * 0.5;
          const hy = houseTopY - (houseW * 0.13);
          // Rooftop Helipad Platform
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(hx - 36, hy - 6, 72, 7);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.strokeRect(hx - 36, hy - 6, 72, 7);
          // Executive Chopper Fuselage
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.ellipse(hx, hy - 16, 18, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(hx + 8, hy - 17, 6, 0, Math.PI * 2);
          ctx.fill();
          // Tail boom & spinning rotor
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(hx - 14, hy - 16);
          ctx.lineTo(hx - 32, hy - 19);
          ctx.stroke();
          const rotorW = 28 * Math.abs(Math.cos(t * 14));
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(hx - rotorW, hy - 28);
          ctx.lineTo(hx + rotorW, hy - 28);
          ctx.stroke();
        }

        // 6. GRAND MOTOR-COURT DRIVEWAY ITEMS
        if (id === 'obj_sportscar' && hasDriveway) {
          const cx = dwCenterX - 38;
          const cy = dwY + 26;
          // Crimson V12 Supercar Silhouette
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.moveTo(cx - 34, cy);
          ctx.lineTo(cx - 30, cy - 11);
          ctx.lineTo(cx - 10, cy - 19);
          ctx.lineTo(cx + 12, cy - 19);
          ctx.lineTo(cx + 34, cy - 9);
          ctx.lineTo(cx + 36, cy);
          ctx.closePath();
          ctx.fill();
          // Tinted glass cockpit
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.moveTo(cx - 8, cy - 17);
          ctx.lineTo(cx + 10, cy - 17);
          ctx.lineTo(cx + 20, cy - 10);
          ctx.lineTo(cx - 14, cy - 10);
          ctx.closePath();
          ctx.fill();
          // Glowing LED headlights
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(cx + 31, cy - 8, 5, 3);
          // Alloy Wheels
          [cx - 20, cx + 20].forEach((wx) => {
            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.arc(wx, cy, 7.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.arc(wx, cy, 4, 0, Math.PI * 2);
            ctx.fill();
          });
        }

        if (id === 'obj_fountain' && hasDriveway) {
          const fx = dwCenterX + 42;
          const fy = dwY + 14;
          // Marble Basin & 2 Tiers
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.ellipse(fx, fy, 24, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.ellipse(fx, fy - 1, 20, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(fx - 3, fy - 22, 6, 21);
          ctx.beginPath();
          ctx.ellipse(fx, fy - 13, 13, 4, 0, 0, Math.PI * 2);
          ctx.fill();
          // Animated water arcs
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 1.6;
          const spray = Math.sin(t * 6) * 2;
          ctx.beginPath();
          ctx.moveTo(fx, fy - 23);
          ctx.quadraticCurveTo(fx - 11, fy - 32 - spray, fx - 14, fy - 13);
          ctx.moveTo(fx, fy - 23);
          ctx.quadraticCurveTo(fx + 11, fy - 32 - spray, fx + 14, fy - 13);
          ctx.stroke();
        }

        ctx.restore();
      }

      // ---------------------------------------------------------
      // 3-SLOT SAVE SYSTEM + OFFLINE PASSIVE EARNINGS
      // ---------------------------------------------------------
      function createDefaultSaveData(slotIndex) {
        return {
          slotName: 'Estate ' + (slotIndex + 1),
          level: 1,
          money: 300,
          totalEarned: 300,
          ownedHouses: ['cabin'],
          equippedHouse: 'cabin',
          ownedObjects: [],
          playtimeSec: 0,
          lastSavedAt: Date.now()
        };
      }

      function loadAllSlots() {
        try {
          const raw = localStorage.getItem(SLOTS_KEY);
          if (!raw) return [null, null, null];
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) return [null, null, null];
          return [parsed[0] || null, parsed[1] || null, parsed[2] || null];
        } catch (e) {
          return [null, null, null];
        }
      }

      function writeAllSlots(arr) {
        try {
          localStorage.setItem(SLOTS_KEY, JSON.stringify(arr));
        } catch (e) {}
      }

      let slots = loadAllSlots();
      let activeSlotIndex = -1;
      let saveData = null;

      function getActiveHouse() {
        if (!saveData) return HOUSES[0];
        return HOUSES.find((h) => h.id === saveData.equippedHouse) || HOUSES[0];
      }

      function getIncomePerSecond() {
        if (!saveData) return 0;
        const house = getActiveHouse();
        let total = house.incomePerSec;
        (saveData.ownedObjects || []).forEach((id) => {
          const obj = ESTATE_OBJECTS.find((o) => o.id === id);
          if (obj) total += obj.incomeAdd;
        });
        return total;
      }

      function persistActiveSlot() {
        if (activeSlotIndex >= 0 && saveData) {
          saveData.lastSavedAt = Date.now();
          slots[activeSlotIndex] = saveData;
          writeAllSlots(slots);
        }
        const netWorth = saveData ? Math.floor(saveData.totalEarned) : 0;
        if (netWorth > bestHighScore) {
          bestHighScore = netWorth;
          localStorage.setItem(HS_KEY, String(bestHighScore));
        }
        localStorage.setItem(PT_KEY, String(Math.floor(totalPlaytime)));
      }

      // ---------------------------------------------------------
      // 1,000-LEVEL PROGRESSION GENERATOR
      // ---------------------------------------------------------
      function getLevelConfig(lvl) {
        const clamped = Math.max(1, Math.min(1000, lvl));
        const numColors = clamped < 30 ? 5 : 6;
        const isBoss = clamped % 10 === 0;
        const moves = Math.max(16, 28 - Math.floor(clamped / 75)) - (isBoss ? 2 : 0);
        const targetScore = Math.round((850 + clamped * 230 + Math.pow(clamped, 1.36) * 16) * (isBoss ? 1.2 : 1.0));
        const jellyCount = clamped < 6 ? 0 : Math.min(24, Math.floor((clamped - 4) / 12) + (isBoss ? 3 : 0));
        const baseReward = Math.round((130 + clamped * 24 + Math.pow(clamped, 1.15) * 6) * (isBoss ? 1.5 : 1.0));
        return { level: clamped, rows: 8, cols: 8, numColors, moves, targetScore, jellyCount, baseReward, isBoss };
      }

      // ---------------------------------------------------------
      // WEB AUDIO SYNTHESIZER (Sweet Candy Pops & Cash Chimes)
      // ---------------------------------------------------------
      let audioCtx = null;
      let isMuted = false;

      function ensureAudio() {
        if (isMuted) return;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      }

      function playTone(freq, type, duration, vol, delay = 0) {
        if (isMuted) return;
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.24, now + duration);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      }

      function playCandyPop(combo) {
        const base = 440 + Math.min(12, combo) * 70;
        playTone(base, 'sine', 0.14, 0.09, 0);
        playTone(base * 1.33, 'triangle', 0.18, 0.07, 0.04);
      }

      function playCashSound() {
        playTone(587.33, 'sine', 0.11, 0.09, 0);
        playTone(880, 'sine', 0.14, 0.09, 0.06);
        playTone(1174.66, 'triangle', 0.24, 0.1, 0.12);
      }

      // ---------------------------------------------------------
      // UI STYLES & ROOT
      // ---------------------------------------------------------
      container.innerHTML = '';
      container.style.position = 'relative';
      container.style.overflow = 'hidden';
      container.style.background = '#090614';
      container.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      container.style.color = '#f8fafc';
      container.style.userSelect = 'none';

      const styleEl = document.createElement('style');
      styleEl.textContent = `
        @keyframes gmPopIn {
          0% { opacity: 0; transform: scale(0.95) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .gm-btn {
          background: rgba(30, 27, 75, 0.82);
          border: 1px solid rgba(167, 139, 250, 0.32);
          color: #f1f5f9;
          padding: 7px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .gm-btn:hover { border-color: #fbbf24; transform: translateY(-1px); background: rgba(67, 56, 202, 0.6); }
        .gm-btn-gold {
          background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%);
          border: 1px solid #fef08a;
          color: #0f172a;
          font-weight: 900;
          box-shadow: 0 4px 16px rgba(245, 158, 11, 0.35);
        }
        .gm-btn-pink {
          background: linear-gradient(135deg, #f43f5e 0%, #be123c 100%);
          border: 1px solid #fda4af;
          color: #ffffff;
          font-weight: 900;
          box-shadow: 0 4px 16px rgba(244, 63, 94, 0.4);
        }
        .gm-btn-emerald {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border: 1px solid #a7f3d0;
          color: #ffffff;
          font-weight: 800;
        }
        .gm-card {
          background: rgba(17, 14, 38, 0.86);
          border: 1px solid rgba(167, 139, 250, 0.24);
          border-radius: 16px;
          backdrop-filter: blur(12px);
        }
        .gm-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .gm-scroll::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.4); border-radius: 6px; }
        .gm-scroll::-webkit-scrollbar-thumb { background: rgba(167, 139, 250, 0.45); border-radius: 6px; }
      `;
      container.appendChild(styleEl);

      const root = document.createElement('div');
      root.style.cssText = 'position:absolute; inset:0; display:flex; flex-direction:column; overflow:hidden;';
      container.appendChild(root);

      // ---------------------------------------------------------
      // PORTAL TRANSITION OVERLAY
      // ---------------------------------------------------------
      const transitionOverlay = document.createElement('div');
      transitionOverlay.style.cssText = `
        position:absolute; inset:0; z-index:60; pointer-events:none; opacity:0;
        display:flex; flex-direction:column; justify-content:center; align-items:center;
        background:radial-gradient(circle at center, #4c1d95 0%, #090614 100%);
        transition:opacity 0.22s ease;
      `;
      transitionOverlay.innerHTML = `
        <div style="text-align:center; padding:20px;">
          <div id="gm-tr-badge" style="font-size:11px; font-weight:800; letter-spacing:2.5px; color:#fbbf24; margin-bottom:6px;">LOADING</div>
          <div id="gm-tr-title" style="font-size:30px; font-weight:900; color:#ffffff;">LEVEL 1</div>
          <div id="gm-tr-sub" style="font-size:13px; color:#cbd5e1; margin-top:6px;">Preparing...</div>
        </div>
      `;
      container.appendChild(transitionOverlay);

      function playTransition(badge, title, sub, onMid) {
        transitionOverlay.querySelector('#gm-tr-badge').textContent = badge;
        transitionOverlay.querySelector('#gm-tr-title').textContent = title;
        transitionOverlay.querySelector('#gm-tr-sub').textContent = sub;
        transitionOverlay.style.pointerEvents = 'auto';
        transitionOverlay.style.opacity = '1';
        playTone(330, 'sine', 0.2, 0.06, 0);
        setTimeout(() => {
          if (onMid) onMid();
        }, 220);
        setTimeout(() => {
          transitionOverlay.style.opacity = '0';
          transitionOverlay.style.pointerEvents = 'none';
        }, 460);
      }

      // ---------------------------------------------------------
      // HOW TO PLAY OVERLAY
      // ---------------------------------------------------------
      const helpOverlay = document.createElement('div');
      helpOverlay.style.cssText = `
        position:absolute; inset:0; z-index:55; background:rgba(9,6,20,0.9);
        backdrop-filter:blur(10px); display:none; justify-content:center; align-items:center; padding:20px;
      `;
      helpOverlay.innerHTML = `
        <div class="gm-card" style="max-width:480px; width:100%; padding:22px; border-color:#fbbf24; animation:gmPopIn 0.2s ease;">
          <h2 style="margin:0 0 8px 0; font-size:20px; color:#fbbf24;">HOW TO PLAY GEM MANOR TYCOON</h2>
          <ul style="margin:0 0 16px 0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.6;">
            <li><b>Candy-Crush Style Match-3 (1,000 Levels):</b> Click or swipe adjacent glossy candies to match 3 or more! Match 4 for Striped Candies and 5 for Rainbow Color Bombs.</li>
            <li><b>Passive Income & Offline Rent:</b> Your house earns money every second—even while offline! Upgrading to larger houses boosts $/sec and unlocks new architectural wings.</li>
            <li><b>Interactive Architectural Cutaway:</b> Click rooms inside your house to change TV channels, toggle porch lanterns, splash in the pool, or honk the driveway supercar!</li>
          </ul>
          <button id="gm-help-close" class="gm-btn gm-btn-gold" style="width:100%; padding:10px;">GOT IT!</button>
        </div>
      `;
      container.appendChild(helpOverlay);
      helpOverlay.querySelector('#gm-help-close').addEventListener('click', () => {
        helpOverlay.style.display = 'none';
      });

      // ---------------------------------------------------------
      // ROUTING & HELPERS
      // ---------------------------------------------------------
      let currentView = 'slots';
      let currentPuzzleLevel = 1;
      let estateTab = 'objects';
      let selectedZoneFilter = 'all';
      let houseToastText = '';
      let houseToastTimer = 0;
      let tvChannel = 0;
      let lightsOn = true;

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.json,application/json';
      fileInput.style.display = 'none';
      container.appendChild(fileInput);
      let importTargetSlot = 0;

      fileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result));
            if (typeof imported.level !== 'number' || typeof imported.money !== 'number') {
              alert('Invalid save file.');
              return;
            }
            slots[importTargetSlot] = Object.assign(createDefaultSaveData(importTargetSlot), imported);
            writeAllSlots(slots);
            renderSlotsScreen();
          } catch (err) {
            alert('Failed to import save file.');
          }
        };
        reader.readAsText(file);
        fileInput.value = '';
      });

      function formatMoney(n) {
        return '$' + Math.floor(n).toLocaleString();
      }

      function formatTime(sec) {
        const s = Math.floor(sec);
        return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) container.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      }

      // =========================================================
      // 1. 3-SLOT SAVE SCREEN (With Offline Income Calculation)
      // =========================================================
      function renderSlotsScreen() {
        currentView = 'slots';
        slots = loadAllSlots();

        root.innerHTML = `
          <div style="
            flex:1; display:flex; flex-direction:column; justify-content:space-between;
            padding:16px 20px; overflow-y:auto;
            background: radial-gradient(circle at 50% 15%, #3b0764 0%, #150b30 55%, #070510 100%);
          " class="gm-scroll">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size:24px;">🍬</span>
                <div>
                  <div style="font-weight:900; font-size:16px; letter-spacing:1px; color:#fbbf24;">GEM MANOR TYCOON</div>
                  <div style="font-size:11px; color:#f472b6;">1,000 CANDY LEVELS • ARCHITECTURAL REAL ESTATE TYCOON</div>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span style="font-size:11px; color:#cbd5e1;">BEST NET WORTH: <strong style="color:#fbbf24;">${formatMoney(bestHighScore)}</strong> • TIME: <strong>${formatTime(totalPlaytime)}</strong></span>
                <button id="gm-s-help" class="gm-btn">HOW TO PLAY</button>
                <button id="gm-s-mute" class="gm-btn">${isMuted ? 'SOUND: OFF' : 'SOUND: ON'}</button>
                <button id="gm-s-fs" class="gm-btn">FULLSCREEN</button>
              </div>
            </div>

            <div style="max-width:860px; width:100%; margin:12px auto; text-align:center;">
              <h1 style="margin:0 0 6px 0; font-size:clamp(24px, 3.6vw, 36px); font-weight:900; background:linear-gradient(90deg, #fde047, #f43f5e, #38bdf8); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">
                SELECT YOUR ESTATE SAVE SLOT
              </h1>
              <p style="margin:0 0 18px 0; font-size:13px; color:#cbd5e1;">
                Your properties keep generating rent per second even while you are offline!
              </p>
              <div id="gm-slots-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; text-align:left;"></div>
            </div>

            <div style="text-align:center; font-size:11px; color:#64748b;">
              Auto-saves on every purchase, level clear & exit • Full JSON Export / Import
            </div>
          </div>
        `;

        const grid = root.querySelector('#gm-slots-grid');
        [0, 1, 2].forEach((idx) => {
          const data = slots[idx];
          const card = document.createElement('div');
          card.className = 'gm-card';
          card.style.cssText = 'padding:18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; animation:gmPopIn 0.22s ease;';

          if (!data) {
            card.innerHTML = `
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:11px; font-weight:800; color:#94a3b8;">SLOT ${idx + 1}</span>
                  <span style="font-size:11px; padding:2px 8px; border-radius:999px; background:rgba(148,163,184,0.14); color:#94a3b8;">EMPTY</span>
                </div>
                <div style="font-size:18px; font-weight:800; color:#f8fafc; margin-bottom:4px;">Empty — New Save</div>
                <div style="font-size:12px; color:#94a3b8; line-height:1.45;">Start with a 1-Room Starter Studio ($2/sec) and $300 cash.</div>
              </div>
              <div style="display:flex; flex-direction:column; gap:7px;">
                <button class="gm-btn gm-btn-gold gm-slot-new" data-idx="${idx}" style="width:100%; padding:10px;">+ CREATE NEW SAVE</button>
                <button class="gm-btn gm-slot-import" data-idx="${idx}" style="width:100%; font-size:11px;">IMPORT .JSON SAVE</button>
              </div>
            `;
          } else {
            const house = HOUSES.find((h) => h.id === data.equippedHouse) || HOUSES[0];
            let rate = house.incomePerSec;
            (data.ownedObjects || []).forEach((oid) => {
              const o = ESTATE_OBJECTS.find((x) => x.id === oid);
              if (o) rate += o.incomeAdd;
            });
            card.style.borderColor = 'rgba(251, 191, 36, 0.45)';
            card.innerHTML = `
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:11px; font-weight:800; color:#fbbf24;">SLOT ${idx + 1} • ${data.slotName.toUpperCase()}</span>
                  <span style="font-size:11px; padding:2px 8px; border-radius:999px; background:rgba(16,185,129,0.16); color:#34d399; font-weight:700;">LVL ${data.level} / 1000</span>
                </div>
                <div style="font-size:16px; font-weight:800; color:#ffffff; margin-bottom:6px;">${house.name}</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:12px; background:rgba(9,6,20,0.55); padding:9px; border-radius:10px;">
                  <div><span style="color:#94a3b8;">Cash:</span> <strong style="color:#34d399;">${formatMoney(data.money)}</strong></div>
                  <div><span style="color:#94a3b8;">Income:</span> <strong style="color:#fbbf24;">+${formatMoney(rate)}/s</strong></div>
                  <div><span style="color:#94a3b8;">Furnished:</span> <strong style="color:#38bdf8;">${(data.ownedObjects || []).length}/${ESTATE_OBJECTS.length}</strong></div>
                  <div><span style="color:#94a3b8;">Time:</span> <strong style="color:#cbd5e1;">${formatTime(data.playtimeSec || 0)}</strong></div>
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                <button class="gm-btn gm-btn-emerald gm-slot-play" data-idx="${idx}" style="width:100%; padding:10px;">▶ ENTER ESTATE</button>
                <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:5px;">
                  <button class="gm-btn gm-slot-export" data-idx="${idx}" style="padding:6px; font-size:10px;">EXPORT</button>
                  <button class="gm-btn gm-slot-import" data-idx="${idx}" style="padding:6px; font-size:10px;">IMPORT</button>
                  <button class="gm-btn gm-slot-del" data-idx="${idx}" style="padding:6px; font-size:10px; color:#fca5a5;">DELETE</button>
                </div>
              </div>
            `;
          }
          grid.appendChild(card);
        });

        root.querySelector('#gm-s-help').addEventListener('click', () => (helpOverlay.style.display = 'flex'));
        root.querySelector('#gm-s-mute').addEventListener('click', () => {
          isMuted = !isMuted;
          renderSlotsScreen();
        });
        root.querySelector('#gm-s-fs').addEventListener('click', toggleFullscreen);

        root.querySelectorAll('.gm-slot-new').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            activeSlotIndex = idx;
            saveData = createDefaultSaveData(idx);
            persistActiveSlot();
            playTransition('WELCOME HOME', '1-ROOM STARTER STUDIO', 'Earning $2/sec passive rent', () => renderManorScreen());
          });
        });

        root.querySelectorAll('.gm-slot-play').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            activeSlotIndex = idx;
            saveData = slots[idx];
            currentPuzzleLevel = saveData.level || 1;

            const now = Date.now();
            const last = saveData.lastSavedAt || now;
            const offlineSec = Math.min(43200, Math.max(0, Math.floor((now - last) / 1000)));
            const rate = getIncomePerSecond();
            const offlineCash = offlineSec * rate;
            if (offlineCash >= 5) {
              saveData.money += offlineCash;
              saveData.totalEarned += offlineCash;
              houseToastText = `Welcome back! Earned ${formatMoney(offlineCash)} while offline (${Math.floor(offlineSec / 60)}m)!`;
              houseToastTimer = 6.5;
            }
            persistActiveSlot();

            playTransition('ESTATE LOADED', getActiveHouse().name.toUpperCase(), `Passive Income: +${formatMoney(rate)}/sec`, () => {
              renderManorScreen();
            });
          });
        });

        root.querySelectorAll('.gm-slot-export').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            const data = slots[idx];
            if (!data) return;
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `gem-manor-slot-${idx + 1}.json`;
            a.click();
            URL.revokeObjectURL(url);
          });
        });

        root.querySelectorAll('.gm-slot-import').forEach((btn) => {
          btn.addEventListener('click', () => {
            importTargetSlot = parseInt(btn.getAttribute('data-idx'), 10);
            fileInput.click();
          });
        });

        root.querySelectorAll('.gm-slot-del').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            if (confirm(`Delete Save Slot ${idx + 1}?`)) {
              slots[idx] = null;
              writeAllSlots(slots);
              renderSlotsScreen();
            }
          });
        });
      }

      // =========================================================
      // 2. ARCHITECTURAL CROSS-SECTION HOUSE RENDERER
      // =========================================================
      let interactiveHotspots = [];
      let houseAnimTime = 0;

      function drawRealisticHouseCanvas(canvas) {
        if (!canvas || !saveData) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        if (w <= 0 || h <= 0) return;

        const house = getActiveHouse();
        const owned = saveData.ownedObjects || [];
        interactiveHotspots = [];

        ctx.clearRect(0, 0, w, h);

        // 1. Atmospheric Sky & Drifting Clouds
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.65);
        skyGrad.addColorStop(0, house.sky[0]);
        skyGrad.addColorStop(1, house.sky[1]);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h * 0.65);

        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        for (let i = 0; i < 3; i++) {
          const cx = ((w * 0.2 + i * w * 0.32 + houseAnimTime * (7 + i * 3)) % (w + 140)) - 70;
          const cy = h * (0.1 + i * 0.045);
          ctx.beginPath();
          ctx.arc(cx, cy, 20, 0, Math.PI * 2);
          ctx.arc(cx + 16, cy - 4, 24, 0, Math.PI * 2);
          ctx.arc(cx + 34, cy, 18, 0, Math.PI * 2);
          ctx.fill();
        }

        // Distant Rolling Hills
        ctx.fillStyle = 'rgba(20, 83, 45, 0.32)';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.63);
        ctx.quadraticCurveTo(w * 0.28, h * 0.49, w * 0.56, h * 0.61);
        ctx.quadraticCurveTo(w * 0.82, h * 0.51, w, h * 0.63);
        ctx.lineTo(w, h * 0.68);
        ctx.lineTo(0, h * 0.68);
        ctx.fill();

        // 2. Manicured Lawn & Garden Grounds
        const lawnGrad = ctx.createLinearGradient(0, h * 0.62, 0, h);
        lawnGrad.addColorStop(0, house.lawn);
        lawnGrad.addColorStop(1, '#14532d');
        ctx.fillStyle = lawnGrad;
        ctx.fillRect(0, h * 0.62, w, h * 0.38);

        // Decorative Garden Hedges beside house
        ctx.fillStyle = '#15803d';
        [w * 0.26, w * 0.74].forEach((hx) => {
          ctx.beginPath();
          ctx.arc(hx, h * 0.77, 12, 0, Math.PI * 2);
          ctx.arc(hx + 10, h * 0.78, 9, 0, Math.PI * 2);
          ctx.fill();
        });

        // 3. Paved Stone Motor-Court Driveway (Tier 6+)
        const hasDriveway = house.zones.includes('driveway');
        const dwCenterX = w * 0.21;
        const dwY = h * 0.79;
        if (hasDriveway) {
          const dwGrad = ctx.createLinearGradient(w * 0.04, dwY, w * 0.36, h);
          dwGrad.addColorStop(0, '#475569');
          dwGrad.addColorStop(1, '#1e293b');
          ctx.fillStyle = dwGrad;
          ctx.beginPath();
          ctx.moveTo(w * 0.12, dwY);
          ctx.lineTo(w * 0.36, dwY);
          ctx.lineTo(w * 0.42, h);
          ctx.lineTo(w * 0.02, h);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2;
          ctx.stroke();

          interactiveHotspots.push({
            x: w * 0.04,
            y: dwY,
            w: w * 0.35,
            h: h - dwY,
            msg: 'Motor-Court Driveway — Honked supercar horn! (+$15 tip)',
            bonus: 15
          });
        }

        // 4. Backyard Swimming Pool / Super Infinity Pool (Tier 4+)
        const hasPool = house.zones.includes('pool');
        const poolX = w * 0.75;
        const poolY = h * 0.76;
        const poolW = w * 0.22;
        const poolH = h * 0.15;
        if (hasPool) {
          const isSuper = house.tier >= 7;
          // Travertine stone deck
          ctx.fillStyle = '#e7e5e4';
          ctx.beginPath();
          ctx.roundRect(poolX - 10, poolY - 8, poolW + 20, poolH + 16, 10);
          ctx.fill();

          // Turquoise water
          const poolGrad = ctx.createLinearGradient(poolX, poolY, poolX, poolY + poolH);
          poolGrad.addColorStop(0, isSuper ? '#38bdf8' : '#06b6d4');
          poolGrad.addColorStop(1, isSuper ? '#4f46e5' : '#0284c7');
          ctx.fillStyle = poolGrad;
          ctx.beginPath();
          ctx.roundRect(poolX, poolY, poolW, poolH, 6);
          ctx.fill();

          // Shimmering water ripples
          ctx.strokeStyle = 'rgba(255,255,255,0.48)';
          ctx.lineWidth = 1.5;
          for (let r = 0; r < 3; r++) {
            const ry = poolY + poolH * (0.28 + r * 0.24) + Math.sin(houseAnimTime * 3 + r) * 2;
            ctx.beginPath();
            ctx.moveTo(poolX + 8, ry);
            ctx.lineTo(poolX + poolW - 8, ry);
            ctx.stroke();
          }

          interactiveHotspots.push({
            x: poolX - 8,
            y: poolY - 8,
            w: poolW + 16,
            h: poolH + 16,
            msg: isSuper ? 'Super Infinity Pool — Splashed in the LED waterfall! (+$25)' : 'Backyard Swimming Pool — Refreshing dip! (+$10)',
            bonus: isSuper ? 25 : 10
          });
        }

        // 5. Architectural House Cutaway Structure
        const hasBedroom = house.zones.includes('bedroom');
        const hasPorch = house.zones.includes('porch');
        const isTwoStory = house.floors === 2;

        const houseW = hasBedroom ? w * 0.5 : w * 0.34;
        const houseX = hasBedroom ? w * 0.27 : w * 0.33;
        const groundY = h * 0.78;
        const floorH = h * 0.23;
        const totalHouseH = isTwoStory ? floorH * 2 : floorH;
        const houseTopY = groundY - totalHouseH;

        // Exterior Architectural Shell & Drop Shadow
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 18;
        ctx.fillStyle = house.exteriorWall;
        ctx.fillRect(houseX - 7, houseTopY - 5, houseW + 14, totalHouseH + 7);
        ctx.restore();

        // Pitched Shingle Roof with Gable Trim
        ctx.fillStyle = house.roofColor;
        ctx.beginPath();
        ctx.moveTo(houseX - 24, houseTopY - 2);
        ctx.lineTo(houseX + houseW * 0.5, houseTopY - h * 0.13);
        ctx.lineTo(houseX + houseW + 24, houseTopY - 2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = house.trimColor;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Chimney on Roof
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(houseX + houseW * 0.18, houseTopY - h * 0.11, 14, h * 0.08);

        // Front Wrap-Around Porch (Tier 2+)
        const porchW = w * 0.14;
        const porchX = houseX - porchW;
        if (hasPorch) {
          const porchY = groundY - floorH * 0.78;
          ctx.fillStyle = '#92400e';
          ctx.fillRect(porchX, groundY - 8, porchW + 4, 10);
          ctx.fillStyle = house.roofColor;
          ctx.beginPath();
          ctx.moveTo(porchX - 8, porchY);
          ctx.lineTo(houseX, porchY - 18);
          ctx.lineTo(houseX, porchY);
          ctx.closePath();
          ctx.fill();
          // White porch pillar
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(porchX + 4, porchY, 5, groundY - porchY - 8);

          interactiveHotspots.push({
            x: porchX,
            y: porchY,
            w: porchW,
            h: groundY - porchY,
            action: 'toggleLights',
            msg: lightsOn ? 'Front Porch — Turned OFF copper lanterns (+$5)' : 'Front Porch — Turned ON warm copper lanterns (+$5)',
            bonus: 5
          });
        }

        // Ground Floor: Living Room Interior
        const livingW = hasBedroom ? houseW * 0.56 : houseW;
        const livingX = houseX;
        ctx.fillStyle = house.livingWall;
        ctx.fillRect(livingX, groundY - floorH, livingW, floorH);

        // Baseboard & Hardwood Plank Floor
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(livingX, groundY - 15, livingW, 3);
        ctx.fillStyle = house.floorWood;
        ctx.fillRect(livingX, groundY - 12, livingW, 12);

        // Panoramic Mullioned Window in Living Room
        const winW = livingW * 0.34;
        const winH = floorH * 0.38;
        const winX = livingX + livingW * 0.33;
        const winY = groundY - floorH * 0.78;
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(winX, winY, winW, winH);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(winX, winY, winW, winH);
        ctx.beginPath();
        ctx.moveTo(winX + winW * 0.5, winY);
        ctx.lineTo(winX + winW * 0.5, winY + winH);
        ctx.stroke();

        // Warm Ceiling Pendant Chandelier
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(livingX + livingW * 0.5, groundY - floorH);
        ctx.lineTo(livingX + livingW * 0.5, groundY - floorH + 10);
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(livingX + livingW * 0.5, groundY - floorH + 12, 4, 0, Math.PI * 2);
        ctx.fill();

        interactiveHotspots.push({
          x: livingX,
          y: groundY - floorH,
          w: livingW,
          h: floorH,
          action: 'cycleTV',
          msg: 'Living Room — Switched OLED TV Channel! (+$5)',
          bonus: 5
        });

        // Ground Floor: Master Bedroom Wing (Tier 3+)
        const bedX = livingX + livingW;
        const bedW = houseW - livingW;
        if (hasBedroom) {
          ctx.fillStyle = '#fdf2f8';
          ctx.fillRect(bedX, groundY - floorH, bedW, floorH);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(bedX, groundY - 15, bedW, 3);
          ctx.fillStyle = house.floorWood;
          ctx.fillRect(bedX, groundY - 12, bedW, 12);

          // Interior Dividing Wall with Doorway Arch
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(bedX - 3, groundY - floorH, 6, floorH * 0.45);

          // Bedroom Window
          ctx.fillStyle = '#bae6fd';
          ctx.fillRect(bedX + bedW * 0.38, groundY - floorH * 0.78, bedW * 0.28, floorH * 0.36);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.strokeRect(bedX + bedW * 0.38, groundY - floorH * 0.78, bedW * 0.28, floorH * 0.36);

          interactiveHotspots.push({
            x: bedX,
            y: groundY - floorH,
            w: bedW,
            h: floorH,
            msg: 'Master Bedroom Suite — Cozy luxury! (+$8)',
            bonus: 8
          });
        }

        // 2nd Floor: Upstairs Entertainment Loft & Balcony (Tier 5+)
        const upY = groundY - floorH * 2;
        if (isTwoStory) {
          ctx.fillStyle = '#eef2ff';
          ctx.fillRect(houseX, upY, houseW, floorH);
          ctx.fillStyle = house.floorWood;
          ctx.fillRect(houseX, groundY - floorH - 8, houseW, 8);

          // 2nd Floor Panoramic Windows
          ctx.fillStyle = '#7dd3fc';
          ctx.fillRect(houseX + houseW * 0.18, upY + floorH * 0.2, houseW * 0.22, floorH * 0.38);
          ctx.fillRect(houseX + houseW * 0.6, upY + floorH * 0.2, houseW * 0.22, floorH * 0.38);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.strokeRect(houseX + houseW * 0.18, upY + floorH * 0.2, houseW * 0.22, floorH * 0.38);
          ctx.strokeRect(houseX + houseW * 0.6, upY + floorH * 0.2, houseW * 0.22, floorH * 0.38);

          // Architectural Staircase connecting 1st & 2nd floor
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(houseX + houseW * 0.04, groundY - 12);
          ctx.lineTo(houseX + houseW * 0.13, groundY - floorH);
          ctx.stroke();

          interactiveHotspots.push({
            x: houseX,
            y: upY,
            w: houseW,
            h: floorH,
            msg: '2nd-Story Entertainment Loft — Grand views! (+$12)',
            bonus: 12
          });
        }

        // 6. Render Actual 2.5D Architectural Furniture in Proper Draw Order
        const metrics = {
          livingX, livingW, groundY, floorH,
          bedX, bedW, hasBedroom,
          porchX, porchW, hasPorch,
          poolX, poolY, poolW, poolH, hasPool,
          houseX, houseW, upY, isTwoStory, houseTopY,
          dwCenterX, dwY, hasDriveway,
          tvChannel, lightsOn
        };

        const renderOrder = [
          'obj_rug', 'obj_plant', 'obj_tv', 'obj_sofa',
          'obj_porch_swing', 'obj_bbq', 'obj_lanterns',
          'obj_wardrobe', 'obj_vanity', 'obj_bed',
          'obj_pool_slide', 'obj_loungers', 'obj_hottub', 'obj_superyacht_pool',
          'obj_piano', 'obj_arcade', 'obj_telescope', 'obj_helipad',
          'obj_fountain', 'obj_sportscar'
        ];

        renderOrder.forEach((oid) => {
          if (owned.includes(oid)) {
            renderActualFurniture(ctx, oid, metrics, houseAnimTime);
          }
        });

        // 7. Interactive Click Toast Banner inside Canvas
        if (houseToastTimer > 0 && houseToastText) {
          ctx.save();
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          const tw = Math.min(w - 24, 440);
          ctx.beginPath();
          ctx.roundRect(w / 2 - tw / 2, 12, tw, 34, 999);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fde047';
          ctx.font = '800 12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(houseToastText, w / 2, 33);
          ctx.restore();
        }
      }

      function renderManorScreen() {
        currentView = 'manor';
        if (!saveData) {
          renderSlotsScreen();
          return;
        }
        const house = getActiveHouse();
        const perSec = getIncomePerSecond();

        root.innerHTML = `
          <div style="
            flex:1; display:flex; flex-direction:column; justify-content:space-between;
            padding:10px 14px; gap:8px; overflow:hidden;
            background: radial-gradient(circle at 20% 10%, #24124d 0%, #0d0921 65%, #070512 100%);
          ">
            <!-- Top Estate HUD -->
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <button id="gm-m-slots" class="gm-btn">◀ SAVES</button>
                <div style="background:rgba(16,185,129,0.16); border:1px solid rgba(52,211,153,0.45); padding:5px 12px; border-radius:999px; font-size:13px; font-weight:900; color:#34d399;">
                  💰 <span id="gm-live-money">${formatMoney(saveData.money)}</span>
                </div>
                <div style="background:rgba(251,191,36,0.16); border:1px solid rgba(251,191,36,0.45); padding:5px 12px; border-radius:999px; font-size:12px; font-weight:800; color:#fde047;">
                  📈 +<span id="gm-live-rate">${formatMoney(perSec)}</span>/sec (Online & Offline)
                </div>
                <div style="font-size:12px; color:#c4b5fd; font-weight:700;">
                  🏛️ ${house.name} (${house.puzzleMult.toFixed(2)}x Puzzle Cash)
                </div>
              </div>

              <div style="display:flex; align-items:center; gap:6px;">
                <button id="gm-m-help" class="gm-btn">HELP</button>
                <button id="gm-m-mute" class="gm-btn">${isMuted ? 'SOUND: OFF' : 'SOUND: ON'}</button>
                <button id="gm-m-fs" class="gm-btn">FULLSCREEN</button>
              </div>
            </div>

            <!-- Main Split: Architectural Cutaway House + Furniture & House Upgrades -->
            <div style="flex:1; display:grid; grid-template-columns: minmax(300px, 1.25fr) minmax(290px, 1fr); gap:10px; min-height:0;">
              <!-- Left: Interactive House Canvas + Level Launcher -->
              <div class="gm-card" style="display:flex; flex-direction:column; justify-content:space-between; padding:10px; min-height:0;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                  <span style="font-size:11px; font-weight:800; letter-spacing:1px; color:#fde047;">ARCHITECTURAL HOUSE VIEW (CLICK ROOMS, TV, LIGHTS & POOL!)</span>
                  <span style="font-size:11px; color:#38bdf8; font-weight:800;">Stage ${saveData.level} / 1000</span>
                </div>

                <div style="position:relative; flex:1; min-height:190px; border-radius:14px; overflow:hidden; border:1px solid rgba(251,191,36,0.35); cursor:pointer;">
                  <canvas id="gm-house-canvas" style="width:100%; height:100%; display:block;"></canvas>
                </div>

                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-top:8px;">
                  <div style="display:flex; align-items:center; gap:5px;">
                    <span style="font-size:11px; color:#94a3b8; font-weight:700;">LEVEL:</span>
                    <input id="gm-lvl-input" type="number" min="1" max="${saveData.level}" value="${saveData.level}"
                      style="width:58px; background:rgba(9,6,20,0.85); border:1px solid rgba(167,139,250,0.45); border-radius:8px; color:#fff; padding:6px; font-size:13px; font-weight:800; text-align:center;" />
                  </div>
                  <button id="gm-play-puzzle" class="gm-btn gm-btn-pink" style="flex:1; min-width:175px; padding:10px 14px; font-size:13px;">
                    🍬 PLAY CANDY LEVEL ${saveData.level}
                  </button>
                </div>
              </div>

              <!-- Right: Upgrades Shop (Furniture & Yard vs Bigger Houses) -->
              <div class="gm-card" style="display:flex; flex-direction:column; padding:10px; min-height:0;">
                <div style="display:flex; gap:8px; margin-bottom:8px;">
                  <button id="gm-tab-obj" class="gm-btn ${estateTab === 'objects' ? 'gm-btn-gold' : ''}" style="flex:1;">🛋️ FURNITURE & YARD (${saveData.ownedObjects.length}/${ESTATE_OBJECTS.length})</button>
                  <button id="gm-tab-house" class="gm-btn ${estateTab === 'houses' ? 'gm-btn-gold' : ''}" style="flex:1;">🏰 UPGRADE HOUSE (${house.tier}/7)</button>
                </div>

                <div id="gm-shop-subbar" style="display:flex; flex-wrap:wrap; gap:4px; margin-bottom:8px;"></div>
                <div id="gm-shop-list" class="gm-scroll" style="flex:1; overflow-y:auto; display:flex; flex-direction:column; gap:7px; padding-right:4px;"></div>
              </div>
            </div>
          </div>
        `;

        const houseCanvas = root.querySelector('#gm-house-canvas');
        function resizeHouseCanvas() {
          if (!houseCanvas || !houseCanvas.parentElement) return;
          houseCanvas.width = houseCanvas.parentElement.clientWidth || 460;
          houseCanvas.height = houseCanvas.parentElement.clientHeight || 300;
          drawRealisticHouseCanvas(houseCanvas);
        }
        resizeHouseCanvas();

        houseCanvas.addEventListener('pointerdown', (e) => {
          const rect = houseCanvas.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          for (let i = interactiveHotspots.length - 1; i >= 0; i--) {
            const hs = interactiveHotspots[i];
            if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) {
              if (hs.action === 'cycleTV') tvChannel++;
              if (hs.action === 'toggleLights') lightsOn = !lightsOn;
              saveData.money += hs.bonus;
              saveData.totalEarned += hs.bonus;
              houseToastText = hs.msg;
              houseToastTimer = 3.2;
              playCandyPop(2);
              const moneyEl = root.querySelector('#gm-live-money');
              if (moneyEl) moneyEl.textContent = formatMoney(saveData.money);
              break;
            }
          }
        });

        const subbar = root.querySelector('#gm-shop-subbar');
        const listEl = root.querySelector('#gm-shop-list');

        if (estateTab === 'objects') {
          const filters = [
            { id: 'all', label: 'All' },
            { id: 'living', label: 'Living' },
            { id: 'porch', label: 'Porch' },
            { id: 'bedroom', label: 'Bedroom' },
            { id: 'pool', label: 'Pool' },
            { id: 'upstairs', label: '2nd Floor' },
            { id: 'driveway', label: 'Driveway' }
          ];
          filters.forEach((f) => {
            const b = document.createElement('button');
            b.className = 'gm-btn' + (selectedZoneFilter === f.id ? ' gm-btn-emerald' : '');
            b.style.padding = '4px 8px';
            b.style.fontSize = '10px';
            b.textContent = f.label;
            b.addEventListener('click', () => {
              selectedZoneFilter = f.id;
              renderManorScreen();
            });
            subbar.appendChild(b);
          });

          const zoneLabels = {
            living: 'LIVING ROOM',
            porch: 'FRONT PORCH',
            bedroom: 'BEDROOM',
            pool: 'POOL DECK',
            upstairs: '2ND FLOOR',
            driveway: 'DRIVEWAY'
          };

          const visibleObjects = ESTATE_OBJECTS.filter((o) => selectedZoneFilter === 'all' || o.zone === selectedZoneFilter);
          visibleObjects.forEach((obj) => {
            const isOwned = saveData.ownedObjects.includes(obj.id);
            const isUnlocked = house.tier >= obj.unlockHouseTier;
            const reqHouse = HOUSES.find((h) => h.tier === obj.unlockHouseTier) || HOUSES[0];
            const canAfford = saveData.money >= obj.cost;

            const row = document.createElement('div');
            row.style.cssText = `
              display:flex; justify-content:space-between; align-items:center; gap:10px;
              padding:9px 11px; border-radius:12px;
              background:rgba(9,6,20,0.68);
              border:1px solid ${isOwned ? '#34d399' : isUnlocked ? 'rgba(167,139,250,0.22)' : 'rgba(244,63,94,0.25)'};
              opacity:${isUnlocked ? '1' : '0.72'};
            `;
            row.innerHTML = `
              <div style="min-width:0;">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span style="font-size:13px; font-weight:800; color:#f8fafc;">${obj.name}</span>
                  <span style="font-size:9px; font-weight:800; padding:2px 6px; border-radius:6px; background:rgba(56,189,248,0.16); color:#38bdf8;">${zoneLabels[obj.zone] || obj.zone.toUpperCase()}</span>
                </div>
                <div style="font-size:11px; color:#34d399; font-weight:700; margin-top:2px;">+${formatMoney(obj.incomeAdd)}/sec passive rent</div>
                <div style="font-size:10px; color:#94a3b8; margin-top:1px;">${isUnlocked ? obj.desc : `🔒 Requires ${reqHouse.name}`}</div>
              </div>
              <div style="flex-shrink:0;">
                ${
                  isOwned
                    ? `<span style="font-size:11px; font-weight:800; color:#34d399; padding:5px 8px;">✓ INSTALLED</span>`
                    : !isUnlocked
                    ? `<span style="font-size:10px; font-weight:800; color:#fda4af; padding:5px 8px;">TIER ${obj.unlockHouseTier}</span>`
                    : `<button class="gm-btn ${canAfford ? 'gm-btn-gold' : ''} gm-buy-obj" data-id="${obj.id}" style="${canAfford ? '' : 'opacity:0.5;'}">${formatMoney(obj.cost)}</button>`
                }
              </div>
            `;
            listEl.appendChild(row);
          });

          listEl.querySelectorAll('.gm-buy-obj').forEach((btn) => {
            btn.addEventListener('click', () => {
              const id = btn.getAttribute('data-id');
              const obj = ESTATE_OBJECTS.find((x) => x.id === id);
              if (!obj || saveData.money < obj.cost || house.tier < obj.unlockHouseTier) return;
              saveData.money -= obj.cost;
              saveData.ownedObjects.push(obj.id);
              houseToastText = `Installed ${obj.name}! (+${formatMoney(obj.incomeAdd)}/sec)`;
              houseToastTimer = 3.5;
              persistActiveSlot();
              playCashSound();
              renderManorScreen();
            });
          });
        } else {
          subbar.innerHTML = `<span style="font-size:11px; color:#cbd5e1;">Upgrading your house builds new rooms, boosts $/sec, and unlocks luxury furniture!</span>`;
          HOUSES.forEach((hItem) => {
            const isOwned = saveData.ownedHouses.includes(hItem.id);
            const isEquipped = saveData.equippedHouse === hItem.id;
            const canAfford = saveData.money >= hItem.cost;

            const row = document.createElement('div');
            row.style.cssText = `
              display:flex; justify-content:space-between; align-items:center; gap:10px;
              padding:10px 12px; border-radius:12px;
              background:rgba(9,6,20,0.68);
              border:1px solid ${isEquipped ? '#fbbf24' : 'rgba(167,139,250,0.22)'};
            `;
            row.innerHTML = `
              <div>
                <div style="font-size:13px; font-weight:800; color:#ffffff;">
                  Tier ${hItem.tier}: ${hItem.name}
                  <span style="color:#34d399; font-size:11px;">(+${formatMoney(hItem.incomePerSec)}/s • ${hItem.puzzleMult.toFixed(2)}x)</span>
                </div>
                <div style="font-size:11px; color:#94a3b8; margin-top:2px;">${hItem.desc}</div>
              </div>
              <div style="flex-shrink:0;">
                ${
                  isEquipped
                    ? `<span style="font-size:11px; font-weight:800; color:#fbbf24; padding:5px 8px;">★ CURRENT</span>`
                    : isOwned
                    ? `<button class="gm-btn gm-btn-emerald gm-eq-house" data-id="${hItem.id}">SELECT</button>`
                    : `<button class="gm-btn ${canAfford ? 'gm-btn-gold' : ''} gm-buy-house" data-id="${hItem.id}" style="${canAfford ? '' : 'opacity:0.5;'}">${formatMoney(hItem.cost)}</button>`
                }
              </div>
            `;
            listEl.appendChild(row);
          });

          listEl.querySelectorAll('.gm-buy-house').forEach((btn) => {
            btn.addEventListener('click', () => {
              const id = btn.getAttribute('data-id');
              const hItem = HOUSES.find((x) => x.id === id);
              if (!hItem || saveData.money < hItem.cost) return;
              saveData.money -= hItem.cost;
              saveData.ownedHouses.push(hItem.id);
              saveData.equippedHouse = hItem.id;
              persistActiveSlot();
              playCashSound();
              playTransition('NEW ESTATE UNLOCKED', hItem.name.toUpperCase(), `Passive Income: +${formatMoney(getIncomePerSecond())}/sec!`, () => {
                renderManorScreen();
              });
            });
          });

          listEl.querySelectorAll('.gm-eq-house').forEach((btn) => {
            btn.addEventListener('click', () => {
              const id = btn.getAttribute('data-id');
              saveData.equippedHouse = id;
              persistActiveSlot();
              renderManorScreen();
            });
          });
        }

        root.querySelector('#gm-m-slots').addEventListener('click', () => {
          persistActiveSlot();
          playTransition('SAVING ESTATE', 'SAVE SLOTS', 'Rent continues earning offline!', () => renderSlotsScreen());
        });
        root.querySelector('#gm-m-help').addEventListener('click', () => (helpOverlay.style.display = 'flex'));
        root.querySelector('#gm-m-mute').addEventListener('click', () => {
          isMuted = !isMuted;
          renderManorScreen();
        });
        root.querySelector('#gm-m-fs').addEventListener('click', toggleFullscreen);
        root.querySelector('#gm-tab-obj').addEventListener('click', () => {
          estateTab = 'objects';
          renderManorScreen();
        });
        root.querySelector('#gm-tab-house').addEventListener('click', () => {
          estateTab = 'houses';
          renderManorScreen();
        });

        const lvlInput = root.querySelector('#gm-lvl-input');
        lvlInput.addEventListener('input', () => {
          let v = Math.max(1, Math.min(saveData.level, parseInt(lvlInput.value, 10) || saveData.level));
          root.querySelector('#gm-play-puzzle').textContent = `🍬 PLAY CANDY LEVEL ${v}`;
        });

        root.querySelector('#gm-play-puzzle').addEventListener('click', () => {
          const chosen = Math.max(1, Math.min(saveData.level, parseInt(lvlInput.value, 10) || saveData.level));
          currentPuzzleLevel = chosen;
          const cfg = getLevelConfig(chosen);
          playTransition('CANDY KINGDOM', `LEVEL ${chosen}`, `Target: ${cfg.targetScore.toLocaleString()} pts`, () => {
            renderPuzzleScreen(chosen);
          });
        });
      }

      // =========================================================
      // 3. CANDY-CRUSH STYLE GLOSSY MATCH-3 PUZZLE ENGINE
      // =========================================================
      const CANDY_TYPES = [
        { name: 'Jelly Bean', hi: '#fda4af', mid: '#f43f5e', lo: '#881337', shape: 'bean' },
        { name: 'Lollipop', hi: '#7dd3fc', mid: '#0ea5e9', lo: '#0c4a6e', shape: 'swirl' },
        { name: 'Lemon Drop', hi: '#fef08a', mid: '#eab308', lo: '#854d0e', shape: 'drop' },
        { name: 'Apple Gumdrop', hi: '#6ee7b7', mid: '#10b981', lo: '#064e3b', shape: 'gumdrop' },
        { name: 'Grape Star', hi: '#e9d5ff', mid: '#a855f7', lo: '#581c87', shape: 'star' },
        { name: 'Orange Hard Candy', hi: '#fed7aa', mid: '#f97316', lo: '#7c2d12', shape: 'pillow' }
      ];

      let puzzleState = null;

      function drawGlossyCandy(ctx, cx, cy, r, typeIdx, special, jelly, pulse) {
        const st = CANDY_TYPES[typeIdx % CANDY_TYPES.length];
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(pulse, pulse);

        ctx.shadowColor = 'rgba(0, 0, 0, 0.48)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 4;

        const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.08, 0, 0, r * 1.05);
        grad.addColorStop(0, st.hi);
        grad.addColorStop(0.55, st.mid);
        grad.addColorStop(1, st.lo);
        ctx.fillStyle = grad;

        ctx.beginPath();
        if (special === 'colorbomb') {
          ctx.fillStyle = '#3e1f14';
          ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2);
          ctx.fill();
          const colors = ['#f43f5e', '#38bdf8', '#fde047', '#34d399', '#c084fc'];
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const dist = r * (0.35 + (i % 2) * 0.28);
            ctx.fillStyle = colors[i % colors.length];
            ctx.beginPath();
            ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist, r * 0.14, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (st.shape === 'bean') {
          ctx.ellipse(0, 0, r * 0.95, r * 0.74, -0.35, 0, Math.PI * 2);
          ctx.fill();
        } else if (st.shape === 'swirl') {
          ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.55, 0, Math.PI * 1.5);
          ctx.stroke();
        } else if (st.shape === 'drop') {
          ctx.moveTo(0, -r * 0.98);
          ctx.quadraticCurveTo(r * 0.98, 0, 0, r * 0.98);
          ctx.quadraticCurveTo(-r * 0.98, 0, 0, -r * 0.98);
          ctx.fill();
        } else if (st.shape === 'gumdrop') {
          ctx.arc(0, r * 0.08, r * 0.85, Math.PI, 0);
          ctx.lineTo(r * 0.92, r * 0.72);
          ctx.quadraticCurveTo(0, r * 0.92, -r * 0.92, r * 0.72);
          ctx.closePath();
          ctx.fill();
        } else if (st.shape === 'star') {
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r * 0.98 : r * 0.52;
            const a = (i * Math.PI) / 5 - Math.PI / 2;
            if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.roundRect(-r * 0.86, -r * 0.76, r * 1.72, r * 1.52, r * 0.42);
          ctx.fill();
        }

        if (special === 'striped') {
          ctx.save();
          ctx.clip();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
          for (let s = -r; s <= r; s += r * 0.55) {
            ctx.fillRect(-r, s - 2.5, r * 2, 5);
          }
          ctx.restore();
        }

        ctx.shadowColor = 'transparent';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
        ctx.beginPath();
        ctx.ellipse(-r * 0.28, -r * 0.32, r * 0.32, r * 0.14, -0.5, 0, Math.PI * 2);
        ctx.fill();

        if (jelly) {
          ctx.fillStyle = 'rgba(186, 230, 253, 0.36)';
          ctx.strokeStyle = '#7dd3fc';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(-r * 1.05, -r * 1.05, r * 2.1, r * 2.1, 10);
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      }

      function renderPuzzleScreen(lvl) {
        currentView = 'puzzle';
        const cfg = getLevelConfig(lvl);
        const house = getActiveHouse();

        root.innerHTML = `
          <div style="
            flex:1; display:flex; flex-direction:column; justify-content:space-between;
            padding:10px 14px; gap:8px; overflow:hidden;
            background: radial-gradient(circle at 50% 20%, #831843 0%, #3b0764 55%, #0f0722 100%);
          ">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <button id="gm-p-back" class="gm-btn">🏠 ESTATE</button>
                <span style="font-weight:900; font-size:15px; color:#fde047;">LEVEL ${cfg.level} <span style="font-size:11px; color:#f9a8d4;">/ 1000</span></span>
                ${cfg.isBoss ? `<span style="font-size:10px; font-weight:900; padding:3px 8px; border-radius:999px; background:#be123c; color:#fff;">SUPER STAGE</span>` : ''}
              </div>

              <div style="display:flex; align-items:center; gap:7px;">
                <span style="font-size:12px; font-weight:800; color:#34d399;">💰 <span id="gm-p-cash">${formatMoney(saveData.money)}</span></span>
                <button id="gm-p-restart" class="gm-btn">RESTART [R]</button>
                <button id="gm-p-mute" class="gm-btn">${isMuted ? 'SOUND: OFF' : 'SOUND: ON'}</button>
                <button id="gm-p-fs" class="gm-btn">FULLSCREEN</button>
              </div>
            </div>

            <div style="max-width:540px; width:100%; margin:0 auto; display:grid; grid-template-columns:1fr 1.2fr 1fr; gap:8px;">
              <div class="gm-card" style="padding:7px 10px; text-align:center; border-color:rgba(244,114,182,0.4);">
                <div style="font-size:10px; font-weight:800; color:#f9a8d4;">MOVES</div>
                <div id="gm-p-moves" style="font-size:21px; font-weight:900; color:#38bdf8;">${cfg.moves}</div>
              </div>
              <div class="gm-card" style="padding:7px 10px; text-align:center; border-color:rgba(251,191,36,0.45);">
                <div style="font-size:10px; font-weight:800; color:#fde047;">CANDY SCORE</div>
                <div id="gm-p-score" style="font-size:17px; font-weight:900; color:#ffffff;">0 / ${cfg.targetScore.toLocaleString()}</div>
              </div>
              <div class="gm-card" style="padding:7px 10px; text-align:center; border-color:rgba(52,211,153,0.4);">
                <div style="font-size:10px; font-weight:800; color:#6ee7b7;">REWARD</div>
                <div style="font-size:17px; font-weight:900; color:#34d399;">${formatMoney(cfg.baseReward * house.puzzleMult)}</div>
              </div>
            </div>

            <div style="max-width:540px; width:100%; margin:0 auto; height:10px; background:rgba(15,23,42,0.75); border-radius:999px; overflow:hidden; border:1px solid rgba(253,224,71,0.35);">
              <div id="gm-p-prog" style="width:0%; height:100%; background:linear-gradient(90deg, #f43f5e, #fbbf24, #34d399); transition:width 0.2s ease;"></div>
            </div>

            <div style="position:relative; flex:1; display:flex; justify-content:center; align-items:center; min-height:240px;">
              <canvas id="gm-board-canvas" style="border-radius:22px; border:3px solid rgba(253,224,71,0.5); box-shadow:0 18px 48px rgba(0,0,0,0.7); cursor:pointer; touch-action:none;"></canvas>

              <div id="gm-p-modal" style="
                position:absolute; inset:0; display:none; justify-content:center; align-items:center;
                background:rgba(12, 6, 28, 0.86); backdrop-filter:blur(8px); border-radius:22px; padding:16px;
              ">
                <div class="gm-card" style="max-width:380px; width:100%; padding:22px; text-align:center; border-color:#fbbf24; animation:gmPopIn 0.22s ease;">
                  <div id="gm-pm-icon" style="font-size:48px; margin-bottom:4px;">🍭</div>
                  <h2 id="gm-pm-title" style="margin:0 0 6px 0; font-size:24px; font-weight:900; color:#fde047;">SWEET!</h2>
                  <p id="gm-pm-desc" style="margin:0 0 14px 0; font-size:13px; color:#cbd5e1; line-height:1.5;"></p>
                  <div id="gm-pm-actions" style="display:flex; flex-direction:column; gap:8px;"></div>
                </div>
              </div>
            </div>
          </div>
        `;

        const boardCanvas = root.querySelector('#gm-board-canvas');
        const ctx = boardCanvas.getContext('2d');
        const movesEl = root.querySelector('#gm-p-moves');
        const scoreEl = root.querySelector('#gm-p-score');
        const progEl = root.querySelector('#gm-p-prog');
        const modalEl = root.querySelector('#gm-p-modal');

        const rows = cfg.rows;
        const cols = cfg.cols;
        const grid = Array.from({ length: rows }, () => Array(cols).fill(null));

        function randomCandyType(r, c) {
          const forbidden = new Set();
          if (c >= 2 && grid[r][c - 1] && grid[r][c - 2] && grid[r][c - 1].type === grid[r][c - 2].type) forbidden.add(grid[r][c - 1].type);
          if (r >= 2 && grid[r - 1][c] && grid[r - 2][c] && grid[r - 1][c].type === grid[r - 2][c].type) forbidden.add(grid[r - 1][c].type);
          const choices = [];
          for (let t = 0; t < cfg.numColors; t++) if (!forbidden.has(t)) choices.push(t);
          return choices[Math.floor(Math.random() * choices.length)];
        }

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            grid[r][c] = { type: randomCandyType(r, c), special: null, jelly: false, yOffset: -rows * 0.55, scale: 1 };
          }
        }

        let jellyPlaced = 0;
        let guard = 0;
        while (jellyPlaced < cfg.jellyCount && guard < 300) {
          guard++;
          const rr = Math.floor(Math.random() * rows);
          const cc = Math.floor(Math.random() * cols);
          if (!grid[rr][cc].jelly) {
            grid[rr][cc].jelly = true;
            jellyPlaced++;
          }
        }

        puzzleState = {
          cfg,
          grid,
          rows,
          cols,
          movesLeft: cfg.moves,
          score: 0,
          selected: null,
          dragStart: null,
          busy: false,
          ended: false,
          floatingTexts: [],
          burstParticles: [],
          cellSize: 52
        };

        function resizeBoard() {
          if (!boardCanvas || !boardCanvas.parentElement) return;
          const availW = boardCanvas.parentElement.clientWidth - 14;
          const availH = boardCanvas.parentElement.clientHeight - 10;
          const maxSide = Math.max(240, Math.min(availW, availH, 510));
          const cell = Math.floor(maxSide / cols);
          puzzleState.cellSize = cell;
          boardCanvas.width = cell * cols;
          boardCanvas.height = cell * rows;
        }
        resizeBoard();

        function addFloatingText(r, c, text, color) {
          const cs = puzzleState.cellSize;
          puzzleState.floatingTexts.push({ x: (c + 0.5) * cs, y: (r + 0.5) * cs, text, color, alpha: 1, vy: -1.35 });
        }

        function spawnCandyBurst(r, c, color) {
          const cs = puzzleState.cellSize;
          const cx = (c + 0.5) * cs;
          const cy = (r + 0.5) * cs;
          for (let i = 0; i < 9; i++) {
            const a = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
            const sp = 1.6 + Math.random() * 3.2;
            puzzleState.burstParticles.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, color, life: 1 });
          }
        }

        function findMatches() {
          const matchedSet = new Set();
          const specialsToSpawn = [];

          for (let r = 0; r < rows; r++) {
            let c = 0;
            while (c < cols) {
              const cell = grid[r][c];
              if (!cell) { c++; continue; }
              let end = c + 1;
              while (end < cols && grid[r][end] && grid[r][end].type === cell.type) end++;
              const len = end - c;
              if (len >= 3) {
                for (let k = c; k < end; k++) matchedSet.add(`${r},${k}`);
                if (len === 4) specialsToSpawn.push({ r, c: c + 1, type: cell.type, special: 'striped' });
                if (len >= 5) specialsToSpawn.push({ r, c: c + 2, type: cell.type, special: 'colorbomb' });
              }
              c = end;
            }
          }

          for (let c = 0; c < cols; c++) {
            let r = 0;
            while (r < rows) {
              const cell = grid[r][c];
              if (!cell) { r++; continue; }
              let end = r + 1;
              while (end < rows && grid[end][c] && grid[end][c].type === cell.type) end++;
              const len = end - r;
              if (len >= 3) {
                for (let k = r; k < end; k++) matchedSet.add(`${k},${c}`);
                if (len === 4) specialsToSpawn.push({ r: r + 1, c, type: cell.type, special: 'striped' });
                if (len >= 5) specialsToSpawn.push({ r: r + 2, c, type: cell.type, special: 'colorbomb' });
              }
              r = end;
            }
          }

          return { matchedSet, specialsToSpawn };
        }

        function resolveBoard(combo = 1) {
          puzzleState.busy = true;
          const { matchedSet, specialsToSpawn } = findMatches();

          if (matchedSet.size === 0) {
            puzzleState.busy = false;
            checkEndConditions();
            return;
          }

          const expanded = new Set(matchedSet);
          matchedSet.forEach((key) => {
            const [r, c] = key.split(',').map(Number);
            const g = grid[r][c];
            if (!g) return;
            if (g.special === 'striped') {
              for (let cc = 0; cc < cols; cc++) expanded.add(`${r},${cc}`);
              for (let rr = 0; rr < rows; rr++) expanded.add(`${rr},${c}`);
            } else if (g.special === 'colorbomb') {
              for (let rr = 0; rr < rows; rr++) {
                for (let cc = 0; cc < cols; cc++) {
                  if (grid[rr][cc] && grid[rr][cc].type === g.type) expanded.add(`${rr},${cc}`);
                }
              }
            }
          });

          playCandyPop(combo);

          let gained = 0;
          let sumR = 0;
          let sumC = 0;
          expanded.forEach((key) => {
            const [r, c] = key.split(',').map(Number);
            const g = grid[r][c];
            if (!g) return;
            sumR += r;
            sumC += c;
            const st = CANDY_TYPES[g.type % CANDY_TYPES.length];
            spawnCandyBurst(r, c, st.mid);
            if (g.jelly) {
              g.jelly = false;
              gained += 95 * combo;
            } else {
              grid[r][c] = null;
              gained += 65 * combo;
            }
          });

          specialsToSpawn.forEach((sp) => {
            if (!grid[sp.r][sp.c]) {
              grid[sp.r][sp.c] = { type: sp.type, special: sp.special, jelly: false, yOffset: 0, scale: 1.3 };
            }
          });

          puzzleState.score += gained;
          const bannerWord = combo === 2 ? 'TASTY!' : combo === 3 ? 'DELICIOUS!' : combo >= 4 ? 'DIVINE!' : `+${gained}`;
          addFloatingText(sumR / expanded.size, sumC / expanded.size, combo > 1 ? `${bannerWord} +${gained}` : `+${gained}`, combo > 1 ? '#fde047' : '#ffffff');
          updateHud();

          setTimeout(() => {
            for (let c = 0; c < cols; c++) {
              let writeRow = rows - 1;
              for (let r = rows - 1; r >= 0; r--) {
                if (grid[r][c] !== null) {
                  if (writeRow !== r) {
                    grid[writeRow][c] = grid[r][c];
                    grid[writeRow][c].yOffset = -(writeRow - r);
                    grid[r][c] = null;
                  }
                  writeRow--;
                }
              }
              let dropCount = 1;
              for (let r = writeRow; r >= 0; r--) {
                grid[r][c] = { type: Math.floor(Math.random() * cfg.numColors), special: null, jelly: false, yOffset: -dropCount - 1, scale: 1 };
                dropCount++;
              }
            }

            setTimeout(() => resolveBoard(combo + 1), 210);
          }, 180);
        }

        function trySwap(r1, c1, r2, c2) {
          if (puzzleState.busy || puzzleState.ended) return;
          if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

          const temp = grid[r1][c1];
          grid[r1][c1] = grid[r2][c2];
          grid[r2][c2] = temp;

          const g1 = grid[r1][c1];
          const g2 = grid[r2][c2];
          if ((g1 && g1.special === 'colorbomb') || (g2 && g2.special === 'colorbomb')) {
            const targetType = g1 && g1.special === 'colorbomb' ? (g2 ? g2.type : 0) : g1.type;
            if (g1 && g1.special === 'colorbomb') g1.type = targetType;
            if (g2 && g2.special === 'colorbomb') g2.type = targetType;
            puzzleState.movesLeft = Math.max(0, puzzleState.movesLeft - 1);
            updateHud();
            resolveBoard(2);
            return;
          }

          const { matchedSet } = findMatches();
          if (matchedSet.size === 0) {
            playTone(180, 'sawtooth', 0.12, 0.05, 0);
            const revert = grid[r1][c1];
            grid[r1][c1] = grid[r2][c2];
            grid[r2][c2] = revert;
            return;
          }

          puzzleState.movesLeft = Math.max(0, puzzleState.movesLeft - 1);
          updateHud();
          resolveBoard(1);
        }

        function updateHud() {
          movesEl.textContent = String(puzzleState.movesLeft);
          movesEl.style.color = puzzleState.movesLeft <= 4 ? '#f43f5e' : '#38bdf8';
          scoreEl.textContent = `${puzzleState.score.toLocaleString()} / ${cfg.targetScore.toLocaleString()}`;
          progEl.style.width = Math.min(100, (puzzleState.score / cfg.targetScore) * 100).toFixed(1) + '%';
        }

        function checkEndConditions() {
          if (puzzleState.ended) return;
          if (puzzleState.score >= cfg.targetScore) {
            puzzleState.ended = true;
            const totalCashWon = Math.round((cfg.baseReward + puzzleState.movesLeft * 25) * house.puzzleMult);
            saveData.money += totalCashWon;
            saveData.totalEarned += totalCashWon;
            if (cfg.level === saveData.level && saveData.level < 1000) saveData.level += 1;
            persistActiveSlot();
            playCashSound();

            modalEl.querySelector('#gm-pm-icon').textContent = '🍬';
            modalEl.querySelector('#gm-pm-title').textContent = `LEVEL ${cfg.level} CRUSHED!`;
            modalEl.querySelector('#gm-pm-title').style.color = '#34d399';
            modalEl.querySelector('#gm-pm-desc').innerHTML = `
              Score: <b>${puzzleState.score.toLocaleString()}</b> • Estate Mult: <b>${house.puzzleMult.toFixed(2)}x</b><br/>
              <span style="font-size:18px; font-weight:900; color:#34d399;">+${formatMoney(totalCashWon)} WON!</span>
            `;
            const act = modalEl.querySelector('#gm-pm-actions');
            act.innerHTML = `
              ${cfg.level < 1000 ? `<button id="gm-pm-next" class="gm-btn gm-btn-gold" style="padding:10px;">NEXT: LEVEL ${cfg.level + 1} ▶</button>` : ''}
              <button id="gm-pm-manor" class="gm-btn gm-btn-emerald" style="padding:10px;">🏠 FURNISH ESTATE</button>
            `;
            modalEl.style.display = 'flex';

            const nextBtn = act.querySelector('#gm-pm-next');
            if (nextBtn) {
              nextBtn.addEventListener('click', () => {
                const nxt = cfg.level + 1;
                playTransition('NEXT STAGE', `LEVEL ${nxt}`, `Target: ${getLevelConfig(nxt).targetScore.toLocaleString()} pts`, () => renderPuzzleScreen(nxt));
              });
            }
            act.querySelector('#gm-pm-manor').addEventListener('click', () => {
              playTransition('RETURNING TO ESTATE', getActiveHouse().name.toUpperCase(), `Balance: ${formatMoney(saveData.money)}`, () => renderManorScreen());
            });
          } else if (puzzleState.movesLeft <= 0) {
            puzzleState.ended = true;
            const consolation = Math.round(cfg.baseReward * 0.2 * house.puzzleMult);
            saveData.money += consolation;
            saveData.totalEarned += consolation;
            persistActiveSlot();

            modalEl.querySelector('#gm-pm-icon').textContent = '⏳';
            modalEl.querySelector('#gm-pm-title').textContent = 'OUT OF MOVES';
            modalEl.querySelector('#gm-pm-title').style.color = '#fb7185';
            modalEl.querySelector('#gm-pm-desc').innerHTML = `
              Reached <b>${puzzleState.score.toLocaleString()}</b> / ${cfg.targetScore.toLocaleString()} pts.<br/>
              Consolation Tip: <b style="color:#34d399;">+${formatMoney(consolation)}</b>
            `;
            const act = modalEl.querySelector('#gm-pm-actions');
            act.innerHTML = `
              <button id="gm-pm-retry" class="gm-btn gm-btn-gold" style="padding:10px;">↻ RETRY LEVEL ${cfg.level}</button>
              <button id="gm-pm-manor" class="gm-btn" style="padding:10px;">🏠 BACK TO ESTATE</button>
            `;
            modalEl.style.display = 'flex';

            act.querySelector('#gm-pm-retry').addEventListener('click', () => renderPuzzleScreen(cfg.level));
            act.querySelector('#gm-pm-manor').addEventListener('click', () => {
              playTransition('RETURNING TO ESTATE', getActiveHouse().name.toUpperCase(), `Balance: ${formatMoney(saveData.money)}`, () => renderManorScreen());
            });
          }
        }

        function getCellFromPointer(e) {
          const rect = boardCanvas.getBoundingClientRect();
          const c = Math.floor((e.clientX - rect.left) / puzzleState.cellSize);
          const r = Math.floor((e.clientY - rect.top) / puzzleState.cellSize);
          if (r < 0 || r >= rows || c < 0 || c >= cols) return null;
          return { r, c };
        }

        boardCanvas.addEventListener('pointerdown', (e) => {
          if (puzzleState.busy || puzzleState.ended) return;
          const cell = getCellFromPointer(e);
          if (!cell) return;
          puzzleState.dragStart = cell;
          if (puzzleState.selected) {
            if (puzzleState.selected.r === cell.r && puzzleState.selected.c === cell.c) puzzleState.selected = null;
            else if (Math.abs(puzzleState.selected.r - cell.r) + Math.abs(puzzleState.selected.c - cell.c) === 1) {
              const prev = puzzleState.selected;
              puzzleState.selected = null;
              trySwap(prev.r, prev.c, cell.r, cell.c);
            } else puzzleState.selected = cell;
          } else puzzleState.selected = cell;
        });

        boardCanvas.addEventListener('pointermove', (e) => {
          if (!puzzleState.dragStart || puzzleState.busy || puzzleState.ended) return;
          const cell = getCellFromPointer(e);
          if (!cell) return;
          if (Math.abs(cell.r - puzzleState.dragStart.r) + Math.abs(cell.c - puzzleState.dragStart.c) === 1) {
            const start = puzzleState.dragStart;
            puzzleState.dragStart = null;
            puzzleState.selected = null;
            trySwap(start.r, start.c, cell.r, cell.c);
          }
        });

        window.addEventListener('pointerup', () => {
          if (puzzleState) puzzleState.dragStart = null;
        });

        root.querySelector('#gm-p-back').addEventListener('click', () => {
          persistActiveSlot();
          playTransition('RETURNING TO ESTATE', getActiveHouse().name.toUpperCase(), `Balance: ${formatMoney(saveData.money)}`, () => renderManorScreen());
        });
        root.querySelector('#gm-p-restart').addEventListener('click', () => renderPuzzleScreen(cfg.level));
        root.querySelector('#gm-p-mute').addEventListener('click', () => {
          isMuted = !isMuted;
          root.querySelector('#gm-p-mute').textContent = isMuted ? 'SOUND: OFF' : 'SOUND: ON';
        });
        root.querySelector('#gm-p-fs').addEventListener('click', toggleFullscreen);

        puzzleState.renderFrame = function () {
          const cs = puzzleState.cellSize;
          const w = boardCanvas.width;
          const h = boardCanvas.height;
          ctx.clearRect(0, 0, w, h);

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255, 255, 255, 0.14)' : 'rgba(244, 114, 182, 0.12)';
              ctx.beginPath();
              ctx.roundRect(c * cs + 2, r * cs + 2, cs - 4, cs - 4, 10);
              ctx.fill();
            }
          }

          if (puzzleState.selected) {
            const { r, c } = puzzleState.selected;
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.roundRect(c * cs + 3, r * cs + 3, cs - 6, cs - 6, 12);
            ctx.stroke();
          }

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const g = grid[r][c];
              if (!g) continue;
              if (Math.abs(g.yOffset) > 0.01) g.yOffset *= 0.72;
              else g.yOffset = 0;
              if (Math.abs(g.scale - 1) > 0.01) g.scale += (1 - g.scale) * 0.2;
              else g.scale = 1;

              const cx = (c + 0.5) * cs;
              const cy = (r + 0.5 + g.yOffset) * cs;
              drawGlossyCandy(ctx, cx, cy, cs * 0.38, g.type, g.special, g.jelly, g.scale);
            }
          }

          for (let i = puzzleState.burstParticles.length - 1; i >= 0; i--) {
            const p = puzzleState.burstParticles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.04;
            if (p.life <= 0) {
              puzzleState.burstParticles.splice(i, 1);
              continue;
            }
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4.5 * p.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          for (let i = puzzleState.floatingTexts.length - 1; i >= 0; i--) {
            const ft = puzzleState.floatingTexts[i];
            ft.y += ft.vy;
            ft.alpha -= 0.022;
            if (ft.alpha <= 0) {
              puzzleState.floatingTexts.splice(i, 1);
              continue;
            }
            ctx.globalAlpha = ft.alpha;
            ctx.font = '900 15px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.globalAlpha = 1;
          }
        };

        puzzleState.resizeBoard = resizeBoard;
      }

      // ---------------------------------------------------------
      // MAIN ANIMATION LOOP & PASSIVE INCOME TICKER
      // ---------------------------------------------------------
      let animId = null;
      let lastTs = 0;
      let passiveAccum = 0;
      let autosaveAccum = 0;

      function mainLoop(now) {
        if (!lastTs) lastTs = now;
        const dt = Math.min(0.1, (now - lastTs) / 1000);
        lastTs = now;

        totalPlaytime += dt;
        if (saveData && activeSlotIndex >= 0) {
          saveData.playtimeSec = (saveData.playtimeSec || 0) + dt;

          passiveAccum += dt;
          if (passiveAccum >= 1.0) {
            const secs = Math.floor(passiveAccum);
            passiveAccum -= secs;
            const earned = getIncomePerSecond() * secs;
            saveData.money += earned;
            saveData.totalEarned += earned;

            const mEl = root.querySelector('#gm-live-money');
            if (mEl) mEl.textContent = formatMoney(saveData.money);
            const pCash = root.querySelector('#gm-p-cash');
            if (pCash) pCash.textContent = formatMoney(saveData.money);
          }

          autosaveAccum += dt;
          if (autosaveAccum >= 5.0) {
            autosaveAccum = 0;
            persistActiveSlot();
          }
        }

        if (currentView === 'manor') {
          houseAnimTime += dt;
          if (houseToastTimer > 0) houseToastTimer = Math.max(0, houseToastTimer - dt);
          const hc = root.querySelector('#gm-house-canvas');
          if (hc) drawRealisticHouseCanvas(hc);
        } else if (currentView === 'puzzle' && puzzleState && puzzleState.renderFrame) {
          puzzleState.renderFrame();
        }

        animId = requestAnimationFrame(mainLoop);
      }

      function handleKeyDown(e) {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
        if (e.code === 'KeyM') {
          isMuted = !isMuted;
          if (currentView === 'slots') renderSlotsScreen();
          else if (currentView === 'manor') renderManorScreen();
        } else if (e.code === 'KeyR' && currentView === 'puzzle') {
          e.preventDefault();
          renderPuzzleScreen(currentPuzzleLevel);
        } else if (e.code === 'KeyH' && saveData) {
          e.preventDefault();
          if (currentView === 'puzzle') {
            persistActiveSlot();
            playTransition('RETURNING TO ESTATE', getActiveHouse().name.toUpperCase(), `Balance: ${formatMoney(saveData.money)}`, () => renderManorScreen());
          } else if (currentView === 'manor') {
            playTransition('CANDY KINGDOM', `LEVEL ${saveData.level}`, 'Opening Puzzle Board', () => renderPuzzleScreen(saveData.level));
          }
        }
      }

      function handleResize() {
        if (currentView === 'manor') {
          const hc = root.querySelector('#gm-house-canvas');
          if (hc && hc.parentElement) {
            hc.width = hc.parentElement.clientWidth || 460;
            hc.height = hc.parentElement.clientHeight || 300;
            drawRealisticHouseCanvas(hc);
          }
        } else if (currentView === 'puzzle' && puzzleState && puzzleState.resizeBoard) {
          puzzleState.resizeBoard();
        }
      }

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('resize', handleResize);
      document.addEventListener('fullscreenchange', handleResize);
      window.addEventListener('beforeunload', persistActiveSlot);

      renderSlotsScreen();
      animId = requestAnimationFrame(mainLoop);

      return function cleanup() {
        persistActiveSlot();
        if (animId) cancelAnimationFrame(animId);
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('fullscreenchange', handleResize);
        window.removeEventListener('beforeunload', persistActiveSlot);
        container.innerHTML = '';
      };
    }
  });
})();
