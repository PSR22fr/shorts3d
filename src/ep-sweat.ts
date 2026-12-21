// Why nervous sweat smells worse, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-sweat.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const y = room("gym"); st.flat(y, "sweat_gym", 0, 2.55, -2.4, 6.6);
  const s = room("skin"); st.flat(s, "sweat_skin", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "class", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // the class: 7 kids around YOU (front row, x=-0.6)
  const klass = (d: D, e = "neutral") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, e); i++; } };
  const gym = (d: D, e = "grin") => { P(d, "A", -1.6, 0.4, e, "up", 3); P(d, "GRN", 1.6, 0.4, e, undefined, 4); P(d, "DJ", -0.8, -0.3, "laugh", undefined, 5); P(d, "RED", 0.9, -0.3, e, "up", 6); };
  return [
    // 0: teacher announces the test; your shirt soaks through
    (d) => { const { f, close, insert, it, shake } = d, t = at(0, "test"), s = at(0, "soaking"); if (f < t + 8) { d.mid(0, 1.3); klass(d, "bored"); S0(d, "YOU", -0.6, 1.1, "neutral"); P(d, "TEACH", 1.2, -1.2, "stern", "point", 3); it("sweat_test", [0.3, 1.9, -1.0], 0.6); } else if (f < s) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "nervous"); } else { insert(0, 1.25, 1.6); it("sweat_shirt", [0, 1.25, 1.6], 0.9); d.pop(s, "drop", [0.55, 1.65, 1.7], 0.2); d.pop(s + 5, "drop", [-0.55, 1.6, 1.7], 0.2); } shake(t, 0.5); },
    // 1: the smell; the kid next to you leans away
    (d) => { const { f, close, mid, it } = d, w = at(1, "worse"), r = at(1, "rude"); if (f < r) { mid(-0.3, 1.2); klass(d, f > w ? "disgust" : "neutral"); S0(d, "YOU", -0.6, 1.1, "nervous"); it("sweat_stink", [-0.6, 1.3, 1.4], 0.35 + Math.sin(f * 0.3) * 0.02); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "sheepish"); } },
    // 2: the scientist pops in
    (d) => { const { S, close } = d; S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "grin", "point", 2); },
    // 3: two kinds of gland
    (d) => { const { f, S, insert, it } = d, t = at(3, "two"); S.room = "skin"; insert(0, 1.25, 1.6); if (f > t - 3) { it("sweat_gland", [-0.45, 1.25, 1.6], 0.6, 0, "small"); it("sweat_gland", [0.45, 1.25, 1.6], 0.7, 0, "big"); d.pop(t, "star", [0, 1.8, 1.7], 0.2); } else it("sweat_gland", [0, 1.25, 1.6], 0.7, 0, "small"); },
    // 4: the small one cools you with salty water
    (d) => { const { f, S, insert, it } = d, c = at(4, "cool"); S.room = "skin"; insert(0, 1.25, 1.6); it("sweat_gland", [0, 1.2, 1.6], 0.8, 0, "small"); for (let i = 0; i < 3; i++) { const q = ((f - d.a) * 0.04 + i / 3) % 1; it("drop", [lerp(-0.3, 0.3, i / 2), lerp(1.0, 1.7, q), 1.7], 0.12); } if (f > c) d.pop(c, "thermo", [0.6, 1.6, 1.7], 0.3); },
    // 5: gym sweat: soaked but nobody minds
    (d) => { const { f, S, mid, close } = d, b = at(5, "barely"); S.room = "gym"; if (f < b) { mid(0, 1.3); gym(d); P(d, "YOU", 0, 1.2, "laugh", "up"); } else { close(0, 1.15); P(d, "YOU", -0.3, 1.2, "relief"); P(d, "A", 0.5, 1.2, "smile", "hug", 3); d.pop(b + 4, "tick", [0.1, 2.2, 1.6], 0.25); } },
    // 6: the armpit gland, wakes up with stress
    (d) => { const { f, S, insert, close, it, shake } = d, st = at(6, "stressed"); if (f < st - 3) { S.room = "skin"; insert(0, 1.25, 1.6); it("sweat_gland", [0, 1.25, 1.6], 0.85, 0, "big"); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "fear"); d.pop(st, "bell", [0, 1.7, 1.6], 0.3); shake(st, 0.6); } },
    // 7: thick, oily, fat and protein
    (d) => { const { f, S, insert, it } = d, th = at(7, "thick"); S.room = "skin"; insert(0, 1.25, 1.6); it("sweat_gland", [-0.35, 1.2, 1.6], 0.7, 0, "big"); if (f > th) { d.pop(th, "drop", [0.45, 1.5, 1.7], 0.25); d.pop(at(7, "fat"), "cheese", [0.5, 1.0, 1.7], 0.22); } },
    // 8: on its own, no smell
    (d) => { const { f, S, close, it } = d; S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "skeptic", "shrug", 2); d.pop(at(8, "smell"), "cross", [0.5, 2.1, 1.6], 0.3); },
    // 9: bacteria arrive at the buffet
    (d) => { const { f, S, insert, it } = d, b = at(9, "buffet"); S.room = "skin"; insert(0, 1.25, 1.6); it("drop", [0, 1.2, 1.6], 0.35); for (let i = 0; i < 4; i++) { const k = Math.min(1, Math.max(0, (f - at(9, "bacteria") - i * 4) / 14)); it("bug", [lerp(i % 2 ? 1.2 : -1.2, (i % 2 ? 0.3 : -0.3), ease(k)), 1.0 + (i > 1 ? 0.45 : 0), 1.65], 0.25, Math.sin(f * 0.8 + i) * 0.2); } if (f > b) d.pop(b, "heart", [0, 1.7, 1.7], 0.2); },
    // 10: they chew and burp out the stink
    (d) => { const { f, S, insert, close, it, shake } = d, s = at(10, "stink"); if (f < s - 2) { S.room = "skin"; insert(0, 1.25, 1.6); for (let i = 0; i < 3; i++) it("bug", [-0.5 + i * 0.5, 1.2 + Math.abs(Math.sin(f * 0.6 + i)) * 0.08, 1.6], 0.3); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "disgust"); it("sweat_stink", [-0.2, 1.45, 1.4], lerp(0.1, 0.4, ease((f - s) / 8))); shake(s, 0.4); } },
    // 11: people who sniff stress sweat get nervous too
    (d) => { const { f, S, mid, close, it } = d, n = at(11, "nervous"); S.room = "lab"; if (f < n) { mid(0, 1.3); P(d, "SCI", -0.8, 0.6, "thinking", "point", 2); P(d, "A", 0.6, 1.0, "neutral", undefined, 3); it("sweat_shirt", [0.1, 1.2, 1.1], 0.3); } else { close(0.6, 1.1); P(d, "A", 0.6, 1.1, "nervous", undefined, 3); d.pop(n + 2, "drop", [0.95, 1.65, 1.5], 0.15); } },
    // 12: back in class, the nerves spread row by row
    (d) => { const { f, crane } = d, c = at(12, "contagious"); crane(0); let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, f > c - 10 + Math.abs(x + 0.6) * 4 ? "nervous" : "neutral"); i++; } S0(d, "YOU", -0.6, 1.1, "nervous"); P(d, "TEACH", 1.2, -1.2, "stern", "point", 3); },
    // 13: good luck. bring deodorant.
    (d) => { const { f, close, insert, it } = d, dd = at(13, "deodorant"); if (f < dd - 3) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "fake_smile"); } else { insert(0, 1.25, 1.6); it("sweat_deo", [0, 1.25 + Math.sin(f * 0.2) * 0.03, 1.6], 0.8, Math.sin(f * 0.15) * 0.1); d.pop(dd, "star", [0.55, 1.7, 1.7], 0.25); } },
  ];
});
export default { ...ep, world };
