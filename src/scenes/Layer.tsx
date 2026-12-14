import React from "react";
import type { ReactNode } from "react";

/** A full-bleed SVG layer slightly larger than the frame so parallax panning never reveals edges. */
export const Layer: React.FC<{ children: ReactNode }> = ({ children }) => (
  <svg style={{ position: "absolute", left: -120, top: -120 }} width={1320} height={2160} viewBox="-120 -120 1320 2160">{children}</svg>
);
export interface BgLayers { far: ReactNode; mid: ReactNode; floor: ReactNode; fg?: ReactNode }
export interface BgProps { t: number; v?: string }

export const Lamp: React.FC<{ x: number; y: number; r: number; c: string; o?: number; id: string }> = ({ x, y, r, c, o = 0.6, id }) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);