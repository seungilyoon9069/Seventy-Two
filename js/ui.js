/* =====================================================================
   Seventy-Two — UI (title, HUD, modals, codex, dialogs, input bindings)
   ===================================================================== */
(function () {
  const GD = window.GAME_DATA;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const E = () => window.E;

  const UI = {
    modalKind: null, dialogOpen: false, confirmOpen: false,
    codex: { q: '', rank: 'all', status: 'all', sort: 'num', detail: null },
    shopTab: 'weapon',
    dlg: null,
    _el: {},
  };

  // ---------- formatting ----------
  function fmtInt(n) { return Math.floor(n).toLocaleString('en-US'); }
  function fmtCompact(n) {
    n = Math.floor(n);
    if (n >= 1e8) { const v = n / 1e8; const r = Math.round(v); return (Math.abs(v - r) < 0.05 ? r : v.toFixed(1)) + '억 G'; }
    if (n >= 1e4) { return Math.round(n / 1e4).toLocaleString('en-US') + '만 G'; }
    return fmtInt(n) + ' G';
  }
  function fmtTime(ts) {
    if (!ts) return '—';
    const d = new Date(ts);
    const p = (x) => String(x).padStart(2, '0');
    return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  UI.fmtCompact = fmtCompact; UI.fmtInt = fmtInt;

  // ---------- toast / banner ----------
  UI.toast = function (text, kind) {
    const wrap = $('#toast-wrap'); if (!wrap) return;
    const div = document.createElement('div');
    div.className = 'toast ' + (kind || '');
    div.textContent = text;
    wrap.appendChild(div);
    while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
    setTimeout(() => { div.style.transition = 'opacity .3s'; div.style.opacity = '0'; setTimeout(() => div.remove(), 320); }, 2300);
  };
  UI.banner = function (main, sub) {
    const b = $('#banner'); if (!b) return;
    $('#banner-main').textContent = main; $('#banner-sub').textContent = sub || '';
    b.classList.remove('hidden');
    b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
    clearTimeout(UI._bannerT);
    UI._bannerT = setTimeout(() => b.classList.add('hidden'), 2400);
  };

  // ---------- sound toggle ----------
  function syncSoundUI() {
    const on = !!(E().save.settings && E().save.settings.sound);
    $('#btn-sound').textContent = on ? '♪' : '♪';
    $('#btn-sound').classList.toggle('off', !on);
    $('#btn-title-sound').classList.toggle('off', !on);
    if (window.SFX) SFX.setEnabled(on);
  }
  function toggleSound() {
    E().save.settings.sound = !E().save.settings.sound;
    SFX.setEnabled(E().save.settings.sound);
    if (E().save.settings.sound) SFX.click();
    syncSoundUI();
    E().writeSave();
  }

  // ---------- title ----------
  function refreshTitle() {
    const has = E().hasSave();
    $('#title-continue-wrap').classList.toggle('hidden', !has);
    $('#title-new-hint').classList.toggle('hidden', has);
    if (has) {
      let s = {}; try { s = JSON.parse(localStorage.getItem('seventy_two_save_v1')) || {}; } catch (e) {}
      const contracted = Object.values(s.codex || {}).filter(c => c.status === 'contracted').length;
      $('#btn-title-continue').innerHTML = '▶ 계속하기 <span class="tc-sub">Lv.' + (s.lv || 1) + ' · 계약 ' + contracted + '/72 · ' + fmtCompact(s.gold || 0) + '</span>';
      $('#btn-title-start').classList.add('hidden');
      positionTitleContinue();
    } else {
      $('#btn-title-start').classList.remove('hidden');
    }
    syncSoundUI();
  }
  function positionTitleContinue() {
    const stage = document.querySelector('.title-stage'); const btn = $('#btn-title-continue'); if (!stage || !btn) return;
    const r = stage.getBoundingClientRect();
    btn.style.position = 'fixed';
    btn.style.left = (r.left + r.width * 0.335) + 'px';
    btn.style.top = (r.top + r.height * 0.844) + 'px';
    btn.style.width = (r.width * 0.33) + 'px';
    btn.style.height = (r.height * 0.066) + 'px';
    btn.style.minHeight = '34px';
  }
  window.addEventListener('resize', () => { if (E().screen !== 'game') positionTitleContinue(); });
  function showTitle() {
    $('#title-screen').classList.remove('hidden');
    $('#game-screen').classList.add('hidden');
    const R = E().R; R.screen = 'title';
    refreshTitle();
  }
  function enterGame(fromContinue) {
    const R = E().R;
    $('#title-screen').classList.add('hidden');
    $('#game-screen').classList.remove('hidden');
    R.ready = true;
    if (!R.canvas) E().setup($('#scene'));
    E().resize();
    syncSoundUI();
    UI.updateHud();
  }
  UI.enterGame = enterGame;

  // ---------- HUD ----------
  UI.updateHud = function () {
    const R = E().R; const save = E().save; if (!R.p) return;
    const st = E().calcStats();
    $('#hud-lv').textContent = 'Lv.' + save.lv;
    const hpR = Math.max(0, Math.min(1, save.hp / st.maxHp)), mpR = Math.max(0, Math.min(1, save.mp / st.maxMp));
    $('#hp-fill').style.width = (hpR * 100) + '%';
    $('#mp-fill').style.width = (mpR * 100) + '%';
    $('#hp-text').textContent = Math.ceil(save.hp) + ' / ' + st.maxHp;
    $('#mp-text').textContent = Math.floor(save.mp) + ' / ' + st.maxMp;
    $('#gold-text').textContent = fmtCompact(save.gold);
    $('#potion-count').textContent = save.items.potion || 0;
    // location + quest
    let loc = '재의 여관';
    if (R.scene === 'dungeon') { const room = R.zone || ''; loc = '봉인 던전 1층' + (room ? ' · ' + room : ''); }
    $('#hud-loc').textContent = loc;
    const q = currentQuestLine();
    $('#hud-quest').textContent = q;
    // status badges
    const badges = [];
    if (R.p.shield > 0) badges.push('방벽 ' + Math.round(R.p.shield));
    if (R.p.stealthT > 0) badges.push('은신 ' + R.p.stealthT.toFixed(1) + 's');
    if (R.p.buffs.lifeWheel > 0) badges.push('생명의 바퀴 ' + R.p.buffs.lifeWheel.toFixed(1) + 's');
    if (R.p.stealthReady) badges.push('암습 대기');
    const hs = $('#hud-status');
    if (badges.length) { hs.classList.remove('hidden'); hs.textContent = badges.join(' · '); } else hs.classList.add('hidden');
    // skills
    for (let i = 0; i < 3; i++) {
      const btn = document.getElementById('btn-skill' + (i + 1));
      const n = save.slots[i];
      const nameEl = btn.querySelector('.sk-name'); const cdEl = btn.querySelector('.cd');
      if (!n) { nameEl.textContent = '—'; btn.classList.add('empty'); btn.classList.remove('ready'); cdEl.style.height = '0%'; continue; }
      const kit = GD.KITS[n]; const sk = kit.skills[0];
      btn.classList.remove('empty');
      nameEl.textContent = sk.name;
      const cd = R.skillCd[i] || 0;
      cdEl.style.height = cd > 0 ? Math.min(100, cd / sk.cd * 100) + '%' : '0%';
      btn.classList.toggle('ready', cd <= 0 && save.mp >= sk.mp);
    }
    // auto button
    $('#btn-auto').classList.toggle('on', !!R.auto);
    // context button
    UI.updateContextButton(R.interact);
  };

  function currentQuestLine() {
    const save = E().save;
    const order = ['q1', 'q2', 'q3'];
    for (const id of order) {
      const st = save.quests[id]; const def = GD.QUESTS.find(q => q.id === id);
      if (st.state === 'active') return def.title + ' — ' + def.goal;
      if (st.state === 'complete') return def.title + ' — 보상 수령 대기';
    }
    if (save.flags.chapterClear) return '1챕터 클리어 — 재의 여관에서 여정을 이어가세요';
    if (save.quests.q1.state === 'locked') return '학자 올드린과 대화하세요';
    return '모험을 계속하세요';
  }

  UI.updateContextButton = function (it) {
    const btn = $('#btn-context'); if (!btn) return;
    if (!it) { btn.classList.add('hidden'); return; }
    btn.classList.remove('hidden');
    btn.innerHTML = '<span>' + esc(it.label) + '</span><small>' + esc(it.sub || '') + '</small>';
  };

  // ---------- modal infra ----------
  UI.isBlocking = function () { return UI.modalKind !== null || UI.dialogOpen || UI.confirmOpen || E().R.screen !== 'game'; };
  function openModal(kind, title) {
    UI.modalKind = kind;
    $('#modal-title').textContent = title;
    $('#modal-root').classList.remove('hidden');
    SFX.uiOpen();
    refreshModal();
  }
  UI.closeModal = function (silent) {
    if (UI.modalKind === null) return;
    UI.modalKind = null;
    $('#modal-root').classList.add('hidden');
    try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
    if (!silent) { SFX.uiClose(); E().writeSaveSoon(); }
  };
  function refreshModal(kindTitle) {
    const b = $('#modal-body');
    switch (UI.modalKind) {
      case 'quests': b.innerHTML = htmlQuests(); break;
      case 'stats': b.innerHTML = htmlStats(); break;
      case 'party': b.innerHTML = htmlParty(); break;
      case 'bag': b.innerHTML = htmlBag(); break;
      case 'codex': b.innerHTML = UI.codex.detail != null ? htmlCodexDetail(UI.codex.detail) : htmlCodex(); break;
      case 'shop': b.innerHTML = htmlShop(); break;
      case 'settings': b.innerHTML = htmlSettings(); break;
    }
    bindModalBody();
    b.scrollTop = 0;
  }
  UI.refreshModal = refreshModal;

  // ---------- quests ----------
  function htmlQuests() {
    const save = E().save;
    let h = '<div class="small muted" style="margin-bottom:8px">메인 임무와 숨겨진 임무. 보상은 완료 후 직접 수령합니다.</div>';
    for (const def of GD.QUESTS) {
      const q = save.quests[def.id];
      if (q.state === 'locked') continue;
      const done = q.state === 'complete' || q.state === 'claimed';
      const prog = Math.min(q.prog || 0, def.count);
      h += '<div class="quest-card ' + (done ? 'done' : '') + '">' +
        '<div class="q-head">' +
        '<span class="chip ' + (def.type === 'main' ? 'main' : 'hidden-q') + '">' + (def.type === 'main' ? '메인' : '숨김') + '</span>' +
        '<span class="q-title">' + esc(def.title) + '</span>' +
        '<span class="q-giver">' + esc(def.giver) + '</span></div>' +
        '<div class="q-desc">' + esc(def.desc) + '</div>' +
        '<div class="q-goal">목표: ' + esc(def.goal) + ' — ' + prog + ' / ' + def.count + '</div>' +
        '<div class="q-foot">';
      if (q.state === 'complete') h += '<button class="btn-gold btn-sm" data-claim-quest="' + def.id + '">보상 받기</button>';
      if (q.state === 'claimed') h += '<span class="chip gold">보상 수령 완료</span>';
      if (q.state === 'active') h += '<span class="chip">진행 중</span>';
      h += '<span class="q-reward">보상: ' + esc(def.rewardText) + '</span></div></div>';
    }
    if (h.indexOf('quest-card') < 0) h += '<div class="muted small">진행 중인 임무가 없습니다. 여관의 학자 올드린에게 임무를 문의하세요.</div>';
    return h;
  }

  // ---------- stats ----------
  function equipCardHtml(slot, item, opts) {
    opts = opts || {};
    const eq = E().save.equip[slot] === item.id;
    return '<div class="item-card ' + (eq ? 'owned' : '') + '">' +
      '<div class="item-top">' +
      '<div class="item-ico">' + (slot === 'weapon' ? '⚔' : '🛡') + '</div>' +
      '<div><div class="item-name">' + esc(item.name) + ' ' + (eq ? '<span class="chip gold">장착 중</span>' : '') + '</div>' +
      '<div class="item-sub">' + (slot === 'weapon' ? '공격력 +' + item.atk + (item.crit ? ' · 치명타 +' + item.crit + '%' : '') : '방어력 +' + item.def + (item.hp ? ' · HP +' + item.hp : '')) + '</div></div>' +
      (opts.price != null ? '<div class="item-price">' + fmtInt(item.price) + ' G</div>' : '') +
      '</div>' +
      (opts.actionHtml || '') +
      '<div class="item-effect"><b>전용 효과 · ' + esc(item.effectName) + '</b>' + esc(item.effect) + '</div>' +
      '</div>';
  }
  function htmlStats() {
    const save = E().save; const st = E().calcStats();
    const need = E().expNeed(save.lv);
    let h = '<div class="stat-grid">' +
      '<div class="stat-box"><span>레벨</span><b>Lv.' + save.lv + '</b></div>' +
      '<div class="stat-box"><span>칭호</span><b>' + (save.titles.length ? esc(save.titles.join(', ')) : '없음') + '</b></div>' +
      '<div class="stat-box"><span>HP</span><b>' + Math.ceil(save.hp) + ' / ' + st.maxHp + '</b></div>' +
      '<div class="stat-box"><span>MP</span><b>' + Math.floor(save.mp) + ' / ' + st.maxMp + '</b></div>' +
      '<div class="stat-box"><span>공격력</span><b>' + st.atk.toFixed(1) + '</b></div>' +
      '<div class="stat-box"><span>방어력</span><b>' + st.def.toFixed(1) + '</b></div>' +
      '<div class="stat-box"><span>치명타율</span><b>' + st.crit.toFixed(1) + '%</b></div>' +
      '<div class="stat-box"><span>치명타 피해</span><b>' + Math.round(st.critDmg * 100) + '%</b></div>' +
      '<div class="stat-box"><span>회복량</span><b>' + Math.round(st.healMul * 100) + '%</b></div>' +
      '<div class="stat-box"><span>받는 피해</span><b>' + Math.round(st.dmgTaken * 100) + '%</b></div>' +
      '<div class="stat-box" style="grid-column:1/-1"><span>보유 골드</span><b>' + fmtInt(save.gold) + ' G</b></div>' +
      '</div>' +
      '<div class="small muted" style="margin-top:6px">경험치 ' + Math.floor(save.exp) + ' / ' + need + '</div>' +
      '<div class="exp-bar"><i style="width:' + Math.min(100, save.exp / need * 100) + '%"></i></div>';
    h += '<div class="section-title">장비</div>';
    for (const slot of ['weapon', 'armor']) {
      const cur = GD.EQUIP[slot].find(e => e.id === save.equip[slot]);
      h += equipCardHtml(slot, cur, {});
      const owned = GD.EQUIP[slot].filter(e => e.id !== cur.id && E().ownsEquip(e.id));
      if (owned.length) {
        h += '<div class="small muted" style="margin:-8px 0 12px">보유 장비 교체: ' + owned.map(e => '<button class="btn-ghost btn-sm" data-equip="' + slot + ':' + e.id + '">' + esc(e.name) + '</button>').join(' ') + '</div>';
      }
    }
    h += '<div class="small muted">장비는 재의 여관의 대장장이 브란에게서 살 수 있습니다.</div>';
    return h;
  }

  // ---------- party (3 slots) ----------
  function spriteCanvasEl(name, size) {
    const im = SPR.SPR.img[name]; if (!im) return '';
    const c = document.createElement('canvas');
    const sc = Math.min(size / im.width, size / im.height);
    c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc));
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, c.width, c.height);
    return c;
  }
  function demonCardHtml(n, slotIdx) {
    const d = GD.DEMONS[n - 1]; const kit = GD.KITS[n];
    const sk = kit.skills[0], sk2 = kit.skills[1], pa = kit.passive;
    return '<div class="demon-card">' +
      '<div class="demon-thumb"></div>' +
      '<div class="demon-info">' +
      '<div class="demon-name">No.' + n + ' ' + esc(d.ko) + ' <span class="chip rank" style="border-color:' + d.rankInfo.color + '55;color:' + d.rankInfo.color + '">' + d.rankInfo.ko + '</span></div>' +
      '<div class="demon-meta">' + esc(kit.role) + ' · ' + esc(d.element) + '</div>' +
      '<div class="demon-skill-line"><b>주</b> ' + esc(sk.name) + ' — ' + esc(sk.short) + '</div>' +
      '<div class="demon-skill-line"><b>보조</b> ' + esc(sk2.name) + '(자동) — ' + esc(sk2.short) + '</div>' +
      '</div>' +
      '<div class="demon-actions">' + (slotIdx != null ? '<button class="btn-ghost btn-sm" data-clear-slot="' + slotIdx + '">비우기</button>' : '') + '</div>' +
      '<div class="card-effect"><b>패시브 · ' + esc(pa.name) + '</b>' + esc(pa.desc) + '</div>' +
      '</div>';
  }
  function htmlParty() {
    const save = E().save;
    let h = '<div class="small muted" style="margin-bottom:8px">계약 슬롯 3칸 — <b class="gold">슬롯 1</b>의 악마가 동행 사역마로 곁을 따라다니며 싸웁니다. 각 슬롯의 <b class="gold">주 스킬</b>은 하단 스킬 버튼, <b class="gold">보조 스킬</b>은 자동 발동됩니다.</div>';
    h += '<div class="slot-grid">';
    for (let i = 0; i < 3; i++) {
      const n = save.slots[i];
      if (n) h += demonCardHtml(n, i);
      else h += '<div class="demon-card empty"><div class="demon-thumb">—</div><div class="demon-info"><div class="demon-name">슬롯 ' + (i + 1) + ' — 비어 있음</div><div class="demon-meta">' + (i === 0 ? '동행 악마 슬롯' : '주 스킬 슬롯') + '</div></div></div>';
    }
    h += '</div>';
    h += '<div class="section-title">보유 계약 악마</div>';
    const roster = (save.roster || []).filter(n => !save.slots.includes(n));
    if (!roster.length) {
      h += '<div class="small muted">' + ((save.roster || []).length ? '모든 계약 악마가 편성되어 있습니다.' : '아직 계약한 악마가 없습니다 — 봉인 던전에서 악마를 계약하세요.') + '</div>';
    } else {
      for (const n of roster) {
        const d = GD.DEMONS[n - 1]; const kit = GD.KITS[n];
        h += '<div class="demon-card">' +
          '<div class="demon-thumb"></div>' +
          '<div class="demon-info"><div class="demon-name">No.' + n + ' ' + esc(d.ko) + '</div>' +
          '<div class="demon-meta">' + esc(kit.role) + '</div>' +
          '<div class="demon-skill-line"><b>주</b> ' + esc(kit.skills[0].name) + ' — ' + esc(kit.skills[0].short) + '</div></div>' +
          '<div class="demon-actions"><button class="btn-gold btn-sm" data-place="' + n + ':0">슬롯 1</button><button class="btn-ghost btn-sm" data-place="' + n + ':1">슬롯 2</button><button class="btn-ghost btn-sm" data-place="' + n + ':2">슬롯 3</button></div>' +
          '<div class="card-effect"><b>패시브 · ' + esc(kit.passive.name) + '</b>' + esc(kit.passive.desc) + '</div>' +
          '</div>';
      }
    }
    return h;
  }
  function fillDemonThumbs(root) {
    // fill .demon-thumb placeholders with sprite canvases in order
    const save = E().save;
    let idx = 0;
    const slots = [save.slots[0], save.slots[1], save.slots[2]];
    const roster = (save.roster || []).filter(n => !save.slots.includes(n));
    const seq = slots.filter(Boolean).concat(roster);
    root.querySelectorAll('.demon-thumb').forEach((el) => {
      if (el.textContent.trim() === '—') return;
      const n = seq[idx++]; if (!n) return;
      el.innerHTML = '';
      const cv = spriteCanvasEl(GD.KITS[n].sprite, 72);
      if (cv) el.appendChild(cv);
    });
  }

  // ---------- bag ----------
  function htmlBag() {
    const save = E().save;
    let h = '<div class="stat-box" style="margin-bottom:10px"><span>보유 골드</span><b>' + fmtInt(save.gold) + ' G</b></div>';
    h += '<div class="section-title">소모품</div>';
    const cons = ['potion', 'manapotion', 'charm', 'parchment', 'shard'];
    let any = false;
    for (const id of cons) {
      const cnt = save.items[id] || 0; if (!cnt) continue;
      any = true;
      const it = GD.ITEMS[id];
      h += '<div class="item-card"><div class="item-top"><div class="item-ico">' + it.icon + '</div>' +
        '<div><div class="item-name">' + esc(it.name) + ' <span class="gold">×' + cnt + '</span></div>' +
        '<div class="item-sub">' + esc(it.desc) + '</div></div>' +
        '<div class="item-price">' +
        (id === 'potion' ? '<button class="btn-gold btn-sm" data-use="potion">사용</button>' : '') +
        (id === 'manapotion' ? '<button class="btn-gold btn-sm" data-use="manapotion">사용</button>' : '') +
        (id === 'shard' ? '<button class="btn-ghost btn-sm" data-sell-shard="1">15G에 판매</button>' : '') +
        '</div></div></div>';
    }
    if (!any) h += '<div class="small muted">소모품이 없습니다.</div>';
    h += '<div class="section-title">장비</div>';
    for (const slot of ['weapon', 'armor']) {
      const cur = GD.EQUIP[slot].find(e => e.id === save.equip[slot]);
      h += equipCardHtml(slot, cur, {});
      const owned = GD.EQUIP[slot].filter(e => e.id !== cur.id && E().ownsEquip(e.id));
      if (owned.length) h += '<div class="small muted" style="margin:-8px 0 12px">교체: ' + owned.map(e => '<button class="btn-ghost btn-sm" data-equip="' + slot + ':' + e.id + '">' + esc(e.name) + '</button>').join(' ') + '</div>';
    }
    return h;
  }

  // ---------- shop ----------
  function htmlShop() {
    const save = E().save;
    const tabs = [['weapon', '무기'], ['armor', '방어구'], ['consume', '소모품']];
    let h = '<div class="cdx-chips" style="margin-bottom:10px">' + tabs.map(([k, v]) => '<button class="cdx-chip ' + (UI.shopTab === k ? 'on' : '') + '" data-shop-tab="' + k + '">' + v + '</button>').join('') + '</div>';
    h += '<div class="stat-box" style="margin-bottom:12px"><span>보유 골드</span><b>' + fmtInt(save.gold) + ' G</b></div>';
    if (UI.shopTab === 'weapon' || UI.shopTab === 'armor') {
      const slot = UI.shopTab;
      for (const item of GD.EQUIP[slot]) {
        const owned = E().ownsEquip(item.id);
        const eq = save.equip[slot] === item.id;
        let action = '';
        if (eq) action = '<span class="chip gold">장착 중</span>';
        else if (owned) action = '<button class="btn-ghost btn-sm" data-equip="' + slot + ':' + item.id + '">장착하기</button>';
        else {
          const can = save.gold >= item.price;
          action = '<button class="btn-gold btn-sm" data-buy-equip="' + slot + ':' + item.id + '" ' + (can ? '' : 'disabled') + '>' + fmtInt(item.price) + ' G 구매</button>';
        }
        h += equipCardHtml(slot, item, { price: owned ? null : item.price, actionHtml: '<div class="item-buy">' + action + '</div>' });
      }
    } else {
      for (const id of ['potion', 'manapotion', 'charm']) {
        const it = GD.ITEMS[id];
        const can = save.gold >= it.price;
        h += '<div class="item-card"><div class="item-top"><div class="item-ico">' + it.icon + '</div>' +
          '<div><div class="item-name">' + esc(it.name) + ' <span class="muted small">보유 ' + (save.items[id] || 0) + '</span></div>' +
          '<div class="item-sub">' + esc(it.desc) + '</div></div>' +
          '<div class="item-price">' + fmtInt(it.price) + ' G</div></div>' +
          '<div class="item-buy"><button class="btn-gold btn-sm" data-buy-item="' + id + '" ' + (can ? '' : 'disabled') + '>구매</button></div>' +
          '</div>';
      }
    }
    return h;
  }

  // ---------- codex ----------
  function codexCounts() {
    const save = E().save;
    let seen = 0, con = 0;
    for (const n in save.codex) { const st = save.codex[n].status; if (st === 'seen') seen++; if (st === 'contracted') con++; }
    return { seen, con };
  }
  function htmlCodex() {
    const save = E().save; const c = UI.codex;
    const { seen, con } = codexCounts();
    let h = '<div class="cdx-top">' +
      '<div class="cdx-progress"><span class="cdx-count">' + con + '<small> / 72</small></span>' +
      '<span class="small muted">계약 완료 · 목격 ' + seen + '종 · 미발견 ' + (72 - con - seen) + '종</span></div>' +
      '<div class="cdx-bar"><i style="width:' + (con / 72 * 100) + '%"></i></div>' +
      '<div class="rank-badges">';
    const rankOrder = ['king', 'duke', 'prince', 'marquis', 'earl', 'president', 'knight'];
    for (const rk of rankOrder) {
      const R = GD.RANKS[rk];
      let cnt = 0;
      for (const n in save.codex) if (save.codex[n].status === 'contracted' && GD.DEMONS[n - 1].rank === rk) cnt++;
      h += '<span class="rank-badge ' + (cnt >= R.total ? 'full' : '') + '"><i style="background:' + R.color + '"></i>' + R.ko + ' <b>' + cnt + '/' + R.total + '</b></span>';
    }
    h += '</div><div class="milestones">';
    for (const ms of GD.MILESTONES) {
      const claimed = !!save.milestones[ms.id];
      const can = con >= ms.at;
      if (claimed) h += '<button class="ms-btn claimed" disabled><b>' + ms.title + '</b>수령 완료</button>';
      else if (can) h += '<button class="ms-btn claim" data-claim-ms="' + ms.id + '"><b>' + ms.title + ' 보상</b>' + esc(ms.text) + '</button>';
      else h += '<button class="ms-btn" disabled><b>' + ms.title + '</b>' + ms.at + '종 달성 시</button>';
    }
    h += '</div></div>';
    // filters
    h += '<div class="cdx-filters">' +
      '<div class="cdx-search"><input id="cdx-q" placeholder="이름 · 영문 · 번호 검색" value="' + esc(c.q) + '">' +
      '<select id="cdx-sort"><option value="num"' + (c.sort === 'num' ? ' selected' : '') + '>번호순</option><option value="rank"' + (c.sort === 'rank' ? ' selected' : '') + '>등급순</option></select></div>' +
      '<div class="cdx-chips" id="cdx-rank-chips">' +
      '<button class="cdx-chip ' + (c.rank === 'all' ? 'on' : '') + '" data-rank="all">전체</button>' +
      rankOrder.map(rk => '<button class="cdx-chip ' + (c.rank === rk ? 'on' : '') + '" data-rank="' + rk + '">' + GD.RANKS[rk].ko + '</button>').join('') +
      '</div>' +
      '<div class="cdx-chips" id="cdx-status-chips">' +
      [['all', '전체'], ['none', '미발견'], ['seen', '목격'], ['contracted', '계약']].map(([k, v]) => '<button class="cdx-chip ' + (c.status === k ? 'on' : '') + '" data-status="' + k + '">' + v + '</button>').join('') +
      '</div></div>';
    // list
    let list = GD.DEMONS.slice();
    if (c.rank !== 'all') list = list.filter(d => d.rank === c.rank);
    if (c.status !== 'all') list = list.filter(d => (E().codexStatus(d.n) === 'none' ? 'none' : E().codexStatus(d.n)) === c.status);
    const q = c.q.trim().toLowerCase();
    if (q) list = list.filter(d => (d.ko + ' ' + d.en + ' ' + d.n + ' No.' + d.n).toLowerCase().includes(q));
    if (c.sort === 'rank') { const ord = { king: 0, duke: 1, prince: 2, marquis: 3, earl: 4, president: 5, knight: 6 }; list.sort((a, b) => (ord[a.rank] - ord[b.rank]) || (a.n - b.n)); }
    else list.sort((a, b) => a.n - b.n);
    h += '<div class="cdx-grid" id="cdx-grid">';
    if (!list.length) h += '<div class="cdx-empty">조건에 맞는 악마가 없습니다.</div>';
    for (const d of list) {
      const st = E().codexStatus(d.n);
      const cls = st === 'none' ? 'locked' : st;
      h += '<button class="cdx-card ' + cls + '" data-codex="' + d.n + '">' +
        '<span class="num">No.' + d.n + '</span>' +
        '<span class="rank-dot" style="background:' + d.rankInfo.color + '"></span>' +
        '<span class="art" data-art="' + d.n + '"></span>' +
        '<span class="nm">' + (st === 'none' ? '???' : esc(d.ko)) + '</span>' +
        '<span class="sub">' + (st === 'none' ? d.rankInfo.ko + ' · 미발견' : d.rankInfo.ko + (d.female ? ' · 여성형' : '')) + '</span>' +
        (st === 'contracted' ? '<span class="seal">⛧</span>' : (st === 'none' ? '<span class="lock-ico">🔒</span>' : '<span class="lock-ico" style="color:#6f8fb0">👁</span>')) +
        '</button>';
    }
    h += '</div>';
    return h;
  }
  function fillCodexArt(root) {
    root.querySelectorAll('[data-art]').forEach(el => {
      const n = Number(el.getAttribute('data-art'));
      const d = GD.DEMONS[n - 1];
      const st = E().codexStatus(n);
      let cv;
      if (d.playable && st !== 'none') {
        cv = spriteCanvasEl(GD.KITS[n].sprite, 54);
      } else {
        const sh = SPR.getShadow(d);
        cv = document.createElement('canvas');
        cv.width = 48; cv.height = 48;
        const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(sh, 0, 0, 48, 48);
      }
      el.innerHTML = ''; el.appendChild(cv);
    });
  }

  function htmlCodexDetail(n) {
    const d = GD.DEMONS[n - 1]; const st = E().codexStatus(n); const cx = E().save.codex[n] || null;
    const kit = d.kit;
    const cls = st === 'none' ? 'locked' : st;
    let h = '<div class="cdx-detail">';
    h += '<button class="cdx-back" data-codex-back="1">← 도감으로</button>';
    h += '<div class="cdx-hero ' + cls + '"><div class="hero-art" data-detail-art="' + n + '"></div>' +
      '<div class="hero-meta">' +
      '<div class="hero-no">No.' + n + ' · ' + d.rankInfo.en.toUpperCase() + '</div>' +
      '<div class="hero-name">' + (st === 'none' ? '???' : esc(d.ko)) + '</div>' +
      '<div class="hero-en">' + (st === 'none' ? '— undiscovered —' : esc(d.en)) + '</div>' +
      '<div class="hero-tags">' +
      '<span class="chip rank" style="border-color:' + d.rankInfo.color + '66;color:' + d.rankInfo.color + '">' + d.rankInfo.ko + '</span>' +
      '<span class="chip">' + d.element + '</span>' +
      (d.female ? '<span class="chip female">여성형</span>' : '') +
      (d.playable ? '<span class="chip gold">계약 가능 · 1챕터</span>' : '') +
      '</div></div></div>';
    // status pill + rows
    const statusHtml = st === 'contracted' ? '<span class="status-pill contracted">⛧ 계약 완료</span>' : st === 'seen' ? '<span class="status-pill seen">👁 목격됨 — 계약 전</span>' : '<span class="status-pill none">🔒 미발견</span>';
    h += '<div>' + statusHtml + '</div>';
    h += '<div class="cdx-rows">' +
      '<div class="cdx-row"><span>지휘 군단 (Legions)</span><span>' + d.legions + ' 군단</span></div>' +
      '<div class="cdx-row"><span>등급</span><span>' + d.rankInfo.ko + ' (' + d.rankInfo.en + ')</span></div>' +
      '<div class="cdx-row"><span>속성</span><span>' + d.element + '</span></div>' +
      '<div class="cdx-row"><span>출몰 예정 구역 · 층</span><span>' + esc(d.zone) + '</span></div>' +
      '<div class="cdx-row"><span>외형 · 유형</span><span>' + esc(d.formLabel) + '</span></div>' +
      (st === 'contracted' ? '<div class="cdx-row"><span>첫 계약 시각</span><span>' + fmtTime(cx.firstAt) + '</span></div>' +
        '<div class="cdx-row"><span>누적 계약 기록</span><span>시도 ' + (cx.attempts || 1) + '회 · 성공 1회</span></div>' : '') +
      '</div>';
    if (st === 'none') {
      h += '<div class="cdx-lore" style="color:#7c7468">아직 만나지 못한 악마. ' + esc(d.floorInfo.name) + '에서 출몰할 예정이다. ' + (d.playable ? '봉인 던전 1층에서 먼저 목격해야 한다.' : '2막 이후 개방 예정.') + '</div>';
    } else {
      h += '<div class="cdx-lore">' + esc(d.lore) + '</div>';
    }
    if (kit && st !== 'none') {
      h += '<div class="section-title">고유 패시브 · 스킬</div>';
      h += '<div class="cdx-skillbox passive"><div class="sk-head">✦ 패시브 · ' + esc(kit.passive.name) + '</div><div class="sk-desc">' + esc(kit.passive.desc) + '</div></div>';
      const skA = kit.skills[0], skB = kit.skills[1];
      h += '<div class="cdx-skillbox"><div class="sk-head">⚔ 주 스킬 · ' + esc(skA.name) + ' <span class="muted small">MP ' + skA.mp + ' · 재사용 ' + skA.cd + '초</span></div><div class="sk-desc">' + esc(skA.desc) + '</div></div>';
      h += '<div class="cdx-skillbox"><div class="sk-head">✧ 보조 스킬(자동) · ' + esc(skB.name) + '</div><div class="sk-desc">' + esc(skB.desc) + '</div></div>';
      if (st === 'contracted') {
        const inSlot = E().save.slots.includes(n);
        h += '<button class="btn-gold" data-codex-party="' + n + '" ' + (inSlot ? 'disabled' : '') + '>' + (inSlot ? '✓ 편성 중' : '동료 편성 — 빈 슬롯에 편성') + '</button>';
      } else if (st === 'seen') {
        h += '<div class="small muted">계약하면 이 악마의 주 스킬과 패시브를 사용할 수 있다. 체력을 35% 이하로 깎거나 쓰러뜨린 뒤 계약을 시도하라.</div>';
      }
    } else if (!d.playable) {
      h += '<div class="small muted" style="margin-top:2px">※ ' + (d.female ? '고혹적인 여성형 고위 악마' : '고에티아 태고의 악마') + ' — ' + esc(d.floorInfo.name) + ' 이후 개방 예정. (본 1챕터에서는 도감 목록으로만 확인 가능)</div>';
    }
    h += '</div>';
    return h;
  }
  function fillDetailArt(root, n) {
    const el = root.querySelector('[data-detail-art]'); if (!el) return;
    const d = GD.DEMONS[n - 1]; const st = E().codexStatus(n);
    el.innerHTML = '';
    if (d.playable && st !== 'none') {
      const cv = spriteCanvasEl(GD.KITS[n].sprite, 132); if (cv) el.appendChild(cv);
    } else {
      const sh = SPR.getShadow(d);
      const cv = document.createElement('canvas'); cv.width = 120; cv.height = 120;
      const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(sh, 0, 0, 120, 120);
      el.appendChild(cv);
    }
  }

  // ---------- settings ----------
  function htmlSettings() {
    const save = E().save;
    const on = !!save.settings.sound;
    let h = '<div class="quest-card"><div class="q-head"><span class="q-title">소리</span>' +
      '<button class="btn-gold btn-sm" data-toggle-sound="1" style="margin-left:auto">' + (on ? '켜짐 — 끄기' : '꺼짐 — 켜기') + '</button></div>' +
      '<div class="q-desc">Web Audio 기반 은은한 효과음. 기본은 꺼짐 상태입니다.</div></div>';
    h += '<div class="quest-card"><div class="q-head"><span class="q-title">조작 안내</span></div>' +
      '<div class="q-desc" style="line-height:1.8">' +
      '• 이동 — 왼쪽 <b class="gold">가상 스틱</b> / <b class="gold">WASD · 방향키</b><br>' +
      '• 평타 3연타 — <b class="gold">⚔ 버튼</b> / <b class="gold">J · Space</b><br>' +
      '• 회피 — <b class="gold">» 버튼</b> / <b class="gold">Shift</b><br>' +
      '• 스킬 1·2·3 — 편성 슬롯의 주 스킬 / <b class="gold">1 · 2 · 3</b><br>' +
      '• 상호작용 · 계약 — <b class="gold">상황 버튼</b> / <b class="gold">E</b><br>' +
      '• 회복약 — <b class="gold">✚ 버튼</b> / <b class="gold">Q</b> · 자동사냥 — <b class="gold">AUTO</b> / <b class="gold">F</b><br>' +
      '• 모달 닫기 — 우상단 <b class="gold">✕</b> / <b class="gold">ESC</b>' +
      '</div></div>';
    h += '<div class="quest-card"><div class="q-head"><span class="q-title">저장</span></div>' +
      '<div class="q-desc">자동 저장 · 마지막 저장 ' + fmtTime(save.savedAt || Date.now()) + '<br>플레이 시간 ' + Math.floor((save.playTime || 0) / 60) + '분 · Lv.' + save.lv + ' · 계약 ' + (E().save.roster || []).length + '종</div></div>';
    h += '<div class="quest-card"><div class="q-head"><span class="q-title">새 게임 (초기화)</span>' +
      '<button class="btn-ghost btn-sm" data-new-game="1" style="margin-left:auto;color:#f0b0a8;border-color:#6b3a36">초기화</button></div>' +
      '<div class="q-desc">저장된 모든 진행(레벨·계약·도감·골드)이 삭제되고 시작 골드 100억 G로 처음부터 다시 시작합니다.</div></div>';
    h += '<div class="small muted" style="text-align:center;margin-top:10px">Seventy-Two · Chapter 1 — 재의 여관과 봉인 던전 1층</div>';
    return h;
  }

  // ---------- modal body event binding ----------
  function bindModalBody() {
    const body = $('#modal-body');
    // fill demonstrations / codex art
    if (UI.modalKind === 'party') fillDemonThumbs(body);
    if (UI.modalKind === 'codex') {
      if (UI.codex.detail != null) fillDetailArt(body, UI.codex.detail);
      else fillCodexArt(body);
    }
  }
  $('#modal-body') && $('#modal-body').addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-claim-quest],[data-equip],[data-clear-slot],[data-place],[data-use],[data-sell-shard],[data-shop-tab],[data-buy-equip],[data-buy-item],[data-rank],[data-status],[data-codex],[data-codex-back],[data-detail-art],[data-codex-party],[data-claim-ms],[data-toggle-sound],[data-new-game]');
    if (!t) return;
    const save = E().save;
    if (t.dataset.claimQuest) { if (E().claimQuest(t.dataset.claimQuest)) { refreshModal(); } return; }
    if (t.dataset.equip) { const [slot, id] = t.dataset.equip.split(':'); if (E().equipItem(slot, id)) { SFX.buy(); UI.toast('장비를 바꿨다.', ''); refreshModal(); } return; }
    if (t.dataset.clearSlot != null) { E().clearSlot(Number(t.dataset.clearSlot)); SFX.click(); refreshModal(); return; }
    if (t.dataset.place) { const [n, slot] = t.dataset.place.split(':').map(Number); E().setSlot(slot, n); SFX.click(); UI.toast('슬롯 ' + (slot + 1) + '에 편성했다.', 'good'); refreshModal(); return; }
    if (t.dataset.use === 'potion') { E().usePotion(); refreshModal(); return; }
    if (t.dataset.use === 'manapotion') { E().useManaPotion(); refreshModal(); return; }
    if (t.dataset.sellShard) { if (E().sellShard()) { SFX.coin(); refreshModal(); } return; }
    if (t.dataset.shopTab) { UI.shopTab = t.dataset.shopTab; SFX.click(); refreshModal(); return; }
    if (t.dataset.buyEquip) { const [slot, id] = t.dataset.buyEquip.split(':'); if (E().buyEquip(slot, id)) { SFX.buy(); UI.toast('장비를 구매해 장착했다.', 'good'); refreshModal(); } return; }
    if (t.dataset.buyItem) { if (E().buyItem(t.dataset.buyItem)) { SFX.buy(); UI.toast(GD.ITEMS[t.dataset.buyItem].name + ' 구매 완료.', 'good'); refreshModal(); } return; }
    if (t.dataset.rank) { UI.codex.rank = t.dataset.rank; SFX.click(); refreshModal(); return; }
    if (t.dataset.status) { UI.codex.status = t.dataset.status; SFX.click(); refreshModal(); return; }
    if (t.dataset.codex) { UI.codex.detail = Number(t.dataset.codex); SFX.click(); refreshModal(); return; }
    if (t.dataset.codexBack) { UI.codex.detail = null; SFX.click(); refreshModal(); return; }
    if (t.dataset.claimMs) { const def = GD.MILESTONES.find(m => m.id === t.dataset.claimMs); if (def && E().claimMilestone(def)) { SFX.contractSuccess(); UI.toast('수집 보상 수령 — ' + def.text, 'gold'); refreshModal(); } return; }
    if (t.dataset.toggleSound) { toggleSound(); refreshModal(); return; }
    if (t.dataset.newGame) {
      UI.confirm('새 게임 (초기화)', '정말로 모든 진행을 지우고 처음부터 시작하시겠습니까?', () => {
        E().clearSave(); E().startNew(); UI.closeModal(true); UI.codex.detail = null;
        UI.toast('새 여정을 시작했다 — 시작 골드 100억 G', 'gold');
        if (window.UI.banner) UI.banner('재의 여관', 'CHAPTER 1 · SEVENTY-TWO');
      });
      return;
    }
    if (t.dataset.codexParty) {
      const n = Number(t.dataset.codexParty);
      const idx = save.slots.findIndex(s => s == null);
      if (idx < 0) { UI.toast('계약 슬롯이 가득 찼다 — 편성에서 슬롯을 비워 주세요.', 'bad'); return; }
      E().setSlot(idx, n); SFX.contractSuccess(); UI.toast('No.' + n + ' ' + GD.DEMONS[n - 1].ko + ' — 슬롯 ' + (idx + 1) + '에 편성했다.', 'gold');
      refreshModal(); return;
    }
  });
  // search/sort inputs (delegated)
  $('#modal-body').addEventListener('input', (ev) => {
    if (ev.target.id === 'cdx-q') { UI.codex.q = ev.target.value; const pos = ev.target.selectionStart; refreshModal(); const inp = document.getElementById('cdx-q'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) {} } }
  });
  $('#modal-body').addEventListener('change', (ev) => {
    if (ev.target.id === 'cdx-sort') { UI.codex.sort = ev.target.value; refreshModal(); }
  });

  // ---------- confirm ----------
  UI.confirm = function (title, text, onOk) {
    UI.confirmOpen = true;
    UI._confirmCb = onOk;
    $('#confirm-title').textContent = title;
    $('#confirm-text').textContent = text;
    $('#confirm-root').classList.remove('hidden');
  };
  function closeConfirm(ok) {
    UI.confirmOpen = false;
    $('#confirm-root').classList.add('hidden');
    const cb = UI._confirmCb; UI._confirmCb = null;
    if (ok && cb) cb();
  }

  // ---------- dialog engine (NPC + contract) ----------
  UI.openNpcDialog = function (id) {
    UI.dlg = { kind: 'npc', id, node: 'root' };
    UI.dialogOpen = true;
    $('#dialog-root').classList.remove('hidden');
    SFX.uiOpen();
    renderDialog();
  };
  UI.openContractDialog = function (target) {
    UI.dlg = { kind: 'contract', target, node: 'offer' };
    UI.dialogOpen = true;
    $('#dialog-root').classList.remove('hidden');
    SFX.uiOpen();
    renderDialog();
  };
  function closeDialog() {
    UI.dialogOpen = false; UI.dlg = null;
    $('#dialog-root').classList.add('hidden');
    try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
    SFX.uiClose();
    E().writeSaveSoon();
  }
  UI.closeDialog = closeDialog;

  function setDialog(name, portrait, badge, text, choices) {
    $('#dialog-name').textContent = name;
    $('#dialog-img').src = portrait;
    $('#dialog-img').alt = name;
    const b = $('#dialog-badge'); if (badge) { b.classList.remove('hidden'); b.textContent = badge; } else b.classList.add('hidden');
    $('#dialog-text').innerHTML = text;
    const wrap = $('#dialog-choices'); wrap.innerHTML = '';
    choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.className = 'dlg-choice' + (c.primary ? ' primary' : '') + (c.danger ? ' danger' : '');
      btn.innerHTML = '<span class="arrow">▸</span><span>' + c.label + '</span>' + (c.sub ? '<span class="sub">' + c.sub + '</span>' : '');
      btn.onclick = () => { SFX.click(); c.action(); };
      wrap.appendChild(btn);
    });
  }

  const NPC_META = {
    innkeeper: { name: '여관 주인 로웬', portrait: 'assets/portraits/innkeeper.jpg', badge: '재의 여관 주인' },
    scholar: { name: '학자 올드린', portrait: 'assets/portraits/scholar.jpg', badge: '봉인 연구자' },
    blacksmith: { name: '대장장이 브란', portrait: 'assets/portraits/blacksmith.jpg', badge: '대장장이' },
  };

  function acceptQuest(id) {
    const q = E().save.quests[id]; if (!q || q.state !== 'locked') return;
    q.state = 'active'; q.prog = 0;
    if (id === 'h1') E().save.quests.h1.prog = Math.min(3, E().save.items.parchment || 0);
    SFX.encounter(); UI.toast('임무 수락 — ' + GD.QUESTS.find(d => d.id === id).title, 'gold');
    E().finishIfDone(id);
    E().writeSave();
  }

  function renderDialog() {
    const d = UI.dlg; if (!d) return;
    const save = E().save;
    if (d.kind === 'contract') return renderContractDialog();

    const meta = NPC_META[d.id];
    const rest = (cost) => {
      if (save.gold < cost) { UI.toast('골드가 부족하다.', 'bad'); return; }
      save.gold -= cost; save.flags.restCount = (save.flags.restCount || 0) + 1;
      const st = E().calcStats(); save.hp = st.maxHp; save.mp = st.maxMp;
      SFX.skillHeal(); E().writeSave();
      UI.toast('휴식 완료 — HP·MP 완전 회복', 'good');
      if (save.flags.restCount >= 2 && save.quests.h1.state === 'locked') {
        d.node = 'promise';
      }
      renderDialog();
    };
    if (d.id === 'innkeeper') {
      if (d.node === 'root') {
        setDialog(meta.name, meta.portrait, meta.badge,
          '어서 오게, <b class="hl">계약자</b>. <b class="hl">재의 여관</b>의 불은 밤새 꺼지지 않지. 피곤하면 <b class="hl">10G</b>에 방을 내주겠네.',
          [
            { label: '휴식한다 — 10G <span class="muted">(HP·MP 완전 회복)</span>', action: () => rest(10) },
            { label: '여관 사정을 묻는다', action: () => { d.node = 'story'; renderDialog(); } },
            { label: '던전 이야기를 듣는다', action: () => { d.node = 'dungeon'; renderDialog(); } },
            { label: '나간다', action: closeDialog },
          ]);
      } else if (d.node === 'story') {
        const ch = [{ label: '돌아간다', action: () => { d.node = 'root'; renderDialog(); } }];
        if (save.quests.h1.state === 'complete') ch.unshift({ label: '보상 받기 — 여관의 오래된 약속', primary: true, action: () => { E().claimQuest('h1'); d.node = 'root'; renderDialog(); } });
        if (save.quests.h1.state === 'locked' && (save.flags.restCount || 0) >= 1) ch.unshift({ label: '오래된 약속을 듣는다 — 숨김 임무', primary: true, action: () => { acceptQuest('h1'); d.node = 'root'; renderDialog(); } });
        setDialog(meta.name, meta.portrait, meta.badge,
          '이 여관은 <b class="hl">솔로몬의 봉인</b>이 깨지기 전부터 서 있었지. 봉인이 풀린 뒤로 던전의 악마들이 여관 곁을 맴돌고 있어.<br><br>…자네가 던전에서 <b class="hl">찢어진 양피지</b>를 찾아온다면 오래된 약속을 하나 알려주지.',
          ch);
      } else if (d.node === 'dungeon') {
        setDialog(meta.name, meta.portrait, meta.badge,
          '여관 오른쪽의 <b class="hl">봉인 제단</b>으로 가면 <b class="hl">봉인 던전 1층</b>으로 내려갈 수 있네.<br><br>악마는 <b class="hl">쓰러뜨리기 전에</b> 계약하는 법도 있지… 학자 올드린에게 물어보게.',
          [{ label: '고맙소', action: closeDialog }]);
      } else if (d.node === 'promise') {
        setDialog(meta.name, meta.portrait, meta.badge,
          '…자네, 두 번이나 여기서 잠을 청했군. 그렇다면 한 가지 이야기를 해주지.<br><br>던전의 악마들이 <b class="hl">찢어진 양피지</b>를 지니고 있다네. 3장을 모아 오면 <b class="hl">오래된 약속</b>의 보상을 주지.',
          [
            { label: '오래된 약속을 맡는다 — 숨김 임무', primary: true, action: () => { acceptQuest('h1'); d.node = 'root'; renderDialog(); } },
            { label: '나중에', action: () => { d.node = 'root'; renderDialog(); } },
          ]);
      }
      return;
    }
    if (d.id === 'scholar') {
      if (d.node === 'root') {
        setDialog(meta.name, meta.portrait, meta.badge,
          '흠… 자네가 새로 온 <b class="hl">계약자</b>인가. 나는 <b class="hl">봉인</b>을 연구하는 학자 <b class="hl">올드린</b>일세. 던전과 계약에 대해 궁금한가?',
          [
            { label: '임무를 묻는다', primary: true, action: () => { d.node = 'quests'; renderDialog(); } },
            { label: '악마와 계약하는 법', action: () => { d.node = 'howto'; renderDialog(); } },
            { label: '숨겨진 이야기를 묻는다', action: () => { d.node = 'hidden'; renderDialog(); } },
            { label: '나간다', action: closeDialog },
          ]);
      } else if (d.node === 'quests') {
        const ch = [];
        const q1 = save.quests.q1, q2 = save.quests.q2, q3 = save.quests.q3;
        if (q1.state === 'locked') ch.push({ label: '「첫 계약」 임무를 받는다', primary: true, action: () => { acceptQuest('q1'); renderDialog(); } });
        if (q1.state === 'complete') ch.push({ label: '「첫 계약」 보상 받기', primary: true, action: () => { E().claimQuest('q1'); renderDialog(); } });
        if (q1.state === 'claimed' && q2.state === 'locked') ch.push({ label: '「공작의 봉인」 임무를 받는다', primary: true, action: () => { acceptQuest('q2'); renderDialog(); } });
        if (q2.state === 'complete') ch.push({ label: '「공작의 봉인」 보상 받기', primary: true, action: () => { E().claimQuest('q2'); renderDialog(); } });
        if (q2.state === 'claimed' && q3.state === 'locked') ch.push({ label: '「삼두의 왕」 임무를 받는다', primary: true, action: () => { acceptQuest('q3'); renderDialog(); } });
        if (q3.state === 'complete') ch.push({ label: '「삼두의 왕」 보상 받기', primary: true, action: () => { E().claimQuest('q3'); renderDialog(); } });
        ch.push({ label: '돌아간다', action: () => { d.node = 'root'; renderDialog(); } });
        let text = '봉인 던전 <b class="hl">1층</b>은 세 구역으로 나뉘어 있네 — <b class="hl">잿빛 회랑</b>, <b class="hl">무너진 제단</b>, <b class="hl">봉인 감옥</b>, 그리고 <b class="hl">봉인 왕좌</b>라네.';
        if (q1.state === 'locked') text = '마침 잘 왔네. <b class="hl">봉인 던전 1층</b>의 악마와 <b class="hl">계약</b>해 보게. 악마의 체력을 <b class="hl">35% 이하</b>로 깎으면 <b class="hl">계약 시도</b>가 가능하지.';
        else if (q1.state === 'active') text = '악마의 체력이 <b class="hl">35% 이하</b>일 때 <b class="hl">계약 시도</b> 버튼이 나타나네. 쓰러뜨린 뒤 남는 <b class="hl">봉인 잔영</b>으로도 계약할 수 있지 — 다만 확률은 낮아.';
        else if (q1.state === 'complete') text = '훌륭하네! 첫 계약이라니. 보상을 받아 가게.';
        else if (q2.state === 'active') text = '봉인 감옥의 <b class="hl">공작 아스타로트</b>를 계약하거나 제압하게. 그녀가 지키는 <b class="hl">봉인 문</b>이 열리면 <b class="hl">봉인 왕좌</b>로 갈 수 있지.';
        else if (q2.state === 'complete') text = '봉인 문이 열렸군. 보상을 받아 가게.';
        else if (q3.state === 'active') text = '봉인 왕좌의 <b class="hl">제1의 왕 바알</b>… 세 머리의 심판을 조심하게. 계약이든 제압이든, 1층의 봉인은 그대 손에 달렸네.';
        else if (q3.state === 'complete') text = '해냈군, 계약자! 1층의 봉인이 완전히 풀렸네. 보상을 받아 가게.';
        else if (q3.state === 'claimed') text = '자네 덕분에 1층의 봉인이 풀렸군. 더 깊은 층은 다음 장(章)에서 기다리고 있지.';
        setDialog(meta.name, meta.portrait, meta.badge, text, ch);
      } else if (d.node === 'howto') {
        setDialog(meta.name, meta.portrait, meta.badge,
          '계약의 핵심은 세 가지일세.<br>① 악마의 <b class="hl">체력</b>이 낮을수록 확률이 오르고 — 35% 이하부터 시도할 수 있지.<br>② <b class="hl">봉인의 부적</b>을 공물로 바치면 <b class="hl">+20%</b>.<br>③ <b class="hl">공작 아스타로트</b>를 편성하면 계약 성공률이 <b class="hl">+15%</b> 오르지.<br><br>계약에 성공하면 그 악마의 <b class="hl">주 스킬</b>과 <b class="hl">패시브</b>가 자네 것이 되네.',
          [{ label: '돌아간다', action: () => { d.node = 'root'; renderDialog(); } }]);
      } else if (d.node === 'hidden') {
        const ch = [];
        if (save.quests.h2.state === 'locked' && save.quests.q1.state === 'claimed') ch.push({ label: '「학자의 숨은 지식」 임무를 받는다 — 숨김 임무', primary: true, action: () => { acceptQuest('h2'); renderDialog(); } });
        if (save.quests.h2.state === 'complete') ch.push({ label: '「학자의 숨은 지식」 보상 받기', primary: true, action: () => { E().claimQuest('h2'); renderDialog(); } });
        ch.push({ label: '돌아간다', action: () => { d.node = 'root'; renderDialog(); } });
        setDialog(meta.name, meta.portrait, meta.badge,
          '한 가지 더… <b class="hl">봉인의 부적</b>을 공물로 바친 계약만이 <b class="hl">진짜 봉인</b>을 풀지. 그 비밀을 알고 싶은가?',
          ch);
      }
      return;
    }
    if (d.id === 'blacksmith') {
      if (d.node === 'root') {
        setDialog(meta.name, meta.portrait, meta.badge,
          '뭐가 필요해? 좋은 강철은 피 냄새를 잘 안다고. <b class="hl">장비</b>를 볼 텐가?',
          [
            { label: '상점을 연다', primary: true, action: () => { closeDialog(); UI.openShop(); } },
            { label: '무기 이야기를 듣는다', action: () => { d.node = 'tips'; renderDialog(); } },
            { label: '나간다', action: closeDialog },
          ]);
      } else {
        setDialog(meta.name, meta.portrait, meta.badge,
          '장비 카드 옆에 붙은 <b class="hl">전용 효과</b>를 꼭 읽어봐. 같은 검이라도 <b class="hl">3연타 마무리</b>가 달라지니까.',
          [{ label: '돌아간다', action: () => { d.node = 'root'; renderDialog(); } }]);
      }
      return;
    }
  }

  function renderContractDialog() {
    const d = UI.dlg; const save = E().save; const t = d.target; const n = t.n;
    const kit = GD.KITS[n]; const dem = GD.DEMONS[n - 1];
    const chNo = E().calcChance(t, false), chYes = E().calcChance(t, true);
    const name = 'No.' + n + ' ' + dem.ko;
    const badge = dem.rankInfo.ko + ' · ' + kit.role.split(' · ')[1];
    if (d.node === 'offer') {
      const text = (t.kind === 'remnant'
        ? '흩어지려는 <b class="hl">봉인 잔영</b>이 아직 형태를 붙잡고 있다…<br><span class="small muted">잔영 상대 확률은 낮다 (약화 보너스 없음).</span>'
        : kit.taunt) +
        '<br><br><span class="small muted">기본 ' + chNo.base + '%' + (chNo.weak ? ' · 약화 +' + chNo.weak + '%' : '') + (chNo.ast ? ' · 아스타로트의 비밀 +' + chNo.ast + '%' : '') + '</span>';
      const choices = [];
      if ((save.items.charm || 0) > 0) {
        choices.push({ label: '<b>계약한다 — 봉인의 부적 공물</b> <span class="muted small">(부적 ' + save.items.charm + '개 보유)</span>', sub: '성공률 ' + chYes.total + '%', primary: true, action: () => doContractAttempt(true) });
      }
      choices.push({ label: '계약한다' + ((save.items.charm || 0) > 0 ? ' <span class="muted small">(부적 없이)</span>' : ''), sub: '성공률 ' + chNo.total + '%', primary: (save.items.charm || 0) === 0, action: () => doContractAttempt(false) });
      choices.push({ label: '물러난다', action: closeDialog });
      setDialog(name, kit.portrait, badge, text, choices);
    }
  }
  function doContractAttempt(useCharm) {
    const d = UI.dlg; if (!d || d.kind !== 'contract') return;
    const t = d.target; const res = E().attemptContract(t, useCharm);
    const n = t.n; const kit = GD.KITS[n]; const dem = GD.DEMONS[n - 1];
    const name = 'No.' + n + ' ' + dem.ko;
    const badge = dem.rankInfo.ko + ' · ' + kit.role.split(' · ')[1];
    if (res.ok) {
      const ch = [{ label: '…좋다', primary: true, action: closeDialog }];
      const inSlot = E().save.slots.indexOf(n);
      setDialog(name, kit.portrait, badge,
        '<b class="hl">계약 성공!</b> (성공률 ' + res.ch.total + '%)<br><br>' + kit.contractLine +
        '<br><br><span class="small muted">' + (inSlot >= 0 ? '계약 슬롯 ' + (inSlot + 1) + '에 편성되었다 — 편성에서 바꿀 수 있다.' : '보유 목록에 추가되었다 — 편성에서 슬롯을 골라 넣을 수 있다.') + '</span>',
        ch);
      UI.toast('계약 성공 — No.' + n + ' ' + dem.ko, 'gold');
      UI.dlg = { kind: 'contract', target: { n, kind: 'done' }, node: 'result' };
    } else {
      const stillOk = t.kind === 'weakened' && t.e.alive;
      const ch = [];
      if (stillOk) ch.push({ label: '다시 계약을 시도한다', primary: true, action: () => { if (UI.dlg) { UI.dlg.target = t; UI.dlg.node = 'offer'; renderDialog(); } } });
      ch.push({ label: '물러난다', action: closeDialog });
      const chNo = E().calcChance(t, false), chYes = E().calcChance(t, true);
      setDialog(name, kit.portrait, badge,
        '<b class="hl">계약 실패…</b> (성공률 ' + res.ch.total + '%)<br><br>' + (stillOk
          ? '악마가 분노하여 더 거세졌다. 다시 시도할 수 있지만 확률이 조금 낮아진다.<br><span class="small muted">현재 성공률: 부적 없이 ' + chNo.total + '%' + ((E().save.items.charm || 0) > 0 ? ' · 부적 공물 ' + chYes.total + '%' : '') + '</span>'
          : '봉인 잔영이 흩어져 버렸다… 다시 만나 사냥으로 잡을 수밖에.'),
        ch);
    }
  }

  // shop opener used by dialog
  UI.openShop = function () { openModal('shop', '대장장이 브란의 상점'); };
  UI.showChapterClear = function () {
    openModal('chapter', '1장 클리어');
    $('#modal-body').innerHTML = '<div style="text-align:center;padding:6px 4px 10px">' +
      '<div style="font-family:var(--latin);letter-spacing:.2em;color:var(--gold);font-size:12px">CHAPTER 1 CLEARED</div>' +
      '<div style="font-size:22px;color:var(--gold-hi);margin:8px 0 4px">재의 여관과 봉인 왕좌</div>' +
      '<div class="small muted">바알의 봉인이 잠들었다. 봉인 던전 2층으로 가는 길은 다음 장(章)에서 열린다.</div>' +
      '<div class="hr"></div>' +
      '<div class="stat-grid" style="text-align:left">' +
      '<div class="stat-box"><span>레벨</span><b>Lv.' + E().save.lv + '</b></div>' +
      '<div class="stat-box"><span>계약 악마</span><b>' + Object.values(E().save.codex).filter(c => c.status === 'contracted').length + ' / 72</b></div>' +
      '<div class="stat-box"><span>플레이 시간</span><b>' + Math.floor((E().save.playTime || 0) / 60) + '분</b></div>' +
      '<div class="stat-box"><span>보유 골드</span><b>' + fmtCompact(E().save.gold) + '</b></div>' +
      '</div>' +
      '<div class="small muted" style="margin-top:10px">도감의 나머지 67종 악마는 다음 장에서 차례로 열립니다.</div>' +
      '<button class="btn-gold" style="margin-top:14px" id="cc-close">여정 이어가기</button>' +
      '</div>';
    document.getElementById('cc-close').onclick = () => UI.closeModal();
  };

  // chapter modal doesn't need refreshModal cases
  const _refreshModal = refreshModal;
  refreshModal = function () {
    if (UI.modalKind === 'chapter') return;
    _refreshModal();
  };

  // ---------- nav buttons ----------
  function openNav(kind) {
    const titles = { quests: '임무', stats: '능력', party: '계약 편성', bag: '가방', codex: '72악마 도감', settings: '설정' };
    if (kind === 'codex') UI.codex.detail = null;
    openModal(kind, titles[kind]);
  }

  // ---------- init ----------
  UI.init = function () {
    SPR.buildSprites();
    // title buttons
    $('#btn-title-start').addEventListener('click', () => {
      SFX.click();
      if (E().hasSave()) { E().continueGame(); UI.toast('저장된 여정을 이어간다.', ''); }
      else { E().startNew(); UI.banner('재의 여관', 'CHAPTER 1 · SEVENTY-TWO'); }
      enterGame();
    });
    $('#btn-title-continue').addEventListener('click', () => { SFX.click(); E().continueGame(); enterGame(); });
    $('#btn-title-new').addEventListener('click', () => {
      UI.confirm('새 게임', '기존 저장을 지우고 처음(시작 골드 100억 G)부터 시작하시겠습니까?', () => {
        E().startNew(); enterGame(); UI.banner('재의 여관', 'CHAPTER 1 · SEVENTY-TWO');
      });
    });
    $('#btn-title-sound').addEventListener('click', toggleSound);
    $('#btn-sound').addEventListener('click', toggleSound);
    $('#btn-settings-top').addEventListener('click', () => openNav('settings'));
    // bottom nav
    $$('#bottom-nav button').forEach(b => b.addEventListener('click', () => { SFX.click(); openNav(b.dataset.nav); }));
    // modal close
    $('#modal-close').addEventListener('click', () => UI.closeModal());
    $$('[data-close-modal]').forEach(el => el.addEventListener('click', () => UI.closeModal()));
    $$('[data-close-dialog]').forEach(el => el.addEventListener('click', () => { if (UI.dialogOpen) closeDialog(); }));
    $$('[data-confirm-cancel]').forEach(el => el.addEventListener('click', () => closeConfirm(false)));
    $('#confirm-cancel').addEventListener('click', () => closeConfirm(false));
    $('#confirm-ok').addEventListener('click', () => closeConfirm(true));

    // action buttons
    const holdAttack = (ev) => { ev.preventDefault(); E().tryAttack(); };
    const attackBtn = $('#btn-attack');
    attackBtn.addEventListener('pointerdown', (ev) => { holdAttack(ev); UI._atkHold = setInterval(() => E().tryAttack(), 200); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(evn => attackBtn.addEventListener(evn, () => { clearInterval(UI._atkHold); }));
    $('#btn-dash').addEventListener('pointerdown', (ev) => { ev.preventDefault(); E().dash(); });
    $('#btn-potion').addEventListener('pointerdown', (ev) => { ev.preventDefault(); E().usePotion(); });
    $('#btn-auto').addEventListener('click', () => { E().setAuto(!E().R.auto); SFX.click(); UI.toast(E().R.auto ? '자동사냥 ON — 가장 가까운 적을 사냥합니다' : '자동사냥 OFF', ''); });
    for (let i = 0; i < 3; i++) {
      $(`#btn-skill${i + 1}`).addEventListener('pointerdown', (ev) => { ev.preventDefault(); E().castSkill(i); });
    }
    $('#btn-context').addEventListener('click', () => { const it = E().R.interact; if (it) { SFX.click(); it.action(); } });

    // joystick
    const joy = $('#joystick'), knob = $('#joy-knob');
    const R = E().R;
    const joyMove = (ev) => {
      const rect = joy.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      let dx = ev.clientX - cx, dy = ev.clientY - cy;
      const max = rect.width * 0.36;
      const len = Math.hypot(dx, dy);
      const k = len > max ? max / len : 1;
      const kx = dx * k, ky = dy * k;
      knob.style.transform = 'translate(' + kx + 'px,' + ky + 'px)';
      R.joy.dx = kx / max; R.joy.dy = ky / max;
    };
    joy.addEventListener('pointerdown', (ev) => {
      ev.preventDefault(); R.joy.active = true; R.joy.id = ev.pointerId;
      try { joy.setPointerCapture(ev.pointerId); } catch (e) {}
      joyMove(ev);
    });
    joy.addEventListener('pointermove', (ev) => { if (R.joy.active && ev.pointerId === R.joy.id) joyMove(ev); });
    const joyEnd = (ev) => { if (ev.pointerId === R.joy.id) { R.joy.active = false; R.joy.dx = 0; R.joy.dy = 0; knob.style.transform = 'translate(0,0)'; } };
    joy.addEventListener('pointerup', joyEnd); joy.addEventListener('pointercancel', joyEnd);

    // keyboard
    window.addEventListener('keydown', (ev) => {
      const k = ev.key.toLowerCase();
      if (k === 'escape') {
        if (UI.confirmOpen) { closeConfirm(false); return; }
        if (UI.dialogOpen) { closeDialog(); return; }
        if (UI.modalKind) { UI.closeModal(); return; }
      }
      if (E().R.screen !== 'game' || UI.isBlocking()) return;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
      R.keys[k] = true;
      if (ev.repeat) return;
      if (k === 'j' || k === ' ') E().tryAttack();
      else if (k === 'shift') E().dash();
      else if (k === '1' || k === '2' || k === '3') E().castSkill(Number(k) - 1);
      else if (k === 'q') E().usePotion();
      else if (k === 'e') { const it = E().R.interact; if (it) it.action(); }
      else if (k === 'f') { E().setAuto(!E().R.auto); UI.toast(E().R.auto ? '자동사냥 ON' : '자동사냥 OFF', ''); }
    });
    window.addEventListener('keyup', (ev) => { R.keys[ev.key.toLowerCase()] = false; });
    window.addEventListener('blur', () => { R.keys = {}; R.joy.active = false; R.joy.dx = 0; R.joy.dy = 0; knob.style.transform = 'translate(0,0)'; });

    // prevent context menu on canvas
    $('#scene').addEventListener('contextmenu', (e) => e.preventDefault());

    showTitle();
  };

  window.UI = UI;
})();
