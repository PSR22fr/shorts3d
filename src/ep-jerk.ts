// Why you jolt awake falling asleep (hypnic jerk), v2 style: bedroom, sleepover dorm, the brain's control room, an ancient jungle.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-jerk.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[60, 64, 130], [110, 116, 200]], floor: [[110, 80, 70], [150, 110, 90]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.15);
  const d = room("dorm"); st.flat(d, "jerk_dorm", 0, 2.55, -2.4, 6.6); for (const x of [-1.6, 0, 1.6]) add(d, new RoundedBoxGeometry(1.3, 0.3, 0.8, 3, 0.1), std("#6c8fe0"), x, 0.15, 0.5);
  const c = room("control"); st.flat(c, "jerk_control", 0, 2.55, -2.4, 6.6); add(c, new RoundedBoxGeometry(3.6, 0.8, 0.8, 4, 0.06), std("#4a4f5a"), 0, 0.4, -0.5);
  const t = room("tree"); st.flat(t, "jerk_tree", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "bed", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z + 1, expr as never));
  const bed = (d: D, e: string) => { d.S.room = "bed"; S0(d, "YOU", 0, 1.15, e); };
  // control room crew: three operators at the desk
  const crew = (d: D, e: string, arm?: string) => { d.S.room = "control"; P(d, "SCI", -1.2, 0.4, e, arm, 2); P(d, "DJ", 0, 0.4, e, arm, 3); P(d, "ORA", 1.2, 0.4, e, arm, 4); };
  const L3 = (d: D, up: boolean, y = 1.95) => { for (const x of [-0.6, 0, 0.6]) d.it("jerk_lever", [x, y, 1.5], 0.4, 0, up ? "up" : ""); };
  return [
    // 0: drifting off... falling... JOLT
    (d) => { const { f, close, insert, it, shake } = d, fa = at(0, "falling"), j = at(0, "jolt"); if (f < fa - 2) { close(0, 1.05); bed(d, "sleepy"); it("bubble", [0.4, 1.75, 1.6], 0.3, 0, "zzz"); } else if (f < j - 2) { insert(0, 1.3, 1.6); it("jerk_ape", [0, lerp(1.3, 0.9, cl((f - fa) / 15)), 1.6], 0.8, 0.2, "slip"); } else { close(0, 1.05); bed(d, "shock"); d.puff([0, 1.2, 1.4], j); } shake(j, 0.9); },
    // 1: whole body kicks; wide awake. great.
    (d) => { const { f, mid, close } = d, gr = at(1, "great"); if (f < gr - 2) { mid(0, 1.3); bed(d, "dazed"); d.shake(at(1, "kicks"), 0.5); } else { close(0, 1.05); bed(d, "unamused"); } },
    // 2: a sleep start; almost everyone gets them: sleepover, everyone jolts in turn
    (d) => { const { f, S, crane, it } = d, e = at(2, "everyone"); S.room = "dorm"; crane(0); const K = ["A", "B", "GRN", "RED", "T", "W"]; K.forEach((k, i) => S0(d, k, -1.9 + i * 0.76, 0.9 + (i % 2) * 0.3, f > e + i * 4 && f < e + i * 4 + 25 ? "shock" : "sleepy")); },
    // 3: as you fall asleep, muscles go limp
    (d) => { const { f, close, insert, it } = d, l = at(3, "limp"); if (f < l - 10) { close(0, 1.05); bed(d, "sleepy"); } else { insert(0, 1.3, 1.6); it("jerk_muscle", [0, 1.3, 1.6], 0.95, 0, f < l ? "" : "limp"); } },
    // 4: the brain hands control over: control room, levers go down one by one
    (d) => { const { f, mid, insert, it } = d, c = at(4, "control"); if (f < c) { mid(0, 1.3); crew(d, "sleepy"); } else { insert(0, 1.3, 1.6); [-0.5, 0, 0.5].forEach((x, i) => it("jerk_lever", [x, 1.3, 1.6], 0.45, 0, f < c + 6 + i * 8 ? "up" : "")); } },
    // 5: messy handover: alarm, every lever slams up
    (d) => { const { f, crane, insert, it, shake } = d, m = at(5, "messy"), o = at(5, "once"); if (f < o - 2) { crane(0); crew(d, f < m ? "sleepy" : "shock", f < m ? undefined : "up"); } else { insert(0, 1.3, 1.6); it("jerk_muscle", [0, 1.3, 1.6], 0.95, 0, "fire"); } shake(o, 0.8); },
    // 6: one wild idea: an old alarm from when ancestors slept in trees
    (d) => { const { f, S, mid, insert, it } = d, t = at(6, "trees"); if (f < t - 3) { mid(0, 1.3); crew(d, "thinking", "point"); } else { S.room = "tree"; insert(0, 1.4, 1.6); it("jerk_ape", [0, 1.4, 1.6], 0.95); it("bubble", [0.45, 1.8, 1.7], 0.3, 0, "zzz"); } },
    // 7: muscles floppy, brain panics: falling out of the tree?
    (d) => { const { f, S, insert, close, it } = d, p = at(7, "panics"); if (f < p - 2) { S.room = "tree"; insert(0, 1.4, 1.6); it("jerk_ape", [0, 1.4 - 0.1 * ease((f - d.a) / 30), 1.6], 0.95, 0.12 * ease((f - d.a) / 30), "slip"); } else { close(0, 1.15); crew(d, "shock", "up"); it("bang", [0, 2.0, 1.5], 0.3); } },
    // 8: so it yanks every muscle, just in case
    (d) => { const { f, insert, mid, it, shake } = d, y = at(8, "yanks"); if (f < y + 15) { mid(0, 1.3); crew(d, "angry", "fist"); L3(d, f > y); } else { insert(0, 1.3, 1.6); it("jerk_muscle", [0, 1.3, 1.6], 0.95, 0, "fire"); } shake(y, 0.7); },
    // 9: more when stressed, or too much coffee
    (d) => { const { f, close, insert, it } = d, c = at(9, "coffee"); if (f < c - 2) { close(0, 1.05); bed(d, "nervous"); it("phone", [0.45, 1.3, 1.5], 0.25); } else { insert(0, 1.3, 1.6); for (let i = 0; i < 3; i++) it("jerk_coffee", [-0.45 + i * 0.45, 1.3, 1.6], 0.42 * ease((f - c - i * 5) / 6)); } },
    // 10: super tired, fall asleep too fast
    (d) => { const { f, mid, close } = d, fa = at(10, "fast"); if (f < fa - 2) { mid(0, 1.3); bed(d, "dazed"); } else { close(0, 1.05); bed(d, f < fa + 12 ? "sleepy" : "shock"); d.shake(fa + 12, 0.6); } },
    // 11: totally harmless; the brain is just being dramatic
    (d) => { const { f, close, insert, it } = d, dr = at(11, "dramatic"); if (f < dr - 3) { insert(0, 1.3, 1.6); it("brain", [0, 1.3, 1.6], 0.85); it("tick", [0.45, 1.6, 1.7], 0.3); } else { close(0, 1.15); d.S.room = "control"; P(d, "DJ", 0, 0.4, "shock", "up", 3); P(d, "SCI", -1.2, 0.4, "deadpan", "fold", 2); P(d, "ORA", 1.2, 0.4, "unamused", "fold", 4); } },
    // 12: next time you jolt awake: you didn't fall out of a tree
    (d) => { const { f, close, it } = d, j = at(12, "jolt"), t = at(12, "tree"); close(0, 1.05); bed(d, f < j ? "sleepy" : f < t ? "shock" : "relief"); d.shake(j, 0.6); if (f > t - 4) { it("bubble", [0.5, 1.75, 1.6], 0.32); it("jerk_ape", [0.5, 1.75, 1.65], 0.18); it("cross", [0.5, 1.75, 1.7], 0.2); } },
    // 13: you're safe. probably. (the ancestor is on your windowsill)
    (d) => { const { f, close, mid, it } = d, p = at(13, "probably"); if (f < p - 2) { close(0, 1.05); bed(d, "smile"); } else { mid(0, 1.3); bed(d, "suspicious"); it("jerk_ape", [-1.0, 2.0, 0.6], 0.55, 0, "slip"); } },
  ];
});
export default { ...ep, world };
