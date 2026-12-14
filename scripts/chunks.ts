/** Prints a GitHub-Actions matrix of frame ranges. Duration is read from the REAL audio with ffprobe. */
import { execFileSync } from "node:child_process";
import path from "node:path";

const FPS = 60;
const n = Math.max(1, Number(process.env.CHUNKS ?? 8));
const wav = path.resolve(import.meta.dirname, "../public/audio/long.wav");
const sec = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]).toString());
const total = Math.ceil(sec * FPS);
const size = Math.ceil(total / n);
const include = Array.from({ length: n }, (_, i) => ({ idx: String(i).padStart(2, "0"), start: i * size, end: Math.min(total - 1, (i + 1) * size - 1) })).filter((c) => c.start <= c.end);
console.error(`total=${total} seconds=${sec}`);
console.log(JSON.stringify({ include }));