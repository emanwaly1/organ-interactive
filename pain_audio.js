// Opt-in synthesized cue helper. OFF by default. Needs a user gesture to enable.
// One short cue per call, no loops, no audio files.
// Intensity is carried by pitch and rhythm only, never by volume (same peak for every level).
//
// Levels: 0 Annoying, 1 Hurtful, 2 Disabling, 3 Excruciating
//   play(2)        -> one cue
//   play([2, 3])   -> a sequence, e.g. Segment I (Disabling, then Excruciating)
//   setLevel(n)    -> backward-compatible alias: plays once (no loop); setLevel(-1) stops
export function createPainAudio() {
  let ctx = null;
  let enabled = false;
  let playing = false;
  let doneTimer = null;
  let lastRequest = null;
  let lastPlayMs = 0;
  const MIN_INTERVAL = 150; // ms
  const gains = new Set();

  const PEAK = 0.05;   // identical for every cue (about -26 dB full scale)
  const GAP = 0.45;    // seconds of silence between cues in a sequence
  const CUES = [
    { f: 240, at: [0],                         d: 0.30 }, // 0 Annoying: one soft low tone
    { f: 330, at: [0, 0.34],                   d: 0.22 }, // 1 Hurtful: two tones
    { f: 440, at: [0, 0.26, 0.52],             d: 0.18 }, // 2 Disabling: three tones
    { f: 660, at: [0, 0.14, 0.28, 0.42, 0.56], d: 0.09 }  // 3 Excruciating: five quick pulses
  ];

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (_) { ctx = null; }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function fadeAll() {
    if (!ctx) return;
    const now = ctx.currentTime;
    gains.forEach((g) => {
      try {
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value || 0.0001), now);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.04);
      } catch (_) {}
    });
    gains.clear();
  }

  function stop() {
    if (doneTimer !== null) { clearTimeout(doneTimer); doneTimer = null; }
    fadeAll();
    playing = false;
  }

  function schedule(ac, level, start) {
    const cue = CUES[level];
    let end = start;
    cue.at.forEach((offset) => {
      const t0 = start + offset;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(cue.f, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(PEAK, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + cue.d + 0.04);
      osc.connect(gain);
      gain.connect(ac.destination);
      gains.add(gain);
      osc.onended = () => gains.delete(gain);
      osc.start(t0);
      osc.stop(t0 + cue.d + 0.06);
      end = Math.max(end, t0 + cue.d + 0.06);
    });
    return end;
  }

  // levels: one level (0..3) or an array such as [2, 3]
  // A new call INTERRUPTS the current cue (so the sound follows the user's last action).
  // Calls closer than MIN_INTERVAL ms apart are ignored (protects against slider spam).
  function play(levels) {
    const list = (Array.isArray(levels) ? levels : [levels])
      .filter((l) => Number.isInteger(l) && l >= 0 && l <= 3);
    if (!list.length) return false;
    lastRequest = list;                       // remembered, so enabling can replay it
    if (!enabled || document.hidden) return false;
    const nowMs = performance.now();
    if (nowMs - lastPlayMs < MIN_INTERVAL) return false;
    const ac = ensureContext();
    if (!ac) return false;
    stop();                                   // cut the previous cue (40 ms fade)
    lastPlayMs = nowMs;
    let t = ac.currentTime + 0.05;
    list.forEach((l, i) => { t = schedule(ac, l, t); if (i < list.length - 1) t += GAP; });
    playing = true;
    doneTimer = setTimeout(() => { playing = false; doneTimer = null; },
      Math.ceil((t - ac.currentTime) * 1000) + 50);
    return true;
  }

  // Turning sound on plays the last requested cue once, so the user hears it react.
  function setEnabled(on) {
    enabled = !!on;
    if (enabled) {
      ensureContext();
      if (lastRequest) { lastPlayMs = 0; play(lastRequest); }
    } else {
      stop();
    }
    return enabled;
  }

  // For a "Play cue" / "Hear it again" button: replays the last cue on demand.
  function replay() {
    if (!lastRequest) return false;
    lastPlayMs = 0;
    return play(lastRequest);
  }

  // Backward-compatible alias for old callers: plays ONCE, never loops.
  function setLevel(level) {
    if (!Number.isInteger(level) || level < 0) { stop(); return; }
    play(level);
  }
  // Note: setLevel(-1) stops the cue but keeps the last request for replay().

  const onVis = () => { if (document.hidden) stop(); };
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('pagehide', stop);

  return {
    isEnabled: () => enabled,
    setEnabled,
    play,
    setLevel,
    replay,
    stop,
    destroy: () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', stop);
      if (ctx) { try { ctx.close(); } catch (_) {} ctx = null; }
    }
  };
}
