// Why spinning makes you dizzy, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import data from "./words-dizzy.json";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[90, 110, 200], [140, 160, 240]], floor: [[140, 110, 90], [190, 160, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#c9d8ff" }, (room, st) => {
  const r = room("room"); st.flat(r, "dizzy_room", 0, 2.55, -2.4, 6.6);
  const s = room("studio"); st.flat(s, "dizzy_studio", 0, 2.55, -2.4, 6.6);
  const i = room("inside"); st.flat(i, "dizzy_inside", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "room", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // spinning YOU: the chair turns under you, stars around your head
  const spin = (d: D, e: string, fast = 1) => { d.it("dizzy_chair", [0, 0.55, 0.85], 0.9, Math.sin(d.f * 0.5 * fast) * 0.25); S0(d, "YOU", 0, 1.0, e); };
  const stars = (d: D, f0: number) => { for (let i = 0; i < 3; i++) { const a = d.f * 0.2 + i * 2.1; d.pop(f0, "star", [Math.cos(a) * 0.45, 1.85 + Math.sin(a) * 0.08, 1.2 + Math.sin(a) * 0.3], 0.16); } };
  const friends = (d: D, e: string) => { P(d, "A", -1.5, 0.4, e, undefined, 3); P(d, "B", 1.5, 0.4, e, undefined, 4); P(d, "GRN", -2.2, 0.1, e, undefined, 5); };
  return [
    // 0: you spin on a chair, stop, the room keeps going
    (d) => { const { f, mid, close, shake } = d, s = at(0, "stop"), k = at(0, "keeps"); if (f < s) { mid(0, 1.2); friends(d, "laugh"); spin(d, "joy", 3); d.puff([0, 0.6, 1.2], d.a + 4, 0.6); } else if (f < k) { close(0, 1.05); spin(d, "dazed", 0); } else { close(0, 1.05); spin(d, "crosseyed", 0); stars(d, k); } shake(s, 0.5); },
    // 1: you sit still; friends shrug; what's moving?
    (d) => { const { f, mid, close } = d, m = at(1, "so"); if (f < m) { mid(0, 1.2); friends(d, "puzzled"); spin(d, "crosseyed", 0); stars(d, d.a); } else { close(0, 1.05); spin(d, "confused", 0); d.pop(m + 3, "q", [0.55, 1.75, 1.3], 0.3); } },
    // 2: inside the ear: the scientist leads the tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: three tiny loops filled with liquid
    (d) => { const { f, insert, it } = d, l = at(3, "loops"); insert(0, 1.25, 1.6); it("dizzy_loops", [0, 1.2, 1.6], lerp(0.7, 0.95, ease((f - d.a) / 12))); if (f > l) d.pop(l, "tag", [0.62, 1.8, 1.7], 0.22, "3"); },
    // 4: turn your head: liquid sloshes, hairs bend
    (d) => { const { f, close, insert, it } = d, sl = at(4, "sloshes"); if (f < sl - 3) { close(0, 1.15); d.put("YOU", g(0, 1.2), idle(f, 2, { expr: "neutral" as never }), { roll: Math.sin(f * 0.3) * 0.25 }); } else { insert(0, 1.25, 1.6); it("dizzy_loops", [0, 1.2, 1.6], 0.95, 0, f > at(4, "bends") ? "slosh" : ""); } },
    // 5: hairs tell the brain which way
    (d) => { const { f, insert, it } = d, b = at(5, "brain"); insert(0, 1.25, 1.6); if (f < b) it("dizzy_loops", [0, 1.2, 1.6], 0.95, 0, "slosh"); else { it("brain", [0, 1.2, 1.6], 0.85, Math.sin(f * 0.5) * 0.05); d.pop(b + 3, "bubble", [0.55, 1.8, 1.7], 0.32, "LEFT!"); } },
    // 6: spin long enough: liquid spins with you
    (d) => { const { f, mid, insert, it } = d, w = at(6, "with"); if (f < at(6, "liquid")) { mid(0, 1.2); spin(d, "joy", 3); } else { insert(0, 1.25, 1.6); it("dizzy_loops", [0, 1.2, 1.6], 0.95, f < w ? 0 : (f - w) * 0.03, "slosh"); } },
    // 7: hairs stop bending, brain thinks you stopped
    (d) => { const { f, insert, it } = d, st = at(7, "stopped"); insert(0, 1.25, 1.6); if (f < at(7, "so")) it("dizzy_loops", [0, 1.2, 1.6], 0.95, 0, ""); else { it("brain", [0, 1.2, 1.6], 0.85); d.pop(st, "bubble", [0.55, 1.8, 1.7], 0.32, "STILL"); } },
    // 8: you really stop, liquid keeps going
    (d) => { const { f, close, insert, it, shake } = d, k = at(8, "but"); if (f < k) { close(0, 1.05); spin(d, "shock", 0); shake(at(8, "stop"), 0.6); } else { insert(0, 1.25, 1.6); it("dizzy_loops", [0, 1.2, 1.6], 0.95, Math.sin(f * 0.4) * 0.08, "slosh"); } },
    // 9: hairs bend the other way: brain yells WE'RE SPINNING
    (d) => { const { f, insert, it, shake } = d, y = at(9, "yells"); insert(0, 1.25, 1.6); if (f < y) it("dizzy_loops", [0, 1.2, 1.6], 0.95, 0, "back"); else { it("brain", [0, 1.2, 1.6], 0.85, Math.sin(f * 1.1) * 0.08); d.pop(y, "bubble", [0.5, 1.85, 1.7], 0.38, "SPIN!"); shake(at(9, "spinning"), 0.8); } },
    // 10: eyes twitch to follow the fake spin
    (d) => { const { f, insert, close, it } = d, t = at(10, "twitch"); if (f < t) { close(0, 1.05); spin(d, "crosseyed", 0); stars(d, d.a); } else { insert(0, 1.25, 1.6); it("dizzy_eye", [0, 1.25, 1.6], 0.9, 0, Math.floor(f / 4) % 2 ? "l" : "r"); } },
    // 11: so the room looks like it's turning
    (d) => { const { f, crane, close, shake } = d, lk = at(11, "looks"); if (f < lk) { crane(0); friends(d, "laugh"); spin(d, "crosseyed", 0); } else { close(0, 1.05); spin(d, "crosseyed", 0); stars(d, lk); shake(lk, 0.3); } },
    // 12: ballet dancers spot: fix eyes on one spot
    (d) => { const { f, S, mid, close } = d, sp = at(12, "spot"); S.room = "studio"; if (f < sp) { mid(0, 1.2); d.put("W", g(0, 1.0), idle(f, 3, { expr: "determined" as never, arm: "up" as never }), { roll: Math.sin(f * 0.5) * 0.08 }); d.puff([0, 0.4, 1.2], d.a + 2, 0.5); } else { close(0, 1.15); P(d, "W", 0, 1.0, "smug", "up", 3); d.pop(sp, "star", [0.5, 1.6, 1.4], 0.25); } },
    // 13: the room was never spinning; ears were lying
    (d) => { const { f, mid, close, it } = d, ly = at(13, "lying"); if (f < at(13, "your")) { mid(0, 1.2); friends(d, "smile"); spin(d, "unamused", 0); } else { close(0, 1.05); spin(d, "suspicious", 0); if (f > ly) d.pop(ly, "bubble", [0.55, 1.75, 1.3], 0.32, "LIARS!"); } },
  ];
});
export default { ...ep, world };
