// Why your belly button gets lint, v2 style: painted sets, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-lint.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 1.6, 0.3, -0.6); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 1.6, 0.7, -0.6);
  const y = room("belly"); st.flat(y, "lint_belly", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "bed", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  return [
    // 0: shirt off, you look down: fluff in the belly button. Again.
    (d) => { const { f, mid, close, insert, it } = d, s = at(0, "shirt"), fl = at(0, "fluff"), ag = at(0, "again"); if (f < fl - 4) { mid(0, 1.2); P(d, "YOU", 0, 1.2, "neutral", "up"); it("lint_shirt", [0, lerp(1.4, 2.6, ease((f - s) / 10)), 1.5], 0.7); } else if (f < ag - 2) { insert(0, 1.25, 1.6); it("lint_navel", [0, 1.25, 1.6], 1.0, 0, "ball"); d.pop(fl + 2, "bang", [0.65, 1.7, 1.7], 0.25); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "unamused"); } },
    // 1: where from? you didn't put it there
    (d) => { const { f, close, it } = d, y = at(1, "you"); close(0, 1.15); P(d, "YOU", 0, 1.2, f < y ? "puzzled" : "annoyed", f < y ? "shrug" : "fold"); d.pop(at(1, "where") + 2, "q", [0.55, 2.2, 1.6], 0.35); if (f > y) it("lint_ball", [-0.55, 1.6 + Math.sin(f * 0.2) * 0.04, 1.6], 0.3); },
    // 2: the scientist and his jar of 500 fluff balls
    (d) => { const { f, S, mid, close, it } = d, c = at(2, "collected"); S.room = "lab"; if (f < c) { mid(0, 1.3); P(d, "SCI", 0, 0.6, "smile", "point", 2); P(d, "YOU", -1.2, 1.3, "puzzled"); } else { close(0.2, 1.1); P(d, "SCI", -0.35, 1.1, "delighted", "hug", 2); it("lint_jar", [0.45, 1.45, 1.5], 0.6); d.pop(at(2, "lint") + 2, "star", [0.8, 2.0, 1.6], 0.2); } },
    // 3: here's what he found
    (d) => { const { S, close } = d; S.room = "lab"; close(0, 1.15); P(d, "SCI", 0, 1.2, "plotting", "point", 2); },
    // 4: the hair is the thief
    (d) => { const { f, S, mid, insert, it, shake } = d, t = at(4, "thief"); S.room = "belly"; if (f < t - 3) { mid(0, 1.3); P(d, "YOU", -0.9, 1.2, "puzzled"); P(d, "SCI", 0.9, 1.0, "smile", "point", 2); } else { insert(0, 1.25, 1.6); it("lint_hair", [0, 1.25, 1.6], 0.9, 0.2); d.pop(t, "sign", [0.6, 1.75, 1.7], 0.3, "THIEF"); shake(t, 0.5); } },
    // 5: tiny scales like hooks
    (d) => { const { f, insert, it } = d, h = at(5, "hooks"); insert(0, 1.25, 1.6); it("lint_hair", [0, 1.25, 1.6], 1.0, Math.sin(f * 0.1) * 0.05); if (f > h) d.pop(h, "tick", [0.65, 1.7, 1.7], 0.22); },
    // 6: you walk around, the shirt rubs all day
    (d) => { const { f, mid, close, it } = d, r = at(6, "rubs"); if (f < r) { mid(0, 1.2); P(d, "YOU", lerp(-1.2, 1.2, (f - d.a) / 40), 1.2, "content", undefined, 2); it("clock", [1.6, 2.4, 0.6], 0.4); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "unbothered"); it("lint_shirt", [0.6, 1.35 + Math.sin(f * 0.6) * 0.05, 1.6], 0.35, Math.sin(f * 0.6) * 0.1); } },
    // 7: hooks pull threads, drag them to the middle
    (d) => { const { f, S, insert, it } = d, p = at(7, "pull"), m = at(7, "middle"); if (f < m - 2) { insert(0, 1.25, 1.6); it("lint_hair", [0, 1.25, 1.6], 1.0, 0, f > p ? "thread" : ""); } else { S.room = "belly"; insert(0, 1.25, 1.6); it("lint_navel", [0, 1.25, 1.6], 0.95); for (let i = 0; i < 4; i++) { const q = Math.min(1, (f - m) / 20 + i * 0.1); it("lint_ball", [lerp([-0.8, 0.8, -0.7, 0.7][i], 0, q), lerp([1.7, 1.7, 0.8, 0.8][i], 1.22, q), 1.7], lerp(0.14, 0.05, q)); } } },
    // 8: the pit traps the threads, they roll into a ball
    (d) => { const { f, insert, it, shake } = d, pt = at(8, "pit"), b = at(8, "ball"); insert(0, 1.25, 1.6); it("lint_navel", [0, 1.25, 1.6], 1.0, 0, f > b ? "ball" : ""); if (f < b) d.pop(pt, "sign", [0.62, 1.75, 1.7], 0.25, "PIT"); else d.pop(b, "lint_ball", [0.65, 1.7, 1.7], 0.22, "", f * 0.1); shake(pt, 0.3); },
    // 9: hairy bellies make the most lint: a hairy guy with a mountain of fluff
    (d) => { const { f, mid, close, it } = d, h = at(9, "hairy"); if (f < h) { mid(0, 1.2); P(d, "DJ", -0.8, 1.2, "smug", "hips", 3); P(d, "YOU", 0.8, 1.2, "shock"); } else { close(-0.4, 1.15); P(d, "DJ", -0.4, 1.2, "smug", "hips", 3); it("lint_ball", [0.5, lerp(0.9, 1.4, ease((f - h) / 10)), 1.6], lerp(0.2, 0.5, ease((f - h) / 10))); } },
    // 10: new shirts are the worst
    (d) => { const { f, insert, close, it, shake } = d, w = at(10, "worst"); if (f < w + 6) { insert(0, 1.25, 1.6); it("lint_shirt", [0, 1.25, 1.6], 0.95, 0, "new"); d.pop(at(10, "new") + 2, "sign", [0.6, 1.8, 1.7], 0.25, "NEW"); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "vexed"); it("lint_shirt", [0.55, 1.5, 1.6], 0.3, 0.2, "new"); } shake(w, 0.5); },
    // 11: he shaved: lint stopped; hair grew back, so did the lint
    (d) => { const { f, S, insert, close, it } = d, st = at(11, "stopped"), bk = at(11, "back"), dl = at(11, "did"); S.room = "lab"; if (f < st + 4) { close(0, 1.15); P(d, "SCI", -0.3, 1.2, "determined", undefined, 2); it("lint_razor", [0.45, 1.5, 1.6], 0.4, Math.sin(f * 0.8) * 0.3); } else if (f < bk) { insert(0, 1.25, 1.6); it("lint_navel", [0, 1.25, 1.6], 1.0); d.pop(st + 4, "tick", [0.65, 1.7, 1.7], 0.25); } else if (f < dl) { close(0, 1.15); P(d, "SCI", 0, 1.2, "deadpan", "shrug", 2); } else { insert(0, 1.25, 1.6); it("lint_navel", [0, 1.25, 1.6], 1.0, 0, "ball"); d.pop(dl, "cross", [0.65, 1.7, 1.7], 0.25); } },
    // 12: the fluff is your shirt moving into you
    (d) => { const { f, mid, close, it } = d, m = at(12, "moving"); if (f < m) { close(0, 1.15); P(d, "YOU", 0, 1.2, "thinking"); it("lint_ball", [0.55, 1.55, 1.6], 0.25); } else { mid(0, 1.2); P(d, "YOU", 0, 1.2, "alarmed", "chest"); it("lint_shirt", [0.9, 1.3, 1.4], lerp(0.5, 0.25, ease((f - m) / 20))); } },
    // 13: punchline: a few years, a whole new shirt
    (d) => { const { f, close, mid, it } = d, w = at(13, "whole"); if (f < w) { close(0, 1.15); P(d, "YOU", 0, 1.2, "awe"); it("lint_ball", [0.55, 1.6, 1.6], lerp(0.2, 0.45, ease((f - d.a) / 25))); } else { mid(0, 1.2); P(d, "YOU", 0, 1.2, "smug", "hips"); it("lint_shirt", [0.95, 1.45, 1.5], 0.55, 0, "new"); d.pop(at(13, "shirt"), "star", [1.1, 2.1, 1.6], 0.25); } },
  ];
});
export default { ...ep, world };
