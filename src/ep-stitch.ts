// Side stitch, v2 style: you on the track, the belly lining explained with a bag-in-a-bag, couch punchline.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-stitch.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 100, 80], [240, 150, 120]], floor: [[200, 90, 60], [230, 120, 80]], disc: "#e8d2b0", night: "#1c1d4a", day: "#ffd8c0" }, (room, st) => {
  const t = room("track"); st.flat(t, "stitch_track", 0, 2.55, -2.4, 6.6); add(t, new RoundedBoxGeometry(2.4, 0.12, 0.6, 2, 0.04), std("#b86b3a"), 1.6, 0.5, -0.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const d = room("diner"); st.flat(d, "stitch_diner", 0, 2.55, -2.4, 6.6); add(d, new RoundedBoxGeometry(3.0, 0.08, 1.0, 2, 0.03), std("#fff3dc"), 0, 0.75, 0.6);
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.0, 0.45, 0.9, 4, 0.12), std("#e8352b"), 0, 0.25, 0.1); add(b, new RoundedBoxGeometry(3.0, 0.8, 0.3, 4, 0.12), std("#c42a20"), 0, 0.7, -0.3);
  st.open = { track: ["#8fd0ff", "#d8603a"] };
});
const ep = direct(data, "track", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const R = (d: D, kind: string, x: number, z: number, expr: string, seed = 1, sp = 0.3) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, mode: "march", phase: d.f * sp + seed }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  return [
    // 0: running on the track, feeling great... stab
    (d) => { const { f, mid, close, it, shake } = d, s = at(0, "stab"), sd = at(0, "side"); if (f < s) { mid(0, 1.2); R(d, "YOU", 0, 0.9, "joy"); R(d, "B", -1.4, 0.3, "smile", 2); R(d, "GRN", 1.4, 0.3, "smile", 3); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, "pained", "chest"); if (f > sd - 4) it("stitch_stab", [0.35, 1.05, 1.4], 0.35 * ease((f - sd + 4) / 5), f * 0.05); } shake(s, 0.8); },
    // 1: side stitch... scientists argue
    (d) => { const { f, S, close, mid, it } = d, a = at(1, "argue"); if (f < a - 6) { close(0, 1.4); P(d, "YOU", 0, 0.9, "pained", "chest"); } else { S.room = "lab"; mid(0, 1.3); P(d, "SCI", -0.7, 0.6, "angry", "point", 2); P(d, "SCI", 0.7, 0.6, "furious", "point", 3); it("bubble", [-0.7, 2.25, 0.8], 0.5, 0, "NO!"); it("bubble", [0.7, 2.25, 0.8], 0.5, 0, "YES!"); } },
    // 2: the strongest idea: one scientist steps forward
    (d) => { const { S, close } = d; S.room = "lab"; close(-0.2, 1.4); P(d, "SCI", -0.2, 0.9, "idea", "up", 2); },
    // 3: belly wrapped in a two-layer lining: bag inside a bag
    (d) => { const { f, insert, it } = d, b = at(3, "bag"); insert(0, 1.3, 1.6); if (f < b - 4) it("stitch_belly", [0, 1.3, 1.6], 1.0); else it("stitch_lining", [0, 1.3, 1.6], 0.9, Math.sin(f * 0.1) * 0.05); },
    // 4: layers slide smoothly
    (d) => { const { f, insert, it } = d; insert(0, 1.3, 1.6); it("stitch_lining", [0, 1.3, 1.6], 0.9, Math.sin(f * 0.15) * 0.15); },
    // 5: running: everything bounces up, down
    (d) => { const { f, mid, insert, it } = d, b = at(5, "bounces"); if (f < b) { mid(0, 1.2); R(d, "YOU", 0, 0.9, "determined", 1, 0.4); } else { insert(0, 1.3, 1.6); it("stitch_belly", [0, 1.3 + Math.sin(f * 0.6) * 0.12, 1.6], 1.0, 0, "bounce"); } },
    // 6: full stomach: the lining stretched and rubbed (diner flash)
    (d) => { const { f, S, mid, insert, it } = d, fu = at(6, "full"), s = at(6, "stretched"); if (f < fu + 4) { S.room = "diner"; mid(0, 1.2); S0(d, "YOU", 0, 1.2, "chew"); it("stitch_burger", [0, 0.95, 1.4], 0.5); } else { insert(0, 1.3, 1.6); it("stitch_belly", [0, 1.3 + Math.sin(f * 0.6) * 0.1, 1.6], 1.0, 0, f < s ? "full" : "rub"); } },
    // 7: tons of nerves, so it hurts. A lot.
    (d) => { const { f, insert, close, it, shake } = d, h = at(7, "hurts"); if (f < h - 2) { insert(0, 1.3, 1.6); it("stitch_lining", [0, 1.3, 1.6], 0.9, 0, "rub"); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, "cry", "chest"); it("stitch_stab", [0.35, 1.05, 1.4], 0.35, f * 0.05); } shake(h, 0.6); },
    // 8: after a big meal, or a big drink
    (d) => { const { f, S, mid, pop } = d, m = at(8, "meal"), dr = at(8, "drink"); S.room = "diner"; mid(0, 1.2); S0(d, "YOU", 0, 1.2, f < dr ? "chew" : "sheepish"); pop(m, "stitch_burger", [-0.5, 1.0, 1.4], 0.5); pop(dr, "stitch_cola", [0.5, 1.05, 1.4], 0.45); },
    // 9: kids and teens get them most (crowd of young runners clutching sides); older runners cruise by
    (d) => { const { f, crane, mid } = d, o = at(9, "older"); if (f < o - 3) { crane(0); for (const [i, k] of ["A", "B", "GRN", "RED", "ORA"].entries()) R(d, k, -1.8 + i * 0.9, 0.2 + (i % 2) * 0.8, "pained", i, 0.25); R(d, "YOU", 0, 1.5, "pained", 6, 0.2); } else { mid(0, 1.2); R(d, "T", -0.6, 0.8, "cool", 2); R(d, "W", 0.6, 0.8, "content", 3); } },
    // 10: eat two hours before: clock insert
    (d) => { const { f, S, insert, mid, it } = d, t = at(10, "two"); if (f < t - 4) { S.room = "diner"; mid(0, 1.2); S0(d, "YOU", 0, 1.2, "chew"); it("stitch_burger", [0, 0.95, 1.4], 0.5); } else { insert(0, 1.3, 1.6); it("clock", [0, 1.35, 1.6], 0.7, 0); it("tag", [0, 0.7, 1.7], 0.45, 0, "2 HRS"); } },
    // 11: slow down, breathe deep, push on the sore spot
    (d) => { const { f, mid, close, it } = d, b = at(11, "breathe"), p = at(11, "push"); if (f < b) { mid(0, 1.2); R(d, "YOU", 0, 0.9, "pained", 1, 0.12); } else if (f < p) { close(0, 1.4); P(d, "YOU", 0, 0.9, "relief_open"); it("breath", [0.4, 1.9, 1.4], 0.35, Math.PI); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, "determined", "chest"); } },
    // 12: fades in a few minutes: you start jogging again
    (d) => { const { f, mid, insert, it } = d, m = at(12, "minutes"); if (f < m - 4) { insert(0, 1.3, 1.6); it("stitch_stab", [0, 1.3, 1.6], 0.7 * (1 - cl((f - d.a) / 40)), f * 0.05); } else { mid(0, 1.2); R(d, "YOU", 0, 0.9, "smile"); } },
    // 13: or just stop running forever: couch, burger, cola
    (d) => { const { f, S, mid, close, it } = d, c = at(13, "call"); S.room = "bed"; if (f < c - 4) { mid(0, 1.1); S0(d, "YOU", 0, 0.6, "smug_content"); it("stitch_burger", [-0.6, 0.95, 1.1], 0.4); it("stitch_cola", [0.6, 0.95, 1.1], 0.35); } else { close(0, 1.2); S0(d, "YOU", 0, 0.6, "smug"); it("stitch_burger", [-0.5, 1.0, 1.4], 0.35); } },
  ];
});
export default { ...ep, world };
