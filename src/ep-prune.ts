// Why fingers go pruney. Not soaking: your nerves fold the skin on purpose, maybe to give you rain tyres.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-prune.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[110, 190, 210], [180, 230, 240]], floor: [[150, 210, 220], [215, 240, 245]], disc: "#e6faff", night: "#14354a", day: "#b9e8f4" }, (room) => {
  const b = room("bath"); add(b, new RoundedBoxGeometry(4.2, 1.1, 2.2, 5, 0.4), std("#fffaf0", 0.3), 0, 0.55, 0.3); add(b, new RoundedBoxGeometry(3.8, 0.1, 1.8, 4, 0.05), std("#7cc9f7", 0.2), 0, 1.06, 0.3);
  for (let i = 0; i < 5; i++) add(b, new THREE.SphereGeometry(0.22 + (i % 2) * 0.1, 14, 10), std("#ffffff", 0.9), -1.4 + i * 0.7, 1.15, 0.0 + (i % 2) * 0.4);
  const l = room("lab"); for (const s of [-1, 1]) add(l, new RoundedBoxGeometry(1.1, 1.9, 0.7, 4, 0.06), std("#5b8fb0"), s * 1.95, 0.95, -1.6);
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU") => d.put(kind, g(x, 2.1), idle(d.f, kind.length, { expr: expr as never, arm: arm as never }));
  const rain = (d: D) => { for (let i = 0; i < 8; i++) { const q = (d.f * 0.03 + i * 0.37) % 1; d.it("drop", [-1.2 + ((i * 0.61) % 1) * 2.4, 3.3 - q * 3, 1.5 + (i % 3) * 0.4], 0.15); } };
  return [
    (d) => { const { f, S, mid, it, pop } = d, r = at(0, "raisins"); S.room = "bath"; mid(0, 1.5); me(d, 0, f < r ? "content" : "shock", f < r ? undefined : "up"); pop(at(0, "long"), "clock", [-0.9, 2.6, 2.2], 0.5); pop(r, "raisin", [0.85, 2.5, 2.3], 0.6); },
    (d) => { const { f, mid, it, pop } = d, s = at(1, "sponge"); mid(0, 1.35); me(d, -0.55, "smug", "point", "A"); pop(at(1, "soaks"), "drop", [0.55, 2.4, 2.2], 0.45); pop(s, "sponge", [0.6, 1.3, 2.3], 0.75); },
    (d) => { const { f, mid, pop, shake } = d, n = at(2, "nope"), h = at(2, "hundred"); mid(0, 1.35); me(d, -0.55, "determined", "point", "SCI"); pop(n, "cross", [0.6, 2.5, 2.2], 0.6); pop(h, "clock", [0.6, 1.3, 2.3], 0.6, "1930s"); shake(n, 0.6); },
    (d) => { const { f, mid, it, pop } = d, c = at(3, "cut"), w = at(3, "wrinkle"); mid(0, 1.35); it("hand", [0, 1.35, 2.1], 1.6); pop(c, "scissors", [0.8, 2.3, 2.3], 0.55); pop(w, "sign", [0, 2.95, 2.0], 0.8, "NO WRINKLES"); },
    (d) => { const { f, mid, pop } = d, p = at(4, "purpose"); mid(0, 1.35); me(d, 0, f < p ? "suspicious" : "aha", f < p ? undefined : "up"); pop(p, "tag", [0, 2.85, 2.2], 0.9, "ON PURPOSE"); },
    (d) => { const { f, mid, it, pop } = d, n = at(5, "notice"), s = at(5, "squeeze"); mid(0, 1.35); pop(at(5, "water"), "drop", [-0.8, 2.5, 2.2], 0.45); pop(n, "lightning", [-0.8, 1.4, 2.2], 0.55); it("vessel", [0.3, 1.4, 2.1], 1.1, 0, f < s ? "" : "thin"); pop(s, "tag", [0.3, 2.8, 2.2], 0.75, "SQUEEZE"); },
    (d) => { const { f, mid, it, pop } = d, fo = at(6, "folds"); mid(0, 1.35); it(f < fo ? "hand" : "raisin", [0, 1.35, 2.1], f < fo ? 1.5 : 1.3 * ease((f - fo) / 6) + 0.2); pop(fo, "tag", [0, 2.85, 2.2], 0.8, "FOLD!"); },
    (d) => { const { f, mid, pop } = d; mid(0, 1.35); me(d, 0, "puzzled", "point"); pop(at(7, "why"), "q", [0.7, 2.6, 2.2], 0.7); },
    (d) => { const { f, close, it, pop } = d, c = at(8, "channels"), t = at(8, "tyre"); close(0, 1.25); it("raisin", [-0.45, 1.25, 2.3], f < t ? 1.3 : 1.0); pop(c, "tag", [0, 2.6, 2.4], 0.7, "CHANNELS"); pop(t, "tyre", [0.6, 1.25, 2.4], 0.8, undefined); },
    (d) => { const { f, mid, it, pop } = d, a = at(9, "away"), gr = at(9, "grip"); mid(0, 1.35); it("tyre", [-0.3, 1.2, 2.1], 1.2, f * 0.08); rain(d); pop(a, "drop", [0.85, 1.0, 2.3], 0.4); pop(gr, "hand", [0.75, 2.4, 2.2], 0.6); },
    (d) => { const { f, S, mid, it, pop } = d, m = at(10, "marbles"); S.room = "lab"; mid(0, 1.35); me(d, -0.75, "determined", "point"); it("box", [0.0, 0.7, 2.2], 0.6); it("box", [1.0, 0.7, 2.2], 0.6); const q = ((f - m) / 20) % 1; if (f > m) it("marble", [lerp(0, 1.0, q), 1.15 + Math.sin(q * Math.PI) * 0.5, 2.3], 0.3); },
    (d) => { const { f, S, mid, pop, shake } = d, fa = at(11, "faster"); S.room = "lab"; mid(0, 1.35); me(d, -0.5, f < fa ? "determined" : "joy", f < fa ? undefined : "up"); pop(at(11, "pruney"), "raisin", [0.7, 1.4, 2.3], 0.55); pop(fa, "tag", [0.4, 2.8, 2.2], 0.85, "FASTER!"); shake(fa, 0.5); },
    (d) => { const { f, S, mid, pop } = d, df = at(12, "difference"), o = at(12, "out"); S.room = "lab"; mid(0, 1.35); me(d, -0.6, f < df ? "skeptic" : "unbothered", undefined, "SCI"); me(d, 0.6, "awkward", undefined, "YOU"); pop(df, "sign", [0, 2.9, 2.0], 0.8, "NO DIFFERENCE"); pop(o, "q", [0.6, 2.4, 2.2], 0.5); },
    (d) => { const { f, mid, it, pop } = d, r = at(13, "rain"); mid(0, 1.35); me(d, -0.5, "content"); if (f > r) rain(d); pop(r, "tyre", [0.65, 1.3, 2.3], 0.6); pop(r + 5, "tyre", [0.95, 2.2, 2.2], 0.4); },
    (d) => { const { f, S, mid, pop } = d, b = at(14, "themselves"); S.room = "bath"; mid(0, 1.5); me(d, 0, f < b ? "smile" : "smug", "up"); pop(b, "tick", [0.75, 2.6, 2.2], 0.55); },
  ];
});
export default { ...ep, world };
