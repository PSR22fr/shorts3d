// Why you burp, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-burp.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[200, 120, 70], [240, 170, 110]], floor: [[150, 110, 80], [200, 160, 115]], disc: "#e8d2b0", night: "#3a1d1c", day: "#f0d2b4" }, (room, st) => {
  const l = room("living"); st.flat(l, "burp_living", 0, 2.55, -2.4, 6.6);
  const n = room("dining"); st.flat(n, "burp_dining", 0, 2.55, -2.4, 6.6); add(n, new RoundedBoxGeometry(4.2, 0.1, 1.1, 2, 0.03), std("#c98a4a"), 0, 0.5, 0.9);
  const i = room("inside"); st.flat(i, "burp_inside", 0, 2.55, -2.4, 6.6);
  const b = room("lab"); st.flat(b, "labwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "living", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // friends on the couch around YOU (x=0)
  const couch = (d: D, e = "neutral") => { S0(d, "A", -1.2, 0.6, e); S0(d, "GRN", -2.1, 0.3, e); S0(d, "B", 1.2, 0.6, e); S0(d, "DJ", 2.1, 0.3, e); };
  // the family at dinner: YOU in the middle at x=0
  const table = (d: D, e = "neutral") => { const K = ["T", "W", "RED", "ORA"]; const X = [-1.9, -0.95, 0.95, 1.9]; K.forEach((k, i) => S0(d, k, X[i], 0.35, e)); };
  return [
    // 0: you drain a soda; BURP; the room turns
    (d) => { const { f, close, mid, it, shake } = d, s = at(0, "soda"), b = at(0, "burp"), t = at(0, "turns"); if (f < b) { close(0, 1.0); S0(d, "YOU", 0, 0.9, "content"); it("soda", [0.25, lerp(1.3, 1.45, ease((f - s) / 10)), 1.5], 0.4, f > s ? -0.9 : -0.3); } else if (f < t) { close(0, 1.0); S0(d, "YOU", 0, 0.9, "shock"); d.pop(b, "burp_cloud", [0.1, 1.7, 1.6], 0.6); } else { mid(0, 1.2); couch(d, f > t + 6 ? "shock" : "neutral"); S0(d, "YOU", 0, 0.9, "awkward"); } shake(b, 0.6); },
    // 1: rude. friends stare; you shrug
    (d) => { const { f, mid, close } = d, r = at(1, "but"); if (f < r) { mid(0, 1.2); couch(d, "disgust"); S0(d, "YOU", 0, 0.9, "sheepish"); } else { close(0, 1.0); P(d, "YOU", 0, 1.0, "unbothered", "shrug"); } },
    // 2: inside the body: the scientist leads the tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: every gulp brings air
    (d) => { const { f, S, close, insert, it } = d, gl = at(3, "gulp"); S.room = "dining"; if (f < gl - 3) { close(0, 1.0); S0(d, "YOU", 0, 0.9, "chew"); it("sandwich", [0.3, 1.35, 1.5], 0.35); } else { insert(0, 1.25, 1.6); it("face", [0, 1.25, 1.6], 0.8); for (let i = 0; i < 3; i++) d.pop(gl + i * 5, "burp_gas", [-0.5 + i * 0.5, 1.75, 1.7], 0.16); d.pop(gl, "bubble", [0.6, 1.8, 1.7], 0.35, "AIR"); } },
    // 4: fizzy drinks: soda full of CO2
    (d) => { const { f, insert, it } = d, c = at(4, "carbon"); insert(0, 1.25, 1.6); it("soda", [0, 1.2 + Math.sin(f * 0.5) * 0.02, 1.6], 0.85); for (let i = 0; i < 5; i++) { const q = ((f - d.a) * 0.04 + i / 5) % 1; it("burp_gas", [lerp(-0.3, 0.3, (i * 0.37) % 1), lerp(1.0, 1.9, q), 1.75], 0.1); } if (f > c) d.pop(c, "bubble", [0.55, 1.75, 1.7], 0.4, "CO2"); },
    // 5: gas collects at the top of the stomach
    (d) => { const { f, insert, it } = d, bb = at(5, "bubble"); insert(0, 1.25, 1.6); it("burp_tummy", [0, 1.2, 1.6], 0.95); if (f > bb) d.pop(bb, "q", [0.6, 1.75, 1.7], 0.22); },
    // 6: stomach stretches, feels tight
    (d) => { const { f, close, insert, it } = d, t = at(6, "tight"); if (f < t - 3) { insert(0, 1.25, 1.6); it("burp_tummy", [0, 1.2, 1.6], 0.95 + ease((f - d.a) / 30) * 0.12); } else { close(0, 1.0); S0(d, "YOU", 0, 0.9, "pained"); d.pop(t, "bang", [0.5, 1.55, 1.6], 0.25); } },
    // 7: a ring of muscle at the top
    (d) => { const { f, insert, it } = d, r = at(7, "ring"); insert(0, 1.35, 1.6); it("burp_tummy", [0, 1.2, 1.6], 1.05); if (f > r) d.pop(r, "tick", [0.6, 1.8, 1.7], 0.22); },
    // 8: pressure too high: the ring relaxes
    (d) => { const { f, insert, it, shake } = d, re = at(8, "relaxes"); insert(0, 1.35, 1.6); it("burp_tummy", [0, 1.2, 1.6], 1.05, Math.sin(f * 1.2) * (f < re ? 0.03 : 0), f > re ? "open" : ""); if (f < re) d.pop(at(8, "pressure"), "thermo", [0.65, 1.7, 1.7], 0.25); shake(re, 0.4); },
    // 9: gas shoots up and out. BURP.
    (d) => { const { f, close, insert, it, shake } = d, b = at(9, "burp"); if (f < b - 2) { insert(0, 1.25, 1.6); it("burp_tummy", [0, 1.2, 1.6], 0.95, 0, "open"); const q = cl01((f - d.a) / 20); it("burp_gas", [-0.1, lerp(1.3, 1.95, q), 1.75], 0.22); } else { close(0, 1.0); S0(d, "YOU", 0, 0.9, "shock"); d.pop(b, "burp_cloud", [0.1, 1.7, 1.6], 0.6); shake(b, 0.7); } },
    // 10: it's a pressure valve, like a balloon
    (d) => { const { f, S, insert, it } = d, bl = at(10, "balloon"); S.room = "lab"; insert(0, 1.25, 1.6); if (f < bl - 3) it("burp_valve", [0, 1.2, 1.6], 0.9); else { it("burp_balloon", [0, 1.2, 1.6], lerp(0.9, 0.6, ease((f - bl) / 20)), Math.sin(f * 1.5) * 0.15); d.puff([0, 0.8, 1.6], bl, 0.4); } },
    // 11: babies can't; parents pat their backs
    (d) => { const { f, insert, mid, it } = d, p = at(11, "pat"); if (f < at(11, "so")) { insert(0, 1.25, 1.6); it("baby", [0, 1.2, 1.6], 0.85); d.pop(at(11, "can't"), "cross", [0.6, 1.7, 1.7], 0.22); } else { mid(0, 1.2); P(d, "TEACH", 0, 1.0, "smile", "hug", 3); it("baby", [0.15, 1.45 + (f > p ? Math.abs(Math.sin(f * 0.6)) * 0.05 : 0), 1.3], 0.35); } },
    // 12: adults do it at the worst moment: quiet dinner
    (d) => { const { f, S, crane, close, shake } = d, w = at(12, "worst"); S.room = "dining"; if (f < w) { crane(0); table(d, "smile"); S0(d, "YOU", 0, 0.35, "smile"); } else { close(0, 0.9); S0(d, "YOU", 0, 0.35, "cringe"); d.pop(w, "burp_cloud", [0.1, 1.55, 1.0], 0.5); shake(w, 0.6); } },
    // 13: don't say sorry, say you're venting
    (d) => { const { f, S, mid, close } = d, v = at(13, "venting"); S.room = "dining"; if (f < v) { mid(0, 1.1); table(d, "disgust"); S0(d, "YOU", 0, 0.35, "sheepish"); } else { close(0, 0.9); S0(d, "YOU", 0, 0.35, "smug"); d.pop(v, "star", [0.5, 1.5, 1.0], 0.25); } },
  ];
});
const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export default { ...ep, world };
