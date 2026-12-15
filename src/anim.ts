// Shared by all episodes: curves, acting, word timing and caption phrases.
import type { FrontOpts, Expr } from "./lib/toon";

export const FPS = 30;
export type V3 = [number, number, number];
export type Word = { w: string; s: number; e: number; l: number };
export type Actor = { kind: string; x: number; y: number; z: number; s?: number; roll?: number; sq?: number; o: FrontOpts };
export type Cam = { p: number[]; l: number[]; fov: number };
export type Phrase = { i0: number; i1: number; s: number; e: number };
export type BaseShot = { cam: Cam; actors: Actor[]; shake: number; awake: number; gain?: number };

export const cl = (t: number) => Math.max(0, Math.min(1, t));
export const ease = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const back = (t: number) => { t = cl(t); const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
export const hop = (f: number, f0: number, d: number, a: V3, b: V3, h = 0.9): V3 => { const t = cl((f - f0) / d); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(t * Math.PI) * h, lerp(a[2], b[2], t)]; };
export const land = (f: number, f0: number) => { const t = f - f0; return t < 0 || t > 14 ? 0 : Math.exp(-t * 0.25) * Math.cos(t * 0.9) * 0.22; };
export const hit = (f: number, f0: number, k = 1) => (f < f0 || f > f0 + 14 ? 0 : k * Math.exp(-(f - f0) * 0.28));
export const g = (x: number, z: number): V3 => [x, 0.03, z];

export const idle = (f: number, s: number, o: FrontOpts): FrontOpts => ({ mode: "stand", seed: 1 + (s % 5), blink: (f + s * 17) % 80 > 76 ? 1 : 0, ...o, lean: (o.lean ?? 0) + Math.sin(f * 0.1 + s * 1.9) * 2, headTilt: (o.headTilt ?? 0) + Math.sin(f * 0.13 + s) * 3 });
export const sit = (f: number, s: number, expr: Expr, o: FrontOpts = {}): FrontOpts => ({ mode: "sit", seed: 1 + (s % 5), expr, headTilt: Math.sin(f * 0.1 + s) * 4, lean: Math.sin(f * 0.08 + s) * 2, ...o });
export const cam = (f: number, a: number, b: number, p0: V3, p1: V3, l0: V3, l1: V3, fov: number, fov1 = fov): Cam => {
  const t = ease((f - a) / (b - a)), d = Math.sin(f * 0.05) * 0.02;
  return { p: p0.map((v, i) => lerp(v, p1[i], t) + (i < 2 ? d : 0)), l: l0.map((v, i) => lerp(v, l1[i], t)), fov: lerp(fov, fov1, t) };
};

/** at(line, word, nth) = the frame a spoken word starts; L[line] = first frame of a line */
export const timing = (data: { duration: number; words: Word[] }) => {
  const W = data.words, n = W[W.length - 1].l + 1;
  const at = (l: number, word: string, k = 0) => {
    const m = W.filter((w) => w.l === l && w.w.toLowerCase().replace(/[^a-z']/g, "") === word);
    if (!m[k]) throw new Error(`no "${word}" in line ${l}`);
    return Math.round(m[k].s * FPS);
  };
  const L = Array.from({ length: n }, (_, l) => Math.round(Math.min(...W.filter((w) => w.l === l).map((w) => w.s)) * FPS)); L[0] = 0;
  return { at, L, frames: Math.round(data.duration * FPS) + 8 };
};

/** caption phrases: each sentence is split into even pieces of up to ~24 characters, so no word is left alone */
export const phrases = (W: Word[]): Phrase[] => {
  const out: Phrase[] = []; let a = 0;
  W.forEach((w, i) => {
    const nx = W[i + 1];
    if (nx && nx.l === w.l && !/[.?!]$/.test(w.w)) return;
    const len = (p: number, q: number) => W.slice(p, q + 1).reduce((s, x) => s + x.w.length + 1, -1);
    const n = Math.ceil(len(a, i) / 21);
    const cut = (p: number, k: number): { cost: number; ends: number[] } => {
      if (k === 1) return { cost: len(p, i) ** 2, ends: [i] };
      let best = { cost: Infinity, ends: [i] };
      for (let q = p; q < i; q++) { const r = cut(q + 1, k - 1), c = len(p, q) ** 2 + r.cost - (/,$/.test(W[q].w) ? 60 : 0); if (c < best.cost) best = { cost: c, ends: [q, ...r.ends] }; }
      return best;
    };
    for (const q of cut(a, Math.min(n, i - a + 1)).ends) { out.push({ i0: a, i1: q, s: W[a].s, e: W[q].e + 1 }); a = q + 1; }
  });
  out.forEach((p, i) => { if (out[i + 1]) p.e = out[i + 1].s; });
  return out;
};
