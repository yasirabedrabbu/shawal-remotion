import React from "react";
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { SCENES } from "../data/direction";
import { lineStart } from "../lib/timeline";
import { BOUNDS, TR } from "../lib/bounds";

const AMBIENT_GAIN = 0.3; // বৃষ্টি, bus engine (background sound)
const SFX_GAIN = 0.4;     // thunder, boing, ding ইত্যাদি

// যে sound একদম চাই না, এখানে নাম লিখুন
const MUTED = new Set<string>(["city", "drone"]);

const FILE_LEN: Record<string, number> = { thunder: 4.5, whoosh: 0.9, paper: 0.7, boing: 0.7, whistle: 0.6, thump: 0.4, chime: 2.2, drone: 8, heartbeat: 1, horn: 3.2, growl: 1.4, buzz: 0.9, ding: 0.8, steps: 2.4, carstop: 1, tick: 0.15, bell: 1.2 };

/** All sound effects: one-shots anchored to script lines, scene ambience beds, and transition whooshes. */
export const SfxTrack: React.FC = () => {
  const { fps } = useVideoConfig();
  const out: React.ReactNode[] = [];
  SCENES.forEach((s, si) => {
    const b = BOUNDS[si];
    s.sfx.forEach((e, k) => {
      if (MUTED.has(e.file)) return;
      const src = staticFile(`sfx/${e.file}.wav`);
      if (e.ambient) {
        const from = Math.max(0, b.start - TR), to = b.end + TR, dur = to - from;
        out.push(
          <Sequence key={`${si}a${k}`} from={Math.round(from * fps)} durationInFrames={Math.round(dur * fps)}>
            <Audio src={src} loop volume={(f) => AMBIENT_GAIN * (e.vol ?? 0.2) * interpolate(f / fps, [0, 0.6, dur - 0.6, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          </Sequence>,
        );
      } else {
        const at = lineStart(e.line ?? s.fromLine, e.off ?? 0);
        const dur = e.dur ?? FILE_LEN[e.file] ?? 2;
        out.push(
          <Sequence key={`${si}o${k}`} from={Math.round(at * fps)} durationInFrames={Math.max(1, Math.round(dur * fps))}>
            <Audio src={src} loop={e.loop} volume={SFX_GAIN * (e.vol ?? 0.5)} />
          </Sequence>,
        );
      }
    });
    if (si > 0 && s.transition !== "none") {
      out.push(
        <Sequence key={`tr${si}`} from={Math.max(0, Math.round((b.start - TR) * fps))} durationInFrames={Math.round(0.9 * fps)}>
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35 * SFX_GAIN} />
        </Sequence>,
      );
    }
  });
  return <>{out}</>;
};