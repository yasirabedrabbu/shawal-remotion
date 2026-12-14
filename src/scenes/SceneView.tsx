import React from "react";
import { AbsoluteFill } from "remotion";
import type { BgId, CamKey, SceneDef } from "../types";
import { Office } from "./bgA";
import { Shop, Street } from "./bgA";
import { Footpath, RainStreet, Bus } from "./bgB";
import { Motijheel, Mess, Ghat } from "./bgC";
import type { BgLayers, BgProps } from "./Layer";
import { Actor } from "../characters/Actor";
import { Rain } from "../vfx/Rain";
import { Lightning, lightningAt } from "../vfx/Lightning";
import { FilmLook, Grade } from "../vfx/Overlays";
import { PopTexts } from "../vfx/PopText";
import { lineStart } from "../lib/timeline";
import { clamp, easeInOut, lerp } from "../lib/ease";

const BG: Record<BgId, (p: BgProps) => BgLayers> = {
  office: Office, shop: Shop, street: Street, footpath: Footpath, rain: RainStreet, bus: Bus,
  motijheel: Motijheel, mess: Mess, ghat: Ghat,
};

const camAt = (scene: SceneDef, t: number, t0: number) => {
  const keys = [{ time: t0, z: 1, x: 0, y: 0, linear: false }, ...scene.camera.map((k: CamKey) => ({ time: lineStart(k.line, k.off ?? 0), z: k.z, x: k.x ?? 0, y: k.y ?? 0, linear: !!k.linear }))].sort((a, b) => a.time - b.time);
  let i = 0;
  for (let j = 0; j < keys.length; j++) if (keys[j].time <= t) i = j;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const span = Math.max(0.001, b.time - a.time);
  const p = a === b ? 1 : clamp((t - a.time) / span);
  const e = b.linear ? p : easeInOut(p);
  return { z: lerp(a.z, b.z, e), x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e) };
};

const sepiaAt = (scene: SceneDef, t: number) => {
  const ks = scene.sepia;
  if (!ks) return 0;
  const pts = ks.map((k) => ({ time: lineStart(k.line, k.off ?? 0), v: k.v }));
  if (t <= pts[0].time) return pts[0].v;
  for (let i = 1; i < pts.length; i++) if (t <= pts[i].time) return lerp(pts[i - 1].v, pts[i].v, clamp((t - pts[i - 1].time) / Math.max(0.001, pts[i].time - pts[i - 1].time)));
  return pts[pts.length - 1].v;
};

export const SceneView: React.FC<{ scene: SceneDef; t: number; t0: number }> = ({ scene, t, t0 }) => {
  const st = Math.max(0, t - t0);
  const cam0 = camAt(scene, t, t0);
  const ln = lightningAt(t, scene.lightning);
  const shake = ln.a > 0.4 ? (Math.sin(t * 90) * 6 * ln.a) : 0;
  const cam = { z: cam0.z * (1 + 0.012 * Math.sin(t * 0.35)), x: cam0.x + Math.sin(t * 0.5) * 7 + shake, y: cam0.y + Math.cos(t * 0.42) * 5 };
  const layers = BG[scene.bg]({ t: st, v: scene.bgVariant });
  const L = (d: number, children: React.ReactNode, key: string) => (
    <div key={key} style={{ position: "absolute", inset: 0, transform: `translate(${-cam.x * d}px, ${-cam.y * d}px) scale(${1 + (cam.z - 1) * (0.35 + 0.65 * d)})`, transformOrigin: "540px 960px" }}>{children}</div>
  );
  const sep = sepiaAt(scene, t);
  return (
    <AbsoluteFill style={{ filter: sep > 0.01 ? `sepia(${sep * 0.9}) contrast(${1 + sep * 0.1}) saturate(${1 - sep * 0.25})` : undefined, overflow: "hidden", background: "#000" }}>
      {L(0.3, layers.far, "far")}
      {L(0.75, layers.mid, "mid")}
      {L(1, layers.floor, "floor")}
      {L(1, scene.actors.map((a, i) => <Actor key={a.id + i} def={a} scene={scene} t={t} />), "actors")}
      {scene.pops && L(1, <PopTexts pops={scene.pops} t={t} />, "pops")}
      {layers.fg && L(1.35, layers.fg, "fg")}
      {scene.rain ? L(1.2, <Rain t={t} intensity={scene.rain} />, "rain") : null}
      {scene.grade && <Grade color={scene.grade.color} alpha={scene.grade.alpha} />}
      <FilmLook t={t} v={sep} />
      <Lightning a={ln.a} bolt={ln.bolt} seed={ln.seed} />
    </AbsoluteFill>
  );
};