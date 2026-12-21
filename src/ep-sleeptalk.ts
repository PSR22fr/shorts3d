// Why people talk in their sleep, v2 style: dorm breakfast, your bed at night, inside your brain, the lab; YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-sleeptalk.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[60, 64, 130], [110, 116, 200]], floor: [[110, 80, 70], [150, 110, 90]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const k = room("dorm"); st.flat(k, "sleeptalk_dorm", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.6, 0.08, 0.9, 2, 0.03), std("#c98a4a"), 0, 0.42, 0.7);
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#b97cf0"), 0.5, 0.92, 0.15);
  const r = room("brain"); st.flat(r, "sleeptalk_brain", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "dorm", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z + 1, expr as never));
  // breakfast: YOU sit at the table, your roommate stands and points
  const dorm = (d: D, you: string, mate: string, arm?: string) => { d.S.room = "dorm"; d.S.awake = 1; S0(d, "YOU", -0.5, 1.2, you); P(d, "A", 0.8, 1.2, mate, arm, 3); };
  // night: YOU asleep in bed
  const bed = (d: D, you = "sleepy") => { d.S.room = "bed"; d.S.awake = 0.2; S0(d, "YOU", 0, 1.15, you); };
  const say = (d: D, f0: number, t: string, x = 0.55, y = 1.95) => d.pop(f0, "bubble", [x, y, 1.7], 0.62, t);
  return [
    // 0: roommate's accusation, the 3 a.m. flashback, the pancakes
    (d) => { const { f, mid, close, insert, it, shake } = d, y = at(0, "yelled"), p = at(0, "pancakes"); if (f < y) { mid(0, 1.2); dorm(d, "sleepy", "annoyed", "point"); } else if (f < p + 6) { close(0, 1.1); bed(d, "shout_xd"); say(d, y, "NOT THE PANCAKES!"); shake(y, 0.6); } else { insert(0, 1.25, 1.6); it("sleeptalk_pancakes", [0, 1.25 + Math.sin(f * 0.3) * 0.03, 1.6], 0.85); d.pop(p + 8, "q", [0.7, 1.8, 1.7], 0.22); } },
    // 1: you remember nothing
    (d) => { const { f, close } = d, r = at(1, "rude"); close(-0.5, 1.15); dorm(d, f < r ? "puzzled" : "unamused", "smirk", "fold"); if (f < r) d.pop(at(1, "remember"), "q", [-0.05, 1.8, 1.7], 0.2); },
    // 2: tour starts in the lab
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "lab"; S.awake = 1; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: three stages light up one by one
    (d) => { const { f, S, insert, it } = d, s = [at(3, "light"), at(3, "deep"), at(3, "dream")]; S.room = "lab"; insert(0, 1.25, 1.6); const k = f < s[0] ? "" : f < s[1] ? "0" : f < s[2] ? "1" : "2"; it("sleeptalk_stages", [0, 1.25, 1.6], 0.95, 0, k); },
    // 4: asleep, then the brain locks your mouth
    (d) => { const { f, S, close, insert, it } = d, l = at(4, "lock"); if (f < l - 2) { close(0, 1.05); bed(d); d.pop(at(4, "brain"), "brain", [0.5, 1.8, 1.6], 0.3); } else { S.room = "brain"; S.awake = 0.3; insert(0, 1.25, 1.6); it("sleeptalk_lock", [0, 1.25, 1.6], 0.9); d.pop(l, "tick", [0.75, 1.75, 1.7], 0.2); } },
    // 5: switching stages, the lock slips
    (d) => { const { f, S, insert, it, shake } = d, sl = at(5, "slip"); S.room = "brain"; S.awake = 0.3; if (f < at(5, "lock")) { insert(0, 1.25, 1.6); it("sleeptalk_stages", [0, 1.25, 1.6], 0.95, 0, f < at(5, "next") ? "0" : "1"); } else { insert(0, 1.25, 1.6); it("sleeptalk_lock", [0, 1.25, 1.6], 0.9, f > sl ? Math.sin(f * 1.3) * 0.05 : 0, f > sl ? "open" : ""); shake(sl, 0.5); } },
    // 6: the talking part wakes up
    (d) => { const { f, S, insert, it } = d, w = at(6, "wakes"), t = at(6, "talks"); S.room = "brain"; S.awake = 0.3; insert(0, 1.25, 1.6); it("sleeptalk_parts", [0, 1.25, 1.6], 0.95, 0, f < w ? "off" : ""); if (f > t) d.pop(t, "noise", [-0.6, 1.8, 1.7], 0.25); },
    // 7: the memory part is still snoring
    (d) => { const { f, S, insert, it } = d, s = at(7, "snoring"); S.room = "brain"; S.awake = 0.3; insert(0.35, 1.25, 1.6); it("sleeptalk_parts", [0, 1.25, 1.6], 0.95); if (f > s) d.pop(s, "bubble", [0.6, 1.85, 1.7], 0.3, "zzz"); },
    // 8: you chat away, the recorder is off
    (d) => { const { f, close, insert, it } = d, r = at(8, "recorded"); if (f < r - 3) { close(0, 1.05); bed(d, "smile_closed"); say(d, at(8, "chat"), "BLAH BLAH"); } else { insert(0, 1.25, 1.6); d.S.room = "bed"; it("sleeptalk_tape", [0, 1.25, 1.6], 0.85); d.pop(r + 2, "cross", [0.6, 1.75, 1.7], 0.25); } },
    // 9: mumbles, and rude ones: the roommate is offended
    (d) => { const { f, S, close, mid } = d, r = at(9, "rude"); if (f < r) { close(0, 1.05); bed(d, "sleepy"); say(d, at(9, "mumbles"), "MMRBLGH"); } else { mid(0, 1.2); bed(d, "smug"); P(d, "A", -1.4, 1.5, "shock", "chest", 3); S.awake = 0.25; say(d, r, "@#%!", 0.3); } },
    // 10: the lab study: the top word was no
    (d) => { const { f, S, mid, close } = d, n = at(10, "no"); S.room = "lab"; S.awake = 1; if (f < n) { mid(0, 1.3); P(d, "SCI", 0, 1.0, "thinking", "point", 2); d.pop(at(10, "study"), "chart", [0.9, 2.0, 1.0], 0.4); } else { close(0, 1.15); P(d, "SCI", 0, 1.1, "laugh", "shrug", 2); d.pop(n, "bubble", [0.5, 2.1, 1.7], 0.6, "NO!"); } },
    // 11: two out of three people
    (d) => { const { f, S, insert, it } = d; S.room = "lab"; S.awake = 1; insert(0, 1.25, 1.6); it("sleeptalk_people", [0, 1.25, 1.6], 0.95); d.pop(at(11, "point"), "tick", [0.75, 1.8, 1.7], 0.2); },
    // 12: stress, short sleep, fever
    (d) => { const { f, close, insert, it } = d, fv = at(12, "fever"); if (f < at(12, "sleep")) { close(-0.5, 1.15); dorm(d, "worried", "neutral"); d.pop(at(12, "stress"), "bang", [-0.05, 1.8, 1.7], 0.2); } else if (f < fv) { close(-0.5, 1.15); dorm(d, "tired", "neutral"); d.pop(at(12, "little"), "clock", [-0.05, 1.8, 1.7], 0.25); } else { insert(0, 1.25, 1.6); it("thermo", [0, 1.25, 1.6], 0.8); d.pop(fv + 4, "fire", [0.6, 1.7, 1.7], 0.25); } },
    // 13: punchline: the pancakes stay a mystery
    (d) => { const { f, mid, close, insert, it } = d, p = at(13, "pancakes"), r = at(13, "recording"); if (f < p) { mid(0, 1.2); dorm(d, "sheepish", "annoyed", "point"); } else if (f < r - 2) { close(-0.5, 1.15); dorm(d, "awkward", "unamused", "fold"); it("sleeptalk_pancakes", [0.25, 1.45, 1.7], 0.3); } else { insert(0, 1.25, 1.6); it("sleeptalk_tape", [0, 1.25, 1.6], 0.85); d.pop(r + 2, "cross", [0.6, 1.75, 1.7], 0.25); } },
  ];
});
export default { ...ep, world };
