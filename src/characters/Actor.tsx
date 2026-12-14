import React from "react";
import type { ActorDef, Emotion, Gesture, Look, Prop, SceneDef, HeadFx } from "../types";
import { CharacterSVG } from "./CharacterSVG";
import { getSpec } from "./specs";
import { EMO, type EmoP } from "./emotions";
import { lerpPose, poseFor } from "./gestures";
import { CLOSED, lineAt, lineStart, mouthAt, timeline } from "../lib/timeline";
import { clamp, easeInOut, easeOut, easeOutBack, hash, lerp, smoothNoise } from "../lib/ease";
import { GROUND } from "../config";

interface St { emo: Emotion; gesture: Gesture; hold: Prop; look: Look; time: number; fx?: HeadFx; comic?: string }

const resolve = (scene: SceneDef, def: ActorDef): St[] => {
  const s0: St = { emo: def.emo ?? "neutral", gesture: def.gesture ?? "idle", hold: def.hold ?? "none", look: def.look ?? "cam", time: -1 };
  const out: St[] = [s0];
  const bs = scene.beats.filter((b) => b.who === def.id).map((b) => ({ b, time: lineStart(b.line, b.off ?? 0) })).sort((a, b) => a.time - b.time);
  let cur = s0;
  for (const { b, time } of bs) {
    cur = { emo: b.emo ?? cur.emo, gesture: b.gesture ?? cur.gesture, hold: b.hold ?? cur.hold, look: b.look ?? cur.look, time, fx: b.fx, comic: b.comic };
    out.push(cur);
  }
  return out;
};

const blinkAt = (t: number, seed: number) => {
  const period = 3.1 + hash(seed) * 1.6;
  const ph = (t + seed * 0.77) % period;
  const d = 0.16;
  const one = ph < d ? Math.sin((ph / d) * Math.PI) : 0;
  const ph2 = (t + seed * 0.77 + 0.28) % (period * 2.3);
  const two = ph2 < d && Math.floor((t + seed) / (period * 2.3)) % 3 === 0 ? Math.sin((ph2 / d) * Math.PI) : 0;
  return Math.max(one, two);
};

const FxMark: React.FC<{ fx: HeadFx; age: number }> = ({ fx, age }) => {
  if (fx === "none") return null;
  const pop = easeOutBack(age / 0.25), fade = 1 - clamp((age - 1.2) / 0.4);
  if (fade <= 0) return null;
  return (
    <g opacity={fade} transform={`scale(${pop})`} style={{ transformOrigin: "200px 90px" }}>
      {fx === "anger" && <g transform="translate(262 90)" stroke="#e5322d" strokeWidth={6} strokeLinecap="round" fill="none"><path d="M -12 -8 Q -4 -4 -4 -14 M 12 -8 Q 4 -4 4 -14 M -12 8 Q -4 4 -4 14 M 12 8 Q 4 4 4 14" /></g>}
      {fx === "sweat" && <path d="M 266 96 q -12 22 0 30 q 12 -8 0 -30 z" fill="#aee0ff" stroke="#6bb6e6" strokeWidth={2} />}
      {fx === "stars" && [0, 1, 2].map((i) => { const a = age * 5 + (i * Math.PI * 2) / 3; return <text key={i} x={200 + Math.cos(a) * 62} y={70 + Math.sin(a) * 14} fontSize={30} textAnchor="middle" fill="#ffd43b">★</text>; })}
      {fx === "sparkle" && [[262, 80, 26], [140, 100, 18]].map(([x, y, r], i) => <path key={i} d={`M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z`} fill="#fff6b0" />)}
      {fx === "question" && <text x={262} y={96} fontSize={64} fontWeight={800} fill="#ffd43b" stroke="#222" strokeWidth={2} textAnchor="middle">?</text>}
      {fx === "exclaim" && <text x={262} y={96} fontSize={64} fontWeight={800} fill="#ff5a3c" stroke="#222" strokeWidth={2} textAnchor="middle">!</text>}
      {fx === "heart" && <path d="M 262 100 c -22 -16 -10 -36 0 -22 c 10 -14 22 6 0 22 z" fill="#ff5a7a" />}
    </g>
  );
};

