import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "./lib/fonts";
import { SCENES } from "./data/direction";
import { BOUNDS, TR } from "./lib/bounds";
import { SceneView } from "./scenes/SceneView";
import { Captions } from "./ui/Captions";
import { TitleCard } from "./ui/TitleCard";
import { NoteCloseup } from "./ui/NoteCloseup";
import { Tips } from "./ui/Tips";
import { EndCard } from "./ui/EndCard";
import { Dust, Flash, Vignette } from "./vfx/Overlays";
import { SfxTrack } from "./audio/Sfx";
import { timeline, lineStart } from "./lib/timeline";
import { clamp, easeInOut } from "./lib/ease";
import type { TransitionKind } from "./types";

const trStyle = (kind: TransitionKind, p: number, outgoing: boolean): React.CSSProperties => {
  const e = easeInOut(p);
  if (outgoing) {
    if (kind === "whip") return { transform: `translateX(${-e * 420}px)`, opacity: 1 - e * 0.5 };
    return {};
  }
  switch (kind) {
    case "fade": return { opacity: e };
    case "whip": return { transform: `translateX(${(1 - e) * 1080}px) skewX(${(1 - e) * -8}deg)` };
    case "iris": return { clipPath: `circle(${e * 1500}px at 50% 55%)` };
    case "wash": return { clipPath: `inset(0 0 ${(1 - e) * 100}% 0)` };
    case "flash": return { opacity: p > 0.5 ? 1 : 0 };
    default: return {};
  }
};

export const ShawalVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let flash = 0;
  let title: { text: string; age: number } | null = null;
  const nodes: React.ReactNode[] = [];
  SCENES.forEach((s, i) => {
    const b = BOUNDS[i];
    if (t < b.start - TR || t > b.end + TR) return;
    const p = i === 0 ? 1 : clamp((t - (b.start - TR)) / (2 * TR));
    const nextP = i < SCENES.length - 1 ? clamp((t - (BOUNDS[i + 1].start - TR)) / (2 * TR)) : 0;
    const style = { ...trStyle(s.transition, p, false), ...(nextP > 0 ? trStyle(SCENES[i + 1].transition, nextP, true) : {}) };
    if (i > 0 && s.transition === "flash") flash = Math.max(flash, Math.pow(Math.sin(Math.PI * p), 2) * 0.9);
    if (s.title && t - b.start >= 0 && t - b.start < 3) title = { text: s.title, age: t - b.start };
    nodes.push(<AbsoluteFill key={s.id} style={{ zIndex: i, ...style }}><SceneView scene={s} t={t} t0={b.start} /></AbsoluteFill>);
  });

  const noteOn = t >= lineStart(29, -0.2) && t <= timeline.lines[30].end + 0.4;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio/long.wav")} />
      <SfxTrack />
      {nodes}
      <Vignette />
      <Dust t={t} />
      {noteOn && <div style={{ position: "absolute", inset: 0, zIndex: 50 }}><NoteCloseup age={t - lineStart(29, -0.2)} remain={timeline.lines[30].end + 0.4 - t} /></div>}
      <div style={{ position: "absolute", inset: 0, zIndex: 60 }}>
        {t >= lineStart(38) - 0.1 && t <= timeline.lines[40].end + 0.6 && <Tips t={t} />}
        {t >= lineStart(42, 0.2) && <EndCard t={t} />}
        {title && <TitleCard title={(title as { text: string }).text} age={(title as { age: number }).age} />}
        <Captions t={t} />
      </div>
      <Flash a={flash} />
    </AbsoluteFill>
  );
};