/** Procedural sound effects -> public/sfx/*.wav (22.05kHz mono 16-bit). No external assets needed. */
import fs from "node:fs";
import path from "node:path";

const SR = 22050;
const out = path.resolve(import.meta.dirname, "../public/sfx");
fs.mkdirSync(out, { recursive: true });

let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const mk = (sec: number) => new Float32Array(Math.floor(sec * SR));
const env = (t: number, a: number, d: number) => Math.min(1, t / a) * Math.exp(-t / d);

function lowpass(x: Float32Array, k: number) { let y = 0; for (let i = 0; i < x.length; i++) { y += k * (x[i] - y); x[i] = y; } return x; }
function highpass(x: Float32Array, k: number) { let y = 0; for (let i = 0; i < x.length; i++) { y += k * (x[i] - y); x[i] -= y; } return x; }
function norm(x: Float32Array, peak = 0.9) { let m = 1e-9; for (const v of x) m = Math.max(m, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] = (x[i] / m) * peak; return x; }
function loopFade(x: Float32Array) { const n = Math.floor(0.25 * SR); for (let i = 0; i < n; i++) { const g = i / n; const j = x.length - n + i; x[i] = x[i] * g + x[j] * (1 - g); } return x.subarray(0, x.length - n); }
function save(name: string, x: Float32Array) {
  const buf = Buffer.alloc(44 + x.length * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + x.length * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2);
  fs.writeFileSync(path.join(out, name + ".wav"), buf);
}
const noise = (sec: number) => { const x = mk(sec); for (let i = 0; i < x.length; i++) x[i] = rnd(); return x; };

