import React, { useId } from "react";
import type { Prop } from "../types";
import type { Spec } from "./specs";
import type { EmoP } from "./emotions";
import type { Pose } from "./gestures";
import type { MouthP } from "../lib/timeline";
import { dark, light, mix } from "../lib/color";

export interface CharProps {
  spec: Spec; emo: EmoP; mouth: MouthP; blink: number;
  gaze: { x: number; y: number }; pose: Pose; headTilt: number; headX: number;
  hold: Prop; t: number; wet?: number;
}

const LIP = "#8a3a3a";

/* ------------------------------------------------------------------ MOUTH */
const Mouth: React.FC<{ m: MouthP; smile: number; lip: string; open0: number; uid: string }> = ({ m, smile, lip, open0, uid }) => {
  const open = Math.min(1.1, m.open + open0);
  const w = 11 + m.wide * 11 + Math.max(0, smile) * 3;
  const cy = -smile * 4.5;
  const H = open * 17;
  const up = `M ${-w} ${cy} C ${-w * 0.6} ${cy - 5} ${-w * 0.22} -6 0 -4.5 C ${w * 0.22} -6 ${w * 0.6} ${cy - 5} ${w} ${cy}`;
  const lowY = cy + H + 5;
  const interior = `${up} C ${w * 0.75} ${lowY} ${-w * 0.75} ${lowY} ${-w} ${cy} Z`;
  const lower = `M ${-w * 0.9} ${cy + 1 + H * 0.6} C ${-w * 0.5} ${lowY + 5} ${w * 0.5} ${lowY + 5} ${w * 0.9} ${cy + 1 + H * 0.6}`;
  return (
    <g>
      {H > 1.2 && (
        <>
          <clipPath id={`${uid}m`}><path d={interior} /></clipPath>
          <path d={interior} fill="#3a0c12" />
          <g clipPath={`url(#${uid}m)`}>
            <rect x={-w} y={-8} width={w * 2} height={Math.min(H, 7) * m.teeth + 3} fill="#f4efe6" />
            <ellipse cx={0} cy={cy + H + 1} rx={w * 0.55} ry={2 + H * 0.45 * m.tongue + 1} fill="#c4565f" />
          </g>
        </>
      )}
      <path d={lower} stroke={light(lip, 0.1)} strokeWidth={4.4} fill="none" strokeLinecap="round" />
      <path d={up} stroke={lip} strokeWidth={H > 1.2 ? 3.2 : 3.8} fill="none" strokeLinecap="round" />
      {H <= 1.2 && <path d={`M ${-w} ${cy} Q 0 ${cy + 2.5 - smile * 2} ${w} ${cy}`} stroke={dark(lip, 0.45)} strokeWidth={1.4} fill="none" />}
    </g>
  );
};

/* ------------------------------------------------------------------ EYES */
const Eye: React.FC<{ s: 1 | -1; spec: Spec; emo: EmoP; blink: number; gaze: { x: number; y: number }; uid: string; browC: string }> = ({ s, spec, emo, blink, gaze, uid, browC }) => {
  const kid = spec.age === "child" ? 1.18 : 1;
  const open = Math.max(0.04, emo.eye * (1 - blink) * kid);
  const h = 7.2 * open;
  const half = 8.4 * kid;
  const x = s * 19;
  const sclera = `M ${-half} 0.5 Q 0 ${-h * 1.35} ${half} 0.5 Q 0 ${h * 1.05} ${-half} 0.5 Z`;
  const gx = gaze.x * 2.4 * s * 0 + gaze.x * 2.4, gy = gaze.y * 1.6;
  const browY = -25 - emo.brow * 6;
  const inner = browY + emo.tilt * 5, outer = browY - emo.tilt * 3.2 + 1.5;
  const thick = spec.age === "child" ? 3.2 : spec.sex === "f" ? 3.2 : 4.6;
  return (
    <g transform={`translate(${x} -6)`}>
      <clipPath id={`${uid}e${s}`}><path d={sclera} /></clipPath>
      <path d={sclera} fill="#f3eee8" />
      <g clipPath={`url(#${uid}e${s})`}>
        <circle cx={gx} cy={gy - 0.5} r={4.9 * kid} fill="#3b2415" />
        <circle cx={gx} cy={gy - 0.5} r={2.5 * kid} fill="#0a0605" />
        <circle cx={gx + 1.6} cy={gy - 2.2} r={1.2} fill="#fff" opacity={0.9} />
        <path d={`M ${-half} -6 L ${half} -6 L ${half} ${-h * 0.5} Q 0 ${-h * 0.2} ${-half} ${-h * 0.5} Z`} fill={spec.skin[1]} opacity={0.35} />
      </g>
      <path d={`M ${-half - 1} 0.8 Q 0 ${-h * 1.55} ${half + 1} 0.8`} stroke="#1a100c" strokeWidth={spec.sex === "f" ? 2.8 : 2.2} fill="none" strokeLinecap="round" />
      <path d={`M ${-half + 1} ${-h * 1.3 - 3} Q 0 ${-h * 1.7 - 5} ${half - 1} ${-h * 1.2 - 3}`} stroke={spec.skin[1]} strokeWidth={1.1} fill="none" opacity={0.5} />
      <path d={`M ${-half + 1} 2 Q 0 ${h * 1.1 + 1} ${half - 1} 2`} stroke={spec.skin[1]} strokeWidth={1} fill="none" opacity={0.45} />
      {/* brow */}
      <path d={`M ${-s * 11} ${inner + 6} Q ${s * 1} ${(inner + outer) / 2 + 3 - emo.brow * 2} ${s * 13} ${outer + 6}`} stroke={browC} strokeWidth={thick} strokeLinecap="round" fill="none" />
    </g>
  );
};

