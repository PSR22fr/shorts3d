// Why you hiccup. A twitchy muscle, a slamming door, and an inner fish.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-hiccup.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 90, 110], [250, 150, 160]], floor: [[220, 120, 130], [250, 180, 180]], disc: "#ffd0da", night: "#3a1530", day: "#f7b9c4" }, (room, st) => {
  const s = room("sea"); for (const [x, h] of [[-2.3, 2.2], [-1.6, 1.4], [2.0, 2.6], [2.6, 1.6]]) add(s, new THREE.ConeGeometry(0.25, h, 6), std("#3fa65a", 0.8), x, h / 2, -1.2);
  for (const [x, z] of [[-1.4, 0.8], [1.6, 0.6]]) add(s, new THREE.SphereGeometry(0.4, 14, 10), std("#c8b48a", 0.95), x, 0.2, z);
  const t = room("throat"); for (const x of [-2.1, 2.1]) add(t, new RoundedBoxGeometry(1.2, 5, 1.2, 4, 0.5), std("#e86a80", 0.6), x, 2.5, -0.6);
  room("plain"); st.open = { sea: ["#2f7fd0", "#d9c08a"] };
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, hop = 0, kind = "YOU") => d.put(kind, [x, 0.03 + hop, 2.1], idle(d.f, kind.length, { expr: expr as never, arm: arm as never }));
  const jolt = (f: number, f0: number) => (f >= f0 && f < f0 + 8 ? Math.sin(((f - f0) / 8) * Math.PI) * 0.35 : 0);
  return [
    (d) => { const { f, close, pop, shake } = d, h = at(0, "hic"), p = at(0, "pointless"); close(0, 1.35); me(d, 0, f < p ? "shock" : "unamused", undefined, jolt(f, h)); pop(h, "tag", [0, 2.85, 2.2], 1.1, "HIC!"); shake(h, 1.0); },
    (d) => { const { f, mid, it, pop } = d, m = at(1, "muscle"); mid(0, 1.35); it("lungs", [0, 1.45, 2.1], 1.8, Math.sin(f * 0.1) * 0.02); pop(at(1, "diaphragm"), "tag", [0, 2.85, 2.2], 0.95, "DIAPHRAGM"); pop(m, "tick", [0.9, 0.55, 2.4], 0.4); },
    (d) => { const { f, mid, it, pop } = d, s = at(2, "smooth"); mid(0, 1.35); it("lungs", [0, 1.45, 2.1], 1.7 + Math.sin(f * 0.12) * 0.12); pop(s, "breath", [0.9, 2.5, 2.3], 0.6); },
    (d) => { const { f, mid, it, pop, shake } = d, p = at(3, "poked"), e = at(3, "eat"), z = at(3, "fizzy"); mid(0, 1.35); if (f < e - 2) { it("lungs", [0, 1.45, 2.1], 1.7); pop(p, "hand", [0.8, 1.0, 2.3], 0.7, undefined, -0.8); shake(p, 0.6); } else { me(d, -0.5, f < z ? "chew" : "grin"); pop(e, "cake", [0.6, 1.1, 2.3], 0.6); pop(z, "soda", [0.6, 2.2, 2.3], 0.7); } },
    (d) => { const { f, mid, it, pop, shake } = d, t = at(4, "twitches"), y = at(4, "yanks"); mid(0, 1.35); it("lungs", [Math.sin(f * 1.6) * (f > t ? 0.05 : 0), 1.45 + jolt(f, y) * 0.5, 2.1], 1.7 + jolt(f, t) * 0.3); pop(y, "breath", [0, 2.7, 2.3], 0.7, undefined, 1.57); shake(t, 0.6); shake(y, 0.8); },
    (d) => { const { f, S, mid, it, pop, shake } = d, s = at(5, "slams"), h = at(5, "hic"); S.room = "throat"; mid(0, 1.4); it(f < s ? "dooropen" : "door", [0, 1.5, 2.0], 1.6); pop(h, "tag", [0, 2.9, 2.3], 1.0, "HIC!"); shake(s, 1.2); },
    (d) => { const { f, S, mid, it, pop, shake } = d, a = at(6, "slam"), b = at(6, "every"), c = at(6, "time"); S.room = "throat"; mid(0, 1.4); for (const [k, t0] of [[0, a], [1, b], [2, c]]) { it(f > t0 && f < t0 + 5 ? "door" : "dooropen", [-1 + k, 1.4, 2.0], 0.8); shake(t0, 0.5); } pop(at(6, "sound"), "note", [0, 2.7, 2.2], 0.6); },
    (d) => { const { f, mid, it, pop } = d, b = at(7, "babies"), h = at(7, "hiccup"); mid(0, 1.35); if (f < b - 2) { me(d, 0, "puzzled", "point"); pop(at(7, "why"), "q", [0.7, 2.6, 2.2], 0.75); } else { it("baby", [0, 1.4 + jolt(f, h) * 0.5, 2.1], 1.4); pop(h, "tag", [0, 2.75, 2.3], 0.8, "hic!"); } },
    (d) => { const { f, S, mid, it, pop } = d, fi = at(8, "fish"); S.room = "sea"; mid(0, 1.35); it("fish", [lerp(-0.5, 0.3, ease((f - d.a) / 40)), 1.4 + Math.sin(f * 0.15) * 0.08, 2.1], 1.5); pop(at(8, "old"), "tag", [0, 2.85, 2.2], 0.9, "VERY OLD"); pop(fi, "tick", [0.9, 2.2, 2.3], 0.4); },
    (d) => { const { f, S, mid, it, pop, shake } = d, s = at(9, "snapping"), j = at(9, "just"); S.room = "sea"; mid(0, 1.35); it("fish", [-0.3, 1.3, 2.1], 1.4, Math.sin(f * 0.2) * 0.05); for (let i = 0; i < 3; i++) { const q = ((f - d.a) * 0.03 + i / 3) % 1; it("drop", [0.5 + q * 0.6, 1.4 + Math.sin(q * 6) * 0.1, 2.2], 0.2); } if (f > j) me(d, 0.7, "shock", undefined, jolt(f, j + 3)); pop(s, "door", [0.75, 2.5, 2.2], 0.5); shake(s, 0.5); shake(j + 3, 0.7); },
    (d) => { const { f, mid, it, pop } = d, b = at(10, "burp"), m = at(10, "milk"); mid(0, 1.35); it("baby", [-0.4, 1.4, 2.1], 1.2); pop(b, "bubble", [0.5, 2.5, 2.2], 0.75, "BURP"); pop(m, "milk", [0.75, 1.1, 2.3], 0.6); },
    (d) => { const { f, mid, pop } = d, m = at(11, "minutes"); mid(0, 1.35); me(d, 0, f < m ? "neutral" : "relief"); pop(m, "clock", [0.75, 2.5, 2.2], 0.65, "5 min"); },
    (d) => { const { f, mid, pop, shake } = d, o = at(12, "osborne"), y = at(12, "years"); mid(0, 1.35); me(d, 0, f < y ? "neutral" : "dazed", undefined, jolt(f, o + 10) + jolt(f, y), "T"); pop(y, "tag", [0, 2.85, 2.2], 1.05, "68 YEARS"); shake(y, 0.9); },
    (d) => { const { f, mid, it, pop } = d, b = at(13, "birthday"); mid(0, 1.35); if (f < b - 2) { me(d, 0, "shock", "up"); pop(d.a + 2, "tag", [0, 2.85, 2.2], 1.05, "68!"); } else { it("cake", [-0.55, 0.9, 2.3], 0.8); me(d, 0.45, "grin", "up", jolt(f, b + 8), "T"); pop(b + 8, "bubble", [0.4, 2.6, 2.2], 0.6, "hic!"); } },
    (d) => { const { f, S, mid, it, pop } = d, p = at(14, "panic"), fi = at(14, "fish"); mid(0, 1.35); if (f < fi - 3) me(d, 0, f < p ? "awkward" : "relief"); else { S.room = "sea"; it("fish", [0, 1.4, 2.1], 1.4, Math.sin(f * 0.3) * 0.1); pop(at(14, "hi"), "bubble", [0.5, 2.6, 2.2], 0.6, "HI!"); } },
  ];
});
export default { ...ep, world };
