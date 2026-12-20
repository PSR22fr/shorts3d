// Why your hands get cold first, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-coldhands.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const s = room("street"); st.flat(s, "coldhands_street", 0, 2.55, -2.4, 6.6);
  const k = room("kitchen"); st.flat(k, "coldhands_kitchen", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.6, 0.9, 0.9, 4, 0.06), std("#c98a4a"), 0, 0.45, -0.7);
  const dc = room("doc"); st.flat(dc, "coldhands_doc", 0, 2.55, -2.4, 6.6);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  st.open = { street: ["#b8c8dc", "#8a9aa8"] };
});
const ep = direct(data, "street", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const walkers = (d: D) => { // people strolling past in t-shirts, totally fine
    const K = ["A", "B", "DJ", "GRN"]; K.forEach((k, i) => { const x = ((d.f * 0.02 + i * 1.3) % 5.2) - 2.6; P(d, k, x, 0.2, "content", undefined, i + 2); });
  };
  const klass = (d: D) => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, i % 2 ? "thinking" : "worried"); i++; } };
  return [
    // 0: everyone strolls by in t-shirts; your fingers are ice cubes
    (d) => { const { f, mid, insert, it } = d, ic = at(0, "ice"); if (f < at(0, "fingers")) { mid(0, 1.2); walkers(d); P(d, "YOU", 0, 1.3, "unamused", "hug"); it("thermo", [1.4, 1.3, 1.5], 0.5); } else if (f < ic) { d.close(0, 1.05); P(d, "YOU", 0, 1.3, "pained", "hug"); } else { insert(0, 1.25, 1.6); it("coldhands_hand", [0, 1.25 + Math.sin(f * 1.5) * 0.015, 1.6], 0.85, Math.sin(f * 1.5) * 0.03, "ice"); } },
    // 1: blowing on your hands
    (d) => { const { f, close, it } = d, fr = at(1, "freeze"); close(0, 1.05); P(d, "YOU", 0, 1.3, f < fr ? "puzzled" : "tired", "hug"); if (f > fr) it("breath", [0.35, 1.45, 1.6], 0.3 * ease((f - fr) / 8), Math.PI); },
    // 2: one main job: keep the insides warm
    (d) => { const { f, S, mid, close, insert, it } = d, w = at(2, "warm"); S.room = "lab"; if (f < at(2, "keep")) { mid(0, 1.3); P(d, "SCI", 0.6, 0.5, "smile", "point", 2); P(d, "YOU", -0.7, 1.2, "nervous", "hug"); } else { insert(0, 1.25, 1.6); it("thermo", [0, 1.25, 1.6], 0.7); d.pop(w, "heart", [0.55, 1.6, 1.7], 0.25); d.pop(w + 3, "sun", [-0.55, 1.6, 1.7], 0.25); } },
    // 3: heart, brain and belly: the VIPs
    (d) => { const { f, insert, it } = d, h = at(3, "heart"), b = at(3, "brain"), be = at(3, "belly"), m = at(3, "most"); insert(0, 1.25, 1.6); d.pop(h, "heart", [-0.6, 1.2, 1.6], 0.35); d.pop(b, "brain", [0, 1.25, 1.6], 0.35); d.pop(be, "stomach", [0.6, 1.2, 1.6], 0.35); if (f > m) for (let i = 0; i < 3; i++) d.pop(m + i * 3, "star", [-0.6 + i * 0.6, 1.65, 1.7], 0.14); },
    // 4: fingers? just extras
    (d) => { const { f, insert, close, it } = d, ex = at(4, "extras"); if (f < ex) { insert(0, 1.25, 1.6); it("coldhands_hand", [0, 1.25, 1.6], 0.8); d.pop(at(4, "fingers") + 3, "q", [0.6, 1.7, 1.7], 0.22); } else { close(0, 1.05); P(d, "YOU", 0, 1.3, "vexed", "shrug"); } },
    // 5: chilly: hand vessels squeeze shut
    (d) => { const { f, mid, insert, it } = d, ch = at(5, "chilly"), sq = at(5, "squeeze"); if (f < at(5, "tiny")) { mid(0, 1.2); walkers(d); P(d, "YOU", 0, 1.3, "pained", "hug"); d.puff([0, 1.6, 1.4], ch, 0.5); } else { insert(0, 1.25, 1.6); it("vessel", [0, 1.25, 1.6], 0.95, 0, f < sq ? "wide" : "thin"); } },
    // 6: less blood out there, more in the middle
    (d) => { const { f, insert, it } = d, mo = at(6, "more"); insert(0, 1.25, 1.6); it("heart", [0, 1.25, 1.6], 0.45 + Math.abs(Math.sin(f * 0.3)) * 0.04); it("coldhands_hand", [-0.7, 1.25, 1.55], 0.3, 0.3, f > mo ? "white" : ""); it("coldhands_hand", [0.7, 1.25, 1.55], 0.3, -0.3, f > mo ? "white" : ""); for (let i = 0; i < 4; i++) { const q = ((f - d.a) * 0.03 + i / 4) % 1, s = i % 2 ? 1 : -1; it("drop", [s * lerp(0.6, 0.15, q), 1.55, 1.7], 0.1); } },
    // 7: like turning off the heating in rooms you don't use
    (d) => { const { f, insert, S, mid, it } = d, of = at(7, "off"), us = at(7, "use"); if (f < us) { insert(0, 1.25, 1.6); it("coldhands_house", [0, 1.25, 1.6], 0.9, 0, f > of ? "off" : ""); } else { S.room = "kitchen"; mid(0, 1.2); P(d, "YOU", 0, 1.2, "smug", "point"); P(d, "W", -1.2, 1.0, "content", undefined, 4); } },
    // 8: lots of surface, very little meat
    (d) => { const { f, insert, it } = d, m = at(8, "meat"); insert(0, 1.25, 1.6); it("coldhands_hand", [-0.4, 1.25, 1.6], 0.6); if (f > m - 4) d.pop(m - 4, "snowball", [0.5, 1.15, 1.6], 0.35); if (f > at(8, "surface")) d.pop(at(8, "surface"), "tick", [-0.4, 1.75, 1.7], 0.18); },
    // 9: they lose heat fast, like a thin pan
    (d) => { const { f, S, insert, it } = d, p = at(9, "pan"); S.room = "kitchen"; insert(0, 1.25, 1.6); if (f < p - 2) { it("coldhands_hand", [0, 1.25, 1.6], 0.7); for (let i = 0; i < 3; i++) { const q = ((f - d.a) * 0.05 + i / 3) % 1; it("steam", [-0.3 + i * 0.3, 1.6 + q * 0.4, 1.7], 0.12 * (1 - q)); } } else { const k = cl((f - p) / 40); it("pan", [0, 1.2, 1.6], 0.8); for (let i = 0; i < 3; i++) it("steam", [-0.25 + i * 0.25, 1.5 + i * 0.05, 1.7], 0.18 * (1 - k)); } },
    // 10: stress does it too: test day, frozen hands
    (d) => { const { f, S, crane, close, insert, it } = d, te = at(10, "test"), wh = at(10, "why"); S.room = "class"; if (f < te) { crane(0); klass(d); S0(d, "YOU", -0.6, 1.1, "nervous"); P(d, "TEACH", 1.2, -1.2, "stern", undefined, 3); } else if (f < wh) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "worried"); it("paper", [-0.2, 0.75, 1.75], 0.35); } else { insert(0, 1.25, 1.6); it("coldhands_hand", [0, 1.25, 1.6], 0.85, Math.sin(f * 1.5) * 0.03, "ice"); } },
    // 11: fingers going white then blue: see a doctor
    (d) => { const { f, S, insert, mid, it } = d, bl = at(11, "blue"), dc = at(11, "doctor"); if (f < dc - 4) { insert(0, 1.25, 1.6); it("coldhands_hand", [0, 1.25, 1.6], 0.85, 0, f < at(11, "white") ? "" : f < bl ? "white" : "blue"); } else { S.room = "doc"; mid(0, 1.25); P(d, "SCI", 0.6, 0.8, "smile", "point", 2); P(d, "YOU", -0.6, 1.2, "nervous"); } },
    // 12: gloves... or someone's warm neck
    (d) => { const { f, mid, close, insert, it } = d, gl = at(12, "gloves"), ne = at(12, "neck"); if (f < at(12, "or")) { insert(0, 1.25, 1.6); it("coldhands_glove", [0, 1.25, 1.6], 0.8 * ease((f - gl + 4) / 8)); } else if (f < ne) { mid(0, 1.2); walkers(d); P(d, "YOU", -0.5, 1.3, "plotting", "hug"); P(d, "B", 0.6, 1.3, "content", undefined, 4); } else { close(0, 1.05); P(d, "YOU", -0.45, 1.3, "plotting", "reach"); P(d, "B", 0.5, 1.3, "unbothered", undefined, 4); } },
    // 13: they scream. but it works.
    (d) => { const { f, close, shake } = d, sc = at(13, "scream"), wo = at(13, "works"); close(0, 1.05); P(d, "YOU", -0.45, 1.3, f < wo ? "laugh" : "smug", f < wo ? "reach" : "hips"); P(d, "B", 0.5, 1.3, f < sc ? "shock" : "shout_xd", "up", 4); d.pop(sc, "bang", [0.9, 2.1, 1.6], 0.25); shake(sc, 0.8); },
  ];
});
export default { ...ep, world };
