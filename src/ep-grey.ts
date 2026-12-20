// Why hair turns grey (v2 style): bathroom mirror, the hair factory inside a follicle, family kitchen, lab.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-grey.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[150, 200, 190], [190, 230, 220]], floor: [[200, 200, 210], [240, 240, 245]], disc: "#e8d2b0", night: "#1c2d4a", day: "#b9e4f0" }, (room, st) => {
  const b = room("bath"); st.flat(b, "grey_bath", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(2.4, 0.9, 0.9, 4, 0.08), std("#f2fbff"), 0, 0.45, -1.2);
  const f = room("factory"); st.flat(f, "grey_factory", 0, 2.55, -2.4, 6.6); add(f, new RoundedBoxGeometry(4.0, 0.3, 0.8, 2, 0.05), std("#5a4f7a"), 0, 0.15, -0.8);
  const h = room("home"); st.flat(h, "grey_home", 0, 2.55, -2.4, 6.6); add(h, new RoundedBoxGeometry(2.8, 0.1, 1.2, 2, 0.04), std("#c98a4a"), 0, 0.8, 0.3); for (const x of [-1.2, 1.2]) add(h, new RoundedBoxGeometry(0.1, 0.8, 1.0, 2, 0.03), std("#7b4527"), x, 0.4, 0.3);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "bath", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // factory workers (helper crew), n of them still on shift
  const crew = (d: D, n: number, e = "smile") => { const K = ["P0", "P1", "P2", "P3", "P4", "P5"]; for (let i = 0; i < n; i++) P(d, K[i], -2.0 + (i % 3) * 2.0 + (i > 2 ? 1.0 : 0), i > 2 ? 0.3 : 1.1, e, i % 2 ? "point" : undefined, i + 1); };
  return [
    // 0: the mirror: you spot it, insert on the hair, panic
    (d) => { const { f, mid, insert, close, it, shake } = d, gr = at(0, "grey"), p = at(0, "panic"); if (f < gr) { mid(0, 1.3); P(d, "YOU", 0, 0.6, "smile"); } else if (f < p - 2) { insert(0, 1.3, 1.8); it("grey_follicle", [0, 1.3, 1.8], 0.9, 0, "grey"); } else { close(0, 1.25); P(d, "YOU", 0, 0.6, "terror", "up"); } shake(p, 0.6); },
    // 1: why does hair lose its colour? close, puzzled
    (d) => { const { f, close } = d; close(0, 1.25); P(d, "YOU", 0, 0.6, "puzzled"); },
    // 2: each hair grows from a pocket: the follicle
    (d) => { const { f, insert, it } = d, fo = at(2, "follicle"); insert(0, 1.3, 1.6); it("grey_follicle", [0, 1.3 - 0.2 * (1 - ease(f / 25)), 1.6], 0.95); },
    // 3: inside: paint machines (crane into the factory, then insert)
    (d) => { const { f, S, crane, insert, it } = d, m = at(3, "machines"); S.room = "factory"; if (f < m - 4) { crane(0); crew(d, 6, "determined"); } else { insert(0, 1.3, 1.6); it("grey_paint", [0, 1.3, 1.6], 0.9, Math.sin(f * 0.3) * 0.04); } },
    // 4: they squeeze paint into the hair
    (d) => { const { f, insert, it } = d; insert(0, 1.3, 1.6); it("grey_follicle", [0.25, 1.3, 1.5], 0.85); it("grey_paint", [-0.55, 1.15, 1.7], 0.45); for (let i = 0; i < 3; i++) { const q = (f * 0.04 + i / 3) % 1; it("drop", [lerp(-0.3, 0.2, q), 1.2 + Math.sin(q * Math.PI) * 0.2, 1.75], 0.12); } },
    // 5: helpers refill the machines
    (d) => { const { f, insert, it, pop } = d, h = at(5, "helper"); insert(0, 1.3, 1.6); it("grey_paint", [0.35, 1.3, 1.6], 0.6); pop(h, "grey_helper", [-0.45, 1.2, 1.7], 0.5); },
    // 6: as you get older the helpers run out: crew leaves one by one
    (d) => { const { f, S, crane, mid } = d, o = at(6, "older"), r = at(6, "run"); S.room = "factory"; if (f < r) { crane(0); crew(d, 6 - Math.floor(cl((f - o) / 40) * 3), "bored"); } else { mid(0, 1.2); crew(d, 1, "sad"); } },
    // 7: no helpers, no paint: empty machine, grey hair grows
    (d) => { const { f, insert, it } = d, n = at(7, "no", 1), c = at(7, "color"); insert(0, 1.3, 1.6); if (f < c - 6) { it("grey_paint", [0, 1.3, 1.6], 0.85, 0, f > n ? "empty" : ""); } else it("grey_follicle", [0, 1.3, 1.6], 0.95, 0, "grey"); },
    // 8: the trick: grey isn't grey. Back in the mirror, suspicious
    (d) => { const { f, S, close } = d; S.room = "bath"; close(0, 1.25); P(d, "YOU", 0, 0.6, "suspicious"); },
    // 9: it's see-through; looks grey next to the colored ones
    (d) => { const { f, insert, it } = d; insert(0, 1.3, 1.6); it("grey_hairs", [0, 1.3, 1.6], 0.95); },
    // 10: genes decide: kitchen, grey parents wave, you glare
    (d) => { const { f, S, mid, close } = d, t = at(10, "thank"); S.room = "home"; if (f < t - 4) { mid(0, 1.3); P(d, "W", -1.0, 0.9, "smile", undefined, 4); P(d, "T", 1.0, 0.9, "grin", "up", 2); P(d, "YOU", 0, 1.5, "puzzled"); } else { close(0, 1.25); P(d, "YOU", 0, 1.5, "annoyed"); } },
    // 11: the mouse study: a big scare, helpers gone fast
    (d) => { const { f, S, mid, insert, it, shake } = d, sc = at(11, "scare"), fa = at(11, "fast"); S.room = "lab"; if (f < fa - 2) { mid(0, 1.3); P(d, "SCI", -0.6, 0.3, "plotting", "point", 2); it("mouse", [0.7, 1.0, 1.3], 0.5, f > sc ? Math.sin(f) * 0.2 : 0); } else { insert(0, 1.3, 1.6); it("grey_helper", [lerp(0, 1.4, cl((f - fa) / 15)), 1.3, 1.6], 0.6); } shake(sc, 0.7); },
    // 12: so yes, stress might: test day panic, crowd of stressed kids
    (d) => { const { f, S, crane, close } = d, st = at(12, "stress"); S.room = "class"; if (f < st + 8) { crane(0); for (const [i, k] of ["A", "B", "RED", "GRN", "ORA", "DJ"].entries()) P(d, k, -2 + (i % 3) * 2, i > 2 ? 0.2 : 1.1, "worried", undefined, i); P(d, "YOU", 0, 1.6, "fear"); } else { close(0, 1.25); P(d, "YOU", 0, 1.4, "terror", "up"); } },
    // 13: plucking it? the next one grows in grey too
    (d) => { const { f, S, insert, close, it } = d, pl = at(13, "plucking"), n = at(13, "next"); S.room = "bath"; if (f < n - 2) { insert(0, 1.3, 1.6); it("grey_follicle", [0, 1.3, 1.6], 0.95, 0, "grey"); it("hand", [0.2, 1.7 + cl((f - pl) / 15) * 0.4, 1.7], 0.45); } else if (f < n + 25) { insert(0, 1.3, 1.6); it("grey_follicle", [0, 1.3, 1.6], 0.95, 0, "grey"); } else { close(0, 1.25); P(d, "YOU", 0, 0.6, "deadpan"); } },
  ];
});
export default { ...ep, world };
