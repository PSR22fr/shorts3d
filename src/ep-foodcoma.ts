// Why you get sleepy after eating, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-foodcoma.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[80, 140, 110], [140, 200, 160]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c2a3a", day: "#c8f0d8" }, (room, st) => {
  const k = room("canteen"); st.flat(k, "foodcoma_canteen", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.6, 0.08, 0.9, 2, 0.03), std("#e8a856"), 0, 0.42, 1.0);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const i = room("inside"); st.flat(i, "foodcoma_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const p = room("park"); st.flat(p, "parkbg", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "canteen", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const klass = (d: D, e = "neutral") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, e); i++; } };
  return [
    // 0: giant lunch, then eyes closing
    (d) => { const { f, mid, close, it } = d, l = at(0, "ten"); if (f < l) { mid(0, 1.2); S0(d, "YOU", 0, 1.5, "delighted"); S0(d, "A", -1.0, 1.5, "shock"); S0(d, "B", 1.0, 1.5, "shock"); it("foodcoma_plate", [0, 1.0, 1.9], lerp(0.4, 0.6, ease((f - d.a) / 12))); } else { close(0, 1.25); S0(d, "YOU", 0, 1.5, f < at(0, "closing") ? "tired" : "sleepy"); d.pop(at(0, "closing"), "bubble", [0.6, 2.1, 1.7], 0.3, "zzz"); } },
    // 1: in class, the teacher talks, your brain leaves
    (d) => { const { S, f, mid, close } = d, b = at(1, "brain"); S.room = "class"; if (f < b) { mid(0, 1.3); klass(d, "bored"); S0(d, "YOU", -0.6, 1.1, "sleepy"); P(d, "TEACH", 1.2, -1.2, "smile", "point", 3); d.pop(at(1, "talking"), "bubble", [1.2, 2.9, -1.0], 0.4, "blah"); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "dazed"); d.it("brain", [lerp(-0.6, 0.9, ease((f - at(1, "left")) / 14)), lerp(1.6, 2.4, ease((f - at(1, "left")) / 14)), 1.5], 0.3); } },
    // 2: scientist tour
    (d) => { const { S, mid } = d; S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "sleepy"); },
    // 3: rest and digest mode
    (d) => { const { S, f, mid, close, it } = d, r = at(3, "rest"); S.room = "inside"; if (f < r) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { d.insert(0, 1.25, 1.6); it("stomach", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.2) * 0.05); d.pop(at(3, "mode"), "bubble", [0.6, 1.85, 1.7], 0.32, "REST"); } },
    // 4: GO -> CHILL switch
    (d) => { const { f, insert, it } = d, c = at(4, "chill"); insert(0, 1.25, 1.6); it("foodcoma_switch", [0, 1.25, 1.6], 0.9, 0, f > c - 3 ? "chill" : ""); if (f > c) d.pop(c, "tick", [0.6, 1.75, 1.7], 0.25); },
    // 5: the gut gets busy
    (d) => { const { S, f, mid, insert, it, shake } = d, b = at(5, "busy"); S.room = "inside"; if (f < at(5, "breaking")) { insert(0, 1.25, 1.6); it("stomach", [Math.sin(f * 0.8) * 0.03, 1.25, 1.6], 0.85, Math.sin(f * 0.7) * 0.08); shake(b, 0.3); } else { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "thinking", "point", 2); it("pasta", [-0.7, 1.6 + Math.sin(f * 0.3) * 0.05, 1.3], 0.3); } },
    // 6: gut hormones: you're full, relax
    (d) => { const { f, close, insert, it } = d, h = at(6, "hormones"), fu = at(6, "full"); if (f < fu) { insert(0, 1.25, 1.6); it("stomach", [0, 1.25, 1.6], 0.8); if (f > h) d.pop(h, "mail", [0.55, 1.7, 1.7], 0.28); } else { d.S.room = "canteen"; close(0, 1.25); S0(d, "YOU", 0, 1.5, "content"); d.pop(fu, "bubble", [0.6, 2.1, 1.7], 0.3, "FULL"); } },
    // 7: carbs -> serotonin -> calm brain
    (d) => { const { f, insert, it } = d, s = at(7, "serotonin"); insert(0, 1.25, 1.6); if (f < s) { it("foodcoma_plate", [0, 1.2, 1.6], 0.8); d.pop(at(7, "carb"), "bubble", [0.6, 1.8, 1.7], 0.28, "CARBS"); } else { it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.15) * 0.05); d.pop(at(7, "sleepy"), "bubble", [0.6, 1.8, 1.7], 0.28, "zzz"); } },
    // 8: body clock dips at 2 PM
    (d) => { const { f, insert, it } = d, dp = at(8, "dips"); insert(0, 1.25, 1.6); if (f < dp - 3) { it("clock", [0, 1.25, 1.6], 0.85); } else { it("foodcoma_dip", [0, 1.25, 1.6], 0.95); } },
    // 9: double trouble: you face-plant on the desk
    (d) => { const { S, f, mid, close, shake } = d, t = at(9, "double"); S.room = "class"; if (f < t) { mid(0, 1.3); klass(d, "neutral"); S0(d, "YOU", -0.6, 1.1, "sleepy"); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "dead"); d.pop(t, "bubble", [-0.05, 1.7, 1.6], 0.5, "x2"); } shake(t, 0.5); },
    // 10: stay awake: eat smaller
    (d) => { const { S, f, mid, it } = d, s = at(10, "smaller"); S.room = "canteen"; mid(0, 1.2); S0(d, "YOU", 0, 1.5, f < s ? "determined" : "smile"); it(f < s ? "foodcoma_plate" : "sandwich", f < s ? [0, 1.0, 1.9] : [0.75, 1.3, 1.9], f < s ? 0.55 : 0.35); if (f < s) d.pop(at(10, "awake"), "q", [0.8, 2.1, 1.3], 0.3); },
    // 11: protein and veggies, not a mountain of pasta
    (d) => { const { f, insert, it } = d, n = at(11, "not"); insert(0, 1.25, 1.6); if (f < n) { it("chicken", [-0.4, 1.25, 1.6], 0.45); it("leaf", [0.4, 1.25, 1.6], 0.45); d.pop(at(11, "protein"), "tick", [0, 1.75, 1.7], 0.25); } else { it("foodcoma_plate", [0, 1.2, 1.6], 0.8); d.pop(at(11, "pasta"), "cross", [0.5, 1.7, 1.7], 0.3); } },
    // 12: short walk after
    (d) => { const { S, f, mid } = d; S.room = "park"; mid(0, 1.2); P(d, "YOU", lerp(-1.4, 1.4, (f - d.a) / Math.max(1, d.b - d.a)), 1.1, "joy", undefined, 2); d.pop(at(12, "walk"), "sun", [1.4, 2.6, 0.2], 0.4); },
    // 13: lunch won: you asleep, plate smug
    (d) => { const { S, f, close, mid, it } = d, w = at(13, "won"); S.room = "canteen"; if (f < w) { mid(0, 1.2); S0(d, "YOU", 0, 1.5, "sheepish"); it("foodcoma_plate", [0, 1.0, 1.9], 0.5); } else { close(0, 1.25); S0(d, "YOU", 0, 1.5, "sleepy"); d.pop(w, "bubble", [0.6, 2.1, 1.7], 0.5, "KO"); d.pop(at(13, "fight"), "star", [-0.6, 2.0, 1.7], 0.25); } },
  ];
});
export default { ...ep, world };
