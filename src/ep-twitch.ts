// Why your eye twitches, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-twitch.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const r = room("room"); st.flat(r, "twitch_room", 0, 2.55, -2.4, 6.6); add(r, new RoundedBoxGeometry(2.4, 0.08, 0.8, 2, 0.03), std("#c98a4a"), 0, 0.72, 0.5);
  const i = room("inside"); st.flat(i, "twitch_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.15);
});
const ep = direct(data, "class", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // the class: 7 sitting kids around YOU (front row, x=-0.6)
  const klass = (d: D, e = "neutral") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i % KIDS.length], x, z, e); i++; } };
  const blink = (d: D, f0: number) => (d.f - f0) % 10 < 4 ? "twitch" : "";
  return [
    // 0: in class your eyelid jumps; you're sure everyone sees it
    (d) => { const { f, close, insert, it, shake } = d, j = at(0, "jumping"), e = at(0, "everyone"); if (f < j - 2) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "bored"); } else if (f < e) { insert(0, 1.25, 1.6); it("twitch_eye", [0, 1.25, 1.6], 0.95, 0, blink(d, j)); shake(j, 0.3); } else { d.crane(0); klass(d, "neutral"); S0(d, "YOU", -0.6, 1.1, "nervous"); P(d, "TEACH", 1.2, -1.2, "neutral", undefined, 3); d.pop(e + 3, "eye", [-0.6, 2.2, 1.4], 0.3); } },
    // 1: they can't see it; it's tiny; you're losing it
    (d) => { const { f, mid, close, it } = d, t = at(1, "tiny"), n = at(1, "nuts"); if (f < t) { mid(0, 1.2); klass(d, "bored"); S0(d, "YOU", -0.6, 1.1, "nervous"); } else if (f < n - 2) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "worried"); d.pop(t, "q", [-0.2, 1.65, 1.6], 0.2); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "annoyed"); d.pop(n, "bang", [-0.1, 1.7, 1.6], 0.25); } },
    // 2: the scientist starts the tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "lab"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: a ring of muscle shuts the lid
    (d) => { const { f, insert, it } = d, s = at(3, "shuts"); insert(0, 1.25, 1.6); if (f < s) it("twitch_ring", [0, 1.25, 1.6], 0.95, Math.sin(f * 0.05) * 0.03); else it("twitch_eye", [0, 1.25, 1.6], 0.95, 0, "twitch"); },
    // 4: nerves, like wires from your brain
    (d) => { const { f, S, insert, it } = d, w = at(4, "wires"); S.room = "inside"; insert(0, 1.25, 1.6); if (f < w - 3) { it("brain", [0, 1.25, 1.6], 0.8, Math.sin(f * 0.1) * 0.04); } else it("twitch_nerve", [0, 1.25, 1.6], 0.95); },
    // 5: wires get worked up and fire on their own
    (d) => { const { f, S, insert, it, shake } = d, fi = at(5, "fire"); S.room = "inside"; insert(0, 1.25, 1.6); it("twitch_nerve", [0, 1.25, 1.6], 0.95, Math.sin(f * 0.9) * (f > fi ? 0.05 : 0.01), f > fi ? "fire" : ""); if (f > fi) for (let i = 0; i < 3; i++) d.pop(fi + i * 4, "lightning", [-0.6 + i * 0.6, 1.8, 1.7], 0.2); shake(fi, 0.5); },
    // 6: muscle threads twitch, over and over
    (d) => { const { f, insert, close, it } = d, o = at(6, "over"); if (f < o) { insert(0, 1.25, 1.6); it("twitch_ring", [0, 1.25, 1.6], 0.95, Math.sin(f * 1.3) * 0.04, (f >> 2) % 2 ? "zap" : ""); } else { insert(0, 1.25, 1.6); it("twitch_eye", [0, 1.25, 1.6], 0.95, 0, blink(d, o)); } },
    // 7: what gets them worked up? mostly you
    (d) => { const { f, S, mid, close } = d, y = at(7, "you"); S.room = "lab"; if (f < y) { mid(0, 1.3); P(d, "SCI", 0.6, 0.6, "thinking", "point", 2); P(d, "YOU", -0.6, 1.1, "puzzled"); d.pop(at(7, "what") + 3, "q", [0.6, 2.4, 0.8], 0.3); } else { close(-0.6, 1.15); P(d, "YOU", -0.6, 1.2, "awkward", "shrug"); P(d, "SCI", 0.6, 1.0, "smirk", "point", 2); } },
    // 8: too little sleep (3 a.m. at the desk), too much stress (pile of homework, alarm)
    (d) => { const { f, S, close, insert, it, shake } = d, st = at(8, "stress"); S.room = "room"; if (f < at(8, "sleep") + 6) { insert(0, 1.25, 1.6); it("twitch_late", [0, 1.25, 1.6], 0.85); } else if (f < st) { close(0, 1.15); P(d, "YOU", 0, 1.1, "sleepy"); } else { close(0, 1.15); P(d, "YOU", 0, 1.1, "terror", "up"); it("book", [-0.55, 1.6, 1.4], 0.35, 0.2, "red"); it("book", [0.55, 1.7, 1.4], 0.35, -0.2, ""); d.pop(st, "bang", [0.1, 2.0, 1.5], 0.25); S.alarm = 1; shake(st, 0.6); } },
    // 9: coffee, then hours staring at a screen
    (d) => { const { f, S, close, insert, it } = d, sc = at(9, "screen"); S.room = "room"; if (f < sc - 4) { insert(0, 1.25, 1.6); it("twitch_coffee", [0, 1.25 + Math.sin(f * 0.4) * 0.03, 1.6], 0.85); for (let i = 0; i < 3; i++) d.pop(at(9, "coffee") + 4 + i * 5, "twitch_coffee", [-0.75 + i * 0.75, 1.85, 1.7], 0.2); } else { close(0, 1.15); P(d, "YOU", 0, 1.1, "dazed"); S.tint = "#9fe0ff"; d.pop(sc + 6, "clock", [0.6, 1.8, 1.5], 0.25); } },
    // 10: good news: harmless
    (d) => { const { f, S, mid, close } = d, h = at(10, "harmless"); S.room = "lab"; if (f < h) { mid(0, 1.3); P(d, "SCI", 0, 0.8, "smile", "point", 2); P(d, "YOU", -1.0, 1.2, "worried"); } else { close(-0.5, 1.15); P(d, "YOU", -0.5, 1.2, "relief"); P(d, "SCI", 0.6, 1.0, "smile", "hug", 2); d.pop(h, "tick", [0.0, 1.9, 1.5], 0.25); } },
    // 11: stops in a few days on its own: calendar flips, eye calms down
    (d) => { const { f, insert, it } = d, dy = at(11, "days"); insert(0, 1.25, 1.6); if (f < dy) it("twitch_eye", [0, 1.25, 1.6], 0.95, 0, blink(d, d.a)); else { it("twitch_eye", [0, 1.25, 1.6], 0.95, 0, ""); d.pop(dy, "clock", [0.7, 1.75, 1.7], 0.25); d.pop(dy + 6, "star", [-0.7, 1.75, 1.7], 0.22); } },
    // 12: sleep more, chill, skip the fourth coffee
    (d) => { const { f, S, close, insert, it } = d, ch = at(12, "chill"), sk = at(12, "skip"); if (f < ch) { S.room = "bed"; close(0, 1.05); S0(d, "YOU", 0, 1.15, "sleepy"); it("bubble", [0.45, 1.75, 1.6], 0.3, 0, "zzz"); } else if (f < sk) { S.room = "room"; close(0, 1.15); P(d, "YOU", 0, 1.1, "relief", "hug"); } else { insert(0, 1.25, 1.6); it("twitch_coffee", [0, 1.25, 1.6], 0.8); d.pop(at(12, "coffee"), "cross", [0, 1.25, 1.7], 0.7); } },
    // 13: punchline: your eyelid asks for a nap
    (d) => { const { f, S, close, insert, it } = d, n = at(13, "nap"); if (f < at(13, "asking")) { S.room = "class"; close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "smug"); } else { insert(0, 1.25, 1.6); it("twitch_eye", [0, 1.25, 1.6], 0.95, 0, "twitch"); d.pop(at(13, "asking") + 2, "bubble", [0.55, 1.75, 1.7], 0.35, "NAP?"); d.pop(n, "heart", [-0.6, 1.75, 1.7], 0.2); } },
  ];
});
export default { ...ep, world };
