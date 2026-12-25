/* =====================================================================
   Seventy-Two — engine (world, combat, AI, VFX, save)
   ===================================================================== */
(function () {
  const GD = window.GAME_DATA;
  const TILE = 32;
  const SAVE_KEY = 'seventy_two_save_v1';

  // ---------- helpers ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const randi = (a, b) => Math.floor(rand(a, b + 1));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const TAU = Math.PI * 2;
  function hash2(x, y) { let h = (x * 374761393 + y * 668265263) ^ 0x5bf03635; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

  // ---------- save ----------
  function newSave() {
    return {
      v: 1, lv: 1, exp: 0, hp: 100, mp: 40, gold: GD.START_GOLD,
      equip: { weapon: 'w0', armor: 'a0' },
      items: { potion: 3, charm: 3, manapotion: 0, parchment: 0, shard: 0 },
      slots: [null, null, null], roster: [],
      codex: {},
      quests: {
        q1: { state: 'locked', prog: 0 }, q2: { state: 'locked', prog: 0 }, q3: { state: 'locked', prog: 0 },
        h1: { state: 'locked', prog: 0 }, h2: { state: 'locked', prog: 0 },
      },
      flags: { astarothResolved: false, baelResolved: false, chapterClear: false, restCount: 0, gateOpen: false, h1Offered: false, h2Offered: false, met: {} },
      milestones: {}, titles: [],
      settings: { sound: false },
      playTime: 0, savedAt: 0,
      scene: 'inn', px: 0, py: 0,
    };
  }
  let save = newSave();
  function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const d = JSON.parse(raw);
      if (!d || d.v !== 1) return false;
      save = Object.assign(newSave(), d);
      save.items = Object.assign({ potion: 0, charm: 0, manapotion: 0, parchment: 0, shard: 0 }, d.items || {});
      save.flags = Object.assign(newSave().flags, d.flags || {});
      save.quests = Object.assign(newSave().quests, d.quests || {});
      save.equip = Object.assign({ weapon: 'w0', armor: 'a0' }, d.equip || {});
      save.settings = Object.assign({ sound: false }, d.settings || {});
      if (!Array.isArray(save.slots) || save.slots.length !== 3) save.slots = [null, null, null];
      return true;
    } catch (e) { return false; }
  }
  function writeSave() {
    try { save.savedAt = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {}
  }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

  // ---------- derived stats ----------
  function hasKit(n) { return save.slots.includes(n) || (save.roster || []).includes(n) && false; }
  function equipped(n) { return save.slots.includes(n); }
  function calcStats() {
    const lv = save.lv;
    const eqW = GD.equipById(save.equip.weapon) || GD.EQUIP.weapon[0];
    const eqA = GD.equipById(save.equip.armor) || GD.EQUIP.armor[0];
    const maxHp = 100 + (lv - 1) * 14 + eqA.hp;
    const maxMp = 40 + (lv - 1) * 5;
    const atk = 14 + (lv - 1) * 2.2 + eqW.atk;
    const def = 4 + (lv - 1) * 1 + eqA.def;
    let crit = 5 + (lv - 1) * 0.3 + (eqW.crit || 0);
    let critDmg = 1.5;
    let healMul = 1, dmgTaken = 1, mpRegen = 1.5, hpRegen = 0, compAtk = 1;
    let contractBonus = 0, spd = 132;
    if (equipped(5)) healMul += 0.2;
    if (equipped(10)) hpRegen += 0.01;
    if (equipped(50)) critDmg += 0.25;
    if (equipped(29)) { crit += 12; contractBonus += 15; }
    if (equipped(1)) compAtk += 0.15;
    if (save.equip.armor === 'a2') dmgTaken -= 0.05;
    if (save.equip.armor === 'a3') dmgTaken -= 0.12;
    return { maxHp, maxMp, atk, def, crit: Math.min(80, crit), critDmg, healMul, dmgTaken, mpRegen, hpRegen, compAtk, contractBonus, spd };
  }
  function expNeed(lv) { return 40 + (lv - 1) * 38; }

  // ---------- runtime ----------
  const R = {
    screen: 'title', scene: 'inn', ready: false,
    t: 0, last: 0,
    LW: 390, LH: 844,
    canvas: null, ctx: null,
    cam: { x: 0, y: 0 },
    keys: {}, joy: { active: false, id: null, dx: 0, dy: 0, cx: 0, cy: 0 },
    touch: { x: 0, y: 0 },
    p: null,
    enemies: [], projectiles: [], effects: [], floaters: [], remnants: [], npcs: [], companion: null,
    auto: false, autoT: 0, autoTarget: null,
    skillCd: [0, 0, 0], autoCd: {}, potionCd: 0,
    gateOpen: false, zone: null, zoneShown: 0,
    layer: null, mapW: 0, mapH: 0,
    interact: null, pendingStrikes: [],
    bossRef: null,
    lastZone: '',
    encounterToastAt: 0,
  };

  // =====================================================================
  // INN layout (26 x 22 tiles)
  // =====================================================================
  const INN = {
    w: 26, h: 22,
    spawn: { x: 12.5 * TILE, y: 14.2 * TILE },
    npcs: [
      { id: 'innkeeper', name: '여관 주인 로웬', title: '재의 여관 주인', sprite: 'innkeeper', portrait: 'assets/portraits/innkeeper.jpg', x: 9.4 * TILE, y: 4.2 * TILE },
      { id: 'scholar', name: '학자 올드린', title: '봉인 연구자', sprite: 'scholar', portrait: 'assets/portraits/scholar.jpg', x: 19.4 * TILE, y: 12.6 * TILE },
      { id: 'blacksmith', name: '대장장이 브란', title: '재의 여관 대장장이', sprite: 'blacksmith', portrait: 'assets/portraits/blacksmith.jpg', x: 5.6 * TILE, y: 16.2 * TILE },
    ],
    altar: { x: 21.2 * TILE, y: 6.6 * TILE, r: 62 },
    solid: [
      { x: 6, y: 5, w: 7, h: 1 },      // bar counter
      { x: 8, y: 10, w: 3, h: 2 },     // table 1
      { x: 16, y: 10, w: 3, h: 2 },    // table 2
      { x: 17, y: 15, w: 2, h: 2 },    // table 3
      { x: 2, y: 15, w: 2, h: 2 },     // forge
      { x: 5, y: 17, w: 1, h: 1 },     // anvil
      { x: 2, y: 5, w: 1, h: 1 }, { x: 3, y: 5, w: 1, h: 1 }, { x: 2, y: 6, w: 1, h: 1 }, // barrels
      { x: 22, y: 17, w: 1, h: 1 },    // crate
      { x: 1, y: 8, w: 1, h: 3 },      // fireplace
    ],
    solids: [], // computed
  };
  function innBlocked(px, py, r) {
    const tx0 = (px - r) / TILE, tx1 = (px + r) / TILE, ty0 = (py - r) / TILE, ty1 = (py + r) / TILE;
    if (tx0 < 1 || tx1 > 25 || ty0 < 2 || ty1 > 21) return true;
    for (const s of INN.solid) {
      if (tx1 > s.x && tx0 < s.x + s.w && ty1 > s.y && ty0 < s.y + s.h) return true;
    }
    for (const n of R.npcs) {
      if (Math.hypot(px - n.x, py - (n.y - 6)) < r + 12) return true;
    }
    return false;
  }

  // =====================================================================
  // DUNGEON layout (46 x 78 tiles)
  // =====================================================================
  const DNG = {
    w: 46, h: 78,
    rooms: [
      { id: 'z1', name: '잿빛 회랑', x0: 10, y0: 60, x1: 35, y1: 73 },
      { id: 'z2', name: '무너진 제단', x0: 5, y0: 38, x1: 40, y1: 51 },
      { id: 'z3', name: '봉인 감옥', x0: 6, y0: 18, x1: 39, y1: 30 },
      { id: 'boss', name: '봉인 왕좌', x0: 8, y0: 2, x1: 37, y1: 14 },
    ],
    corridors: [
      { x0: 22, y0: 52, x1: 25, y1: 59 },
      { x0: 22, y0: 31, x1: 25, y1: 37 },
      { x0: 22, y0: 15, x1: 25, y1: 17 },
    ],
    gate: { x0: 22, y0: 16, x1: 25, y1: 17 },
    spawn: { x: 22.5 * TILE, y: 70.4 * TILE },
    exit: { x: 22.5 * TILE, y: 72.4 * TILE, r: 52 },
    spawns: [
      // zone 1
      ['imp', 13.5, 62.5], ['imp', 17.5, 64.5], ['imp', 30.5, 63.5], ['imp', 33.5, 67.5], ['imp', 15.5, 69.5], ['imp', 28.5, 70.5],
      ['wraith', 33.5, 61.5], ['wraith', 12.5, 66.5],
      ['marbas', 24, 62.5],
      // zone 2
      ['imp', 8.5, 40.5], ['imp', 11.5, 49.5], ['imp', 35.5, 41.5], ['imp', 38.5, 47.5], ['imp', 28.5, 40.5],
      ['wraith', 10.5, 45.5], ['wraith', 34.5, 45.5], ['wraith', 22.5, 39.5],
      ['guardian', 16.5, 47.5], ['guardian', 30.5, 47.5], ['guardian', 8.5, 47.5],
      ['buer', 13.5, 43.5], ['furcas', 32.5, 43.5],
      // zone 3
      ['guardian', 9.5, 21.5], ['guardian', 36.5, 21.5], ['guardian', 12.5, 27.5], ['guardian', 33.5, 27.5],
      ['wraith', 8.5, 24.5], ['wraith', 37.5, 24.5], ['wraith', 15.5, 20.5],
      ['imp', 19.5, 29.5], ['imp', 29.5, 29.5],
      ['astaroth', 22.5, 24.5],
      // boss
      ['bael', 22.5, 7.5],
    ],
  };
  function inRect(tx, ty, r) { return tx >= r.x0 && tx <= r.x1 && ty >= r.y0 && ty <= r.y1; }
  function isDngFloor(tx, ty, gateOpen) {
    if (tx < 0 || ty < 0 || tx >= DNG.w || ty >= DNG.h) return false;
    for (const r of DNG.rooms) if (inRect(tx, ty, r)) return true;
    for (const c of DNG.corridors) if (inRect(tx, ty, c)) return true;
    for (const r of DNG.rooms) {
      // doorway tunnels through room boundary rows
    }
    return false;
  }
  function isGateTile(tx, ty) { const g = DNG.gate; return tx >= g.x0 && tx <= g.x1 && ty >= g.y0 && ty <= g.y1; }
  function dngBlocked(px, py, r) {
    if (px < r || py < r || px > DNG.w * TILE - r || py > DNG.h * TILE - r) return true;
    const pts = [[px - r, py - r], [px + r, py - r], [px - r, py + r], [px + r, py + r], [px, py + r], [px, py - r]];
    for (const [x, y] of pts) {
      const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
      if (!isDngFloor(tx, ty)) return true;
      if (isGateTile(tx, ty) && !R.gateOpen) return true;
    }
    return false;
  }
  function roomAt(px, py) {
    const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
    for (const r of DNG.rooms) if (inRect(tx, ty, r)) return r;
    return null;
  }

  // =====================================================================
  // STATIC LAYER RENDERING
  // =====================================================================
  function makeLayer(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  function buildInnLayer() {
    const W = INN.w * TILE, H = INN.h * TILE;
    const c = makeLayer(W, H); const g = c.getContext('2d');
    // void
    g.fillStyle = '#0a0c10'; g.fillRect(0, 0, W, H);
    // floor wood planks (rows 2..20, cols 1..24)
    for (let ty = 2; ty <= 20; ty++) {
      for (let tx = 1; tx <= 24; tx++) {
        const x = tx * TILE, y = ty * TILE, h = hash2(tx, ty);
        const base = ['#6a4c30', '#715236', '#64482d', '#6e4f33'][Math.floor(h * 4)];
        g.fillStyle = base; g.fillRect(x, y, TILE, TILE);
        // plank seam
        g.fillStyle = 'rgba(30,20,12,.55)'; g.fillRect(x, y, TILE, 2);
        const seam = (ty % 2 === 0) ? (tx * 2 + 1) % 4 : (tx * 2) % 4;
        if (seam === 0) { g.fillStyle = 'rgba(30,20,12,.45)'; g.fillRect(x + TILE / 2 - 1, y, 2, TILE); }
        // grain
        g.fillStyle = 'rgba(40,26,14,.35)';
        if (h > .55) g.fillRect(x + 4 + Math.floor(h * 16), y + 8 + Math.floor(hash2(tx + 5, ty) * 14), 8, 1);
        g.fillStyle = 'rgba(255,225,170,.05)';
        if (h > .3) g.fillRect(x + 3, y + 3, 12, 1);
      }
    }
    // top wall (rows 0..1): timber & plaster
    for (let tx = 0; tx < INN.w; tx++) {
      for (let ty = 0; ty < 2; ty++) {
        const x = tx * TILE, y = ty * TILE;
        g.fillStyle = ty === 0 ? '#2b2620' : '#4a3d2e';
        g.fillRect(x, y, TILE, TILE);
        // beams
        g.fillStyle = '#2e2318'; g.fillRect(x, y + (ty === 0 ? 12 : 0), TILE, 4);
        if (tx % 4 === 0) { g.fillStyle = '#33271b'; g.fillRect(x, y, 5, TILE); }
        g.fillStyle = 'rgba(255,220,160,.05)'; g.fillRect(x + 4, y + 2, TILE - 8, 2);
      }
    }
    // top wall trim line
    g.fillStyle = '#241a10'; g.fillRect(0, 2 * TILE - 3, W, 4);
    g.fillStyle = '#7d6543'; g.fillRect(0, 2 * TILE + 1, W, 3);
    // left / right / bottom walls
    g.fillStyle = '#1d1a16'; g.fillRect(0, 0, TILE, H); g.fillRect(W - TILE, 0, TILE, H); g.fillRect(0, H - TILE, W, TILE);
    for (let ty = 2; ty <= 20; ty++) {
      drawDarkBrick(g, 0, ty * TILE); drawDarkBrick(g, (INN.w - 1) * TILE, ty * TILE);
    }
    for (let tx = 0; tx < INN.w; tx++) drawDarkBrick(g, tx * TILE, (INN.h - 1) * TILE);
    // back-wall shelves with bottles (x 5..14 at rows 0..1 area)
    for (let sx = 5; sx <= 14; sx++) {
      const x = sx * TILE, y = TILE * 0.42;
      g.fillStyle = '#3a2a1a'; g.fillRect(x + 2, y + 16, TILE - 4, 6);
      g.fillStyle = '#5a4126'; g.fillRect(x + 2, y + 16, TILE - 4, 2);
      const hb = hash2(sx, 77);
      const cols = ['#7f9a56', '#a5452e', '#5b8fc2', '#e5b75e', '#8a5f9e', '#d9c79c'];
      for (let b = 0; b < 3; b++) {
        const bx = x + 5 + b * 8 + Math.floor(hash2(sx + b, 3) * 3);
        if (hash2(sx * 3 + b, 9) > .25) {
          g.fillStyle = cols[Math.floor(hash2(sx + b * 7, 21) * cols.length)];
          g.fillRect(bx, y + 8 + (b % 2) * 2, 3, 8); g.fillRect(bx, y + 6 + (b % 2) * 2, 2, 2);
        }
      }
    }
    // rug under central tables
    drawRug(g, 9 * TILE, 11 * TILE, 6 * TILE + 12, 4 * TILE - 8);
    // counter (x6..12,y5)
    drawCounter(g, 6 * TILE, 5 * TILE, 7 * TILE, TILE);
    // tables & stools
    const tables = [[8, 10, 3, 2], [16, 10, 3, 2], [17, 15, 2, 2]];
    tables.forEach(([tx, ty, tw, th]) => {
      drawTable(g, tx * TILE, ty * TILE, tw * TILE, th * TILE);
      // stools around
      for (let i = 0; i < tw; i++) { drawStool(g, (tx + i + .5) * TILE, (ty - 0.35) * TILE); drawStool(g, (tx + i + .5) * TILE, (ty + th + 0.35) * TILE); }
      drawStool(g, (tx - 0.4) * TILE, (ty + th / 2) * TILE); drawStool(g, (tx + tw + 0.4) * TILE, (ty + th / 2) * TILE);
    });
    // barrels
    [[2, 5], [3, 5], [2, 6]].forEach(([bx, by]) => drawBarrel(g, bx * TILE + 4, by * TILE + 4, TILE - 8, TILE - 6));
    // crate
    drawCrate(g, 22 * TILE + 4, 17 * TILE + 4, TILE - 8, TILE - 8);
    // fireplace (left wall x1,y8..10)
    drawFireplace(g, 1 * TILE, 8 * TILE, TILE, 3 * TILE);
    // forge (x2..3,y15..16)
    drawForge(g, 2 * TILE, 15 * TILE, 2 * TILE, 2 * TILE);
    // anvil
    drawAnvil(g, 5 * TILE + 6, 17 * TILE + 8);
    // sealed altar glyph (x 21.2, y 6.6) — circle + runes
    drawGlyphCircle(g, INN.altar.x, INN.altar.y, INN.altar.r);
    // hanging warm lantern dots (static part)
    [[3.2, 3.6], [9.4, 3.4], [19.6, 3.4], [15.2, 8.5], [12.5, 8.6], [22.5, 12.4], [4.2, 12.6]].forEach(([lx, ly]) => {
      const x = lx * TILE, y = ly * TILE;
      g.fillStyle = '#221a12'; g.fillRect(x - 5, y - 17, 10, 3);
      g.fillStyle = '#e5b75e'; g.fillRect(x - 4, y - 14, 8, 9);
      g.fillStyle = '#ffe9a8'; g.fillRect(x - 2, y - 12, 4, 5);
    });
    return c;
  }
  function drawDarkBrick(g, x, y) {
    g.fillStyle = '#26221c'; g.fillRect(x, y, TILE, TILE);
    g.fillStyle = '#332c22'; g.fillRect(x + 2, y + 2, TILE - 4, 12); g.fillRect(x + 2, y + 17, TILE - 4, 12);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + 14, TILE, 2); g.fillRect(x + TILE / 2 - 1, y, 2, 14); g.fillRect(x + TILE / 4, y + 14, 2, 16);
  }
  function drawRug(g, x, y, w, h) {
    g.fillStyle = '#4e2424'; g.fillRect(x, y, w, h);
    g.fillStyle = '#6b2f2c'; g.fillRect(x + 6, y + 6, w - 12, h - 12);
    g.strokeStyle = '#c59a4e'; g.lineWidth = 2; g.strokeRect(x + 10, y + 10, w - 20, h - 20);
    g.fillStyle = 'rgba(229,184,105,.35)';
    for (let i = 0; i < 7; i++) { const cx = x + 26 + i * (w - 52) / 6; g.fillRect(cx - 3, y + h / 2 - 3, 6, 6); }
  }
  function drawCounter(g, x, y, w, h) {
    g.fillStyle = '#3a2a18'; g.fillRect(x, y + 10, w, h + 12);
    g.fillStyle = '#7b5c38'; g.fillRect(x, y, w, 16);
    g.fillStyle = '#a07a48'; g.fillRect(x, y, w, 5);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + 16, w, 3);
    for (let i = 0; i < w; i += 26) { g.fillStyle = 'rgba(30,20,12,.4)'; g.fillRect(x + i + 8, y + 20, 2, h - 6); }
    g.fillStyle = '#5e452a'; g.fillRect(x, y + 26, w, 3);
  }
  function drawTable(g, x, y, w, h) {
    g.fillStyle = 'rgba(0,0,0,.32)'; g.fillRect(x + 4, y + h - 4, w, 10);
    g.fillStyle = '#553a20'; g.fillRect(x, y + 6, w, h - 2);
    g.fillStyle = '#7a5633'; g.fillRect(x, y, w, h - 10);
    g.fillStyle = '#9a7345'; g.fillRect(x + 2, y + 2, w - 4, 4);
    g.fillStyle = '#d9c79c'; g.fillRect(x + 8, y + 6, w - 16, h - 18);      // tablecloth
    g.fillStyle = 'rgba(120,95,60,.45)'; g.fillRect(x + 12, y + 8, w - 24, 2);
    // tableware
    g.fillStyle = '#e5b75e'; g.fillRect(x + w / 2 - 8, y + 10, 6, 6); g.fillRect(x + w / 2 + 6, y + 12, 5, 5);
    g.fillStyle = '#8a6a3b'; g.fillRect(x + w / 2 - 9, y + 9, 8, 2);
  }
  function drawStool(g, x, y) {
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x, y + 14, 11, 5, 0, 0, TAU); g.fill();
    g.fillStyle = '#4a3018'; g.fillRect(x - 2, y, 4, 14);
    g.fillStyle = '#7b5531'; g.beginPath(); g.ellipse(x, y, 11, 6, 0, 0, TAU); g.fill();
    g.fillStyle = '#9a6f42'; g.beginPath(); g.ellipse(x, y - 2, 8, 4, 0, 0, TAU); g.fill();
  }
  function drawBarrel(g, x, y, w, h) {
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x + w / 2, y + h, w / 2, 5, 0, 0, TAU); g.fill();
    g.fillStyle = '#5d3f23'; g.beginPath(); g.ellipse(x + w / 2, y + 3, w / 2, 5, 0, 0, TAU); g.fill();
    g.fillRect(x, y + 3, w, h - 6);
    g.fillStyle = '#7a5632'; g.fillRect(x + 3, y + 5, w - 6, h - 12);
    g.fillStyle = '#9a7245'; g.fillRect(x + 5, y + 6, 3, h - 14);
    g.fillStyle = '#3a3530'; g.fillRect(x, y + 8, w, 3); g.fillRect(x, y + h - 12, w, 3);
    g.fillStyle = '#6f5130'; g.beginPath(); g.ellipse(x + w / 2, y + 3, w / 2 - 3, 3, 0, 0, TAU); g.fill();
  }
  function drawCrate(g, x, y, w, h) {
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + 2, y + h - 2, w, 5);
    g.fillStyle = '#5c4226'; g.fillRect(x, y, w, h);
    g.fillStyle = '#82633c'; g.fillRect(x + 2, y + 2, w - 4, h - 4);
    g.fillStyle = '#4a331c'; g.fillRect(x, y + h / 2 - 1, w, 3); g.fillRect(x + w / 2 - 1, y, 3, h);
    g.fillStyle = 'rgba(255,225,170,.12)'; g.fillRect(x + 3, y + 3, w - 6, 2);
  }
  function drawFireplace(g, x, y, w, h) {
    g.fillStyle = '#35312c'; g.fillRect(x, y, w, h);
    g.fillStyle = '#4c463e'; for (let i = 0; i < h; i += 16) g.fillRect(x + 2, y + i + 2, w - 4, 12);
    g.fillStyle = '#120c08'; g.fillRect(x + 6, y + 20, w - 8, h - 26);
    g.fillStyle = '#241812'; g.fillRect(x + 4, y + 16, w - 4, 8);
  }
  function drawForge(g, x, y, w, h) {
    g.fillStyle = '#2b2622'; g.fillRect(x, y, w, h);
    g.fillStyle = '#3b3530'; g.fillRect(x + 4, y + 4, w - 8, h - 10);
    g.fillStyle = '#191512'; g.fillRect(x + 10, y + 14, w - 20, h - 26);
    g.fillStyle = '#a5452e'; g.fillRect(x + 14, y + 22, w - 28, 10);
    g.fillStyle = '#e5a14e'; g.fillRect(x + 18, y + 25, w - 36, 4);
    g.fillStyle = '#3a3530'; g.fillRect(x + 8, y + 4, w - 16, 8);
  }
  function drawAnvil(g, x, y) {
    g.fillStyle = '#2a2622'; g.fillRect(x, y + 14, 30, 8);
    g.fillStyle = '#4d5058'; g.fillRect(x + 2, y, 26, 8); g.fillRect(x + 8, y + 8, 14, 8);
    g.fillStyle = '#7f8894'; g.fillRect(x + 4, y + 1, 20, 3);
    g.fillStyle = '#3a3d44'; g.fillRect(x + 28, y + 2, 5, 5);
  }
  function drawGlyphCircle(g, cx, cy, r) {
    g.save();
    g.fillStyle = 'rgba(18,14,22,.55)'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
    g.strokeStyle = '#8a6bb0'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r - 4, 0, TAU); g.stroke();
    g.strokeStyle = '#c9a45e'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, r - 14, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(160,120,200,.7)'; g.lineWidth = 1.5;
    g.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU * 2 / 5; const px = cx + Math.cos(a) * (r - 14), py = cy + Math.sin(a) * (r - 14); i ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.closePath(); g.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8; const px = cx + Math.cos(a) * (r - 24), py = cy + Math.sin(a) * (r - 24);
      g.fillStyle = '#e5b869'; g.fillRect(px - 2, py - 2, 4, 4);
    }
    g.restore();
  }

  function buildDngLayer() {
    const W = DNG.w * TILE, H = DNG.h * TILE;
    const c = makeLayer(W, H); const g = c.getContext('2d');
    g.fillStyle = '#05070a'; g.fillRect(0, 0, W, H);
    const floors = [];
    for (let ty = 0; ty < DNG.h; ty++) for (let tx = 0; tx < DNG.w; tx++) if (isDngFloor(tx, ty)) floors.push([tx, ty]);
    // floor tiles
    for (const [tx, ty] of floors) {
      const x = tx * TILE, y = ty * TILE, h = hash2(tx * 3, ty * 5);
      const base = ['#3a3f49', '#353a44', '#3f444e', '#31363f', '#383d47'][Math.floor(h * 5)];
      g.fillStyle = base; g.fillRect(x, y, TILE, TILE);
      g.fillStyle = 'rgba(10,12,16,.42)'; g.fillRect(x, y + TILE - 2, TILE, 2); g.fillRect(x + TILE - 2, y, 2, TILE);
      g.fillStyle = 'rgba(255,255,255,.045)'; g.fillRect(x + 2, y + 2, TILE - 4, 2); g.fillRect(x + 2, y + 2, 2, TILE - 4);
      const v = hash2(tx * 7 + 1, ty * 11 + 3);
      if (v > .8) { g.fillStyle = 'rgba(12,14,18,.5)'; const ox = x + 6 + Math.floor(v * 6), oy = y + 6 + Math.floor(h * 6); g.fillRect(ox, oy, 4, 3); g.fillRect(ox + 4, oy + 3, 4, 3); g.fillRect(ox + 8, oy + 6, 3, 3); }
      if (v < .22) { g.fillStyle = 'rgba(80,110,70,.42)'; g.fillRect(x + 5 + Math.floor(v * 40), y + 18, 9, 3); g.fillRect(x + 18, y + 12 + Math.floor(v * 60), 6, 3); }
      if (h > .5 && v > .5) { g.fillStyle = 'rgba(20,23,28,.35)'; g.fillRect(x + 4, y + 4, 5, 1); g.fillRect(x + 5, y + 5, 3, 1); }
      // room-specific tint
      if (inRect(tx, ty, DNG.rooms[3])) { g.fillStyle = 'rgba(90,50,120,.16)'; g.fillRect(x, y, TILE, TILE); }
      else if (inRect(tx, ty, DNG.rooms[0])) { g.fillStyle = 'rgba(120,90,40,.10)'; g.fillRect(x, y, TILE, TILE); }
    }
    // walls (bricks around floors)
    const wallSet = new Set();
    for (const [tx, ty] of floors) {
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const nx = tx + dx, ny = ty + dy;
        if (nx < 0 || ny < 0 || nx >= DNG.w || ny >= DNG.h) continue;
        if (!isDngFloor(nx, ny)) wallSet.add(nx + ',' + ny);
      }
    }
    for (const key of wallSet) {
      const [tx, ty] = key.split(',').map(Number);
      const x = tx * TILE, y = ty * TILE;
      const adjFloor = isDngFloor(tx, ty + 1) || isDngFloor(tx, ty - 1) || isDngFloor(tx - 1, ty) || isDngFloor(tx + 1, ty);
      if (!adjFloor) continue;
      const front = isDngFloor(tx, ty + 1);
      g.fillStyle = front ? '#262b35' : '#1b1f27'; g.fillRect(x, y, TILE, TILE);
      g.fillStyle = front ? '#313745' : '#232833'; g.fillRect(x + 2, y + 2, TILE - 4, 14); g.fillRect(x + 2, y + 17, TILE - 4, 13);
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x, y + 15, TILE, 2); g.fillRect(x + 14, y, 2, 15); g.fillRect(x + 6, y + 16, 2, 16);
      if (front) { g.fillStyle = '#3c4454'; g.fillRect(x, y, TILE, 3); }
    }
    // decorative: stairs at exit (z1 bottom)
    drawStairs(g, DNG.exit.x - 28, DNG.exit.y - 16);
    // boss throne (top of boss room)
    drawThrone(g, 22.5 * TILE, 3.4 * TILE);
    // altar in z2 centre
    drawRuneDais(g, 22.5 * TILE, 44.5 * TILE, 70);
    // rune circle in boss room
    drawBossRunes(g, 22.5 * TILE, 8 * TILE);
    // pillars in rooms
    const pillars = [[11.5, 61.5], [34.5, 61.5], [11.5, 72.5], [34.5, 72.5], [6.5, 39.5], [39.5, 39.5], [6.5, 50.5], [39.5, 50.5], [7.5, 19.5], [38.5, 19.5], [7.5, 29.5], [38.5, 29.5]];
    pillars.forEach(([px, py]) => drawPillar(g, px * TILE, py * TILE));
    // gate (closed visual)
    if (!R.gateOpen) drawGate(g);
    // braziers (static bowl; flame drawn live)
    const br = [[21.5, 60.5], [30.5, 60.5], [21.5, 51.0], [30.5, 51.0], [21.5, 38.0], [30.5, 38.0], [21.5, 30.5], [30.5, 30.5], [12.5, 14.5], [32.5, 14.5], [12.5, 3.5], [32.5, 3.5]];
    br.forEach(([bx, by]) => drawBrazier(g, bx * TILE, by * TILE));
    return c;
  }
  function drawStairs(g, x, y) {
    g.fillStyle = '#1c1f26'; g.fillRect(x, y, 56, 44);
    for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#4a505c' : '#3c424d'; g.fillRect(x + 2 + i * 2, y + 2 + i * 8, 52 - i * 4, 6); }
    g.fillStyle = 'rgba(229,184,105,.5)'; g.fillRect(x + 20, y - 8, 16, 3);
  }
  function drawThrone(g, cx, cy) {
    g.fillStyle = '#14161c'; g.fillRect(cx - 44, cy - 10, 88, 60);
    g.fillStyle = '#2a2d38'; g.fillRect(cx - 34, cy - 22, 68, 46);
    g.fillStyle = '#3d4250'; g.fillRect(cx - 26, cy - 34, 52, 30);
    g.fillStyle = '#5a3f6b'; g.fillRect(cx - 20, cy - 28, 40, 20);
    g.fillStyle = '#e5b75e'; g.fillRect(cx - 8, cy - 18, 16, 6);
    g.fillStyle = '#c9a45e'; g.fillRect(cx - 30, cy - 40, 4, 10); g.fillRect(cx - 20, cy - 44, 4, 12); g.fillRect(cx + 16, cy - 44, 4, 12); g.fillRect(cx + 26, cy - 40, 4, 10);
  }
  function drawRuneDais(g, cx, cy, r) {
    g.save();
    g.fillStyle = 'rgba(30,24,40,.5)'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(150,120,200,.55)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r - 6, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(201,164,94,.5)'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, r - 18, 0, TAU); g.stroke();
    g.fillStyle = 'rgba(229,184,105,.6)'; for (let i = 0; i < 6; i++) { const a = i * TAU / 6; g.fillRect(cx + Math.cos(a) * (r - 18) - 2, cy + Math.sin(a) * (r - 18) - 2, 4, 4); }
    g.restore();
  }
  function drawBossRunes(g, cx, cy) {
    g.save(); g.strokeStyle = 'rgba(120,80,170,.5)'; g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, 150, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(229,184,105,.45)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 118, 0, TAU); g.stroke();
    g.beginPath(); for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * TAU / 3; const px = cx + Math.cos(a) * 118, py = cy + Math.sin(a) * 118; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.stroke();
    g.restore();
  }
  function drawPillar(g, cx, cy) {
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(cx, cy + 14, 18, 7, 0, 0, TAU); g.fill();
    g.fillStyle = '#2a2e38'; g.fillRect(cx - 12, cy - 24, 24, 40);
    g.fillStyle = '#3d4350'; g.fillRect(cx - 9, cy - 24, 8, 40);
    g.fillStyle = '#4b5262'; g.fillRect(cx - 15, cy - 30, 30, 8); g.fillRect(cx - 15, cy + 10, 30, 8);
    g.fillStyle = 'rgba(120,180,220,.25)'; g.fillRect(cx - 3, cy - 12, 6, 14);
  }
  function drawBrazier(g, cx, cy) {
    g.fillStyle = '#23262e'; g.fillRect(cx - 10, cy + 6, 20, 6); g.fillRect(cx - 4, cy + 12, 8, 12); g.fillRect(cx - 12, cy + 24, 24, 5);
    g.fillStyle = '#3a3f49'; g.fillRect(cx - 12, cy, 24, 8);
    g.fillStyle = '#4a3a28'; g.fillRect(cx - 8, cy + 2, 16, 4);
  }
  function drawGate(g) {
    const gt = DNG.gate; const x = gt.x0 * TILE, y = gt.y0 * TILE, w = (gt.x1 - gt.x0 + 1) * TILE, h = (gt.y1 - gt.y0 + 1) * TILE;
    g.fillStyle = '#1a1424'; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(140,90,200,.55)';
    for (let i = 0; i < 6; i++) g.fillRect(x + 8 + i * 22, y + 4 + (i % 2) * 10, 4, h - 12 - (i % 2) * 10);
    g.fillStyle = '#8a5ab8'; g.fillRect(x + w / 2 - 22, y + h / 2 - 16, 44, 32);
    g.fillStyle = '#e5b869'; g.fillRect(x + w / 2 - 12, y + h / 2 - 6, 24, 12);
    g.fillStyle = '#2a1a3a'; g.fillRect(x + w / 2 - 4, y + h / 2 - 3, 8, 6);
  }

  // =====================================================================
  // SCENE SETUP
  // =====================================================================
  function resetPlayer() {
    R.p = {
      x: 0, y: 0, r: 9, face: { x: 0, y: 1 }, dir: 'down', flip: false, anim: 0, moving: false,
      atkCd: 0, attack: null, comboStep: -1, comboT: 0, dashCd: 0, dashT: 0, dashDir: { x: 0, y: 1 }, dashSpeed: 0,
      invuln: 0, hurtT: 0, stealthT: 0, stealthReady: false, shield: 0, shieldT: 0,
      buffs: { lifeWheel: 0 }, chargeHit: null, mpT: 0, regenT: 0, autoPotion: false, deadT: 0,
    };
  }
  function makeEnemy(type, tx, ty) {
    const def = GD.ENEMIES[type];
    const e = {
      type, def, name: def.name, sprite: def.sprite, named: def.demon || 0,
      x: tx * TILE, y: ty * TILE, homeX: tx * TILE, homeY: ty * TILE,
      hp: def.hp, maxHp: def.hp, atk: def.atk, r: def.radius, speed: def.speed,
      state: 'idle', t: 0, cd: rand(0.3, 1.2), windup: 0, windupMax: def.windup || 0.4,
      hitFlash: 0, stagger: 0, vx: 0, vy: 0, alive: true, aggro: false,
      defMul: 1, vuln: 0, poison: null, enrageT: 0, atkMul: 1, specialT: rand(2, 4), shielded: false, boss: !!def.boss, lastHitBy: 0,
      wanderA: rand(0, TAU), wanderT: rand(1, 3),
    };
    if (e.named) e.scale = 1;
    return e;
  }
  function spawnDungeon() {
    R.enemies = []; R.projectiles = []; R.effects = []; R.floaters = []; R.remnants = [];
    R.gateOpen = !!save.flags.gateOpen;
    R.layer = buildDngLayer();
    R.mapW = DNG.w * TILE; R.mapH = DNG.h * TILE;
    R.bossRef = null;
    for (const [type, tx, ty] of DNG.spawns) {
      const def = GD.ENEMIES[type];
      if (def.demon && save.codex[def.demon] && save.codex[def.demon].status === 'contracted') continue;
      const e = makeEnemy(type, tx, ty);
      if (type === 'bael') R.bossRef = e;
      R.enemies.push(e);
    }
    R.zone = null; R.lastZone = '';
  }
  function spawnInn() {
    R.enemies = []; R.projectiles = []; R.effects = []; R.floaters = []; R.remnants = []; R.bossRef = null;
    R.layer = buildInnLayer();
    R.mapW = INN.w * TILE; R.mapH = INN.h * TILE;
    R.npcs = INN.npcs.map(n => Object.assign({}, n));
    R.zone = null; R.lastZone = '';
  }

  function setScene(scene, opts) {
    R.scene = scene;
    R.auto = false; updateAutoBtn && updateAutoBtn();
    if (scene === 'inn') {
      spawnInn();
      R.p.x = INN.spawn.x; R.p.y = INN.spawn.y;
      if (opts && opts.x != null) { R.p.x = opts.x; R.p.y = opts.y; }
    } else {
      spawnDungeon();
      R.p.x = DNG.spawn.x; R.p.y = DNG.spawn.y;
      if (opts && opts.x != null) { R.p.x = opts.x; R.p.y = opts.y; }
    }
    R.p.face = { x: 0, y: 1 }; R.p.dir = 'down';
    save.scene = scene; save.px = R.p.x; save.py = R.p.y;
    updateCompanion();
    snapCamera();
  }
  var updateAutoBtn = null;

  function updateCompanion() {
    const lead = save.slots.find(n => n != null);
    if (!lead) { R.companion = null; return; }
    R.companion = { n: lead, x: R.p.x, y: R.p.y + 14, atkCd: 0.6, bob: 0 };
  }

  // =====================================================================
  // INPUT
  // =====================================================================
  function inputVector() {
    let dx = 0, dy = 0;
    const k = R.keys;
    if (k['a'] || k['arrowleft']) dx -= 1;
    if (k['d'] || k['arrowright']) dx += 1;
    if (k['w'] || k['arrowup']) dy -= 1;
    if (k['s'] || k['arrowdown']) dy += 1;
    if (R.joy.active) { dx += R.joy.dx; dy += R.joy.dy; }
    const len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    return { x: dx, y: dy, len: Math.min(1, len) };
  }

  // =====================================================================
  // COMBAT
  // =====================================================================
  function addFloater(x, y, text, color, opts) { R.floaters.push(Object.assign({ x, y, text: String(text), color: color || '#fff', t: 0, life: 0.8, vy: -34, size: 11, bold: false }, opts || {})); }
  function addEffect(e) { e.t = 0; R.effects.push(e); return e; }
  function addProjectile(p) { R.projectiles.push(Object.assign({ r: 5, life: 2.2, t: 0, team: 'enemy' }, p)); }

  function playerHurt(raw) {
    const p = R.p; if (p.invuln > 0 || p.stealthT > 0) return;
    const st = calcStats();
    let dmg = Math.max(1, raw - st.def * 0.5) * st.dmgTaken;
    dmg = Math.round(dmg);
    if (p.shield > 0) {
      const absorbed = Math.min(p.shield, dmg);
      p.shield -= absorbed; dmg -= absorbed;
      addFloater(p.x, p.y - 46, '방벽 ' + Math.round(absorbed), '#9fddd4');
      addEffect({ type: 'shieldHit', x: p.x, y: p.y - 26, t: 0, life: 0.25 });
      if (dmg <= 0) { SFX.hit(); return; }
    }
    if (dmg <= 0) return;
    save.hp = Math.max(0, save.hp - dmg);
    p.hurtT = 0.22; p.invuln = 0.5;
    addFloater(p.x, p.y - 50, '-' + dmg, '#ff8a7a', { bold: true, size: 13 });
    addEffect({ type: 'hit', x: p.x, y: p.y - 26, t: 0, life: 0.25, color: '#ff6a5a' });
    SFX.hurt();
    if (save.hp <= 0) onPlayerDown();
  }
  function onPlayerDown() {
    SFX.contractFail();
    addEffect({ type: 'fade', t: 0, life: 0.9 });
    setTimeout(() => {
      if (R.screen !== 'game') return;
      if (R.scene === 'dungeon') {
        save.hp = Math.floor(calcStats().maxHp * 0.5);
        save.mp = Math.floor(calcStats().maxMp * 0.5);
        goInn(); UI.toast('정신을 잃었다… 재의 여관에서 깨어났다.', 'bad');
      } else {
        save.hp = Math.floor(calcStats().maxHp * 0.3);
      }
      writeSave();
    }, 700);
  }

  function hitEnemy(e, amount, opts) {
    opts = opts || {};
    if (!e.alive) return;
    let dmg = amount;
    if (!opts.ignoreDef) dmg *= e.defMul;
    if (e.vuln > 0) dmg *= 1.25;
    dmg = Math.max(1, Math.round(dmg));
    e.hp -= dmg;
    e.hitFlash = 0.14;
    if (e.state === 'idle') e.aggro = true;
    if (e.named && !e.encountered) encounter(e);
    addFloater(e.x + rand(-8, 8), e.y - e.r * 1.6, dmg + (opts.crit ? '!' : ''), opts.crit ? '#ffd76a' : (opts.color || '#ffffff'), { bold: !!opts.crit, size: opts.crit ? 15 : 12 });
    if (opts.kb) {
      const len = Math.hypot(opts.kb.x, opts.kb.y) || 1;
      e.vx += opts.kb.x / len * opts.kb; e.vy += opts.kb.y / len * opts.kb;
    }
    if (opts.stun) e.stagger = Math.max(e.stagger, opts.stun);
    if (opts.poison) e.poison = { dps: opts.poison.dps, t: opts.poison.t };
    if (opts.defDown) e.defMul = Math.min(e.defMul, 1 - opts.defDown);
    if (opts.vuln) e.vuln = Math.max(e.vuln, opts.vuln);
    if (opts.crit) SFX.crit(); else if (opts.silent !== true) SFX.hit();
    if (e.hp <= 0) killEnemy(e);
  }

  function encounter(e) {
    e.encountered = true;
    const n = e.named;
    save.codex[n] = save.codex[n] || { status: 'seen', firstAt: 0, attempts: 0 };
    if (save.codex[n].status === 'none' || save.codex[n].status === 'seen' || !save.codex[n].status) {
      if (save.codex[n].status !== 'contracted') save.codex[n].status = 'seen';
      const d = GD.DEMONS[n - 1];
      UI.toast('도감 기록 — No.' + n + ' ' + d.ko + ' (목격)', 'gold');
      SFX.encounter();
    }
    e.aggro = true;
  }

  function killEnemy(e) {
    e.alive = false;
    SFX.kill();
    addEffect({ type: 'death', x: e.x, y: e.y - 16, t: 0, life: 0.4, color: e.named ? '#c9a0ff' : '#c9d0da' });
    // rewards
    const g = randi(e.def.gold[0], e.def.gold[1]);
    save.gold += g;
    addFloater(e.x, e.y - 34, '+' + g + 'G', '#e5b869');
    gainExp(e.def.exp);
    save.mp = Math.min(calcStats().maxMp, save.mp + 3);
    // drops
    if (Math.random() < 0.26) { save.items.parchment++; addFloater(e.x + 10, e.y - 26, '찢어진 양피지', '#d9c79c'); toastQuestItem(); }
    else if (Math.random() < 0.2) { save.items.shard++; addFloater(e.x + 10, e.y - 26, '봉인 파편', '#9fc4e8'); }
    if (e.named) {
      const n = e.named;
      encounter(e);
      // leave a "sealed remnant" so player can still attempt a contract
      if (!(save.codex[n] && save.codex[n].status === 'contracted')) {
        R.remnants.push({ n, x: e.x, y: e.y, t: 0, life: 12 });
        UI.toast('봉인 잔영이 남았다 — 12초 안에 계약하면 아직 붙잡을 수 있다', 'gold');
      }
      resolveNamed(n, 'defeat');
    }
    writeSave();
  }

  function gainExp(x) {
    save.exp += x;
    while (save.exp >= expNeed(save.lv)) {
      save.exp -= expNeed(save.lv);
      save.lv++;
      const st = calcStats();
      save.hp = Math.min(st.maxHp, save.hp + Math.round(st.maxHp * 0.45));
      save.mp = st.maxMp;
      addFloater(R.p.x, R.p.y - 60, 'LEVEL UP!', '#ffe6a8', { size: 15, bold: true, life: 1.4 });
      addEffect({ type: 'levelup', x: R.p.x, y: R.p.y - 24, t: 0, life: 0.8 });
      SFX.levelup();
      UI.toast('레벨 업 — Lv.' + save.lv, 'gold');
    }
  }
  function toastQuestItem() { questCheck('item'); }

  // ---------- quests ----------
  function questSet(id, state) { if (save.quests[id]) { save.quests[id].state = state; } }
  function questCheck(kind, payload) {
    // q1 contract
    if (kind === 'contract' && save.quests.q1.state === 'active') { save.quests.q1.prog++; finishIfDone('q1'); }
    if (kind === 'charmContract' && save.quests.h2.state === 'active') { save.quests.h2.prog++; finishIfDone('h2'); }
    if (kind === 'astaroth' && save.quests.q2.state === 'active') { save.quests.q2.prog = 1; finishIfDone('q2'); }
    if (kind === 'bael' && save.quests.q3.state === 'active') { save.quests.q3.prog = 1; finishIfDone('q3'); }
    if (kind === 'item' && save.quests.h1.state === 'active') {
      save.quests.h1.prog = Math.min(3, save.items.parchment);
      finishIfDone('h1');
    }
    // auto complete even if quest accepted later
    if (kind === 'item' && save.quests.h1.state === 'active') { save.quests.h1.prog = Math.min(3, save.items.parchment); finishIfDone('h1'); }
  }
  function finishIfDone(id) {
    const q = save.quests[id]; const def = GD.QUESTS.find(q => q.id === id);
    if (q.state === 'active' && q.prog >= def.count) {
      q.state = 'complete';
      UI.toast('임무 완료 — ' + def.title + ' (보상 수령 가능)', 'gold');
      writeSave();
    }
  }
  function claimQuest(id) {
    const q = save.quests[id]; const def = GD.QUESTS.find(d => d.id === id);
    if (q.state !== 'complete') return false;
    grantReward(def.reward);
    q.state = 'claimed';
    UI.toast('보상 수령 — ' + def.rewardText, 'good');
    SFX.buy();
    writeSave();
    return true;
  }
  function grantReward(rw) {
    if (rw.gold) save.gold += rw.gold;
    if (rw.charm) save.items.charm += rw.charm;
    if (rw.potion) save.items.potion += rw.potion;
    if (rw.manapotion) save.items.manapotion += rw.manapotion;
    if (rw.title && !save.titles.includes(rw.title)) save.titles.push(rw.title);
  }
  function resolveNamed(n, how) {
    if (n === 29) {
      if (!save.flags.astarothResolved) {
        save.flags.astarothResolved = true;
        questCheck('astaroth');
        if (!R.gateOpen) openGate();
      }
    }
    if (n === 1) {
      if (!save.flags.baelResolved) {
        save.flags.baelResolved = true;
        questCheck('bael');
        chapterClear();
      }
    }
    writeSave();
  }
  function openGate() {
    R.gateOpen = true; save.flags.gateOpen = true;
    SFX.gate();
    R.layer = buildDngLayer();
    UI.toast('봉인 문이 열렸다 — 봉인 왕좌로 향하는 길', 'gold');
    addEffect({ type: 'gateOpen', x: 23.5 * TILE, y: 16.5 * TILE, t: 0, life: 1.2 });
    writeSave();
  }
  function chapterClear() {
    if (save.flags.chapterClear) return;
    save.flags.chapterClear = true;
    setTimeout(() => { if (window.UI && UI.showChapterClear) UI.showChapterClear(); }, 600);
    writeSave();
  }

  // ---------- contract ----------
  function contractTarget() {
    const p = R.p; let best = null, bestD = 1e9;
    for (const e of R.enemies) {
      if (!e.alive || !e.named) continue;
      if (save.codex[e.named] && save.codex[e.named].status === 'contracted') continue;
      if (e.hp / e.maxHp > 0.35) continue;
      const d = Math.hypot(e.x - p.x, e.y - p.y);
      if (d < 110 && d < bestD) { best = { kind: 'weakened', e, n: e.named, d }; bestD = d; }
    }
    for (const rm of R.remnants) {
      const d = Math.hypot(rm.x - p.x, rm.y - p.y);
      if (d < 110 && d < bestD) { best = { kind: 'remnant', e: rm, n: rm.n, d }; bestD = d; }
    }
    return best;
  }
  function calcChance(target, useCharm) {
    const n = target.n; const kit = GD.KITS[n];
    const base = kit.contractBase;
    let weak = 0;
    if (target.kind === 'weakened') weak = Math.round((1 - target.e.hp / target.e.maxHp) * 25);
    const charm = useCharm ? 20 : 0;
    const ast = calcStats().contractBonus;
    const total = Math.min(95, base + weak + charm + ast);
    return { base, weak, charm, ast, total };
  }
  function attemptContract(target, useCharm) {
    const n = target.n;
    const kit = GD.KITS[n];
    const ch = calcChance(target, useCharm);
    save.codex[n] = save.codex[n] || { status: 'seen', firstAt: 0, attempts: 0 };
    const cx = save.codex[n];
    cx.attempts = (cx.attempts || 0) + 1;
    if (useCharm) save.items.charm = Math.max(0, (save.items.charm || 0) - 1);
    const ok = Math.random() * 100 < ch.total;
    if (ok) {
      cx.status = 'contracted'; cx.firstAt = Date.now();
      if (!save.roster.includes(n)) save.roster.push(n);
      // auto-equip to an empty slot
      const idx = save.slots.findIndex(s => s == null);
      if (idx >= 0) save.slots[idx] = n;
      // remove from world
      if (target.kind === 'weakened') { target.e.alive = false; target.e.hp = 0; }
      R.remnants = R.remnants.filter(rm => rm !== target.e);
      addEffect({ type: 'contract', x: R.p.x, y: R.p.y - 30, t: 0, life: 1.1, color: kit.id === 'astaroth' ? '#d88bd0' : '#e5b869' });
      SFX.contractSuccess();
      updateCompanion();
      questCheck('contract');
      if (useCharm) questCheck('charmContract');
      resolveNamed(n, 'contract');
      writeSave();
      return { ok: true, ch };
    } else {
      SFX.contractFail();
      if (target.kind === 'weakened') {
        target.e.enrageT = 6; target.e.atkMul = 1.25;
        target.e.hp = Math.min(target.e.maxHp, target.e.hp + target.e.maxHp * 0.08);
      } else {
        R.remnants = R.remnants.filter(rm => rm !== target.e);
      }
      writeSave();
      return { ok: false, ch };
    }
  }

  // =====================================================================
  // SKILLS
  // =====================================================================
  function castSkill(slot) {
    const n = save.slots[slot];
    if (!n) { UI.toast('빈 계약 슬롯이다 — 편성에서 악마를 편성하세요.', ''); return false; }
    const kit = GD.KITS[n];
    const sk = kit.skills[0];
    if (R.skillCd[slot] > 0) return false;
    const st = calcStats();
    if (save.mp < sk.mp) { UI.toast('마력이 부족하다.', 'bad'); return false; }
    save.mp -= sk.mp;
    R.skillCd[slot] = sk.cd;
    executeSkill(n, sk.id, st);
    return true;
  }

  function enemiesInRadius(x, y, r, opts) {
    opts = opts || {};
    const out = [];
    for (const e of R.enemies) {
      if (!e.alive) continue;
      if (Math.hypot(e.x - x, e.y - y) <= r + e.r) out.push(e);
    }
    return out;
  }
  function nearestEnemy(x, y, maxD) {
    let best = null, bd = maxD || 1e9;
    for (const e of R.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }
  function enemyTargetPos() {  // for auto skills: nearest enemy or ahead of facing
    const e = nearestEnemy(R.p.x, R.p.y, 260);
    if (e) return { x: e.x, y: e.y, e };
    return { x: R.p.x + R.p.face.x * 80, y: R.p.y + R.p.face.y * 80, e: null };
  }

  function executeSkill(n, id, st) {
    const p = R.p;
    const f = p.face;
    const ang = Math.atan2(f.y, f.x);
    if (id === 'plagueBreath') {
      SFX.skillPoison();
      addEffect({ type: 'cone', x: p.x, y: p.y - 24, ang, r: 132, half: 0.72, t: 0, life: 0.65, color: '#8fc04a' });
      for (const e of R.enemies) {
        if (!e.alive) continue;
        const dx = e.x - p.x, dy = (e.y - 12) - (p.y - 24); const d = Math.hypot(dx, dy);
        if (d > 132 + e.r) continue;
        const da = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - ang), Math.cos(Math.atan2(dy, dx) - ang)));
        if (da <= 0.72) {
          hitEnemy(e, st.atk * 0.85, { color: '#b8e07a', poison: { dps: st.atk * 0.32, t: 5 }, defDown: 0.25, silent: true });
          e.defMul = 0.75; e.defMulT = 6;
        }
      }
    } else if (id === 'goldHeal') {
      SFX.skillHeal();
      const amt = Math.round(st.maxHp * 0.30 * st.healMul);
      save.hp = Math.min(st.maxHp, save.hp + amt);
      addFloater(p.x, p.y - 58, '+' + amt, '#ffe6a8', { bold: true, size: 14 });
      addEffect({ type: 'ring', x: p.x, y: p.y - 24, r: 54, grow: 26, t: 0, life: 0.8, color: '#ffd98a' });
      addEffect({ type: 'sparkles', x: p.x, y: p.y - 26, t: 0, life: 0.8, color: '#ffd98a' });
    } else if (id === 'nebulaWard') {
      SFX.skillShield();
      p.shield = Math.round(st.maxHp * 0.35); p.shieldT = 7;
      addFloater(p.x, p.y - 58, '성운 방벽', '#9fddd4');
      addEffect({ type: 'bubble', x: 0, y: 0, follow: true, r: 34, t: 0, life: 7, color: '#7fe0d2' });
    } else if (id === 'lifeWheel') {
      SFX.skillWheel();
      p.buffs.lifeWheel = 6;
      addEffect({ type: 'wheel', follow: true, r: 44, t: 0, life: 6, color: '#98d86a' });
    } else if (id === 'pierceCharge') {
      SFX.skillPierce();
      const dir = { x: f.x || (p.flip ? -1 : 1), y: f.y };
      const len = Math.hypot(dir.x, dir.y) || 1; dir.x /= len; dir.y /= len;
      p.dashT = 0.17; p.dashSpeed = 560; p.dashDir = dir; p.invuln = Math.max(p.invuln, 0.24);
      p.chargeHit = new Set();
      addEffect({ type: 'thrust', x: p.x, y: p.y - 24, ang: Math.atan2(dir.y, dir.x), r: 110, t: 0, life: 0.35, color: '#e8f0ff' });
    } else if (id === 'honorDuel') {
      const t = nearestEnemy(p.x, p.y, 190);
      if (!t) return;
      SFX.skillDuel();
      let dmg = st.atk * 2.2;
      if (t.named || t.boss) dmg *= 1.5;
      hitEnemy(t, dmg, { ignoreDef: true, color: '#ffe6a8', kb: { x: t.x - p.x, y: t.y - p.y }, kbAmt: 30 });
      addEffect({ type: 'duelFlash', x: t.x, y: t.y - t.r * 1.4, t: 0, life: 0.35, color: '#fff2c2' });
    } else if (id === 'fateGaze') {
      const t = nearestEnemy(p.x, p.y, 260);
      if (!t) return;
      SFX.skillGaze();
      t.vuln = 6;
      addEffect({ type: 'eyeMark', target: t, t: 0, life: 6, color: '#c79cff' });
      addEffect({ type: 'beam', x1: p.x, y1: p.y - 34, x2: t.x, y2: t.y - t.r * 1.5, t: 0, life: 0.35, color: '#c79cff' });
      addFloater(t.x, t.y - t.r * 1.9, '약점 폭로', '#c79cff');
    } else if (id === 'twilightGrimoire') {
      SFX.skillTwilight();
      const tp = enemyTargetPos();
      const cx = tp.e ? tp.e.x : tp.x, cy = tp.e ? tp.e.y : tp.y - 10;
      addEffect({ type: 'twilight', x: cx, y: cy, r: 118, t: 0, life: 0.9, color: '#b47cd8' });
      for (const e of enemiesInRadius(cx, cy, 118)) {
        hitEnemy(e, st.atk * 1.4, { color: '#d9a9ff', stun: 1.6, silent: true });
      }
    } else if (id === 'threeJudgment') {
      SFX.skillJudgment();
      // schedule 3 strikes: physical / lightning / poison
      scheduleStrike(0.0, 'judgmentPhys', st);
      scheduleStrike(0.24, 'judgmentBolt', st);
      scheduleStrike(0.48, 'judgmentPoison', st);
    } else if (id === 'lordStealth') {
      SFX.skillStealth();
      p.stealthT = 1.8; p.stealthReady = true;
      addEffect({ type: 'smoke', x: p.x, y: p.y - 20, t: 0, life: 0.6, color: '#c9a45e' });
      addFloater(p.x, p.y - 58, '군주의 은신', '#e5b869');
    }
  }

  function scheduleStrike(delay, kind, st) {
    R.pendingStrikes.push({ at: R.t + delay, kind, st });
  }
  function runStrike(kind, st) {
    const p = R.p;
    if (kind === 'judgmentPhys') {
      const t = nearestEnemy(p.x, p.y, 330) || enemyTargetPos().e;
      const spot = t ? { x: t.x, y: t.y } : { x: p.x + p.face.x * 90, y: p.y + p.face.y * 90 };
      addEffect({ type: 'judge', kind: 'phys', x: spot.x, y: spot.y, r: 46, t: 0, life: 0.4, color: '#ffe6a8' });
      for (const e of enemiesInRadius(spot.x, spot.y, 48)) hitEnemy(e, st.atk * 1.35, { color: '#ffe6a8', kb: { x: e.x - spot.x, y: e.y - spot.y }, kbAmt: 26, silent: true });
    } else if (kind === 'judgmentBolt') {
      const t = nearestEnemy(p.x, p.y, 330);
      const spot = t ? { x: t.x, y: t.y } : { x: p.x + rand(-60, 60), y: p.y + rand(-60, 60) };
      addEffect({ type: 'judge', kind: 'bolt', x: spot.x, y: spot.y, r: 56, t: 0, life: 0.45, color: '#bfe6ff' });
      SFX.crit();
      const hits = enemiesInRadius(spot.x, spot.y, 58);
      hits.forEach((e, i) => hitEnemy(e, st.atk * (i === 0 ? 1.4 : 0.8), { color: '#bfe6ff', silent: true }));
      // chain to 2 extra nearby enemies
      let chained = 0;
      for (const e of R.enemies) {
        if (!e.alive || hits.includes(e)) continue;
        if (Math.hypot(e.x - spot.x, e.y - spot.y) < 130) {
          addEffect({ type: 'beam', x1: spot.x, y1: spot.y - 12, x2: e.x, y2: e.y - 14, t: 0, life: 0.25, color: '#bfe6ff' });
          hitEnemy(e, st.atk * 0.6, { color: '#bfe6ff', silent: true });
          if (++chained >= 2) break;
        }
      }
    } else if (kind === 'judgmentPoison') {
      const t = nearestEnemy(p.x, p.y, 330);
      const spot = t ? { x: t.x, y: t.y } : { x: p.x + rand(-60, 60), y: p.y + rand(-60, 60) };
      addEffect({ type: 'judge', kind: 'poison', x: spot.x, y: spot.y, r: 62, t: 0, life: 0.7, color: '#9ad35a' });
      for (const e of enemiesInRadius(spot.x, spot.y, 64)) hitEnemy(e, st.atk * 1.0, { color: '#b8e07a', poison: { dps: st.atk * 0.35, t: 4 }, silent: true });
    }
  }

  // =====================================================================
  // UPDATE
  // =====================================================================
  function update(dt) {
    R.t += dt;
    save.playTime = (save.playTime || 0) + dt;
    const p = R.p;
    const st = calcStats();

    // timers
    if (p.atkCd > 0) p.atkCd -= dt;
    if (p.comboT > 0) { p.comboT -= dt; if (p.comboT <= 0) p.comboStep = -1; }
    if (p.dashCd > 0) p.dashCd -= dt;
    if (p.invuln > 0) p.invuln -= dt;
    if (p.hurtT > 0) p.hurtT -= dt;
    if (p.stealthT > 0) { p.stealthT -= dt; if (p.stealthT <= 0) p.stealthReady = false; }
    if (p.potionCd > 0) p.potionCd -= dt;
    if (p.shieldT > 0) { p.shieldT -= dt; if (p.shieldT <= 0) p.shield = 0; }
    if (p.buffs.lifeWheel > 0) p.buffs.lifeWheel -= dt;
    for (let i = 0; i < 3; i++) if (R.skillCd[i] > 0) R.skillCd[i] -= dt;
    for (const k in R.autoCd) if (R.autoCd[k] > 0) R.autoCd[k] -= dt;

    // passive regen
    if (st.hpRegen > 0 && R.scene === 'dungeon') { p.regenT += dt; if (p.regenT >= 1) { p.regenT -= 1; save.hp = Math.min(st.maxHp, save.hp + st.maxHp * st.hpRegen); } }
    if (p.buffs.lifeWheel > 0) { p.regenT2 = (p.regenT2 || 0) + dt; if (p.regenT2 >= 0.5) { p.regenT2 = 0; save.hp = Math.min(st.maxHp, save.hp + st.maxHp * 0.02); } }
    save.mp = Math.min(st.maxMp, save.mp + st.mpRegen * dt);

    // ---- movement input ----
    let iv = inputVector();
    const inDungeon = R.scene === 'dungeon';
    if (R.auto && inDungeon) {
      // auto-hunt: chase nearest living enemy smoothly
      R.autoT -= dt;
      if (R.autoT <= 0 || !R.autoTarget || !R.autoTarget.alive) {
        R.autoT = 0.15;
        R.autoTarget = nearestEnemy(p.x, p.y, 520);
      }
      const t = R.autoTarget;
      if (t) {
        const dx = t.x - p.x, dy = t.y - p.y; const d = Math.hypot(dx, dy) || 1;
        const reach = 40 + t.r;
        if (d > reach) { iv = { x: dx / d, y: dy / d, len: 1 }; }
        else { iv = { x: 0, y: 0, len: 0 }; p.face = { x: dx / d, y: dy / d }; updateDirFromFace(); }
        if (d <= reach + 6) tryAttack();
        // auto-cast main skills
        for (let i = 0; i < 3; i++) {
          const n = save.slots[i]; if (!n) continue;
          if (R.skillCd[i] <= 0 && save.mp >= GD.KITS[n].skills[0].mp + 4) { castSkill(i); break; }
        }
      }
    }
    // dash in progress
    if (p.dashT > 0) {
      p.dashT -= dt;
      const sp = p.dashSpeed || 420;
      movePlayer(p.dashDir.x * sp * dt, p.dashDir.y * sp * dt);
      if (p.chargeHit) {
        for (const e of R.enemies) {
          if (!e.alive || p.chargeHit.has(e)) continue;
          if (Math.hypot(e.x - p.x, e.y - p.y) < e.r + 26) {
            p.chargeHit.add(e);
            hitEnemy(e, st.atk * 1.8, { color: '#e8f0ff', stun: 0.6, kb: { x: p.dashDir.x, y: p.dashDir.y }, kbAmt: 40 });
          }
        }
      }
    } else {
      const spd = st.spd * (p.buffs.lifeWheel > 0 ? 1.2 : 1) * (p.attack ? 0.55 : 1);
      if (iv.len > 0.12) {
        movePlayer(iv.x * spd * dt, iv.y * spd * dt);
        p.face = { x: iv.x, y: iv.y };
        p.moving = true; p.anim += dt * iv.len;
        updateDirFromFace();
      } else { p.moving = false; }
    }

    // ---- attack progression ----
    if (p.attack) {
      p.attack.t += dt;
      if (!p.attack.hit && p.attack.t >= 0.075) {
        p.attack.hit = true;
        doPlayerHit(p.attack.step);
      }
      if (p.attack.t >= p.attack.dur) p.attack = null;
    }

    // ---- auto skills (each equipped demon's secondary skill) ----
    if (inDungeon) {
      for (const n of save.slots) {
        if (!n) continue;
        const kit = GD.KITS[n]; const sk = kit.skills[1];
        if (!sk) continue;
        if ((R.autoCd[n] || 0) > 0) continue;
        let fire = false;
        const hpR = save.hp / st.maxHp;
        if (sk.id === 'goldHeal') fire = hpR < 0.55;
        else if (sk.id === 'lifeWheel') fire = !!nearestEnemy(p.x, p.y, 260);
        else if (sk.id === 'fateGaze') fire = !!nearestEnemy(p.x, p.y, 260);
        else if (sk.id === 'honorDuel') fire = !!nearestEnemy(p.x, p.y, 190);
        else if (sk.id === 'lordStealth') fire = hpR < 0.45;
        if (fire) { executeSkill(n, sk.id, st); R.autoCd[n] = sk.cd; }
      }
    }

    // ---- companion ----
    updateCompanionEntity(dt, st);

    // ---- enemies ----
    if (inDungeon) {
      updateEnemies(dt, st);
      updateRemnants(dt);
    }

    // ---- projectiles ----
    for (let i = R.projectiles.length - 1; i >= 0; i--) {
      const pr = R.projectiles[i];
      pr.t += dt;
      pr.x += pr.vx * dt; pr.y += pr.vy * dt;
      if (pr.t > pr.life) { R.projectiles.splice(i, 1); continue; }
      if (pr.hostile) {
        if (Math.hypot(pr.x - p.x, pr.y - (p.y - 22)) < pr.r + 14) {
          playerHurt(pr.dmg);
          R.projectiles.splice(i, 1);
        }
      } else {
        for (const e of R.enemies) {
          if (!e.alive) continue;
          if (Math.hypot(pr.x - e.x, pr.y - (e.y - e.r)) < pr.r + e.r) {
            hitEnemy(e, pr.dmg, { color: pr.color, stun: pr.stun || 0 });
            R.projectiles.splice(i, 1);
            break;
          }
        }
      }
    }

    // ---- effects & floaters ----
    for (let i = R.effects.length - 1; i >= 0; i--) { const e = R.effects[i]; e.t += dt; if (e.t >= e.life) R.effects.splice(i, 1); }
    for (let i = R.floaters.length - 1; i >= 0; i--) { const f = R.floaters[i]; f.t += dt; f.y += f.vy * dt; if (f.t >= f.life) R.floaters.splice(i, 1); }

    // ---- interactables ----
    updateInteract();

    // ---- zone / banner ----
    if (inDungeon) {
      const room = roomAt(p.x, p.y);
      if (room && R.lastZone !== room.id) { R.lastZone = room.id; showZoneBanner(room.name); }
    }

    // ---- camera ----
    updateCamera(dt);
    // ---- autosave timer ----
    R.saveT = (R.saveT || 0) + dt;
    if (R.saveT > 5) { R.saveT = 0; save.px = p.x; save.py = p.y; save.scene = R.scene; writeSave(); }
  }

  function updateDirFromFace() {
    const p = R.p;
    if (Math.abs(p.face.x) > Math.abs(p.face.y)) { p.dir = 'side'; p.flip = p.face.x > 0; }
    else { p.dir = p.face.y < 0 ? 'up' : 'down'; }
  }
  function movePlayer(dx, dy) {
    const p = R.p;
    const blocked = R.scene === 'inn' ? innBlocked : dngBlocked;
    if (dx !== 0 && !blocked(p.x + dx, p.y, p.r)) p.x += dx;
    if (dy !== 0 && !blocked(p.x, p.y + dy, p.r)) p.y += dy;
  }
  function tryAttack() {
    const p = R.p;
    if (p.atkCd > 0 || p.attack) return;
    p.comboStep = p.comboT > 0 ? (p.comboStep + 1) % 3 : 0;
    p.comboT = 0.85;
    p.attack = { t: 0, dur: 0.3, hit: false, step: p.comboStep };
    p.atkCd = 0.3;
    SFX.slash();
    const ang = Math.atan2(p.face.y, p.face.x);
    addEffect({ type: 'slash', x: p.x, y: p.y - 24, ang, step: p.comboStep, t: 0, life: 0.22, color: '#f2ead8' });
  }
  function doPlayerHit(step) {
    const p = R.p; const st = calcStats();
    const eqW = save.equip.weapon;
    const ang = Math.atan2(p.face.y, p.face.x);
    const range = step === 2 ? 62 : 54;
    const half = step === 2 ? 1.35 : 1.15;
    let mult = [1.0, 1.05, 1.55][step];
    if (step === 2 && eqW === 'w1') mult *= 1.3;
    let any = false;
    for (const e of R.enemies) {
      if (!e.alive) continue;
      const dx = e.x - p.x, dy = (e.y - 12) - (p.y - 24);
      const d = Math.hypot(dx, dy);
      if (d > range + e.r) continue;
      const da = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - ang), Math.cos(Math.atan2(dy, dx) - ang)));
      if (d > e.r + 14 && da > half) continue;
      any = true;
      let dmg = st.atk * mult;
      let crit = Math.random() * 100 < st.crit;
      if (p.stealthReady) { crit = true; dmg *= 2.5; p.stealthReady = false; p.stealthT = 0; addFloater(p.x, p.y - 62, '암습!', '#ffd76a', { bold: true }); }
      if (crit) { dmg *= st.critDmg; if (eqW === 'w2') dmg += 12; }
      hitEnemy(e, dmg, { crit, silent: false, kb: step === 2 ? { x: dx, y: dy } : null, kbAmt: step === 2 ? 46 : 0 });
    }
    if (step === 2) { if (any) SFX.slashHeavy(); addEffect({ type: 'shock', x: p.x + p.face.x * 30, y: p.y - 20 + p.face.y * 20, r: 40, t: 0, life: 0.25, color: '#f2ead8' }); }
    if (any) { R.hitStop = 0.03; }
  }

  function updateCompanionEntity(dt, st) {
    const c = R.companion; if (!c) return;
    const p = R.p;
    // follow behind player
    const tx = p.x - p.face.x * 28 + Math.sin(R.t * 2.2) * 6;
    const ty = p.y - 8 - p.face.y * 18 + Math.cos(R.t * 2.6) * 4;
    c.x = lerp(c.x, tx, Math.min(1, dt * 5));
    c.y = lerp(c.y, ty, Math.min(1, dt * 5));
    c.atkCd -= dt;
    if (R.scene !== 'dungeon') return;
    if (c.atkCd <= 0) {
      const t = nearestEnemy(p.x, p.y, 230);
      if (t) {
        c.atkCd = 1.5;
        const kit = GD.KITS[c.n];
        const col = { 5: '#9bd35a', 10: '#7fe0d2', 50: '#e8f0ff', 29: '#c79cff', 1: '#bfe6ff' }[c.n] || '#fff';
        const ang = Math.atan2((t.y - 10) - (c.y - 20), t.x - c.x);
        addProjectile({ x: c.x, y: c.y - 20, vx: Math.cos(ang) * 300, vy: Math.sin(ang) * 300, dmg: st.atk * 0.62 * st.compAtk, hostile: false, color: col, r: 7, life: 1.2, kind: 'orb' });
        addEffect({ type: 'muzzle', x: c.x, y: c.y - 20, t: 0, life: 0.2, color: col });
        SFX.slash();
      } else c.atkCd = 0.3;
    }
  }

  function updateEnemies(dt, st) {
    const p = R.p;
    for (const e of R.enemies) {
      if (!e.alive) continue;
      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.stagger > 0) { e.stagger -= dt; e.vx *= 0.85; e.vy *= 0.85; applyEnemyMove(e, dt); continue; }
      if (e.enrageT > 0) { e.enrageT -= dt; if (e.enrageT <= 0) e.atkMul = 1; }
      if (e.poison && e.poison.t > 0) {
        e.poison.t -= dt;
        e.poisonTick = (e.poisonTick || 0) + dt;
        if (e.poisonTick >= 0.5) { e.poisonTick = 0; const d = Math.max(1, Math.round(e.poison.dps * 0.5)); e.hp -= d; addFloater(e.x + rand(-6, 6), e.y - e.r * 1.5, d, '#b8e07a', { size: 10 }); if (e.hp <= 0) { killEnemy(e); continue; } }
      }
      if (e.defMulT > 0) { e.defMulT -= dt; if (e.defMulT <= 0) e.defMul = 1; }
      if (e.vuln > 0) e.vuln -= dt;
      if (e.cd > 0) e.cd -= dt;

      const dx = p.x - e.x, dy = (p.y - 12) - (e.y - 10);
      const d = Math.hypot(dx, dy) || 1;
      const ux = dx / d, uy = dy / d;

      // aggro check
      if (!e.aggro) {
        if (d < e.def.aggro) {
          e.aggro = true;
          if (e.named) encounter(e);
        } else {
          // gentle wander around home
          e.wanderT -= dt;
          if (e.wanderT <= 0) { e.wanderT = rand(1.5, 3.5); e.wanderA = rand(0, TAU); }
          const wx = Math.cos(e.wanderA) * 14, wy = Math.sin(e.wanderA) * 14;
          if (Math.hypot(e.x - e.homeX, e.y - e.homeY) > 70) e.wanderA = Math.atan2(e.homeY - e.y, e.homeX - e.x);
          e.x += wx * dt * 0.5; e.y += wy * dt * 0.5;
          continue;
        }
      }
      // remember target for encounter only when close
      if (d < 300 && e.named && !e.encountered) encounter(e);

      // windup in progress
      if (e.state === 'windup') {
        e.windup -= dt;
        e.vx *= 0.8; e.vy *= 0.8;
        applyEnemyMove(e, dt);
        if (e.windup <= 0) {
          e.state = 'idle';
          doEnemyAttack(e, d, ux, uy, dx, dy);
          e.cd = e.def.atkCd;
        }
        continue;
      }

      // named demon specials
      if (e.named) {
        e.specialT -= dt;
        if (e.specialT <= 0 && e.cd <= 0.4) {
          if (namedSpecial(e, d, ux, uy)) { e.specialT = rand(4.5, 6.5); e.cd = Math.max(e.cd, 1.2); continue; }
        }
      }

      // movement
      const stopDist = e.def.ranged ? e.def.range * 0.62 : e.def.range;
      if (e.def.ranged) {
        if (d < e.def.range * 0.42) { e.x -= ux * e.speed * dt; e.y -= uy * e.speed * dt; }
        else if (d > e.def.range * 0.85) { e.x += ux * e.speed * dt; e.y += uy * e.speed * dt; }
        else { const s = Math.sin(R.t * 0.7 + e.x) * 0.6; e.x += -uy * e.speed * 0.4 * dt * s; e.y += ux * e.speed * 0.4 * dt * s; }
        if (e.cd <= 0 && d <= e.def.range) { e.state = 'windup'; e.windup = e.windupMax; e.windupKind = 'ranged'; }
      } else {
        if (d > stopDist + e.r) { e.x += ux * e.speed * dt; e.y += uy * e.speed * dt; }
        if (d <= e.def.range + e.r + 8 && e.cd <= 0) { e.state = 'windup'; e.windup = e.windupMax; e.windupKind = 'melee'; }
      }
      // separation from other enemies (light)
      for (const o of R.enemies) {
        if (o === e || !o.alive) continue;
        const ox = e.x - o.x, oy = e.y - o.y; const od = Math.hypot(ox, oy);
        if (od > 0.01 && od < e.r + o.r) { e.x += ox / od * 22 * dt; e.y += oy / od * 22 * dt; }
      }
      applyEnemyMove(e, dt);
    }
    // remove fully dead (handled by alive=false)
    R.enemies = R.enemies.filter(e => e.alive || e.named);
  }
  function applyEnemyMove(e, dt) {
    e.x += e.vx * dt; e.y += e.vy * dt;
    e.vx *= Math.pow(0.02, dt); e.vy *= Math.pow(0.02, dt);
    if (!isDngFloor(Math.floor(e.x / TILE), Math.floor(e.y / TILE))) { e.x = e.homeX; e.y = e.homeY; }
  }
  function doEnemyAttack(e, d, ux, uy, dx, dy, kindOverride) {
    const p = R.p;
    const kind = kindOverride || e.windupKind;
    const atk = e.atk * e.atkMul;
    if (e.named && e.windupKind === 'special') { e.windupKind = null; return; }
    if (kind === 'ranged' || e.def.ranged) {
      if (e.named && e.named !== 1) {
        // named ranged: 3-fan or homing-ish orb
        const nAng = e.named === 29 ? 3 : (e.named === 10 ? 2 : 1);
        for (let i = 0; i < nAng; i++) {
          const spread = (i - (nAng - 1) / 2) * 0.26;
          const a = Math.atan2(dy, dx) + spread;
          const col = e.named === 29 ? '#c79cff' : e.named === 10 ? '#7fe0d2' : '#b8e07a';
          addProjectile({ x: e.x, y: e.y - e.r, vx: Math.cos(a) * e.def.projSpeed, vy: Math.sin(a) * e.def.projSpeed, dmg: atk, hostile: true, color: col, r: 7, life: 2.6, kind: 'orb' });
        }
        addEffect({ type: 'muzzle', x: e.x, y: e.y - e.r, t: 0, life: 0.22, color: e.named === 29 ? '#c79cff' : '#7fe0d2' });
        SFX.slash();
      } else if (e.named === 1) {
        // Bael: 3 lightning circles at player + nearby
        for (let i = 0; i < 3; i++) {
          const tx = p.x + (i === 0 ? 0 : rand(-70, 70)), ty = p.y + (i === 0 ? 0 : rand(-70, 70));
          addEffect({ type: 'warnCircle', x: tx, y: ty, r: 44, t: 0, life: 0.75, onEnd: 'baelBolt', dmg: atk * 1.15 });
          R.pendingStrikes.push({ at: R.t + 0.75, kind: 'baelBolt', x: tx, y: ty, dmg: atk * 1.15, st: { atk: atk } });
        }
        SFX.skillJudgment();
      } else {
        addProjectile({ x: e.x, y: e.y - e.r, vx: ux * e.def.projSpeed, vy: uy * e.def.projSpeed, dmg: atk, hostile: true, color: '#8fd8e8', r: 6, life: 2.6, kind: 'orb' });
        addEffect({ type: 'muzzle', x: e.x, y: e.y - e.r, t: 0, life: 0.2, color: '#8fd8e8' });
      }
      return;
    }
    // melee
    if (d <= e.def.range + e.r + 16) {
      playerHurt(atk);
      addEffect({ type: 'slash', x: e.x, y: e.y - e.r, ang: Math.atan2(dy, dx), step: 1, t: 0, life: 0.2, color: '#ff8a7a' });
    } else if (e.named === 50) {
      // Furcas charge thrust (reaches a bit)
      playerHurt(atk);
    }
  }
  function namedSpecial(e, d, ux, uy) {
    const p = R.p; const atk = e.atk * e.atkMul;
    if (e.named === 5) { // Marbas: poison cone
      if (d > 150) return false;
      addEffect({ type: 'cone', x: e.x, y: e.y - e.r, ang: Math.atan2(uy, ux), r: 110, half: 0.7, t: 0, life: 0.6, color: '#8fc04a' });
      const da = Math.abs(Math.atan2(Math.sin(Math.atan2((p.y - 12) - (e.y - e.r), p.x - e.x) - Math.atan2(uy, ux)), Math.cos(Math.atan2((p.y - 12) - (e.y - e.r), p.x - e.x) - Math.atan2(uy, ux))));
      if (d <= 112 && da < 0.7) { playerHurt(atk); }
      e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.02);
      SFX.skillPoison();
      return true;
    }
    if (e.named === 10) { // Buer: shield + shockwave
      e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.04);
      addEffect({ type: 'ring', x: e.x, y: e.y - e.r, r: 40, grow: 70, t: 0, life: 0.6, color: '#7fe0d2' });
      if (d < 120) { playerHurt(atk * 0.8); }
      SFX.skillShield();
      return true;
    }
    if (e.named === 50) { // Furcas: dash thrust
      if (d > 240) return false;
      addEffect({ type: 'thrust', x: e.x, y: e.y - e.r, ang: Math.atan2(uy, ux), r: 150, t: 0, life: 0.35, color: '#e8f0ff' });
      if (d < 150) playerHurt(atk * 1.2);
      SFX.skillPierce();
      return true;
    }
    if (e.named === 29) { // Astaroth: twilight ring (charm) + fan
      addEffect({ type: 'twilight', x: p.x, y: p.y - 16, r: 90, t: 0, life: 0.8, color: '#b47cd8' });
      addEffect({ type: 'warnCircle', x: p.x, y: p.y, r: 84, t: 0, life: 0.6 });
      R.pendingStrikes.push({ at: R.t + 0.62, kind: 'astarothPulse', x: p.x, y: p.y, dmg: atk * 1.1, st: { atk: 0 } });
      SFX.skillTwilight();
      return true;
    }
    if (e.named === 1) { // Bael special: chain explosion + summons
      if (e.hp < e.maxHp * 0.5 && !e.summoned) {
        e.summoned = true;
        for (let i = 0; i < 2; i++) {
          const im = makeEnemy('imp', 18 + i * 8, 12);
          im.aggro = true; im.x = (18 + i * 8) * TILE; im.y = 11.5 * TILE; R.enemies.push(im);
        }
        SFX.bossRoar(); UI.toast('바알이 잔재를 불러냈다!', 'bad');
      }
      addEffect({ type: 'warnCircle', x: p.x, y: p.y, r: 70, t: 0, life: 0.8 });
      addEffect({ type: 'warnCircle', x: e.x + (p.x - e.x) * 0.5, y: e.y + (p.y - e.y) * 0.5, r: 60, t: 0, life: 0.8 });
      R.pendingStrikes.push({ at: R.t + 0.8, kind: 'baelBolt', x: p.x, y: p.y, dmg: atk * 1.0, st: { atk: 0 } });
      R.pendingStrikes.push({ at: R.t + 0.8, kind: 'baelBolt', x: e.x + (p.x - e.x) * 0.5, y: e.y + (p.y - e.y) * 0.5, dmg: atk * 0.9, st: { atk: 0 } });
      SFX.bossRoar();
      return true;
    }
    return false;
  }

  function updateRemnants(dt) {
    for (let i = R.remnants.length - 1; i >= 0; i--) {
      const rm = R.remnants[i]; rm.t += dt;
      if (rm.t >= rm.life) R.remnants.splice(i, 1);
    }
  }

  function tickPending(extra) {
    // handle enemy pending strikes that need x/y/dmg (they were pushed with kind baelBolt etc.)
    for (let i = R.pendingStrikes.length - 1; i >= 0; i--) {
      const s = R.pendingStrikes[i];
      if (R.t < s.at) continue;
      if (s.kind === 'baelBolt') {
        R.pendingStrikes.splice(i, 1);
        addEffect({ type: 'judge', kind: 'bolt', x: s.x, y: s.y, r: 50, t: 0, life: 0.45, color: '#bfe6ff' });
        if (Math.hypot(R.p.x - s.x, R.p.y - s.y) < 52) playerHurt(s.dmg);
        SFX.crit();
      } else if (s.kind === 'astarothPulse') {
        R.pendingStrikes.splice(i, 1);
        if (Math.hypot(R.p.x - s.x, R.p.y - s.y) < 92) playerHurt(s.dmg);
      } else {
        R.pendingStrikes.splice(i, 1);
        runStrike(s.kind, s.st);
      }
    }
  }

  // =====================================================================
  // INTERACTION
  // =====================================================================
  function updateInteract() {
    const p = R.p; let best = null;
    if (R.scene === 'inn') {
      for (const n of R.npcs) {
        const d = Math.hypot(n.x - p.x, (n.y - 10) - p.y);
        if (d < 62) best = { id: 'npc:' + n.id, label: '대화', sub: n.name, action: () => UI.openNpcDialog(n.id) };
      }
      const da = Math.hypot(INN.altar.x - p.x, INN.altar.y - p.y);
      if (da < INN.altar.r && !best) best = { id: 'altar', label: '봉인 제단', sub: '봉인 던전 1층으로 내려간다', action: () => UI.confirm('봉인 제단', '봉인 던전 1층으로 내려가시겠습니까?', () => goDungeon()) };
    } else {
      const de = Math.hypot(DNG.exit.x - p.x, DNG.exit.y - p.y);
      if (de < DNG.exit.r) best = { id: 'exit', label: '재의 여관으로', sub: '계단을 올라간다', action: () => goInn() };
      const ct = contractTarget();
      if (ct) {
        const ch = calcChance(ct, false);
        best = { id: 'contract', label: '계약 시도 (' + ch.total + '%)', sub: (ct.kind === 'remnant' ? '봉인 잔영' : 'No.' + ct.n + ' ' + GD.DEMONS[ct.n - 1].ko) + ' — ' + (ct.kind === 'remnant' ? '남은 시간 ' + Math.ceil(ct.e.life - ct.e.t) + '초' : '체력 ' + Math.round(ct.e.hp / ct.e.maxHp * 100) + '%'), action: () => UI.openContractDialog(ct) };
      }
      // gate hint
      if (!best && !R.gateOpen && save.flags.astarothResolved === false) {
        const gx = 23.5 * TILE, gy = 18.2 * TILE;
        if (Math.hypot(gx - p.x, gy - p.y) < 70) best = { id: 'gateSealed', label: '봉인된 문', sub: '공작 아스타로트를 계약하거나 제압해야 열린다', action: () => UI.toast('봉인이 닫혀 있다 — 봉인 감옥의 공작 아스타로트를 계약하거나 제압하라.', '') };
      }
    }
    R.interact = best;
    if (window.UI && UI.updateContextButton) UI.updateContextButton(best);
  }

  function showZoneBanner(name) {
    if (window.UI && UI.banner) UI.banner(name, 'SEALED DUNGEON · FLOOR 1');
  }

  // =====================================================================
  // SCENE TRANSITIONS
  // =====================================================================
  function goDungeon() {
    SFX.gate();
    setScene('dungeon');
    save.scene = 'dungeon'; save.px = R.p.x; save.py = R.p.y;
    if (window.UI) { UI.closeModal(true); UI.toast('봉인 던전 1층 — 잿빛 회랑', ''); }
    writeSave();
  }
  function goInn() {
    SFX.gate();
    setScene('inn', { x: INN.altar.x - 40, y: INN.altar.y + 72 });
    save.scene = 'inn'; save.px = R.p.x; save.py = R.p.y;
    writeSave();
  }

  // =====================================================================
  // CAMERA
  // =====================================================================
  function camTarget() {
    let tx = R.p.x - R.LW / 2, ty = R.p.y - R.LH / 2;
    if (R.mapW <= R.LW) tx = -(R.LW - R.mapW) / 2; else tx = clamp(tx, 0, R.mapW - R.LW);
    if (R.mapH <= R.LH) ty = -(R.LH - R.mapH) / 2; else ty = clamp(ty, 0, R.mapH - R.LH);
    return { x: tx, y: ty };
  }
  function snapCamera() { const t = camTarget(); R.cam.x = t.x; R.cam.y = t.y; }
  function updateCamera(dt) {
    const t = camTarget();
    R.cam.x = lerp(R.cam.x, t.x, Math.min(1, dt * 8));
    R.cam.y = lerp(R.cam.y, t.y, Math.min(1, dt * 8));
  }

  // =====================================================================
  // RENDER
  // =====================================================================
  function render() {
    const ctx = R.ctx; if (!ctx) return;
    const LW = R.LW, LH = R.LH;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#07090c'; ctx.fillRect(0, 0, LW, LH);
    const cam = R.cam;
    ctx.save();
    ctx.translate(-Math.round(cam.x), -Math.round(cam.y));
    // layer
    if (R.layer) ctx.drawImage(R.layer, 0, 0);
    // dynamic scenery lights
    drawSceneDynamic(ctx);
    // draw order list
    const drawables = [];
    if (R.scene === 'inn') {
      for (const n of R.npcs) drawables.push({ y: n.y, kind: 'npc', o: n });
    } else {
      for (const e of R.enemies) if (e.alive) drawables.push({ y: e.y, kind: 'enemy', o: e });
      for (const rm of R.remnants) drawables.push({ y: rm.y, kind: 'remnant', o: rm });
    }
    if (R.companion) drawables.push({ y: R.companion.y, kind: 'comp', o: R.companion });
    drawables.push({ y: R.p.y, kind: 'player', o: R.p });
    drawables.sort((a, b) => a.y - b.y);
    for (const d of drawables) {
      if (d.kind === 'npc') drawNpc(ctx, d.o);
      else if (d.kind === 'enemy') drawEnemy(ctx, d.o);
      else if (d.kind === 'remnant') drawRemnant(ctx, d.o);
      else if (d.kind === 'comp') drawCompanion(ctx, d.o);
      else drawPlayer(ctx, d.o);
    }
    // projectiles
    for (const pr of R.projectiles) drawProjectile(ctx, pr);
    // effects
    for (const e of R.effects) drawEffect(ctx, e);
    // floaters
    for (const f of R.floaters) drawFloater(ctx, f);
    ctx.restore();
    // screen-space: interact ring for contract targets etc handled in world
    // boss bar
    drawBossBar(ctx);
    // stealth/hurt overlays
    if (R.p.hurtT > 0) { ctx.fillStyle = 'rgba(180,30,30,' + (0.18 * (R.p.hurtT / 0.22)) + ')'; ctx.fillRect(0, 0, LW, LH); }
    for (const e of R.effects) if (e.type === 'fade') { ctx.fillStyle = 'rgba(0,0,0,' + Math.min(1, e.t / e.life) + ')'; ctx.fillRect(0, 0, LW, LH); }
    if (R.scene === 'dungeon') {
      // subtle dark veil for dungeon mood
      ctx.fillStyle = 'rgba(6,8,14,0.22)'; ctx.fillRect(0, 0, LW, LH);
    }
  }

  function drawSceneDynamic(ctx) {
    const t = R.t;
    if (R.scene === 'inn') {
      // fireplace / forge / lanterns warm glow
      const flick = 0.85 + Math.sin(t * 9) * 0.08 + Math.sin(t * 13.7) * 0.05;
      glow(ctx, 1.9 * TILE, 9.6 * TILE, 120, 'rgba(255,150,60,0.22)', flick);
      // fire pixels
      for (let i = 0; i < 5; i++) {
        const fx = 1.5 * TILE + (i - 2) * 5, fy = 9.7 * TILE + Math.sin(t * 8 + i) * 3;
        ctx.fillStyle = i % 2 ? '#ffcf6a' : '#f0933e'; ctx.fillRect(fx, fy - (8 + Math.sin(t * 11 + i * 2) * 4), 4, 10);
      }
      glow(ctx, 3 * TILE, 16 * TILE, 100, 'rgba(255,120,40,0.20)', flick);
      [[3.2, 3.6], [9.4, 3.4], [19.6, 3.4], [15.2, 8.5], [12.5, 8.6], [22.5, 12.4], [4.2, 12.6]].forEach(([lx, ly], i) => {
        glow(ctx, lx * TILE, ly * TILE, 74 + Math.sin(t * 5 + i) * 5, 'rgba(255,200,110,0.22)', 0.9 + Math.sin(t * 7 + i * 1.3) * 0.08);
      });
      // glyph altar pulse
      const pulse = 0.55 + Math.sin(t * 2.2) * 0.25;
      glow(ctx, INN.altar.x, INN.altar.y, 84, 'rgba(150,100,220,0.30)', pulse);
      ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(t * 3) * 0.25;
      ctx.strokeStyle = '#c9a2ff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(INN.altar.x, INN.altar.y, INN.altar.r - 8 + Math.sin(t * 2) * 2, 0, TAU); ctx.stroke(); ctx.restore();
    } else {
      // braziers flames
      const br = [[21.5, 60.5], [30.5, 60.5], [21.5, 51.0], [30.5, 51.0], [21.5, 38.0], [30.5, 38.0], [21.5, 30.5], [30.5, 30.5], [12.5, 14.5], [32.5, 14.5], [12.5, 3.5], [32.5, 3.5]];
      br.forEach(([bx, by], i) => {
        const x = bx * TILE, y = by * TILE;
        const fl = 0.85 + Math.sin(t * 10 + i) * 0.12;
        glow(ctx, x, y - 4, 110, 'rgba(255,160,70,0.20)', fl);
        for (let k = 0; k < 3; k++) { ctx.fillStyle = k === 1 ? '#ffe08a' : '#f09a45'; ctx.fillRect(x - 4 + k * 3, y - 4 - (8 + Math.sin(t * 12 + i + k) * 4), 4, 9); }
      });
      // gate seal glow
      if (!R.gateOpen) {
        glow(ctx, 23.5 * TILE, 16.5 * TILE, 90, 'rgba(150,90,220,0.28)', 0.6 + Math.sin(t * 3) * 0.25);
      }
    }
    // ambient dark veil inside world
    // draw exit arrow / altar sparkles
  }
  function glow(ctx, x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  }

  function shadowEllipse(ctx, x, y, rx, ry, a) {
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,' + (a == null ? 0.38 : a) + ')';
    ctx.beginPath(); ctx.ellipse(x, y - 2, rx, ry, 0, 0, TAU); ctx.fill(); ctx.restore();
  }

  function drawPlayer(ctx, p) {
    const st = calcStats();
    const bob = p.moving ? Math.sin(p.anim * 12) * 1.6 : Math.sin(R.t * 2.4) * 0.6;
    const name = p.dir === 'up' ? 'player_up' : (p.dir === 'side' ? 'player_side' : 'player_down');
    const flip = p.dir === 'side' ? p.flip : false;
    shadowEllipse(ctx, p.x, p.y, 16, 6, 0.42);
    // shield bubble behind
    if (p.shield > 0) {
      ctx.save(); ctx.globalAlpha = 0.35 + Math.sin(R.t * 6) * 0.1;
      const g = ctx.createRadialGradient(p.x, p.y - 26, 6, p.x, p.y - 26, 38);
      g.addColorStop(0, 'rgba(120,230,215,0.05)'); g.addColorStop(0.8, 'rgba(120,230,215,0.30)'); g.addColorStop(1, 'rgba(160,255,240,0.10)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y - 26, 38, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(150,240,225,0.65)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y - 26, 36, 0, TAU); ctx.stroke();
      ctx.restore();
    }
    // life wheel (rotating green glyphs)
    if (p.buffs.lifeWheel > 0) {
      ctx.save(); ctx.strokeStyle = 'rgba(150,230,110,0.75)'; ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const a = R.t * 2.2 + i * TAU / 5;
        const gx = p.x + Math.cos(a) * 38, gy = p.y - 22 + Math.sin(a) * 14;
        ctx.beginPath(); ctx.arc(gx, gy, 6, 0, TAU); ctx.stroke();
        ctx.fillStyle = 'rgba(180,240,130,.5)'; ctx.fill();
      }
      ctx.restore();
    }
    const alpha = p.stealthT > 0 ? 0.45 : 1;
    let ox = 0, oy = 0;
    if (p.attack) { const k = Math.sin(Math.min(1, p.attack.t / 0.12) * Math.PI * 0.5); ox = p.face.x * 5 * k; oy = p.face.y * 4 * k; }
    SPR.draw(ctx, name, p.x + ox, p.y + oy, { flip, bob, alpha, flash: p.hurtT > 0 ? p.hurtT / 0.22 * 0.6 : 0 });
    if (p.stealthT > 0) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#e5b869'; for (let i = 0; i < 4; i++) ctx.fillRect(p.x - 14 + i * 8 + Math.sin(R.t * 5 + i) * 3, p.y - 20 - i * 14 + Math.cos(R.t * 4 + i) * 4, 4, 4); ctx.restore(); }
  }

  function drawNpc(ctx, n) {
    const bob = Math.sin(R.t * 2 + n.x * 0.01) * 1.0;
    shadowEllipse(ctx, n.x, n.y, 16, 6, 0.36);
    SPR.draw(ctx, n.sprite, n.x, n.y, { bob });
    // name plate
    ctx.save(); ctx.font = '10px "Gowun Batang", serif'; ctx.textAlign = 'center';
    const w = ctx.measureText(n.name).width + 12;
    ctx.fillStyle = 'rgba(10,12,16,0.72)'; ctx.fillRect(n.x - w / 2, n.y - SPR.h[n.sprite] - 22, w, 15);
    ctx.fillStyle = '#e5b869'; ctx.fillText(n.name, n.x, n.y - SPR.h[n.sprite] - 11);
    // talk hint
    if (R.interact && R.interact.id === 'npc:' + n.id) {
      ctx.fillStyle = '#ffe6a8'; ctx.font = '11px serif'; ctx.fillText('✦', n.x, n.y - SPR.h[n.sprite] - 28);
    }
    ctx.restore();
  }

  function drawEnemy(ctx, e) {
    const h = SPR.h[e.sprite] || 40;
    shadowEllipse(ctx, e.x, e.y, e.r * 0.95, e.r * 0.36, 0.4);
    const bob = e.named || e.boss ? Math.sin(R.t * 2 + e.x * 0.02) * 2 : (Math.sin(R.t * 6 + e.x) * 0.6);
    const flash = e.hitFlash > 0 ? e.hitFlash / 0.14 * 0.75 : 0;
    const aggro = e.aggro;
    // windup telegraph
    if (e.state === 'windup') {
      ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(R.t * 30) * 0.2;
      ctx.strokeStyle = '#ff7a5a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.x, e.y - 4, e.r + 10, 0, TAU); ctx.stroke(); ctx.restore();
    }
    SPR.draw(ctx, e.sprite, e.x, e.y, { bob, flash, alpha: e.stagger > 0 ? 0.9 : 1 });
    // name & hp bar
    ctx.save();
    ctx.textAlign = 'center';
    if (e.named) {
      ctx.font = '10px "Gowun Batang", serif';
      const label = e.name + (e.hp / e.maxHp <= 0.35 ? ' — 계약 가능' : '');
      const w = Math.max(46, ctx.measureText(label).width + 10);
      ctx.fillStyle = 'rgba(10,12,16,0.72)'; ctx.fillRect(e.x - w / 2, e.y - h - 22, w, 14);
      ctx.fillStyle = e.hp / e.maxHp <= 0.35 ? '#ffe6a8' : '#e5b869';
      ctx.fillText(label, e.x, e.y - h - 11);
    }
    if (aggro || e.hp < e.maxHp) {
      const bw = e.named ? Math.max(50, e.r * 2.2) : 28;
      const by = e.y - h - (e.named ? 8 : 10);
      ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(e.x - bw / 2, by, bw, 4);
      ctx.fillStyle = e.named ? '#c98aff' : '#d0554b'; ctx.fillRect(e.x - bw / 2 + 1, by + 1, (bw - 2) * clamp(e.hp / e.maxHp, 0, 1), 2);
      if (e.vuln > 0) { ctx.fillStyle = '#c79cff'; ctx.font = '9px serif'; ctx.fillText('약점', e.x + bw / 2 + 10, by + 5); }
    }
    ctx.restore();
  }

  function drawCompanion(ctx, c) {
    const kit = GD.KITS[c.n]; if (!kit) return;
    const bob = Math.sin(R.t * 3.2) * 2 + 4;
    const sc = 0.62;
    shadowEllipse(ctx, c.x, c.y, 12, 4, 0.3);
    SPR.draw(ctx, kit.sprite, c.x, c.y, { scale: sc, bob, flip: R.p.flip });
    ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#e5b869';
    for (let i = 0; i < 3; i++) ctx.fillRect(c.x - 8 + i * 7, c.y + 4 + Math.sin(R.t * 4 + i) * 2, 2, 2);
    ctx.restore();
  }

  function drawRemnant(ctx, rm) {
    const name = GD.KITS[rm.n].sprite;
    const k = 1 - rm.t / rm.life;
    const bob = Math.sin(R.t * 4) * 3;
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.35 * k;
    glow(ctx, rm.x, rm.y - 20, 46, 'rgba(160,110,220,0.35)', 0.5 + Math.sin(R.t * 5) * 0.2);
    ctx.restore();
    SPR.draw(ctx, name, rm.x, rm.y, { scale: 0.7, bob, alpha: 0.55 });
    ctx.save(); ctx.globalAlpha = 0.8;
    ctx.strokeStyle = '#c9a2ff'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.arc(rm.x, rm.y - 2, 24 + Math.sin(R.t * 4) * 2, 0, TAU); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.textAlign = 'center'; ctx.font = '10px "Gowun Batang", serif';
    ctx.fillStyle = 'rgba(10,12,16,.75)'; ctx.fillRect(rm.x - 44, rm.y - 70, 88, 14);
    ctx.fillStyle = '#d9b8ff'; ctx.fillText('봉인 잔영 ' + Math.ceil(rm.life - rm.t) + '초', rm.x, rm.y - 59);
    ctx.restore();
  }

  function drawProjectile(ctx, pr) {
    ctx.save();
    glow(ctx, pr.x, pr.y, pr.r * 2.6, pr.color || '#fff', 0.5);
    ctx.fillStyle = pr.color || '#fff';
    ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.r, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(pr.x - 1, pr.y - 1, pr.r * 0.4, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawFloater(ctx, f) {
    const a = 1 - f.t / f.life;
    ctx.save(); ctx.globalAlpha = clamp(a * 1.2, 0, 1);
    ctx.font = (f.bold ? 'bold ' : '') + f.size + 'px "Gowun Batang", serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(0,0,0,.8)';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y);
    ctx.restore();
  }

  // ---- effects ----
  function drawEffect(ctx, e) {
    const p = R.p;
    const k = e.t / e.life;
    ctx.save();
    if (e.type === 'slash') {
      const a = 1 - k; ctx.globalAlpha = a;
      ctx.translate(e.x, e.y); ctx.rotate(e.ang);
      const r = e.step === 2 ? 50 : 42;
      ctx.strokeStyle = e.color; ctx.lineWidth = e.step === 2 ? 5 : 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, r, -1.15 + k * 0.5, 1.15 + k * 0.2); ctx.stroke();
      if (e.step === 2) { ctx.strokeStyle = 'rgba(255,230,170,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r - 7, -0.9, 0.9); ctx.stroke(); }
    } else if (e.type === 'shock') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = e.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.5 + k * 0.7), 0, TAU); ctx.stroke();
    } else if (e.type === 'cone') {
      ctx.globalAlpha = (1 - k) * 0.55; ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.arc(e.x, e.y, e.r * (0.6 + k * 0.5), e.ang - e.half, e.ang + e.half); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = (1 - k) * 0.8; ctx.strokeStyle = e.color; ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) { const a = e.ang + (hash2(i, Math.floor(R.t * 3)) - .5) * e.half * 1.6; const rr = e.r * (0.3 + hash2(i + 3, Math.floor(R.t * 3)) * 0.7); ctx.beginPath(); ctx.arc(e.x + Math.cos(a) * rr, e.y + Math.sin(a) * rr, 3 + hash2(i, 7) * 4, 0, TAU); ctx.stroke(); }
    } else if (e.type === 'ring') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = e.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r + e.grow * k, 0, TAU); ctx.stroke();
    } else if (e.type === 'sparkles') {
      ctx.globalAlpha = 1 - k; ctx.fillStyle = e.color;
      for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + R.t; const rr = 14 + k * 46; ctx.fillRect(e.x + Math.cos(a) * rr - 1, e.y + Math.sin(a) * rr - 1 - k * 20, 3, 3); }
    } else if (e.type === 'bubble') {
      const x = p.x, y = p.y - 26;
      ctx.globalAlpha = 0.55 + Math.sin(R.t * 6) * 0.12; ctx.strokeStyle = e.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, 36, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 0.28; const g = ctx.createRadialGradient(x, y, 4, x, y, 36); g.addColorStop(0, 'rgba(120,230,215,0.02)'); g.addColorStop(1, e.color); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 36, 0, TAU); ctx.fill();
    } else if (e.type === 'wheel') {
      ctx.globalAlpha = 0.8; ctx.strokeStyle = e.color; ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) { const a = R.t * 2.2 + i * TAU / 5; ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * 38, p.y - 22 + Math.sin(a) * 14, 5, 0, TAU); ctx.stroke(); }
    } else if (e.type === 'thrust') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = e.color; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.translate(e.x, e.y); ctx.rotate(e.ang);
      const len = e.r * Math.min(1, k * 2.2 + 0.2);
      ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(len, 0); ctx.stroke();
      ctx.globalAlpha = (1 - k) * 0.6; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(len, -6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, 6); ctx.lineTo(len, 6); ctx.stroke();
    } else if (e.type === 'duelFlash') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = e.color; ctx.lineWidth = 3;
      ctx.translate(e.x, e.y);
      ctx.beginPath(); ctx.moveTo(-18 - k * 14, 0); ctx.lineTo(18 + k * 14, 0); ctx.moveTo(0, -18 - k * 14); ctx.lineTo(0, 18 + k * 14); ctx.stroke();
    } else if (e.type === 'eyeMark') {
      const t = e.target; if (!t.alive) return;
      ctx.globalAlpha = 0.85; ctx.strokeStyle = e.color; ctx.lineWidth = 2;
      const x = t.x, y = t.y - SPR.h[t.sprite] - 30 + Math.sin(R.t * 3) * 2;
      ctx.beginPath(); ctx.ellipse(x, y, 12, 7, 0, 0, TAU); ctx.stroke();
      ctx.fillStyle = e.color; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, TAU); ctx.fill();
    } else if (e.type === 'beam') {
      ctx.globalAlpha = (1 - k) * 0.9; ctx.strokeStyle = e.color; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(e.x1, e.y1); ctx.lineTo(e.x2, e.y2); ctx.stroke();
    } else if (e.type === 'twilight') {
      ctx.globalAlpha = (1 - k) * 0.75;
      ctx.strokeStyle = e.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.4 + k * 0.65), 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(150,90,200,0.22)'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.4 + k * 0.65), 0, TAU); ctx.fill();
      ctx.fillStyle = e.color;
      for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + R.t * 1.6; const rr = e.r * 0.55 * (0.5 + k); const bx = e.x + Math.cos(a) * rr, by = e.y + Math.sin(a) * rr * 0.6; ctx.fillRect(bx - 3, by - 1, 6, 2); ctx.fillRect(bx - 1, by - 3, 2, 6); }
    } else if (e.type === 'judge') {
      ctx.globalAlpha = 1 - k;
      if (e.kind === 'phys') { ctx.strokeStyle = e.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.6 + k * 0.5), 0, TAU); ctx.stroke(); ctx.fillStyle = e.color; ctx.fillRect(e.x - 3, e.y - 26, 6, 52); }
      else if (e.kind === 'bolt') { ctx.strokeStyle = e.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(e.x + 14, e.y - 60); ctx.lineTo(e.x - 4, e.y - 26); ctx.lineTo(e.x + 8, e.y - 24); ctx.lineTo(e.x - 10, e.y); ctx.stroke(); ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.5 + k * 0.5), 0, TAU); ctx.stroke(); }
      else { ctx.fillStyle = e.color; ctx.globalAlpha = (1 - k) * 0.5; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.5 + k * 0.5), 0, TAU); ctx.fill(); ctx.globalAlpha = 1 - k; for (let i = 0; i < 5; i++) { const a = i * 1.3 + R.t * 3; ctx.fillRect(e.x + Math.cos(a) * e.r * 0.5 * k, e.y + Math.sin(a) * e.r * 0.5 * k - 20 * k, 4, 4); } }
    } else if (e.type === 'warnCircle') {
      ctx.globalAlpha = 0.45 + Math.sin(R.t * 24) * 0.2; ctx.strokeStyle = '#ff9a5a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 0.16; ctx.fillStyle = '#ff7a3a'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * Math.min(1, k), 0, TAU); ctx.fill();
    } else if (e.type === 'muzzle') {
      ctx.globalAlpha = 1 - k; ctx.fillStyle = e.color; ctx.beginPath(); ctx.arc(e.x, e.y, 6 + k * 8, 0, TAU); ctx.fill();
    } else if (e.type === 'smoke') {
      ctx.globalAlpha = (1 - k) * 0.6; ctx.fillStyle = e.color;
      for (let i = 0; i < 6; i++) { const a = i * 1.1; ctx.beginPath(); ctx.arc(e.x + Math.cos(a) * 16 * k, e.y - 10 - k * 24 + Math.sin(a) * 8, 6 * (1 - k * 0.5), 0, TAU); ctx.fill(); }
    } else if (e.type === 'death') {
      ctx.globalAlpha = 1 - k; ctx.fillStyle = e.color;
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; const rr = 8 + k * 26; ctx.fillRect(e.x + Math.cos(a) * rr - 2, e.y + Math.sin(a) * rr - 2, 4, 4); }
    } else if (e.type === 'levelup') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffe6a8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(e.x, e.y, 20 + k * 50, 0, TAU); ctx.stroke();
    } else if (e.type === 'contract') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = e.color; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(e.x, e.y, 20 + k * 80, 0, TAU); ctx.stroke();
      ctx.globalAlpha = (1 - k) * 0.8; ctx.strokeStyle = '#ffe6a8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(e.x, e.y, 10 + k * 44, 0, TAU); ctx.stroke();
    } else if (e.type === 'hit') {
      ctx.globalAlpha = 1 - k; ctx.fillStyle = e.color;
      for (let i = 0; i < 5; i++) { const a = i * 1.26 + e.x; const rr = 6 + k * 18; ctx.fillRect(e.x + Math.cos(a) * rr - 2, e.y + Math.sin(a) * rr - 2, 3, 3); }
    } else if (e.type === 'shieldHit') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#9fddd4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(R.p.x, R.p.y - 26, 36, 0, TAU); ctx.stroke();
    } else if (e.type === 'gateOpen') {
      ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#c9a2ff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(e.x, e.y, 30 + k * 120, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  function drawBossBar(ctx) {
    const b = R.bossRef;
    if (!b || !b.alive || !b.aggro) return;
    const W = Math.min(280, R.LW - 60), x = (R.LW - W) / 2, y = 104;
    ctx.save();
    ctx.fillStyle = 'rgba(10,12,16,.78)'; ctx.fillRect(x - 4, y - 16, W + 8, 32);
    ctx.strokeStyle = '#6b4a1c'; ctx.lineWidth = 1; ctx.strokeRect(x - 4, y - 16, W + 8, 32);
    ctx.fillStyle = '#e5b869'; ctx.font = '11px "Gowun Batang", serif'; ctx.textAlign = 'left';
    ctx.fillText('No.1 바알 — 제1의 왕', x, y - 4);
    ctx.fillStyle = '#1a1622'; ctx.fillRect(x, y + 2, W, 8);
    ctx.fillStyle = '#c95a5a'; ctx.fillRect(x + 1, y + 3, (W - 2) * clamp(b.hp / b.maxHp, 0, 1), 6);
    ctx.restore();
  }

  // =====================================================================
  // GAME LOOP
  // =====================================================================
  function resize() {
    const c = R.canvas; if (!c) return;
    const rect = c.getBoundingClientRect();
    const cw = Math.max(1, rect.width), ch = Math.max(1, rect.height);
    R.LH = 844;
    R.LW = Math.round(844 * cw / ch);
    c.width = R.LW; c.height = R.LH;
    R.ctx = c.getContext('2d');
    R.ctx.imageSmoothingEnabled = false;
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (R.screen !== 'game') return;
    if (!R.last) R.last = ts;
    let dt = (ts - R.last) / 1000; R.last = ts;
    if (dt > 0.05) dt = 0.05;
    const blocking = window.UI && UI.isBlocking && UI.isBlocking();
    if (!blocking) { update(dt); tickPending(); }
    render();
    if (window.UI && UI.updateHud) UI.updateHud();
  }

  // =====================================================================
  // PUBLIC API
  // =====================================================================
  const E = {
    R, get save() { return save; },
    newSave, loadSave, writeSave, clearSave, hasSave,
    calcStats, expNeed, hasKit, equipped,
    setup(canvas) {
      R.canvas = canvas;
      resize();
      window.addEventListener('resize', () => { resize(); });
      requestAnimationFrame(loop);
    },
    resize,
    startNew() {
      clearSave();
      save = newSave();
      resetPlayer();
      R.screen = 'game'; R.scene = 'inn';
      setScene('inn');
      writeSave();
    },
    continueGame() {
      if (!loadSave()) return this.startNew();
      resetPlayer();
      R.screen = 'game';
      if (save.scene === 'dungeon') { setScene('dungeon'); if (save.px) { R.p.x = save.px; R.p.y = save.py; } }
      else setScene('inn', save.px ? { x: save.px, y: save.py } : null);
      writeSave();
    },
    enterGameFromSave() { this.continueGame(); },
    goDungeon, goInn,
    setAuto(v) { R.auto = !!v; R.autoTarget = null; },
    tryAttack, castSkill, playerHurt,
    dash() {
      const p = R.p; if (p.dashCd > 0 || p.dashT > 0) return;
      const iv = inputVector();
      let dx = iv.len > 0.15 ? iv.x : p.face.x, dy = iv.len > 0.15 ? iv.y : p.face.y;
      if (dx === 0 && dy === 0) dy = 1;
      const len = Math.hypot(dx, dy) || 1;
      p.dashDir = { x: dx / len, y: dy / len };
      p.dashT = 0.18; p.dashCd = 1.5; p.dashSpeed = 430; p.chargeHit = null;
      p.invuln = Math.max(p.invuln, 0.26);
      SFX.dash();
      addEffect({ type: 'smoke', x: p.x, y: p.y - 18, t: 0, life: 0.35, color: '#9aa7bb' });
    },
    usePotion() {
      const p = R.p; if (p.potionCd > 0) return;
      if (save.items.potion <= 0) { UI.toast('회복약이 없다.', 'bad'); return; }
      const st = calcStats();
      if (save.hp >= st.maxHp) { UI.toast('이미 HP가 가득하다.', ''); return; }
      save.items.potion--;
      const amt = Math.round(45 * st.healMul);
      save.hp = Math.min(st.maxHp, save.hp + amt);
      p.potionCd = 0.6;
      addFloater(p.x, p.y - 56, '+' + amt, '#8fe08a', { bold: true });
      addEffect({ type: 'ring', x: p.x, y: p.y - 24, r: 20, grow: 30, t: 0, life: 0.5, color: '#8fe08a' });
      SFX.potion();
    },
    useManaPotion() {
      if (save.items.manapotion <= 0) { UI.toast('마력수가 없다.', 'bad'); return; }
      const st = calcStats();
      save.items.manapotion--;
      save.mp = Math.min(st.maxMp, save.mp + 25);
      SFX.potion();
      UI.toast('마력수 — MP +25', '');
    },
    // contract
    contractTarget, calcChance, attemptContract,
    // quests
    claimQuest, grantReward,
    questSet, finishIfDone,
    // codex milestone
    claimMilestone(def) {
      if (save.milestones[def.id]) return false;
      const contracted = Object.values(save.codex).filter(c => c.status === 'contracted').length;
      if (contracted < def.at) return false;
      save.milestones[def.id] = true;
      grantReward(def.reward);
      writeSave();
      return true;
    },
    // shop
    buyEquip(slot, id) {
      const item = GD.EQUIP[slot].find(e => e.id === id); if (!item) return false;
      if (save.equip[slot] === id) return false;
      if (save.ownedEquip && save.ownedEquip.includes(id)) { save.equip[slot] = id; writeSave(); return true; }
      if (save.gold < item.price) { UI.toast('골드가 부족하다.', 'bad'); return false; }
      save.gold -= item.price;
      save.ownedEquip = save.ownedEquip || ['w0', 'a0'];
      if (!save.ownedEquip.includes(id)) save.ownedEquip.push(id);
      save.equip[slot] = id;
      // heal difference when maxHp changes
      const st = calcStats(); save.hp = Math.min(st.maxHp, save.hp); save.mp = Math.min(st.maxMp, save.mp);
      writeSave();
      return true;
    },
    ownsEquip(id) { return (save.ownedEquip || ['w0', 'a0']).includes(id) || save.equip.weapon === id || save.equip.armor === id; },
    equipItem(slot, id) { if (!this.ownsEquip(id)) return false; save.equip[slot] = id; writeSave(); return true; },
    buyItem(id) {
      const it = GD.ITEMS[id]; if (!it) return false;
      if (save.gold < it.price) { UI.toast('골드가 부족하다.', 'bad'); return false; }
      save.gold -= it.price; save.items[id] = (save.items[id] || 0) + 1; writeSave(); return true;
    },
    sellShard() { if ((save.items.shard || 0) <= 0) return false; save.items.shard--; save.gold += 15; writeSave(); return true; },
    // party slots
    setSlot(slot, n) {
      // ensure no duplicates across slots
      const cur = save.slots.indexOf(n);
      if (cur >= 0 && cur !== slot) save.slots[cur] = null;
      save.slots[slot] = n;
      updateCompanion();
      writeSave();
    },
    clearSlot(slot) { save.slots[slot] = null; updateCompanion(); writeSave(); },
    // encounters for codex manual seen (not used)
    codexStatus(n) { const c = save.codex[n]; return c ? c.status : 'none'; },
    closeAllDoors() {},
    writeSaveSoon() { save.px = R.p.x; save.py = R.p.y; save.scene = R.scene; writeSave(); },
  };

  // promote save-backed helpers to use loaded save dynamically
  window.E = E;

  // audio settings sync
  E.applySoundPref = function () { if (window.SFX) SFX.setEnabled(!!(save.settings && save.settings.sound)); };
})();
