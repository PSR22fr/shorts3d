// Why reading in the car makes you sick, v2 style: painted sets, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-carsick.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 110], [120, 130, 160]], floor: [[60, 64, 80], [90, 96, 116]], disc: "#d8d2c0", night: "#1c1d4a", day: "#b9d4f0" }, (room, st) => {
  const c = room("car"); st.flat(c, "carsick_car", 0, 2.55, -2.4, 6.6); add(c, new RoundedBoxGeometry(4.2, 0.5, 1.2, 4, 0.12), std("#c94f3a"), 0, 0.25, 1.1);
  const r = room("road"); st.flat(r, "carsick_road", 0, 2.55, -2.4, 6.6);
  const i = room("inside"); st.flat(i, "blush_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "car", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // back seat: YOU on the left, your sister in the middle, your brother on the right; the car sways a little
  const S0 = (d: D, kind: string, x: number, expr: string) => { const p = g(x + Math.sin(d.f * 0.12) * 0.04, 1.1); d.put(kind, p, sit(d.f, x * 3, expr as never)); };
  const seat = (d: D, you = "neutral", sis = "neutral", bro = "bored") => { S0(d, "YOU", -1.0, you); S0(d, "GRN", 0.1, sis); S0(d, "DJ", 1.2, bro); };
  const book = (d: D, y = 1.0) => d.it("carsick_book", [-0.75, y, 1.75], 0.4, 0.1);
  return [
    // 0: reading in the back seat... stomach flips
    (d) => { const { f, mid, close, shake } = d, fl = at(0, "flips"); if (f < fl - 4) { mid(0, 1.1); seat(d, "smile", "bored", "sleepy"); book(d); } else { close(-1.0, 1.0); S0(d, "YOU", -1.0, "nervous"); book(d); d.pop(fl, "stomach", [-0.2, 1.65, 1.6], 0.35, "", Math.sin(d.f * 0.8) * 0.3); } shake(fl, 0.5); },
    // 1: watery mouth, pale face, uh oh
    (d) => { const { f, close, crane } = d, p = at(1, "pale"), o = at(1, "oh"); if (f < o - 2) { close(-1.0, 1.0); S0(d, "YOU", -1.0, f < p ? "disgust" : "dazed"); d.pop(at(1, "watery"), "drop", [-0.55, 1.35, 1.6], 0.2); if (f > p) d.puff([-1.0, 1.4, 1.4], p, 0.4); } else { crane(0); seat(d, "pained", "alarmed", "shock"); } },
    // 2: inside the body tour
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "pained"); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: deep in your ears: the balance loops with fluid
    (d) => { const { f, insert, it } = d, s = at(3, "sensor"); insert(0, 1.25, 1.6); it("carsick_ear", [0, 1.25, 1.6], 0.95, 0); if (f > s) d.pop(s, "bubble", [0.55, 1.75, 1.7], 0.35, "BALANCE"); },
    // 4: the car turns, fluid sloshes, ears yell MOVING
    (d) => { const { f, insert, mid, it, shake } = d, sl = at(4, "sloshes"), m = at(4, "yell"); if (f < sl - 3) { mid(0, 1.1); seat(d, "pained", "shock", "shock"); d.S.shake = Math.max(d.S.shake, 0.3); } else { insert(0, 1.25, 1.6); it("carsick_ear", [0, 1.25, 1.6], 0.95, Math.sin(f * 0.5) * 0.15, "slosh"); d.pop(m, "bubble", [0.4, 1.75, 1.7], 0.4, "MOVING!"); shake(sl, 0.4); } },
    // 5: but your eyes are glued to the still book
    (d) => { const { f, close, insert, it } = d, b = at(5, "book"); if (f < b) { close(-1.0, 1.0); S0(d, "YOU", -1.0, "thinking"); book(d); } else { insert(0, 1.2, 1.6); it("carsick_book", [0, 1.2, 1.6], 0.9, 0); d.pop(b + 6, "eye", [0.55, 1.7, 1.7], 0.28); } },
    // 6: eyes say: nope, sitting still
    (d) => { const { f, insert, it } = d, n = at(6, "nope"); insert(0, 1.25, 1.6); it("eye", [0, 1.15, 1.6], 0.6, 0); d.pop(n, "bubble", [0.3, 1.7, 1.7], 0.4, "STILL"); },
    // 7: the brain gets two stories: MOVING vs STILL, then crash
    (d) => { const { f, insert, it, shake } = d, m = at(7, "match"); insert(0, 1.25, 1.6); it("brain", [0, 1.15, 1.6], 0.65, Math.sin(f * 0.7) * (f > m ? 0.1 : 0.02), f > m ? "hot" : ""); d.pop(d.a + 6, "bubble", [-0.5, 1.7, 1.7], 0.3, "MOVING!"); d.pop(d.a + 14, "bubble", [0.5, 1.7, 1.7], 0.3, "STILL"); d.pop(m, "cross", [0, 1.15, 1.75], 0.35); shake(m, 0.6); },
    // 8: old idea: brain thinks you've been poisoned
    (d) => { const { f, S, mid, close } = d, p = at(8, "poisoned"); S.room = "lab"; if (f < p - 4) { mid(0, 1.3); P(d, "SCI", 0, 0.4, "thinking", "point", 2); P(d, "YOU", -1.1, 1.2, "pained"); } else { close(0, 1.15); P(d, "SCI", 0, 1.2, "alarmed", "up", 2); d.pop(p, "carsick_badfood", [0.6, 1.7, 1.6], 0.35); } },
    // 9: bad food scrambles your senses
    (d) => { const { f, insert, it } = d, sc = at(9, "scramble"); insert(0, 1.25, 1.6); it("carsick_badfood", [-0.4, 1.25, 1.6], 0.5, 0); if (f > sc) { it("brain", [0.45, 1.25 + Math.sin(f * 0.5) * 0.04, 1.6], 0.45, Math.sin(f * 1.1) * 0.25, "hot"); for (let i = 0; i < 3; i++) d.pop(sc + i * 4, "q", [0.2 + i * 0.3, 1.7, 1.7], 0.18); } },
    // 10: just in case: get ready to throw it all up
    (d) => { const { f, insert, crane, it, shake } = d, t = at(10, "throw"); if (f < t - 2) { insert(0, 1.25, 1.6); it("stomach", [0, 1.2, 1.6], 0.75, Math.sin(f * 0.6) * 0.12); d.pop(at(10, "ready"), "bell", [0.6, 1.7, 1.7], 0.3); } else { crane(0); seat(d, "disgust", "terror", "terror"); d.pop(t + 2, "bucket", [0.1, 1.5, 1.6], 0.35); shake(t, 0.7); } },
    // 11: the fix: book down, look far out the window
    (d) => { const { f, S, close, mid, it } = d, w = at(11, "window"); if (f < w - 4) { close(-1.0, 1.0); S0(d, "YOU", -1.0, "determined"); it("carsick_book", [-0.75, lerp(1.0, 0.45, ease((f - at(11, "down")) / 8)), 1.75], 0.4, 0.8); } else { S.room = "road"; mid(0, 1.25); P(d, "YOU", 0, 1.3, "relief", "point"); d.pop(w + 4, "eye", [0.7, 1.9, 1.5], 0.25); } },
    // 12: eyes and ears agree, stomach calms
    (d) => { const { f, insert, close, it } = d, c = at(12, "calms"); if (f < c - 3) { insert(0, 1.25, 1.6); it("eye", [-0.45, 1.25, 1.6], 0.4, 0); it("carsick_ear", [0.45, 1.25, 1.6], 0.45, 0); d.pop(at(12, "agree"), "tick", [0, 1.7, 1.7], 0.3); } else { insert(0, 1.25, 1.6); it("stomach", [0, 1.2, 1.6], 0.75, 0); d.pop(c + 3, "heart", [0.55, 1.7, 1.7], 0.25); } },
    // 13: punchline: the book isn't boring, it's literally making you sick
    (d) => { const { f, crane, close } = d, bo = at(13, "boring"), s = at(13, "sick"); if (f < at(13, "literally")) { crane(0); seat(d, "smug", "smile", "sleepy"); book(d, 0.6); d.pop(bo, "cross", [-0.75, 1.3, 1.8], 0.3); } else { close(-1.0, 1.0); S0(d, "YOU", -1.0, f < s ? "unamused" : "smug"); book(d); d.pop(s, "star", [-0.4, 1.6, 1.6], 0.25); } },
  ];
});
export default { ...ep, world };
