// Why people snore, v2 style: sleepover den, your bed, inside the throat, the lab; YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-snore.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[60, 64, 130], [110, 116, 200]], floor: [[110, 80, 70], [150, 110, 90]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const s = room("den"); st.flat(s, "snore_den", 0, 2.55, -2.4, 6.6); for (const x of [-1.6, 0, 1.6]) add(s, new RoundedBoxGeometry(1.3, 0.3, 0.8, 3, 0.1), std(["#6c8fe0", "#e8a856", "#3fb56b"][(x / 1.6 + 1) | 0]), x, 0.15, 0.6);
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.15);
  const t = room("throat"); st.flat(t, "snore_throat", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "den", 0.25, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z + 1, expr as never));
  const zz = (d: D, x: number, y = 1.8) => d.it("bubble", [x, y + Math.sin(d.f * 0.15) * 0.04, 1.6], 0.3, 0, "zzz");
  // sleepover: YOU asleep in the middle, your friend awake on the left
  const den = (d: D, you: string, friend: string, arm?: string) => { d.S.room = "den"; S0(d, "YOU", 0, 1.0, you); P(d, "A", -0.9, 1.1, friend, arm, 3); S0(d, "B", 1.6, 0.8, "sleepy"); };
  return [
    // 0: friend says you snore like a chainsaw; you deny it
    (d) => { const { f, close, mid, it, shake } = d, c = at(0, "chainsaw"), y = c + 30; if (f < c - 2) { mid(0, 1.2); den(d, "sleepy", "annoyed", "fold"); zz(d, 0.4); } else if (f < y - 2) { d.insert(0, 1.25, 1.6); it("snore_saw", [0, 1.25, 1.6], 0.9, Math.sin(f * 1.5) * 0.06); shake(c, 0.6); } else { close(0, 1.1); den(d, "skeptic", "annoyed", "point"); } },
    // 1: you can't hear yourself because you're asleep
    (d) => { const { f, S, close } = d, a = at(1, "asleep"); S.awake = 0; if (f < a) { close(0, 1.1); den(d, "smug", "unamused", "fold"); d.pop(at(1, "hear") , "q", [0.45, 1.75, 1.6], 0.2); } else { close(0, 1.05); den(d, "sleepy", "annoyed", "fold"); zz(d, 0.45); d.pop(a, "noise", [-0.4, 1.8, 1.6], 0.3); } },
    // 2: tour starts in the lab
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "lab"; S.awake = 1; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: awake, throat muscles hold the tube open
    (d) => { const { f, S, insert, it } = d, o = at(3, "open"); S.room = "throat"; S.awake = 1; insert(0, 1.25, 1.6); it("snore_tube", [0, 1.25, 1.6], 0.95, 0, ""); if (f > o) d.pop(o, "tick", [0.75, 1.75, 1.7], 0.22); },
    // 4: fall asleep, muscles relax, go floppy
    (d) => { const { f, S, close, insert, it } = d, fl = at(4, "floppy"); S.awake = 0.3; if (f < at(4, "relax")) { S.room = "bed"; close(0, 1.05); S0(d, "YOU", 0, 1.15, "sleepy"); zz(d, 0.45); } else { S.room = "throat"; insert(0, 1.25, 1.6); it("snore_tube", [0, 1.25, 1.6], 0.95, f > fl ? Math.sin(f * 0.6) * 0.04 : 0, f > fl ? "narrow" : ""); } },
    // 5: the air tube gets narrow
    (d) => { const { f, S, insert, it } = d, n = at(5, "narrow"); S.room = "throat"; insert(0, 1.25, 1.6); it("snore_tube", [0, 1.25, 1.6], 0.95, 0, f < n ? "" : "narrow"); if (f > n) d.pop(n, "bang", [0.75, 1.75, 1.7], 0.2); },
    // 6: air squeezes, the soft flap shakes
    (d) => { const { f, S, insert, it, shake } = d, sh = at(6, "shakes"); S.room = "throat"; insert(0, 1.25, 1.6); if (f < at(6, "soft")) { it("snore_tube", [0, 1.25, 1.6], 0.95, 0, "narrow"); for (let i = 0; i < 3; i++) d.puff([lerp(-0.2, 0.2, i / 2), 1.0 + i * 0.2, 1.7], at(6, "squeezes") + i * 4, 0.4); } else { it("snore_flap", [0, 1.25, 1.6], 0.95, f > sh ? Math.sin(f * 2.2) * 0.12 : 0, f > sh ? "shake" : ""); shake(sh, 0.4); } },
    // 7: that shaking is the snore, like a flag in the wind
    (d) => { const { f, S, close, insert, it } = d, fl = at(7, "flag"); if (f < fl - 2) { S.room = "bed"; S.awake = 0.2; close(0, 1.05); S0(d, "YOU", 0, 1.15, "sleepy"); d.pop(at(7, "snore"), "noise", [0.5, 1.8, 1.6], 0.35); } else { S.room = "lab"; insert(0, 1.25, 1.6); it("snore_flag", [0, 1.25, 1.6], 0.9, Math.sin(f * 0.8) * 0.06); d.puff([-0.8, 1.3, 1.7], fl, 0.6); } },
    // 8: sleeping on your back is worse
    (d) => { const { f, S, close, crane } = d, w = at(8, "worse"); S.room = "bed"; S.awake = 0.2; if (f < w) { crane(0); S0(d, "YOU", 0, 1.15, "dead"); } else { close(0, 1.05); S0(d, "YOU", 0, 1.15, "sleepy"); d.pop(w, "noise", [0.5, 1.8, 1.6], 0.4); d.pop(w + 4, "noise", [-0.5, 1.9, 1.6], 0.3); } },
    // 9: tongue slides back and blocks more space
    (d) => { const { f, S, insert, it, shake } = d, bl = at(9, "blocks"); S.room = "throat"; insert(0, 1.25, 1.6); it("snore_tube", [0, 1.25, 1.6], 0.95, 0, f < bl ? "narrow" : "blocked"); shake(bl, 0.5); if (f > bl) d.pop(bl, "cross", [0.75, 1.8, 1.7], 0.2); },
    // 10: stuffy nose from a cold
    (d) => { const { f, S, close, insert, it } = d, c = at(10, "cold"); S.room = "bed"; S.awake = 0.5; if (f < c) { insert(0, 1.25, 1.6); it("nose", [0, 1.25, 1.6], 0.85); d.pop(at(10, "stuffy"), "drop", [0.4, 1.0, 1.7], 0.2); } else { close(0, 1.05); S0(d, "YOU", 0, 1.15, "sad"); d.pop(c, "thermo", [0.5, 1.7, 1.6], 0.3); } },
    // 11: almost half of adults snore: the whole sleepover snores
    (d) => { const { f, S, crane, close } = d, al = at(11, "alone"); S.awake = 0.2; if (f < al) { S.room = "den"; crane(0); S0(d, "YOU", 0, 1.0, "sleepy"); S0(d, "A", -1.6, 0.8, "sleepy"); S0(d, "B", 1.6, 0.8, "sleepy"); for (let i = 0; i < 3; i++) d.pop(at(11, "half") + i * 5, "noise", [-1.6 + i * 1.6, 1.8, 1.2], 0.3); } else { S.room = "lab"; S.awake = 1; close(0, 1.15); P(d, "SCI", 0, 1.1, "smile", "shrug", 2); d.pop(al, "heart", [0.55, 1.9, 1.6], 0.2); } },
    // 12: sleep on your side, the noise drops
    (d) => { const { f, S, close, it } = d, dr = at(12, "drops"); S.room = "bed"; S.awake = 0.2; close(0, 1.05); S0(d, "YOU", 0, 1.15, f < dr ? "sleepy" : "relief"); if (f < dr) d.pop(at(12, "side"), "noise", [0.5, 1.8, 1.6], 0.3); else { zz(d, 0.45); d.pop(dr, "tick", [-0.5, 1.8, 1.6], 0.22); } },
    // 13: punchline: earplugs for your friend
    (d) => { const { f, S, close, insert, it } = d, e = at(13, "earplugs"); S.awake = 0.25; if (f < at(13, "buy")) { close(-0.45, 1.1); den(d, "sleepy", "furious", "point"); } else if (f < e + 8) { insert(0, 1.25, 1.6); it("snore_plugs", [0, 1.25, 1.6], 0.85); } else { close(-0.45, 1.1); den(d, "sleepy", "relief", "hug"); d.pop(e + 8, "star", [-1.1, 1.9, 1.6], 0.2); } },
  ];
});
export default { ...ep, world };
