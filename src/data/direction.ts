/**
 * Creative direction. Everything is anchored to SCRIPT LINE INDEXES (see generated/timeline.json),
 * so the staging stays glued to the real audio timing. off = seconds after the line starts.
 */
import type { CamKey, SceneDef } from "../types";

/** camera focus helper: centre world point (px,py) at zoom z */
const F = (line: number, z: number, px = 540, py = 960, off = 0, linear = false): CamKey => ({ line, off, z, x: z * (px - 540), y: z * (py - 960), linear });
const HEAD = 760; // approx head height of a standing adult at scale 1.05
const FACE = 700;

export const SCENES: SceneDef[] = [
  /* ───────── 1. HOOK · office ───────── */
  {
    id: "hook", fromLine: 0, toLine: 2, bg: "office", transition: "none",
    actors: [
      { id: "buyer", x: 250, emo: "smirk", look: "shawal" },
      { id: "shawal", variant: "manager", x: 810, flip: true, emo: "neutral", look: "buyer" },
    ],
    beats: [
      { line: 0, who: "buyer", emo: "happy", gesture: "give", comic: "none" },
      { line: 0, who: "shawal", emo: "neutral", gesture: "hold", hold: "note" },
      { line: 1, who: "shawal", emo: "proud", gesture: "hold", look: "buyer" },
      { line: 1, off: 0.1, who: "buyer", emo: "shock", gesture: "idle", fx: "question" },
      { line: 2, who: "shawal", emo: "sad", gesture: "hold", look: "down" },
      { line: 2, who: "buyer", emo: "worry", gesture: "crossed", look: "shawal" },
    ],
    camera: [F(0, 1.05, 540, 880), F(1, 1.55, 800, 800), F(2, 1.95, 780, 700, 0, true)],
    sfx: [
      { file: "city", ambient: true, vol: 0.1 },
      { file: "paper", line: 1, off: 0.3, vol: 0.4 },
      { file: "heartbeat", line: 2, off: 0.0, vol: 0.5, loop: true, dur: 3.2 },
      { file: "drone", line: 2, off: 0, vol: 0.18, dur: 8 },
    ],
    pops: [
      { line: 0, off: 0.9, text: "৫ লাখ!", x: 290, y: 520, color: "#46d39a", size: 120, rot: -8 },
      { line: 1, off: 0.1, text: "না!", x: 780, y: 480, color: "#ff5a3c", size: 150, rot: 6 },
    ],
  },
  /* ───────── 2. চাচার মশলা ───────── */
  {
    id: "chacha1", fromLine: 3, toLine: 4, bg: "office", transition: "whip",
    actors: [
      { id: "buyer", x: 300, flip: false, emo: "happy", path: [{ line: 3, off: 0.2, x: -320, dur: 1.8 }] },
      { id: "chacha", x: 330, emo: "shock", look: "buyer" },
      { id: "shawal", variant: "manager", x: 810, flip: true, emo: "worry", look: "chacha", gesture: "hold", hold: "note" },
    ],
    beats: [
      { line: 3, off: 0.0, who: "chacha", emo: "angry", gesture: "up", comic: "jump", fx: "anger" },
      { line: 3, off: 2.2, who: "chacha", emo: "cry", gesture: "head", fx: "sweat", comic: "shake" },
      { line: 3, who: "shawal", emo: "shock", look: "chacha" },
      { line: 4, who: "chacha", emo: "smirk", gesture: "point", look: "shawal", fx: "sparkle" },
      { line: 4, off: 0.1, who: "shawal", emo: "smirk", gesture: "hips", look: "chacha" },
      { line: 4, off: 2.4, who: "chacha", emo: "laugh", gesture: "talk", comic: "jump" },
    ],
    camera: [F(3, 1.1, 540, 880), F(3, 1.45, 380, 800, 0.6), F(4, 1.35, 560, 820), F(4, 1.6, 330, 760, 2.4)],
    sfx: [
      { file: "city", ambient: true, vol: 0.08 },
      { file: "boing", line: 3, off: 0.1, vol: 0.5 },
      { file: "whistle", line: 3, off: 2.3, vol: 0.35 },
      { file: "thump", line: 4, off: 0.15, vol: 0.4 },
      { file: "boing", line: 4, off: 2.5, vol: 0.4 },
    ],
    pops: [
      { line: 3, off: 0.2, text: "ধুপ!", x: 330, y: 480, color: "#ffe14a", size: 110, rot: -10, dur: 1 },
      { line: 3, off: 2.3, text: "হায় হায়!", x: 640, y: 470, color: "#ff8f8f", size: 100, rot: 7, dur: 1.4 },
    ],
  },
  /* ───────── 3a. মিরপুরের জীবন · repair shop ───────── */
  {
    id: "shop", title: "মিরপুর ১০ · পাঁচ বছর আগে", fromLine: 5, toLine: 7, bg: "shop", transition: "wash",
    actors: [
      { id: "shawal", variant: "work", x: 330, emo: "tired", look: "down" },
      { id: "boss", x: 790, flip: true, emo: "neutral", look: "shawal" },
    ],
    beats: [
      { line: 5, who: "shawal", emo: "tired", gesture: "hold", hold: "phone", look: "down" },
      { line: 5, off: 2.8, who: "shawal", emo: "worry", gesture: "idle", hold: "none" },
      { line: 6, who: "shawal", emo: "sad", gesture: "plead", look: "boss" },
      { line: 7, who: "boss", emo: "smirk", gesture: "shrug", look: "right" },
      { line: 7, off: 0.1, who: "shawal", emo: "cry", gesture: "idle", look: "down" },
    ],
    camera: [F(5, 1.05, 540, 900), F(6, 1.65, 340, 800), F(7, 1.55, 780, 800, 0.0), F(7, 1.3, 540, 860, 1.0)],
    sfx: [
      { file: "city", ambient: true, vol: 0.1 },
      { file: "buzz", line: 5, off: 2.2, vol: 0.3 },
      { file: "thump", line: 7, off: 0.9, vol: 0.4 },
    ],
    pops: [{ line: 7, off: 0.3, text: "কাইল!", x: 780, y: 520, color: "#ffffff", size: 110, rot: 5, dur: 1.2 }],
  },
  /* ───────── 3b. মিরপুর রাত ───────── */
  {
    id: "street", fromLine: 8, toLine: 9, bg: "street", transition: "fade",
    actors: [
      { id: "shawal", variant: "work", x: 330, emo: "tired", gesture: "belly", look: "down" },
      { id: "chacha", x: 770, flip: true, emo: "neutral", look: "shawal" },
    ],
    beats: [
      { line: 8, off: 3.3, who: "shawal", emo: "sad", gesture: "belly", comic: "squash" },
      { line: 9, who: "chacha", emo: "laugh", gesture: "point", look: "shawal", comic: "jump" },
      { line: 9, off: 0.1, who: "shawal", emo: "worry", gesture: "crossed", fx: "sweat", look: "chacha" },
      { line: 9, off: 3.6, who: "chacha", emo: "laugh", gesture: "talk", comic: "shake" },
    ],
    camera: [F(8, 1.0, 540, 900), F(8, 1.45, 330, 850, 3.5, true), F(9, 1.3, 560, 840)],
    sfx: [
      { file: "city", ambient: true, vol: 0.2 },
      { file: "bell", line: 8, off: 1.0, vol: 0.3 },
      { file: "growl", line: 8, off: 3.4, vol: 0.55 },
      { file: "boing", line: 9, off: 3.9, vol: 0.4 },
    ],
    pops: [{ line: 8, off: 3.4, text: "গুড়ুম গুড়ুম", x: 330, y: 600, color: "#ffffff", size: 78, rot: -5, dur: 1.5 }],
    grade: { color: "#6a78b0", alpha: 0.22 },
  },
  /* ───────── 4. বিস্কুট · footpath ───────── */
  {
    id: "footpath", title: "ফুটপাত", fromLine: 10, toLine: 14, bg: "footpath", transition: "iris",
    actors: [
      { id: "boy", variant: "child", x: 290, scale: 1.2, emo: "tired", gesture: "crossed", look: "down" },
      { id: "shawal", variant: "work", x: 790, flip: true, emo: "tired", look: "boy" },
    ],
    beats: [
      { line: 11, who: "boy", emo: "sad", gesture: "plead", look: "shawal" },
      { line: 12, who: "shawal", emo: "worry", gesture: "idle", look: "down" },
      { line: 12, off: 3.2, who: "shawal", emo: "kind", gesture: "idle", look: "boy" },
      { line: 13, who: "shawal", emo: "kind", gesture: "give", hold: "biscuit", look: "boy", fx: "heart" },
      { line: 13, off: 1.0, who: "boy", emo: "happy", gesture: "give", look: "shawal" },
      { line: 13, off: 1.9, who: "boy", emo: "happy", gesture: "hold", hold: "biscuit", fx: "sparkle" },
      { line: 13, off: 1.9, who: "shawal", emo: "smirk", gesture: "belly", hold: "none", look: "boy" },
      { line: 14, off: 0.2, who: "shawal", emo: "sad", gesture: "belly", fx: "sweat", look: "down" },
    ],
    camera: [F(10, 1.05, 540, 940), F(11, 1.55, 300, 900), F(12, 1.3, 790, 800), F(12, 2.0, 790, FACE, 3.0, true), F(13, 1.35, 540, 860), F(14, 1.7, 790, 780, 1.0)],
    sfx: [
      { file: "city", ambient: true, vol: 0.14 },
      { file: "chime", line: 12, off: 3.0, vol: 0.3 },
      { file: "paper", line: 13, off: 0.4, vol: 0.5 },
      { file: "growl", line: 14, off: 0.4, vol: 0.5 },
      { file: "horn", line: 14, off: 1.9, vol: 0.45 },
    ],
    pops: [{ line: 14, off: 1.9, text: "ভোঁওওও~", x: 780, y: 560, color: "#ffffff", size: 90, rot: -4, dur: 2 }],
  },
  /* ───────── 5. বৃষ্টির রাইত ───────── */
  {
    id: "rain", title: "বৃষ্টির রাত", fromLine: 15, toLine: 19, bg: "rain", transition: "wash",
    rain: 1, lightning: [15, 16],
    actors: [
      { id: "shawal", variant: "interview", x: 400, emo: "worry", gesture: "crossed", look: "up" },
      { id: "ma", x: 1350, flip: true, fromLine: 17, emo: "kind", look: "shawal", path: [{ line: 17, off: 0, x: 790, dur: 1.6 }] },
    ],
    beats: [
      { line: 16, who: "shawal", emo: "sad", gesture: "plead", look: "up" },
      { line: 17, off: 0.2, who: "shawal", emo: "shock", gesture: "idle", look: "right" },
      { line: 17, who: "ma", emo: "kind", gesture: "give", hold: "ticket", look: "shawal" },
      { line: 18, who: "ma", emo: "kind", gesture: "give", hold: "note", look: "shawal" },
      { line: 18, off: 1.6, who: "shawal", emo: "kind", gesture: "hold", hold: "note", look: "down" },
      { line: 18, off: 1.6, who: "ma", emo: "kind", gesture: "clasp", hold: "none", look: "shawal" },
      { line: 19, who: "shawal", emo: "tired", gesture: "hips", hold: "none", look: "down" },
    ],
    camera: [F(15, 1.05, 540, 900), F(16, 1.6, 400, 760), F(17, 1.2, 600, 860), F(18, 1.6, 620, 880, 1.2), F(19, 1.3, 400, 840)],
    sfx: [
      { file: "rain", ambient: true, vol: 0.35 },
      { file: "thunder", line: 15, off: 0.5, vol: 0.55 },
      { file: "thunder", line: 16, off: 0.5, vol: 0.6 },
      { file: "steps", line: 17, off: 0.0, vol: 0.2, dur: 2.4 },
      { file: "paper", line: 18, off: 1.4, vol: 0.4 },
    ],
    grade: { color: "#4a5a88", alpha: 0.3 },
  },
  /* ───────── 6. বাসের মইধ্যে ───────── */
  {
    id: "bus", title: "মতিঝিলগামী বাস", fromLine: 20, toLine: 25, bg: "bus", transition: "whip",
    actors: [
      { id: "shawal", variant: "interview", x: 330, sit: true, emo: "worry", look: "boss2" },
      { id: "boss2", variant: "plain", x: 740, flip: true, sit: true, emo: "worry", gesture: "tremble", look: "down" },
      { id: "chacha", x: 960, flip: true, fromLine: 25, emo: "angry", gesture: "up" },
    ],
    beats: [
      { line: 20, who: "boss2", emo: "worry", gesture: "tremble", hold: "phone", fx: "sweat" },
      { line: 21, who: "boss2", emo: "cry", gesture: "tremble", hold: "phone", look: "shawal" },
      { line: 21, off: 0.2, who: "shawal", emo: "kind", gesture: "idle", look: "boss2" },
      { line: 22, who: "shawal", emo: "worry", gesture: "hold", hold: "phone", look: "down" },
      { line: 22, off: 2.0, who: "shawal", emo: "worry", fx: "sweat" },
      { line: 23, who: "shawal", emo: "kind", gesture: "hold", hold: "tool", look: "down" },
      { line: 23, off: 2.6, who: "boss2", emo: "happy", gesture: "clasp", hold: "none", look: "shawal", fx: "sparkle" },
      { line: 23, off: 2.6, who: "shawal", emo: "happy", hold: "phone", gesture: "give" },
      { line: 24, who: "shawal", emo: "shock", gesture: "head", hold: "none", fx: "exclaim", look: "up" },
      { line: 24, off: 1.8, who: "shawal", emo: "sad", gesture: "idle", look: "down" },
      { line: 25, who: "chacha", emo: "angry", gesture: "freak", comic: "jump", fx: "anger" },
      { line: 25, off: 2.5, who: "chacha", emo: "laugh", gesture: "talk", comic: "shake" },
    ],
    camera: [F(20, 1.05, 540, 900), F(21, 1.5, 740, 820), F(22, 1.5, 330, 820), F(23, 1.95, 400, 900, 0, true), F(24, 1.25, 540, 860), F(25, 1.5, 900, 800, 0.0)],
    sfx: [
      { file: "engine", ambient: true, vol: 0.22 },
      { file: "city", ambient: true, vol: 0.1 },
      { file: "buzz", line: 21, off: 0.4, vol: 0.25 },
      { file: "ding", line: 23, off: 2.6, vol: 0.5 },
      { file: "whistle", line: 24, off: 1.6, vol: 0.3 },
      { file: "boing", line: 25, off: 0.1, vol: 0.5 },
    ],
    pops: [{ line: 25, off: 0.2, text: "ইশশশ!", x: 850, y: 470, color: "#ff8f8f", size: 110, rot: 6, dur: 1.4 }],
  },
  /* ───────── 7. প্রথম টুইস্ট · Motijheel ───────── */
  {
    id: "motijheel", title: "মতিঝিল অফিস", fromLine: 26, toLine: 27, bg: "motijheel", transition: "iris",
    actors: [
      { id: "shawal", variant: "interview", x: 120, emo: "tired", look: "down", path: [{ line: 26, off: 0.3, x: 400, dur: 4.0 }] },
      { id: "boss2", variant: "suit", x: 850, flip: true, fromLine: 27, emo: "proud", look: "shawal" },
    ],
    beats: [
      { line: 26, off: 3.4, who: "shawal", emo: "shock", gesture: "idle", look: "right" },
      { line: 27, who: "boss2", emo: "proud", gesture: "talk", look: "shawal" },
      { line: 27, who: "shawal", emo: "shock", gesture: "idle", look: "boss2", fx: "exclaim" },
      { line: 27, off: 3.0, who: "boss2", emo: "kind", gesture: "give" },
      { line: 27, off: 3.0, who: "shawal", emo: "cry", gesture: "plead" },
    ],
    camera: [F(26, 1.05, 540, 880), F(26, 1.25, 700, 860, 3.0), F(27, 1.6, 850, 780), F(27, 1.55, 400, 800, 2.4, true)],
    sfx: [
      { file: "city", ambient: true, vol: 0.16 },
      { file: "steps", line: 26, off: 0.3, vol: 0.2, dur: 2.4 },
      { file: "carstop", line: 26, off: 2.6, vol: 0.4 },
      { file: "chime", line: 27, off: 2.7, vol: 0.4 },
    ],
  },
  /* ───────── 8. দ্বিতীয় টুইস্ট · mess ───────── */
  {
    id: "mess", title: "মেস · রাত", fromLine: 28, toLine: 30, bg: "mess", transition: "fade",
    actors: [{ id: "shawal", variant: "interview", x: 730, flip: true, sit: true, emo: "tired", gesture: "hold", hold: "note", look: "down" }],
    beats: [
      { line: 28, off: 1.0, who: "shawal", emo: "worry", look: "up", gesture: "hold", hold: "note" },
      { line: 29, who: "shawal", emo: "worry", look: "down" },
      { line: 30, who: "shawal", emo: "shock", gesture: "head", hold: "none", fx: "exclaim", look: "cam" },
      { line: 30, off: 1.2, who: "shawal", emo: "cry", gesture: "plead", fx: "none" },
    ],
    camera: [F(28, 1.1, 700, 860), F(29, 1.35, 700, 800), F(30, 2.1, 730, 700, 0.3, true)],
    sfx: [
      { file: "rain", ambient: true, vol: 0.14 },
      { file: "paper", line: 28, off: 1.0, vol: 0.4 },
      { file: "drone", line: 29, off: 0, vol: 0.3, dur: 8 },
      { file: "heartbeat", line: 30, off: 0, vol: 0.45, loop: true, dur: 4 },
      { file: "chime", line: 30, off: 0.0, vol: 0.3 },
    ],
    grade: { color: "#8a7040", alpha: 0.18 },
    overlay: "noteCloseup",
  },
  /* ───────── 8b. বরিশাল লঞ্চঘাট · flashback ───────── */
  {
    id: "ghat", title: "বরিশাল লঞ্চঘাট · বহু বছর আগে", fromLine: 31, toLine: 32, bg: "ghat", transition: "flash",
    actors: [
      { id: "baba", x: 320, toLine: 31, emo: "kind", look: "girl", gesture: "give", hold: "note" },
      { id: "girl", x: 760, flip: true, scale: 1.2, toLine: 31, emo: "sad", gesture: "plead", look: "baba" },
      { id: "ma", x: 380, fromLine: 32, emo: "kind", gesture: "clasp", look: "boy" },
      { id: "boy", variant: "child", x: 760, flip: true, scale: 1.2, fromLine: 32, emo: "happy", gesture: "hold", hold: "biscuit", look: "ma" },
    ],
    beats: [
      { line: 31, off: 2.0, who: "girl", emo: "happy", gesture: "hold", hold: "note", fx: "sparkle" },
      { line: 31, off: 2.0, who: "baba", emo: "proud", gesture: "idle", hold: "none" },
      { line: 32, off: 2.0, who: "ma", emo: "happy", gesture: "clasp", fx: "heart" },
      { line: 32, off: 2.5, who: "boy", emo: "laugh", gesture: "hold", hold: "biscuit" },
    ],
    camera: [F(31, 1.25, 540, 860), F(31, 1.1, 540, 880, 4.5), F(32, 1.1, 580, 870), F(32, 1.5, 580, 760, 1.0, true)],
    sfx: [
      { file: "horn", line: 31, off: 0, vol: 0.45 },
      { file: "chime", line: 32, off: 0.2, vol: 0.4 },
      { file: "drone", line: 31, off: 0, vol: 0.2, dur: 8 },
    ],
    sepia: [{ line: 31, off: 0, v: 1 }, { line: 32, off: 0, v: 1 }, { line: 32, off: 3.0, v: 0 }],
  },
  /* ───────── 9. তৃতীয় টুইস্ট · manager's office ───────── */
  {
    id: "manager", title: "পাঁচ বছর পর", fromLine: 33, toLine: 37, bg: "office", transition: "flash",
    actors: [
      { id: "shawal", variant: "manager", x: 790, flip: true, emo: "proud", look: "left" },
      { id: "boy", variant: "grown", x: -300, fromLine: 33, emo: "worry", path: [{ line: 33, off: 2.6, x: 310, dur: 2.0 }], look: "shawal", gesture: "idle" },
    ],
    beats: [
      { line: 33, who: "shawal", emo: "proud", gesture: "crossed", look: "cam" },
      { line: 34, who: "boy", emo: "sad", gesture: "crossed", look: "down" },
      { line: 34, who: "shawal", emo: "neutral", look: "boy", gesture: "idle" },
      { line: 35, who: "boy", emo: "worry", gesture: "plead", look: "shawal" },
      { line: 36, who: "shawal", emo: "shock", gesture: "idle", look: "boy", fx: "exclaim" },
      { line: 36, who: "boy", emo: "neutral", gesture: "idle", look: "shawal" },
      { line: 37, who: "shawal", emo: "happy", gesture: "give", look: "boy", fx: "heart" },
      { line: 37, off: 1.8, who: "boy", emo: "cry", gesture: "plead", fx: "sparkle" },
    ],
    camera: [F(33, 1.05, 540, 900), F(34, 1.2, 300, 860), F(35, 1.5, 310, 780), F(36, 1.3, 790, 800), F(36, 2.0, 790, FACE, 2.0, true), F(37, 1.4, 540, 820, 0.2)],
    sfx: [
      { file: "city", ambient: true, vol: 0.08 },
      { file: "steps", line: 33, off: 2.6, vol: 0.2, dur: 2.4 },
      { file: "heartbeat", line: 36, off: 0, vol: 0.4, loop: true, dur: 3.2 },
      { file: "chime", line: 36, off: 2.6, vol: 0.45 },
    ],
    pops: [
      { line: 34, off: 0.1, text: "বাদ!", x: 300, y: 480, color: "#ff5a3c", size: 120, rot: -8, dur: 1.6 },
      { line: 34, off: 0.5, text: "বাদ!", x: 800, y: 420, color: "#ff5a3c", size: 100, rot: 7, dur: 1.4 },
    ],
  },
  /* ───────── 10. টিপস ───────── */
  {
    id: "tips", fromLine: 38, toLine: 40, bg: "office", bgVariant: "dusk", transition: "fade",
    actors: [{ id: "shawal", variant: "manager", x: 540, scale: 0.9, emo: "kind", look: "cam" }],
    beats: [
      { line: 38, who: "shawal", emo: "kind", gesture: "talk" },
      { line: 39, who: "shawal", emo: "smirk", gesture: "crossed" },
      { line: 40, who: "shawal", emo: "proud", gesture: "give" },
    ],
    camera: [F(38, 1.0, 540, 960), F(40, 1.1, 540, 920, 0, true)],
    sfx: [
      { file: "tick", line: 38, off: 0.05, vol: 0.5 },
      { file: "tick", line: 39, off: 0.05, vol: 0.5 },
      { file: "tick", line: 40, off: 0.05, vol: 0.5 },
      { file: "chime", line: 38, off: 0.0, vol: 0.25 },
    ],
    overlay: "tips",
  },
  /* ───────── 11. শেষ ───────── */
  {
    id: "end", fromLine: 41, toLine: 44, bg: "office", bgVariant: "dusk", transition: "fade",
    actors: [
      { id: "chacha", x: 300, emo: "neutral", look: "shawal" },
      { id: "shawal", variant: "manager", x: 790, flip: true, emo: "kind", look: "cam" },
    ],
    beats: [
      { line: 41, who: "shawal", emo: "kind", gesture: "give", look: "cam" },
      { line: 41, who: "chacha", emo: "kind", gesture: "hold", look: "shawal" },
      { line: 42, who: "shawal", emo: "happy", gesture: "wave", look: "cam" },
      { line: 42, who: "chacha", emo: "happy", gesture: "wave", look: "cam" },
      { line: 43, who: "chacha", emo: "smirk", gesture: "plead", look: "shawal", fx: "sparkle" },
      { line: 43, off: 0.2, who: "shawal", emo: "shock", gesture: "idle", look: "chacha" },
      { line: 43, off: 3.4, who: "chacha", emo: "laugh", gesture: "talk", comic: "jump" },
      { line: 44, who: "shawal", emo: "angry", gesture: "up", comic: "shake", fx: "anger", look: "chacha" },
      { line: 44, who: "chacha", emo: "shock", gesture: "freak", comic: "jump", fx: "stars", look: "shawal" },
    ],
    camera: [F(41, 1.05, 560, 900), F(43, 1.5, 300, 800), F(44, 1.15, 540, 860), F(44, 1.3, 540, 820, 0.6, true)],
    sfx: [
      { file: "tick", line: 42, off: 0.2, vol: 0.4 },
      { file: "chime", line: 43, off: 0.0, vol: 0.25 },
      { file: "whistle", line: 43, off: 3.2, vol: 0.3 },
      { file: "thump", line: 44, off: 0.25, vol: 0.5 },
      { file: "boing", line: 44, off: 0.6, vol: 0.5 },
    ],
    pops: [
      { line: 43, off: 3.3, text: "ফ্ল্যাট!", x: 300, y: 470, color: "#ffe14a", size: 130, rot: -7, dur: 1.4 },
      { line: 44, off: 0.3, text: "ধপাস!", x: 560, y: 560, color: "#ff5a3c", size: 130, rot: 5, dur: 1.2 },
    ],
    overlay: "endcard",
  },
];