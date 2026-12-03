// Every sound Wordfall makes is a short WebAudio synth note, made up on the
// spot: no audio files, no network. The first user gesture creates the
// context, so browsers allow it; until then every call is a silent no-op.
let context = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function audio() {
  if (context === null) {
    try {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
    } catch {
      return null;
    }
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function note(frequency, startIn, length, type, gain) {
  const ctx = audio();
  if (ctx === null || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  const t = ctx.currentTime + startIn;
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

/** A caught letter: one bright blip, higher when the tray is nearly full. */
export function soundCatch(trayCount) {
  note(520 + trayCount * 40, 0, 0.09, 'triangle', 0.12);
}

/** A banked word: a little rising arpeggio. */
export function soundWord() {
  [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.07, 0.16, 'sine', 0.14));
}

/** A word that is not a word: a low dull buzz. */
export function soundBad() {
  note(140, 0, 0.22, 'sawtooth', 0.08);
  note(110, 0.05, 0.22, 'sawtooth', 0.06);
}

/** A new level: a quick fanfare. */
export function soundLevel() {
  [392, 523, 659, 784].forEach((f, i) => note(f, i * 0.06, 0.2, 'triangle', 0.13));
}

/** The run ends: notes falling down the scale. */
export function soundOver() {
  [392, 330, 262, 196].forEach((f, i) => note(f, i * 0.12, 0.3, 'sine', 0.13));
}

/** A button click or a discarded letter: a soft tick. */
export function soundClick() {
  note(700, 0, 0.05, 'square', 0.05);
}
