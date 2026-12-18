// Why yawns spread, v2: production test after a reference study. Real sets (painted flats), crowds, 2-3 cuts per line,
// inserts and crane shots, and the story shown in the scene instead of sticker labels. Same voice and mix as Yawn.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-yawn.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA", "COLD", "WET", "A", "B"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45); }
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.15);
  const p = room("park"); st.flat(p, "parkbg", 0, 2.55, -2.4, 6.6); add(p, new RoundedBoxGeometry(2.4, 0.12, 0.6, 2, 0.04), std("#b86b3a"), 0, 0.6, 0.8); for (const x of [-1, 1]) add(p, new RoundedBoxGeometry(0.1, 0.6, 0.5, 2, 0.03), std("#5a3a2a"), x, 0.3, 0.8);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  st.open = { park: ["#8fd0ff", "#86c46a"] };
});
const ep = direct(data, "class", 1, (at) => {
  const Y = (f: number, f0: number) => f >= f0 && f < f0 + 30; // a yawn lasts ~1 s
  const P = (d: D, kind: string, x: number, z: number, expr: string, yf = -99, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: (Y(d.f, yf) ? "shock" : expr) as never, arm: (Y(d.f, yf) ? "up" : arm) as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string, yf = -99) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, (Y(d.f, yf) ? "shock" : expr) as never));
  // the class: 8 sitting kids, a yawn wave from front-left to back-right starting at w0 (or no wave)
  const klass = (d: D, w0 = -99, step = 5, base = "bored") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, base, w0 + i * step); i++; } };
  return [
    // 0: test day. you fight a yawn... and lose
    (d) => { const { f, insert, close, shake } = d, s = at(0, "sorry"), y = at(0, "already"); if (f < s) { close(-0.6, 1.0); klass(d); S0(d, "YOU", -0.6, 1.1, "nervous"); } else { close(-0.6, 1.25); S0(d, "YOU", -0.6, 1.1, f < y ? "pained" : "shock", y); } shake(y, 0.5); },
    // 1: crane over the class as the yawn ripples through; insert on a page that says YAWN
    (d) => { const { f, crane, insert, it } = d, s = at(1, "spread"), r = at(1, "reading"); if (f < r - 2) { crane(0); klass(d, s, 5); S0(d, "YOU", -0.6, 1.1, "sleepy"); P(d, "TEACH", 1.2, -1.2, "annoyed", s + 45, "point", 3); } else { insert(0, 1.0, 1.8); it("book", [0, 1.0, 1.8], 0.9, 0, "YAWN"); it("hand", [-0.55, 0.75, 1.85], 0.5, 0.4); it("hand", [0.55, 0.75, 1.85], 0.5, -0.4); } },
    // 2: why at all? teacher squints from the board
    (d) => { const { f, mid } = d; mid(-0.3, 1.3); S0(d, "YOU", -0.6, 1.1, "puzzled"); P(d, "TEACH", 0.9, -0.6, "suspicious", -99, undefined, 3); },
    // 3: your brain is a computer that runs hot: brain on the desk, fans spinning, steam
    (d) => { const { f, insert, it } = d, h = at(3, "hot"); insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.9, Math.sin(f * 0.3) * (f > h ? 0.04 : 0), f < h ? "" : "hot"); it("fan", [0.6, 1.0, 1.7], 0.4, f * 0.6); if (f > h) for (let i = 0; i < 3; i++) { const q = ((f - h) * 0.03 + i / 3) % 1; it("steam", [-0.2 + i * 0.2, 1.6 + q * 0.6, 1.7], 0.15 + q * 0.15); } },
    // 4: the yawn pulls cool air in (close), then the brain cools down (insert)
    (d) => { const { f, close, insert, it } = d, c = at(4, "cool"), bl = at(4, "blood"); if (f < bl) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "sleepy", at(4, "big")); if (f > c) it("breath", [lerp(0.4, -0.4, cl((f - c) / 20)), 1.9, 1.5], 0.45, Math.PI); } else { insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.9); it("heart", [0.45, 1.6, 1.65], 0.25 + Math.abs(Math.sin(f * 0.4)) * 0.06); } },
    // 5: like opening a window... in your face: bedroom, window bangs open, hair blown
    (d) => { const { f, S, mid, close, it, shake } = d, o = at(5, "opening"), y = at(5, "face"); S.room = "bed"; if (f < y - 2) { mid(0, 1.6); P(d, "YOU", 0.9, 1.2, "sleepy", -99, undefined); it("window", [-0.9, 2.4, 0.6], 1.3, 0, f < o + 6 ? "" : "open"); } else { close(0.9, 1.2); P(d, "YOU", 0.9, 1.2, "shock", y); it("breath", [0.1, 2.05, 1.6], 0.6); } shake(y, 0.7); },
    // 6: in the lab, the cold-room tester yawns, the warm one doesn't
    (d) => { const { f, S, mid, it } = d, c = at(6, "cooler"); S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0, 0.2, "thinking", -99, "point", 2); P(d, "COLD", -1.1, 1.3, "sleepy", c, undefined, 4); P(d, "FIRE", 1.1, 1.3, "bored", -99, undefined, 5); it("thermo", [-1.6, 1.3, 1.5], 0.6, 0, "cold"); it("thermo", [1.6, 1.3, 1.5], 0.6); },
    // 7: park bench: a stranger yawns, you side-eye
    (d) => { const { f, S, mid } = d, c = at(7, "catch"); S.room = "park"; mid(0, 1.2); d.put("B", g(-0.55, 0.8), sit(f, 2, (Y(f, c) ? "shock" : "bored") as never)); d.put("YOU", g(0.55, 0.8), sit(f, 1, (f < c + 20 ? "neutral" : "suspicious") as never)); },
    // 8: mirror game: two faces copy each other
    (d) => { const { f, close } = d, fr = at(8, "frowns"), y = at(8, "yawns"); close(0, 1.15); const e = f < fr ? "smile" : f < y ? "annoyed" : "sleepy"; P(d, "YOU", -0.55, 1.6, e, y); P(d, "A", 0.55, 1.6, e, y + 5, undefined, 3); },
    // 9: people you love: mum walks in, yawns, you catch it instantly
    (d) => { const { f, S, mid, close, it } = d, l = at(9, "love"); S.room = "bed"; if (f < l - 4) { mid(0, 1.3); P(d, "YOU", 0.5, 1.2, "plotting"); P(d, "W", -0.6, 1.2, "smile", -99, undefined, 4); } else { close(0, 1.25); P(d, "W", -0.5, 1.2, "sleepy", l - 2, undefined, 4); P(d, "YOU", 0.5, 1.2, "sleepy", l + 6); it("heart", [0, 2.45, 1.6], 0.35 * ease((f - l) / 8)); } },
    // 10: family, friends, strangers: camera tracks across three groups, each yawning a bit less
    (d) => { const { f, S, it } = d, a = at(10, "family"), b2 = at(10, "friends"), c = at(10, "strangers"); S.room = "park"; const x = f < b2 - 2 ? -2.2 : f < c - 2 ? 0 : 2.2; S.cam = { p: [x, 1.9, 7.6], l: [x, 1.2, 0.5], fov: 40 }; P(d, "W", -2.6, 1.0, "sleepy", a + 6, undefined, 4); P(d, "T", -1.8, 1.0, "sleepy", a + 10, undefined, 2); P(d, "A", -0.4, 1.0, "sleepy", b2 + 8, undefined, 3); P(d, "B", 0.4, 1.0, "neutral", -99, undefined, 5); P(d, "DJ", 1.8, 1.0, "deadpan", -99, undefined, 1); P(d, "RED", 2.6, 1.0, "unbothered", -99, undefined, 2); },
    // 11: you yawn... and your dog yawns back
    (d) => { const { f, S, mid, insert, it } = d, o = at(11, "owners"), dg = at(11, "dogs"); S.room = "park"; if (f < o - 2) { mid(0, 1.2); P(d, "YOU", -0.5, 1.4, "sleepy", dg + 2); it("dog", [0.6, 0.6, 1.6], 0.9); } else { insert(0.4, 0.75, 1.6); it("dog", [0.4, 0.75 + Math.sin((f - o) * 0.25) * 0.04, 1.6], 0.95, f < o + 30 ? -0.15 : 0); it("breath", [0.85, 0.95, 1.7], f < o + 30 ? 0.25 : 0, Math.PI); } },
    // 12: that might be love
    (d) => { const { f, S, close, it } = d, l = at(12, "love"); S.room = "park"; close(0, 1.0); P(d, "YOU", -0.5, 1.6, f < l ? "awe" : "delighted", -99, f < l ? undefined : "up"); it("dog", [0.45, 0.6, 1.7], 0.85, Math.sin(f * 0.3) * 0.05); if (f > l) for (let i = 0; i < 3; i++) { const q = ((f - l) * 0.02 + i / 3) % 1; it("heart", [-0.1 + i * 0.25, 1.4 + q * 1.0, 1.8], 0.18 * Math.sin(q * Math.PI)); } },
    // 13: or you're just boring: the dog falls asleep mid-gaze
    (d) => { const { f, S, close, it } = d, b2 = at(13, "boring"); S.room = "park"; close(0, 1.0); P(d, "YOU", -0.5, 1.6, f < b2 ? "suspicious" : "unamused"); it("dog", [0.45, 0.6, 1.7], 0.85, f > b2 ? lerp(0, -1.5, cl((f - b2) / 10)) : 0); if (f > b2 + 8) it("bubble", [0.7, 1.4, 1.75], 0.4, 0, "zzz"); },
    // 14: back in class: everyone is yawning, even the teacher. You, smug.
    (d) => { const { f, crane, close } = d, t = at(14, "twice"), w = at(14, "welcome"); if (f < w - 4) { crane(0); klass(d, t - 10, 3); S0(d, "YOU", -0.6, 1.1, "sleepy", t); P(d, "TEACH", 1.2, -1.2, "sleepy", t + 16, undefined, 3); } else { close(-0.6, 1.0); klass(d, -99, 0, "sleepy"); S0(d, "YOU", -0.6, 1.1, "smug"); } },
  ];
});
export default { ...ep, world };
