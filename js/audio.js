/* =====================================================================
   Seventy-Two — Web Audio SFX (no assets; pure synth). Default OFF.
   ===================================================================== */
(function () {
  const A = { ctx: null, enabled: false, master: null };

  function ensure() {
    if (!A.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      A.ctx = new AC();
      A.master = A.ctx.createGain();
      A.master.gain.value = 0.5;
      A.master.connect(A.ctx.destination);
    }
    if (A.ctx.state === 'suspended') A.ctx.resume();
    return A.ctx;
  }

  function tone(freq, dur, type, gain, slideTo, delay) {
    if (!A.enabled) return;
    const c = ensure(); if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.15, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(A.master);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }

  function noise(dur, gain, freq, q, delay, type) {
    if (!A.enabled) return;
    const c = ensure(); if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 1;
    const g = c.createGain(); g.gain.setValueAtTime(gain || 0.2, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(A.master);
    src.start(t0);
  }

  const SFX = {
    setEnabled(v) { A.enabled = !!v; if (v) ensure(); },
    isEnabled() { return A.enabled; },
    click() { tone(520, 0.05, 'triangle', 0.08); },
    uiOpen() { tone(330, 0.07, 'sine', 0.09); tone(495, 0.09, 'sine', 0.07, null, 0.04); },
    uiClose() { tone(360, 0.07, 'sine', 0.07, 240); },
    slash() { noise(0.12, 0.2, 2600, 1.2); tone(420, 0.08, 'square', 0.03, 180); },
    slashHeavy() { noise(0.18, 0.28, 1500, 1); tone(180, 0.14, 'sawtooth', 0.07, 70); },
    hit() { noise(0.07, 0.22, 900, 1.5); tone(160, 0.08, 'square', 0.06, 90); },
    crit() { noise(0.1, 0.3, 2400, 1.2); tone(720, 0.12, 'triangle', 0.1, 300); tone(1080, 0.14, 'sine', 0.08, null, 0.02); },
    hurt() { tone(200, 0.16, 'sawtooth', 0.1, 80); noise(0.12, 0.16, 500, 1); },
    dash() { noise(0.16, 0.18, 700, 0.8, 0, 'lowpass'); tone(300, 0.12, 'sine', 0.05, 620); },
    kill() { tone(140, 0.2, 'triangle', 0.08, 60); noise(0.15, 0.15, 400, 1); },
    coin() { tone(1320, 0.06, 'triangle', 0.07); tone(1760, 0.1, 'triangle', 0.07, null, 0.05); },
    potion() { tone(420, 0.12, 'sine', 0.1, 760); tone(760, 0.15, 'sine', 0.08, 980, 0.1); },
    levelup() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, null, i * 0.09)); },
    // ---- skill sounds (all distinct) ----
    skillPoison() { noise(0.5, 0.26, 340, 0.7, 0, 'lowpass'); tone(130, 0.45, 'sawtooth', 0.06, 80); noise(0.3, 0.14, 900, 2, 0.1); },
    skillHeal() { [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.3, 'sine', 0.09, null, i * 0.06)); tone(440, 0.5, 'sine', 0.06); },
    skillShield() { tone(220, 0.5, 'sine', 0.1, 440); tone(550, 0.45, 'triangle', 0.07, 660, 0.05); noise(0.3, 0.08, 3200, 3); },
    skillWheel() { tone(280, 0.5, 'triangle', 0.08, 520); noise(0.4, 0.1, 1400, 2); tone(700, 0.3, 'sine', 0.05, 900, 0.12); },
    skillPierce() { noise(0.26, 0.3, 1800, 1.2); tone(880, 0.18, 'sawtooth', 0.08, 160); tone(240, 0.2, 'square', 0.06, 90, 0.06); },
    skillDuel() { tone(620, 0.28, 'square', 0.09, 180); noise(0.22, 0.3, 2600, 2); tone(110, 0.3, 'triangle', 0.1, 70, 0.04); },
    skillGaze() { tone(1560, 0.16, 'sine', 0.1, 2100); tone(1040, 0.3, 'sine', 0.07, 780, 0.06); },
    skillTwilight() { tone(160, 0.7, 'sawtooth', 0.08, 110); tone(330, 0.6, 'sine', 0.07, 220); [0, .12, .24].forEach(d => tone(880 - d * 900, 0.3, 'sine', 0.06, 660, d)); noise(0.5, 0.12, 600, 1); },
    skillJudgment() {
      noise(0.2, 0.32, 1700, 1.1); tone(200, 0.16, 'sawtooth', 0.1, 90);                 // physical
      noise(0.28, 0.34, 3800, 2.4, 0.22); tone(1400, 0.22, 'square', 0.06, 300, 0.22);   // lightning
      noise(0.42, 0.28, 320, 0.7, 0.46, 'lowpass'); tone(120, 0.36, 'sawtooth', 0.08, 70, 0.46); // poison
    },
    skillStealth() { noise(0.35, 0.16, 600, 0.8, 0, 'lowpass'); tone(700, 0.3, 'sine', 0.07, 180); tone(1200, 0.2, 'sine', 0.04, 400, 0.08); },
    contractTry() { tone(300, 0.35, 'sine', 0.08, 600); noise(0.2, 0.1, 2000, 3); },
    contractSuccess() { [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.36, 'triangle', 0.11, null, i * 0.075)); noise(0.5, 0.1, 4000, 2, 0.1); },
    contractFail() { tone(330, 0.3, 'sawtooth', 0.09, 110); tone(220, 0.4, 'sawtooth', 0.08, 70, 0.12); },
    bossRoar() { noise(0.6, 0.34, 240, 0.7, 0, 'lowpass'); tone(90, 0.6, 'sawtooth', 0.1, 55); },
    buy() { tone(880, 0.08, 'triangle', 0.08); tone(1320, 0.12, 'triangle', 0.08, null, 0.07); },
    gate() { noise(0.7, 0.25, 180, 0.7, 0, 'lowpass'); tone(70, 0.7, 'sine', 0.12, 45); },
    encounter() { tone(520, 0.12, 'sine', 0.08); tone(780, 0.16, 'sine', 0.08, null, 0.1); },
  };

  window.SFX = SFX;
})();
