// Why muscles hurt two days later (v2 style): gym, home stairs, lab; YOU learns DOMS the hard way.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-sore.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 140, 70], [240, 190, 110]], floor: [[60, 55, 70], [90, 85, 100]], disc: "#e8d2b0", night: "#2a1d3a", day: "#f0d4b4" }, (room, st) => {
  const gy = room("gym"); st.flat(gy, "sore_gym", 0, 2.55, -2.4, 6.6); add(gy, new RoundedBoxGeometry(1.6, 0.4, 0.6, 2, 0.06), std("#3a3540"), -1.6, 0.2, -0.6); add(gy, new RoundedBoxGeometry(1.6, 0.4, 0.6, 2, 0.06), std("#3a3540"), 1.6, 0.2, -0.6);
  const s = room("stairs"); st.flat(s, "sore_stairs", 0, 2.55, -2.4, 6.6); for (let i = 0; i < 4; i++) add(s, new RoundedBoxGeometry(2.6, 0.22, 0.5, 2, 0.03), std(i % 2 ? "#c98a4a" : "#b87a3a"), 0.6, 0.11 + (3 - i) * 0.22, -1.6 + i * 0.5);
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(1.0, 0.5, 0.9, 4, 0.1), std("#4a6fd0"), 0.7, 0.25, 0.9);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "gym", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // gym regulars lifting in the background
  const gym = (d: D, e = "determined") => { const K = ["RED", "GRN", "T", "ORA", "DJ"]; K.forEach((k, i) => P(d, k, -2.2 + i * 1.1, i % 2 ? -0.2 : 0.4, e, i % 2 ? "up" : undefined, i + 2)); };
  return [
    // 0: Monday you lift and feel fine; Wednesday you can't sit down
    (d) => { const { f, S, mid, close, insert, it, shake } = d, w = at(0, "wednesday"), s = at(0, "sit"); if (f < w - 4) { mid(0, 1.2); gym(d); P(d, "YOU", 0, 1.4, "grin", "up"); } else if (f < s - 4) { insert(0, 1.3, 1.8); it("sore_cal", [0, 1.3, 1.8], 0.85, 0, "WED"); } else { S.room = "bed"; close(0.4, 1.0); P(d, "YOU", 0.4, 1.3, "pained"); } shake(s + 4, 0.5); },
    // 1: why two days later?
    (d) => { const { f, S, close } = d; S.room = "bed"; close(0.4, 1.0); P(d, "YOU", 0.4, 1.3, "confused"); },
    // 2: delayed muscle soreness, not lactic acid: lab, scientist crosses out the bottle
    (d) => { const { f, S, mid, insert, it, pop } = d, la = at(2, "lactic"); S.room = "lab"; if (f < la - 2) { mid(0, 1.3); P(d, "SCI", 0, 0.3, "smug", "point", 2); P(d, "YOU", -1.2, 1.3, "pained"); } else { insert(0, 1.3, 1.6); it("sore_acid", [0, 1.3, 1.6], 0.85); pop(la + 8, "cross", [0, 1.3, 1.7], 0.8); } },
    // 3: gone within an hour: the acid drains away by the clock
    (d) => { const { f, insert, it } = d, h = at(3, "hour"); insert(0, 1.3, 1.6); it("clock", [0.55, 1.65, 1.6], 0.4, f * 0.1); it("sore_acid", [-0.15, 1.2, 1.65], 0.8 * (f < at(3, "gone") ? 1 : Math.max(0.05, 1 - cl((f - at(3, "gone")) / 40)))); },
    // 4: tiny damage: zoom into the muscle
    (d) => { const { f, insert, it } = d, dm = at(4, "damage"); insert(0, 1.3, 1.6); it("sore_muscle", [0, 1.3, 1.6], 0.95, 0, f > dm ? "torn" : ""); },
    // 5: push hard in a new way: crane over the gym, then tears appear
    (d) => { const { f, S, crane, insert, it, shake } = d, te = at(5, "tears"); S.room = "gym"; if (f < te - 4) { crane(0); gym(d); P(d, "YOU", 0, 1.6, "determined", "up"); } else { insert(0, 1.3, 1.6); it("sore_muscle", [0, 1.3, 1.6], 0.95, 0, "torn"); } shake(te, 0.5); },
    // 6: the body sends in a repair team
    (d) => { const { f, insert, it, pop } = d, t = at(6, "team"); insert(0, 1.3, 1.6); it("sore_muscle", [0, 1.25, 1.5], 0.9, 0, "torn"); for (let i = 0; i < 3; i++) pop(t + i * 5, "sore_fixer", [-0.55 + i * 0.55, 1.75, 1.7], 0.32); },
    // 7: swelling makes nerves touchy: swollen muscle, zaps
    (d) => { const { f, insert, it, pop } = d, sw = at(7, "swelling"), n = at(7, "nerves"); insert(0, 1.3, 1.6); it("sore_muscle", [0, 1.3, 1.6], 0.95, 0, f > sw ? "swollen" : "torn"); pop(n, "lightning", [-0.6, 1.75, 1.7], 0.3); pop(n + 5, "lightning", [0.6, 1.7, 1.7], 0.3); },
    // 8: takes time: calendar flips, pain peaks; you on the bed, groaning
    (d) => { const { f, S, insert, close, it } = d, pk = at(8, "peaks"); if (f < pk - 2) { insert(0, 1.3, 1.8); it("sore_cal", [0, 1.3, 1.8], 0.85, 0, f < pk - 20 ? "MON" : "TUE"); } else { S.room = "bed"; close(0.4, 1.0); P(d, "YOU", 0.4, 1.3, "cry"); } },
    // 9: the worst: going down stairs
    (d) => { const { f, S, mid, close, shake } = d, st = at(9, "stairs"); S.room = "stairs"; if (f < st + 10) { mid(0.4, 1.4); const q = cl(f / 60); P(d, "YOU", lerp(1.3, 0.2, q), lerp(-1.4, -0.4, q), "fear"); } else { close(0.2, 1.3); P(d, "YOU", 0.2, -0.4, "pained", "up"); } shake(st + 4, 0.6); },
    // 10: muscles stretching while they work get hurt most
    (d) => { const { f, insert, it } = d, s = at(10, "stretching"); insert(0, 1.3, 1.6); it("sore_muscle", [0, 1.3, 1.6], 0.95, 0, f > s ? "long" : ""); },
    // 11: good news: they rebuild stronger
    (d) => { const { f, insert, it } = d, st = at(11, "stronger"); insert(0, 1.3, 1.6); it("sore_muscle", [0, 1.3, 1.6], f > st ? 0.95 : 0.8, 0, f > st ? "big" : ""); if (f > st) it("star", [0.6, 1.8, 1.7], 0.25); },
    // 12: next time, same workout barely hurts: you, smug, at the gym
    (d) => { const { f, S, mid, close } = d, b = at(12, "barely"); S.room = "gym"; if (f < b - 4) { mid(0, 1.2); gym(d, "awe"); P(d, "YOU", 0, 1.4, "determined", "up"); } else { close(0, 1.2); P(d, "YOU", 0, 1.4, "smug"); } },
    // 13: pain, but progress... ow
    (d) => { const { f, S, close, shake } = d, o = at(13, "ow"); S.room = "gym"; close(0, 1.2); P(d, "YOU", 0, 1.4, f < o ? "smile" : "pained", f < o ? "up" : undefined); shake(o, 0.6); },
  ];
});
export default { ...ep, world };
