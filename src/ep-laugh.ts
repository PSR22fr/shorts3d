// Why laughs are contagious, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-laugh.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const r = room("room"); st.flat(r, "laugh_room", 0, 2.55, -2.4, 6.6);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const s = room("studio"); st.flat(s, "laugh_studio", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "room", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const couch = (d: D, you: string, fr: string) => { S0(d, "YOU", -0.5, 0.5, you); S0(d, "A", 0.5, 0.5, fr); };
  const klass = (d: D, e = "neutral") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, e); i++; } };
  return [
    // 0: your friend laughs at nothing; then you crack too
    (d) => { const { f, mid, close } = d, n = at(0, "nothing"), t = at(0, "later"); if (f < n + 6) { mid(0, 1.0); couch(d, "neutral", "laugh_xd"); } else if (f < t) { close(-0.5, 0.9); S0(d, "YOU", -0.5, 0.5, "puzzled"); d.pop(n + 8, "q", [0, 1.55, 1.0], 0.22); } else { mid(0, 1.0); couch(d, "laugh_xd", "laugh_xd"); d.pop(at(0, "too"), "star", [0, 1.65, 1.0], 0.22); } },
    // 1: no idea what's funny, can't stop
    (d) => { const { f, close, mid } = d, s = at(1, "stop"); if (f < s - 4) { close(-0.5, 0.9); S0(d, "YOU", -0.5, 0.5, "laugh"); d.pop(at(1, "funny"), "q", [0, 1.55, 1.0], 0.22); } else { mid(0, 1.0); couch(d, "cry", "laugh_xd"); } d.shake(s, 0.4); },
    // 2: why so catchy? the scientist
    (d) => { const { f, S, mid } = d; S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0, 0.4, "thinking", "point", 2); P(d, "YOU", -1.1, 1.2, "laugh"); d.pop(at(2, "catchy"), "q", [0.6, 2.4, 0.6], 0.35); },
    // 3: the brain's laugh-listening spot
    (d) => { const { f, insert, it } = d, s = at(3, "spot"); insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.3) * 0.05); if (f > s) d.pop(s, "star", [-0.3, 1.7, 1.75], 0.22); if (f > at(3, "listens")) it("laugh_wave", [0.3, 1.72, 1.75], 0.3); },
    // 4: hears a laugh, face gets ready to laugh back
    (d) => { const { f, S, insert, close, it } = d, fc = at(4, "face"); S.room = "room"; if (f < fc - 2) { insert(0, 1.25, 1.6); it("laugh_wave", [-0.3, 1.25, 1.6], 0.7); it("brain", [0.55, 1.6, 1.7], 0.35); } else { close(-0.5, 0.9); S0(d, "YOU", -0.5, 0.5, f < at(4, "back") ? "smile_closed" : "laugh"); d.pop(at(4, "ready"), "tick", [0, 1.55, 1.0], 0.2); } },
    // 5: replay before you decide
    (d) => { const { f, insert, it } = d, r = at(5, "replay"); insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.8, 0); if (f > r) { it("record", [0.6, 1.7, 1.7], 0.3, (f - r) * 0.4); d.pop(r, "bang", [-0.6, 1.7, 1.7], 0.28); } },
    // 6: laugh tracks on TV, and they work on you
    (d) => { const { f, S, insert, mid, it } = d, w = at(6, "work"); if (f < w - 3) { S.room = "studio"; if (f < at(6, "fake")) { mid(0, 1.2); P(d, "DJ", 0, 0.8, "laugh_xd", "up", 2); P(d, "T", -1.2, 1.2, "grin", undefined, 3); P(d, "W", 1.2, 1.2, "laugh", undefined, 4); } else { insert(0, 1.25, 1.6); it("laugh_tv", [0, 1.25, 1.6], 0.9); } } else { S.room = "room"; mid(0, 1.0); couch(d, "laugh", "smirk"); it("laugh_tv", [0, 1.6, 1.4], 0.35); } },
    // 7: thirty times more with people than alone
    (d) => { const { f, S, mid, close, it } = d, al = at(7, "alone"); S.room = "lab"; if (f < al - 2) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "smile", "point", 2); it("chart", [0.9, 1.7, 0.6], 0.5); d.pop(at(7, "thirty"), "bubble", [-0.6, 2.2, 0.8], 0.4, "x30"); } else { S.room = "room"; close(0, 0.9); S0(d, "YOU", 0, 0.5, "deadpan"); } },
    // 8: most laughs aren't about jokes, they're about friends
    (d) => { const { f, S, mid } = d, fr = at(8, "friends"); S.room = "room"; mid(0, 1.0); if (f < fr) { couch(d, "unamused", "neutral"); d.pop(at(8, "jokes"), "cross", [0, 1.65, 1.0], 0.25); } else { couch(d, "laugh", "laugh"); S0(d, "B", 1.3, 0.5, "grin"); d.pop(fr, "heart", [0, 1.65, 1.0], 0.22); } },
    // 9: a laugh says safe, cool, team
    (d) => { const { f, S, mid, close } = d, t = at(9, "team"); S.room = "room"; if (f < t - 2) { close(-0.5, 0.9); couch(d, "smile", "smile"); d.pop(at(9, "safe"), "tick", [-0.2, 1.6, 1.0], 0.2); d.pop(at(9, "cool"), "star", [0.2, 1.6, 1.0], 0.2); } else { mid(0, 1.1); P(d, "YOU", -0.6, 1.0, "joy", "up"); P(d, "A", 0.6, 1.0, "joy", "up", 3); P(d, "B", 0, 0.5, "laugh", "hug", 4); d.pop(t, "heart", [0, 1.9, 1.1], 0.3); } },
    // 10: babies laugh before talking; rats laugh when tickled
    (d) => { const { f, insert, it } = d, r = at(10, "rats"); insert(0, 1.25, 1.6); if (f < r - 2) { it("baby", [-0.2, 1.2, 1.6], 0.75); it("laugh_rattle", [0.6, 1.5, 1.7], 0.35, Math.sin(f * 0.8) * 0.4); } else { it("laugh_rat", [0, 1.2 + Math.abs(Math.sin(f * 0.5)) * 0.06, 1.6], 0.8); it("feather", [0.6, 1.6, 1.7], 0.3, Math.sin(f * 0.9) * 0.5); d.pop(at(10, "tickle"), "bubble", [-0.6, 1.75, 1.7], 0.35, "HEHE"); } },
    // 11: laughing is older than words
    (d) => { const { f, S, close } = d, w = at(11, "words"); S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, f < w ? "smile" : "aha", "point", 2); d.pop(w, "bubble", [0.55, 2.15, 1.3], 0.38, "HA > ABC"); },
    // 12: giggling in class; not your fault
    (d) => { const { f, S, mid, close } = d, fa = at(12, "fault"); S.room = "class"; if (f < at(12, "class") + 4) { mid(0, 1.3); klass(d, "bored"); S0(d, "YOU", -0.6, 1.1, "laugh"); P(d, "TEACH", 1.2, -1.2, "stern", "fold", 3); } else if (f < fa) { d.crane(0); klass(d, "laugh"); S0(d, "YOU", -0.6, 1.1, "laugh_xd"); P(d, "TEACH", 1.2, -1.2, "annoyed", "fold", 3); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "sheepish"); } },
    // 13: it's your brain. blame your friend.
    (d) => { const { f, S, close, insert, it } = d, b = at(13, "blame"); S.room = "class"; if (f < b) { insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.8, Math.sin(f * 0.9) * 0.06); } else { close(0, 1.0); S0(d, "YOU", -0.6, 1.1, "smug"); S0(d, "A", 0.6, 1.1, "laugh_xd"); d.pop(at(13, "friend"), "hand", [0.6, 1.65, 1.4], 0.25); } },
  ];
});
export default { ...ep, world };
