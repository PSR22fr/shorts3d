// Why you see colors when you rub your eyes (phosphenes), v2 style: bedroom, inside the eye, the lab, ancient Greece; YOU as the lead.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-rubeyes.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[60, 50, 120], [110, 96, 190]], floor: [[110, 80, 70], [150, 110, 90]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0);
  const i = room("inside"); st.flat(i, "rubeyes_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const gr = room("greek"); st.flat(gr, "rubeyes_greek", 0, 2.55, -2.4, 6.6);
  st.open = { greek: ["#8fd0ff", "#f2deb0"] };
});
const ep = direct(data, "bed", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const bed = (d: D, e: string) => { d.S.room = "bed"; d.put("YOU", g(0, 1.15), sit(d.f, 1, e as never)); };
  // two fists rubbing your eyes
  const rub = (d: D) => { for (const s of [-1, 1]) d.it("hand", [s * 0.13 + Math.sin(d.f * 0.9) * 0.03, 1.04 + Math.cos(d.f * 0.9) * 0.02, 1.75], 0.2, s * 0.4); };
  const show = (d: D, t: string) => { d.insert(0, 1.3, 1.6); d.it("rubeyes_show", [0, 1.3, 1.6], 1.0, d.f * 0.01, t); };
  return [
    // 0: rubbing your eyes in bed; the light show
    (d) => { const { f, close } = d, s = at(0, "show"); if (f < at(0, "light") - 2) { close(0, 1.05); bed(d, "cringe"); if (f > at(0, "rub")) rub(d); } else show(d, ""); d.shake(s, 0.3); },
    // 1: swirls, checkers, purple blobs, all for free
    (d) => { const { f, close } = d, c = at(1, "checkers"), b = at(1, "glowing"), fr = at(1, "all"); if (f < c) show(d, "swirl"); else if (f < b) show(d, "check"); else if (f < fr) show(d, "blob"); else { close(0, 1.05); bed(d, "delighted"); rub(d); } },
    // 2: but your eyes are closed; where's the light from?
    (d) => { const { f, close, mid } = d, w = at(2, "where"); if (f < w) { close(0, 1.05); bed(d, "smile_closed"); } else { mid(0, 1.3); bed(d, "puzzled"); P(d, "SCI", 0.95, 1.4, "thinking", "point", 2); d.pop(at(2, "coming"), "q", [0.5, 2.0, 1.5], 0.3); } },
    // 3: inside the eye: back wall full of light-catching cells
    (d) => { const { f, S, mid, insert, it } = d, c = at(3, "cells"); if (f < c - 3) { S.room = "inside"; mid(0, 1.3); P(d, "SCI", 0.6, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "awe"); } else { insert(0, 1.3, 1.6); it("rubeyes_cells", [0, 1.3, 1.6], 1.0); } },
    // 4: light hits them, they tell the brain "I see something"
    (d) => { const { f, insert, it } = d, h = at(4, "hits"), b = at(4, "brain"); insert(0, 1.3, 1.6); if (f < b) { it("rubeyes_cells", [0, 1.3, 1.6], 1.0, 0, f > h ? "fire" : ""); it("sun", [lerp(-0.7, -0.3, cl((f - d.a) / 20)), 1.8, 1.7], 0.3); } else { it("brain", [-0.2, 1.25, 1.6], 0.75); d.pop(at(4, "see"), "bubble", [0.5, 1.75, 1.7], 0.4, "I SEE!"); } },
    // 5: but these cells aren't very smart
    (d) => { const { f, insert, it } = d, s = at(5, "smart"); insert(0, 1.3, 1.6); it("rubeyes_cells", [0, 1.3, 1.6], 1.0); if (f > s) d.pop(s, "q", [0.55, 1.8, 1.7], 0.28); },
    // 6: squish them and they fire too, even in darkness
    (d) => { const { f, insert, it, shake } = d, s = at(6, "squish"), fi = at(6, "fire"), dk = at(6, "darkness"); insert(0, 1.3, 1.6); if (f < dk - 2) { it("rubeyes_eye", [0, 1.3, 1.6], 1.0, 0, f > s + 3 ? "push" : ""); } else { it("rubeyes_cells", [0, 1.3, 1.6], 1.0, 0, "fire"); } shake(fi, 0.4); },
    // 7: the brain: must be light!
    (d) => { const { f, S, mid, close, it } = d, l = at(7, "light"); S.room = "inside"; if (f < at(7, "goes")) { mid(0, 1.3); P(d, "SCI", 0, 1.0, "puzzled", "point", 2); d.pop(at(7, "signal"), "lightning", [0.6, 2.2, 1.2], 0.3); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, f < l ? "aha" : "joy", "up", 2); d.pop(l, "star", [0.5, 1.9, 1.5], 0.3); } },
    // 8: can't tell a push from light, so it paints colors
    (d) => { const { f, insert, it } = d, p = at(8, "push"), c = at(8, "paints"); if (f < c) { insert(0, 1.3, 1.6); it("hand", [-0.45, 1.3, 1.6], 0.45, 0.3); it("sun", [0.45, 1.3, 1.6], 0.45); if (f > p + 6) d.pop(p + 6, "q", [0, 1.75, 1.7], 0.28); } else show(d, ""); },
    // 9: the fake lights have a name: phosphenes
    (d) => { const { f, S, mid, close } = d, n = at(9, "phosphenes"); S.room = "lab"; if (f < n) { mid(0, 1.3); P(d, "SCI", 0.6, 0.6, "smile", "point", 2); P(d, "YOU", -0.7, 1.1, "puzzled"); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "confused"); d.pop(n, "sign", [0, 1.95, 1.4], 0.9, "PHOSPHENES"); } },
    // 10: noticed for thousands of years; ancient Greeks wrote about them
    (d) => { const { f, S, mid, insert, it } = d, g2 = at(10, "greeks"), w = at(10, "wrote"); S.room = "greek"; if (f < w) { mid(0, 1.3); P(d, "SCI", -0.6, 1.0, "thinking", "fold", 4); P(d, "W", 0.6, 1.0, "cringe", undefined, 5); if (f > g2) for (const s of [-1, 1]) it("hand", [0.6 + s * 0.08, 1.95, 1.2], 0.12, s * 0.4); } else { insert(0, 1.3, 1.6); it("rubeyes_scroll", [0, 1.3, 1.6], 0.95); } },
    // 11: don't rub too hard; pressing for long isn't good
    (d) => { const { f, S, close, mid, insert, it } = d, h = at(11, "hard"), pr = at(11, "pressing"); if (f < pr) { close(0, 1.05); bed(d, f < h ? "cringe" : "alarmed"); rub(d); d.pop(h, "cross", [0.5, 1.75, 1.6], 0.3); } else { S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0.6, 1.0, "stern", "point", 2); P(d, "YOU", -0.6, 1.1, "sheepish"); } },
    // 12: gentle is fine, mashing is not
    (d) => { const { f, close, it } = d, m = at(12, "mashing"); close(0, 1.05); if (f < m) { bed(d, "smile_closed"); it("hand", [0.13, 1.04, 1.75], 0.2, 0.4); d.pop(at(12, "fine"), "tick", [0.5, 1.75, 1.6], 0.3); } else { bed(d, "pained"); rub(d); d.pop(m + 4, "cross", [0.5, 1.75, 1.6], 0.3); d.shake(m, 0.4); } },
    // 13: punchline: the best free movie you'll ever watch
    (d) => { const { f, close, crane, it } = d, h = at(13, "honestly"), mv = at(13, "movie"); if (f < h) show(d, ""); else if (f < mv - 2) { crane(0); bed(d, "smug_content"); it("bubble", [0.5, 1.9, 1.3], 0.3); } else { close(0, 1.05); bed(d, "delighted"); rub(d); d.pop(mv, "rubeyes_ticket", [0.5, 1.75, 1.6], 0.45); } },
  ];
});
export default { ...ep, world };
