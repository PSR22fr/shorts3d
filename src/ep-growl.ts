// Why your stomach growls. It is not hungry, it is cleaning, and an empty tube echoes.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-growl.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[200, 120, 150], [245, 180, 200]], floor: [[220, 150, 170], [250, 200, 210]], disc: "#ffe0ea", night: "#3a1530", day: "#f7c0d0" }, (room) => {
  const c = room("class"); for (const x of [-2.2, 2.2]) { add(c, new RoundedBoxGeometry(1.3, 0.12, 0.9, 3, 0.04), std("#c98a4a"), x, 0.75, 0.6); for (const s of [-0.5, 0.5]) add(c, new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), std("#5a3a2a"), x + s, 0.37, 0.6); }
  add(c, new RoundedBoxGeometry(4.6, 1.8, 0.15, 3, 0.05), std("#2f5a3a"), 0, 3.0, -2.6);
  const g2 = room("gut"); for (let i = 0; i < 7; i++) add(g2, new THREE.TorusGeometry(0.6, 0.35, 12, 30), std("#ff9fb1", 0.6), -2.6 + i * 0.87, 0.6 + Math.sin(i) * 0.15, -1.4).rotation.y = Math.PI / 2;
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU", z = 2.1) => d.put(kind, g(x, z), idle(d.f, kind.length, { expr: expr as never, arm: arm as never }));
  const wave = (d: D, k = 1, food = false) => { for (let i = 0; i < 7; i++) { const s = 1 + Math.max(0, Math.sin((d.f * 0.12 - i * 0.9))) * 0.25 * k; d.it("vessel", [-1.5 + i * 0.5, 1.3, 2.0], 0.55 * s, 1.57, "wide"); } if (food) { const q = ((d.f - d.a) * 0.012) % 1; d.it("sandwich", [-1.5 + q * 3, 1.3, 2.2], 0.35); } };
  return [
    (d) => { const { f, S, mid, pop, shake } = d, e = at(0, "exam"), gr = at(0, "grrrrr"); S.room = "class"; mid(0, 1.35); me(d, 0, f < gr ? "determined" : "shock"); pop(e, "paper", [0.75, 1.0, 2.4], 0.5); pop(gr, "tag", [0, 2.85, 2.2], 1.05, "GRRRRR"); shake(gr, 1.0); },
    (d) => { const { f, S, mid, pop } = d, l = at(1, "looks"), t = at(1, "thanks"); S.room = "class"; mid(0, 1.35); me(d, 0, f < t ? "awkward" : "annoyed", undefined, "YOU"); for (const [x, k] of [[-1.2, "A"], [1.2, "B"]] as const) me(d, x, f < l ? "neutral" : "suspicious", undefined, k, 1.6); pop(t, "stomach", [0.6, 2.4, 2.3], 0.5); },
    (d) => { const { f, mid, it, pop } = d, n = at(2, "noise"), a = at(2, "angry"); mid(0, 1.35); it("stomach", [0, 1.4, 2.1], 1.4, Math.sin(f * 0.6) * 0.04); pop(n, "q", [0.85, 2.6, 2.2], 0.6); pop(a, "cross", [-0.85, 2.6, 2.2], 0.55); },
    (d) => { const { f, mid, it, pop } = d, c = at(3, "cleaning"); mid(0, 1.35); it("stomach", [-0.3, 1.4, 2.1], 1.3); pop(c, "broom", [0.75, 1.3, 2.3], 0.8, undefined, -0.4); pop(c + 4, "tag", [0, 2.85, 2.2], 0.8, "CLEANING"); },
    (d) => { const { f, S, mid, pop } = d, w = at(4, "waves"), al = at(4, "all"); S.room = "gut"; mid(0, 1.35); wave(d, f > w ? 1 : 0.2); pop(at(4, "tube"), "tag", [0, 2.75, 2.2], 0.75, "GUT"); pop(al, "clock", [0.9, 0.4, 2.5], 0.45, "24/7"); },
    (d) => { const { f, S, mid, pop } = d, s = at(5, "squish"); S.room = "gut"; mid(0, 1.35); wave(d, 1, true); pop(s, "tag", [0, 2.75, 2.2], 0.75, "SQUISH"); },
    (d) => { const { f, S, mid, it, pop } = d, e = at(6, "empty"), k = at(6, "kicks"); mid(0, 1.35); if (f < k - 3) { it("stomach", [0, 1.4, 2.1], 1.3, 0, f < e ? "" : "empty"); } else { S.room = "gut"; wave(d, 1.6); pop(k, "tag", [0, 2.75, 2.2], 0.8, "CLEANING WAVE"); } },
    (d) => { const { f, S, mid, it, pop } = d, h = at(7, "half"), sw = at(7, "sweeps"); S.room = "gut"; mid(0, 1.35); wave(d, 1.2); pop(h, "clock", [-0.85, 2.6, 2.2], 0.55, "90 min"); if (f > sw) it("broom", [lerp(-1.5, 1.5, cl((f - sw) / 40)), 1.3, 2.3], 0.7, -0.3); pop(at(7, "leftovers"), "banana", [1.0, 2.4, 2.2], 0.4); },
    (d) => { const { f, mid, it, pop, shake } = d, gr = at(8, "grrrrr"); mid(0, 1.35); me(d, -0.5, "determined", "up", "CHEF"); it("broom", [0.4, 1.0, 2.3], 0.9, -0.3 + Math.sin(f * 0.4) * 0.15); pop(gr, "tag", [0, 2.85, 2.2], 1.0, "GRRRRR"); shake(gr, 0.9); },
    (d) => { const { f, mid, it, pop } = d, ai = at(9, "air"), j = at(9, "juice"); mid(0, 1.35); it("stomach", [-0.3, 1.4, 2.1], 1.35, 0, "empty"); pop(ai, "breath", [0.8, 2.3, 2.3], 0.5); pop(j, "drop", [0.8, 1.2, 2.3], 0.45); },
    (d) => { const { f, mid, it, pop, shake } = d, ec = at(10, "echoes"), sh = at(10, "shouting"); mid(0, 1.35); if (f < sh - 3) { it("stomach", [0, 1.4, 2.1], 1.35, 0, "empty"); for (let i = 0; i < 3; i++) pop(ec + i * 5, "note", [0.6 + i * 0.2, 1.8 + i * 0.35, 2.2], 0.35 + i * 0.1); } else { me(d, 0, "furious", "up"); pop(sh, "bubble", [0.5, 2.7, 2.2], 0.65, "HELLO!"); shake(sh, 0.5); } },
    (d) => { const { f, mid, it, pop } = d, fu = at(11, "full"), m = at(11, "muffles"); mid(0, 1.35); it("stomach", [-0.3, 1.4, 2.1], 1.35); pop(fu, "sandwich", [0.8, 2.2, 2.2], 0.5); pop(m, "tag", [0, 2.85, 2.2], 0.75, "shh"); },
    (d) => { const { f, mid, pop } = d, b = at(12, "borborygmi"); mid(0, 1.35); me(d, -0.6, "cool", "point", "SCI"); pop(b, "sign", [0.2, 2.8, 2.1], 1.0, "BORBORYGMI"); },
    (d) => { const { f, S, mid, pop } = d, st = at(13, "starving"), t = at(13, "tidying"); S.room = "class"; mid(0, 1.35); me(d, 0, f < t ? "awkward" : "relief"); pop(st, "cross", [-0.7, 2.5, 2.2], 0.5); pop(t, "broom", [0.75, 2.4, 2.2], 0.55); },
    (d) => { const { f, S, mid, pop, shake } = d, l = at(14, "loudly"), w = at(14, "worst"); S.room = "class"; mid(0, 1.35); me(d, 0, "cringe"); pop(l, "tag", [0, 2.85, 2.2], 1.0, "GRRRRR"); for (const [x, k] of [[-1.2, "A"], [1.2, "B"]] as const) me(d, x, f < w ? "suspicious" : "laugh", undefined, k, 1.6); shake(l, 1.0); },
  ];
});
export default { ...ep, world };
