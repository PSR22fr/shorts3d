// Why your nose runs in the cold, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-runny.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const s = room("street"); st.flat(s, "coldhands_street", 0, 2.55, -2.4, 6.6);
  const i = room("inside"); st.flat(i, "runny_inside", 0, 2.55, -2.4, 6.6);
  const k = room("slope"); st.flat(k, "runny_slope", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  st.open = { street: ["#b8c8dc", "#8a9aa8"], slope: ["#e8f2fa", "#c8d8e6"] };
});
const ep = direct(data, "street", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const crowd = (d: D, e = "neutral") => { P(d, "A", -1.7, 0.3, e, undefined, 3); P(d, "B", 1.7, 0.3, e, undefined, 4); P(d, "GRN", -0.9, -0.4, e, undefined, 5); P(d, "DJ", 1.0, -0.4, e, undefined, 6); };
  const drip = (d: D, x: number, y: number, z: number, s = 0.17) => { const q = ((d.f - d.a) * 0.05) % 1; d.it("drop", [x, y - q * 0.25, z], s * (1 - q * 0.3)); };
  return [
    // 0: step out into winter, nose becomes a tap
    (d) => { const { f, mid, close, insert, it } = d, w = at(0, "winter"), t = at(0, "tap"); if (f < w + 6) { mid(0, 1.3); crowd(d); P(d, "YOU", lerp(-1.4, 0, ease((f - d.a) / 20)), 1.2, "smile"); d.pop(w, "snowball", [0.8, 2.3, 1.0], 0.2); } else if (f < t) { close(0, 1.15); P(d, "YOU", 0, 1.2, "shock"); drip(d, 0.12, 1.55, 1.5); } else { insert(0, 1.25, 1.6); it("runny_tap", [0, 1.25, 1.6], 0.85); drip(d, 0.15, 1.0, 1.7, 0.18); } },
    // 1: no cold though, so what gives?
    (d) => { const { f, close, it } = d, g2 = at(1, "gives"); close(0, 1.15); P(d, "YOU", 0, 1.2, f < g2 ? "confused" : "skeptic", "shrug"); drip(d, 0.12, 1.55, 1.5); it("thermo", [0.6, 1.6, 1.5], 0.3); d.pop(at(1, "cold"), "cross", [0.6, 1.6, 1.55], 0.3); if (f > g2) d.pop(g2, "q", [-0.55, 1.75, 1.5], 0.25); },
    // 2: the scientist takes you inside your nose
    (d) => { const { f, S, mid } = d; S.room = "inside"; mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "grin", "point", 2); P(d, "YOU", -0.6, 1.0, "awe"); },
    // 3: one big job: warm and wet every breath
    (d) => { const { f, S, insert, it } = d, wm = at(3, "warm"), wt = at(3, "wet"); S.room = "inside"; insert(0, 1.25, 1.6); it("breath", [lerp(-0.5, 0.2, ((f - d.a) * 0.02) % 1), 1.25, 1.6], 0.6); if (f > wm) d.pop(wm, "thermo", [-0.55, 1.7, 1.7], 0.25); if (f > wt) d.pop(wt, "drop", [0.55, 1.7, 1.7], 0.2); },
    // 4: a layer of mucus everywhere
    (d) => { const { S, insert, it } = d; S.room = "inside"; insert(0, 1.25, 1.6); it("runny_layer", [0, 1.2, 1.6], 0.9, 0, "wet"); d.pop(at(4, "mucus"), "tick", [0.6, 1.7, 1.7], 0.22); },
    // 5: winter air: freezing and dry
    (d) => { const { f, S, mid, close, it } = d, dr = at(5, "dry"); if (f < dr - 2) { S.room = "street"; mid(0, 1.3); crowd(d, "fear"); P(d, "YOU", 0, 1.2, "fear", "hug"); for (let i = 0; i < 5; i++) it("snowball", [-1.6 + i * 0.8, 2.4 - ((f * 0.03 + i * 0.3) % 1) * 1.8, 1.2], 0.08); } else { S.room = "inside"; d.insert(0, 1.25, 1.6); it("runny_layer", [0, 1.2, 1.6], 0.9, 0, "dry"); } },
    // 6: the layer dries, the nose panics
    (d) => { const { f, S, insert, it, shake } = d, p = at(6, "panics"); S.room = "inside"; if (f < p - 2) { insert(0, 1.25, 1.6); it("runny_layer", [0, 1.2, 1.6], 0.9, 0, "dry"); } else { insert(0, 1.25, 1.6); it("nose", [0, 1.25, 1.6], 0.8, Math.sin(f * 1.2) * 0.08); it("bell", [0.6, 1.7, 1.7], 0.35, Math.sin(f * 1.4) * 0.4); shake(p, 0.6); } },
    // 7: extra mucus, way more than it needs
    (d) => { const { f, S, insert, it } = d, e = at(7, "extra"); S.room = "inside"; insert(0, 1.25, 1.6); it("runny_layer", [0, lerp(1.2, 1.1, ease((f - e) / 20)), 1.6], lerp(0.9, 1.1, ease((f - e) / 20)), 0, "wet"); for (let i = 0; i < 3; i++) d.pop(e + i * 6, "drop", [-0.5 + i * 0.5, 1.65, 1.7], 0.16); },
    // 8: so it drips
    (d) => { const { f, S, close } = d; S.room = "street"; close(0, 1.15); P(d, "YOU", 0, 1.2, "unamused"); drip(d, 0.12, 1.55, 1.5, 0.15); },
    // 9: and there's a second leak
    (d) => { const { S, close } = d; S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "plotting", "point", 2); d.pop(at(9, "second"), "bubble", [0.5, 2.15, 1.5], 0.35, "2"); },
    // 10: warm breath hits the cold nose tip
    (d) => { const { f, S, insert, it } = d, c = at(10, "cold"); S.room = "street"; insert(0, 1.25, 1.6); it("nose", [-0.2, 1.25, 1.6], 0.6); it("breath", [lerp(0.0, 0.4, ((f - d.a) * 0.03) % 1), 1.0, 1.65], 0.4); if (f > c) d.pop(c, "snowball", [0.5, 1.7, 1.7], 0.18); },
    // 11: water turns to drops, like fog on a cold window
    (d) => { const { f, S, insert, it } = d, wd = at(11, "window"); S.room = "street"; insert(0, 1.25, 1.6); if (f < at(11, "like")) { it("nose", [0, 1.25, 1.6], 0.75); for (let i = 0; i < 3; i++) d.pop(at(11, "drops") + i * 4, "drop", [-0.3 + i * 0.3, 0.95, 1.7], 0.12); } else { it("runny_fog", [0, 1.25, 1.6], 0.9); if (f > wd) d.pop(wd, "tick", [0.6, 1.7, 1.7], 0.2); } },
    // 12: skier's nose: on the slope, every skier drips
    (d) => { const { f, S, mid, insert, it } = d, sk = at(12, "skier's"); S.room = "slope"; if (f < sk) { mid(0, 1.3); P(d, "SCI", 0, 1.2, "smug", "point", 2); crowd(d, "neutral"); } else { mid(0, 1.3); crowd(d, "unamused"); P(d, "YOU", 0, 1.2, "laugh"); for (const [x, z] of [[-1.7, 0.3], [1.7, 0.3], [0, 1.2]]) drip(d, x + 0.1, 1.5, z + 0.4); d.pop(sk, "runny_goggles", [0, 2.3, 1.2], 0.3); } },
    // 13: not broken, working overtime
    (d) => { const { f, S, close, insert, it } = d, o = at(13, "overtime"); S.room = "street"; if (f < o - 3) { close(0, 1.15); P(d, "YOU", 0, 1.2, "sheepish", "shrug"); drip(d, 0.12, 1.55, 1.5); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "smug"); it("clock", [0.6, 1.7, 1.5], 0.3, f * 0.05); d.pop(o, "star", [-0.55, 1.7, 1.5], 0.25); } },
  ];
});
export default { ...ep, world };
