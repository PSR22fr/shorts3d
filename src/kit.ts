// Kit for the 100-Short batch: each spoken line is a list of cuts [word it starts on, picture]. Every cut gets its own camera push.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { std, add } from "./world";
import { Stage, direct, D, Look } from "./stage";
import { g, idle, sit, lerp, back, cam, ease, V3 } from "./anim";

type Who = { arm?: string; z?: number; m?: "jump" | "sit" | "walk" | "shake" | "lie"; s?: number; y?: number; to?: number; look?: number };
type Big = { t?: string; s?: number; x?: number; y?: number; z?: number; rz?: number; m?: "bob" | "shake" | "spin" | "pulse" | "still" | "tilt"; from?: "l" | "r" | "t" | "b" | "pop" | "no"; to?: [number, number] };
type Stream = { n?: number; a: [number, number]; b: [number, number]; s?: number; sp?: number; w?: number; z?: number; t?: string; spin?: boolean };
export type Cut = [string, (c: C) => void];
export class C {
  f: number; k: number; e: number; mode: "close" | "mid" | "ins" | "crane" = "mid"; cx = 0;
  constructor(public d: D, public l: number, public a: number, public b: number, public at: (l: number, w: string, n?: number) => number) { this.f = d.f; this.k = d.f - a; this.e = ease((d.f - a) / Math.max(1, b - a)); }
  /** frame of a spoken word in this line: "word" or "word:1" for the second time it is said */
  w(s: string) { if (!s) return this.a; const [p, n] = s.split(":"); return this.at(this.l, p, Number(n ?? 0)); }
  after(s: string) { return this.f >= this.w(s); }
  room(n: string) { this.d.S.room = n; return this; }
  private view(p0: V3, p1: V3, l0: V3, fov: number) { this.d.S.cam = cam(this.f, this.a, this.b, p0, p1, l0, l0, fov); }
  close(x = 0, y = 1.15) { this.mode = "close"; this.cx = x; this.view([x, y + 0.43, 7.35], [x, y + 0.3, 6.5], [x, y, 1.5], 39); return this; }
  mid(x = 0, y = 1.3) { this.mode = "mid"; this.cx = x; this.view([x - 0.25, y + 0.6, 9.2], [x + 0.25, y + 0.5, 8.4], [x, y, 0.5], 40); return this; }
  ins(x = 0, y = 1.25, z = 1.6) { this.mode = "ins"; this.cx = x; this.view([x, y + 0.1, z + 3.35], [x, y + 0.05, z + 2.8], [x, y, z], 36); return this; }
  crane(x = 0) { this.mode = "crane"; this.cx = x; this.view([x, 5.2, 11.5], [x, 3.4, 9.6], [x, 1.1, -0.2], 44); return this; }
  low(x = 0) { this.mode = "close"; this.cx = x; this.view([x, 0.7, 7.4], [x, 0.85, 6.7], [x, 1.45, 1.2], 41); return this; }
  who(kind: string, x: number, expr: string, o: Who = {}) {
    const { f } = this, z = o.z ?? 1.2, s = Math.abs(Math.round(x * 7 + z * 3)) + 1, X = o.to === undefined ? x : lerp(x, o.to, this.e), opt = { expr: expr as never, arm: o.arm as never, look: o.look };
    const y = 0.03 + (o.y ?? 0) + (o.m === "jump" ? Math.abs(Math.sin(f * 0.33 + s)) * 0.2 : 0), sx = o.m === "shake" ? Math.sin(f * 1.9) * 0.035 : 0;
    const F = o.m === "sit" ? sit(f, s, expr as never, { arm: o.arm as never, look: o.look }) : o.m === "walk" ? idle(f, s, { ...opt, mode: "stroll", phase: f * 0.22 } as never) : idle(f, s, opt);
    if (o.m === "lie") { this.d.it("bed5", [X, 0.86, z - 0.3], 2.6, 0); this.d.put(kind, [X + 0.32, 0.86, z], F, { s: 0.85, roll: Math.PI / 2 } as never); this.d.it("bedcover", [X, 0.86, z + 0.35], 2.6, 0); return this; }
    this.d.put(kind, [X + sx, y, z], F, { s: o.s } as never); return this;
  }
  /** a crowd in two rows behind the lead */
  crowd(kinds: string[], e: string[], m?: Who["m"], arm?: string, z = 0.5) { kinds.forEach((k, i) => { const n = kinds.length, w = n > 4 ? 2 : (this.mode === "close" ? 0.6 : this.mode === "mid" ? [0, 0, 0.7, 0.95, 1.35][n] : 2), x = lerp(-w, w, n > 1 ? i / (n - 1) : 0.5); this.who(k, n > 3 && Math.abs(x) < 0.45 ? x + 0.5 : x, e[i % e.length], { z: z - (i % 2) * 0.5, m, arm }); }); return this; }
  /** a big prop with an entrance and living motion */
  big(k: string, o: Big = {}) {
    const { f } = this, m = o.m ?? "bob", en = o.from ?? "pop", q = back(this.k / 9), r = 1 - ease((this.k + 3) / 10), s = o.s ?? 0.95, x0 = this.cx + (o.x ?? 0), y0 = o.y ?? 1.25;
    const x = (o.to ? lerp(x0, this.cx + o.to[0], this.e) : x0) + (en === "l" || en === "r" ? (en === "l" ? -1 : 1) * (this.mode === "ins" ? 1.45 : 2.2) * r : 0) + (m === "shake" ? Math.sin(f * 1.7) * 0.02 : 0);
    const y = (o.to ? lerp(y0, o.to[1], this.e) : y0) + (en === "t" ? 1.8 * r : en === "b" ? -1.8 * r : 0) + (m === "bob" ? Math.sin(f * 0.17) * 0.025 : 0);
    const rz = (o.rz ?? 0) + (m === "spin" ? f * 0.12 : m === "tilt" ? Math.sin(f * 0.22) * 0.12 : m === "shake" ? Math.sin(f * 1.3) * 0.04 : m === "bob" ? Math.sin(f * 0.11) * 0.03 : 0);
    this.d.it(k, [x, y, o.z ?? 1.6], s * (en === "pop" ? 0.55 + 0.45 * q : 1) * (m === "pulse" ? 1 + Math.sin(f * 0.45) * 0.05 : 1), rz, o.t); return this;
  }
  /** a small prop that pops up on a word: r/l = beside, t = above; add a digit to stack them */
  pop(word: string, k: string, side = "r", t?: string, s?: number, dly = 0) {
    const P = { ins: [0.6, 1.76, 1.75, 0.28], close: [0.6, 1.82, 1.7, 0.5], mid: [0.9, 2.3, 1.4, 0.66], crane: [1.1, 2.7, 1.2, 0.8] }[this.mode], n = Number(side[1] ?? 0), sg = side[0] === "l" ? -1 : side[0] === "t" ? 0 : 1, z = (s ?? 1) * P[3] * (/^(bubble|tag|sign)$/.test(k) ? 1.55 : 1);
    this.d.pop(this.w(word) + dly, k, [this.cx + sg * P[0], P[1] - n * P[3] * 1.15 + (sg ? (this.mode === "close" && /^(tag|sign)$/.test(k) ? 0.3 : 0) : this.mode === "close" ? 0.34 : 0.12), P[2]], z, t); return this;
  }
  /** props flowing along a line, for ever */
  stream(k: string, o: Stream) { const n = o.n ?? 5; for (let i = 0; i < n; i++) { const q = (((this.f * (o.sp ?? 0.03) + i / n) % 1) + 1) % 1, fd = Math.min(1, q * 6, (1 - q) * 6), j = Math.sin(i * 2.4 + 0.4) * Math.min(o.w ?? 0.15, this.mode === "ins" ? 0.4 : 9); this.d.it(k, [this.cx + lerp(o.a[0], o.b[0], q) + j, lerp(o.a[1], o.b[1], q) + j * 0.6, o.z ?? 1.72], (o.s ?? 0.16) * fd, o.spin ? this.f * 0.1 + i : Math.sin(this.f * 0.15 + i) * 0.2, o.t); } return this; }
  hit(word: string, k = 0.6) { this.d.shake(this.w(word), k); return this; }
  puff(word: string, x = 0, y = 1.3, s = 0.7) { this.d.puff([this.cx + x, y, 1.8], this.w(word), s); return this; }
  spot() { this.d.S.spot = 0.8; return this; }
  alarm() { this.d.S.alarm = 0.5; return this; }
}
/** furniture: [w, h, d, colour, x, y, z] */
type Fur = [number, number, number, string, number, number, number];
export const LAB: [string, ...Fur[]] = ["labwall", [3.4, 0.9, 1.0, "#5b8fb0", 0, 0.45, -0.6]];
export const make = (data: { duration: number; words: unknown }, look: Partial<Look>, rooms: Record<string, [string, ...Fur[]]>, lines: Cut[][]) => {
  const L: Look = { wall: [[120, 90, 150], [180, 140, 210]], floor: [[150, 110, 90], [210, 165, 130]], disc: "#e8d2b0", night: "#1c1d4a", day: "#cfe0f4", ...look };
  const world = () => new Stage(L, (room, st) => { for (const n in rooms) { const r = room(n), [k, ...fur] = rooms[n]; st.flat(r, k, 0, 2.55, -2.4, 6.6); for (const [w, h, dp, c, x, y, z] of fur) add(r, new RoundedBoxGeometry(w, h, dp, 3, Math.min(0.06, h / 3)), std(c), x, y, z); } });
  const ep = direct(data, Object.keys(rooms)[0], 1, (at, starts) => lines.map((cuts, l) => {
    const F = cuts.map(([w], i) => { if (!i) return -1; const [p, n] = w.split(":"); return at(l, p, Number(n ?? 0)) - 2; }); F.forEach((x, i) => { if (i > 1 && x <= F[i - 1]) throw new Error(`line ${l}: cut "${cuts[i][0]}" is out of order`); });
    return (d: D) => { let i = 0; while (i < F.length - 1 && d.f >= F[i + 1]) i++; const c = new C(d, l, i ? F[i] : d.a, i < F.length - 1 ? F[i + 1] : d.b, at); cuts[i][1](c); };
  }));
  return { ...ep, world };
};
