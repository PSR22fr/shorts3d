// Why your foot falls asleep. You squash the wires, then every nerve comes back online shouting at once.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-numbfoot.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[150, 120, 200], [200, 175, 240]], floor: [[170, 140, 210], [215, 195, 240]], disc: "#efe6ff", night: "#241a4a", day: "#d4c6f6" }, (room) => {
  const l = room("lounge"); add(l, new RoundedBoxGeometry(3.6, 0.7, 1.4, 4, 0.2), std("#e8a856"), 0, 0.35, -0.6); add(l, new RoundedBoxGeometry(3.6, 1.2, 0.4, 4, 0.18), std("#d98a3a"), 0, 1.0, -1.25);
  add(l, new RoundedBoxGeometry(2.6, 0.04, 1.6, 2, 0.02), std("#6c8fe0"), 0, 0.03, 1.6);
  const c = room("clinic"); add(c, new RoundedBoxGeometry(2.6, 0.5, 1.0, 4, 0.1), std("#dff3ff"), 1.6, 0.6, -1.2); add(c, new RoundedBoxGeometry(0.2, 1.2, 0.2, 2, 0.05), std("#e8352b"), -2.2, 2.6, -2.2); add(c, new RoundedBoxGeometry(1.2, 0.2, 0.2, 2, 0.05), std("#e8352b"), -2.2, 2.6, -2.2);
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU", wob = 0) => d.put(kind, [x + Math.sin(d.f * 1.3) * wob * 0.04, 0.03, 2.1], idle(d.f, kind.length, { expr: expr as never, arm: arm as never, lean: Math.sin(d.f * 0.9) * wob * 6 }));
  const fizz = (d: D, n: number, k = 1) => { for (let i = 0; i < n; i++) { const q = (d.f * 0.05 + i * 0.37) % 1; d.it(i % 2 ? "star" : "lightning", [-1.0 + ((i * 0.61) % 1) * 2, 0.4 + q * 2.3, 2.2 + (i % 3) * 0.2], 0.16 * k * Math.sin(q * Math.PI)); } };
  return [
    (d) => { const { f, S, mid, pop, shake } = d, s = at(0, "stand"), go = at(0, "gone"); S.room = "lounge"; mid(0, 1.25); if (f < s - 2) d.put("YOU", g(0, 0.9), sit(f, 1, "bored")); else me(d, 0, f < go ? "neutral" : "shock", f < go ? undefined : "up", "YOU", f > go ? 1 : 0); pop(at(0, "long"), "clock", [0.9, 2.5, 2.0], 0.45); pop(go, "tag", [0, 2.85, 2.2], 0.9, "GONE?!"); shake(go, 0.6); },
    (d) => { const { f, close, it, pop } = d, fz = at(1, "fizzy"); close(0, 1.1); it("foot", [0, 1.2, 2.3], 1.5, 0, "numb"); if (f > fz) fizz(d, 8); pop(fz, "soda", [0.75, 2.3, 2.4], 0.45); },
    (d) => { const { f, mid, it, pop } = d, a = at(2, "asleep"), c = at(2, "cut"); mid(0, 1.35); it("foot", [-0.3, 1.2, 2.1], 1.3, 0, "numb"); pop(a, "bubble", [0.6, 2.5, 2.2], 0.55, "zzz"); pop(c, "scissors", [0.75, 1.2, 2.3], 0.6); pop(c + 4, "cross", [0.6, 2.5, 2.25], 0.5); },
    (d) => { const { f, mid, it, pop } = d, n = at(3, "nerves"), m = at(3, "messages"); mid(0, 1.35); it("foot", [0.4, 0.9, 2.1], 1.1); it("lightning", [-0.4, 1.6, 2.15], f > n ? 1.0 : 0, 0.2); pop(m, "mail", [-0.3, 2.7, 2.2], 0.5); if (f > m) it("mail", [-0.4 + ((f - m) % 30) / 30 * 0.8, lerp(2.4, 0.9, ((f - m) % 30) / 30), 2.3], 0.25); },
    (d) => { const { f, mid, it, pop, shake } = d, sq = at(4, "squash"), h = at(4, "hose"); mid(0, 1.35); if (f < h - 3) { it("lightning", [0, 1.4, 2.1], f < sq ? 1.1 : 0.7, 1.57); pop(sq, "box", [0, 1.9, 2.2], 0.7); shake(sq, 0.7); } else it("hose", [0, 1.4, 2.1], 1.6, 0, f < h + 8 ? "" : "squash"); },
    (d) => { const { f, mid, it, pop } = d, t = at(5, "through"), b = at(5, "blood"); mid(0, 1.35); it("hose", [0, 0.8, 2.1], 1.3, 0, "squash"); pop(t, "mail", [-0.9, 2.2, 2.2], 0.5); pop(t + 3, "cross", [-0.9, 2.2, 2.3], 0.4); pop(b, "vessel", [0.7, 2.3, 2.2], 0.6, "thin"); },
    (d) => { const { f, close, it, pop } = d, s = at(6, "silence"); close(0, 1.25); it("brain", [-0.45, 1.4, 2.2], 1.1); pop(at(6, "nothing"), "phone", [0.6, 1.4, 2.3], 0.6, "0"); pop(s, "tag", [0, 2.6, 2.4], 0.75, "..."); },
    (d) => { const { f, S, mid, pop } = d, p = at(7, "pressure's"); S.room = "lounge"; mid(0, 1.25); me(d, 0, f < p ? "neutral" : "relief", "up"); pop(p, "tick", [0.75, 2.5, 2.2], 0.5); },
    (d) => { const { f, mid, it, pop, shake } = d, w = at(8, "wake"), sh = at(8, "shouting"); mid(0, 1.35); it("foot", [0, 1.1, 2.1], 1.3, Math.sin(f * 1.1) * (f > w ? 0.05 : 0), "numb"); if (f > w) fizz(d, 10, f > sh ? 1.5 : 1); pop(sh, "bubble", [0.5, 2.7, 2.2], 0.6, "HEY!!"); shake(w, 0.6); shake(sh, 0.9); },
    (d) => { const { f, close, pop, shake } = d, p = at(9, "pins"), m = at(9, "mixed"); close(0, 1.35); me(d, 0, f < m ? "pained" : "overwhelmed", "up", "YOU", 1); fizz(d, 12, 1.4); pop(p, "tag", [0, 2.85, 2.3], 0.85, "PINS & NEEDLES"); shake(p, 0.5); },
    (d) => { const { f, mid, it, pop } = d, g2 = at(10, "chat"), o = at(10, "offline"); mid(0, 1.35); it("phone", [0, 1.4, 2.1], 1.3, Math.sin(f * 0.8) * 0.05, f < o ? "99+" : "999+"); for (let i = 0; i < 5; i++) pop(g2 + i * 4, "bubble", [-0.8 + (i % 2) * 1.6, 0.8 + i * 0.45, 2.3], 0.4, ["hey", "HEY", "??", "wake up", "!!!"][i]); },
    (d) => { const { f, mid, it, pop } = d, c = at(11, "calm"), b = at(11, "back"); mid(0, 1.35); it("foot", [-0.3, 1.2, 2.1], 1.3, 0, f < b ? "numb" : ""); if (f < c) fizz(d, 6, 0.8); pop(at(11, "minute"), "clock", [0.8, 2.5, 2.2], 0.5, "1 min"); pop(b, "tick", [0.75, 1.0, 2.3], 0.5); },
    (d) => { const { f, mid, pop } = d, h = at(12, "harmless"); mid(0, 1.35); me(d, 0, "relief"); pop(h, "tick", [0.7, 2.5, 2.2], 0.55); },
    (d) => { const { f, S, mid, pop } = d, doc = at(13, "doctor"); mid(0, 1.35); if (f > doc - 4) S.room = "clinic"; me(d, -0.55, "worried", undefined, "YOU"); if (f > doc - 4) me(d, 0.6, "smile", "point", "SCI"); pop(at(13, "lot"), "tag", [0, 2.9, 2.1], 0.7, "A LOT?"); },
    (d) => { const { f, S, close, it, pop } = d, wg = at(14, "wiggle"), c = at(14, "calm"); S.room = "lounge"; close(0, 1.2); it("foot", [0, 1.2, 2.3], 1.4, f > wg ? Math.sin(f * 0.9) * 0.12 : 0); pop(c, "phone", [0.75, 2.3, 2.4], 0.5, "0"); pop(c + 6, "tick", [0.75, 2.75, 2.4], 0.35); },
  ];
});
export default { ...ep, world };
