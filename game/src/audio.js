// Tiny WebAudio synth for Twinlight: no audio files, every sound is a few
// oscillators. The context is created lazily on the first user gesture.

let audioContext = null;
let masterGain = null;
let lastResumeAttemptMs = 0;

export function unlockAudio() {
  if (audioContext) {
    const now = performance.now();
    if (audioContext.state === 'suspended' && now - lastResumeAttemptMs > 1000) {
      lastResumeAttemptMs = now;
      audioContext.resume();
    }
    return;
  }
  const ContextClass = window.AudioContext || window.webkitAudioContext;
  if (!ContextClass) return;
  audioContext = new ContextClass();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.5;
  masterGain.connect(audioContext.destination);
}

function tone(frequency, startOffset, duration, type = 'sine', volume = 0.22) {
  if (!audioContext || audioContext.state !== 'running') return;
  const start = audioContext.currentTime + startOffset;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFindChime(streak) {
  // A rising two-note chime that climbs a step with each streak link.
  const base = 660 * Math.pow(2, Math.min(streak, 6) / 12);
  tone(base, 0, 0.28, 'sine', 0.26);
  tone(base * 1.5, 0.07, 0.34, 'sine', 0.22);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.12);
}

export function playWrongBuzz() {
  tone(160, 0, 0.22, 'square', 0.1);
  tone(120, 0.05, 0.26, 'square', 0.09);
}

export function playHintSparkle() {
  tone(1175, 0, 0.2, 'triangle', 0.16);
  tone(1568, 0.09, 0.24, 'triangle', 0.14);
  tone(2093, 0.18, 0.3, 'sine', 0.1);
}

export function playTick() {
  tone(980, 0, 0.07, 'square', 0.05);
}

export function playSceneFanfare() {
  [523, 659, 784, 1047].forEach((note, i) => tone(note, i * 0.11, 0.42, 'triangle', 0.22));
  tone(1319, 0.46, 0.55, 'sine', 0.18);
}

export function playTimeUp() {
  [392, 330, 262].forEach((note, i) => tone(note, i * 0.16, 0.4, 'triangle', 0.2));
}
