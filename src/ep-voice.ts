// Why your recorded voice sounds weird (v2 style): party living room, podcast studio, lab; YOU hears yourself on a friend's video.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-voice.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[150, 100, 180], [200, 150, 220]], floor: [[150, 110, 80], [200, 160, 120]], disc: "#e8d2b0", night: "#2a1d4a", day: "#d9b4f0" }, (room, st) => {
  const p = room("party"); st.flat(p, "voice_party", 0, 2.55, -2.4, 6.6); add(p, new RoundedBoxGeometry(3.6, 0.45, 1.0, 4, 0.12), std("#e8352b"), 0, 0.3, -0.5); add(p, new RoundedBoxGeometry(3.6, 0.8, 0.3, 4, 0.12), std("#c02a22"), 0, 0.7, -1.0);
  const s = room("studio"); st.flat(s, "voice_studio", 0, 2.55, -2.4, 6.6); add(s, new RoundedBoxGeometry(2.6, 0.08, 1.0, 2, 0.03), std("#7b4527"), 0, 0.9, 0.9); for (const x of [-1.1, 1.1]) add(s, new RoundedBoxGeometry(0.1, 0.9, 0.8, 2, 0.03), std("#5a3a2a"), x, 0.45, 0.9);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "party", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  // the friends on the sofa
  const sofa = (d: D, e = "laugh", e2 = e) => { S0(d, "A", -1.3, -0.3, e); S0(d, "DJ", -0.4, -0.3, e2); S0(d, "GRN", 0.5, -0.3, e); S0(d, "W", 1.4, -0.3, e2); };
  const crowd = (d: D, e = "smile") => { const K = ["T", "RED", "B", "ORA", "COLD", "WET"]; K.forEach((k, i) => P(d, k, -2.2 + (i % 3) * 2.2 + (i > 2 ? 1.1 : 0), i > 2 ? 0.2 : 1.0, e, undefined, i + 2)); };
  return [
    // 0: friends replay your video; insert on the phone; who is that?
    (d) => { const { f, mid, insert, close, it } = d, v = at(0, "video"), w = at(0, "who"); if (f < v + 6) { mid(0, 1.2); sofa(d, "grin"); P(d, "YOU", 0.2, 1.3, "smile"); } else if (f < w) { insert(0, 1.3, 1.8); it("phone", [0, 1.3, 1.8], 0.9); it("voice_wave", [0, 1.35, 1.85], 0.45, 0, "high"); } else { close(0.2, 1.2); P(d, "YOU", 0.2, 1.3, "shock"); } },
    // 1: do I really sound like that? the sofa nods
    (d) => { const { f, close, mid, shake } = d, y = at(1, "yes"); if (f < y - 4) { close(0.2, 1.2); P(d, "YOU", 0.2, 1.3, "pained", "up"); } else { mid(0, 1.1); sofa(d, "laugh", "smirk"); P(d, "YOU", 0.2, 1.3, "dead"); } shake(y, 0.5); },
    // 2: two ways into your ears: insert on an ear, two arrows
    (d) => { const { f, insert, it, pop } = d, t = at(2, "two"); insert(0, 1.3, 1.6); it("voice_ear", [0, 1.3, 1.6], 0.9); pop(t, "tag", [-0.55, 1.75, 1.7], 0.35, "1"); pop(t + 8, "tag", [0.55, 1.75, 1.7], 0.35, "2"); },
    // 3: through the air: you talk, the wave travels to a friend
    (d) => { const { f, mid, it } = d, a = at(3, "air"); mid(0, 1.2); P(d, "YOU", -1.0, 1.2, "grin", "point"); P(d, "GRN", 1.0, 1.2, "smile", undefined, 3); if (f > a - 6) it("voice_wave", [lerp(-0.5, 0.5, cl((f - a + 6) / 20)), 1.6, 1.3], 0.5); },
    // 4: through your own skull: close on you, then the skull buzzes
    (d) => { const { f, close, insert, it, shake } = d, s = at(4, "skull"), sh = at(4, "shakes"); if (f < s - 2) { close(0, 1.15); P(d, "YOU", 0, 1.4, "thinking"); } else { insert(0, 1.3, 1.6); it("voice_skull", [Math.sin(f * 1.3) * (f > sh ? 0.03 : 0), 1.3, 1.6], 0.95); } shake(sh, 0.4); },
    // 5: bone loves the deep sounds: big slow wave
    (d) => { const { f, insert, it } = d, dp = at(5, "deep"); insert(0, 1.3, 1.6); it("voice_skull", [0, 1.3, 1.5], f < dp ? 0.9 : 0.6); if (f >= dp) it("voice_wave", [0, 1.3, 1.7], 0.9 * ease((f - dp) / 8)); },
    // 6: in your head you're a radio star: studio, mic, smug
    (d) => { const { f, S, mid, close, it } = d, r = at(6, "richer"); S.room = "studio"; if (f < r - 4) { mid(0, 1.3); P(d, "YOU", 0, 0.5, "smug"); it("mic", [0.35, 1.2, 1.1], 0.45); } else { close(0, 1.25); P(d, "YOU", 0, 0.5, "smug", "up"); it("mic", [0.35, 1.2, 1.1], 0.45); it("voice_wave", [0, 2.35, 1.2], 0.5); } },
    // 7: the recording only hears the air part
    (d) => { const { f, insert, it } = d, a = at(7, "air"); insert(0, 1.3, 1.8); it("phone", [0.3, 1.3, 1.8], 0.8); it("voice_wave", [lerp(-0.8, 0, cl(f / 30)), 1.35, 1.9], 0.4, 0, "high"); if (f > a) it("voice_skull", [-0.5, 1.05, 1.7], 0.35); if (f > a) it("cross", [-0.5, 1.05, 1.75], 0.4); },
    // 8: no bones, no bass, just squeak
    (d) => { const { f, close, insert, it, shake } = d, sq = at(8, "squeaky"); if (f < sq - 2) { insert(0, 1.3, 1.8); it("voice_wave", [0, 1.3, 1.8], 0.8, 0, f < at(8, "bass") ? "" : "high"); } else { close(0.2, 1.2); P(d, "YOU", 0.2, 1.3, "crosseyed"); it("voice_wave", [0.2, 2.25, 1.6], 0.4, 0, "high"); } shake(sq, 0.4); },
    // 9: everyone at the party has heard this voice forever: crane over the crowd
    (d) => { const { f, crane } = d; crane(0); crowd(d, "neutral"); sofa(d, "smile"); P(d, "YOU", 0, 1.6, "awkward"); },
    // 10: your brain hates it: brain, then a mismatch cross
    (d) => { const { f, insert, it, pop } = d, h = at(10, "hates"), m = at(10, "match"); insert(0, 1.3, 1.6); it("brain", [0, 1.3, 1.6], 0.85, Math.sin(f * 0.4) * (f > h ? 0.05 : 0), f > h ? "hot" : ""); pop(m, "voice_wave", [-0.5, 1.8, 1.7], 0.35); pop(m + 4, "voice_wave", [0.5, 1.8, 1.7], 0.35, "high"); },
    // 11: the lab: strangers rate your voice better than you do
    (d) => { const { f, S, mid, close, it, pop } = d, st = at(11, "strangers"); S.room = "lab"; if (f < st - 4) { mid(0, 1.3); P(d, "SCI", 0, 0.2, "thinking", "point", 2); P(d, "YOU", -1.1, 1.3, "disgust"); it("phones", [-1.1, 2.3, 1.3], 0.4); it("chart", [1.4, 1.6, 0.6], 0.7); } else { close(0, 1.2); P(d, "YOU", -0.6, 1.4, "unamused"); P(d, "T", 0.6, 1.4, "smile", "up", 4); pop(st, "star", [0.6, 2.4, 1.6], 0.3); } },
    // 12: relax: back at the party, everyone fine
    (d) => { const { f, mid } = d; mid(0, 1.2); sofa(d, "smile"); P(d, "YOU", 0, 1.3, "relief"); },
    // 13: they just didn't tell you: friends plot, you stare
    (d) => { const { f, close, mid } = d, t = at(13, "tell"); if (f < t - 6) { mid(0, 1.1); sofa(d, "smirk", "plotting"); P(d, "YOU", 0, 1.3, "smile"); } else { close(0, 1.2); P(d, "YOU", 0, 1.3, "unamused"); } },
  ];
});
export default { ...ep, world };
