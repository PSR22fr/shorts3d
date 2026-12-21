// Why your lips get chapped in winter, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-lips.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, lerp } from "./anim";

const world = () => new Stage({ wall: [[120, 150, 190], [180, 200, 230]], floor: [[200, 210, 225], [240, 245, 250]], disc: "#f2f6fb", night: "#1c1d4a", day: "#c8daf0" }, (room, st) => {
  const s = room("snow"); st.flat(s, "lips_snow", 0, 2.55, -2.4, 6.6);
  const h = room("home"); st.flat(h, "lips_home", 0, 2.55, -2.4, 6.6); add(h, new RoundedBoxGeometry(2.4, 0.5, 0.9, 2, 0.08), std("#e8352b"), 0.6, 0.25, 0.4);
  const i = room("inside"); st.flat(i, "blush_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "snow", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // people walking past in the snow
  const street = (d: D, e = "neutral") => { const K = ["A", "B", "GRN", "RED", "COLD"]; const X = [-2.1, -1.3, 1.3, 2.1, -0.6]; K.forEach((k, i) => P(d, k, X[i] + Math.sin(d.f * 0.03 + i) * 0.15, i === 4 ? 0.2 : 0.6, i % 2 ? e : "worried", "fold", i + 2)); };
  const lips = (d: D, t: string, rz = 0) => d.it("lips_lips", [0, 1.25, 1.6], 0.95, rz, t);
  const flyDrops = (d: D, k: number) => { for (let i = 0; i < 4; i++) { const q = ((d.f - d.a) * 0.03 * k + i / 4) % 1; d.it("drop", [lerp(-0.4, -1.1, q) + i * 0.3, 1.4 + q * 0.5, 1.7], 0.14); } };
  return [
    // 0: freezing street; you lick your lips; they crack
    (d) => { const { f, mid, close, insert, shake } = d, lk = at(0, "lick"), cr = at(0, "crack"); if (f < lk) { mid(0, 1.3); street(d); P(d, "YOU", 0, 1.2, "pained", "fold"); d.pop(at(0, "freezing"), "snowball", [0.7, 2.2, 1.4], 0.3); } else if (f < cr) { close(0, 1.15); P(d, "YOU", 0, 1.2, "lick", "fold"); } else { insert(0, 1.25, 1.6); lips(d, "cracked"); shake(cr, 0.6); d.pop(cr, "crack", [0.62, 1.72, 1.7], 0.25); } },
    // 1: it hurts to smile. great.
    (d) => { const { f, close } = d, gr = at(1, "great"); close(0, 1.15); P(d, "YOU", 0, 1.2, f < at(1, "smile") ? "fake_smile" : f < gr ? "pained" : "unamused", "fold"); d.pop(at(1, "hurts"), "bang", [0.5, 1.75, 1.6], 0.25); },
    // 2: why do lips fall apart? scientist in the lab
    (d) => { const { f, S, mid, close } = d, w = at(2, "winter"); S.room = "lab"; if (f < w) { mid(0, 1.3); P(d, "SCI", 0.5, 0.6, "thinking", "point", 2); P(d, "YOU", -0.6, 1.2, "puzzled", "fold"); d.pop(at(2, "why"), "q", [-0.1, 2.3, 1.4], 0.3); } else { close(0.3, 1.15); P(d, "SCI", 0.3, 1.2, "smile", "point", 2); } },
    // 3: normal skin has an oil coat locking water in
    (d) => { const { f, S, insert, it } = d, o = at(3, "oil"); S.room = "inside"; insert(0, 1.25, 1.6); it("lips_skin", [0, 1.25, 1.6], 0.95, 0, "oil"); if (f > o) d.pop(at(3, "locks"), "lock", [0.62, 1.72, 1.7], 0.25); },
    // 4: lips have almost no oil glands
    (d) => { const { f, S, insert, close } = d, gl = at(4, "glands"); S.room = "inside"; if (f < at(4, "almost")) { close(0, 1.15); S.room = "lab"; P(d, "SCI", 0, 1.2, "plotting", "point", 2); } else { insert(0, 1.25, 1.6); lips(d, ""); d.pop(gl, "cross", [0.62, 1.72, 1.7], 0.25); } },
    // 5: lip skin is super thin
    (d) => { const { f, S, insert, it } = d, th = at(5, "thin"); S.room = "inside"; insert(0, 1.25, 1.6); it("lips_skin", [0, 1.25, 1.6], 0.95, 0, f < th ? "oil" : "thin"); if (f > th) d.pop(th + 3, "tag", [0.62, 1.72, 1.7], 0.25); },
    // 6: cold dry wind pulls the water out
    (d) => { const { f, S, mid, insert, it, shake } = d, p = at(6, "pulls"); if (f < p - 3) { S.room = "snow"; mid(0, 1.3); street(d, "pained"); P(d, "YOU", 0, 1.2, "pained", "fold"); it("lips_wind", [lerp(-1.6, 1.6, (f - d.a) / 50), 1.8, 1.5], 0.6); shake(at(6, "cold"), 0.3); } else { insert(0, 1.25, 1.6); lips(d, ""); flyDrops(d, 1); } },
    // 7: the heater dries them even more
    (d) => { const { f, S, mid, close } = d, ht = at(7, "heater"); S.room = "home"; if (f < at(7, "dries")) { mid(0, 1.2); S0(d, "YOU", -0.6, 1.2, "content"); d.pop(ht, "fire", [-1.4, 1.3, 1.2], 0.3); } else { close(-0.6, 1.05); S0(d, "YOU", -0.6, 1.2, "annoyed"); d.puff([-0.6, 1.6, 1.4], at(7, "dries"), 0.5); } },
    // 8: so you lick them; feels good
    (d) => { const { f, S, close } = d, gd = at(8, "good"); S.room = "home"; close(-0.6, 1.05); S0(d, "YOU", -0.6, 1.2, f < gd ? "lick" : "relief"); d.pop(gd, "tick", [-0.1, 1.6, 1.6], 0.25); },
    // 9: spit dries fast and takes more water
    (d) => { const { f, S, insert } = d, fa = at(9, "fast"); S.room = "inside"; insert(0, 1.25, 1.6); lips(d, f < fa ? "wet" : "cracked"); if (f > fa) flyDrops(d, 1.8); },
    // 10: spit has enzymes that break down food
    (d) => { const { f, S, insert, it } = d, fd = at(10, "food"); S.room = "inside"; insert(0, 1.25, 1.6); it("lips_enzyme", [-0.3, 1.25, 1.6], 0.42, Math.sin(f * 0.8) * 0.1); if (f < fd + 6) it("sandwich", [0.35, 1.25, 1.65], 0.38); else d.pop(fd + 6, "crack", [0.35, 1.3, 1.65], 0.3); },
    // 11: on your lips, they break down you
    (d) => { const { f, S, insert, close, it } = d, y = at(11, "you"); if (f < y) { S.room = "inside"; insert(0, 1.25, 1.6); lips(d, "cracked"); for (let i = 0; i < 3; i++) it("lips_enzyme", [-0.6 + i * 0.6, 1.25 + Math.sin(f * 0.5 + i) * 0.1, 1.7], 0.22, Math.sin(f * 0.9 + i) * 0.2); } else { S.room = "home"; close(-0.6, 1.05); S0(d, "YOU", -0.6, 1.2, "terror"); d.shake(y, 0.5); } },
    // 12: skip the licking; plain balm seals water in
    (d) => { const { f, S, close, insert, it } = d, b = at(12, "balm"); S.room = "home"; if (f < b - 3) { close(-0.6, 1.05); S0(d, "YOU", -0.6, 1.2, "determined"); d.pop(at(12, "licking"), "cross", [-0.1, 1.6, 1.6], 0.25); } else { insert(0, 1.25, 1.6); it("lips_balm", [0, 1.25, 1.6], 0.8, Math.sin(f * 0.2) * 0.05); d.pop(at(12, "seal"), "lock", [0.62, 1.72, 1.7], 0.25); } },
    // 13: your lips thank you, with a smile
    (d) => { const { f, S, crane, close } = d, sm = at(13, "smile"); S.room = "snow"; if (f < at(13, "probably")) { crane(0); street(d, "smile"); P(d, "YOU", 0, 1.2, "content", "hips"); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, f < sm ? "smile_closed" : "biggrin", "hips"); d.pop(sm, "heart", [0.55, 1.75, 1.6], 0.25); } },
  ];
});
export default { ...ep, world };
