// Why nerves give you butterflies, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-butterflies.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const b = room("back"); st.flat(b, "butterflies_back", 0, 2.55, -2.4, 6.6);
  const s = room("stage"); st.flat(s, "butterflies_stage", 0, 2.55, -2.4, 6.6); add(s, new RoundedBoxGeometry(5.6, 0.3, 1.6, 2, 0.05), std("#c98a4a"), 0, 0.15, -0.8);
  const j = room("jungle"); st.flat(j, "butterflies_jungle", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "back", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // audience: front row of sitting kids and parents, facing the stage (and us)
  const crowd = (d: D, e = "neutral") => { const K = ["W", "T", "A", "B", "GRN", "RED", "DJ"]; K.forEach((k, i) => S0(d, k, -2.1 + i * 0.7, 1.5, e)); };
  return [
    // 0: backstage, peeking at the crowd; your stomach doing flips
    (d) => { const { f, S, mid, close, insert, it } = d, st = at(0, "stage"), sm = at(0, "stomach"); if (f < st + 6) { mid(0, 1.2); P(d, "YOU", 0, 1.0, "nervous"); P(d, "ORA", -1.2, 0.4, "smile", "point", 3); P(d, "TEACH", 1.3, 0.3, "smile", undefined, 4); } else if (f < sm) { S.room = "stage"; d.crane(0); crowd(d, "smile"); } else { insert(0, 1.25, 1.6); it("stomach", [0, 1.25, 1.6], 0.9, (f - sm) * 0.35); } },
    // 1: butterflies flutter in, then blink out of existence
    (d) => { const { f, insert, close, it } = d, ex = at(1, "except"), sd = at(1, "sadly"); if (f < sd - 2) { insert(0, 1.25, 1.6); it("stomach", [0, 1.25, 1.6], 0.9); if (f < ex + 8) for (let i = 0; i < 3; i++) it("butterflies_fly", [-0.5 + i * 0.5 + Math.sin(f * 0.2 + i) * 0.1, 1.4 + Math.sin(f * 0.4 + i * 2) * 0.15, 1.75], 0.22, Math.sin(f * 0.8 + i) * 0.3); else d.puff([0, 1.45, 1.75], ex + 8, 0.7); } else { close(0, 1.0); P(d, "YOU", 0, 1.0, "sad"); } },
    // 2: what's really happening: the scientist at the board
    (d) => { const { f, S, mid, close } = d, r = at(2, "really"); S.room = "lab"; if (f < r) { mid(0, 1.3); P(d, "SCI", 0.5, 0.6, "smile", "point", 2); P(d, "YOU", -0.7, 1.2, "nervous"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: brain slams the panic button
    (d) => { const { f, insert, it, shake } = d, p = at(3, "panic"); insert(0, 1.25, 1.6); it("brain", [-0.25, 1.4, 1.6], 0.7, 0, f > p ? "hot" : ""); it("button", [0.5, 1.0, 1.7], 0.45, 0, f > p ? "down" : ""); if (f > p) { d.pop(p, "bang", [0.55, 1.65, 1.7], 0.3); } shake(p, 0.7); },
    // 4: fight... or run away
    (d) => { const { f, S, mid, close } = d, fi = at(4, "fight"), r = at(4, "run"); S.room = "jungle"; if (f < r) { close(0, 1.0); P(d, "YOU", 0, 1.2, f < fi ? "alarmed" : "determined", f < fi ? undefined : "fist"); } else { mid(0, 1.2); const x = lerp(0, 2.4, cl((f - r) / 25)); P(d, "YOU", x, 1.2, "terror", "up"); d.puff([x - 0.4, 0.3, 1.2], r + 2, 0.6); } },
    // 5: blood floods to arms and legs
    (d) => { const { f, insert, it } = d, ar = at(5, "arms"), lg = at(5, "legs"); insert(0, 1.25, 1.6); it("hand", [-0.45, 1.35, 1.6], 0.55, 0.2); it("leg", [0.45, 1.25, 1.6], 0.6); for (let i = 0; i < 4; i++) { const q = ((f - d.a) * 0.035 + i / 4) % 1; it("drop", [i % 2 ? lerp(0, 0.45, q) : lerp(0, -0.45, q), 1.9 - q * 0.4, 1.75], 0.12 * Math.sin(q * Math.PI)); } if (f > ar) d.pop(ar, "tick", [-0.45, 1.85, 1.7], 0.18); if (f > lg) d.pop(lg, "tick", [0.45, 1.85, 1.7], 0.18); },
    // 6: and away from the stomach
    (d) => { const { f, insert, it } = d, s = at(6, "stomach"); insert(0, 1.25, 1.6); it("stomach", [0, 1.25, 1.6], 0.9, 0, f > s ? "empty" : ""); for (let i = 0; i < 3; i++) { const q = cl((f - s + i * 6) / 20); if (f > s) it("drop", [lerp(0, -0.9 + i * 0.9, q), lerp(1.25, 2.0, q), 1.75], 0.12 * (1 - q)); } },
    // 7: digestion? cancelled. there might be a tiger.
    (d) => { const { f, S, insert, close, it, shake } = d, t = at(7, "tiger"), m = at(7, "might"); if (f < m) { insert(0, 1.25, 1.6); it("sandwich", [0, 1.25, 1.6], 0.75); d.pop(at(7, "important"), "cross", [0, 1.25, 1.65], 0.6); } else { S.room = "jungle"; close(0, 1.0); P(d, "YOU", -0.3, 1.2, f < t ? "suspicious" : "terror"); d.pop(t, "butterflies_tiger", [0.55, 1.5, 1.0], 0.6); shake(t, 0.6); } },
    // 8: the stomach squeezes: that's the flutter
    (d) => { const { f, insert, it } = d, sq = at(8, "squeeze"), fl = at(8, "flutter"); insert(0, 1.25, 1.6); const k = f > sq ? 1 + Math.sin(f * 0.9) * 0.08 : 1; it("stomach", [0, 1.25, 1.6], 0.9 * k, Math.sin(f * 0.9) * (f > sq ? 0.05 : 0)); if (f > fl) it("butterflies_fly", [0.6 + Math.sin(f * 0.3) * 0.1, 1.75, 1.75], 0.22 * ease((f - fl) / 8), Math.sin(f * 0.8) * 0.3); },
    // 9: the gut is packed with nerves, millions
    (d) => { const { f, insert, it } = d, m = at(9, "millions"); insert(0, 1.25, 1.6); it(f < at(9, "nerves") ? "stomach" : "butterflies_nerves", [0, 1.25, 1.6], 0.9); if (f > m) for (let i = 0; i < 5; i++) d.pop(m + i * 3, "lightning", [-0.7 + i * 0.35, 1.85, 1.7], 0.14); },
    // 10: some call it your second brain
    (d) => { const { f, insert, it, close } = d, sb = at(10, "second"); if (f < sb) { close(0, 1.0); P(d, "YOU", 0, 1.0, "puzzled"); } else { insert(0, 1.25, 1.6); it("butterflies_nerves", [0, 1.15, 1.6], 0.8); d.pop(at(10, "brain"), "brain", [0, 1.7, 1.7], 0.3); } },
    // 11: on a direct line with your actual brain
    (d) => { const { f, insert, it } = d, li = at(11, "line"); insert(0, 1.3, 1.6); it("brain", [0, 1.85, 1.6], 0.4); it("stomach", [0, 0.8, 1.6], 0.4); if (f > li) it("butterflies_wire", [0, 1.32, 1.55], 0.65 * ease((f - li) / 8)); },
    // 12: when one panics, the other feels it
    (d) => { const { f, insert, close, it, shake } = d, p = at(12, "panics"), fe = at(12, "feels"); if (f < fe) { insert(0, 1.3, 1.6); it("brain", [0, 1.85, 1.6], 0.4, Math.sin(f * 1.2) * 0.1, "hot"); it("butterflies_wire", [0, 1.32, 1.55], 0.65); it("stomach", [0, 0.8, 1.6], 0.4); d.pop(p, "bang", [0.45, 1.95, 1.7], 0.18); } else { close(0, 1.0); P(d, "YOU", 0, 1.0, "pained", "hug"); shake(fe, 0.5); } },
    // 13: deep breath. no tiger. just a school play... where you're the tiger.
    (d) => { const { f, S, close, it } = d, br = at(13, "breath"), no = at(13, "there"), pl = at(13, "play"); if (f < no) { close(0, 1.0); P(d, "YOU", 0, 1.0, "relief"); if (f > br) it("breath", [0.4, 1.4, 1.5], 0.35 * ease((f - br) / 8), Math.PI); } else if (f < at(13, "just")) { S.room = "jungle"; d.mid(0, 1.2); P(d, "YOU", 0, 1.2, "cool"); } else { S.room = "stage"; d.crane(0); P(d, "YOU", 0, -0.6, "smug", "up"); it("butterflies_tiger", [0, 2.25, -0.55], 0.3); P(d, "ORA", -1.3, -0.6, "smile", undefined, 3); P(d, "GRN", 1.3, -0.6, "smile", undefined, 4); crowd(d, f > pl ? "laugh" : "smile"); } },
  ];
});
export default { ...ep, world };
