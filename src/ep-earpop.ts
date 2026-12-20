// Why ears pop on planes, v2 style: painted sets (cabin, inside the ear, clinic), passengers, 2-3 cuts per line.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-earpop.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 210, 225], [235, 240, 248]], floor: [[60, 90, 168], [90, 120, 200]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("cabin"); st.flat(c, "earpop_cabin", 0, 2.55, -2.4, 6.6);
  for (const z of [-0.35, 0.65]) for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) add(c, new RoundedBoxGeometry(0.62, 1.05, 0.16, 2, 0.05), std(z < 0 ? "#3d5aa8" : "#4a6fd0"), x, 0.55, z);
  const e = room("ear"); st.flat(e, "earpop_ear", 0, 2.55, -2.4, 6.6);
  const k = room("clinic"); st.flat(k, "earpop_clinic", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.2, 0.5, 0.9, 3, 0.08), std("#f4f6fa"), 0.9, 0.25, -0.5);
});
const ROW = ["T", "GRN", "W", "DJ", "RED"];
const ep = direct(data, "cabin", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z + 2, expr as never));
  // passengers: back row full, front row has you in the middle with a neighbour
  const cabin = (d: D, you: string, nb = "bored", back = "bored") => { d.S.room = "cabin"; [-1.5, -0.75, 0.75, 1.5].forEach((x, i) => S0(d, ROW[i], x, -0.05, back)); S0(d, "A", -0.75, 0.95, back); S0(d, "YOU", 0, 0.95, you); S0(d, "B", 0.75, 0.95, nb); };
  return [
    // 0: takeoff, rumble, then POP
    (d) => { const { f, mid, close, shake, it } = d, p = at(0, "pop"), r = at(0, "rude"); if (f < p - 3) { mid(0, 1.3); cabin(d, "neutral"); shake(d.a, 0.3); } else { close(0, 1.15); cabin(d, f < r ? "shock" : "annoyed"); it("bang", [0.35, 1.75, 1.5], 0.3 * ease((f - p) / 5)); } shake(p, 0.7); },
    // 1: inside the ear: the little room full of air
    (d) => { const { f, S, mid, insert, it } = d, r = at(1, "room"); S.room = "ear"; if (f < r - 3) { mid(0, 1.5); P(d, "SCI", -1.1, 1.0, "smile", "point", 2); } else { insert(0.4, 1.5, 1.6); it("earpop_drum", [-0.3, 1.5, 1.6], 0.7); for (let i = 0; i < 4; i++) it("ball", [0.35 + (i % 2) * 0.3, 1.35 + Math.floor(i / 2) * 0.3 + Math.sin(f * 0.2 + i) * 0.03, 1.6], 0.16); } },
    // 2: on the ground: balance even
    (d) => { const { f, close, insert, it } = d, m = at(2, "matches"); if (f < m - 3) { close(0, 1.15); cabin(d, "smile"); it("earpop_scale", [0, 1.95, 1.4], 0.45, 0, "even"); } else { insert(0, 1.3, 1.6); it("earpop_scale", [0, 1.3, 1.6], 0.95, 0, "even"); } },
    // 3: climbing: crane over the cabin, then the scale tips
    (d) => { const { f, crane, insert, it } = d, t = at(3, "thinner"); if (f < t - 3) { crane(0); cabin(d, "nervous", "bored", "smile"); } else { insert(0, 1.3, 1.6); it("earpop_scale", [0, 1.3, 1.6], 0.95, 0, f < t + 8 ? "even" : "tilt"); } },
    // 4: the trapped air never got the memo
    (d) => { const { f, S, insert, mid, it } = d, m = at(4, "memo"); if (f < m - 2) { S.room = "ear"; mid(0, 1.5); P(d, "SCI", -1.1, 1.0, "thinking", "point", 2); } else { insert(0, 1.3, 1.6); it("mail", [0, 1.3, 1.6], 0.8, 0.1); it("cross", [0.1, 1.3, 1.7], 0.6 * ease((f - m) / 6)); } },
    // 5: the eardrum bulges out; ow
    (d) => { const { f, insert, close, it, shake } = d, b = at(5, "balloon"), o = at(5, "ow"); if (f < o - 2) { insert(0, 1.4, 1.6); it("earpop_drum", [0, 1.4, 1.6], 0.7 + 0.25 * ease((f - b) / 12), 0, f < b ? "" : "out"); } else { close(0, 1.15); cabin(d, "pained", "suspicious"); } shake(o, 0.6); },
    // 6: the secret exit: tube down to the throat
    (d) => { const { f, S, mid, insert, it } = d, tb = at(6, "tube"); S.room = "ear"; if (f < tb - 2) { mid(0, 1.5); P(d, "SCI", -1.1, 1.0, "plotting", "point", 2); P(d, "YOU", 1.1, 1.0, "awe"); } else { insert(0, 1.3, 1.6); it("earpop_tube", [0, 1.3, 1.6], 1.0, 0, "shut"); } },
    // 7: shut, until you swallow or yawn
    (d) => { const { f, insert, close, it } = d, sw = at(7, "swallow"), op = at(7, "opens"); if (f < sw - 2) { insert(0, 1.3, 1.6); it("earpop_tube", [0, 1.3, 1.6], 1.0, 0, "shut"); } else if (f < op - 2) { close(0, 1.15); cabin(d, "chew"); } else { insert(0, 1.3, 1.6); it("earpop_tube", [0, 1.3, 1.6], 1.0, 0, "open"); } },
    // 8: air rushes through, POP, relief
    (d) => { const { f, insert, close, it, shake } = d, p = at(8, "pop"); if (f < p - 2) { insert(0, 1.3, 1.6); it("earpop_tube", [0, 1.3, 1.6], 1.0, 0, "open"); it("breath", [0, lerp(1.9, 0.8, cl((f - d.a) / 40)), 1.7], 0.4, -Math.PI / 2); it("earpop_scale", [0.55, 1.65, 1.7], 0.3, 0, "even"); } else { close(0, 1.15); cabin(d, "relief"); it("star", [0.35, 1.75, 1.5], 0.25 * ease((f - p) / 5)); } shake(p, 0.5); },
    // 9: landing is worse: crane, then the tube lets air out but not in
    (d) => { const { f, crane, insert, it } = d, l = at(9, "tube"); if (f < l - 2) { crane(0); cabin(d, "nervous", "nervous", "nervous"); d.shake(d.a, 0.3); } else { insert(0, 1.3, 1.6); it("earpop_tube", [0, 1.3, 1.6], 1.0, 0, "shut"); it("breath", [0.55, 1.6, 1.7], 0.35, Math.PI / 2); it("cross", [0.55, 1.6, 1.75], 0.3); } },
    // 10: babies cry on landing; crying and sucking fix it
    (d) => { const { f, mid, insert, it } = d, c = at(10, "crying"); if (f < c - 2) { mid(0, 1.3); cabin(d, "annoyed", "annoyed", "annoyed"); it("baby", [-0.75, 1.55, 1.3], 0.4, Math.sin(f * 0.6) * 0.1); it("bubble", [-0.75, 2.1, 1.3], 0.35, 0, "WAAH"); } else { insert(0, 1.3, 1.6); it("baby", [0, 1.3, 1.6], 0.8); it("milk", [0.45, 1.1, 1.7], 0.35, -0.4); } },
    // 11: a cold blocks the tube with snot
    (d) => { const { f, S, mid, insert, it } = d, s = at(11, "snot"); S.room = "clinic"; if (f < s - 2) { mid(0, 1.3); P(d, "COLD", -0.5, 1.0, "pained"); P(d, "SCI", 0.7, 0.6, "suspicious", "fold", 2); it("drop", [-0.35, 1.5, 1.4], 0.15); } else { insert(0, 1.3, 1.6); it("earpop_tube", [0, 1.3, 1.6], 1.0, 0, "snot"); } },
    // 12: gum, swallow, yawn big
    (d) => { const { f, close, insert, it } = d, gm = at(12, "gum"), y = at(12, "yawn"); if (f < gm + 10) { insert(0, 1.3, 1.6); it("gum", [0, 1.3, 1.6], 0.7); } else { close(0, 1.15); cabin(d, f < y ? "chew" : "sleepy", "bored"); } },
    // 13: punchline: your ears are happy, the neighbour gets the yawn breath
    (d) => { const { f, close, mid, it } = d, n = at(13, "next"); if (f < n - 2) { close(0, 1.15); cabin(d, "smug"); it("heart", [0.3, 1.8, 1.5], 0.22); } else { mid(0.3, 1.3); cabin(d, "sleepy", "unamused", "suspicious"); it("breath", [0.4, 1.75, 1.3], 0.35); } },
  ];
});
export default { ...ep, world };
