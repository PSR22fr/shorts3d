// Why the sun makes some people sneeze. Two nerves live next door, and one of them hears the other shouting.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-sneeze.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[230, 170, 60], [255, 215, 120]], floor: [[230, 190, 110], [250, 225, 170]], disc: "#fff3c9", night: "#4a2a10", day: "#ffe39a" }, (room, st) => {
  const o = room("out"); for (const [x, z] of [[-2.4, -1.4], [2.5, -1.6]]) { add(o, new THREE.CylinderGeometry(0.15, 0.2, 2, 10), std("#7b4527"), x, 1, z); add(o, new THREE.SphereGeometry(0.9, 18, 12), std("#5fb85a", 0.9), x, 2.3, z); }
  const s = room("street"); for (const x of [-1.9, 1.9]) { add(s, new RoundedBoxGeometry(1.6, 2.6, 1.4, 4, 0.1), std(x < 0 ? "#e08a3c" : "#6c8fe0"), x, 1.3, -1.5); add(s, new RoundedBoxGeometry(1.7, 0.4, 1.5, 4, 0.1), std("#a8203a"), x, 2.75, -1.5); }
  room("plain"); st.open = { out: ["#8fd0ff", "#9ad08a"], street: ["#8fd0ff", "#c9c2b8"] };
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU", lean = 0) => d.put(kind, g(x, 2.1), idle(d.f, kind.length, { expr: expr as never, arm: arm as never, lean }));
  const ach = (f: number, f0: number) => (f < f0 - 10 ? 0 : f < f0 ? -((f - f0 + 10) / 10) * 8 : f < f0 + 10 ? 14 * (1 - (f - f0) / 10) : 0); // lean back, then snap forward
  const nerves = (d: D, eyeHot: boolean, noseHot: boolean) => { d.it("eye", [-0.75, 2.35, 2.0], 0.7); d.it("nose", [-0.75, 0.85, 2.0], 0.7); d.it("lightning", [0.45, 2.35, 2.1], eyeHot ? 0.75 + Math.sin(d.f * 0.8) * 0.05 : 0.45); d.it("vessel", [0.45, 0.85, 2.1], noseHot ? 0.75 : 0.5, 0, "thin"); };
  return [
    (d) => { const { f, S, mid, it, pop, shake } = d, s = at(0, "sneeze"); S.room = "out"; mid(0, 1.35); me(d, -0.3, f < s ? "pained" : "dazed", undefined, "YOU", ach(f, s)); it("sun", [1.1, 2.9, 1.0], 0.9, f * 0.01); pop(s, "tag", [0, 2.6, 2.4], 0.9, "ACHOO!"); pop(at(0, "every"), "tag", [-0.6, 0.6, 2.6], 0.6, "EVERY TIME"); shake(s, 1.1); },
    (d) => { const { f, mid, pop } = d, o = at(1, "four"); mid(0, 1.35); for (let i = 0; i < 4; i++) me(d, -1.35 + i * 0.9, i === 1 ? "sheepish" : "neutral", undefined, ["A", "YOU", "B", "W"][i]); pop(o, "tag", [-0.45, 2.75, 2.2], 0.75, "1 IN 4"); pop(at(1, "broken"), "cross", [0.8, 2.5, 2.2], 0.45); },
    (d) => { const { f, mid, pop } = d, p = at(2, "photic"); mid(0, 1.35); me(d, -0.5, "cool"); pop(p, "sign", [0.15, 2.8, 2.1], 0.95, "PHOTIC|SNEEZE REFLEX"); },
    (d) => { const { f, mid, pop } = d, a = at(3, "aristotle"), y = at(3, "years"); mid(0, 1.35); me(d, -0.5, "thinking", "point", "SCI"); pop(a, "tag", [0.4, 2.85, 2.1], 0.9, "ARISTOTLE"); pop(y, "clock", [0.75, 1.4, 2.3], 0.6, "2000+"); },
    (d) => { const { f, mid, it, pop } = d, n = at(4, "nose"); mid(0, 1.35); if (f < n - 3) { it("sun", [0, 1.6, 2.1], 1.3, f * 0.01); pop(at(4, "why"), "q", [0.85, 2.7, 2.2], 0.6); } else { it("nose", [0, 1.4, 2.1], 1.3); pop(n + 6, "cross", [0.75, 2.5, 2.3], 0.5); } },
    (d) => { const { f, mid, it, pop } = d, n = at(5, "nerves"), x = at(5, "next"); mid(0, 1.35); it("lightning", [lerp(-0.6, -0.25, ease((f - x) / 10)), 1.5, 2.1], f > n ? 1.0 : 0); it("vessel", [lerp(0.7, 0.3, ease((f - x) / 10)), 1.5, 2.1], f > n ? 0.9 : 0, 1.57, "thin"); pop(at(5, "guess"), "tag", [0, 2.85, 2.2], 0.8, "BEST GUESS"); },
    (d) => { const { f, mid, pop } = d; mid(0, 1.35); nerves(d, d.f > at(6, "eyes"), false); pop(at(6, "eyes"), "tag", [0.45, 2.95, 2.1], 0.5, "EYES"); pop(at(6, "nose"), "tag", [0.45, 0.2, 2.3], 0.5, "NOSE"); },
    (d) => { const { f, mid, it, pop, shake } = d, h = at(7, "hits"), s = at(7, "shouts"); mid(0, 1.35); nerves(d, f > s, false); pop(h, "sun", [-0.75, 2.9, 1.9], 0.45); pop(s, "bubble", [0.6, 2.9, 2.2], 0.55, "AAA!"); shake(s, 0.8); },
    (d) => { const { f, mid, pop } = d, h = at(8, "hears"), t = at(8, "turn"); mid(0, 1.35); nerves(d, true, f > h); pop(h, "q", [1.0, 1.4, 2.3], 0.45); pop(t, "bubble", [0.4, 0.15, 2.4], 0.5, "MY TURN?"); },
    (d) => { const { f, close, pop, puff, shake } = d, a = at(9, "achoo"); close(0, 1.35); me(d, 0, f < a ? "pained" : "dazed", undefined, "YOU", ach(f, a)); pop(a, "tag", [0, 2.8, 2.3], 1.15, "ACHOO!"); puff([0, 1.9, 2.6], a, 1.4); shake(a, 1.6); },
    (d) => { const { f, S, mid, pop } = d, c = at(10, "crossed"), m = at(10, "mail"); if (f < m - 12) { mid(0, 1.35); d.it("lightning", [-0.3, 1.5, 2.1], 1, 0.6); d.it("vessel", [0.3, 1.5, 2.1], 0.9, -0.6, "thin"); pop(c, "tag", [0, 2.85, 2.2], 0.85, "CROSSED WIRE"); } else { S.room = "street"; mid(0, 1.35); me(d, -0.5, "sly", "point", "B"); pop(m - 10, "mail", [0.5, 1.3, 2.3], 0.7); } },
    (d) => { const { f, mid, pop } = d, p = at(11, "parent"), c = at(11, "chance"); mid(0, 1.35); me(d, -0.6, "smile", undefined, "W"); if (f > p) me(d, 0.5, "smile", undefined, "YOU"); pop(at(11, "families"), "tag", [0, 2.9, 2.1], 0.85, "FAMILY THING"); pop(c, "tick", [0.5, 2.4, 2.2], 0.45); },
    (d) => { const { f, mid, pop } = d, h = at(12, "harmless"), fu = at(12, "funny"); mid(0, 1.35); me(d, 0, f < fu ? "relief" : "laugh", f < fu ? undefined : "up"); pop(h, "tick", [0.7, 2.5, 2.2], 0.5); },
    (d) => { const { f, S, mid, it, pop } = d, p = at(13, "pilots"), s = at(13, "sun"); S.room = "out"; mid(0, 1.6); it("plane", [lerp(-1.2, 0.3, ease((f - d.a) / 50)), 1.9, 2.1], 1.2, -0.1); pop(s, "sun", [1.0, 2.8, 1.8], 0.8); pop(at(13, "deal"), "bang", [-0.4, 2.85, 2.2], 0.45); },
    (d) => { const { f, S, mid, pop } = d, b = at(14, "bless"), n = at(14, "nice"), s = at(14, "sneezes"); S.room = "out"; mid(0, 1.35); me(d, -0.6, f < s ? "neutral" : "dazed", undefined, "A", ach(f, s)); me(d, 0.6, f < n ? "neutral" : "cool", f < n ? undefined : "point"); pop(b, "cross", [0.6, 2.55, 2.2], 0.45); pop(n, "bubble", [0.6, 2.75, 2.1], 0.65, "NICE WIRING"); },
  ];
});
export default { ...ep, world };
