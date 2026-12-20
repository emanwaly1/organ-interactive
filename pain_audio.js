// Opt-in synthesized Web Audio API pain-intensity cue helper.
// Zero audio files required. Always OFF by default; requires an explicit user gesture.
export function createPainAudio() {
  let ctx = null;
  let timer = null;
  let enabled = false;
  let level = -1; // -1 silent, 0 Annoying, 1 Hurtful, 2 Disabling, 3 Excruciating
  const activeGains = new Set();

  const PROFILES = [
    // 0: Annoying — soft single low pulse
    { periodMs: 1900, tones: [{ f: 240, d: 0.14, delay: 0, gain: 0.042, type: 'sine' }] },
    // 1: Hurtful — soft double pulse
    { periodMs: 1350, tones: [{ f: 330, d: 0.11, delay: 0, gain: 0.058, type: 'sine' }, { f: 330, d: 0.11, delay: 0.19, gain: 0.048, type: 'sine' }] },
    // 2: Disabling — rhythmic soft fifth
    { periodMs: 900, tones: [{ f: 440, d: 0.14, delay: 0, gain: 0.065, type: 'triangle' }, { f: 659.25, d: 0.16, delay: 0.16, gain: 0.048, type: 'sine' }] },
    // 3: Excruciating — rapid clinical filtered pulse (ear-safe, non-graphic)
    { periodMs: 550, tones: [{ f: 587.33, d: 0.10, delay: 0, gain: 0.072, type: 'triangle' }, { f: 880, d: 0.10, delay: 0.12, gain: 0.055, type: 'sine' }] }
  ];

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch (_) {
      ctx = null;
    }
    return ctx;
  }

  function silenceActive() {
    if (!ctx) return;
    const now = ctx.currentTime;
    activeGains.forEach((g) => {
      try {
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value || 0.0001), now);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.04);
      } catch (_) {}
    });
    activeGains.clear();
  }

  function playBurst() {
    if (!enabled || level < 0 || level > 3 || document.hidden) return;
    const ac = ensureContext();
    if (!ac) return;
    const prof = PROFILES[level];
    const now = ac.currentTime;

    prof.tones.forEach((t) => {
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = t.type;
      osc.frequency.setValueAtTime(t.f, now + t.delay);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now + t.delay);
      gain.gain.setValueAtTime(0.0001, now + t.delay);
      gain.gain.linearRampToValueAtTime(t.gain, now + t.delay + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t.delay + t.d + 0.04);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);

      activeGains.add(gain);
      osc.onended = () => activeGains.delete(gain);
      osc.start(now + t.delay);
      osc.stop(now + t.delay + t.d + 0.06);
    });
  }

  function clearTimer() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restart() {
    clearTimer();
    silenceActive();
    if (!enabled || level < 0 || level > 3 || document.hidden) return;
    playBurst();
    timer = setInterval(playBurst, PROFILES[level].periodMs);
  }

  function stop() {
    clearTimer();
    silenceActive();
  }

  function setEnabled(on) {
    enabled = !!on;
    if (enabled) {
      ensureContext();
      restart();
    } else {
      stop();
    }
    return enabled;
  }

  function setLevel(nextLevel) {
    const clamped = Number.isFinite(nextLevel) ? Math.max(-1, Math.min(3, Math.round(nextLevel))) : -1;
    if (clamped === level && (timer !== null) === (enabled && clamped >= 0)) return;
    level = clamped;
    if (enabled) restart();
  }

  const onVis = () => {
    if (document.hidden) stop();
    else if (enabled && level >= 0) restart();
  };
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('pagehide', stop);

  return {
    isEnabled: () => enabled,
    getLevel: () => level,
    setEnabled,
    setLevel,
    stop,
    destroy: () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', stop);
      if (ctx) { try { ctx.close(); } catch (_) {} ctx = null; }
    }
  };
}
