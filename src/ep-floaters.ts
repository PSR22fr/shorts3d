// Eye floaters, v2 style: painted sets (sky, white wall, clinic), 2-3 cuts per line, eyeball inserts, YOU as the lead.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-floaters.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[90, 160, 230], [140, 200, 255]], floor: [[110, 170, 90], [150, 205, 120]], disc: "#cfe8b0", night: "#1c1d4a", day: "#b9e0ff" }, (room, st) => {
  const s = room("sky"); st.flat(s, "floaters_sky", 0, 2.55, -2.4, 6.6); add(s, new RoundedBoxGeometry(2.4, 0.12, 0.6, 2, 0.04), std("#b86b3a"), 0, 0.6, 0.8);
  const w = room("wall"); st.flat(w, "floaters_wall", 0, 2.55, -2.4, 6.6);
  const c = room("clinic"); st.flat(c, "floaters_clinic", 0, 2.55, -2.4, 6.6); add(c, new RoundedBoxGeometry(1.6, 0.5, 0.8, 3, 0.08), std("#5b8fb0"), 1.0, 0.25, 0.3);
  st.open = { sky: ["#8fd0ff", "#86c46a"] };
});
const CROWD = ["A", "B", "GRN", "RED", "T", "DJ", "W", "ORA"];
const ep = direct(data, "sky", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // squiggles drifting in front of the lens; dx shifts them (they "swim away")
  const sq = (d: D, cx: number, cy: number, dx = 0, z = 3.2) => { for (let i = 0; i < 3; i++) d.it("floaters_squig", [cx - 0.5 + i * 0.5 + dx + Math.sin(d.f * 0.03 + i) * 0.15, cy + 0.3 - i * 0.25 + Math.cos(d.f * 0.025 + i * 2) * 0.1, z], 0.3, Math.sin(d.f * 0.02 + i) * 0.5); };
  return [
    // 0: lying on the grass, squiggles drift by
    (d) => { const { f, S, mid, close } = d, q = at(0, "squiggles"); S.room = "sky"; if (f < q) { mid(0, 1.2); d.put("YOU", g(0, 0.8), sit(f, 1, "content" as never)); } else { close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, "puzzled" as never)); sq(d, 0, 1.4); } },
    // 1: you chase them with your eyes, they slide off; rude
    (d) => { const { f, S, close } = d, r = at(1, "rude"); S.room = "sky"; close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, (f < r ? "suspicious" : "annoyed") as never)); sq(d, 0, 1.4, lerp(0, 1.4, cl((f - d.a) / 40)) + (f > r ? 1 : 0)); },
    // 2: named, then the reveal: they are inside the eyeball
    (d) => { const { f, insert, close, S, it, shake } = d, n = at(2, "inside"); S.room = "sky"; if (f < n) { close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, "thinking" as never)); sq(d, 0, 1.4); } else { insert(0, 1.3, 1.8); it("floaters_eye", [0, 1.3, 1.8], 1.1, 0, "squig"); } shake(n, 0.4); },
    // 3: the eye is jelly, like a water balloon of jello
    (d) => { const { f, insert, it, pop } = d, b = at(3, "balloon"); insert(0, 1.3, 1.8); if (f < b) it("floaters_eye", [0, 1.3, 1.8], 1.1, 0, ""); else { it("floaters_eye", [-0.45, 1.3, 1.8], 0.7); pop(b, "floaters_balloon", [0.45, 1.3 + Math.sin(f * 0.3) * 0.03, 1.85], 0.7); } },
    // 4: neat threads
    (d) => { const { f, insert, it } = d; insert(0, 1.3, 1.8); it("floaters_threads", [0, 1.3, 1.8], 1.1); it("hand", [0.55, 0.85, 1.85], 0.4, 0.3); },
    // 5: growing up: kid YOU then grown, threads clump
    (d) => { const { f, S, mid, insert, it } = d, c = at(5, "clump"); S.room = "sky"; if (f < c) { mid(0, 1.3); P(d, "YOU", -0.5, 1.2, "smile"); P(d, "T", 0.6, 1.2, "bored", undefined, 2); } else { insert(0, 1.3, 1.8); it("floaters_threads", [0, 1.3, 1.8], 1.1, 0, "clump"); } },
    // 6: clumps float in the jelly
    (d) => { const { f, insert, it } = d; insert(0, 1.3, 1.8); it("floaters_eye", [0, 1.3, 1.8], 1.1, Math.sin(f * 0.05) * 0.08, "clumps"); },
    // 7: light comes in, shadows on the back wall of the eye
    (d) => { const { f, insert, it, pop } = d, l = at(7, "light"), s = at(7, "shadows"); insert(0, 1.3, 1.8); it("floaters_eye", [0, 1.3, 1.8], 1.1, 0, f < l ? "clumps" : "light"); pop(l, "sun", [0.7, 1.75, 1.85], 0.3); if (f > s) pop(s, "floaters_retina", [-0.6, 0.85, 1.9], 0.35); },
    // 8: not the clumps, their shadows: retina insert, then YOU in awe
    (d) => { const { f, S, insert, close, it } = d, s = at(8, "shadows"); if (f < s) { insert(0, 1.3, 1.8); it("floaters_retina", [0, 1.3, 1.8], 1.1); } else { S.room = "sky"; close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, "awe" as never)); sq(d, 0, 1.4); } },
    // 9: best on blue sky, or a white wall
    (d) => { const { f, S, close, mid } = d, w = at(9, "white"); if (f < w) { S.room = "sky"; close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, "smug" as never)); sq(d, 0, 1.4); } else { S.room = "wall"; mid(0, 1.3); P(d, "YOU", 0, 1.0, "deadpan"); sq(d, 0, 1.6, 0, 2.6); } },
    // 10: eye moves, jelly sloshes, floaters lag behind
    (d) => { const { f, S, close, insert, it } = d, s = at(10, "sloshes"); if (f < s) { S.room = "wall"; close(0, 1.25); P(d, "YOU", 0, 1.2, "puzzled"); sq(d, 0, 1.5, Math.sin(f * 0.12) * 0.5); } else { insert(0, 1.3, 1.8); it("floaters_eye", [0, 1.3, 1.8], 1.1, Math.sin((f - s) * 0.2) * 0.25, "clumps"); } },
    // 11: almost everyone: a crowd in the park all squinting up; harmless
    (d) => { const { f, S, crane, mid } = d, h = at(11, "harmless"); S.room = "sky"; if (f < h) { crane(0); CROWD.forEach((k, i) => P(d, k, -2.1 + (i % 4) * 1.4, i < 4 ? -0.2 : 1.0, "puzzled", i % 3 ? undefined : "point", i)); P(d, "YOU", 0, 1.6, "puzzled"); } else { mid(0, 1.3); P(d, "A", -0.9, 1.0, "smile", undefined, 3); P(d, "YOU", 0, 1.2, "relief"); P(d, "B", 0.9, 1.0, "unbothered", undefined, 4); } },
    // 12: loads + flashes = doctor today
    (d) => { const { f, S, close, mid, it, shake } = d, fl = at(12, "flashes"), dr = at(12, "doctor"); if (f < dr) { S.room = "sky"; close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, (f < fl ? "worried" : "alarmed") as never)); for (let i = 0; i < 3; i++) sq(d, -0.3 + i * 0.3, 1.2 + i * 0.25, 0, 3.0 + i * 0.1); if (f > fl && (f - fl) % 12 < 5) it("floaters_flash", [0.8, 1.6, 2.6], 0.4); shake(fl, 0.4); } else { S.room = "clinic"; mid(0, 1.3); P(d, "SCI", 0.8, 1.0, "stern", "point", 2); P(d, "YOU", -0.6, 1.1, "nervous"); } },
    // 13: punchline: lie back and watch the free screensaver
    (d) => { const { f, S, close, crane } = d, s = at(13, "screensaver"); S.room = "sky"; if (f < s) { crane(0); d.put("YOU", g(0, 0.8), sit(f, 1, "smug_content" as never)); } else { close(0, 1.25); d.put("YOU", g(0, 0.8), sit(f, 1, "delighted" as never)); const k = (f - s) * 0.04; for (let i = 0; i < 3; i++) d.it("floaters_squig", [Math.sin(k * 1.3 + i * 2) * 0.8, 1.35 + Math.cos(k * 1.7 + i) * 0.4, 3.2], 0.28, k + i); } },
  ];
});
export default { ...ep, world };
