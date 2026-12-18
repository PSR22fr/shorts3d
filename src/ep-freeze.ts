// Why brain freeze hurts. Ice cream hits the roof of your mouth, and a nerve with bad directions blames your forehead.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-freeze.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[120, 190, 230], [190, 230, 250]], floor: [[150, 200, 230], [210, 235, 250]], disc: "#eaf7ff", night: "#1c3050", day: "#bfe6ff" }, (room) => {
  const m = room("mouth");
  for (let i = 0; i < 13; i++) { const a = Math.PI * (0.1 + (i / 12) * 0.8); for (const y of [0.45, 4.5]) add(m, new RoundedBoxGeometry(0.62, 0.95, 0.4, 5, 0.17), std("#fffaf0", 0.35), Math.cos(a) * 3.1, y, 0.4 - Math.sin(a) * 2.6).rotation.y = a - Math.PI / 2; }
  add(m, new RoundedBoxGeometry(6, 0.4, 3, 4, 0.18), std("#e86a80", 0.6), 0, 5.2, -0.5);
  const l = room("lab"); for (const s of [-1, 1]) add(l, new RoundedBoxGeometry(1.1, 1.9, 0.7, 4, 0.06), std("#5b8fb0"), s * 1.95, 0.95, -1.6);
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU", flush = 0) => d.put(kind, g(x, 2.1), idle(d.f, kind.length, { expr: expr as never, arm: arm as never, lean: flush ? Math.sin(d.f * 0.9) * 3 : 0 }));
  const snow = (d: D, n = 8) => { for (let i = 0; i < n; i++) { const q = (d.f * 0.014 + i * 0.37) % 1; d.it("steam", [-1.1 + ((i * 0.61) % 1) * 2.2, 3.3 - q * 3.1, 1.3 + (i % 4) * 0.4], 0.12); } };
  return [
    (d) => { const { f, close, it, pop, shake } = d, b = at(0, "boom"), fi = at(0, "fire"); close(0, 1.35); me(d, 0, f < b ? "chew" : f < fi ? "shock" : "pained", f < b ? undefined : "up"); if (f < b) it("icecream", [0.55, 1.3, 2.6], 0.8, 0.3); pop(b, "tag", [0, 2.8, 2.2], 1.05, "BOOM"); pop(fi, "fire", [0, 2.5, 2.0], 0.6); shake(b, 1.4); },
    (d) => { const { f, mid, it, pop } = d, p = at(1, "pain"), o = at(1, "own"); mid(0, 1.35); it("brain", [0, 1.5, 2.1], 1.5, Math.sin(f * 0.1) * 0.03); pop(at(1, "twist"), "q", [0.85, 2.6, 2.2], 0.6); pop(p, "cross", [0.0, 2.75, 2.3], 0.6); pop(o, "tag", [0, 0.55, 2.5], 0.7, "NO PAIN SENSORS"); },
    (d) => { const { f, S, mid, pop } = d, r = at(2, "roof"); mid(0, 1.35); if (f < r - 3) { me(d, 0, "puzzled", "point"); pop(at(2, "hurting"), "q", [0.7, 2.6, 2.2], 0.7); } else { S.room = "mouth"; pop(r, "tag", [0, 2.6, 2.2], 0.9, "ROOF OF MOUTH"); } },
    (d) => { const { f, S, mid, it, pop } = d, v = at(3, "vessels"); S.room = "mouth"; mid(0, 1.45); it("vessel", [0, 2.6, 2.0], 1.6 * ease((f - d.a) / 14)); pop(v, "tag", [0, 1.0, 2.4], 0.9, "BLOOD VESSELS"); },
    (d) => { const { f, S, mid, it, pop, puff, shake } = d, h = at(4, "hits"), s = at(4, "snowball"); S.room = "mouth"; mid(0, 1.45); it("vessel", [0, 2.6, 2.0], 1.6); const q = cl((f - h + 10) / 10); it("snowball", [lerp(-1.3, 0, q), lerp(0.8, 2.5, q), 2.3], f < h + 2 ? 0.8 : 0); puff([0, 2.6, 2.3], h + 1, 1.4); snow(d); pop(s, "tag", [0, 1.0, 2.4], 0.8, "SPLAT"); shake(h, 1.0); },
    (d) => { const { f, S, mid, it, pop, shake } = d, s = at(5, "squeeze"), h = at(5, "heat"); S.room = "mouth"; mid(0, 1.45); it("vessel", [0, 2.6, 2.0], 1.6, 0, f < s ? "" : "thin"); snow(d, 5); pop(at(5, "panic"), "bang", [0.9, 1.6, 2.3], 0.5); pop(h, "thermo", [-0.9, 1.3, 2.3], 0.7, "cold"); shake(s, 0.6); },
    (d) => { const { f, S, mid, it, pop, shake } = d, w = at(6, "wide"), t = at(6, "too"); S.room = "mouth"; mid(0, 1.45); const k = f < w ? "thin" : "wide"; it("vessel", [0, 2.6, 2.0], f < w ? 1.6 : 1.6 + Math.sin((f - w) * 0.6) * 0.06 * Math.exp(-(f - w) / 20), 0, k); pop(t, "tag", [0, 1.0, 2.4], 0.9, "TOO FAST"); shake(w, 1.0); },
    (d) => { const { f, mid, it, pop } = d, n = at(7, "nerve"), m = at(7, "message"); mid(0, 1.35); it("vessel", [0, 0.9, 2.1], 1.1, 0, "wide"); pop(n, "lightning", [-0.5, 2.1, 2.2], 0.75); pop(m, "mail", [0.4, 2.5, 2.2], 0.6); pop(m + 6, "brain", [0.9, 2.7, 2.0], 0.55); },
    (d) => { const { f, mid, it, pop } = d, b = at(8, "bad"); mid(0, 1.35); it("lightning", [-0.2, 1.4, 2.1], 1.2, Math.sin(f * 0.2) * 0.3); pop(b, "q", [0.6, 2.4, 2.2], 0.65); pop(b + 6, "q", [-0.6, 2.6, 2.2], 0.5); },
    (d) => { const { f, close, pop, shake } = d, fh = at(9, "forehead"), i = at(9, "isn't"); close(0, 1.35); me(d, 0, f < i ? "pained" : "annoyed", f < i ? "up" : "point"); pop(fh, "bang", [0, 2.45, 2.2], 0.6); pop(i, "sign", [0, 2.9, 2.0], 0.9, "WRONG ADDRESS"); shake(fh, 0.7); },
    (d) => { const { f, close, it, pop } = d, z = at(10, "freezing"); close(0, 1.35); me(d, 0, "pained", "up", "COLD"); snow(d); pop(z, "tag", [0, 2.85, 2.2], 1.0, "BRAIN FREEZE"); },
    (d) => { const { f, S, mid, it, pop } = d, s = at(11, "straw"), w = at(11, "watch"); S.room = "lab"; mid(0, 1.35); me(d, -0.6, f < w ? "neutral" : "pained", undefined, "YOU"); it("glass", [0.15, 1.0, 2.3], 0.7); me(d, 0.8, "determined", "point", "SCI"); pop(s, "tag", [0, 2.8, 2.2], 0.8, "ICE WATER"); },
    (d) => { const { f, S, mid, it, pop, shake } = d, o = at(12, "open"), h = at(12, "hit"); S.room = "lab"; mid(0, 1.35); it("brain", [-0.4, 1.5, 2.1], 1.3); it("vessel", [0.6, 1.4, 2.3], 0.8, 0, f < o ? "thin" : "wide"); pop(h, "tick", [0.7, 2.5, 2.2], 0.6); shake(o, 0.7); },
    (d) => { const { f, mid, it, pop } = d, t = at(13, "tongue"), r = at(13, "roof"); mid(0, 1.35); me(d, -0.5, f < t ? "thinking" : "relief", f < t ? undefined : "point"); pop(t, "thermo", [0.7, 1.5, 2.3], 0.7, "warm"); pop(r, "tick", [0.75, 2.6, 2.2], 0.6); },
    (d) => { const { f, close, it, pop, shake } = d, s = at(14, "slower"), w = at(14, "who's"); close(0, 1.35); me(d, 0, f < w ? "deadpan" : "chew"); if (f > w) it("icecream", [0.55, 1.3, 2.6], 0.85, 0.3); pop(s, "snail", [-0.7, 2.4, 2.2], 0.55); shake(w + 6, 0.4); },
  ];
});
export default { ...ep, world };
