// Why nails on a chalkboard hurt, v2 style: painted sets, class crowd, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-chalkboard.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[60, 110, 90], [120, 170, 140]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#13301f", day: "#c8f0d0" }, (room, st) => {
  const c = room("class"); st.flat(c, "chalkboard_front", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const h = room("hall"); st.flat(h, "blush_hall", 0, 2.55, -2.4, 6.6);
  const i = room("inside"); st.flat(i, "blush_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "class", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // 7 sitting kids around YOU (front row, x=-0.6)
  const klass = (d: D, e = "neutral") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, e); i++; } };
  const sweat = (d: D, x: number, y: number, z: number) => { for (let i = 0; i < 3; i++) { const q = ((d.f - d.a) * 0.05 + i / 3) % 1; d.it("drop", [x + (i - 1) * 0.18, y - q * 0.3, z], 0.07); } };
  return [
    // 0: teacher drags nails down the board, the whole class cringes
    (d) => { const { f, mid, crane, shake } = d, n = at(0, "nails"), c = at(0, "cringes"); if (f < n) { mid(0.4, 1.3); klass(d, "bored"); S0(d, "YOU", -0.6, 1.1, "bored"); P(d, "TEACH", 0.9, -1.2, "plotting", "up", 3); } else if (f < c) { mid(0.6, 1.0); P(d, "TEACH", 0.9, -1.2, "smirk", "up", 3); d.pop(n + 2, "bang", [1.4, 2.0, -0.8], 0.3); } else { crane(0); klass(d, "cringe"); S0(d, "YOU", -0.6, 1.1, "cringe"); P(d, "TEACH", 0.9, -1.2, "smirk", "up", 3); } shake(n, 0.4); shake(c, 0.6); },
    // 1: shoulders jump, teeth hurt, it's just a sound!
    (d) => { const { f, close, shake } = d, j = at(1, "jump"), s = at(1, "sound"); close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, f < at(1, "teeth") ? "alarmed" : f < s ? "pained" : "annoyed"); shake(j, 0.5); if (f > s) d.pop(s, "q", [-0.1, 1.6, 1.6], 0.25); },
    // 2: inside the body: the scientist leads the tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: scientists recorded the screech and cut it up
    (d) => { const { f, S, mid, insert, it } = d, p = at(3, "cut"); S.room = "lab"; if (f < p) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "smile", "point", 2); P(d, "YOU", -1.1, 1.2, "awe"); d.pop(at(3, "recorded"), "mic", [0.8, 1.7, 0.4], 0.35); } else { insert(0, 1.2, 1.6); it("chalkboard_wave", [0, 1.2, 1.6], 0.9, 0, f > at(3, "pieces") ? "cut" : ""); d.pop(p, "scissors", [0.55, 1.75, 1.7], 0.3); } },
    // 4: not the high squeak; the middle notes
    (d) => { const { f, insert, it } = d, m = at(4, "middle"); insert(0, 1.2, 1.6); it("chalkboard_bars", [0, 1.2, 1.6], 0.9, 0, f > m ? "mid" : ""); if (f > at(4, "high") && f < m) d.pop(at(4, "high"), "cross", [0.5, 1.6, 1.7], 0.25); if (f > m) d.pop(m, "tick", [0, 1.78, 1.7], 0.25); },
    // 5: same range as a scream or a crying baby
    (d) => { const { f, insert, it, shake } = d, b = at(5, "baby"); insert(0, 1.25, 1.6); if (f < b) it("chalkboard_scream", [0, 1.25, 1.6], 0.9, Math.sin(f * 1.3) * 0.03); else it("baby", [0, 1.25, 1.6], 0.85, Math.sin(f * 1.3) * 0.05); shake(at(5, "screaming"), 0.5); },
    // 6: the ear canal makes those notes louder
    (d) => { const { f, insert, it } = d, l = at(6, "louder"); insert(0, 1.25, 1.6); it("chalkboard_ear", [0, 1.25, 1.6], 0.9 + (f > l ? Math.sin(f * 0.8) * 0.03 : 0)); if (f > l) d.pop(l, "bang", [0.6, 1.75, 1.7], 0.3); },
    // 7: the sound hits your brain extra hard
    (d) => { const { f, insert, it, shake } = d, h = at(7, "hard"); insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.9, f > h ? Math.sin(f * 1.5) * 0.08 : 0); d.pop(h, "lightning", [0.5, 1.7, 1.7], 0.3); shake(h, 0.8); },
    // 8: brain scans: hearing area wired to the fear center
    (d) => { const { f, insert, it } = d, fe = at(8, "fear"); insert(0, 1.25, 1.6); it("chalkboard_scan", [0, 1.25, 1.6], 0.9, 0, f > fe ? "on" : ""); if (f > fe) d.pop(fe, "bang", [0.55, 1.75, 1.7], 0.25); },
    // 9: your skin sweats like you're in danger
    (d) => { const { f, close } = d, s = at(9, "sweat"); close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, f < at(9, "danger") ? "nervous" : "fear"); if (f > s) sweat(d, -0.6, 1.6, 1.4); },
    // 10: a warning cry from our ancestors
    (d) => { const { f, insert, it } = d, a = at(10, "ancestors"); insert(0, 1.25, 1.6); if (f < at(10, "warning")) { it("brain", [0, 1.25, 1.6], 0.8); d.pop(at(10, "idea"), "q", [0.5, 1.75, 1.7], 0.25); } else { it("chalkboard_ape", [0, 1.25, 1.6], 0.95); if (f > a) d.pop(a, "bang", [0.55, 1.75, 1.7], 0.3); } },
    // 11: your body says run
    (d) => { const { f, S, mid, shake } = d, r = at(11, "run"); S.room = "hall"; mid(0, 1.2); const x = f < r ? 0 : lerp(0, 2.6, Math.min(1, (f - r) / 20)); P(d, "YOU", x, 1.2, f < r ? "alarmed" : "terror", "up"); P(d, "A", -1.3, 0.6, "puzzled", undefined, 3); P(d, "B", 1.3, 0.6, "shock", undefined, 4); shake(r, 0.5); },
    // 12: nobody knows for sure
    (d) => { const { S, close } = d; S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "awkward", "shrug", 2); d.pop(at(12, "nobody") + 4, "q", [0.5, 1.85, 1.3], 0.25); },
    // 13: back in class; someone scratches again; you're not dramatic
    (d) => { const { f, crane, close, shake } = d, dr = at(13, "dramatic"), j = at(13, "job"); if (f < dr) { crane(0); klass(d, "cringe"); S0(d, "YOU", -0.6, 1.1, "cringe"); P(d, "TEACH", 0.9, -1.2, "smirk", "up", 3); shake(at(13, "does"), 0.5); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, f < j ? "unamused" : "cool"); d.pop(j, "star", [0.05, 1.6, 1.6], 0.25); } },
  ];
});
export default { ...ep, world };
