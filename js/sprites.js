/* =====================================================================
   Seventy-Two — sprites (pixel sprite renderer + procedural silhouettes)
   ===================================================================== */
(function () {
  const CHARSET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const SPR = { img: {}, white: {}, w: {}, h: {} };

  function buildSprites() {
    const SRC = window.SEVENTY_TWO_SPRITES || {};
    for (const name in SRC) {
      const sp = SRC[name];
      const c = document.createElement('canvas');
      c.width = sp.w; c.height = sp.h;
      const g = c.getContext('2d');
      const cw = document.createElement('canvas');
      cw.width = sp.w; cw.height = sp.h;
      const gw = cw.getContext('2d');
      const pal = sp.pal;
      for (let y = 0; y < sp.h; y++) {
        const row = sp.rows[y];
        for (let x = 0; x < row.length; x++) {
          const ch = row[x];
          if (ch === '.') continue;
          const idx = CHARSET.indexOf(ch);
          if (idx < 0 || idx >= pal.length) continue;
          g.fillStyle = pal[idx];
          g.fillRect(x, y, 1, 1);
          gw.fillStyle = '#ffffff';
          gw.fillRect(x, y, 1, 1);
        }
      }
      SPR.img[name] = c; SPR.white[name] = cw;
      SPR.w[name] = sp.w; SPR.h[name] = sp.h;
    }
  }

  function draw(ctx, name, x, y, o) {
    const img = SPR.img[name];
    if (!img) return;
    o = o || {};
    const s = o.scale || 1;
    const w = img.width * s, h = img.height * s;
    const alpha = o.alpha != null ? o.alpha : 1;
    const dy = Math.round(y - h + (o.oY || 0) + (o.bob || 0));
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = alpha;
    if (o.flip) {
      ctx.translate(Math.round(x), 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, Math.round(-w / 2), dy, w, h);
      if (o.flash > 0) {
        ctx.globalAlpha = alpha * Math.min(1, o.flash);
        ctx.drawImage(SPR.white[name], Math.round(-w / 2), dy, w, h);
      }
    } else {
      ctx.drawImage(img, Math.round(x - w / 2), dy, w, h);
      if (o.flash > 0) {
        ctx.globalAlpha = alpha * Math.min(1, o.flash);
        ctx.drawImage(SPR.white[name], Math.round(x - w / 2), dy, w, h);
      }
    }
    ctx.restore();
  }

  // ---------------- procedural silhouettes for un-contracted demons ----------------
  const shadowCache = {};
  function hashSeed(n) { let s = n * 2654435761 % 4294967296; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }

  function getShadow(demon) {
    if (shadowCache[demon.n]) return shadowCache[demon.n];
    const W = 72, H = 72;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const rnd = hashSeed(demon.n * 97 + 13);
    const cx = W / 2, by = H - 6;
    const col = '#39404d';
    const colHi = '#49525f';
    g.fillStyle = col;
    const form = demon.form;
    const tall = form === 'nobleF' || form === 'nobleM' || form === 'knight' || form === 'female';
    // body
    if (form === 'beast') {
      g.beginPath(); g.ellipse(cx, by - 16, 22 + rnd() * 4, 12 + rnd() * 2, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx + (rnd() - .5) * 10, by - 30, 11, 10, 0, 0, Math.PI * 2); g.fill();
      // ears/horns
      g.beginPath(); g.moveTo(cx - 8, by - 38); g.lineTo(cx - 13, by - 48); g.lineTo(cx - 2, by - 40); g.fill();
      g.beginPath(); g.moveTo(cx + 8, by - 38); g.lineTo(cx + 13, by - 48); g.lineTo(cx + 2, by - 40); g.fill();
      // tail
      g.beginPath(); g.moveTo(cx + 20, by - 16); g.quadraticCurveTo(cx + 32, by - 22, cx + 28, by - 34); g.lineTo(cx + 24, by - 32); g.quadraticCurveTo(cx + 26, by - 22, cx + 18, by - 18); g.fill();
    } else if (form === 'monster' || form === 'aberration') {
      g.beginPath(); g.ellipse(cx, by - 20, 24, 20, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx - 12 + rnd() * 4, by - 40, 9, 9, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx + 12 - rnd() * 4, by - 42, 9, 9, 0, 0, Math.PI * 2); g.fill();
      if (rnd() > .35) { g.beginPath(); g.ellipse(cx, by - 46, 8, 8, 0, 0, Math.PI * 2); g.fill(); }
      // horns
      g.beginPath(); g.moveTo(cx - 18, by - 46); g.lineTo(cx - 24, by - 60); g.lineTo(cx - 12, by - 48); g.fill();
      g.beginPath(); g.moveTo(cx + 18, by - 46); g.lineTo(cx + 24, by - 60); g.lineTo(cx + 12, by - 48); g.fill();
      // claws
      g.beginPath(); g.moveTo(cx - 24, by - 14); g.lineTo(cx - 30, by - 2); g.lineTo(cx - 18, by - 4); g.fill();
      g.beginPath(); g.moveTo(cx + 24, by - 14); g.lineTo(cx + 30, by - 2); g.lineTo(cx + 18, by - 4); g.fill();
    } else if (form === 'knight') {
      // helmet + shoulders + lance
      g.beginPath(); g.ellipse(cx, by - 50, 10, 11, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(cx - 14, by - 38); g.lineTo(cx + 14, by - 38); g.lineTo(cx + 18, by - 8); g.lineTo(cx - 18, by - 8); g.fill();
      g.fillRect(cx - 22, by - 38, 8, 26); g.fillRect(cx + 14, by - 38, 8, 26);
      g.fillRect(cx - 14, by - 8, 10, 8); g.fillRect(cx + 4, by - 8, 10, 8);
      g.fillRect(cx + 24, by - 66, 3, 64);            // lance
      g.beginPath(); g.moveTo(cx + 25.5, by - 72); g.lineTo(cx + 30, by - 62); g.lineTo(cx + 21, by - 62); g.fill(); // spearhead
      g.fillRect(cx - 12, by - 58, 24, 4);             // pauldrons
    } else if (form === 'nobleF' || form === 'female') {
      // long hair + crown + gown + wings (nobleF)
      if (form === 'nobleF') {
        g.beginPath(); g.moveTo(cx - 10, by - 40); g.quadraticCurveTo(cx - 36, by - 56, cx - 34, by - 26); g.quadraticCurveTo(cx - 24, by - 30, cx - 12, by - 20); g.fill();
        g.beginPath(); g.moveTo(cx + 10, by - 40); g.quadraticCurveTo(cx + 36, by - 56, cx + 34, by - 26); g.quadraticCurveTo(cx + 24, by - 30, cx + 12, by - 20); g.fill();
      }
      g.beginPath(); g.ellipse(cx, by - 50, 11, 12, 0, 0, Math.PI * 2); g.fill();     // hair/head
      g.beginPath(); g.moveTo(cx - 14, by - 40); g.lineTo(cx + 14, by - 40); g.lineTo(cx + 22, by - 2); g.lineTo(cx - 22, by - 2); g.fill(); // gown
      g.beginPath(); g.arc(cx, by - 42, 5, Math.PI, 0); g.fill(); // shoulders
      if (form === 'nobleF') {
        g.beginPath(); g.moveTo(cx - 8, by - 60); g.lineTo(cx - 12, by - 68); g.lineTo(cx - 4, by - 62); g.lineTo(cx, by - 70); g.lineTo(cx + 4, by - 62); g.lineTo(cx + 12, by - 68); g.lineTo(cx + 8, by - 60); g.fill(); // crown
      }
      // long hair behind
      g.beginPath(); g.moveTo(cx - 12, by - 54); g.quadraticCurveTo(cx - 16, by - 30, cx - 10, by - 22); g.lineTo(cx - 6, by - 24); g.quadraticCurveTo(cx - 10, by - 36, cx - 8, by - 52); g.fill();
      g.beginPath(); g.moveTo(cx + 12, by - 54); g.quadraticCurveTo(cx + 16, by - 30, cx + 10, by - 22); g.lineTo(cx + 6, by - 24); g.quadraticCurveTo(cx + 10, by - 36, cx + 8, by - 52); g.fill();
    } else if (form === 'nobleM') {
      g.beginPath(); g.ellipse(cx, by - 52, 10, 11, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(cx - 12, by - 42); g.lineTo(cx + 12, by - 42); g.lineTo(cx + 18, by - 6); g.lineTo(cx - 18, by - 6); g.fill();
      g.beginPath(); g.moveTo(cx - 8, by - 62); g.lineTo(cx - 11, by - 70); g.lineTo(cx - 3, by - 64); g.lineTo(cx, by - 72); g.lineTo(cx + 3, by - 64); g.lineTo(cx + 11, by - 70); g.lineTo(cx + 8, by - 62); g.fill();
      // cloak
      g.beginPath(); g.moveTo(cx - 14, by - 40); g.lineTo(cx - 24, by - 8); g.lineTo(cx - 12, by - 10); g.fill();
      g.beginPath(); g.moveTo(cx + 14, by - 40); g.lineTo(cx + 24, by - 8); g.lineTo(cx + 12, by - 10); g.fill();
    } else if (form === 'avian') {
      g.beginPath(); g.ellipse(cx, by - 28, 10, 18, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx, by - 48, 8, 8, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(cx - 10, by - 30); g.quadraticCurveTo(cx - 34, by - 48, cx - 30, by - 20); g.quadraticCurveTo(cx - 22, by - 26, cx - 10, by - 22); g.fill();
      g.beginPath(); g.moveTo(cx + 10, by - 30); g.quadraticCurveTo(cx + 34, by - 48, cx + 30, by - 20); g.quadraticCurveTo(cx + 22, by - 26, cx + 10, by - 22); g.fill();
      g.fillRect(cx - 12, by - 8, 4, 8); g.fillRect(cx + 8, by - 8, 4, 8);
      g.beginPath(); g.moveTo(cx + 7, by - 48); g.lineTo(cx + 16, by - 44); g.lineTo(cx + 7, by - 42); g.fill();
    } else { // serpent / fallback
      g.beginPath(); g.ellipse(cx, by - 14, 22, 11, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx - 10, by - 26, 12, 10, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(cx + 16, by - 20); g.quadraticCurveTo(cx + 34, by - 34, cx + 26, by - 48); g.lineTo(cx + 20, by - 44); g.quadraticCurveTo(cx + 26, by - 30, cx + 12, by - 24); g.fill();
    }
    // deterministic rune glow eyes / small highlight for uniqueness
    g.fillStyle = colHi;
    const ex = cx + (form === 'beast' ? 3 : 0);
    const ey = by - (form === 'beast' ? 30 : (form === 'monster' || form === 'aberration' ? 42 : (form === 'knight' ? 52 : 50)));
    g.fillRect(ex - 4, ey, 2, 2);
    g.fillRect(ex + 2, ey, 2, 2);
    // random accent per demon (sigil dot)
    const ax = cx + Math.floor((rnd() - .5) * 28);
    const ay = by - 12 - Math.floor(rnd() * 26);
    g.fillRect(ax, ay, 2, 2);
    shadowCache[demon.n] = c;
    return c;
  }

  // tiny item glyph canvases
  function drawItemGlyph(g, kind, x, y, s) {
    s = s || 1;
    g.save(); g.translate(x, y); g.scale(s, s); g.imageSmoothingEnabled = false;
    const px = (a, b, c, col) => { g.fillStyle = col; g.fillRect(a, b, c, 1); };
    if (kind === 'potion') {
      g.fillStyle = '#c9c2b1'; g.fillRect(3, 0, 2, 2);
      g.fillStyle = '#8a6a3b'; g.fillRect(3, 2, 2, 1);
      g.fillStyle = '#e0705f'; g.fillRect(1, 3, 6, 5);
      g.fillStyle = '#ffb1a1'; g.fillRect(2, 4, 1, 2);
      g.fillStyle = '#7e2c2a'; g.fillRect(1, 8, 6, 1);
      g.fillStyle = '#17120e'; g.fillRect(0, 3, 1, 5); g.fillRect(7, 3, 1, 5);
    } else if (kind === 'charm') {
      g.fillStyle = '#e5b75e'; g.fillRect(3, 0, 2, 1); g.fillRect(2, 1, 4, 1); g.fillRect(1, 2, 6, 4); g.fillRect(2, 6, 4, 1); g.fillRect(3, 7, 2, 1);
      g.fillStyle = '#8a6329'; g.fillRect(3, 3, 2, 2);
      g.fillStyle = '#ffe6a8'; g.fillRect(2, 2, 1, 1);
    } else if (kind === 'note') {
      g.fillStyle = '#d9c79c'; g.fillRect(1, 0, 6, 8); g.fillStyle = '#a48d62'; g.fillRect(6, 0, 1, 2); g.fillRect(5, 1, 1, 1);
      g.fillStyle = '#6b5636'; g.fillRect(2, 2, 4, 1); g.fillRect(2, 4, 4, 1); g.fillRect(2, 6, 3, 1);
    } else if (kind === 'shard') {
      g.fillStyle = '#9fc4e8'; g.fillRect(3, 0, 2, 1); g.fillRect(2, 1, 4, 1); g.fillRect(1, 2, 6, 3); g.fillRect(2, 5, 4, 2); g.fillRect(3, 7, 2, 1);
      g.fillStyle = '#e3f1ff'; g.fillRect(2, 2, 2, 2);
    } else if (kind === 'mana') {
      g.fillStyle = '#c9c2b1'; g.fillRect(3, 0, 2, 2);
      g.fillStyle = '#5b8fc2'; g.fillRect(1, 3, 6, 5);
      g.fillStyle = '#a8cdee'; g.fillRect(2, 4, 1, 2);
      g.fillStyle = '#2b4a6e'; g.fillRect(1, 8, 6, 1);
    }
    g.restore();
  }

  window.SPR = { buildSprites, draw, getShadow, SPR, drawItemGlyph, h: SPR.h, w: SPR.w, img: SPR.img };
})();