/* ------------------------------------------------------------------ FACE */
const Face: React.FC<{ spec: Spec; emo: EmoP; mouth: MouthP; blink: number; gaze: { x: number; y: number }; uid: string; t: number }> = ({ spec, emo, mouth, blink, gaze, uid, t }) => {
  const [sk, sh, hi] = spec.skin;
  const kid = spec.age === "child", fem = spec.sex === "f";
  const w = kid ? 47 : fem ? 41 : 45;
  const chin = kid ? 50 : fem ? 57 : 59;
  const crown = 66;
  const face = `M ${-w} -12 C ${-w} -46 ${-w * 0.62} ${-crown} 0 ${-crown} C ${w * 0.62} ${-crown} ${w} -46 ${w} -12 C ${w} 14 ${w * 0.82} ${chin - 16} ${w * 0.45} ${chin - 3} Q 0 ${chin + 9} ${-w * 0.45} ${chin - 3} C ${-w * 0.82} ${chin - 16} ${-w} 14 ${-w} -12 Z`;
  const browC = spec.age === "old" ? mix(spec.hair, "#8a8a8a", 0.3) : dark(spec.hair, 0.1);
  const mY = kid ? 29 : 33;
  const lipC = fem ? "#9c3b4a" : LIP;
  const wr = spec.wrinkles;
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}fg`} cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor={hi} /><stop offset="0.55" stopColor={sk} /><stop offset="1" stopColor={sh} />
        </radialGradient>
        <pattern id={`${uid}st`} width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="#120c0a" opacity="0.5" /><circle cx="3" cy="3" r="0.6" fill="#120c0a" opacity="0.4" /></pattern>
      </defs>
      {/* ears */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * (w + 1)} cy={2} rx={6} ry={12} fill={sk} />
          <ellipse cx={s * (w + 1.5)} cy={3} rx={2.6} ry={7} fill={sh} opacity={0.6} />
        </g>
      ))}
      <path d={face} fill={`url(#${uid}fg)`} />
      <path d={face} fill="none" stroke={dark(sh, 0.25)} strokeWidth={1.2} opacity={0.6} />
      {/* jaw/cheek shading */}
      <path d={`M ${-w + 2} 8 Q ${-w + 8} 40 ${-w * 0.4} ${chin - 3}`} stroke={sh} strokeWidth={5} opacity={0.18} fill="none" />
      <path d={`M ${w - 2} 8 Q ${w - 8} 40 ${w * 0.4} ${chin - 3}`} stroke={sh} strokeWidth={5} opacity={0.3} fill="none" />
      {spec.beard === "stubble" && <path d={`M ${-w + 3} 6 Q ${-w} 40 ${-w * 0.4} ${chin} Q 0 ${chin + 8} ${w * 0.4} ${chin} Q ${w} 40 ${w - 3} 6 Q 0 28 ${-w + 3} 6 Z`} fill={`url(#${uid}st)`} />}
      {/* blush */}
      {emo.blush > 0 && [-1, 1].map((s) => <ellipse key={s} cx={s * 27} cy={16} rx={10} ry={6} fill="#d8574a" opacity={emo.blush * 0.28} />)}
      {/* wrinkles */}
      {wr > 0 && (
        <g stroke={sh} fill="none" strokeWidth={1.3} opacity={0.35 * Math.min(1, wr + 0.3)} strokeLinecap="round">
          <path d="M -26 -42 Q 0 -47 26 -42" /><path d="M -22 -36 Q 0 -40 22 -36" />
          {wr > 0.5 && <path d="M -18 -48 Q 0 -52 18 -48" />}
          {[-1, 1].map((s) => (
            <g key={s}>
              <path d={`M ${s * 29} -8 l ${s * 7} -3`} /><path d={`M ${s * 29} -4 l ${s * 8} 1`} />
              <path d={`M ${s * 9} 10 Q ${s * 18} 24 ${s * 15} ${mY + 2}`} />
              <path d={`M ${s * 18} -2 Q ${s * 20} 6 ${s * 22} 10`} />
            </g>
          ))}
        </g>
      )}
      {/* nose */}
      <g>
        <path d="M -3.2 -10 Q -6 6 -9.5 14.5 Q 0 20.5 9.5 14.5 Q 6 6 3.2 -10 Z" fill={sh} opacity={0.28} />
        <path d="M -3 -10 Q -5 6 -8 13" stroke={sh} strokeWidth={1.2} fill="none" opacity={0.5} />
        <ellipse cx={-5.2} cy={14.8} rx={2.6} ry={1.6} fill={dark(sh, 0.5)} opacity={0.7} />
        <ellipse cx={5.2} cy={14.8} rx={2.6} ry={1.6} fill={dark(sh, 0.5)} opacity={0.7} />
        <ellipse cx={-1} cy={11} rx={2.6} ry={3} fill={hi} opacity={0.5} />
      </g>
      <Eye s={-1} spec={spec} emo={emo} blink={blink} gaze={gaze} uid={uid} browC={browC} />
      <Eye s={1} spec={spec} emo={emo} blink={blink} gaze={gaze} uid={uid} browC={browC} />
      {/* beard behind mouth */}
      {spec.beard === "white" && (
        <g>
          <path d="M -45 2 C -47 42 -26 74 0 78 C 26 74 47 42 45 2 C 40 24 26 30 16 28 Q 0 22 -16 28 C -26 30 -40 24 -45 2 Z" fill={spec.beardColor} />
          <path d="M -30 40 Q -20 64 0 70 M 30 40 Q 20 64 0 70 M -12 52 Q 0 66 12 52" stroke="#bdbbb2" strokeWidth={1.6} fill="none" opacity={0.7} />
        </g>
      )}
      <g transform={`translate(0 ${mY})`}><Mouth m={mouth} smile={emo.smile} lip={lipC} open0={emo.open} uid={uid} /></g>
      {/* mustache */}
      {(spec.beard === "white" || spec.beard === "mustache" || spec.beard === "grayMust") && (
        <path d={spec.beard === "white" ? "M -24 24 Q -11 13 0 21 Q 11 13 24 24 Q 12 31 0 26 Q -12 31 -24 24 Z" : "M -26 23 Q -12 11 0 19 Q 12 11 26 23 Q 14 31 0 25 Q -14 31 -26 23 Z"} fill={spec.beardColor} />
      )}
      {spec.beard === "thin" && <path d="M -22 22 Q -10 17 0 20 Q 10 17 22 22 Q 10 20 0 23 Q -10 20 -22 22 Z" fill={spec.beardColor} opacity={0.9} />}
      {spec.mark === "scar" && <path d="M 22 4 l 9 11 M 24 3 l 2 3 M 27 9 l 3 -1 M 29 13 l 3 -1" stroke="#7d3f35" strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />}
      {spec.mark === "mole" && <circle cx={-26} cy={19} r={1.7} fill="#2a1a12" />}
      {emo.tear > 0 && [-1, 1].map((s) => {
        const ph = ((t * 0.9 + (s > 0 ? 0.4 : 0)) % 1);
        return <path key={s} d={`M ${s * 21} ${2 + ph * 30} q -3 5 0 8 q 3 -3 0 -8 z`} fill="#bfe3ff" opacity={0.85 * (1 - ph * 0.6)} />;
      })}
      {spec.glasses && (
        <g stroke={spec.glasses} strokeWidth={2.2} fill="#ffffff" fillOpacity={0.07}>
          <rect x={-33} y={-18} width={28} height={23} rx={9} /><rect x={5} y={-18} width={28} height={23} rx={9} />
          <path d="M -5 -9 Q 0 -12 5 -9 M -33 -10 L -46 -8 M 33 -10 L 46 -8" fill="none" />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ HAIR */
const HairFront: React.FC<{ spec: Spec; uid: string }> = ({ spec, uid }) => {
  const h = spec.hair, hl = light(h, 0.25);
  switch (spec.hairStyle) {
    case "short":
    case "side":
      return (
        <g>
          <path d="M -49 -10 C -55 -58 -30 -80 2 -79 C 38 -79 57 -56 49 -10 C 47 -32 34 -48 10 -51 C -4 -44 -26 -40 -38 -28 C -42 -22 -45 -16 -49 -10 Z" fill={h} />
          <path d="M -30 -62 Q -8 -74 18 -66 M -40 -50 Q -22 -66 -4 -62" stroke={hl} strokeWidth={2.2} fill="none" opacity={0.35} />
          <path d="M -49 -10 L -46 6 L -43 -8 Z M 49 -10 L 46 6 L 43 -8 Z" fill={h} />
        </g>
      );
    case "crop":
      return (
        <g>
          <path d="M -50 -8 C -58 -52 -34 -78 -4 -77 C 30 -80 56 -58 50 -8 C 46 -24 38 -34 30 -40 L 22 -50 L 12 -40 L 2 -52 L -8 -40 L -20 -50 L -28 -36 C -38 -30 -44 -20 -50 -8 Z" fill={h} />
        </g>
      );
    case "bald":
      return (
        <g>
          <path d="M -47 -6 C -52 -26 -48 -40 -40 -48 C -44 -30 -44 -16 -41 -2 Z M 47 -6 C 52 -26 48 -40 40 -48 C 44 -30 44 -16 41 -2 Z" fill={h} />
          <ellipse cx={-12} cy={-52} rx={16} ry={6} fill="#fff" opacity={0.15} />
        </g>
      );
    case "topi":
      return (
        <g>
          <path d="M -47 -6 C -48 -20 -46 -30 -44 -34 L -40 -10 Z M 47 -6 C 48 -20 46 -30 44 -34 L 40 -10 Z" fill="#d8d6cf" />
          <path d="M -47 -32 C -49 -66 -24 -80 0 -80 C 24 -80 49 -66 47 -32 C 30 -40 -30 -40 -47 -32 Z" fill="#f2efe6" stroke="#cfc9b8" strokeWidth={1.4} />
          <path d="M -40 -44 Q 0 -54 40 -44 M -38 -54 Q 0 -64 38 -54 M -30 -64 Q 0 -72 30 -64" stroke="#cfc9b8" strokeWidth={1.4} fill="none" />
          <path d="M -46 -33 Q 0 -43 46 -33" stroke="#b7b09c" strokeWidth={3} fill="none" />
        </g>
      );
    case "comb":
      return (
        <g>
          <path d="M -49 -10 C -54 -50 -34 -72 0 -72 C 34 -72 54 -50 49 -10 C 46 -36 30 -52 4 -50 C -16 -50 -40 -42 -49 -10 Z" fill={h} />
          <path d="M -34 -58 Q -10 -68 20 -62 M -42 -44 Q -26 -60 -6 -58" stroke="#fff" strokeWidth={2} fill="none" opacity={0.35} />
        </g>
      );
    case "slick":
      return (
        <g>
          <path d="M -49 -8 C -56 -58 -26 -80 6 -78 C 40 -76 56 -52 49 -8 C 46 -34 28 -50 4 -52 C -20 -52 -42 -40 -49 -8 Z" fill={h} />
          <path d="M -30 -64 Q 0 -76 30 -60 M -38 -52 Q -10 -68 22 -56" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.28} />
        </g>
      );
    case "braid":
      return (
        <g>
          <path d="M -50 -6 C -56 -56 -30 -78 0 -78 C 32 -78 56 -56 50 -6 C 44 -34 28 -48 0 -50 C -28 -48 -44 -34 -50 -6 Z" fill={h} />
        </g>
      );
    case "saree": {
      const cloth = spec.top, cs = spec.topShade;
      return (
        <g>
          <path fillRule="evenodd" fill={cloth} d="M -56 -6 C -62 -62 -24 -90 0 -90 C 24 -90 62 -62 56 -6 C 62 34 66 80 52 126 L -52 126 C -66 80 -62 34 -56 -6 Z M -42 -10 C -42 -42 -24 -57 0 -57 C 24 -57 42 -42 42 -10 L 42 74 L -42 74 Z" />
          <path d="M -42 -10 C -42 -42 -24 -57 0 -57 C 24 -57 42 -42 42 -10 C 30 -36 14 -46 0 -46 C -14 -46 -30 -36 -42 -10 Z" fill={h} />
          <path d="M -54 40 Q -48 90 -50 124 M 54 40 Q 48 90 50 124 M -50 -30 Q -30 -70 0 -82" stroke={cs} strokeWidth={2.4} fill="none" opacity={0.6} />
          <path d="M -56 100 L 56 100" stroke={light(cloth, 0.4)} strokeWidth={5} opacity={0.6} />
        </g>
      );
    }
  }
};
const HairBack: React.FC<{ spec: Spec }> = ({ spec }) =>
  spec.hairStyle === "braid" ? (
    <g><path d="M 44 -4 C 60 20 62 60 52 100 C 48 120 54 140 50 150" stroke={spec.hair} strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={50} cy={152} r={7} fill="#e84a7a" /></g>
  ) : null;

/* ------------------------------------------------------------------ PROPS */
const PropShape: React.FC<{ p: Prop }> = ({ p }) => {
  switch (p) {
    case "note": return (<g transform="translate(0 6) rotate(-18)"><rect x={-20} y={-12} width={40} height={24} rx={2} fill="#d98a5f" stroke="#8a4a2a" strokeWidth={1.2} /><path d="M -14 -4 h 28 M -14 2 h 20" stroke="#1f4bd8" strokeWidth={1.4} opacity={0.8} /><path d="M 20 -12 l -6 7 l 5 3 l -4 8" stroke="#fff7e6" strokeWidth={2} fill="none" /></g>);
    case "phone": return (<g transform="translate(0 4) rotate(-10)"><rect x={-11} y={-20} width={22} height={38} rx={4} fill="#202227" stroke="#555" strokeWidth={1} /><rect x={-8.5} y={-16} width={17} height={28} rx={2} fill="#3a4a66" /></g>);
    case "biscuit": return (<g transform="translate(0 6) rotate(12)"><rect x={-16} y={-11} width={32} height={22} rx={3} fill="#e88a2a" /><rect x={-16} y={-3} width={32} height={6} fill="#fff1c4" opacity={0.9} /><circle cx={0} cy={0} r={4} fill="#8a4b1a" /></g>);
    case "ticket": return (<g transform="translate(0 6) rotate(15)"><rect x={-13} y={-9} width={26} height={18} rx={2} fill="#fff" /><path d="M -9 -3 h 18 M -9 3 h 12" stroke="#c44" strokeWidth={1.4} /></g>);
    case "tool": return (<g transform="translate(0 6) rotate(-35)"><rect x={-2} y={-26} width={4} height={32} fill="#bbb" /><rect x={-4} y={4} width={8} height={18} rx={3} fill="#d33" /></g>);
    default: return null;
  }
};

/* ------------------------------------------------------------------ BODY */
const torsoPath = (sw: number, belly: number, len: number, flare: number) => {
  const l = 200 - sw, r = 200 + sw;
  return `M ${l} 258 Q ${l - 2} 241 ${l + 20} 237 L 180 230 Q 200 246 220 230 L ${r - 20} 237 Q ${r + 2} 241 ${r} 258 L ${r - 6} 360 Q ${r - 2 + belly} 424 ${r - 6 + flare} ${len} L ${l + 6 - flare} ${len} Q ${l + 2 - belly} 424 ${l + 6} 360 Z`;
};

const Limb: React.FC<{ len: number; w: number; c: string; hi?: string; dk?: string }> = ({ len, w, c, hi, dk }) => (
  <g>
    <line x1={0} y1={0} x2={0} y2={len} stroke={dk ?? dark(c, 0.3)} strokeWidth={w + 3} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={len} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <line x1={-w * 0.2} y1={4} x2={-w * 0.2} y2={len - 4} stroke={hi ?? light(c, 0.3)} strokeWidth={w * 0.22} strokeLinecap="round" opacity={0.28} />
  </g>
);

const Arm: React.FC<{ side: 1 | -1; a: number; b: number; spec: Spec; hold: Prop; sw: number }> = ({ side, a, b, spec, hold, sw }) => {
  const long = spec.sleeve === "long" || spec.kind === "suit";
  const sleeve = spec.top;
  const sk = spec.skin[0];
  const arm = spec.age === "child" ? 0.9 : 1;
  const px = 200 - side * (sw - 6);
  return (
    <g transform={`translate(${px} 264) rotate(${side * a})`}>
      <Limb len={105 * arm} w={30} c={sleeve} />
      {!long && <g><line x1={0} y1={40} x2={0} y2={103 * arm} stroke={sk} strokeWidth={24} strokeLinecap="round" /></g>}
      <g transform={`translate(0 ${105 * arm}) rotate(${-side * b})`}>
        <Limb len={92 * arm} w={25} c={long ? sleeve : sk} dk={long ? undefined : dark(sk, 0.25)} />
        {long && spec.kind !== "saree" && <rect x={-13} y={78 * arm} width={26} height={7} rx={3} fill={spec.kind === "suit" ? "#f2f0ea" : dark(sleeve, 0.15)} />}
        <g transform={`translate(0 ${92 * arm})`}>
          <ellipse cx={0} cy={12} rx={11.5} ry={15} fill={sk} stroke={dark(sk, 0.3)} strokeWidth={1.2} />
          <ellipse cx={side * 9} cy={6} rx={4.2} ry={9} transform={`rotate(${side * 18} ${side * 9} 6)`} fill={sk} stroke={dark(sk, 0.3)} strokeWidth={1} />
          <path d="M -5 20 v 7 M 0 21 v 8 M 5 20 v 7" stroke={dark(sk, 0.35)} strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
          <g transform="translate(0 10)"><PropShape p={hold} /></g>
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ CHARACTER */
export const CharacterSVG: React.FC<CharProps> = ({ spec, emo, mouth, blink, gaze, pose, headTilt, headX, hold, t, wet = 0 }) => {
  const uid = useId().replace(/:/g, "");
  const sw = spec.sw;
  const [sk, sh] = spec.skin;
  const isSuit = spec.kind === "suit", isPanjabi = spec.kind === "panjabi", isSaree = spec.kind === "saree", isFrock = spec.kind === "frock";
  const len = isPanjabi ? 630 : isFrock ? 600 : isSuit ? 505 : 488;
  const flare = isPanjabi ? 12 : isFrock ? 34 : isSuit ? 4 : 2;
  const breath = Math.sin(t * 2.2) * 1.2;
  const lean = pose.lean + spec.stoop;
  const bottomDark = dark(spec.bottom, 0.35);
  const hy = 166 + spec.stoop * 1.5 - pose.shoulder * 0.4;
  const headS = spec.headScale;
  return (
    <svg width={400} height={820} viewBox="0 0 400 820" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${uid}tg`} x1="0" x2="1"><stop offset="0" stopColor={light(spec.top, 0.12)} /><stop offset="0.6" stopColor={spec.top} /><stop offset="1" stopColor={spec.topShade} /></linearGradient>
        <linearGradient id={`${uid}bg`} x1="0" x2="1"><stop offset="0" stopColor={light(spec.bottom, 0.1)} /><stop offset="1" stopColor={bottomDark} /></linearGradient>
        <pattern id={`${uid}ck`} width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill={spec.bottom} /><path d="M 0 0 H 16 M 0 8 H 16 M 0 0 V 16 M 8 0 V 16" stroke={light(spec.bottom, 0.45)} strokeWidth="1.4" opacity="0.5" /><rect x="0" y="0" width="8" height="8" fill={bottomDark} opacity="0.35" /></pattern>
        <linearGradient id={`${uid}sg`} x1="0" x2="1"><stop offset="0" stopColor={light(spec.top, 0.1)} /><stop offset="1" stopColor={spec.topShade} /></linearGradient>
        <linearGradient id={`${uid}sh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.28" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
      </defs>
      <g transform={`translate(200 800) scale(${spec.scale}) translate(-200 -800)`}>
        {/* ground shadow */}
        <ellipse cx={200} cy={800} rx={sw + 40} ry={12} fill="#000" opacity={0.28} />
        {/* ---------- lower body ---------- */}
        {spec.bottomKind === "trouser" && (
          <g>
            {[-1, 1].map((s) => (
              <path key={s} d={`M ${200 + s * 25 - 23} 470 L ${200 + s * 25 + 23} 470 L ${200 + s * 25 + 21 + s * 2} 782 L ${200 + s * 25 - 21 + s * 2} 782 Z`} fill={`url(#${uid}bg)`} stroke={bottomDark} strokeWidth={1} />
            ))}
            <path d="M 200 474 V 700" stroke={bottomDark} strokeWidth={2} opacity={0.5} />
          </g>
        )}
        {(spec.bottomKind === "lungi" || spec.bottomKind === "saree") && (
          <g>
            {[-1, 1].map((s) => (<g key={s}><ellipse cx={200 + s * 26} cy={784} rx={15} ry={9} fill={sk} /></g>))}
          </g>
        )}
        {/* shoes */}
        {spec.bottomKind === "trouser" && [-1, 1].map((s) => (
          <g key={s}>
            {spec.shoes === "shoe" ? <rect x={200 + s * 27 - 26 + s * 4} y={776} width={52} height={24} rx={9} fill={spec.shoeColor} stroke="#000" strokeOpacity={0.4} /> : spec.shoes === "sandal" ? <rect x={200 + s * 27 - 24} y={790} width={48} height={10} rx={4} fill={spec.shoeColor} /> : null}
          </g>
        ))}
        {(spec.bottomKind === "lungi" || spec.bottomKind === "saree") && spec.shoes === "sandal" && [-1, 1].map((s) => <rect key={s} x={200 + s * 26 - 20} y={792} width={40} height={8} rx={4} fill={spec.shoeColor} />)}
        {spec.bottomKind === "none" && [-1, 1].map((s) => (<g key={s}><rect x={200 + s * 24 - 13} y={560} width={26} height={236} fill={sk} stroke={dark(sk, 0.3)} strokeWidth={1} /><ellipse cx={200 + s * 24} cy={796} rx={17} ry={7} fill={sk} /></g>))}
        {spec.shoes === "bare" && spec.bottomKind === "trouser" && [-1, 1].map((s) => <ellipse key={s} cx={200 + s * 27} cy={792} rx={20} ry={9} fill={sk} />)}
        {spec.bottomKind === "lungi" && (
          <g>
            <path d={`M ${200 - sw + 4} 456 L ${200 + sw - 4} 456 L ${200 + sw + 10 + spec.belly * 0.3} 780 L ${200 - sw - 10 - spec.belly * 0.3} 780 Z`} fill={`url(#${uid}ck)`} stroke={bottomDark} />
            <path d={`M 200 470 V 780 M ${200 - 26} 480 Q ${200 - 30} 640 ${200 - 40} 778 M ${200 + 26} 480 Q ${200 + 30} 640 ${200 + 40} 778`} stroke="#000" strokeOpacity={0.22} strokeWidth={2} fill="none" />
            <path d={`M ${200 - sw + 4} 456 H ${200 + sw - 4}`} stroke={light(spec.bottom, 0.5)} strokeWidth={9} opacity={0.6} />
          </g>
        )}
        {spec.bottomKind === "saree" && (
          <g>
            <path d={`M ${200 - sw + 2} 450 L ${200 + sw - 2} 450 L ${200 + sw + 14} 782 L ${200 - sw - 14} 782 Z`} fill={`url(#${uid}sg)`} stroke={spec.topShade} />
            <path d={`M ${200 - sw - 14} 764 H ${200 + sw + 14}`} stroke="#f2d27a" strokeWidth={10} />
            <path d="M 170 460 Q 164 620 150 770 M 200 460 V 776 M 230 460 Q 236 620 250 770" stroke="#000" strokeOpacity={0.2} strokeWidth={2.2} fill="none" />
          </g>
        )}

        {/* ---------- upper body ---------- */}
        <g transform={`rotate(${lean} 200 470) translate(0 ${breath * 0.6})`}>
          <path d="M 186 200 L 214 200 L 220 242 L 180 242 Z" fill={sk} />
          <path d="M 186 200 L 214 200 L 214 224 Q 200 236 186 224 Z" fill={sh} opacity={0.45} />
          <path d={torsoPath(sw, spec.belly, len, flare)} fill={`url(#${uid}tg)`} stroke={dark(spec.topShade, 0.3)} strokeWidth={1.4} />
          <path d={torsoPath(sw, spec.belly, len, flare)} fill={`url(#${uid}sh)`} opacity={0.4} />
          {/* folds */}
          <path d={`M ${200 - sw * 0.4} 330 Q ${200 - sw * 0.3} 400 ${200 - sw * 0.5} 470 M ${200 + sw * 0.45} 340 Q ${200 + sw * 0.35} 410 ${200 + sw * 0.5} 470`} stroke={spec.topShade} strokeWidth={2.4} fill="none" opacity={0.45} />
          {spec.kind === "shirt" && (
            <g>
              <path d="M 180 230 L 200 268 L 220 230 L 212 228 L 200 250 L 188 228 Z" fill={light(spec.top, 0.25)} stroke={spec.topShade} strokeWidth={1} />
              <path d="M 200 268 V 480" stroke={spec.topShade} strokeWidth={1.6} />
              {[290, 340, 390, 440].map((y) => <circle key={y} cx={200} cy={y} r={2.6} fill={light(spec.top, 0.5)} />)}
              <rect x={200 + sw * 0.35} y={300} width={26} height={30} rx={3} fill="none" stroke={spec.topShade} strokeWidth={1.4} />
            </g>
          )}
          {spec.kind === "tee" && (
            <g>
              <path d="M 182 230 Q 200 258 218 230" stroke={spec.topShade} strokeWidth={4} fill="none" />
              <path d="M 160 400 l 10 14 l -2 -14 M 232 360 l 8 10 l 0 -10 M 190 450 l 12 18" stroke={sk} strokeWidth={5} opacity={0.8} strokeLinecap="round" />
              <path d={`M ${200 - sw + 6} 476 l 8 8 l 6 -8 l 8 8 l 8 -8 l 8 8 l 8 -8`} stroke={spec.topShade} strokeWidth={3} fill="none" opacity={0.6} />
            </g>
          )}
          {isPanjabi && (
            <g>
              <path d="M 180 230 Q 200 262 220 230" stroke={spec.topShade} strokeWidth={3} fill="none" />
              <path d="M 200 248 V 350" stroke={spec.topShade} strokeWidth={2} />
              {[270, 300, 330].map((y) => <circle key={y} cx={200} cy={y} r={2.8} fill={light(spec.top, 0.45)} />)}
              <path d={`M ${200 - sw + 8} 630 L ${200 - sw + 12} 560 M ${200 + sw - 8} 630 L ${200 + sw - 12} 560`} stroke={spec.topShade} strokeWidth={2} />
              <rect x={200 + sw * 0.3} y={380} width={30} height={34} rx={3} fill="none" stroke={spec.topShade} strokeWidth={1.4} />
            </g>
          )}
          {isSuit && (
            <g>
              <path d="M 182 230 L 200 330 L 218 230 L 210 228 L 200 262 L 190 228 Z" fill="#f4f1ea" />
              <path d="M 192 236 L 208 236 L 204 252 L 212 330 L 200 346 L 188 330 L 196 252 Z" fill={spec.tie ?? "#a33"} />
              <path d="M 180 230 L 170 330 L 200 350 L 200 330 Z M 220 230 L 230 330 L 200 350 L 200 330 Z" fill={light(spec.top, 0.08)} stroke={spec.topShade} />
              <path d="M 200 350 V 505" stroke={spec.topShade} strokeWidth={2} />
              <circle cx={192} cy={380} r={2.6} fill={light(spec.top, 0.45)} /><circle cx={192} cy={430} r={2.6} fill={light(spec.top, 0.45)} />
            </g>
          )}
          {isSaree && (
            <g>
              <path d={`M ${200 - sw + 4} 250 L ${200 + sw - 4} 470 L ${200 + sw - 34} 470 L ${200 - sw + 4} 290 Z`} fill={light(spec.top, 0.18)} opacity={0.9} />
              <path d={`M ${200 - sw + 2} 252 Q ${200 - sw + 6} 380 ${200 - sw + 16} 470`} stroke="#f2d27a" strokeWidth={5} fill="none" />
              <path d="M 180 232 Q 200 258 220 232" stroke={spec.topShade} strokeWidth={3} fill="none" />
            </g>
          )}
          {isFrock && (
            <g><path d="M 182 232 Q 200 256 218 232" stroke={spec.topShade} strokeWidth={4} fill="none" /><path d={`M ${200 - sw + 6} 540 H ${200 + sw - 6}`} stroke={light(spec.top, 0.45)} strokeWidth={5} /></g>
          )}
          {/* arms */}
          <Arm side={1} a={pose.L.a} b={pose.L.b} spec={spec} hold="none" sw={sw} />
          <Arm side={-1} a={pose.R.a} b={pose.R.b} spec={spec} hold={hold} sw={sw} />
          {/* head */}
          <g transform={`translate(${headX} 0) rotate(${headTilt} 200 228) translate(200 ${hy}) translate(0 ${(1 - headS) * 60}) scale(${headS})`}>
            <HairBack spec={spec} />
            <Face spec={spec} emo={emo} mouth={mouth} blink={blink} gaze={gaze} uid={uid} t={t} />
            <HairFront spec={spec} uid={uid} />
            {wet > 0 && <path d="M -48 -20 C -40 -60 40 -60 48 -20" stroke="#cfe6ff" strokeWidth={2} fill="none" opacity={wet * 0.5} />}
          </g>
        </g>
      </g>
    </svg>
  );
};