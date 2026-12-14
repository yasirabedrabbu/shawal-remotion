const p = (h: string) => { const s = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };
const hx = (r: number[]) => "#" + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
export const mix = (a: string, b: string, t: number) => { const A = p(a), B = p(b); return hx(A.map((v, i) => v + (B[i] - v) * t)); };
export const dark = (a: string, t = 0.3) => mix(a, "#000000", t);
export const light = (a: string, t = 0.3) => mix(a, "#ffffff", t);