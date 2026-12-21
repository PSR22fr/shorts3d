// Why your voice cracks, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-voicecrack.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "ORA", "W", "COLD"];
const world = () => new Stage({ wall: [[120, 40, 50], [170, 70, 80]], floor: [[140, 100, 60], [190, 150, 100]], disc: "#e8d2b0", night: "#1c1d4a", day: "#f0c4b4" }, (room, st) => {
  const h = room("hall"); st.flat(h, "voicecrack_hall", 0, 2.55, -2.4, 6.6); add(h, new RoundedBoxGeometry(0.8, 0.72, 0.5, 3, 0.05), std("#7b4527"), 0, 0.36, -0.2);
  const i = room("inside"); st.flat(i, "voicecrack_throat", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "hall", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1, y = 0) => { const p = g(x, z); p[1] += y; d.put(kind, p, idle(d.f, seed, { expr: expr as never, arm: arm as never })); };
  // the audience: 8 sitting kids in two rows in front of the stage; base = everyone's face
  const crowd = (d: D, base = "bored", turn = -99, e2 = "laugh") => { let i = 0; for (const z of [1.0, 1.8]) for (const x of [-2.1, -0.7, 0.7, 2.1]) { d.put(KIDS[i], g(x + (z > 1.5 ? 0.7 : 0), z), sit(d.f, i * 3 + 1, (d.f > turn ? (i % 2 ? e2 : "shock") : base) as never)); i++; } };
  const podium = (d: D, kind: string, e: string, arm = "chest", y = 0) => P(d, kind, 0, -0.5, e, arm, 3, y);
  return [
    // 0: speech day, your voice squeaks mid-word
    (d) => { const { f, crane, close, shake } = d, s = at(0, "squeaks"); if (f < s - 3) { crane(0); crowd(d, "bored"); podium(d, "YOU", "nervous"); } else { close(0, 0.95); podium(d, "YOU", "shock", "up"); d.pop(s, "note", [0.5, 1.65, 1.2], 0.3); } shake(s, 0.5); },
    // 1: everyone heard it; you sink into the floor
    (d) => { const { f, crane, close } = d, sw = at(1, "swallow"); if (f < at(1, "want")) { crane(0); crowd(d, "shock", d.a + 6); podium(d, "YOU", "cringe"); } else { close(0, 0.9); podium(d, "YOU", "cringe", "hug", -lerp(0, 0.35, ease((f - sw) / 14))); } },
    // 2: inside the throat
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "sheepish"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: two tiny flaps: vocal cords
    (d) => { const { insert, it } = d; insert(0, 1.25, 1.6); it("voicecrack_cords", [0, 1.2, 1.6], 0.9, 0); d.pop(at(3, "vocal"), "tag", [0, 1.75, 1.7], 0.45, "VOCAL CORDS"); },
    // 4: air shakes them, like a guitar string
    (d) => { const { f, insert, it } = d, gu = at(4, "guitar"); insert(0, 1.25, 1.6); if (f < gu - 3) { it("voicecrack_cords", [0, 1.2, 1.6], 0.9, 0, f > at(4, "shake") - 2 && f % 4 < 2 ? "shake" : ""); d.puff([0, 0.8, 1.7], at(4, "air"), 0.5); } else { it("voicecrack_guitar", [0, 1.2, 1.6], 0.8, Math.sin(f * 1.5) * 0.03); d.pop(gu + 4, "note", [0.6, 1.7, 1.7], 0.25); } },
    // 5: thin short = high, long thick = deep
    (d) => { const { f, insert, it } = d, lo = at(5, "long"); insert(0, 1.25, 1.6); if (f < lo - 2) { it("voicecrack_cords", [0, 1.2, 1.6], 0.9, 0, "thin"); d.pop(at(5, "high"), "note", [0.6, 1.75, 1.7], 0.22); } else { it("voicecrack_cords", [0, 1.2, 1.6], 0.9, 0, "thick"); d.pop(at(5, "deep"), "note", [0.6, 0.85, 1.7], 0.4); } },
    // 6: puberty: your cords grow fast
    (d) => { const { f, S, close, insert, it } = d, fa = at(6, "fast"); S.room = "class"; if (f < fa - 2) { close(0, 1.1); P(d, "YOU", 0, 1.3, "awe", "up"); d.pop(at(6, "puberty"), "lightning", [0.5, 1.6, 1.5], 0.3); } else { insert(0, 1.25, 1.6); it("voicecrack_cords", [0, 1.2, 1.6], lerp(0.5, 1.0, ease((f - fa) / 12)), 0, "thick"); d.pop(at(6, "really"), "bang", [0.6, 1.75, 1.7], 0.25); } },
    // 7: the tiny muscles are still learning
    (d) => { const { f, S, mid, close } = d, le = at(7, "learning"); S.room = "lab"; if (f < le - 4) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "thinking", "point", 2); P(d, "YOU", -1.1, 1.2, "puzzled"); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "awkward", "shrug", 2); d.pop(le, "book", [0.6, 1.7, 1.6], 0.3, "red"); } },
    // 8: mid-word they slip, voice jumps way up
    (d) => { const { f, insert, close, it, shake } = d, sl = at(8, "slip"), up = at(8, "jumps"); if (f < up - 2) { insert(0, 1.25, 1.6); it("voicecrack_cords", [0, 1.2, 1.6], 0.9, 0, f > sl ? "slip" : ""); shake(sl, 0.6); } else { close(0, 0.95); d.S.room = "hall"; podium(d, "YOU", "alarmed", "up"); d.pop(up, "note", [0.5, lerp(1.2, 1.75, ease((f - up) / 10)), 1.2], 0.3); } },
    // 9: adults crack too, nervous or tired
    (d) => { const { f, S, mid, close } = d, ti = at(9, "tired"); S.room = "hall"; if (f < ti - 2) { mid(0, 1.0); podium(d, "TEACH", "nervous_ring"); d.pop(at(9, "crack"), "note", [0.5, 1.7, 0.5], 0.25); } else { close(0, 0.95); podium(d, "TEACH", "tired", "hug"); d.pop(ti + 2, "q", [0.5, 1.6, 1.2], 0.2); } },
    // 10: stress tenses the muscles, control slips
    (d) => { const { f, insert, it, shake } = d, co = at(10, "control"); insert(0, 1.25, 1.6); it("voicecrack_cords", [0, 1.2, 1.6], 0.9, Math.sin(f * 1.3) * 0.05, f > co ? "slip" : "thin"); for (let i = 0; i < 3; i++) d.pop(at(10, "tense") + i * 4, "lightning", [-0.6 + i * 0.6, 1.75, 1.7], 0.2); d.pop(co, "cross", [0.6, 0.85, 1.75], 0.25); shake(co, 0.5); },
    // 11: give it a year or two; your brain catches up
    (d) => { const { f, S, close, insert, it } = d, c = at(11, "catches"); S.room = "class"; if (f < c - 3) { close(0, 1.1); P(d, "YOU", 0, 1.3, "relief"); d.pop(at(11, "year"), "clock", [0.5, 1.6, 1.5], 0.3); } else { insert(0, 1.25, 1.6); it("brain", [0, 1.2, 1.6], 0.7, 0); d.pop(c + 2, "tick", [0.6, 1.7, 1.7], 0.25); } },
    // 12: every crack is your voice installing an update
    (d) => { const { f, insert, it } = d; insert(0, 1.25, 1.6); it("voicecrack_update", [0, 1.2, 1.6], 0.95, 0); },
    // 13: punchline: please don't turn it off and on again
    (d) => { const { f, crane, close } = d, ag = at(13, "again"); if (f < at(13, "turn")) { crane(0); crowd(d, "smile"); podium(d, "YOU", "smug"); } else { close(0, 0.95); podium(d, "YOU", f < ag ? "deadpan" : "wink", "point"); d.pop(ag, "star", [0.5, 1.55, 1.2], 0.22); } },
  ];
});
export default { ...ep, world };
