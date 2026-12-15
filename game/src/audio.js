// audio.js — tiny WebAudio bleeps, no assets.
let ctx = null;
function ac() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; }
function tone(freq, dur, type, gain, when = 0) {
  try { const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + when;
    o.type = type; o.frequency.setValueAtTime(freq, t); g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + dur); } catch (e) { /* silent */ }
}
export const sfx = {
  found(streak) { tone(660 + streak * 70, 0.16, "triangle", 0.16); tone(990 + streak * 70, 0.22, "sine", 0.13, 0.07); },
  wrong() { tone(150, 0.22, "sawtooth", 0.09); },
  hint() { tone(1180, 0.14, "sine", 0.11); tone(1560, 0.18, "sine", 0.1, 0.1); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, "triangle", 0.15, i * 0.12)); },
  click() { tone(440, 0.06, "square", 0.05); },
};
