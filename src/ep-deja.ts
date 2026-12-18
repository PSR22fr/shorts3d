// Why deja vu happens. A librarian shouts "I know this one!" and the checker finds no book. Ends where it started.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-deja.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[90, 70, 150], [150, 120, 210]], floor: [[110, 90, 160], [160, 140, 210]], disc: "#e8dcff", night: "#160f33", day: "#b9a8ea" }, (room) => {
  const h = room("hall"); for (const x of [-2.3, 2.3]) add(h, new RoundedBoxGeometry(1.0, 3.2, 0.3, 3, 0.05), std("#7b4527"), x, 1.6, -1.8); add(h, new RoundedBoxGeometry(3.6, 0.35, 0.3, 3, 0.05), std("#7b4527"), 0, 3.4, -1.8);
  add(h, new THREE.SphereGeometry(0.35, 16, 12), std("#ffd23d", 0.4), 0, 4.3, -1.4);
  const l = room("library"); const cols = ["#e8352b", "#4a6fd0", "#3fb56b", "#ffd23d", "#c46ab0"];
  for (const x of [-2.1, 2.1]) { add(l, new RoundedBoxGeometry(1.4, 3.6, 0.7, 3, 0.05), std("#7b4527"), x, 1.8, -1.6); for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) add(l, new RoundedBoxGeometry(0.2, 0.6, 0.4, 2, 0.03), std(cols[(i + r) % 5]), x - 0.5 + i * 0.25, 0.55 + r * 0.85, -1.3); }
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU") => d.put(kind, g(x, 2.1), idle(d.f, kind.length, { expr: expr as never, arm: arm as never }));
  const enter = (d: D, l: number) => { const { f, S, mid, pop } = d, s = at(l, "suddenly"), b = at(l, "before"); S.room = "hall"; mid(0, 1.35); const q = ease((f - d.a) / 24); d.put("YOU", g(lerp(-1.4, 0, q), 2.1), idle(f, 1, { expr: (f < s ? "neutral" : f < b ? "suspicious" : "awe") as never, mode: q < 1 ? "stroll" : "stand", phase: f * 0.2 })); pop(b, "q", [0.7, 2.6, 2.2], 0.65); };
  return [
    (d) => { const { f, pop } = d; enter(d, 0); pop(at(0, "haven't"), "cross", [-0.7, 2.6, 2.2], 0.5); },
    (d) => { const { f, mid, pop } = d, s = at(1, "seen"); mid(0, 1.35); me(d, -0.5, "cool"); pop(at(1, "deja"), "sign", [0.3, 2.85, 2.1], 0.95, "DÉJÀ VU"); pop(s, "eye", [0.75, 1.4, 2.3], 0.5); },
    (d) => { const { f, S, mid, pop } = d, t = at(2, "three"), c = at(2, "creepy"); mid(0, 1.35); S.alarm = f > c ? 0.2 : 0; for (let i = 0; i < 3; i++) me(d, -1.1 + i * 1.1, i < 2 ? (f < c ? "awe" : "fear") : "unbothered", undefined, ["A", "YOU", "B"][i]); pop(t, "tag", [0, 2.85, 2.2], 0.75, "2 IN 3"); },
    (d) => { const { f, mid, it, pop } = d, gl = at(3, "glitch"), h = at(3, "homework"); mid(0, 1.35); if (f < h - 10) { it("robot", [0, 1.3, 2.1], 1.2, Math.sin(f * 2) * (f > gl ? 0.08 : 0)); pop(gl, "cross", [0.75, 2.5, 2.2], 0.6); } else { it("brain", [-0.4, 1.4, 2.1], 1.2); pop(h - 6, "paper", [0.7, 1.4, 2.3], 0.6); pop(h, "tick", [0.7, 2.4, 2.2], 0.5); } },
    (d) => { const { f, S, mid, pop } = d, l = at(4, "library"); mid(0, 1.35); if (f > l - 3) S.room = "library"; pop(at(4, "memory"), "brain", [0, 2.7, 2.2], 0.5); pop(l, "book", [0.0, 1.1, 2.4], 0.5); },
    (d) => { const { f, S, mid, pop } = d, o = at(5, "ooh"), k = at(5, "know"); S.room = "library"; mid(0, 1.35); me(d, -0.3, f < o ? "thinking" : "delighted", f < o ? undefined : "up", "TEACH"); pop(o, "bubble", [0.5, 2.7, 2.2], 0.7, "I KNOW THIS!"); },
    (d) => { const { f, S, mid, pop } = d, c = at(6, "checks"), b = at(6, "book"); S.room = "library"; mid(0, 1.35); me(d, -0.7, "smile", undefined, "TEACH"); me(d, 0.6, f < b ? "thinking" : "smile", f < b ? undefined : "up", "SCI"); pop(c, "tick", [0.6, 2.75, 2.1], 0.45); pop(b, "book", [1.05, 1.4, 2.3], 0.55, "red"); },
    (d) => { const { f, S, mid, pop, shake } = d, e = at(7, "early"), n = at(7, "no"); S.room = "library"; mid(0, 1.35); me(d, -0.7, f < n ? "delighted" : "awkward", f < n ? "up" : undefined, "TEACH"); me(d, 0.6, f < n ? "thinking" : "shock", undefined, "SCI"); pop(e, "bubble", [-0.6, 2.75, 2.1], 0.55, "THIS ONE!"); pop(n, "cross", [0.7, 2.4, 2.3], 0.5); shake(n, 0.5); },
    (d) => { const { f, mid, pop } = d, fe = at(8, "feel"), fi = at(8, "find"); mid(0, 1.35); me(d, 0, f < fi ? "suspicious" : "confused", f < fi ? undefined : "up"); pop(fe, "tick", [-0.7, 2.5, 2.2], 0.45); pop(fi, "q", [0.7, 2.5, 2.2], 0.55); },
    (d) => { const { f, mid, it, pop } = d, l = at(9, "lab"), w = at(9, "words"); mid(0, 1.35); me(d, -0.7, "determined", "point", "SCI"); me(d, 0.6, f < w ? "neutral" : "awe", undefined, "YOU"); pop(w, "paper", [0.0, 2.6, 2.2], 0.55); pop(w + 4, "sign", [0.1, 0.55, 2.5], 0.6, "BED REST AWAKE"); },
    (d) => { const { f, mid, it, pop } = d, li = at(10, "lit"), m = at(10, "memory"), c = at(10, "checkers"); mid(0, 1.35); it("brain", [0, 1.4, 2.1], 1.5, 0, f > li && f < c ? "" : f >= c ? "hot" : ""); pop(m, "cross", [-0.8, 2.4, 2.3], 0.45); pop(c, "tag", [0.2, 2.85, 2.2], 0.75, "THE CHECKERS"); },
    (d) => { const { f, mid, pop } = d, w = at(11, "working"), mi = at(11, "mistake"); mid(0, 1.35); me(d, -0.5, f < w ? "thinking" : "cool", f < w ? undefined : "point", "SCI"); pop(at(11, "might"), "tag", [0.55, 2.85, 2.1], 0.6, "MIGHT"); pop(mi, "tick", [0.7, 1.5, 2.3], 0.55); },
    (d) => { const { f, mid, pop } = d, y = at(12, "young"), t = at(12, "tired"); mid(0, 1.35); me(d, -0.55, f < t ? "joy" : "sleepy", undefined, "YOU"); pop(y, "star", [0.65, 2.5, 2.2], 0.45); pop(t, "bubble", [0.65, 2.6, 2.2], 0.55, "zzz"); },
    (d) => { const { f, mid, pop } = d, p = at(13, "panic"), dc = at(13, "double"); mid(0, 1.35); me(d, 0, f < dc ? "relief" : "smile"); pop(p, "cross", [-0.7, 2.4, 2.2], 0.45); pop(dc, "tick", [0.6, 2.5, 2.2], 0.45); pop(dc + 4, "tick", [0.9, 2.3, 2.2], 0.45); },
    (d) => enter(d, 14),
  ];
});
export default { ...ep, world };
