// Why scratching feels so good, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-itch.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const y = room("yard"); st.flat(y, "itch_yard", 0, 2.55, -2.4, 6.6);
  const i = room("inside"); st.flat(i, "itch_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  const c = room("class"); st.flat(c, "classwall", 0, 2.55, -2.4, 6.6);
  st.open = { yard: ["#ff9f7a", "#7fbf6a"] };
});
const ep = direct(data, "yard", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const crowd = (d: D, e = "neutral") => { P(d, "A", -1.7, 0.4, e, undefined, 3); P(d, "B", 1.7, 0.4, e, undefined, 4); P(d, "RED", -2.3, -0.2, "smile", undefined, 5); P(d, "T", 2.3, -0.2, "smile", undefined, 2); };
  const kids = (d: D, e = "neutral") => { const K = ["A", "B", "GRN", "RED", "T", "DJ"]; const X = [-2.1, -1.4, -0.7, 0.7, 1.4, 2.1]; K.forEach((k, i) => P(d, k, X[i], 0.3, e, undefined, i + 1)); };
  return [
    // 0: mosquito bites you in the yard; one spot takes over
    (d) => { const { f, mid, insert, it, shake } = d, b = at(0, "bites"), sp = at(0, "spot"); if (f < b) { mid(0, 1.2); crowd(d, "smile"); P(d, "YOU", 0, 1.2, "smile"); it("mosquito", [lerp(1.4, 0.2, ease((f - d.a) / 20)), 1.9 + Math.sin(f * 0.8) * 0.05, 1.5], 0.3); } else if (f < sp) { mid(0, 1.2); crowd(d, "neutral"); P(d, "YOU", 0, 1.2, "shock"); it("mosquito", [0.6, 2.1 + Math.sin(f * 0.8) * 0.05, 1.5], 0.3); } else { insert(0, 1.25, 1.6); it("itch_bite", [0, 1.25, 1.6], 0.9); d.pop(sp, "bang", [0.55, 1.75, 1.7], 0.25); } shake(b, 0.4); },
    // 1: you scratch, bliss, then worse
    (d) => { const { f, close, insert, it } = d, am = at(1, "amazing"), mo = at(1, "more"); if (f < am) { close(0, 1.15); P(d, "YOU", 0 + Math.sin(f * 2) * 0.02, 1.2, "determined", "reach"); } else if (f < mo - 3) { close(0, 1.15); P(d, "YOU", 0, 1.2, "joy", "reach"); d.pop(am, "star", [0.55, 1.65, 1.6], 0.25); } else { insert(0, 1.25, 1.6); it("itch_bite", [0, 1.25, 1.6], 0.9, 0, "big"); d.pop(mo, "q", [0.6, 1.75, 1.7], 0.25); } },
    // 2: inside the skin, the scientist
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "annoyed", "reach"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: itch is a doorbell
    (d) => { const { f, insert, it, shake } = d, db = at(3, "doorbell"); insert(0, 1.25, 1.6); if (f < db) { it("itch_bite", [0, 1.25, 1.6], 0.85); d.pop(at(3, "warning"), "sign", [0.6, 1.75, 1.7], 0.25); } else { it("itch_doorbell", [0, 1.25, 1.6], 0.85, Math.sin(f * 1.5) * 0.04); d.pop(db + 3, "note", [0.62, 1.75, 1.7], 0.25); } shake(db, 0.3); },
    // 4: nerves carry it up the spine to the brain
    (d) => { const { f, insert, it } = d, sp = at(4, "spine"), br = at(4, "brain"); insert(0, 1.25, 1.6); if (f < br) { it("itch_spine", [0, 1.25, 1.6], 0.9, 0, f > sp ? "go" : ""); } else { it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.3) * 0.04); d.pop(br, "bell", [0.6, 1.72, 1.7], 0.28); } },
    // 5: scratching = a little pain
    (d) => { const { f, close, insert, it } = d, pn = at(5, "pain"); if (f < pn - 2) { close(0, 1.15); P(d, "YOU", Math.sin(f * 2.2) * 0.025, 1.2, "determined", "reach"); } else { insert(0, 1.25, 1.6); it("itch_bite", [0, 1.25, 1.6], 0.85, 0, "big"); d.pop(pn, "lightning", [0.6, 1.75, 1.7], 0.28); } },
    // 6: pain is louder, itch gets blocked
    (d) => { const { f, S, mid, insert, it, shake } = d, bl = at(6, "blocked"); if (f < at(6, "moment")) { insert(0, 1.25, 1.6); it("itch_loud", [0, 1.25, 1.6], 0.9); } else { S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0.4, 0.4, "smug", "point", 2); P(d, "YOU", -0.9, 1.2, f < bl ? "puzzled" : "relief"); if (f > bl) d.pop(bl, "cross", [-0.9, 2.3, 1.3], 0.3); } shake(bl, 0.5); },
    // 7: reward areas light up
    (d) => { const { f, insert, close, it } = d, lt = at(7, "light"), gd = at(7, "good"); if (f < gd - 3) { insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.85, 0, f > lt ? "hot" : ""); if (f > lt) { d.pop(lt, "star", [0.6, 1.75, 1.7], 0.25); d.pop(lt + 4, "star", [-0.6, 1.75, 1.7], 0.22); } } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "delighted", "reach"); d.pop(gd, "heart", [0.55, 1.65, 1.6], 0.22); } },
    // 8: but here's the trap
    (d) => { const { f, S, close } = d; S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "sly", "point", 2); d.pop(at(8, "trap"), "lock", [0.6, 2.2, 1.5], 0.3); },
    // 9: brain releases serotonin
    (d) => { const { f, insert, it } = d, s = at(9, "serotonin"); insert(0, 1.25, 1.6); if (f < at(9, "releases")) { it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.2) * 0.03); d.pop(at(9, "calm"), "lightning", [0.6, 1.72, 1.7], 0.25); } else { it("itch_sero", [0, 1.25 + Math.sin(f * 0.6) * 0.03, 1.6], 0.85); if (f > s) d.puff([0, 1.7, 1.6], s, 0.5); } },
    // 10: serotonin turns the itch back up
    (d) => { const { f, insert, it, shake } = d, up = at(10, "up"); insert(0, 1.25, 1.6); if (f < up) { it("itch_sero", [-0.32, 1.25, 1.6], 0.45); it("itch_bite", [0.3, 1.25, 1.6], 0.45); } else { it("itch_bite", [0, 1.25, 1.6], 0.9, Math.sin(f * 1.3) * 0.05, "big"); it("bell", [0.6, 1.72, 1.7], 0.3, Math.sin(f * 1.4) * 0.4); } shake(up, 0.5); },
    // 11: scratch -> itch -> scratch: you scratch like mad in class
    (d) => { const { f, S, mid, close } = d, ag = at(11, "again"); S.room = "class"; if (f < ag) { mid(0, 1.2); kids(d, "puzzled"); P(d, "YOU", Math.sin(f * 2.4) * 0.03, 1.2, "overwhelmed", "reach"); } else { close(0, 1.15); P(d, "YOU", Math.sin(f * 2.8) * 0.035, 1.2, "vexed", "reach"); d.pop(ag, "q", [0.55, 1.75, 1.6], 0.25); } },
    // 12: the cycle, then something cold
    (d) => { const { f, S, insert, close, it } = d, cd = at(12, "cold"); if (f < at(12, "doctors")) { insert(0, 1.25, 1.6); it("itch_loop", [0, 1.25, 1.6], 0.9, (f - d.a) * 0.06); } else if (f < cd) { S.room = "lab"; d.mid(0, 1.3); P(d, "SCI", 0.4, 0.4, "smile", "point", 2); P(d, "YOU", -0.9, 1.2, "puzzled", "reach"); } else { S.room = "lab"; close(-0.3, 1.15); P(d, "YOU", -0.3, 1.2, "relief"); it("itch_ice", [0.35, 1.3, 1.5], 0.4); } },
    // 13: your brain is pranking you
    (d) => { const { f, S, crane, insert, it } = d, pr = at(13, "pranking"); S.room = "yard"; if (f < at(13, "remember")) { crane(0); crowd(d, "laugh"); P(d, "YOU", Math.sin(f * 2.4) * 0.03, 1.2, "overwhelmed", "reach"); } else if (f < pr) { d.close(0, 1.15); P(d, "YOU", 0, 1.2, "unamused"); } else { insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.5) * 0.08); d.pop(pr + 2, "bubble", [0.55, 1.75, 1.7], 0.35, "GOTCHA"); } },
  ];
});
export default { ...ep, world };
