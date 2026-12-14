import type { Gesture } from "../types";
export interface Arm { a: number; b: number }
export interface Pose { L: Arm; R: Arm; lean: number; shoulder: number }
const S = Math.sin;

/** a = outward raise (deg), b = elbow bend toward chest (deg, negative = forearm raised outward/up) */
export function poseFor(g: Gesture, t: number, e: number): Pose {
  const w = 0.4 + 0.6 * e; // speech energy scaling
  const P = (La: number, Lb: number, Ra: number, Rb: number, lean = 0, shoulder = 0): Pose => ({ L: { a: La, b: Lb }, R: { a: Ra, b: Rb }, lean, shoulder });
  switch (g) {
    case "idle": return P(6 + S(t * 1.3), 8, 6 + S(t * 1.1 + 1), 8);
    case "talk": return P(10 + 8 * S(t * 3.1) * w, 28 + 25 * S(t * 2.3) * w, 26 + 14 * S(t * 4.1) * w, 85 + 30 * S(t * 3.3 + 1) * w, 2 * e);
    case "point": return P(8, 12, 72 + 3 * S(t * 5), -6, 3);
    case "up": return P(138 + 8 * S(t * 9), -14 + 10 * S(t * 9), 138 + 8 * S(t * 9 + 1), -14 + 10 * S(t * 9 + 1), -2, 10);
    case "clasp": return P(22, 128, 22, 128, 1);
    case "crossed": return P(12, 150, 12, 150);
    case "hips": return P(40, 70, 40, 70, 0);
    case "shrug": return P(32, -60, 32, -60, 0, 14);
    case "freak": return P(120 + 60 * S(t * 16), -30 * S(t * 16 + 1), 120 + 60 * S(t * 16 + 2), -30 * S(t * 16 + 3), 4 * S(t * 8), 6);
    case "head": return P(118, -80, 118, -80, -2, 6);
    case "give": return P(6, 10, 48 + 6 * S(t * 2), 52, 4);
    case "tremble": return P(15 + 3 * S(t * 40), 100 + 4 * S(t * 37), 15 + 3 * S(t * 43), 100 + 4 * S(t * 35), 0);
    case "hold": return P(8, 10, 36, 112 + 2 * S(t * 2), 0);
    case "belly": return P(24, 112, 24, 112, 3);
    case "wave": return P(8, 8, 140 + 25 * S(t * 10), -20 + 30 * S(t * 10 + 1), 0);
    case "plead": return P(28 + S(t * 12), 140, 28 + S(t * 13), 140, 3, 4);
  }
}
export const lerpPose = (a: Pose, b: Pose, k: number): Pose => ({
  L: { a: a.L.a + (b.L.a - a.L.a) * k, b: a.L.b + (b.L.b - a.L.b) * k },
  R: { a: a.R.a + (b.R.a - a.R.a) * k, b: a.R.b + (b.R.b - a.R.b) * k },
  lean: a.lean + (b.lean - a.lean) * k, shoulder: a.shoulder + (b.shoulder - a.shoulder) * k,
});