export const Actor: React.FC<{ def: ActorDef; scene: SceneDef; t: number }> = ({ def, scene, t }) => {
  const id = def.id;
  const spec = getSpec(id, def.variant);
  const sts = resolve(scene, def);
  let k = 0;
  for (let i = 0; i < sts.length; i++) if (sts[i].time <= t) k = i;
  const cur = sts[k], prev = sts[Math.max(0, k - 1)];
  const since = t - Math.max(0, cur.time);
  const bl = k === 0 ? 1 : easeInOut(since / 0.4);

  // visibility
  const tIn = def.fromLine !== undefined ? lineStart(def.fromLine) : -1e9;
  const tOut = def.toLine !== undefined ? timeline.lines[def.toLine].end : 1e9;
  const vis = clamp((t - tIn) / 0.35 + 0.0) * clamp((tOut - t) / 0.35 + 0.0);
  if (t < tIn - 0.05 || t > tOut + 0.4 || vis <= 0) return null;

  // position path
  let x = def.x, y = def.y ?? GROUND, moving = 0;
  if (def.path && def.path.length) {
    const ks = [{ time: -1e9, x: def.x, y: def.y ?? GROUND, dur: 1 }, ...def.path.map((p) => ({ time: lineStart(p.line, p.off ?? 0), x: p.x, y: p.y ?? def.y ?? GROUND, dur: p.dur ?? 1.0 }))];
    let i = 0;
    for (let j = 0; j < ks.length; j++) if (ks[j].time <= t) i = j;
    if (i > 0) {
      const a = ks[i - 1], b = ks[i];
      const p = clamp((t - b.time) / b.dur);
      const e = easeInOut(p);
      x = lerp(a.x, b.x, e); y = lerp(a.y, b.y, e);
      moving = p > 0 && p < 1 ? 1 : 0;
    } else { x = ks[0].x; y = ks[0].y; }
  }

  // speech
  const line = lineAt(t);
  const speaking = line?.speaker === id;
  const mouth = speaking ? mouthAt(t) : CLOSED;
  const energy = speaking ? clamp(mouth.open * 1.2) : 0;

  const gestFor = (s: St) => (speaking && s.gesture === "idle" ? "talk" : s.gesture);
  const pose = lerpPose(poseFor(gestFor(prev), t, 0), poseFor(gestFor(cur), t, energy), bl);
  if (moving) { pose.L.a += Math.sin(t * 9) * 18; pose.R.a -= Math.sin(t * 9) * 18; }

  const emoA = EMO[prev.emo], emoB = EMO[cur.emo];
  const emo = {} as EmoP;
  (Object.keys(emoA) as (keyof EmoP)[]).forEach((key) => { emo[key] = lerp(emoA[key], emoB[key], bl); });
  if (speaking) emo.smile += 0.08;

  // gaze
  const gz = (l: Look) => {
    switch (l) {
      case "cam": return { x: 0, y: 0.2 };
      case "down": return { x: 0, y: 1.8 };
      case "up": return { x: 0, y: -1.5 };
      case "left": return { x: -1, y: 0 };
      case "right": return { x: 1, y: 0 };
      default: {
        const o = scene.actors.find((a) => a.id === l);
        const dx = o ? o.x - def.x : 0;
        return { x: Math.sign(dx) * (def.flip ? -1 : 1) * 1, y: 0.1 };
      }
    }
  };
  const ga = gz(prev.look), gb = gz(cur.look);
  const flipSign = def.flip ? -1 : 1;
  const gaze = {
    x: (lerp(ga.x, gb.x, bl) * (["left", "right"].includes(cur.look) ? flipSign : 1)) + smoothNoise(t * 1.2, id.length) * 0.25,
    y: lerp(ga.y, gb.y, bl) + smoothNoise(t * 0.9, 9 + id.length) * 0.2,
  };

  // comic reaction
  let jy = 0, jx = 0, sq = 1;
  if (cur.comic && cur.comic !== "none" && since < 0.8) {
    const p = since / 0.8;
    if (cur.comic === "jump") jy = -Math.sin(p * Math.PI) * 90 * (1 - p * 0.4);
    if (cur.comic === "shake") jx = Math.sin(since * 60) * 10 * (1 - p);
    if (cur.comic === "squash") sq = 1 + Math.sin(p * Math.PI * 3) * 0.1 * (1 - p);
  }
  const bob = moving ? Math.abs(Math.sin(t * 9)) * -14 : 0;
  const sc = def.scale ?? 1.05;
  const sitDrop = def.sit ? 150 * sc * spec.scale : 0;
  const headTilt = emo.head + Math.sin(t * 0.9 + id.length) * 1.2 + (speaking ? Math.sin(t * 7) * energy * 2.2 : 0);
  const headX = gaze.x * 3;
  const wetV = scene.rain ? 1 : 0;

  return (
    <div
      style={{
        position: "absolute", left: x - 200 + jx, top: y - 800 + jy + bob + sitDrop, width: 400, height: 820,
        transform: `scale(${def.flip ? -sc : sc}, ${sc * sq})`, transformOrigin: "200px 800px",
        opacity: vis, filter: def.tint ? def.tint : undefined,
      }}
    >
      <CharacterSVG spec={spec} emo={emo} mouth={mouth} blink={Math.min(1, blinkAt(t, id.length * 13 + 3) + (cur.emo === "cry" ? 0.2 : 0))} gaze={gaze} pose={pose} headTilt={headTilt} headX={headX} hold={cur.hold} t={t} wet={wetV} />
      {cur.fx && cur.fx !== "none" && since < 1.7 && (
        <svg width={400} height={820} viewBox="0 0 400 820" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g transform={`translate(0 ${(1 - spec.scale) * 710})`}><FxMark fx={cur.fx} age={since} /></g>
        </svg>
      )}
    </div>
  );
};