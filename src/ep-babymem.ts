// Why you can't remember being a baby, v2 style: nursery, the park, inside the brain, the lab; YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-babymem.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[90, 120, 180], [150, 190, 240]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const n = room("nursery"); st.flat(n, "babymem_nursery", 0, 2.55, -2.4, 6.6); add(n, new RoundedBoxGeometry(2.4, 0.06, 1.6, 2, 0.03), std("#ffb8d0"), 0, 0.03, 0.9);
  const p = room("park"); st.flat(p, "babymem_park", 0, 2.55, -2.4, 6.6);
  const b = room("brain"); st.flat(b, "babymem_brain", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "nursery", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  const baby = (d: D, x: number, hop = 0) => d.it("baby", [x, 1.15 + Math.abs(Math.sin(d.f * 0.25)) * hop, 1.6], 0.85);
  const SCI = (d: D, f0: number) => { const { f, S, mid, close } = d; S.room = "lab"; if (f < f0) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } };
  return [
    // 0: try to remember: YOU think hard, the baby photo is blank
    (d) => { const { f, close, insert, it } = d, b = at(0, "baby"); d.S.room = "nursery"; if (f < b) { close(0, 1.15); P(d, "YOU", 0, 1.2, "thinking", "chest"); d.pop(at(0, "remember"), "brain", [0.55, 1.85, 1.6], 0.25); } else { insert(0, 1.25, 1.6); it("babymem_photo", [0, 1.25, 1.6], 0.9); } },
    // 1: nothing; the whole park can't remember either
    (d) => { const { f, S, close, crane } = d, e = at(1, "same"); if (f < e) { S.room = "nursery"; close(0, 1.15); P(d, "YOU", 0, 1.2, "puzzled", "shrug"); d.pop(at(1, "nothing"), "q", [0.5, 1.85, 1.6], 0.22); } else { S.room = "park"; crane(0); const K = ["A", "B", "GRN", "RED", "DJ"], X = [-2.0, -1.0, 1.0, 2.0, 0.5]; K.forEach((k, i) => P(d, k, X[i], i === 4 ? 0.2 : 0.8, "puzzled", "shrug", i + 2)); P(d, "YOU", 0, 1.3, "relief"); } },
    // 2: tour starts in the lab
    (d) => SCI(d, at(2, "going")),
    // 3: baby amnesia
    (d) => { const { f, S, close } = d, a = at(3, "amnesia"); S.room = "lab"; close(0.3, 1.15); P(d, "SCI", 0.3, 1.1, f < a ? "thinking" : "smug", "point", 2); d.pop(a, "sign", [-0.2, 2.0, 1.7], 0.7, "BABY AMNESIA"); },
    // 4: first memory at age three or four
    (d) => { const { f, S, insert, it } = d, fo = at(4, "four"); S.room = "nursery"; insert(0, 1.25, 1.6); it("babymem_cake", [0, 1.25, 1.6], 0.9, 0, f < fo ? "3" : "4"); },
    // 5: babies learn tons: faces, words, walking
    (d) => { const { f, S, mid } = d, w = at(5, "walk"); S.room = "nursery"; d.close(0, 1.15); baby(d, f < w ? 0 : lerp(-0.4, 0.4, ease((f - w) / 20)), f < w ? 0 : 0.12); d.pop(at(5, "faces"), "face", [-0.6, 1.85, 1.7], 0.35); d.pop(at(5, "words"), "bubble", [0.55, 1.9, 1.7], 0.5, "MAMA"); },
    // 6: learning works, saving doesn't
    (d) => { const { f, S, close } = d, n = at(6, "doesn't"); S.room = "nursery"; close(0, 1.15); P(d, "YOU", 0, 1.2, f < n ? "smile" : "awkward", f < n ? "up" : "shrug"); d.pop(at(6, "fine"), "tick", [-0.5, 1.8, 1.6], 0.2); d.pop(n, "cross", [0.5, 1.8, 1.6], 0.22); },
    // 7: the hippocampus is still under construction
    (d) => { const { f, S, insert, it } = d, h = at(7, "hippocampus"); S.room = "brain"; insert(0, 1.25, 1.6); it("babymem_hippo", [0, 1.25 + Math.sin(f * 0.2) * 0.02, 1.6], 0.95); d.pop(h, "tag", [0, 1.85, 1.7], 0.3, "MEMORY MAKER"); },
    // 8: new brain cells pop up super fast
    (d) => { const { f, S, insert, it } = d, fa = at(8, "fast"); S.room = "brain"; insert(0, 1.25, 1.6); it("babymem_cells", [0, 1.25, 1.6], lerp(0.6, 0.95, ease((f - d.a) / 20))); if (f > fa) for (let i = 0; i < 3; i++) d.puff([-0.6 + i * 0.6, 1.3, 1.7], fa + i * 4, 0.4); },
    // 9: the new growth scrambles old memories
    (d) => { const { f, S, insert, it, shake } = d, s = at(9, "scramble"); S.room = "brain"; insert(0, 1.25, 1.6); if (f < s) it("babymem_photo", [0, 1.25, 1.6], 0.8); else { it("babymem_files", [0, 1.25, 1.6], 0.95, Math.sin(f * 0.8) * 0.08); d.pop(s, "bang", [0.7, 1.75, 1.7], 0.2); } shake(s, 0.6); },
    // 10: no words to file things under
    (d) => { const { f, S, mid, insert, it } = d, fi = at(10, "file"); S.room = "nursery"; if (f < fi) { d.close(0, 1.15); baby(d, 0); d.pop(at(10, "words"), "bubble", [0.5, 1.85, 1.7], 0.5, "???"); } else { insert(0, 1.25, 1.6); it("babymem_files", [0, 1.25, 1.6], 0.9); } },
    // 11: babies do make memories, but can't find them
    (d) => { const { f, S, mid, close } = d, fi = at(11, "find"); S.room = "lab"; if (f < fi) { mid(0, 1.3); P(d, "SCI", 0, 1.0, "smile", "point", 2); d.pop(at(11, "studies"), "chart", [0.9, 2.0, 1.0], 0.4); } else { close(0, 1.15); P(d, "SCI", 0, 1.1, "awkward", "shrug", 2); d.pop(fi, "q", [0.55, 1.9, 1.6], 0.22); } },
    // 12: files with no names in a giant pile
    (d) => { const { f, S, insert, it } = d, p = at(12, "pile"); S.room = "brain"; insert(0, 1.25, 1.6); it("babymem_files", [0, 1.25, 1.6], f < p ? 0.8 : 1.05); d.pop(p, "q", [0.7, 1.8, 1.7], 0.2); },
    // 13: punchline: the sand
    (d) => { const { f, S, mid, close, insert, it } = d, s = at(13, "sand"), l = at(13, "lucky"); S.room = "park"; if (f < s + 4) { close(0, 1.15); baby(d, 0, 0.05); } else if (f < l) { insert(0, 1.25, 1.6); it("babymem_sand", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.3) * 0.05); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, f < at(13, "gone") ? "smug" : "relief", "hips"); d.pop(at(13, "forever"), "star", [0.5, 1.8, 1.6], 0.2); } },
  ];
});
export default { ...ep, world };
