// Every shot, keyed to the spoken words. Pure function of the frame, so any chunk renders alone on any machine.
import data from "./words.json";
import type { FrontOpts, Expr } from "./lib/toon";
import { seat, SceneState } from "./world";

export const FPS = 30, W = data.words, FRAMES = Math.round(data.duration * FPS) + 8;
type V3 = [number, number, number];
export type Actor = { kind: "A" | "C" | "R"; x: number; y: number; z: number; s?: number; roll?: number; sq?: number; o: FrontOpts };
export type Shot = { cam: { p: number[]; l: number[]; fov: number }; actors: Actor[]; shake: number } & SceneState;

// ---- timing ----
/** frame at which the nth `word` of line l starts */
const at = (l: number, word: string, n = 0) => {
  const m = W.filter((w) => w.l === l && w.w.toLowerCase().replace(/[^a-z']/g, "") === word);
  if (!m[n]) throw new Error(`no "${word}" in line ${l}`);
  return Math.round(m[n].s * FPS);
};
const L = Array.from({ length: 16 }, (_, l) => Math.round(Math.min(...W.filter((w) => w.l === l).map((w) => w.s)) * FPS)); L[0] = 0;

// ---- curves ----
const cl = (t: number) => Math.max(0, Math.min(1, t));
const ease = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const back = (t: number) => { t = cl(t); const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const hop = (f: number, f0: number, d: number, a: V3, b: V3, h = 0.9): V3 => { const t = cl((f - f0) / d); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(t * Math.PI) * h, lerp(a[2], b[2], t)]; };
/** squash after a landing at frame f0 */
const land = (f: number, f0: number) => { const t = f - f0; return t < 0 || t > 14 ? 0 : Math.exp(-t * 0.25) * Math.cos(t * 0.9) * 0.22; };
const hit = (f: number, f0: number, k = 1) => (f < f0 || f > f0 + 14 ? 0 : k * Math.exp(-(f - f0) * 0.28));
/** y of something dropping from `top` and touching the floor at f0 */
const drop = (f: number, f0: number, top: number, d = 6) => lerp(top, 0.03, cl((f - f0 + d) / d) ** 2);
const g = (x: number, z: number): V3 => [x, 0.03, z];

// ---- acting ----
const idle = (f: number, s: number, o: FrontOpts): FrontOpts => ({ mode: "stand", seed: 1 + (s % 5), blink: (f + s * 17) % 80 > 76 ? 1 : 0, ...o, lean: (o.lean ?? 0) + Math.sin(f * 0.1 + s * 1.9) * 2, headTilt: (o.headTilt ?? 0) + Math.sin(f * 0.13 + s) * 3 });
const snooze = (f: number, s: number): FrontOpts => ({ mode: "sit", seed: 1 + (s % 5), expr: "sleepy", headTilt: 9 * (s % 2 ? 1 : -1) + Math.sin(f * 0.08 + s * 2) * 5, lean: Math.sin(f * 0.08 + s * 2) * 2 });
const chill = (f: number, s: number, e: Expr = "cool"): FrontOpts => ({ mode: "sit", seed: 2, expr: e, headTilt: Math.sin(f * 0.21 + s) * 4, lean: Math.sin(f * 0.105 + s) * 2 });
const cam = (f: number, a: number, b: number, p0: V3, p1: V3, l0: V3, l1: V3, fov: number, fov1 = fov) => {
  const t = ease((f - a) / (b - a)), d = Math.sin(f * 0.05) * 0.02;
  return { p: p0.map((v, i) => lerp(v, p1[i], t) + (i < 2 ? d : 0)), l: l0.map((v, i) => lerp(v, l1[i], t)), fov: lerp(fov, fov1, t) };
};
/** where the i-th of 12 sleepers ends up in the pile (three per chair) */
const pile = (i: number): { p: V3; roll: number } => {
  const s = seat(i % 4), lay = Math.floor(i / 4);
  return { p: [s[0] + [0, -0.3, 0.32][lay], s[1] + lay * 0.42, s[2] + lay * 0.09], roll: [0, 0.18, -0.2][lay] };
};

export const shotAt = (f: number): Shot => {
  let s = 0; while (s < 15 && f >= L[s + 1]) s++;
  const a = L[s], b = s < 15 ? L[s + 1] : FRAMES, A: Actor[] = [];
  const S: Shot = { cam: { p: [0, 3.2, 10.5], l: [0, 1.9, -0.5], fov: 40 }, actors: A, shake: 0, awake: 1, sign: "AWAKE", signDrop: 0, extra: [0, 0, 0], mugs: [], clock: null, puffs: [] };
  const put = (kind: Actor["kind"], p: V3, o: FrontOpts, x: Partial<Actor> = {}) => A.push({ kind, x: p[0], y: p[1], z: p[2], o, ...x });
  const puff = (p: V3, f0: number, sz = 1) => S.puffs.push({ x: p[0], y: p[1] + 0.6, z: p[2] + 0.2, t: (f - f0) / 16, s: sz });
  const shake = (f0: number, k: number) => { S.shake = Math.max(S.shake, hit(f, f0, k)); };

  if (s === 0) { // the theft
    const st = at(0, "steals"), ch = at(0, "chair"), from = g(-0.45, 2.5), sl = seat(1), d = 11, fall = f >= st + 8;
    S.mugs = [{ x: -1.25, y: 0.03, z: 1.5, s: 1, steam: 1 }];
    if (f < st) put("C", from, idle(f, 1, { expr: "cool", arm: "fold", headTilt: Math.sin(f * 0.45) * 9 }));
    else put("C", hop(f, st, d, from, sl, 0.8), f < st + d ? { mode: "stroll", phase: f / 8, expr: "cool", arm: "up" } : chill(f, 1), { sq: land(f, st + d), roll: f < st + d ? -0.25 : 0 });
    const ax = lerp(2.4, 1.1, ease((f - 4) / (st - 4)));
    put("A", fall ? hop(f, st + 8, 6, g(1.1, 1.6), g(0.1, 2.0), 0.35) : g(ax, 1.6), fall ? { mode: "sit", expr: "alarmed", arm: "up", seed: 1, lean: 8 + land(f, st + 14) * 60 }
      : { mode: "stroll", phase: f / 16, expr: f > st - 14 ? "delighted" : "sleepy", facing: -1, seed: 1 }, { sq: land(f, st + 14) });
    shake(st + 14, 0.8); puff(g(0.1, 2.0), st + 14, 0.8);
    S.cam = f < st - 3 ? cam(f, 0, st, [-0.1, 1.8, 7.8], [-0.05, 1.75, 7.1], [0, 1.0, 1], [0.05, 1.0, 1], 38) : cam(f, st - 3, ch + 14, [0.2, 1.9, 7.2], [0.5, 1.7, 6.0], [0.2, 1.0, 1], [0.5, 0.9, 1], 38);
  } else if (s === 1) { // adenosine rains in
    const spots: V3[] = [g(-1.2, 1.7), g(1.15, 1.6), g(-0.5, 2.2), g(0.65, 2.6), g(-0.05, 3.5)], t = [a + 5, a + 24, at(1, "makes"), at(1, "chemical"), at(1, "adenosine") - 4];
    spots.forEach((p, i) => {
      if (f < t[i] - 9) return; const air = f < t[i];
      put("A", [p[0], drop(f, t[i], 6.5, 9), p[2]], air ? { mode: "fall", expr: "alarmed", seed: 1 + i } : idle(f, i, { expr: f < t[i] + 22 ? "puzzled" : "sleepy" }), { sq: land(f, t[i]), roll: air ? Math.sin(f * 0.6) * 0.2 : 0 });
      puff([p[0], -0.4, p[2]], t[i], 0.7); shake(t[i], 0.35);
    });
    S.cam = cam(f, a, b, [0, 3.0, 9.8], [0, 1.9, 7.6], [0, 1.7, 0], [0, 1.05, 2], 40);
  } else if (s === 2) { // wandering
    const t = (f - a) / (b - a);
    put("A", g(lerp(-1.3, 0.2, t), 2.6), { mode: "stroll", phase: f / 20, expr: "puzzled", facing: 1, turn: 0.6, look: Math.sin(f * 0.2), headTilt: Math.sin(f * 0.2) * 10, seed: 1 });
    put("A", g(1.9 - t, 1.75), { mode: "stroll", phase: f / 22 + 0.4, expr: "sleepy", facing: -1, turn: 0.6, seed: 3, headTilt: -6 });
    S.cam = cam(f, a, b, [-1.5, 1.6, 6.6], [0.1, 1.5, 6.0], [-1.1, 1.05, 1], [0.0, 1.0, 1], 40);
  } else if (s === 3) { // the first one sits, the sign dims
    const t0 = at(3, "sits") - 6, k = at(3, "slows"), sl = seat(0);
    put("A", hop(f, t0, 9, g(-0.4, 2.2), sl, 0.6), f < t0 ? { mode: "stroll", phase: f / 16, expr: "delighted", seed: 1 } : f < t0 + 9 ? { mode: "stand", arm: "up", expr: "delighted", seed: 1 }
      : f < t0 + 22 ? { mode: "sit", expr: "content", seed: 1 } : snooze(f, 0), { sq: land(f, t0 + 9) });
    S.awake = lerp(1, 0.6, ease((f - k) / 12)); S.sign = f < k + 5 ? "AWAKE" : "SLOWER...";
    S.cam = f < k - 8 ? cam(f, a, k, [-0.4, 1.7, 5.8], [-0.7, 1.6, 4.9], [-0.6, 0.95, 0], [-0.8, 0.95, 0], 40) : cam(f, k - 8, b, [0, 2.6, 9.6], [0, 2.8, 9.0], [0, 2.1, -1], [0, 2.3, -1], 43);
  } else if (s === 4) { // full house, night falls
    const t = [a - 30, a + 4, at(4, "every"), at(4, "taken")], bed = at(4, "bed") - 4;
    t.forEach((q, i) => {
      const sl = seat(i); if (f < q - 8) return;
      put("A", hop(f, q - 8, 8, [sl[0], sl[1] + 3, sl[2] + 0.6], sl, 0), f < q ? { mode: "fall", expr: "yell", seed: 1 + i } : snooze(f, i), { sq: land(f, q) }); shake(q, 0.5); if (i) puff(sl, q, 0.7);
    });
    S.awake = lerp(0.6, 0.04, ease((f - a) / (bed - a))); S.sign = f < bed ? "SLEEPY" : "BED. NOW.";
    S.cam = cam(f, a, b, [0.2, 2.9, 10.2], [0, 3.1, 9.2], [0, 2.0, -0.5], [0, 2.3, -0.8], 42);
  } else if (s === 5) { // the coffee lands, everyone is thrown out, caffeine climbs out
    const m = at(5, "coffee"), j = at(5, "walks"), out = g(-0.1, 3.75);
    S.mugs = [{ x: -0.1, y: f < m - 6 ? 9 : drop(f, m, 9), z: 2.3, s: 1.05, steam: f > m ? 1 : 0 }];
    for (let i = 0; i < 4; i++) {
      const side = i % 2 ? 1 : -1, d = 14 + i * 2, q = hop(f, m, d, seat(i), g(side * (i > 1 ? 1.55 : 1.22), i > 1 ? 1.5 : 2.5), 1.8);
      put("A", q, f < m ? snooze(f, i) : f < m + d ? { mode: "fall", expr: "terror", seed: 1 + i } : idle(f, i, { expr: "alarmed" }), { roll: f < m ? 0 : Math.sin(cl((f - m) / d) * Math.PI) * side * -0.7, sq: land(f, m + d) });
    }
    if (f >= j) {
      put("C", hop(f, j, 15, [-0.1, 0.2, 2.3], out, 2.3), f < j + 15 ? { mode: "stand", arm: "up", expr: "cool", seed: 2 } : idle(f, 1, { arm: "hips", expr: "cool" }), { sq: land(f, j + 15) });
      puff([-0.1, 1.2, 2.5], j, 1.1); puff([out[0], -0.4, out[2]], j + 15, 0.8);
    }
    puff([-0.1, -0.5, 3.0], m, 2.2); shake(m, 2.2); shake(j + 15, 0.5);
    S.awake = f < m ? 0.04 : lerp(0.04, 1, ease((f - m) / 8)); S.sign = f < m ? "BED. NOW." : f < j + 4 ? "HUH?!" : "AWAKE";
    S.cam = cam(f, a, b, [0, 3.0, 11.0], [0, 2.1, 9.2], [0, 1.9, 0], [0, 1.45, 1.5], 41);
  } else if (s === 6) { // lookalikes, then the same chair
    const fit = at(6, "fits"), sl = seat(1), twin = (e: Expr): FrontOpts => ({ mode: "stand", seed: 1, expr: e, arm: "hips", lean: Math.sin(f * 0.16) * 5, headTilt: Math.sin(f * 0.16) * 9 });
    if (f < fit - 4) {
      put("A", g(-0.5, 2.8), twin(f > a + 40 ? "suspicious" : "puzzled")); put("C", g(0.5, 2.8), twin("cool"));
      S.cam = cam(f, a, fit, [0, 1.6, 8.4], [0, 1.5, 7.5], [0, 1.0, 2], [0, 1.0, 2], 36);
    } else {
      put("C", hop(f, fit - 4, 10, g(0.4, 2.4), sl, 0.8), f < fit + 6 ? { mode: "stand", arm: "up", expr: "cool", seed: 2 } : chill(f, 1), { sq: land(f, fit + 6) }); put("A", g(-0.35, 1.9), idle(f, 0, { expr: "alarmed", arm: "point" }));
      S.cam = cam(f, fit - 4, b, [0.2, 1.7, 6.4], [0.35, 1.6, 5.8], [0.25, 1.0, 0.5], [0.35, 1.0, 0.5], 40);
    }
  } else if (s === 7) { // it just sits
    const j = at(7, "just"), q = at(7, "it", 1) - 6;
    put("C", seat(1), { mode: "sit", seed: 2, expr: f < j ? "deadpan" : "cool", headTilt: f < j ? 0 : Math.sin((f - b) * 0.2) * 5 });
    if (f > q) put("A", g(lerp(-1.4, -0.15, back((f - q) / 9)), 1.7), idle(f, 0, { expr: "unimpressed", lean: 9 }));
    S.cam = cam(f, a, b, [0.8, 1.4, 5.6], [0.42, 1.35, 5.6], [0.8, 0.95, 0.5], [0.42, 0.95, 0.5], 38);
  } else if (s === 8) { // blocked, wide awake
    const wd = at(8, "wide"), c = at(8, "can't") + 8; for (let i = 0; i < 4; i++) put("C", seat(i), chill(f, i * 0.2));
    [g(-1.02, 2.1), g(0.0, 2.6), g(1.02, 2.1)].forEach((p, i) => put("A", [p[0], p[1] + (f < c ? Math.abs(Math.sin((f + i * 5) * 0.24)) * 0.28 : 0), p[2]],
      idle(f, i, { expr: f < c ? "yell" : f < wd ? "gloom" : "alarmed", arm: f < c ? "up" : f < wd ? "shrug" : undefined })));
    S.sign = f < wd ? "AWAKE" : "WIDE AWAKE!"; shake(wd, 0.7); S.awake = f < wd ? 1 : 1.12 + 0.1 * Math.sin(f * 0.9);
    S.cam = f < wd - 12 ? cam(f, a, wd, [0, 2.4, 9.4], [0, 2.2, 8.5], [0, 1.4, 0], [0, 1.4, 0], 40) : cam(f, wd - 12, b, [0, 2.8, 9.6], [0, 3.0, 9.2], [0, 1.9, -1], [0, 2.0, -1], 43);
  } else if (s === 9) { // the queue, seen from the chairs
    const nv = at(9, "never"), q = at(9, "queue"), e: Expr[] = ["unamused", "annoyed", "tired", "bored", "sleepy"];
    for (let i = 0; i < 18; i++) {
      const near = i < 7, t = near ? -99 : q + (i - 7) * 4; if (f < t - 6) continue;
      put("A", [Math.sin(i * 0.62) * 0.75 + (i ? 0.1 : -0.2), drop(f, t, 3), 4.7 + i * 0.85], idle(f, i, { expr: i === 0 ? (f < nv ? "deadpan" : "annoyed") : e[i % 5], arm: i === 0 ? "fold" : i % 4 === 2 ? "hips" : undefined }), { sq: land(f, t) });
    }
    S.cam = cam(f, a, b, [0.1, 1.35, 1.65], [0.35, 4.3, 1.1], [0, 1.0, 6], [0.1, 0.5, 9], 42, 46);
  } else if (s === 10) { // five hours later, half are gone
    const gone = at(10, "gone") - 2, out = ease((f - gone + 14) / 10);
    for (let i = 0; i < 4; i++) {
      const bye = i === 0 || i === 3, sl = seat(i); if (bye) puff(sl, gone, 1.3);
      if (!bye || f < gone) put("C", sl, chill(f, i, bye && f > gone - 14 ? "worried" : "cool"), { roll: bye && f > gone - 10 ? Math.sin(f * 2) * 0.08 : 0 });
    }
    S.clock = { y: lerp(7, 3.1, back((f - a) / 10)) + out * 5, h: 9 + 5 * ease((f - a - 8) / (gone - a - 26)) }; S.awake = lerp(1, 0.75, ease((f - gone) / 10));
    S.cam = cam(f, a, b, [0, 2.9, 10.2], [0, 2.8, 9.3], [0, 2.1, 0], [0, 1.7, -0.3], 41);
  } else if (s === 11) { // the rush
    const op = at(11, "open"), wh = at(11, "whole");
    for (const i of [1, 2]) { puff(seat(i), op, 1.3); if (f < op) put("C", seat(i), chill(f, i, "worried"), { roll: Math.sin(f * 2) * 0.08 }); }
    for (let i = 0; i < 12 && f >= op - 4; i++) {
      const t = wh - 8 + i * 2.4, q = pile(i), run = cl((f - op) / (t - op)), st = g((i % 3 - 1) * 1.1, 5.4 + (i % 4) * 0.4 - run * 2.2), seed = 1 + (i % 5);
      put("A", f < t ? st : hop(f, t, 11, st, q.p, 1.7), f < t ? { mode: "march", phase: f / 9 + i * 0.3, expr: "delighted", arm: "up", seed } : f < t + 11 ? { mode: "fall", expr: "delighted", seed } : snooze(f, i), { sq: land(f, t + 11), roll: q.roll * cl((f - t) / 11) });
      shake(t + 11, 0.5); if (i % 3 === 0) puff(q.p, t + 11, 0.8);
    }
    S.awake = lerp(0.75, 0.3, ease((f - wh) / 40)); S.sign = f < wh + 10 ? "AWAKE?" : "UH OH"; S.cam = cam(f, a, b, [0, 3.0, 10.6], [0, 2.7, 9.0], [0, 1.6, 0], [0, 1.6, -0.2], 42);
  } else if (s === 12) { // the crash
    const c = at(12, "crash"); for (let i = 0; i < 12; i++) { const q = pile(i); put("A", q.p, snooze(f, i), { roll: q.roll }); }
    S.sign = "UH OH"; S.signDrop = Math.max(0, (f - c) / 30); shake(c, 2); S.awake = f < c ? 0.3 : lerp(0.3, 0, cl((f - c) / 5)); S.puffs.push({ x: 0.2, y: 3.9, z: -3, t: (f - c) / 16, s: 1.8 });
    S.cam = cam(f, a, b, [0, 2.9, 9.6], [0, 3.1, 9.0], [0, 2.4, -1], [0, 2.8, -1], 43);
  } else if (s === 13) { // every day, and the rats
    const r = at(13, "rats"), ex = at(13, "extra"), ms: V3[] = [[-1.05, 2.5, a + 8], [1.05, 2.5, at(13, "every")], [0, 3.5, at(13, "day") + 2]];
    if (f < r - 5) {
      S.mugs = ms.filter((m) => f > m[2] - 6).map((m) => ({ x: m[0], y: drop(f, m[2], 7), z: m[1], s: 0.72, steam: 1 }));
      ms.forEach((m) => { shake(m[2], 0.9); puff([m[0], -0.5, m[1] + 0.5], m[2], 1.2); }); for (let i = 0; i < 4; i++) put("C", seat(i), chill(f, i));
      S.cam = cam(f, a, r, [0, 2.7, 10], [0, 2.5, 9], [0, 1.5, 0], [0, 1.5, 0], 41);
    } else {
      put("R", [0, lerp(-1.9, 0.03, back((f - r + 5) / 8)), 1.75], { lean: Math.sin(f * 0.18) * 4, armK: f >= ex - 4 ? back((f - ex + 4) / 8) : 0.1, look: f >= ex ? 1 : 0, blink: f % 50 > 46 }, { s: 0.82 });
      for (let i = 0; i < 4; i++) put("C", seat(i), chill(f, i, f > ex ? "worried" : "cool"));
      S.extra = [0, 1, 2].map((i) => (f >= ex + i * 5 ? back((f - ex - i * 5) / 9) : 0)); [4, 5, 6].forEach((q, i) => puff(seat(q), ex + i * 5, 1.2)); shake(ex, 0.6);
      S.cam = cam(f, r - 5, b, [0, 2.2, 8.4], [0, 3.0, 9.8], [0, 1.3, 0.5], [0, 1.75, -1], 41);
    }
  } else if (s === 14) { // one coffee is not enough
    const e = at(14, "isn't"); S.extra = [1, 1, 1]; S.awake = lerp(0.8, 0.4, ease((f - a) / 30)); S.sign = "MEH";
    for (let i = 0; i < 7; i++) if (i === 1) put("C", seat(i), { mode: "sit", seed: 2, expr: f < e ? "nervous" : "overwhelmed", look: Math.sin(f * 0.4), headTilt: Math.sin(f * 0.4) * 10, arm: f < e ? undefined : "shrug" }); else put("A", seat(i), snooze(f, i));
    S.mugs = [{ x: -0.1, y: 0.03, z: 2.9, s: 0.5, steam: 0.6 }]; S.cam = cam(f, a, b, [0.5, 2.2, 7.5], [0, 3.3, 10.3], [0.6, 1.3, 0], [0, 2.1, -1], 42);
  } else { // the reveal: the mug was hiding them
    const h = at(15, "hid"), o = ease((f - h + 3) / 11), sp: V3[] = [[0, 0.03, 1.9], [-0.65, 0.03, 1.6], [0.65, 0.03, 1.6], [-0.32, 0.75, 1.45], [0.36, 0.75, 1.45], [0, 1.4, 1.3]];
    S.mugs = [{ x: lerp(-0.2, -5, o), y: 0.03, z: 2.5, s: 1.55, ry: 0.35 - o * 2, steam: 1 - o }]; S.awake = lerp(1, 0.35, ease((f - h) / 14)); S.sign = f < h ? "AWAKE" : "SO TIRED"; shake(h + 6, 0.6);
    if (f >= h - 3) { sp.forEach((p, i) => put("A", p, snooze(f, i), { sq: land(f, h + 8 + i) })); for (let i = 0; i < 4; i++) put("A", seat(i), snooze(f, i + 2)); }
    put("C", g(0.82, 3.7), idle(f, 1, { expr: f < h ? "cool" : "sheepish", arm: f < h ? "hips" : "shrug" })); S.cam = cam(f, a, b, [0.1, 1.9, 8.9], [0.1, 2.1, 9.5], [0.1, 1.35, 1], [0.05, 1.4, 1], 40);
  }
  return S;
};

/** caption phrases: up to ~24 characters, broken at sentence ends */
export const PHRASES = (() => {
  const out: { i0: number; i1: number; s: number; e: number }[] = []; let i0 = 0, len = 0;
  W.forEach((w, i) => {
    len += w.w.length + 1; const nx = W[i + 1];
    if (!nx || /[.?!]$/.test(w.w) || nx.l !== w.l || len + nx.w.length > 24 || (/,$/.test(w.w) && len > 10)) { out.push({ i0, i1: i, s: W[i0].s, e: w.e + 1 }); i0 = i + 1; len = 0; }
  });
  out.forEach((p, i) => { if (out[i + 1]) p.e = out[i + 1].s; });
  return out;
})();
