// Why you get hangry. Your brain runs out of sugar, panics, and the calm-down department goes home early.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-hangry.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[230, 120, 70], [255, 180, 120]], floor: [[230, 150, 100], [250, 200, 160]], disc: "#ffe6d0", night: "#4a1a10", day: "#ffc9a0" }, (room) => {
  const o = room("office"); for (const x of [-2.0, 2.0]) { add(o, new RoundedBoxGeometry(1.6, 0.12, 1.0, 3, 0.04), std("#f6f2ea"), x, 0.8, 0.2); add(o, new RoundedBoxGeometry(0.9, 0.6, 0.06, 3, 0.03), std("#2b2430"), x, 1.2, -0.1); }
  const k = room("kitchen"); add(k, new RoundedBoxGeometry(5, 1, 1, 4, 0.08), std("#6cc4a0"), 0, 0.5, -1.5); add(k, new RoundedBoxGeometry(1.3, 2.6, 1, 4, 0.1), std("#f6f2ea"), 2.1, 1.3, -1.5);
  room("plain");
});
const ep = direct(data, "plain", 1, (at) => {
  const me = (d: D, x: number, expr: string, arm?: string, kind = "YOU", rage = 0) => d.put(kind, g(x, 2.1), idle(d.f, kind.length, { expr: expr as never, arm: arm as never, lean: Math.sin(d.f * 1.2) * rage * 3 }));
  return [
    (d) => { const { f, S, mid, pop, shake } = d, a = at(0, "annoying"), e = at(0, "everyone", 1); S.room = "office"; mid(0, 1.35); me(d, 0, f < a ? "annoyed" : "furious", f < e ? undefined : "fist", "YOU", f > e ? 1 : 0); me(d, -1.2, "neutral", undefined, "A"); me(d, 1.2, "whistle", undefined, "B"); pop(at(0, "lunch"), "clock", [0.0, 2.8, 2.0], 0.5, "2 PM"); pop(e, "bang", [0.5, 2.4, 2.3], 0.5); shake(e, 0.7); },
    (d) => { const { f, mid, pop } = d, w = at(1, "word"), dc = at(1, "dictionary"); mid(0, 1.35); me(d, -0.55, "smug", "point", "SCI"); pop(at(1, "hangry"), "tag", [0.4, 2.85, 2.1], 1.0, "HANGRY"); pop(dc, "book", [0.65, 1.3, 2.3], 0.75, "DICT"); pop(w, "tick", [1.0, 2.3, 2.2], 0.4); },
    (d) => { const { f, mid, it, pop } = d, s = at(2, "sugar"); mid(0, 1.35); it("brain", [-0.3, 1.45, 2.1], 1.3); pop(s, "battery", [0.75, 1.3, 2.3], 0.6); pop(s + 3, "tag", [0.55, 2.75, 2.2], 0.65, "SUGAR"); },
    (d) => { const { f, mid, it, pop } = d, fi = at(3, "fifth"); mid(0, 1.35); it("brain", [-0.5, 1.4, 2.1], 0.8 + ease((f - d.a) / 20) * 0.2); pop(fi, "tag", [0.5, 2.6, 2.2], 0.9, "20% ENERGY"); pop(at(3, "eats"), "sandwich", [0.6, 1.2, 2.3], 0.5); },
    (d) => { const { f, mid, it, pop } = d, dr = at(4, "drop"); mid(0, 1.35); it("battery", [0, 1.4, 2.1], 1.3, 0, f < dr ? "" : "low"); pop(dr, "tag", [0, 2.8, 2.2], 0.8, "LOW SUGAR"); },
    (d) => { const { f, S, mid, it, pop, shake } = d, p = at(5, "panics"), c = at(5, "chemicals"); mid(0, 1.35); S.alarm = f > p ? 0.4 : 0; it("brain", [0, 1.4, 2.1], 1.3, Math.sin(f * 1.3) * (f > p ? 0.04 : 0), "hot"); for (let i = 0; i < 5; i++) pop(c + i * 3, "drop", [-1.0 + i * 0.5, 2.6 + (i % 2) * 0.25, 2.2], 0.3); shake(p, 0.8); },
    (d) => { const { f, S, mid, pop, shake } = d, dg = at(6, "danger"), fl = at(6, "flight"); mid(0, 1.35); S.alarm = 0.5; me(d, 0, f < dg ? "alarmed" : "fear", "up"); pop(at(6, "fight"), "tag", [-0.65, 2.8, 2.2], 0.6, "FIGHT"); pop(fl, "tag", [0.65, 2.8, 2.2], 0.6, "FLIGHT"); shake(dg, 0.6); },
    (d) => { const { f, mid, it, pop, shake } = d, s = at(7, "sandwich"); mid(0, 1.35); me(d, -0.6, "furious", "fist", "YOU", 1); me(d, 0.7, "shock", "up", "A"); pop(s, "sandwich", [0.05, 1.1, 2.4], 0.55); shake(s, 0.9); },
    (d) => { const { f, mid, it, pop } = d, c = at(8, "calm"), t = at(8, "tired"); mid(0, 1.35); it("brain", [-0.5, 1.4, 2.1], 1.1, 0, "low"); me(d, 0.65, f < t ? "neutral" : "sleepy", f < t ? "point" : undefined, "SCI"); pop(c, "bubble", [0.6, 2.75, 2.1], 0.6, "CALM DOWN"); pop(t, "battery", [-0.5, 2.6, 2.2], 0.45, "low"); },
    (d) => { const { f, mid, it, pop } = d, en = at(9, "energy"), i = at(9, "isn't"); mid(0, 1.35); it("battery", [0, 1.4, 2.1], 1.4, Math.sin(f * 0.3) * 0.03, f < i ? "" : "low"); pop(at(9, "costs"), "tag", [0, 2.8, 2.2], 0.75, "SELF-CONTROL"); pop(i, "cross", [0.8, 1.4, 2.3], 0.45); },
    (d) => { const { f, mid, it, pop } = d, ph = at(10, "phones"), w = at(10, "weeks"); mid(0, 1.35); for (let i = 0; i < 3; i++) me(d, -1.1 + i * 1.1, ["neutral", "annoyed", "smile"][i], undefined, ["A", "B", "W"][i]); pop(ph, "phone", [0.0, 2.65, 2.2], 0.5, "MOOD?"); pop(w, "clock", [1.0, 2.6, 2.1], 0.45, "3 wks"); },
    (d) => { const { f, mid, it, pop } = d, h = at(11, "hungrier"), a = at(11, "angrier"), t = at(11, "time"); mid(0, 1.35); it("chart", [0, 1.4, 2.1], 1.3); pop(h, "sandwich", [-0.85, 0.5, 2.3], 0.4); pop(a, "bang", [0.8, 2.5, 2.3], 0.45); pop(t, "tick", [0.8, 1.0, 2.3], 0.45); },
    (d) => { const { f, mid, pop } = d, dr = at(12, "dramatic"); mid(0, 1.35); me(d, 0, f < dr ? "annoyed" : "relief"); pop(dr, "cross", [0.7, 2.5, 2.2], 0.5); },
    (d) => { const { f, S, mid, it, pop } = d, e = at(13, "eat"); S.room = "kitchen"; mid(0, 1.35); me(d, -0.4, f < e ? "annoyed" : "chew"); if (f > e - 4) it("sandwich", [0.35, 1.35, 2.5], 0.5, 0.2); pop(at(13, "easy"), "tick", [0.75, 2.5, 2.2], 0.5); },
    (d) => { const { f, S, mid, pop } = d, s = at(14, "sorry"); S.room = "office"; mid(0, 1.35); me(d, 0, f < s ? "sheepish" : "awkward", "up"); me(d, -1.2, "unamused", undefined, "A"); me(d, 1.2, "skeptic", undefined, "B"); pop(s, "bubble", [0, 2.8, 2.2], 0.65, "sorry..."); },
  ];
});
export default { ...ep, world };
