/**
 * Runs Rhubarb Lip Sync in PHONETIC mode (language independent => works for Bangla).
 *   RHUBARB_BIN=/path/to/rhubarb npm run lipsync
 * Output: src/data/generated/lipsync.json  ({mouthCues:[{start,end,value}]})
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const bin = process.env.RHUBARB_BIN || "rhubarb";
const wav = path.join(root, "public/audio/long.wav");
const out = path.join(root, "src/data/generated/lipsync.json");
const tmp = path.join(os.tmpdir(), "rhubarb_in.wav");

fs.mkdirSync(path.dirname(out), { recursive: true });
// Rhubarb likes 16-bit PCM; normalise first.
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", wav, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", tmp]);
execFileSync(bin, ["-r", "phonetic", "-f", "json", "--extendedShapes", "GHX", "-q", tmp, "-o", out], { stdio: "inherit" });
const j = JSON.parse(fs.readFileSync(out, "utf8"));
console.log(`rhubarb phonetic: ${j.mouthCues.length} cues, ${j.metadata.duration}s`);