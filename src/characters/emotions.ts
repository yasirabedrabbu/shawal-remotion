import type { Emotion } from "../types";
export interface EmoP { brow: number; tilt: number; eye: number; smile: number; open: number; blush: number; tear: number; head: number }
export const EMO: Record<Emotion, EmoP> = {
  neutral: { brow: 0, tilt: 0, eye: 1, smile: 0.1, open: 0, blush: 0, tear: 0, head: 0 },
  happy: { brow: 0.4, tilt: 0, eye: 0.85, smile: 0.9, open: 0.15, blush: 0.4, tear: 0, head: 3 },
  sad: { brow: 0.2, tilt: -1, eye: 0.7, smile: -0.7, open: 0, blush: 0, tear: 0, head: -5 },
  angry: { brow: -0.6, tilt: 1, eye: 0.85, smile: -0.5, open: 0.1, blush: 0.5, tear: 0, head: 0 },
  shock: { brow: 1, tilt: 0, eye: 1.3, smile: -0.1, open: 0.7, blush: 0, tear: 0, head: -2 },
  worry: { brow: 0.5, tilt: -0.8, eye: 1.05, smile: -0.4, open: 0.05, blush: 0, tear: 0, head: 4 },
  smirk: { brow: 0.2, tilt: 0.3, eye: 0.8, smile: 0.5, open: 0, blush: 0, tear: 0, head: 5 },
  proud: { brow: 0.3, tilt: 0, eye: 0.9, smile: 0.6, open: 0, blush: 0.2, tear: 0, head: -2 },
  cry: { brow: 0.3, tilt: -1, eye: 0.45, smile: -0.9, open: 0.3, blush: 0.5, tear: 1, head: -6 },
  laugh: { brow: 0.5, tilt: 0, eye: 0.5, smile: 1, open: 0.7, blush: 0.5, tear: 0, head: 6 },
  tired: { brow: 0, tilt: -0.4, eye: 0.55, smile: -0.3, open: 0, blush: 0, tear: 0, head: -4 },
  kind: { brow: 0.3, tilt: -0.3, eye: 0.85, smile: 0.55, open: 0, blush: 0.15, tear: 0, head: 3 },
};