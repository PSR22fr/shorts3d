// Why your leg bounces when you're nervous, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-legbounce.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const KIDS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("exam"); st.flat(c, "legbounce_exam", 0, 2.55, -2.4, 6.6);
  for (const z of [0.2, 1.1]) for (const x of [-1.8, -0.6, 0.6, 1.8]) add(c, new RoundedBoxGeometry(0.9, 0.08, 0.55, 2, 0.03), std("#c98a4a"), x, 0.42, z + 0.45);
  const b = room("body"); st.flat(b, "legbounce_body", 0, 2.55, -2.4, 6.6);
  const t = room("track"); st.flat(t, "legbounce_track", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "exam", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const klass = (d: D, e = "neutral") => { let i = 0; for (const z of [1.1, 0.2]) for (const x of [-1.8, -0.6, 0.6, 1.8]) { if (!(z === 1.1 && x === -0.6)) S0(d, KIDS[i], x, z, e); i++; } };
  const leg = (d: D, s = 1.0) => d.it("legbounce_leg", [0, 1.25, 1.6], s, 0, Math.floor(d.f / 3) % 2 ? "up" : "");
  return [
    // 0: test results, your leg starts bouncing like a sewing machine
    (d) => { const { f, mid, insert, it } = d, bo = at(0, "bouncing"), lk = at(0, "like"); if (f < bo) { mid(-0.3, 1.2); klass(d, "nervous"); S0(d, "YOU", -0.6, 1.1, "nervous"); P(d, "TEACH", 1.2, -1.2, "stern", "fold", 3); } else if (f < lk) { insert(0, 1.25, 1.6); leg(d); } else { insert(0, 1.25, 1.6); it("legbounce_sewing", [0, 1.25 + (Math.floor(f / 2) % 2) * 0.03, 1.6], 0.9); } },
    // 1: desk shaking, your friend stares
    (d) => { const { f, close, shake } = d, st = at(1, "staring"); shake(at(1, "shaking"), 0.5); close(-0.1, 1.05); S0(d, "YOU", -0.6, 1.1, "nervous_ring"); S0(d, "A", 0.6, 1.1, f < st ? "neutral" : "unimpressed"); if (f > at(1, "shaking")) d.S.shake = Math.max(d.S.shake, 0.15); },
    // 2: you didn't tell it to
    (d) => { const { close } = d; close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "confused"); d.pop(at(2, "tell"), "q", [-0.1, 1.6, 1.6], 0.3); },
    // 3: tour guide
    (d) => { const { S, mid } = d; S.room = "body"; mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); },
    // 4: nervous -> brain thinks danger
    (d) => { const { f, close, insert, it, shake } = d, dg = at(4, "danger"); if (f < dg - 3) { close(-0.6, 1.0); klass(d, "neutral"); S0(d, "YOU", -0.6, 1.1, "worried"); it("legbounce_test", [0.05, 1.45, 1.6], 0.3); } else { insert(0, 1.25, 1.6); it("brain", [0, 1.2, 1.6], 0.85, Math.sin(f * 0.9) * 0.06, "hot"); it("bell", [0.6, 1.6, 1.7], 0.4, Math.sin(f * 1.4) * 0.4); d.pop(dg, "bang", [-0.6, 1.6, 1.7], 0.3); } shake(dg, 0.6); },
    // 5: adrenaline floods, ready to run
    (d) => { const { f, S, insert, mid, it } = d, r = at(5, "run"); if (f < r - 2) { insert(0, 1.25, 1.6); it("blush_adrenaline", [0, 1.25 + Math.sin(f * 0.6) * 0.03, 1.6], 0.8); for (let i = 0; i < 3; i++) d.pop(at(5, "adrenaline") + i * 6, "lightning", [-0.6 + i * 0.6, 1.75, 1.7], 0.22); } else { S.room = "track"; mid(0, 1.2); P(d, "YOU", lerp(-0.5, 0.5, (f - r) / 20), 1.2, "determined", "fist"); } },
    // 6: muscles get the message: fuel, blood, go
    (d) => { const { f, S, insert, it } = d, fu = at(6, "fuel"), bl = at(6, "blood"), go = at(6, "go"); S.room = "body"; insert(0, 1.25, 1.6); it("vessel", [0, 1.25, 1.6], 0.9, 0, "wide"); if (f > fu) d.pop(fu, "battery", [-0.65, 1.7, 1.7], 0.25); if (f > bl) d.pop(bl, "drop", [0, 1.75, 1.7], 0.22); if (f > go) d.pop(go, "sign", [0.62, 1.75, 1.7], 0.25, "GO"); },
    // 7: but you're stuck in a chair
    (d) => { const { f, crane, close, shake } = d, n = at(7, "nowhere"); if (f < n) { crane(0); klass(d, "neutral"); S0(d, "YOU", -0.6, 1.1, "overwhelmed"); P(d, "TEACH", 1.2, -1.2, "stern", "fold", 3); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "gloom"); } shake(at(7, "stuck"), 0.4); },
    // 8: ready to sprint, filling in bubbles
    (d) => { const { f, S, mid, insert, it } = d, fl = at(8, "filling"); if (f < fl) { S.room = "track"; mid(0, 1.2); P(d, "YOU", lerp(-0.6, 0.6, Math.min(1, (f - d.a) / 60)), 1.2, "yell", "fist", 2); } else { insert(0, 1.25, 1.6); it("legbounce_test", [0, 1.25, 1.6], 0.95); it("brush", [0.4, 1.4 + Math.sin(f * 0.4) * 0.04, 1.7], 0.3, -0.6); } },
    // 9: energy leaks out of the easiest place: your leg
    (d) => { const { f, close, insert, it } = d, lg = at(9, "leg"); if (f < lg - 2) { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "nervous"); for (let i = 0; i < 3; i++) d.pop(at(9, "leaks") + i * 5, "lightning", [-0.9 + i * 0.3, 1.2, 1.6], 0.15); } else { insert(0, 1.25, 1.6); leg(d); d.pop(lg, "bang", [0.65, 1.7, 1.7], 0.22); } },
    // 10: it might help: calm and focus
    (d) => { const { f, close, it } = d, fo = at(10, "focus"); close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, f < at(10, "calm") ? "thinking" : f < fo ? "relief" : "determined"); it("legbounce_test", [0.05, 1.45, 1.6], 0.3); if (f > fo) d.pop(fo, "star", [-0.1, 1.65, 1.6], 0.22); },
    // 11: study: fidgeting protects leg vessels
    (d) => { const { f, S, mid, insert, it } = d, p = at(11, "protects"); S.room = "lab"; if (f < p) { mid(0, 1.3); P(d, "SCI", 0.2, 0.6, "smile", "point", 2); it("chart", [-0.9, 2.2, 0.6], 0.6); } else { insert(0, 1.25, 1.6); it("vessel", [0, 1.25, 1.6], 0.95, 0, "wide"); d.pop(p + 2, "heart", [0.65, 1.7, 1.7], 0.25); } },
    // 12: fidgeters burn more energy than sitters
    (d) => { const { f, S, mid, it } = d, st = at(12, "still"); S.room = "lab"; mid(0, 1.2); P(d, "W", -0.8, 1.2, "joy", "up", 3); P(d, "B", 0.8, 1.2, f < st ? "bored" : "sleepy", "fold", 4); d.pop(at(12, "burn"), "fire", [-0.8, 2.3, 1.3], 0.3); },
    // 13: your leg isn't rude
    (d) => { const { f, close, shake } = d, r = at(13, "rude"); close(-0.1, 1.05); S0(d, "YOU", -0.6, 1.1, f < r ? "sheepish" : "awkward"); S0(d, "A", 0.6, 1.1, "unimpressed"); d.pop(r, "cross", [0, 1.75, 1.6], 0.25); shake(r, 0.3); },
    // 14: it's trying to run away from the test without you
    (d) => { const { f, S, mid, close } = d, w = at(14, "without"); if (f < w) { S.room = "track"; mid(0, 1.2); d.it("legbounce_leg", [lerp(-0.8, 0.8, Math.min(1, (f - d.a) / 50)), 1.3, 1.4], 0.95, 0, Math.floor(f / 3) % 2 ? "up" : ""); } else { close(-0.6, 1.0); S0(d, "YOU", -0.6, 1.1, "deadpan"); d.pop(at(14, "you"), "star", [-0.1, 1.65, 1.6], 0.22); } },
  ];
});
export default { ...ep, world };
