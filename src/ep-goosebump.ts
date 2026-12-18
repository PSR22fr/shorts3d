// Why you get goosebumps. Tiny muscles still trying to fluff up a fur coat you lost long ago.
import * as THREE from "three";
import data from "./words-goosebump.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[90, 150, 120], [150, 210, 170]], floor: [[120, 170, 130], [180, 220, 180]], disc: "#e6f6e0", night: "#163a2a", day: "#b9e6c8" }, (room, st) => {
  const w = room("woods"); for (const [x, z, h] of [[-2.4, -1.6, 3], [2.3, -1.4, 2.6], [-1.2, -2.6, 2.2], [1.2, -2.8, 3.2]]) { add(w, new THREE.CylinderGeometry(0.14, 0.2, h * 0.5, 10), std("#7b4527"), x, h * 0.25, z); add(w, new THREE.ConeGeometry(0.8, h, 8), std("#2f8a4a", 0.9), x, h * 0.75, z); }
  const c = room("cinema"); for (const x of [-1, 1]) for (let i = 0; i < 5; i++) add(c, new THREE.CylinderGeometry(0.17, 0.2, 5, 12), std(i % 2 ? "#a8203a" : "#d23a4a"), x * (1.75 + i * 0.3), 2.5, -0.8);
  room("plain"); st.open = { woods: ["#8fc0e8", "#9ad08a"] };
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU", shiver = 0) => d.put(kind, [x + Math.sin(d.f * 2.1) * 0.02 * shiver, 0.03, 2.1], idle(d.f, kind.length, { expr: expr as never, arm: arm as never }));
  const wind = (d: D) => { for (let i = 0; i < 3; i++) { const q = ((d.f - d.a) * 0.03 + i / 3) % 1; d.it("breath", [-1.6 + q * 3.2, 1.0 + i * 0.7, 1.8], 0.5); } };
  return [
    (d) => { const { f, S, mid, it, pop } = d, s = at(0, "scary"), so = at(0, "song"), b = at(0, "bumpy"); mid(0, 1.35); if (f < s - 2) { S.room = "woods"; me(d, 0, "nervous", undefined, "YOU", 1); wind(d); } else if (f < so - 2) { S.room = "cinema"; me(d, 0, "fear", "up"); } else { me(d, 0, f < b ? "awe" : "shock", f < b ? undefined : "up"); pop(so, "note", [0.75, 2.4, 2.2], 0.55); pop(b, "tag", [0, 2.85, 2.2], 1.0, "BUMPY"); } },
    (d) => { const { f, close, it, pop } = d, m = at(1, "muscle"); close(0, 1.2); it("hair", [0, 1.3, 2.3], 1.9); pop(m, "tag", [0, 2.6, 2.4], 0.8, "TINY MUSCLE"); pop(m + 4, "tick", [0.5, 0.95, 2.5], 0.35); },
    (d) => { const { f, close, it, pop, shake } = d, p = at(2, "pull"), s = at(2, "stand"); close(0, 1.2); it("hair", [0, 1.3, 2.3], 1.9, 0, f < p + 3 ? "" : "up"); pop(s, "tag", [0, 2.65, 2.4], 0.8, "UP!"); shake(p + 3, 0.7); },
    (d) => { const { f, mid, it, pop } = d, t = at(3, "thousands"); mid(0, 1.35); for (let i = 0; i < 9; i++) it("hair", [-1.2 + (i % 3) * 1.2, 0.6 + Math.floor(i / 3) * 0.8, 2.0], f > t || i === 4 ? 0.75 : 0, 0, "up"); pop(at(3, "goosebump"), "tag", [0, 2.95, 2.2], 0.9, "GOOSEBUMP"); },
    (d) => { const { f, mid, pop } = d, fu = at(4, "fur"); mid(0, 1.35); me(d, 0, f < fu ? "puzzled" : "unamused", "point"); pop(at(4, "why"), "q", [0.75, 2.6, 2.2], 0.7); pop(fu, "cross", [-0.75, 2.4, 2.2], 0.55); },
    (d) => { const { f, S, mid, it, pop } = d, l = at(5, "lots"); S.room = "woods"; mid(0, 1.35); me(d, -0.5, "smug"); it("coat", [-0.5, 1.15, 2.25], f > l ? 1.0 + Math.sin((f - l) * 0.5) * 0.04 * Math.exp(-(f - l) / 12) : 0.8); pop(l, "tag", [0.6, 2.7, 2.2], 0.75, "FLUFFY"); },
    (d) => { const { f, S, mid, it, pop } = d, p = at(6, "puffed"), c = at(6, "coat"); S.room = "woods"; mid(0, 1.35); wind(d); it("coat", [0, 1.15, 2.25], f < p ? 0.8 : 0.8 + 0.35 * ease((f - p) / 8)); pop(at(6, "warm"), "thermo", [0.95, 1.7, 2.4], 0.55, "hot"); pop(c, "tick", [-0.9, 2.5, 2.3], 0.45); },
    (d) => { const { f, mid, it, pop, shake } = d, b = at(7, "bigger"), c = at(7, "cat"); mid(0, 1.35); if (f < c - 2) { it("coat", [0, 1.2, 2.25], f < b ? 0.9 : 0.9 + 0.5 * ease((f - b) / 8)); } else { it("cat", [0, 1.2, 2.2], 1.6, Math.sin(f * 0.7) * 0.03); pop(c, "bubble", [0.5, 2.6, 2.2], 0.6, "HSSS"); } shake(c, 0.6); },
    (d) => { const { f, mid, it, pop } = d, c = at(8, "chicken"); mid(0, 1.35); me(d, -0.55, f < c ? "cool" : "cringe"); pop(c, "chicken", [0.65, 1.1, 2.3], 0.9); },
    (d) => { const { f, mid, pop } = d, u = at(9, "useless"), n = at(9, "not"); mid(0, 1.35); me(d, 0, f < n ? "skeptic" : "idea", f < n ? undefined : "up"); pop(u, "q", [0.7, 2.6, 2.2], 0.6); pop(n, "tag", [0, 2.9, 2.1], 0.9, "NOT QUITE"); },
    (d) => { const { f, mid, it, pop } = d, w = at(10, "wake"), gr = at(10, "grow"); mid(0, 1.35); me(d, -0.75, "determined", "point", "SCI"); it("hair", [0.55, 1.3, 2.3], 1.3, 0, "up"); pop(w, "star", [0.55, 0.65, 2.5], 0.4); pop(gr, "tag", [0.4, 2.7, 2.2], 0.8, "GROW!"); },
    (d) => { const { f, S, mid, it, pop } = d, gr = at(11, "grow"); S.room = "woods"; mid(0, 1.35); me(d, -0.4, "content", undefined, "COLD"); pop(at(11, "cold"), "snowball", [0.75, 2.4, 2.2], 0.45); pop(gr, "hair", [0.75, 1.1, 2.3], 0.7, "up"); pop(at(11, "may"), "tag", [0, 2.9, 2.0], 0.7, "MAYBE"); },
    (d) => { const { f, mid, it, pop, shake } = d, s = at(12, "song"), x = at(12, "excited"), sw = at(12, "switch"); mid(0, 1.35); me(d, -0.5, f < x ? "awe" : "joy", f < x ? undefined : "up", "DJ"); pop(s, "note", [0.7, 2.4, 2.2], 0.5); pop(x, "brain", [0.7, 1.5, 2.3], 0.6, "hot"); pop(sw, "button", [0.0, 2.85, 2.1], 0.6, "down"); shake(sw, 0.6); },
    (d) => { const { f, S, mid, it, pop } = d, l = at(13, "lost"); S.room = "woods"; mid(0, 1.35); it("coat", [lerp(0, 1.8, ease((f - l) / 30)), 1.2 + ease((f - l) / 30) * 1.2, 2.0], 0.9, (f - l) * 0.04 * (f > l ? 1 : 0)); me(d, -0.5, f < l ? "content" : "sad"); },
    (d) => { const { f, close, it, pop } = d, p = at(14, "put"); close(0, 1.35); me(d, 0, f < p ? "determined" : "sheepish", "up", "YOU", 1); for (let i = 0; i < 4; i++) it("hair", [-0.9 + i * 0.6, 0.6, 2.7], f > p ? 0.4 : 0, 0, "up"); pop(p, "coat", [0.8, 2.4, 2.2], 0.5); },
  ];
});
export default { ...ep, world };
