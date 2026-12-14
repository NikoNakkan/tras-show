// Studio sounds, synthesized (no recordings, no rights to worry about).
import { audio, noiseBuffer } from "./engine";

const now = () => audio().ctx.currentTime + 0.02;

function env(g: GainNode, at: number, peak: number, attack: number, hold: number, release: number): void {
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(peak, at + attack);
  g.gain.setValueAtTime(peak, at + attack + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + hold + release);
}

function tone(type: OscillatorType, hz: number, at: number, len: number, peak: number, detune = 0): void {
  const { ctx, out } = audio();
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.value = hz;
  o.detune.value = detune;
  const g = ctx.createGain();
  env(g, at, peak, 0.01, len * 0.6, len * 0.4);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + len + 0.05);
}

/** One hand clap: a short burst of band-passed noise. */
function clap(at: number, level: number): void {
  const { ctx, out } = audio();
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(0.08);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 900 + Math.random() * 1600;
  band.Q.value = 1.2;
  const g = ctx.createGain();
  env(g, at, level, 0.002, 0.005, 0.05);
  src.connect(band).connect(g).connect(out);
  src.start(at);
}

export function applause(seconds = 4): void {
  const t = now();
  const claps = Math.floor(seconds * 70);
  for (let i = 0; i < claps; i++) {
    const at = t + Math.random() * seconds;
    // Swells in, holds, fades: louder in the middle of the applause.
    const shape = Math.sin((Math.PI * (at - t)) / seconds);
    clap(at, 0.05 + 0.25 * shape * Math.random());
  }
}

export function boo(): void {
  const { ctx, out } = audio();
  const t = now();
  for (let v = 0; v < 7; v++) {
    const o = ctx.createOscillator();
    o.type = "sawtooth";
    const base = 110 + Math.random() * 60;
    o.frequency.setValueAtTime(base, t);
    o.frequency.linearRampToValueAtTime(base * 0.75, t + 2);
    const vowel = ctx.createBiquadFilter(); // "ooo"
    vowel.type = "lowpass";
    vowel.frequency.value = 500;
    const g = ctx.createGain();
    env(g, t + Math.random() * 0.2, 0.06, 0.25, 1.2, 0.6);
    o.connect(vowel).connect(g).connect(out);
    o.start(t);
    o.stop(t + 2.3);
  }
}

export function airhorn(): void {
  const t = now();
  for (const [start, len] of [
    [0, 0.25],
    [0.32, 0.25],
    [0.64, 0.9],
  ]) {
    for (const [hz, det] of [
      [233, 0],
      [233, 12],
      [349, -8],
      [466, 6],
    ]) {
      tone("sawtooth", hz, t + start, len, 0.06, det);
    }
  }
}

export function drumroll(seconds = 2.2): void {
  const t = now();
  const hits = Math.floor(seconds * 22);
  for (let i = 0; i < hits; i++) {
    const at = t + (i / hits) * seconds;
    clap(at, 0.06 + 0.18 * (i / hits)); // crescendo
  }
  // Crash at the end.
  const { ctx, out } = audio();
  const crash = ctx.createBufferSource();
  crash.buffer = noiseBuffer(1.6);
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 3500;
  const g = ctx.createGain();
  env(g, t + seconds, 0.5, 0.005, 0.05, 1.4);
  crash.connect(hp).connect(g).connect(out);
  crash.start(t + seconds);
}

export function ding(): void {
  const t = now();
  tone("sine", 1318, t, 0.7, 0.25);
  tone("sine", 1975, t + 0.12, 0.9, 0.2);
}

export function buzzer(): void {
  const t = now();
  tone("square", 98, t, 0.8, 0.12);
  tone("square", 104, t, 0.8, 0.1);
}

export function fanfare(): void {
  const t = now();
  const notes: [number, number, number][] = [
    [523, 0, 0.14],
    [659, 0.15, 0.14],
    [784, 0.3, 0.14],
    [1046, 0.45, 0.6],
  ];
  for (const [hz, at, len] of notes) {
    tone("sawtooth", hz, t + at, len, 0.07);
    tone("square", hz / 2, t + at, len, 0.04);
  }
}

/** Short whoosh for title cards. */
export function whoosh(): void {
  const { ctx, out } = audio();
  const t = now();
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(0.7);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 2;
  band.frequency.setValueAtTime(300, t);
  band.frequency.exponentialRampToValueAtTime(4000, t + 0.5);
  const g = ctx.createGain();
  env(g, t, 0.35, 0.15, 0.1, 0.35);
  src.connect(band).connect(g).connect(out);
  src.start(t);
}

/** Soft tick for the last seconds of the countdown. */
export function tick(urgent: boolean): void {
  tone("square", urgent ? 1400 : 1000, now(), 0.05, 0.08);
}
