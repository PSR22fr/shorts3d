// Bruise colours, v2 style: living room, under-the-skin set, park; cleanup-crew inserts, YOU as the lead.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-bruise.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 130, 100], [240, 190, 150]], floor: [[150, 100, 60], [190, 140, 90]], disc: "#e8d2b0", night: "#1c1d4a", day: "#f6d0b0" }, (room, st) => {
  const l = room("living"); st.flat(l, "bruise_living", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(1.6, 0.1, 0.8, 2, 0.04), std("#b8742c"), 0.6, 0.5, 0.6); for (const x of [-0.1, 1.3]) add(l, new RoundedBoxGeometry(0.1, 0.5, 0.7, 2, 0.03), std("#8a5a32"), x, 0.25, 0.6);
  const s = room("skin"); st.flat(s, "bruise_skin", 0, 2.55, -2.4, 6.6);
  const p = room("park"); st.flat(p, "parkbg", 0, 2.55, -2.4, 6.6); add(p, new RoundedBoxGeometry(2.4, 0.12, 0.6, 2, 0.04), std("#b86b3a"), 0, 0.6, 0.8);
  st.open = { park: ["#8fd0ff", "#86c46a"] };
});
const ep = direct(data, "living", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const leg = (d: D, t: string, x = 0) => { d.insert(x, 1.3, 1.8); d.it("bruise_leg", [x, 1.3, 1.8], 1.1, 0, t); };
  const crew = (d: D, n: number, t = "", y = 1.0) => { for (let i = 0; i < n; i++) d.it("bruise_crew", [-1.2 + i * 0.8, y + Math.abs(Math.sin(d.f * 0.25 + i)) * 0.08, 1.9], 0.35, Math.sin(d.f * 0.2 + i) * 0.1, t); };
  return [
    // 0: bang your shin on the table... a week later: purple, green and yellow
    (d) => { const { f, S, mid, close, shake } = d, b = at(0, "bang"), w = at(0, "week"); S.room = "living"; if (f < w) { if (f < b + 4) mid(0, 1.3); else close(0.3, 1.2); P(d, "YOU", lerp(-1.2, 0.2, cl((f - d.a) / Math.max(1, b - d.a))), 1.1, f < b ? "smile" : "pained", f < b ? undefined : "fist"); shake(b, 0.8); } else leg(d, f < at(0, "green") ? "purple" : "sunset"); },
    // 1: your leg is a sunset; YOU in awe
    (d) => { const { f, S, close } = d, h = at(1, "why"); if (f < h) leg(d, "sunset"); else { S.room = "living"; close(0, 1.25); P(d, "YOU", 0, 1.2, "awe"); } },
    // 2: tiny blood vessels under the skin break
    (d) => { const { f, S, mid, insert, it, shake } = d, br = at(2, "break"); S.room = "skin"; if (f < br) { mid(0, 1.3); it("vessel", [0, 1.4, 1.6], 1.0); } else { insert(0, 1.3, 1.8); it("bruise_crack", [0, 1.3, 1.8], 1.0); } shake(br, 0.5); },
    // 3: blood leaks out and gets stuck
    (d) => { const { f, S, mid, it } = d, l = at(3, "leaks"), s = at(3, "stuck"); S.room = "skin"; mid(0, 1.3); it("bruise_blob", [0, 1.3, 1.7], 0.3 + 0.7 * ease(cl((f - l) / 30))); if (f > s) it("lock", [0.9, 1.9, 1.8], 0.3); },
    // 4: fresh blood is red, but under skin looks blue and purple
    (d) => { const { f, insert, it } = d, b = at(4, "blue"); insert(0, 1.3, 1.8); if (f < b) it("bruise_blob", [0, 1.3, 1.8], 1.0, 0, "red"); else { it("bruise_blob", [-0.45, 1.3, 1.8], 0.6, 0, "red"); it("bruise_leg", [0.45, 1.3, 1.8], 0.75, 0, "purple"); } },
    // 5: body sends a cleanup crew
    (d) => { const { f, S, crane, pop } = d, c = at(5, "crew"); S.room = "skin"; crane(0); d.it("bruise_blob", [0, 1.3, 1.2], 1.0, 0, "purple"); for (let i = 0; i < 4; i++) pop(c + i * 5, "bruise_crew", [-1.2 + i * 0.8, 0.9, 1.9], 0.4); },
    // 6: they break down the red stuff
    (d) => { const { f, S, insert, mid, it } = d, b = at(6, "breaking"); S.room = "skin"; if (f < b) { mid(0, 1.3); it("bruise_blob", [0, 1.3, 1.5], 1.0, 0, "purple"); crew(d, 4); } else { insert(0, 1.3, 1.8); it("bruise_blob", [0.2, 1.3, 1.8], 0.7 + Math.sin(f * 0.4) * 0.03, 0, "red"); it("bruise_crew", [-0.5, 1.2, 1.9], 0.5, Math.sin(f * 0.5) * 0.15); } },
    // 7: first it turns green
    (d) => { const { f, S, mid, it } = d, gr = at(7, "green"); S.room = "skin"; mid(0, 1.3); it("bruise_blob", [0, 1.3, 1.5], 0.9, 0, f < gr ? "purple" : "green"); crew(d, 4); },
    // 8: then yellow
    (d) => { const { f, insert, it } = d, y = at(8, "yellow"); if (f < y) { insert(0, 1.3, 1.8); it("bruise_blob", [0, 1.3, 1.8], 0.8, 0, "green"); } else leg(d, "yellow"); },
    // 9: crew carries it away, skin back to normal
    (d) => { const { f, S, mid, it } = d, a = at(9, "away"), n = at(9, "normal"); if (f < n) { S.room = "skin"; mid(0, 1.3); crew(d, 4, "carry", 1.0); d.S.items.forEach((q) => { q.p[0] += cl((f - a) / 40) * 2.5; }); } else leg(d, ""); },
    // 10: not getting worse, it's healing
    (d) => { const { f, S, close, it } = d, w = at(10, "worse"), h = at(10, "healing"); S.room = "living"; close(0, 1.25); P(d, "YOU", 0, 1.2, f < h ? "worried" : "relief", f < h ? undefined : "chest"); if (f > h) it("heart", [0.6, 2.1, 1.7], 0.25); },
    // 11: some bruise more easily: older people, thinner skin
    (d) => { const { f, S, mid, insert, it } = d, o = at(11, "older"), th = at(11, "thinner"); S.room = "park"; if (f < th) { mid(0, 1.3); d.put("TEACH", g(-0.5, 0.8), sit(f, 2, (f < o ? "smile" : "content") as never)); d.put("YOU", g(0.55, 0.8), sit(f, 1, "smile" as never)); } else { insert(0, 1.3, 1.8); it("vessel", [0, 1.3, 1.8], 1.0, 0, "thin"); } },
    // 12: most fade in about two weeks
    (d) => { const { f, insert, it } = d, t = at(12, "two"); insert(0, 1.3, 1.8); if (f < t) it("bruise_leg", [0, 1.3, 1.8], 1.0, 0, "yellow"); else it("bruise_cal", [0, 1.3, 1.8], 1.0); },
    // 13: punchline: friends gather round your leg like it's fireworks
    (d) => { const { f, S, mid, close, it } = d, s = at(13, "show"), l = at(13, "leg"); S.room = "living"; if (f < l) { mid(0, 1.3); P(d, "YOU", 0, 1.3, "smug", "hips"); ["A", "B", "GRN", "ORA"].forEach((k, i) => P(d, k, -1.6 + i * 1.07 + (i > 1 ? 0.5 : 0) - (i > 1 ? 0 : 0.3), 0.6, f < s ? "puzzled" : "awe", i === 1 ? "point" : undefined, i + 2)); if (f > s) for (let i = 0; i < 3; i++) it("star", [-0.6 + i * 0.6, 2.4 + Math.sin(f * 0.2 + i) * 0.1, 1.5], 0.2); } else leg(d, "sunset"); },
  ];
});
export default { ...ep, world };
