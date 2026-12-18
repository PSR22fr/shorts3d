// Why yawns spread. A sleepy bedroom, a hot brain, and a dog who might love you.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-yawn.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[120, 100, 170], [170, 150, 210]], disc: "#d9d2ff", night: "#1c1d4a", day: "#b9b4f0" }, (room) => {
  const b = room("bed"); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.2, 4, 0.12), std("#7b4527"), 0, 0.3, 0.2); add(b, new RoundedBoxGeometry(3.3, 0.35, 2.1, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.2); add(b, new RoundedBoxGeometry(1.0, 0.3, 0.6, 4, 0.14), std("#ffd23d"), -1.0, 0.95, -0.4); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.9, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.35);
  const p = room("park"); for (const x of [-2.4, 2.5]) { add(p, new THREE.CylinderGeometry(0.15, 0.2, 2, 10), std("#7b4527"), x, 1, -1.5); add(p, new THREE.SphereGeometry(0.9, 18, 12), std("#5fb85a", 0.9), x, 2.3, -1.5); }
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const yawnF = (f: number, f0: number) => f >= f0 && f < f0 + 34; // an open-mouth stretch
  const me = (d: D, x: number, yf: number, expr: string, arm?: string, kind = "YOU") => d.put(kind, g(x, 2.1), idle(d.f, kind.length, { expr: (yawnF(d.f, yf) ? "shock" : expr) as never, arm: (yawnF(d.f, yf) ? "up" : arm) as never, talk: 0 }));
  return [
    (d) => { const { f, close, pop, shake } = d, y = at(0, "already"); close(0, 1.35); me(d, 0, y, "sleepy"); pop(at(0, "sorry"), "tag", [0, 2.8, 2.2], 1.0, "SORRY"); shake(y, 0.4); },
    (d) => { const { f, mid, it, pop } = d, s = at(1, "spread"), r = at(1, "reading"); mid(0, 1.35); for (let i = 0; i < 3; i++) me(d, -1.1 + i * 1.1, s + i * 8, "sleepy", undefined, ["A", "YOU", "B"][i]); if (f > r) it("book", [0, 2.6, 2.4], 0.7 * ease((f - r) / 8), Math.sin(f * 0.1) * 0.1, "YAWN"); },
    (d) => { const { mid, pop } = d; mid(0, 1.35); me(d, 0, -99, "puzzled", "point"); pop(at(2, "why"), "q", [0.7, 2.6, 2.2], 0.8); },
    (d) => { const { f, mid, it, pop, shake } = d, c = at(3, "computer"), h = at(3, "hot"); mid(0, 1.35); it("brain", [0, 1.6, 2.1], 1.6, Math.sin(f * 0.2) * 0.03, f < h ? "" : "hot"); pop(c, "robot", [0.95, 1.0, 2.3], 0.7); if (f > h) { pop(h, "fire", [-0.7, 2.5, 2.3], 0.6); pop(h + 4, "fire", [0.7, 2.6, 2.3], 0.5); } shake(h, 0.6); },
    (d) => { const { f, mid, it, pop } = d, c = at(4, "cool"), b = at(4, "blood"); mid(0, 1.35); me(d, -0.5, at(4, "big"), "sleepy"); if (f > c) it("breath", [0.65, 1.7 + Math.sin(f * 0.2) * 0.05, 2.3], 0.8 * ease((f - c) / 10)); pop(b, "heart", [0.75, 2.6, 2.2], 0.6); pop(b + 6, "brain", [0.1, 2.85, 2.1], 0.55); },
    (d) => { const { f, mid, it, pop } = d, o = at(5, "opening"), y = at(5, "face"); mid(0, 1.35); it("window", [0.75, 1.5, 2.0], 1.2, 0, f < o + 6 ? "" : "open"); me(d, -0.6, y - 4, "smile"); pop(y, "tag", [0, 2.85, 2.2], 1.0, "IN YOUR FACE"); },
    (d) => { const { f, S, mid, it, pop } = d, c = at(6, "cooler"); S.room = "park"; mid(0, 1.35); me(d, -0.5, c + 2, "thinking", undefined, "SCI"); pop(at(6, "air"), "thermo", [0.7, 1.6, 2.3], 0.9, "cold"); pop(c + 6, "tick", [0.7, 2.7, 2.3], 0.5); it("chart", [0.1, 2.5, 1.8], 0); },
    (d) => { const { mid, pop } = d; mid(0, 1.35); me(d, -0.55, at(7, "catch"), "neutral"); me(d, 0.55, at(7, "else") + 4, "suspicious", undefined, "B"); pop(at(7, "catch"), "q", [0, 2.75, 2.2], 0.75); },
    (d) => { const { mid } = d, s = at(8, "smiles"), fr = at(8, "frowns"), y = at(8, "yawns"); mid(0, 1.35); const e = d.f < fr ? "smile" : d.f < y ? "annoyed" : "sleepy"; me(d, -0.6, y, e); me(d, 0.6, y + 6, e, undefined, "A"); if (d.f < s) d.it("brain", [0, 2.7, 2.2], 0.5); },
    (d) => { const { f, mid, pop, shake } = d, w = at(9, "weird"), l = at(9, "love"); mid(0, 1.35); me(d, 0, -99, f < l ? "plotting" : "delighted", f < l ? undefined : "up"); pop(l, "heart", [0.75, 2.4, 2.3], 0.7); shake(w, 0.3); },
    (d) => { const { f, mid, pop } = d, a = at(10, "family"), b = at(10, "friends"), c = at(10, "strangers"); mid(0, 1.35); me(d, -1.1, a + 4, "sleepy", undefined, "W"); if (f > b - 2) me(d, 0, b + 4, "sleepy", undefined, "A"); if (f > c - 2) me(d, 1.1, -99, "deadpan", undefined, "B"); pop(a, "tag", [-1.1, 2.7, 2.1], 0.6, "1"); pop(b, "tag", [0, 2.7, 2.1], 0.6, "2"); pop(c, "tag", [1.1, 2.7, 2.1], 0.6, "3"); },
    (d) => { const { f, S, mid, it, pop } = d, o = at(11, "owners"); S.room = "park"; mid(0, 1.35); me(d, -0.6, at(11, "dogs") + 4, "sleepy"); it("dog", [0.6, 0.8, 2.3], 1.2, f > o ? Math.sin(f * 0.4) * 0.05 : 0); pop(o, "bubble", [0.6, 2.4, 2.2], 0.7, "YAWN"); },
    (d) => { const { f, S, close, it, pop } = d, l = at(12, "love"); S.room = "park"; close(0, 1.2); it("dog", [0, 1.1, 2.3], 1.5, Math.sin(f * 0.15) * 0.04); pop(l, "heart", [0.55, 2.2, 2.4], 0.6); pop(l + 5, "heart", [-0.55, 2.35, 2.4], 0.45); },
    (d) => { const { f, S, close, it, pop, shake } = d, b = at(13, "boring"); S.room = "park"; close(0, 1.2); it("dog", [0, 1.1, 2.3], 1.5, f > b ? -0.2 : 0); pop(b, "bubble", [0.4, 2.3, 2.4], 0.75, "zzz"); shake(b, 0.5); },
    (d) => { const { f, S, close, pop } = d, t = at(14, "twice"), w = at(14, "welcome"); S.room = "bed"; close(0, 1.35); me(d, 0, t + 6, f < w ? "suspicious" : "smug", f < w ? undefined : "point"); pop(t, "tag", [0, 2.8, 2.2], 0.9, "x2"); },
  ];
});
export default { ...ep, world };
