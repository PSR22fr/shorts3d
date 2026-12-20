// Head rush (orthostatic dizziness), v2 style: painted sets, cuts and inserts, YOU as the lead, pizza punchline.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-headrush.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 130, 80], [240, 180, 120]], floor: [[150, 100, 70], [200, 150, 100]], disc: "#e8d2b0", night: "#1c1d4a", day: "#f0d0b0" }, (room, st) => {
  const h = room("home"); st.flat(h, "headrush_living", 0, 2.55, -2.4, 6.6);
  add(h, new RoundedBoxGeometry(3.0, 0.45, 0.9, 4, 0.12), std("#4a6fd0"), 0, 0.25, 0.1); add(h, new RoundedBoxGeometry(3.0, 0.8, 0.3, 4, 0.12), std("#3f5fc0"), 0, 0.7, -0.3);
  const b = room("body"); st.flat(b, "headrush_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const d = room("hall"); st.flat(d, "headrush_hall", 0, 2.55, -2.4, 6.6);
});
const ep = direct(data, "home", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1, prop?: string) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never, prop: prop as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const lie = (d: D, kind: string, x: number, expr: string) => d.put(kind, [x, 0.75, 0.3], idle(d.f, 2, { expr: expr as never }), { roll: Math.PI / 2 });
  const stars = (d: D, x: number, y: number, z: number, s = 0.8) => d.it("headrush_stars", [x, y, z], s, Math.sin(d.f * 0.2) * 0.3);
  const drops = (d: D, x: number, y0: number, y1: number, z: number, n = 4) => { for (let i = 0; i < n; i++) { const q = ((d.f * 0.03) + i / n) % 1; d.it("drop", [x + (i % 2 ? 0.12 : -0.12), lerp(y0, y1, q), z], 0.16); } };
  return [
    // 0: couch, you stand up too fast; the world goes fuzzy, stars spin
    (d) => { const { f, mid, close, shake } = d, s = at(0, "stand"), z = at(0, "fuzzy"), st = at(0, "stars"); if (f < s + 6) { mid(0, 1.1); S0(d, "YOU", 0, 0.6, "neutral"); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, f < z ? "neutral" : "dazed"); if (f > z) d.puff([0, 1.8, 1.2], z, 1.4); if (f > st) stars(d, 0, 2.15, 1.2, 0.9 * ease((f - st) / 6)); } shake(z, 0.6); },
    // 1: "this is it": terror, then a halo pops over your head
    (d) => { const { f, close, pop } = d, t = at(1, "this"); close(0, 1.4); P(d, "YOU", 0, 0.9, f < t ? "dazed" : "terror"); stars(d, 0, 2.15, 1.2, 0.7); pop(t + 8, "headrush_halo", [0, 2.35, 1.0], 0.6); },
    // 2: lab: the scientist explains, a heavy drop thuds down
    (d) => { const { f, S, mid, insert, it, shake } = d, h = at(2, "heavy"); S.room = "lab"; if (f < h - 3) { mid(0, 1.3); P(d, "SCI", -0.6, 0.4, "thinking", "point", 2); P(d, "YOU", 0.7, 1.0, "puzzled"); } else { insert(0, 1.1, 1.6); it("drop", [0, lerp(1.9, 1.0, ease((f - h) / 6)), 1.6], 0.7); it("tag", [0, 0.55, 1.65], 0.5, 0, "HEAVY"); } shake(h + 6, 0.5); },
    // 3: lying on the couch, blood spread evenly
    (d) => { const { f, mid, insert, it } = d, e = at(3, "evenly"); if (f < e - 6) { mid(0, 1.0); lie(d, "YOU", 0, "sleepy"); } else { insert(0, 1.3, 1.6); it("headrush_body", [0, 1.3, 1.6], 1.0, Math.PI / 2, "even"); } },
    // 4: stand up: gravity pulls it into the legs
    (d) => { const { f, insert, close, it } = d, gr = at(4, "gravity"), lg = at(4, "legs"); if (f < gr) { close(0, 1.4); P(d, "YOU", 0, 0.9, "neutral"); } else { insert(0, 1.3, 1.6); it("headrush_body", [0, 1.3, 1.6], 1.0, 0, f < lg ? "even" : "down"); for (let i = 0; i < 3; i++) it("drop", [-0.6, lerp(1.7, 0.9, ((f - gr) * 0.04 + i / 3) % 1), 1.65], 0.14); } },
    // 5: less blood to the brain: only a trickle arrives
    (d) => { const { f, insert, it } = d, br = at(5, "brain"); insert(0, 1.4, 1.6); it("brain", [0, 1.6, 1.6], 0.8, 0, f < br ? "" : "low"); drops(d, 0, 0.7, 1.2, 1.65, f < br ? 4 : 1); },
    // 6: needy brain: no blood, no picture (tv goes to static)
    (d) => { const { f, close, insert, it } = d, n = at(6, "needy"), p = at(6, "picture"); if (f < n + 10) { insert(0, 1.4, 1.6); it("brain", [0, 1.45, 1.6], 0.8, Math.sin(f * 0.5) * 0.05, "low"); it("bubble", [0.45, 1.95, 1.7], 0.45, 0, "MORE!"); } else if (f < p - 4) { close(0, 1.4); P(d, "YOU", 0, 0.9, "dazed"); stars(d, 0, 2.15, 1.2, 0.7); } else { insert(0, 1.3, 1.6); it("headrush_tv", [0, 1.3, 1.6], 0.9, 0, "off"); } },
    // 7: luckily, a fix: scientist smiles
    (d) => { const { S, mid } = d; S.room = "lab"; mid(0, 1.3); P(d, "SCI", -0.6, 0.4, "aha", "up", 2); P(d, "YOU", 0.7, 1.0, "relief"); },
    // 8: neck sensors light up and shout at the heart
    (d) => { const { f, insert, it } = d, s = at(8, "sensors"), sh = at(8, "shout"); if (f < sh) { insert(0, 1.3, 1.6); it("headrush_neck", [0, 1.3, 1.6], 1.0, 0, f > s + 10 ? "on" : ""); } else { insert(0, 1.3, 1.6); it("heart", [0, 1.15, 1.6], 0.6); it("bubble", [0, 1.85, 1.7], 0.55, 0, "PUMP!"); } },
    // 9: heart beats fast, vessels squeeze, blood climbs back up
    (d) => { const { f, S, insert, it } = d, sq = at(9, "squeeze"), c = at(9, "climbs"); if (f < sq) { S.room = "body"; insert(0, 1.3, 1.6); it("heart", [0, 1.3, 1.6], 0.7 + Math.abs(Math.sin(f * 0.6)) * 0.12); } else if (f < c - 2) { S.room = "body"; insert(0, 1.3, 1.6); it("vessel", [0, 1.3, 1.6], 0.9, 0, "thin"); } else { insert(0, 1.3, 1.6); it("headrush_body", [0, 1.3, 1.6], 1.0, 0, f < c + 15 ? "down" : "up"); drops(d, 0.55, 0.8, 1.8, 1.65, 3); } },
    // 10: takes seconds: the fuzzy part, clock ticks
    (d) => { const { f, close, insert, it } = d, fz = at(10, "fuzzy"); if (f < fz - 4) { insert(0, 1.3, 1.6); it("clock", [0, 1.3, 1.6], 0.7, 0); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, "dazed"); stars(d, 0, 2.15, 1.2, 0.7); } },
    // 11: worse if thirsty, hot, or lying all day: camera tracks across three friends
    (d) => { const { f, S, it } = d, a = at(11, "thirsty"), h = at(11, "hot"), ly = at(11, "lying"); const x = f < h - 2 ? -1.6 : f < ly - 2 ? 0 : 1.6; S.cam = { p: [x, 1.9, 7.4], l: [x, 1.1, 0.5], fov: 40 }; P(d, "T", -1.6, 1.0, f > a ? "dazed" : "neutral", undefined, 2, "cup"); P(d, "FIRE", 0, 1.0, f > h ? "dazed" : "neutral", undefined, 3); it("sun", [0.5, 2.0, 1.2], 0.5, f * 0.02); lie(d, "B", 1.6, f > ly + 10 ? "dazed" : "sleepy"); },
    // 12: drink water, stand up slowly
    (d) => { const { f, insert, mid, it } = d, w = at(12, "water"), sl = at(12, "slowly"); if (f < sl - 4) { insert(0, 1.3, 1.6); it("glass", [0, 1.3, 1.6], 0.8, f > w + 6 ? 0.2 : 0); } else { mid(0, 1.1); const k = ease((f - sl) / 40); if (k < 0.6) S0(d, "YOU", 0, 0.6, "smile"); else P(d, "YOU", 0, 0.9, "content"); } },
    // 13: unless the pizza arrived: doorbell, you leap up, stars, worth it
    (d) => { const { f, S, mid, close, it, shake } = d, p = at(13, "pizza"), w = at(13, "worth"); if (f < p + 8) { S.room = "hall"; mid(0, 1.2); P(d, "P0", -0.6, 0.9, "smile", undefined, 4); it("headrush_pizza", [-0.15, 1.15, 1.3], 0.6); } else { S.room = "hall"; close(0.4, 1.4); P(d, "YOU", 0.4, 0.9, f < w ? "delighted" : "joy", "up"); stars(d, 0.4, 2.15, 1.2, 0.7); it("headrush_pizza", [-0.25, 1.2, 1.5], 0.5); } shake(p + 8, 0.6); },
  ];
});
export default { ...ep, world };
