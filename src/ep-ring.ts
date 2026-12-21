// Why your ears ring after a concert, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-ring.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const FANS = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const world = () => new Stage({ wall: [[60, 40, 110], [110, 80, 170]], floor: [[90, 70, 120], [140, 110, 170]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const c = room("concert"); st.flat(c, "ring_concert", 0, 2.55, -2.4, 6.6); add(c, new RoundedBoxGeometry(5.2, 0.3, 1.0, 2, 0.05), std("#2f3a4a"), 0, 0.15, -1.3);
  const k = room("car"); st.flat(k, "ring_car", 0, 2.55, -2.4, 6.6);
  const e = room("ear"); st.flat(e, "ring_ear", 0, 2.55, -2.4, 6.6);
  const r = room("home"); st.flat(r, "ring_room", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "concert", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const J = (d: D, kind: string, x: number, z: number, expr: string, seed = 1) => d.put(kind, [x, 0.03 + Math.abs(Math.sin(d.f * 0.35 + seed)) * 0.18, z], idle(d.f, seed, { expr: expr as never, arm: "up" }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // the crowd: 8 fans jumping around YOU (front centre)
  const crowd = (d: D, e = "joy") => { const X = [-2.1, -1.4, -0.7, 0.7, 1.4, 2.1, -1.0, 1.0]; FANS.forEach((k, i) => J(d, k, X[i], i > 5 ? 0.2 : 0.6, i % 2 ? e : "laugh", i + 2)); };
  const band = (d: D) => { P(d, "DJ", -0.9, -1.4, "cool", "up", 4); P(d, "P1", 0.9, -1.4, "yell", "fist", 5); };
  const hairs = (d: D, t: string, rz = 0) => (d.S.room = "ear", d.it)("ring_hairs", [0, 1.25, 1.6], 0.95, rz, t);
  return [
    // 0: the concert, then the ringing walk out
    (d) => { const { f, close, mid } = d, r = at(0, "ringing"), e = at(0, "ears"); if (f < e) { mid(0, 1.3); band(d); crowd(d); J(d, "YOU", 0, 1.2, "joy", 1); d.pop(at(0, "concert"), "note", [0.8, 2.2, 1.4], 0.3); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, f < r ? "dazed" : "pained", "chest"); d.pop(r, "bell", [0.55, 1.75, 1.6], 0.3, undefined, Math.sin(f * 1.5) * 0.4); d.shake(r, 0.4); } },
    // 1: quiet car ride; your head sounds like an old TV
    (d) => { const { f, S, close, insert, it } = d, t = at(1, "tv"); S.room = "car"; if (f < t - 3) { close(0, 1.0); S0(d, "YOU", -0.4, 1.1, "unamused"); S0(d, "A", 0.6, 1.1, "sleepy"); } else { insert(0, 1.25, 1.6); it("ring_tv", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.8) * 0.03); } },
    // 2: what is that noise? the scientist steps in
    (d) => { const { f, S, close, mid } = d, n = at(2, "noise"); if (f < n) { S.room = "car"; close(0, 1.0); S0(d, "YOU", -0.4, 1.1, "puzzled"); d.pop(at(2, "what"), "q", [0.1, 1.6, 1.6], 0.3); } else { S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "confused"); } },
    // 3: inside the ear: the snail-shell cochlea
    (d) => { const { f, S, mid, insert, it } = d, s = at(3, "snail"); S.room = "ear"; if (f < s - 3) { mid(0, 1.3); P(d, "SCI", 0.6, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "awe"); } else { insert(0, 1.25, 1.6); it("ring_cochlea", [0, 1.25 + Math.sin(f * 0.2) * 0.02, 1.6], 0.9); d.pop(at(3, "cochlea"), "tag", [0.62, 1.72, 1.7], 0.3); } },
    // 4: thousands of little hairs dance to sound
    (d) => { const { f, insert } = d, dn = at(4, "dance"); insert(0, 1.25, 1.6); hairs(d, f < dn ? "" : "dance", f < dn ? 0 : Math.sin(f * 0.5) * 0.06); if (f > dn) d.pop(dn, "note", [-0.6, 1.72, 1.7], 0.25); },
    // 5: each hair sends a signal to the brain
    (d) => { const { f, insert, it } = d, b = at(5, "brain"); insert(0, 1.25, 1.6); if (f < b - 2) { hairs(d, "dance", Math.sin(f * 0.5) * 0.06); d.pop(at(5, "signal"), "lightning", [0.6, 1.7, 1.7], 0.25); } else { it("brain", [0, 1.2, 1.6], 0.85, Math.sin(f * 0.3) * 0.04); for (let i = 0; i < 3; i++) d.pop(b + i * 4, "lightning", [-0.6 + i * 0.6, 1.72, 1.7], 0.2); } },
    // 6: a loud concert is a stampede over the hairs
    (d) => { const { f, insert, mid, it, shake } = d, s = at(6, "stampede"); if (f < s - 3) { mid(0, 1.3); band(d); crowd(d, "yell"); J(d, "YOU", 0, 1.2, "joy", 1); d.pop(at(6, "loud"), "noise", [0.7, 2.2, 1.4], 0.35); } else { insert(0, 1.25, 1.6); hairs(d, ""); it("ring_herd", [lerp(1.4, -1.4, (f - s) / 40), 1.3, 1.7], 0.75); shake(s, 0.8); } },
    // 7: the hairs get bent and stop sending
    (d) => { const { f, insert } = d, b = at(7, "bent"), st = at(7, "stop"); insert(0, 1.25, 1.6); hairs(d, f < b ? "" : "bent"); if (f > st) d.pop(st, "cross", [0.6, 1.7, 1.7], 0.25); },
    // 8: brain hears the silence and cranks the volume
    (d) => { const { f, insert, it } = d, v = at(8, "volume"); d.S.room = "ear"; insert(0, 1.25, 1.6); if (f < v - 3) { it("brain", [0, 1.2, 1.6], 0.85, 0); d.pop(at(8, "silence"), "q", [0.6, 1.7, 1.7], 0.25); } else { it("ring_knob", [0, 1.25, 1.6], 0.8, 0, f < v + 6 ? "low" : "max"); d.pop(v + 6, "bang", [0.6, 1.7, 1.7], 0.25); } },
    // 9: that made-up sound is the ringing: tinnitus
    (d) => { const { f, S, close, shake } = d, t = at(9, "tinnitus"); if (f < at(9, "doctors")) { S.room = "car"; close(0, 1.0); S0(d, "YOU", -0.4, 1.1, "pained"); d.pop(at(9, "ringing"), "bubble", [0.3, 1.75, 1.6], 0.35, "EEEEE"); shake(at(9, "ringing"), 0.4); } else { S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "smile", "point", 2); d.pop(t, "bubble", [0.45, 2.15, 1.7], 0.4, "TINNITUS"); } },
    // 10: next morning, it fades
    (d) => { const { f, S, close, mid } = d, m = at(10, "morning"); S.room = "home"; if (f < m) { mid(0, 1.2); P(d, "YOU", 0, 1.2, "sleepy", "up"); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "relief"); d.pop(m, "sun", [0.55, 1.75, 1.6], 0.3); } },
    // 11: but those hairs never grow back
    (d) => { const { f, S, insert, close } = d, nv = at(11, "never"), fo = at(11, "forever"); if (f < at(11, "lose")) { insert(0, 1.25, 1.6); hairs(d, "bent"); d.pop(nv, "cross", [0.6, 1.7, 1.7], 0.25); } else { S.room = "home"; close(0, 1.15); P(d, "YOU", 0, 1.2, f < fo ? "worried" : "terror", "chest"); d.pop(fo, "clock", [0.55, 1.75, 1.6], 0.3); d.shake(fo, 0.5); } },
    // 12: wear earplugs; the band still sounds great
    (d) => { const { f, insert, mid, it } = d, ep2 = at(12, "earplugs"), gr = at(12, "band"); if (f < ep2 + 4) { mid(0, 1.3); band(d); P(d, "YOU", 0, 1.2, "thinking", "point"); } else if (f < gr) { insert(0, 1.25, 1.6); it("ring_earplug", [0, 1.25, 1.6], 0.8, Math.sin(f * 0.3) * 0.05); } else { d.close(0, 1.15); J(d, "YOU", 0, 1.2, "cool", 1); d.pop(at(12, "great"), "star", [0.55, 1.75, 1.6], 0.25); } },
    // 13: and your ears keep dancing too
    (d) => { const { f, crane, insert } = d, dn = at(13, "dancing"); if (f < dn) { crane(0); band(d); crowd(d); J(d, "YOU", 0, 1.2, "joy", 1); } else { insert(0, 1.25, 1.6); hairs(d, "dance", Math.sin(f * 0.6) * 0.08); d.pop(dn + 4, "heart", [0.6, 1.72, 1.7], 0.25); } },
  ];
});
export default { ...ep, world };
