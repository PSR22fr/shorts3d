// Why you get leg cramps at night, v2 style: bedroom, inside the leg, the gym, the lab; YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-cramp.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[60, 64, 130], [110, 116, 200]], floor: [[110, 80, 70], [150, 110, 90]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.15);
  const i = room("inside"); st.flat(i, "cramp_inside", 0, 2.55, -2.4, 6.6);
  const gy = room("gym"); st.flat(gy, "cramp_gym", 0, 2.55, -2.4, 6.6); add(gy, new RoundedBoxGeometry(1.8, 0.08, 0.9, 2, 0.03), std("#4a6fd0"), 0, 0.04, 0.8);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "bed", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const bed = (d: D, e: string) => { d.S.room = "bed"; d.put("YOU", g(0, 1.15), sit(d.f, 1, e as never)); };
  const calf = (d: D, t: string, rz = 0) => { d.insert(0, 1.3, 1.6); d.it("cramp_calf", [0, 1.3, 1.6], 0.95, rz, t); };
  return [
    // 0: night, a big stretch... the calf turns to rock
    (d) => { const { f, close, shake } = d, s = at(0, "stretch"), r = at(0, "rock"); if (f < s) { close(0, 1.05); bed(d, "sleepy"); d.it("bubble", [0.45, 1.75, 1.6], 0.3, 0, "zzz"); } else if (f < r - 2) { close(0, 1.05); bed(d, "content"); } else { calf(d, "rock", Math.sin(f * 1.3) * 0.03); d.pop(r, "bang", [0.6, 1.75, 1.7], 0.3); } shake(r, 0.9); },
    // 1: can't move, can't scream, grab the leg and pray
    (d) => { const { f, close, mid } = d, sc = at(1, "scream"), gr = at(1, "grab"); if (f < sc) { close(0, 1.05); bed(d, "pained"); } else if (f < gr) { close(0, 1.05); bed(d, "terror"); d.shake(sc, 0.4); } else { mid(0, 1.3); bed(d, "cry"); d.pop(at(1, "pray"), "star", [0.55, 1.9, 1.3], 0.25); } },
    // 2: so what happened? the scientist pops up at the end of the bed
    (d) => { const { f, mid } = d; mid(0, 1.3); bed(d, "pained"); P(d, "SCI", 0.95, 1.4, "thinking", "point", 2); d.pop(at(2, "happened"), "q", [0.95, 2.3, 1.5], 0.3); },
    // 3: nerve sends one signal: squeeze
    (d) => { const { f, S, mid, insert, it } = d, n = at(3, "nerve"), q = at(3, "squeeze"); if (f < n) { S.room = "inside"; mid(0, 1.3); P(d, "SCI", 0.6, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { insert(0, 1.3, 1.6); it("cramp_nerve", [0, 1.3, 1.6], 0.95, 0, f > q ? "fire" : ""); if (f > q) d.pop(q, "bubble", [0.4, 1.8, 1.7], 0.35, "SQUEEZE"); } },
    // 4: normally squeeze, then let go
    (d) => { const { f, insert, it } = d, s = at(4, "squeezes"), go = at(4, "go"); insert(0, 1.3, 1.6); it("cramp_muscle", [0, 1.3, 1.6], 0.95, 0, f > s && f < go ? "squeeze" : ""); if (f > go) d.pop(go, "tick", [0.6, 1.75, 1.7], 0.25); },
    // 5: at night, legs still for hours, tucked up
    (d) => { const { f, crane, close, it } = d, st = at(5, "still"); if (f < st) { crane(0); bed(d, "sleepy"); } else { close(0, 1.05); bed(d, "sleepy"); it("clock", [0.6, 1.7, 1.5], 0.3, (f - st) * 0.15); } },
    // 6: point your toes under the blanket, calf gets shorter
    (d) => { const { f, insert, it } = d, t = at(6, "toes"), sh = at(6, "shorter"); insert(0, 1.3, 1.6); if (f < sh - 2) { it("cramp_foot", [0, 1.3, 1.6], 0.9, 0, f > t ? "point" : ""); } else { it("cramp_muscle", [0, 1.3, 1.6], 0.95, 0, "squeeze"); } },
    // 7: one tired nerve fires and fires and won't stop
    (d) => { const { f, insert, it, shake } = d, fi = at(7, "fires"), s = at(7, "stop"); insert(0, 1.3, 1.6); it("cramp_nerve", [0, 1.3, 1.6], 0.95, 0, f > fi && (f - fi) % 8 < 5 ? "fire" : ""); if (f > s) d.pop(s, "bell", [0.6, 1.8, 1.7], 0.3); shake(s, 0.5); },
    // 8: stuck in squeeze mode: the cramp
    (d) => { const { f, insert, close, it, shake } = d, st = at(8, "stuck"), c = at(8, "cramp"); if (f < c - 2) { insert(0, 1.3, 1.6); it("cramp_muscle", [0, 1.3, 1.6], 0.95, 0, f > st ? "stuck" : "squeeze"); } else { calf(d, "rock", Math.sin(f * 1.5) * 0.03); } shake(c, 0.7); },
    // 9: long days, workouts, too little water: the gym
    (d) => { const { f, S, mid, close, insert, it } = d, w = at(9, "workouts"), wa = at(9, "water"); S.room = "gym"; if (f < w) { mid(0, 1.3); P(d, "YOU", 0, 1.0, "tired"); } else if (f < wa) { close(0, 1.15); P(d, "YOU", 0, 1.2, "overwhelmed", "up"); d.puff([0, 1.9, 1.3], w, 0.5); } else { insert(0, 1.3, 1.6); it("cramp_water", [0, 1.3 - 0.1 * ease((f - wa) / 10), 1.6], 0.7, 0.3 * ease((f - wa) / 10)); d.pop(at(9, "worse"), "cross", [0.5, 1.7, 1.7], 0.3); } },
    // 10: scientists argue; nobody has the answer
    (d) => { const { f, S, mid, close } = d, n = at(10, "nobody"); S.room = "lab"; if (f < n) { mid(0, 1.3); P(d, "SCI", -0.7, 0.6, "angry", "point", 2); P(d, "T", 0.7, 0.6, "furious", "fist", 3); d.pop(at(10, "argue"), "bang", [0, 2.3, 0.8], 0.3); } else { close(0, 1.15); P(d, "SCI", -0.4, 1.2, "awkward", "shrug", 2); P(d, "T", 0.5, 1.2, "awkward", "shrug", 3); } },
    // 11: the fix: pull your toes up toward your face
    (d) => { const { f, close, insert, it } = d, t = at(11, "toes"); if (f < t - 3) { close(0, 1.05); bed(d, "determined"); } else { insert(0, 1.3, 1.6); it("cramp_foot", [0, 1.3, 1.6], 0.9, 0, f > t + 6 ? "up" : "point"); d.pop(at(11, "face"), "tick", [0.6, 1.75, 1.7], 0.25); } },
    // 12: the stretch calms the nerve, the rock melts
    (d) => { const { f, insert, close, it } = d, c = at(12, "calm"), m = at(12, "melts"); if (f < m - 2) { insert(0, 1.3, 1.6); it("cramp_nerve", [0, 1.3, 1.6], 0.95); if (f > c) d.pop(c, "bubble", [0.4, 1.8, 1.7], 0.3, "zzz"); } else if (f < m + 18) { calf(d, "red"); } else { close(0, 1.05); bed(d, "relief"); } },
    // 13: punchline: don't panic, grab your toes; your leg just forgot how to let go
    (d) => { const { f, close, mid, insert, it } = d, p = at(13, "panic"), dy = at(13, "dying"), go = at(13, "go"); if (f < p + 6) { mid(0, 1.3); bed(d, "pained"); d.shake(d.a, 0.4); } else if (f < dy) { insert(0, 1.3, 1.6); it("cramp_foot", [0, 1.3, 1.6], 0.9, 0, "up"); } else { close(0, 1.05); bed(d, f < go ? "unamused" : "smug"); if (f > go) d.pop(go, "cramp_calf", [0.55, 1.65, 1.6], 0.3, ""); } },
  ];
});
export default { ...ep, world };
