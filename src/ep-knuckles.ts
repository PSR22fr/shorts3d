// Why knuckles crack, v2 style: exam hall, inside the joint, MRI room, grandma's house; YOU in the exam is the spine.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-knuckles.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 185, 150], [235, 220, 190]], floor: [[150, 100, 60], [190, 130, 80]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("exam"); st.flat(c, "knuckles_exam", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const m = room("mri"); st.flat(m, "knuckles_mri", 0, 2.55, -2.4, 6.6);
  const h = room("home"); st.flat(h, "knuckles_home", 0, 2.55, -2.4, 6.6); add(h, new RoundedBoxGeometry(1.2, 0.5, 0.8, 3, 0.1), std("#7d5aa8"), -1.2, 0.25, 0.3);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const ep = direct(data, "exam", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // the exam: 7 kids + you front row (x -0.6, z 1.1)
  const hall = (d: D, you: string, kids: string) => { d.S.room = "exam"; let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, kids); i++; } S0(d, "YOU", -0.6, 1.1, you); };
  const J = (d: D, t: string, s = 1.0) => { d.insert(0, 1.3, 1.6); d.it("knuckles_joint", [0, 1.3, 1.6], s, 0, t); };
  return [
    // 0: CRACK in a silent exam, the whole room flinches
    (d) => { const { f, close, crane, shake, it } = d, c = at(0, "crack"), fl = at(0, "flinches"); if (f < fl - 3) { close(-0.6, 1.0); hall(d, f < c ? "plotting" : "slygrin", "neutral"); it("bang", [-0.3, 1.3, 1.6], 0.25 * ease((f - c) / 5)); } else { crane(0); hall(d, "nervous", "shock"); P(d, "TEACH", 1.2, -1.2, "angry", "point", 3); } shake(c, 0.6); },
    // 1: nothing is breaking: x-ray, then you promise
    (d) => { const { f, insert, close, it } = d, p = at(1, "promise"); if (f < p - 2) { insert(0, 1.3, 1.6); it("knuckles_hand", [0, 1.3, 1.6], 0.95); it("tick", [0.4, 1.6, 1.7], 0.3 * ease((f - d.a - 15) / 6)); } else { close(-0.6, 1.0); hall(d, "smile", "suspicious"); } },
    // 2: the bag of slippery fluid
    (d) => J(d, ""),
    // 3: full of gas, sitting quietly
    (d) => { const { f, it } = d, q = at(3, "quietly"); J(d, "gas"); if (f > q) it("bubble", [0.45, 1.75, 1.7], 0.3, 0, "zzz"); },
    // 4: pull it apart, fast
    (d) => { const { f, close } = d, p = at(4, "pull"); if (f < p) { close(-0.6, 1.0); hall(d, "plotting", "bored"); } else J(d, f < p + 8 ? "" : "pull", 1.0); },
    // 5: pressure drops, bubble pops into being, CRACK
    (d) => { const { f, shake } = d, c = at(5, "crack"); J(d, f < c ? "pull" : "pop"); shake(c, 0.8); },
    // 6: filmed in an MRI. yes, really
    (d) => { const { f, S, mid, insert, it } = d, r = at(6, "really"); S.room = "mri"; if (f < r - 3) { mid(0, 1.3); P(d, "SCI", -1.0, 1.0, "thinking", "point", 2); P(d, "YOU", 0.9, 1.0, "suspicious"); P(d, "SCI", 1.7, 0.3, "smile", "fold", 4); } else { insert(0, 1.3, 1.6); it("knuckles_scan", [0, 1.3, 1.6], 0.95, 0, f > r + 6 ? "pop" : ""); } },
    // 7: can't crack again for twenty minutes: you try, nothing; clock
    (d) => { const { f, close, insert, it } = d, t = at(7, "twenty"); if (f < t - 2) { close(-0.6, 1.0); hall(d, "annoyed", "bored"); } else { insert(0, 1.3, 1.6); it("clock", [0, 1.3, 1.6], 0.8, 0, "20"); } },
    // 8: the gas soaks back in
    (d) => { const { f } = d, s = at(8, "soak"); J(d, f < s + 6 ? "pull" : "gas"); },
    // 9: grandma says yes
    (d) => { const { f, S, mid, close } = d, y = at(9, "yes"); S.room = "home"; if (f < y - 3) { mid(0, 1.3); P(d, "YOU", 0.7, 1.0, "puzzled"); P(d, "W", -0.6, 1.0, "suspicious", "hips", 4); } else { close(-0.6, 1.1); P(d, "W", -0.6, 1.0, "angry", "point", 4); P(d, "YOU", 0.5, 1.0, "nervous"); } },
    // 10: the doctor cracked only his left hand, for sixty years
    (d) => { const { f, S, mid, insert, it } = d, l = at(10, "left"), s = at(10, "sixty"); S.room = "lab"; if (f < l - 2) { mid(0, 1.3); P(d, "SCI", 0, 0.8, "slygrin", "up", 2); } else if (f < s - 2) { insert(0, 1.3, 1.6); it("knuckles_hand", [0, 1.3, 1.6], 0.95, 0, "left"); } else { insert(0, 1.3, 1.6); it("clock", [0, 1.3, 1.6], 0.8, (f - s) * 0.6); it("knuckles_hand", [0.5, 1.0, 1.7], 0.35, 0, "left"); } },
    // 11: no arthritis in either hand
    (d) => { const { f, insert, it } = d, e = at(11, "either"); insert(0, 1.3, 1.6); it("knuckles_hand", [-0.4, 1.3, 1.6], 0.55, 0, "left"); it("knuckles_hand", [0.4, 1.3, 1.6], 0.55); if (f > e) { it("tick", [-0.4, 1.3, 1.7], 0.3 * ease((f - e) / 6)); it("tick", [0.4, 1.3, 1.7], 0.3 * ease((f - e - 4) / 6)); } },
    // 12: he won a prize. kind of. crowd claps
    (d) => { const { f, S, mid, insert, it } = d, p = at(12, "prize"), k = at(12, "kind"); S.room = "lab"; if (f < p) { mid(0, 1.3); P(d, "SCI", 0, 0.8, "biggrin", "up", 2); for (const [x, kd] of [[-1.6, "A"], [-0.9, "GRN"], [0.9, "RED"], [1.6, "B"]] as const) P(d, kd, x, 1.6, "delighted", "up", 3); } else if (f < k - 2) { insert(0, 1.3, 1.6); it("knuckles_trophy", [0, 1.3, 1.6], 0.9); } else { mid(0, 1.3); P(d, "SCI", 0, 0.8, "smug", "chest", 2); it("knuckles_trophy", [0.55, 1.4, 1.2], 0.4); for (const [x, kd] of [[-1.6, "A"], [-0.9, "GRN"], [0.9, "RED"], [1.6, "B"]] as const) P(d, kd, x, 1.6, "deadpan", undefined, 3); } },
    // 13: crack away... not during the exam: everyone glares
    (d) => { const { f, close, crane, shake } = d, e = at(13, "exam"); if (f < e - 3) { close(-0.6, 1.0); hall(d, "slygrin", "neutral"); } else { crane(0); hall(d, "nervous", "angry"); P(d, "TEACH", 1.2, -1.2, "angry", "point", 3); } shake(e, 0.4); },
  ];
});
export default { ...ep, world };
