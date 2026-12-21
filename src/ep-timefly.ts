// Why time flies when you're having fun, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-timefly.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const d = room("den"); st.flat(d, "timefly_den", 0, 2.55, -2.4, 6.6);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const b = room("beach"); st.flat(b, "timefly_beach", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "den", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const klass = (d: D, e = "bored") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, i % 3 ? e : "sleepy"); i++; } };
  const den = (d: D, e: string, you = "joy") => { S0(d, "YOU", 0, 0.5, you); S0(d, "A", -0.9, 0.5, e); S0(d, "B", 0.9, 0.5, e); };
  return [
    // 0: game night with friends; an hour gone in a blink
    (d) => { const { f, mid, close, it } = d, m = at(0, "minutes"); if (f < m - 8) { mid(0, 1.0); den(d, "laugh"); it("timefly_pad", [0, 0.95, 1.1], 0.35, Math.sin(f * 0.5) * 0.15); } else { close(0, 0.9); S0(d, "YOU", 0, 0.5, "shock"); it("clock", [0.6, 1.55, 1.0], 0.4, (f - m) * 0.4); d.pop(m, "star", [-0.55, 1.55, 1.0], 0.22); } },
    // 1: math class; five minutes drags forever. Rude.
    (d) => { const { f, S, crane, close, insert, it } = d, r = at(1, "rude"), h = at(1, "hour"); S.room = "class"; if (f < h - 6) { crane(0); klass(d); S0(d, "YOU", -0.6, 1.1, "bored"); P(d, "TEACH", 1.2, -1.2, "neutral", "point", 3); } else if (f < r) { insert(0, 1.25, 1.6); it("clock", [0, 1.25, 1.6], 0.85, (f - h) * 0.01); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "unamused"); } },
    // 2: who's messing with the clock? your brain, smirking
    (d) => { const { f, insert, it } = d, b = at(2, "brain"); insert(0, 1.25, 1.6); if (f < b) { it("clock", [0, 1.25, 1.6], 0.8, Math.sin(f * 0.8) * 0.2); d.pop(d.a + 6, "q", [0.6, 1.75, 1.7], 0.28); } else { it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.3) * 0.05); it("clock", [0.6, 1.7, 1.7], 0.3, f * 0.2); } },
    // 3: no real clock inside; the scientist shrugs: it guesses
    (d) => { const { f, S, mid, close } = d, gu = at(3, "guesses"); S.room = "lab"; if (f < gu) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "thinking", "point", 2); P(d, "YOU", -1.1, 1.2, "puzzled"); d.pop(d.a + 8, "cross", [0.6, 2.4, 0.6], 0.3); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "awkward", "shrug", 2); d.pop(gu, "q", [0.55, 1.85, 1.3], 0.25); } },
    // 4: it counts what you notice: tally ticks
    (d) => { const { f, insert, it } = d, c = at(4, "counting"); insert(0, 1.25, 1.6); it("brain", [-0.35, 1.25, 1.6], 0.6); for (let i = 0; i < 4; i++) if (f > c + i * 5) d.pop(c + i * 5, "tick", [0.35 + (i % 2) * 0.3, 1.0 + Math.floor(i / 2) * 0.4, 1.7], 0.22); },
    // 5: bored: every tick, every yawn
    (d) => { const { f, S, close, insert, it } = d, t = at(5, "tick"), y = at(5, "yawn"); S.room = "class"; if (f < t - 2) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "bored"); } else if (f < y - 2) { insert(0, 1.25, 1.6); it("timefly_ticks", [0, 1.25, 1.6], 0.9); } else { d.mid(0, 1.3); klass(d, "sleepy"); S0(d, "YOU", -0.6, 1.1, "sleepy"); } },
    // 6: the noticing piles up: the hourglass barely moves
    (d) => { const { f, insert, it } = d; insert(0, 1.25, 1.6); it("timefly_glass", [0, 1.25, 1.6], 0.85); for (let i = 0; i < 4; i++) if (f > d.a + 4 + i * 5) d.pop(d.a + 4 + i * 5, "tick", [0.7, 0.85 + i * 0.22, 1.7], 0.18); },
    // 7: fun: busy with the game
    (d) => { const { f, S, mid, close, it } = d, gm = at(7, "game"); S.room = "den"; if (f < gm) { mid(0, 1.0); den(d, "grin", "determined"); } else { close(0, 0.9); S0(d, "YOU", 0, 0.5, "determined"); it("timefly_pad", [0, 0.95, 1.1], 0.35, Math.sin(f * 0.7) * 0.2); d.pop(gm, "star", [0.55, 1.55, 1.0], 0.22); } },
    // 8: stops checking the clock; clock spins away
    (d) => { const { f, S, insert, mid, it } = d, z = at(8, "zips"); S.room = "den"; if (f < z - 3) { insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.75, 0); it("clock", [0.6, 1.7, 1.7], 0.3); d.pop(at(8, "stops"), "cross", [0.6, 1.7, 1.75], 0.3); } else { mid(0, 1.0); den(d, "laugh"); it("clock", [lerp(-1.5, 1.8, ease((f - z) / 14)), 1.6, 1.0], 0.4, (f - z) * 0.6); } },
    // 9: the twist: looking back, it flips
    (d) => { const { f, S, close, insert, it, shake } = d, fl = at(9, "flips"); S.room = "lab"; if (f < fl) { close(0, 1.15); P(d, "SCI", 0, 1.2, "plotting", "point", 2); } else { insert(0, 1.25, 1.6); it("timefly_glass", [0, 1.25, 1.6], 0.85, Math.min(Math.PI, (f - fl) * 0.35)); } shake(fl, 0.5); },
    // 10: fun day = jar packed with memories
    (d) => { const { f, insert, it } = d, m = at(10, "memories"); insert(0, 1.25, 1.6); it("timefly_jar", [0, 1.2, 1.6], 0.85, 0, f < m ? "empty" : ""); if (f > m) d.pop(at(10, "big"), "star", [0.65, 1.75, 1.7], 0.25); },
    // 11: boring day: almost empty, shrinks
    (d) => { const { f, insert, it } = d, s = at(11, "shrinks"); insert(0, 1.25, 1.6); it("timefly_jar", [0, 1.2, 1.6], f < s ? 0.85 : lerp(0.85, 0.35, ease((f - s) / 10)), 0, "empty"); d.pop(at(11, "almost"), "clock", [-0.65, 1.75, 1.7], 0.25); },
    // 12: summer break: flies by, then huge in memory
    (d) => { const { f, S, mid, close, insert, it } = d, h = at(12, "huge"), r = at(12, "remember"); S.room = "beach"; if (f < h - 4) { mid(0, 1.2); P(d, "YOU", 0, 1.3, "joy", "up"); P(d, "A", -1.2, 0.9, "laugh", "up", 3); P(d, "B", 1.2, 0.9, "grin", undefined, 4); it("clock", [lerp(-1.6, 1.8, ease((f - d.a) / 30)), 2.1, 0.9], 0.35, f * 0.5); } else if (f < r) { close(0, 1.2); P(d, "YOU", 0, 1.3, "awe"); } else { insert(0, 1.25, 1.6); it("timefly_jar", [0, 1.2, 1.6], 0.95); d.pop(r + 2, "heart", [0.65, 1.8, 1.7], 0.25); } },
    // 13: punchline: stop staring at the clock, go do new stuff
    (d) => { const { f, S, close, mid, it } = d, n = at(13, "new"); if (f < at(13, "don't")) { S.room = "class"; close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "thinking"); d.pop(at(13, "longer"), "q", [0, 1.6, 1.6], 0.25); } else if (f < n - 2) { S.room = "class"; close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "unamused"); it("clock", [0.05, 1.6, 1.6], 0.28, f * 0.05); } else { S.room = "beach"; mid(0, 1.2); P(d, "YOU", 0, 1.3, "cool", "up"); P(d, "A", -1.2, 0.9, "joy", "up", 3); P(d, "B", 1.2, 0.9, "laugh", "up", 4); d.pop(n, "star", [0.6, 2.4, 1.3], 0.3); } },
  ];
});
export default { ...ep, world };
