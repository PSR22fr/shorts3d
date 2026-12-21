// Why you get ideas in the shower, v2 style: painted sets, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-shower.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[70, 110, 160], [130, 190, 220]], floor: [[120, 150, 170], [170, 200, 215]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9e0f0" }, (room, st) => {
  const k = room("desk"); st.flat(k, "shower_desk", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.6, 0.08, 0.9, 2, 0.03), std("#c98a4a"), 0, 0.72, 0.5);
  const b = room("bath"); st.flat(b, "shower_bath", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.0, 0.12, 2.0, 3, 0.05), std("#e6ecf2"), 0, 0.06, 0.6);
  const h = room("head"); st.flat(h, "shower_head", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const p = room("park"); st.flat(p, "parkbg", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "desk", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const desk = (d: D, e: string) => { d.S.room = "desk"; d.put("YOU", g(0, 1.0), sit(d.f, 2, e as never)); };
  const bath = (d: D, e: string, arm?: string) => { d.S.room = "bath"; P(d, "YOU", 0, 1.2, e, arm, 2); for (let i = 0; i < 5; i++) { const q = ((d.f * 0.05 + i / 5) % 1); d.it("drop", [-0.5 + i * 0.25, lerp(2.3, 1.0, q), 1.6], 0.09); } };
  const head = (d: D) => { d.S.room = "head"; d.insert(0, 1.25, 1.6); };
  return [
    // 0: stuck at the desk all day; nothing
    (d) => { const { f, close, it } = d, n = at(0, "nothing"); if (f < n) { d.mid(0, 1.2); desk(d, "thinking"); it("clock", [0.9, 1.9, 1.2], 0.35); } else { close(0, 1.1); desk(d, "unamused"); d.pop(n, "cross", [0.5, 1.6, 1.6], 0.3); } },
    // 1: into the shower... BOOM, genius
    (d) => { const { f, mid, close, shake } = d, bo = at(1, "boom"); if (f < bo - 2) { mid(0, 1.3); bath(d, "content"); } else { close(0, 1.2); bath(d, "idea", "up"); d.pop(bo, "shower_bulb", [0.05, 2.0, 1.6], 0.4); d.pop(at(1, "genius"), "star", [-0.5, 1.7, 1.7], 0.22); } shake(bo, 0.7); },
    // 2: why there?
    (d) => { const { close } = d; close(0, 1.2); bath(d, "puzzled", "shrug"); d.pop(at(2, "why") + 2, "q", [0.5, 1.75, 1.7], 0.3); },
    // 3: focus = one narrow track
    (d) => { const { f } = d, n = at(3, "narrow"); if (f < at(3, "track") - 6) { d.close(0, 1.1); desk(d, "determined"); } else { head(d); d.it("shower_track", [0, 1.25, 1.6], 0.95, 0, String(f * 0.25)); if (f > n) d.pop(n, "brain", [-0.65, 1.75, 1.7], 0.25); } },
    // 4: same few ideas over and over
    (d) => { const { f } = d, o = at(4, "over"); if (f < o) { head(d); d.it("shower_track", [0, 1.25, 1.6], 0.95, 0, String(f * 0.35)); } else { d.close(0, 1.1); desk(d, "tired"); d.pop(o, "paper", [0.55, 1.55, 1.6], 0.25); d.pop(o + 6, "paper", [-0.5, 1.6, 1.6], 0.22); } },
    // 5: shower: nothing to do, warm water
    (d) => { const { f, mid, close } = d, w = at(5, "warm"); if (f < w - 2) { mid(0, 1.3); bath(d, "neutral"); } else { close(0, 1.2); bath(d, "content"); d.pop(w, "steam", [0.5, 1.7, 1.6], 0.35); d.pop(w + 4, "thermo", [-0.55, 1.6, 1.7], 0.25); } },
    // 6: wander mode
    (d) => { const { f } = d, w = at(6, "wander"); if (f < w - 4) { d.close(0, 1.2); bath(d, "sleepy"); } else { head(d); d.it("shower_wander", [0, 1.25, 1.6], 0.95, Math.sin(f * 0.05) * 0.05); } },
    // 7: the scientist names it
    (d) => { const { f, S, mid, close } = d, df = at(7, "default"); S.room = "lab"; if (f < df - 2) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "smile", "point", 2); P(d, "YOU", -1.1, 1.2, "puzzled"); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "plotting", "point", 2); d.pop(df, "bubble", [0.1, 2.2, 1.7], 0.42, "DEFAULT MODE"); } },
    // 8: far apart memories bump together
    (d) => { const { f } = d, bu = at(8, "bump"), t = ease((f - d.a) / Math.max(1, bu - d.a)); head(d); d.it("shower_wander", [0, 1.25, 1.4], 0.95); d.it("cake", [lerp(-0.7, -0.15, t), 1.3, 1.7], 0.3); d.it("fish", [lerp(0.7, 0.15, t), 1.2, 1.7], 0.3); if (f > bu) d.shake(bu, 0.4); },
    // 9: click: the idea
    (d) => { const { f, close } = d, i = at(9, "idea"); if (f < i - 2) { head(d); d.it("shower_wander", [0, 1.25, 1.6], 0.95, 0, "click"); } else { close(0, 1.2); bath(d, "aha", "point"); d.pop(i, "shower_bulb", [0.05, 2.0, 1.6], 0.4); } },
    // 10: studies: easy boring tasks win
    (d) => { const { f, S, mid, close, it } = d, bo = at(10, "boring"); S.room = "lab"; if (f < bo) { mid(0, 1.3); P(d, "SCI", 0.5, 0.4, "smile", "point", 2); it("chart", [-0.6, 1.6, 0.8], 0.6); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "delighted", "up", 2); d.pop(bo, "shower_bulb", [0.55, 1.8, 1.6], 0.28); } },
    // 11: like a walk, or folding laundry
    (d) => { const { f, S, mid, insert, it } = d, la = at(11, "laundry"); if (f < la - 4) { S.room = "park"; mid(0, 1.25); P(d, "YOU", lerp(-0.8, 0.8, (f - d.a) / 70), 1.1, "content", undefined, 3); } else { S.room = "bath"; insert(0, 1.25, 1.6); it("shower_laundry", [0, 1.25, 1.6], 0.85); d.pop(la + 6, "shower_bulb", [0.6, 1.75, 1.7], 0.22); } },
    // 12: phone kills it
    (d) => { const { f, close, it } = d, k = at(12, "kills"); d.S.room = "desk"; close(0, 1.1); desk(d, f < k ? "smile" : "dazed"); it("phone", [0.4, 1.3, 1.6], 0.35, -0.2, "LOL"); if (f > k) d.pop(k, "cross", [0.4, 1.3, 1.7], 0.3); },
    // 13: best idea of your life smells like shampoo
    (d) => { const { f, mid, close } = d, s = at(13, "shampoo"); if (f < at(13, "probably")) { mid(0, 1.3); bath(d, "awe", "up"); d.pop(at(13, "best"), "shower_bulb", [0.05, 2.1, 1.4], 0.45); } else { close(0, 1.2); bath(d, "smug"); d.pop(s - 4, "shower_shampoo", [0.55, 1.5, 1.7], 0.32); } },
  ];
});
export default { ...ep, world };
