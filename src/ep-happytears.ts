// Why you cry when you're happy, v2 style: painted sets, family crowd, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-happytears.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[200, 140, 90], [240, 190, 130]], floor: [[150, 110, 80], [200, 160, 115]], disc: "#e8d2b0", night: "#3a2418", day: "#ffd9a8" }, (room, st) => {
  const h = room("home"); st.flat(h, "happytears_home", 0, 2.55, -2.4, 6.6); add(h, new RoundedBoxGeometry(1.4, 0.05, 0.9, 2, 0.02), std("#e8352b"), 0, 0.03, 0.4);
  const i = room("inside"); st.flat(i, "blush_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "home", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // the family behind you; base = everyone's face
  const fam = (d: D, e = "smile") => { (["A", "B", "GRN", "RED"] as const).forEach((k, i) => P(d, k, [-1.9, -1.2, 1.2, 1.9][i], 0.5, e, undefined, i + 2)); };
  const tears = (d: D, x: number, y: number, z: number, n = 3) => { for (let i = 0; i < n; i++) { const q = ((d.f - d.a) * 0.05 + i / n) % 1; for (const s of [-1, 1]) d.it("drop", [x + s * 0.09, y - q * 0.35, z], 0.07); } };
  return [
    // 0: the door opens, the dog runs in, you start crying
    (d) => { const { f, mid, close, it, shake } = d, dg = at(0, "dog"), c = at(0, "crying"); if (f < dg) { mid(0, 1.3); P(d, "YOU", 0, 1.2, "awe", "reach"); fam(d, "neutral"); } else if (f < c) { mid(0, 1.2); P(d, "YOU", -0.4, 1.2, "delighted", "hug"); it("dog", [0.45, lerp(0.3, 0.55, Math.abs(Math.sin(f * 0.3))), 1.4], 0.7); fam(d, "smile"); } else { close(0, 1.1); P(d, "YOU", 0, 1.2, "cry", "hug"); it("dog", [0.35, 0.95, 1.6], 0.5); tears(d, 0, 1.55, 1.45); } shake(dg, 0.4); },
    // 1: wait, you're happy. why the leaking?
    (d) => { const { f, close } = d, l = at(1, "leaking"); close(0, 1.1); P(d, "YOU", 0, 1.2, f < at(1, "happy") ? "confused" : f < l ? "joy" : "puzzled", f < l ? undefined : "shrug"); tears(d, 0, 1.55, 1.45, 2); if (f > l) d.pop(l, "q", [0.45, 1.8, 1.5], 0.25); },
    // 2: inside the body: the scientist leads the tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: deep in the brain: the amygdala alarm
    (d) => { const { f, insert, it, shake } = d, a = at(3, "amygdala"); insert(0, 1.25, 1.6); if (f < at(3, "tiny")) it("brain", [0, 1.25, 1.6], 0.9); else it("happytears_amygdala", [0, 1.25, 1.6], 0.85, f > a ? Math.sin(f * 1.2) * 0.08 : 0); shake(a, 0.4); },
    // 4: great at big feelings, bad at which kind
    (d) => { const { f, S, mid, close } = d, b = at(4, "bad"); S.room = "lab"; if (f < b) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "smile", "point", 2); P(d, "YOU", -1.1, 1.2, "awe"); d.pop(at(4, "feelings"), "heart", [0.6, 2.3, 0.6], 0.35); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "awkward", "shrug", 2); d.pop(at(4, "kind"), "q", [0.5, 1.85, 1.3], 0.25); } },
    // 5: joy and sadness look the same
    (d) => { const { f, insert, it } = d; insert(0, 1.25, 1.6); it("happytears_twins", [0, 1.25, 1.6], 0.95, Math.sin(f * 0.1) * 0.03); },
    // 6: same button: tears
    (d) => { const { f, insert, it, shake } = d, b = at(6, "button"), t = at(6, "tears"); insert(0, 1.2, 1.6); it("happytears_button", [0, 1.2, 1.6], 0.9, 0, f > t ? "down" : ""); it("hand", [0.1, lerp(1.75, 1.45, ease((f - b) / 8)), 1.7], 0.35, Math.PI); if (f > t) { tears(d, -0.55, 1.6, 1.75); tears(d, 0.55, 1.6, 1.75); } shake(t, 0.5); },
    // 7: maybe it's how the body calms itself
    (d) => { const { f, S, mid, close } = d, c = at(7, "calms"); S.room = "lab"; if (f < c) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "thinking", "point", 2); P(d, "YOU", -1.1, 1.2, "cry"); } else { close(-1.1, 1.15); P(d, "YOU", -1.1, 1.2, "relief"); d.puff([-1.1, 1.6, 1.4], c, 0.5); } },
    // 8: rest system: heart and breath slow down
    (d) => { const { f, insert, it } = d, s = at(8, "slows"), k = f > s ? 0.12 : 0.45; insert(0, 1.25, 1.6); it("heart", [-0.45, 1.3, 1.6], 0.55 + Math.sin(f * k) * 0.05); it("lungs", [0.45, 1.3, 1.6], 0.55 + Math.sin(f * k * 0.7) * 0.04); if (f > s) d.pop(s, "tick", [0, 1.8, 1.7], 0.25); },
    // 9: tears are a pressure valve
    (d) => { const { f, insert, it } = d, v = at(9, "valve"); insert(0, 1.2, 1.6); if (f < v) it("happytears_valve", [0, 1.2, 1.6], 0.9, Math.sin(f * 0.8) * 0.02); else { it("happytears_valve", [0, 1.2, 1.6], 0.9); for (let i = 0; i < 3; i++) d.puff([lerp(-0.2, 0.2, i / 2), 1.75, 1.7], v + i * 6, 0.4); } },
    // 10: tears send a message to everyone around you
    (d) => { const { f, crane } = d; crane(0); P(d, "YOU", 0, 1.2, "cry", "hug"); d.it("dog", [0.45, 0.4, 1.4], 0.55); fam(d, f > at(10, "everyone") ? "awe" : "neutral"); tears(d, 0, 1.55, 1.3, 2); },
    // 11: this moment means a lot to me
    (d) => { const { close } = d; close(0, 1.1); P(d, "YOU", 0, 1.2, "joy", "hug"); tears(d, 0, 1.55, 1.45, 2); d.pop(at(11, "moment"), "bubble", [0.45, 1.95, 1.6], 0.7, "MEANS A LOT"); },
    // 12: people want to hug you
    (d) => { const { f, mid, close } = d, h = at(12, "hug"); if (f < h) { mid(0, 1.2); P(d, "YOU", 0, 1.2, "cry"); fam(d, "awe"); } else { close(0, 1.15); P(d, "YOU", -0.35, 1.2, "joy"); P(d, "A", 0.45, 1.2, "smile", "hug", 3); d.pop(h + 4, "heart", [0.05, 1.9, 1.5], 0.25); } },
    // 13: don't hide it: your brain ran out of room
    (d) => { const { f, close, insert, it } = d, r = at(13, "brain"); if (f < r) { close(0, 1.1); P(d, "YOU", 0, 1.2, f < at(13, "hide") ? "sheepish" : "joy", f < at(13, "hide") ? "shrug" : "hug"); tears(d, 0, 1.55, 1.45, 2); } else { insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.9 + Math.min(0.12, (f - r) * 0.004)); for (let i = 0; i < 4; i++) d.pop(r + 6 + i * 4, "heart", [lerp(-0.6, 0.6, i / 3), 1.8, 1.7], 0.2); } },
  ];
});
export default { ...ep, world };
