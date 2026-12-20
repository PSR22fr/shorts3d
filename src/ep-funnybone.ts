// The funny bone, v2 style: you whack your elbow in the kitchen, the doctor explains the ulnar nerve, the pun lands flat.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-funnybone.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[120, 170, 200], [170, 210, 230]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#cfe6f0" }, (room, st) => {
  const k = room("kitchen"); st.flat(k, "funnybone_kitchen", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.6, 0.95, 0.8, 4, 0.04), std("#c98a4a"), -1.3, 0.48, 0.2);
  const c = room("clinic"); st.flat(c, "funnybone_clinic", 0, 2.55, -2.4, 6.6); add(c, new RoundedBoxGeometry(1.6, 0.8, 0.8, 4, 0.05), std("#fff3dc"), 1.4, 0.4, -0.2);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "kitchen", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const S0 = (d: D, kind: string, x: number, z: number, expr: string) => d.put(kind, g(x, z), sit(d.f, x * 3 + z, expr as never));
  const doc = (d: D, expr: string, arm?: string) => P(d, "SCI", -0.7, 0.5, expr, arm, 2);
  return [
    // 0: kitchen, you swing round and clip the counter: lightning down the arm
    (d) => { const { f, mid, insert, it, shake } = d, e = at(0, "elbow"), l = at(0, "lightning"); if (f < l - 2) { mid(0, 1.2); P(d, "YOU", f < e ? 0.4 : -0.1, 0.9, f < e ? "smile" : "shock"); } else { insert(0, 1.3, 1.6); it("funnybone_arm", [0, 1.3, 1.6], 1.0, 0, "zap"); it("lightning", [0.1, 1.9, 1.7], 0.35, 0.3); } shake(e, 0.8); },
    // 1: "funny"? close on your pained face, then you glare at the camera
    (d) => { const { f, close } = d, c = at(1, "clearly"); close(0, 1.4); P(d, "YOU", 0, 0.9, f < c ? "pained" : "unamused", "chest"); },
    // 2: clinic: not a bone, a nerve
    (d) => { const { f, S, mid, insert, it } = d, n = at(2, "nerve"); S.room = "clinic"; if (f < n - 3) { mid(0, 1.2); doc(d, "smug", "point"); S0(d, "YOU", 0.7, 0.9, "puzzled"); } else { insert(0, 1.3, 1.6); it("funnybone_arm", [0, 1.3, 1.6], 1.0); it("cross", [0.5, 1.75, 1.7], 0.3); } },
    // 3: the ulnar nerve: neck to fingers
    (d) => { const { f, insert, it } = d, u = at(3, "ulnar"), nk = at(3, "neck"), fi = at(3, "fingers"); insert(0, 1.3, 1.6); it("funnybone_arm", [0, 1.3, 1.6], 1.0); if (f > u) it("tag", [0, 0.75, 1.7], 0.5, 0, "ULNAR"); if (f > nk) { const q = ease((f - nk) / Math.max(10, fi - nk)); it("star", [lerp(-0.42, 0.42, q), 1.5 - Math.sin(q * Math.PI) * 0.28, 1.7], 0.18); }; },
    // 4: most nerves hide deep, behind muscle and fat: lab, a crowd of nerve-buddies hiding
    (d) => { const { f, S, crane, close } = d, dp = at(4, "deep"); S.room = "lab"; if (f < dp) { crane(0); for (const [i, x] of [-1.6, -0.5, 0.5, 1.6].entries()) P(d, ["T", "B", "GRN", "RED"][i], x, 0.2 + (i % 2) * 0.6, "smug", "fold", i); P(d, "YOU", 0, 1.4, "thinking"); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, "thinking"); P(d, "SCI", 0.9, 0.5, "smile", "point", 2); } },
    // 5: at the elbow: tiny groove, almost no padding
    (d) => { const { f, insert, it } = d, gr = at(5, "groove"), p = at(5, "padding"); insert(0, 1.3, 1.6); it("funnybone_elbow", [0, 1.3, 1.6], 1.0); if (f > gr) it("tag", [0, 0.6, 1.7], 0.45, 0, f < p ? "GROOVE" : "NO PADDING"); },
    // 6: skin, nerve, bone: like a cable with no cover
    (d) => { const { f, insert, it, pop } = d, c = at(6, "cable"); insert(0, 1.3, 1.6); if (f < c - 2) { it("funnybone_elbow", [0, 1.3, 1.6], 1.0); } else it("funnybone_cable", [0, 1.3, 1.6], 1.0); },
    // 7: when you hit it: the counter squashes the nerve
    (d) => { const { f, S, mid, insert, it, shake } = d, s = at(7, "squash"); if (f < s - 2) { S.room = "kitchen"; mid(0, 1.2); P(d, "YOU", -0.4, 0.9, "nervous"); } else { insert(0, 1.3, 1.6); it("funnybone_elbow", [0, 1.3, 1.6], 1.0, 0, "squash"); } shake(s, 0.7); },
    // 8: the nerve panics: zap all the way to the pinky
    (d) => { const { f, insert, close, it, shake } = d, z = at(8, "zap"), p = at(8, "pinky"); if (f < z) { close(0, 1.4); P(d, "YOU", 0, 0.9, "alarmed", "up"); } else if (f < p) { insert(0, 1.3, 1.6); it("funnybone_arm", [0, 1.3, 1.6], 1.0, 0, "zap"); } else { insert(0, 1.3, 1.6); it("funnybone_hand", [0, 1.3, 1.6], 0.9, 0, "tingle"); } shake(z, 0.6); },
    // 9: last two fingers tingle: that's the nerve's turf
    (d) => { const { f, insert, close, it } = d, t = at(9, "turf"); if (f < t - 4) { insert(0, 1.3, 1.6); it("funnybone_hand", [0, 1.3, 1.6], 0.9, Math.sin(f * 0.8) * 0.03, "tingle"); } else { close(0, 1.4); P(d, "YOU", 0, 0.9, "awe"); } },
    // 10: and the name? doctor leans in, plotting
    (d) => { const { f, S, mid, close } = d, p = at(10, "pun"); S.room = "clinic"; if (f < p - 4) { mid(0, 1.2); doc(d, "plotting"); S0(d, "YOU", 0.7, 0.9, "suspicious"); } else { close(-0.7, 1.4); doc(d, "slygrin", "point"); } },
    // 11: humerus. humorous. bone insert, then a sign
    (d) => { const { f, insert, close, it } = d, h2 = at(11, "humerus", 1), hm = at(11, "humorous"); if (f < hm - 2) { insert(0, 1.3, 1.6); it("funnybone_bone", [0, 1.35, 1.6], 0.9); if (f > h2) it("tag", [0, 0.7, 1.7], 0.5, 0, "HUMERUS"); } else { close(-0.7, 1.4); doc(d, "laugh", "up"); } },
    // 12: doctors are hilarious: three doctors crack up together
    (d) => { const { f, S, mid } = d; S.room = "clinic"; mid(0, 1.2); P(d, "SCI", -1.2, 0.6, "laugh_xd", "up", 2); P(d, "SCI", 0, 0.3, "laugh", "hips", 3); P(d, "SCI", 1.2, 0.6, "laugh_xd", "chest", 4); },
    // 13: you, not laughing, holding your elbow
    (d) => { const { f, close, it } = d, e = at(13, "elbow"); close(0, 1.4); P(d, "YOU", 0, 0.9, f < e ? "deadpan" : "unimpressed", "chest"); if (f > e) it("lightning", [0.45, 1.3, 1.6], 0.25, 0.4 + Math.sin(f) * 0.1); },
  ];
});
export default { ...ep, world };