// rain loop
{
  // নরম বেড: নিচু ফ্রিকোয়েন্সির গুমগুম (হিস নেই)
  const bed = lowpass(noise(6), 0.06);
  // বৃষ্টির ফোঁটা: ছোট ছোট টুপ শব্দ, এলোমেলো সময়ে
  const drops = mk(6);
  for (let n = 0; n < 6 * 260; n++) {
    const start = Math.floor(((rnd() + 1) / 2) * (drops.length - 400));
    const amp = 0.25 + ((rnd() + 1) / 2) * 0.75;
    for (let i = 0; i < 360; i++) {
      const t = i / SR;
      drops[start + i] += Math.sin(2 * Math.PI * (700 + ((rnd() + 1) / 2) * 600) * t) * Math.exp(-t * 90) * amp * 0.12;
    }
  }
  const x = mk(6);
  for (let i = 0; i < x.length; i++) x[i] = bed[i] * 2.2 + drops[i];
  lowpass(x, 0.35);
  save("rain", loopFade(norm(x, 0.6)));
}
// thunder
{ const x = lowpass(noise(4.5), 0.03); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] *= env(t, 0.05, 1.1) * (1 + 0.6 * Math.sin(t * 17)); } save("thunder", norm(x, 0.95)); }
// whoosh
{ const x = noise(0.9); lowpass(x, 0.25); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] *= Math.sin(Math.PI * Math.min(1, t / 0.9)) ** 2; } save("whoosh", norm(x, 0.7)); }
// paper / note rustle
{ const x = highpass(noise(0.7), 0.3); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] *= Math.abs(rnd()) > 0.6 ? 1 : 0.15; x[i] *= env(t, 0.01, 0.25); } save("paper", norm(x, 0.5)); }
// comic boing
{ const x = mk(0.7); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / SR; ph += (2 * Math.PI * (220 + 340 * Math.abs(Math.sin(t * 9)) * Math.exp(-t * 3))) / SR; x[i] = Math.sin(ph) * env(t, 0.005, 0.25); } save("boing", norm(x, 0.7)); }
// slide whistle up (comic surprise)
{ const x = mk(0.6); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / SR; ph += (2 * Math.PI * (400 + 1500 * (t / 0.6) ** 2)) / SR; x[i] = Math.sin(ph) * (1 - t / 0.6) * Math.min(1, t / 0.02); } save("whistle", norm(x, 0.5)); }
// comic thump / hit
{ const x = mk(0.4); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / SR; ph += (2 * Math.PI * (140 * Math.exp(-t * 9) + 40)) / SR; x[i] = Math.sin(ph) * env(t, 0.002, 0.1) + rnd() * 0.15 * env(t, 0.001, 0.02); } save("thump", norm(x, 0.9)); }
// chime / reveal sparkle
{ const x = mk(2.2); [1318, 1760, 2093, 2637].forEach((f, k) => { for (let i = 0; i < x.length; i++) { const t = i - k * 0.09 * SR; if (t < 0) continue; const s = t / SR; x[i] += Math.sin(2 * Math.PI * f * s) * env(s, 0.005, 0.5) * 0.4; } }); save("chime", norm(x, 0.6)); }
// deep drone for slow emotional twist
{ const x = mk(8); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = (Math.sin(2 * Math.PI * 55 * t) + 0.5 * Math.sin(2 * Math.PI * 82.4 * t + Math.sin(t))) * Math.sin(Math.PI * t / 8) ** 2; } save("drone", norm(x, 0.5)); }
// heartbeat
{ const x = mk(1.0); for (const o of [0, 0.28]) for (let i = 0; i < 0.2 * SR; i++) { const t = i / SR; x[Math.floor(o * SR) + i] += Math.sin(2 * Math.PI * 55 * t) * env(t, 0.005, 0.05); } save("heartbeat", norm(x, 0.9)); }
// launch horn (Barishal ghat)
{ const x = mk(3.2); for (let i = 0; i < x.length; i++) { const t = i / SR; const e = Math.min(1, t / 0.15) * Math.min(1, (3.2 - t) / 0.8); x[i] = (Math.sin(2 * Math.PI * 98 * t) + 0.6 * Math.sin(2 * Math.PI * 147 * t) + 0.3 * Math.sin(2 * Math.PI * 196 * t)) * e; } save("horn", norm(x, 0.7)); }
// stomach growl
{ const x = mk(1.4); for (let i = 0; i < x.length; i++) { const t = i / SR; const f = 60 + 40 * Math.sin(t * 7) + 30 * Math.sin(t * 19); x[i] = (Math.sin(2 * Math.PI * f * t) + 0.5 * rnd()) * Math.sin(Math.PI * t / 1.4); } lowpass(x, 0.12); save("growl", norm(x, 0.8)); }
// bus engine loop
{ const x = mk(3); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = Math.sin(2 * Math.PI * 48 * t + 2 * Math.sin(2 * Math.PI * 24 * t)) * 0.6 + rnd() * 0.15; } lowpass(x, 0.15); save("engine", loopFade(norm(x, 0.6))); }
// crowd / city murmur loop
{ const x = lowpass(noise(6), 0.08); for (let i = 0; i < x.length; i++) x[i] *= 0.6 + 0.4 * Math.sin(i / 3000) * Math.sin(i / 1700); save("city", loopFade(norm(x, 0.5))); }
// rickshaw bell
{ const x = mk(1.2); for (let k = 0; k < 3; k++) for (let i = 0; i < 0.5 * SR; i++) { const t = i / SR; x[Math.floor(k * 0.14 * SR) + i] += (Math.sin(2 * Math.PI * 2600 * t) + 0.5 * Math.sin(2 * Math.PI * 3900 * t)) * env(t, 0.001, 0.15) * 0.5; } save("bell", norm(x, 0.6)); }
// phone buzz
{ const x = mk(0.9); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = Math.sin(2 * Math.PI * 160 * t) * (Math.floor(t * 6) % 2 === 0 ? 1 : 0.1) * Math.min(1, (0.9 - t) / 0.1); } save("buzz", norm(x, 0.6)); }
// phone boot ding
{ const x = mk(0.8); [880, 1318].forEach((f, k) => { for (let i = 0; i < x.length; i++) { const t = i / SR - k * 0.14; if (t < 0) continue; x[i] += Math.sin(2 * Math.PI * f * t) * env(t, 0.003, 0.2); } }); save("ding", norm(x, 0.6)); }
// footsteps
{ const x = mk(2.4); for (let s = 0; s < 6; s++) for (let i = 0; i < 0.12 * SR; i++) { const t = i / SR; x[Math.floor(s * 0.4 * SR) + i] += lowpass(noise(0.12), 0.2)[i] * env(t, 0.002, 0.03); } save("steps", norm(x, 0.7)); }
// door / car stop thud + hiss
{ const x = lowpass(noise(1.0), 0.1); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] *= env(t, 0.01, 0.3); } save("carstop", norm(x, 0.7)); }
// tick for caption-pop/tips
{ const x = mk(0.15); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = Math.sin(2 * Math.PI * 1200 * t) * env(t, 0.001, 0.025); } save("tick", norm(x, 0.5)); }
console.log("sfx written to", out);