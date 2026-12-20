// Why you blush, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-blush.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA", "COLD", "WET", "A", "B"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const h = room("hall"); st.flat(h, "blush_hall", 0, 2.55, -2.4, 6.6);
  const k = room("cafe"); st.flat(k, "blush_cafe", 0, 2.55, -2.4, 6.6); for (const x of [-1.3, 1.3]) add(k, new RoundedBoxGeometry(2.2, 0.08, 0.8, 2, 0.03), std("#e8a856"), x, 0.42, 0.9);
  const i = room("inside"); st.flat(i, "blush_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "class", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // the class: 7 sitting kids around YOU (front row, x=-0.6); base = everyone's face
  const klass = (d: D, base = "neutral", turn = -99) => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, d.f > turn ? (i % 2 ? "smirk" : "grin") : base); i++; } };
  const cafe = (d: D, e = "neutral") => { const K = ["A", "B", "GRN", "RED", "T", "DJ"]; const X = [-2.1, -1.4, -0.7, 0.7, 1.4, 2.1]; K.forEach((k, i) => S0(d, k, X[i], 0.4, e)); };
  return [
    // 0: teacher calls your name; the class turns; your face goes tomato
    (d) => { const { f, close, insert, it, shake } = d, n = at(0, "name"), t = at(0, "tomato"); if (f < n + 10) { d.mid(0, 1.3); klass(d, "bored"); S0(d, "YOU", -0.6, 1.1, "bored"); P(d, "TEACH", 1.2, -1.2, "smile", "point", 3); } else if (f < t) { d.crane(0); klass(d, "bored", n + 14); S0(d, "YOU", -0.6, 1.1, "shock"); P(d, "TEACH", 1.2, -1.2, "smile", "point", 3); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "blush"); d.pop(t, "tomato", [0.2, 1.6, 1.6], 0.45); } shake(t, 0.5); },
    // 1: you hide behind a book, it doesn't help
    (d) => { const { f, close, mid, it } = d, h = at(1, "hide"), b = at(1, "thanks"); if (f < b) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, f < h ? "cringe" : "blush"); if (f > h) it("book", [-0.6, lerp(0.8, 1.15, ease((f - h) / 8)), 1.6], 0.55, 0, "red"); } else { mid(-0.3, 1.2); klass(d, "grin"); S0(d, "YOU", -0.6, 1.1, "unamused"); } },
    // 2: inside the body: the scientist leads the tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: embarrassed -> alarm: brain rings the bell
    (d) => { const { f, close, insert, it, shake } = d, a = at(3, "alarm"); if (f < a - 3) { close(-0.6, 1.0); klass(d, "grin"); S0(d, "YOU", -0.6, 1.1, "awkward"); } else { insert(0, 1.25, 1.6); it("brain", [0, 1.2, 1.6], 0.85, Math.sin(f * 0.9) * 0.06, "hot"); it("bell", [0.6, 1.6, 1.7], 0.4, Math.sin(f * 1.4) * 0.4); d.pop(a, "bang", [-0.6, 1.6, 1.7], 0.3); } shake(a, 0.6); },
    // 4: adrenaline: the bottle, then the same jolt when a locker bangs in the hall
    (d) => { const { f, S, insert, mid, it, shake } = d, s = at(4, "scared"); if (f < s - 4) { insert(0, 1.25, 1.6); it("blush_adrenaline", [0, 1.25 + Math.sin(f * 0.6) * 0.03, 1.6], 0.8); for (let i = 0; i < 3; i++) d.pop(at(4, "pumps") + i * 6, "lightning", [-0.6 + i * 0.6, 1.75, 1.7], 0.22); } else { S.room = "hall"; mid(0, 1.2); P(d, "YOU", 0, 1.2, "terror", "up"); P(d, "A", -1.3, 0.6, "laugh", undefined, 3); P(d, "B", 1.3, 0.6, "grin", undefined, 4); P(d, "RED", -2.1, 0.3, "neutral", undefined, 5); P(d, "DJ", 2.1, 0.3, "neutral", undefined, 2); shake(s, 0.8); } },
    // 5: the order goes out: tiny vessels open wide
    (d) => { const { f, insert, it } = d, o = at(5, "open"), w = at(5, "wide"); insert(0, 1.25, 1.6); it("vessel", [0, 1.25, 1.6], 0.95, 0, f < w ? "thin" : "wide"); it("blush_adrenaline", [-0.65, 1.7, 1.7], 0.3, -0.3); if (f > o) d.pop(o, "tick", [0.65, 1.7, 1.7], 0.25); },
    // 6: blood rushes in, cheeks go red and warm
    (d) => { const { f, insert, close, it } = d, c = at(6, "cheeks"); if (f < c - 2) { insert(0, 1.25, 1.6); it("vessel", [0, 1.25, 1.6], 0.95, 0, "wide"); for (let i = 0; i < 4; i++) { const q = ((f - d.a) * 0.03 + i / 4) % 1; it("drop", [lerp(-0.8, 0.8, q), 1.25 + Math.sin(q * 9) * 0.05, 1.7], 0.14); } } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "blush"); d.pop(at(6, "warm"), "thermo", [0.15, 1.5, 1.6], 0.35); d.puff([-0.6, 1.6, 1.4], at(6, "warm"), 0.5); } },
    // 7: face has more vessels close to the skin
    (d) => { const { f, insert, it } = d, cl2 = at(7, "closer"); insert(0, 1.25, 1.6); it("blush_face", [0, 1.25, 1.6], 0.95, 0, f > cl2 ? "red" : ""); if (f > cl2) d.pop(cl2, "vessel", [0.7, 1.75, 1.7], 0.25, "thin"); },
    // 8: face lights up, elbow stays pale
    (d) => { const { f, close, insert, it } = d, e = at(8, "elbow"); if (f < e - 3) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "blush"); d.pop(at(8, "lights"), "star", [-0.15, 1.6, 1.6], 0.25); } else { insert(0, 1.2, 1.6); it("blush_elbow", [0, 1.2, 1.6], 0.85, 0); d.pop(e + 4, "q", [0.55, 1.65, 1.7], 0.25); } },
    // 9: why blush at all? the scientist shrugs
    (d) => { const { f, S, mid, close } = d, n = at(9, "nobody"); S.room = "lab"; if (f < n) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "thinking", "point", 2); P(d, "YOU", -1.1, 1.2, "puzzled"); d.pop(at(9, "why") + 4, "q", [0.6, 2.4, 0.6], 0.35); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "awkward", "shrug", 2); } },
    // 10: cafeteria: you drop your tray, the crowd looks
    (d) => { const { f, S, mid, insert, it, shake } = d, ap = at(10, "apology"), fk = at(10, "fake"); S.room = "cafe"; if (f < ap) { mid(0, 1.2); cafe(d, "neutral"); P(d, "YOU", 0, 1.6, "shock", "reach"); it("blush_tray", [0.35, lerp(1.1, 0.25, ease((f - d.a) / 12)), 1.9], 0.45, (f - d.a) * 0.05); shake(d.a + 12, 0.6); } else if (f < fk) { d.crane(0); cafe(d, "shock"); P(d, "YOU", 0, 1.6, "blush"); it("blush_tray", [0.35, 0.25, 1.9], 0.45, 0.6); } else { d.close(0, 1.15); P(d, "YOU", 0, 1.6, "blush"); } },
    // 11: the blush says sorry
    (d) => { const { f, S, close } = d, m = at(11, "mad"); S.room = "cafe"; close(0, 1.15); P(d, "YOU", 0, 1.6, f < m ? "sheepish" : "worried", f < m ? "shrug" : "hug"); d.pop(at(11, "know") + 2, "bubble", [0.5, 2.15, 1.7], 0.4, "SORRY"); },
    // 12: and it works: the crowd softens, helps you up
    (d) => { const { f, S, mid, close, it } = d, t = at(12, "trust"); S.room = "cafe"; if (f < t) { mid(0, 1.2); cafe(d, "smile"); P(d, "YOU", 0, 1.6, "blush"); P(d, "A", -0.7, 1.6, "smile", "reach", 3); } else { close(0, 1.15); P(d, "YOU", -0.4, 1.6, "relief"); P(d, "A", 0.5, 1.6, "smile", "hug", 3); d.pop(t + 4, "heart", [0.05, 2.25, 1.7], 0.25); } },
    // 13: back in class: you go red again, everyone smiles. Trustworthy.
    (d) => { const { f, crane, close } = d, tr = at(13, "trustworthy"); if (f < at(13, "weird")) { crane(0); klass(d, "smile"); S0(d, "YOU", -0.6, 1.1, "blush"); P(d, "TEACH", 1.2, -1.2, "smile", "point", 3); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, f < tr ? "blush" : "smug"); d.pop(tr, "star", [0.05, 1.6, 1.6], 0.25); } },
  ];
});
export default { ...ep, world };
