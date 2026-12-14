/**
 * Aligns assets/script.md (speakers + sections) with public/audio/long.srt (timings).
 * Output: src/data/generated/timeline.json
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const md = fs.readFileSync(path.join(root, "assets/script.md"), "utf8").split(/\r?\n/);
const srt = fs.readFileSync(path.join(root, "public/audio/long.srt"), "utf8").replace(/\r/g, "");

const ts = (s: string) => {
  const m = s.match(/(\d+):(\d+):(\d+)[,.](\d+)/)!;
  return +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000;
};
const norm = (s: string) => s.replace(/[\s‌‍]+/g, "");

const cues = srt.trim().split(/\n\s*\n/).map((b) => {
  const l = b.split("\n");
  const [a, z] = l[1].split("-->");
  return { start: ts(a), end: ts(z), text: l.slice(2).join(" ").trim() };
});

type Line = { idx: number; section: number; speaker: string; text: string; start: number; end: number };
const sections: { id: number; title: string; start: number; end: number }[] = [];
const lines: Line[] = [];
let sec = 0;
let ci = 0;
for (const raw of md) {
  const t = raw.trim();
  if (!t || t.startsWith("## ")) continue;
  const h = t.match(/^###\s*(\d+)\.\s*(.+)$/);
  if (h) { sec = +h[1]; sections.push({ id: sec, title: h[2], start: 0, end: 0 }); continue; }
  const m = t.match(/^@(\w+)\s+(.*)$/);
  const speaker = m ? m[1] : "narrator";
  const text = m ? m[2] : t;
  const target = norm(text);
  let acc = "", first = ci;
  while (ci < cues.length && acc.length < target.length) acc += norm(cues[ci++].text);
  if (acc !== target) throw new Error(`Alignment failed at "${text}"\n got "${acc}"`);
  lines.push({ idx: lines.length, section: sec, speaker, text, start: cues[first].start, end: cues[ci - 1].end });
}
if (ci !== cues.length) throw new Error("Unused SRT cues remain");
for (const s of sections) {
  const ls = lines.filter((l) => l.section === s.id);
  s.start = ls[0].start; s.end = ls[ls.length - 1].end;
}
const out = { duration: cues[cues.length - 1].end, sections, lines, cues };
fs.mkdirSync(path.join(root, "src/data/generated"), { recursive: true });
fs.writeFileSync(path.join(root, "src/data/generated/timeline.json"), JSON.stringify(out, null, 1));
console.log(`timeline: ${lines.length} lines, ${cues.length} cues, ${sections.length} sections`);