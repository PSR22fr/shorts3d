// Why you shiver, v2 style: painted sets, crowds, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-shiver.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const p = room("pool"); st.flat(p, "shiver_pool", 0, 2.55, -2.4, 6.6);
  const i = room("inside"); st.flat(i, "shiver_inside", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
  st.open = { pool: ["#b8c8dc", "#e6ecf2"] };
});
const ep = direct(data, "pool", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // YOU, shaking: fast left-right jitter
  const Y = (d: D, x: number, z: number, expr: string, arm?: string, k = 1) => P(d, "YOU", x + Math.sin(d.f * 2.6) * 0.035 * k, z, expr, arm);
  const crowd = (d: D, e = "neutral") => { P(d, "A", -1.6, 0.4, e, undefined, 3); P(d, "B", 1.6, 0.4, e, undefined, 4); P(d, "GRN", -2.2, -0.2, "smile", undefined, 5); P(d, "DJ", 2.2, -0.2, "smile", undefined, 2); };
  return [
    // 0: out of the pool, wind hits, you shake
    (d) => { const { f, mid, close, shake } = d, w = at(0, "wind"), s = at(0, "shake"); if (f < w) { mid(0, 1.2); crowd(d, "smile"); P(d, "YOU", 0, 1.2, "smile", "up"); } else if (f < s) { mid(0, 1.2); crowd(d, "neutral"); P(d, "YOU", 0, 1.2, "shock", "hug"); d.pop(w, "breath", [0.9, 1.7, 1.6], 0.35); } else { close(0, 1.15); Y(d, 0, 1.2, "fear", "hug"); } shake(s, 0.5); },
    // 1: teeth rattle, can't stop
    (d) => { const { f, insert, close, it } = d, st = at(1, "stop"); if (f < st) { insert(0, 1.25, 1.6); it("shiver_teeth", [0, 1.25, 1.6], 0.85, 0, Math.floor(f / 3) % 2 ? "open" : ""); } else { close(0, 1.15); Y(d, 0, 1.2, "unamused", "hug"); } },
    // 2: inside the body, the scientist
    (d) => { const { f, S, mid, close } = d, g2 = at(2, "going"); S.room = "inside"; if (f < g2) { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); Y(d, -0.6, 1.0, "puzzled", "hug", 0.6); } else { close(0.5, 1.1); P(d, "SCI", 0.5, 1.1, "plotting", "point", 2); } },
    // 3: brain + thermostat
    (d) => { const { f, insert, it } = d, t = at(3, "thermostat"); insert(0, 1.25, 1.6); it("brain", [0, 1.25, 1.6], 0.85, Math.sin(f * 0.2) * 0.03); if (f > t) d.pop(t, "shiver_dial", [0.55, 1.7, 1.7], 0.4); },
    // 4: skin says cold -> dial drops, alarm
    (d) => { const { f, insert, it, shake } = d, c = at(4, "cold"), p = at(4, "panic"); insert(0, 1.25, 1.6); if (f < p) { it("shiver_skin", [0, 1.25, 1.6], 0.85); if (f > c) d.pop(c, "snowball", [0.6, 1.7, 1.7], 0.3); } else { it("shiver_dial", [0, 1.25, 1.6], 0.85, Math.sin(f * 1.2) * 0.08); it("bell", [0.6, 1.7, 1.7], 0.35, Math.sin(f * 1.4) * 0.4); d.pop(p, "bang", [-0.6, 1.7, 1.7], 0.3); } shake(p, 0.6); },
    // 5: muscles squeeze/relax fast
    (d) => { const { f, insert, it } = d, q = at(5, "squeeze"), fast = at(5, "fast"); const rate = f > fast ? 3 : 7; insert(0, 1.25, 1.6); it("shiver_muscle", [0, 1.25, 1.6], 0.9, 0, f > q && Math.floor(f / rate) % 2 ? "sq" : ""); if (f > fast) d.pop(fast, "lightning", [0.65, 1.75, 1.7], 0.25); },
    // 6: you don't choose it: you try to hold still and fail
    (d) => { const { f, close, mid } = d, h = at(6, "happens"); if (f < h) { close(0, 1.15); Y(d, 0, 1.2, "determined", "hug", 0.5); } else { mid(0, 1.2); Y(d, 0, 1.2, "awkward", "shrug", 1.6); d.pop(h, "q", [0.6, 2.2, 1.4], 0.3); } },
    // 7: squeeze burns fuel, fuel makes heat
    (d) => { const { f, insert, it } = d, b = at(7, "burns"), h = at(7, "heat"); insert(0, 1.25, 1.6); if (f < h) { it("shiver_muscle", [0, 1.25, 1.6], 0.85, 0, Math.floor(f / 4) % 2 ? "sq" : ""); if (f > b) d.pop(b, "battery", [0.62, 1.72, 1.7], 0.3); } else { it("fire", [0, 1.25 + Math.sin(f * 0.5) * 0.02, 1.6], 0.85); d.puff([0, 1.7, 1.5], h, 0.5); } },
    // 8: five times more heat than sitting still
    (d) => { const { f, S, mid, insert, it, shake } = d, fv = at(8, "five"), sit2 = at(8, "sitting"); S.room = "lab"; if (f < fv) { mid(0, 1.3); P(d, "SCI", 0.4, 0.4, "thinking", "point", 2); Y(d, -0.9, 1.2, "worried", "hug"); } else if (f < sit2) { insert(0, 1.25, 1.6); it("shiver_five", [0, 1.25, 1.6], 0.85); } else { mid(0, 1.3); P(d, "SCI", 0.4, 0.4, "awe", "up", 2); Y(d, -0.9, 1.2, "shock", "hug"); d.pop(sit2, "fire", [-0.9, 2.3, 1.3], 0.3); } shake(fv, 0.6); },
    // 9: even the jaw: teeth chatter
    (d) => { const { f, close, insert, it } = d, ch = at(9, "chatter"); if (f < ch - 4) { close(0, 1.15); Y(d, 0, 1.2, "nervous", "hug"); } else { insert(0, 1.25, 1.6); it("shiver_teeth", [0, 1.25, 1.6], 0.85, 0, Math.floor(f / 2) % 2 ? "open" : ""); } },
    // 10: skin tight, hair up, trap warmth
    (d) => { const { f, insert, it } = d, hr = at(10, "hair"), w = at(10, "warmth"); insert(0, 1.25, 1.6); it("shiver_skin", [0, 1.25, 1.6], 0.85); if (f > hr) d.pop(hr, "hair", [0.62, 1.72, 1.7], 0.28, "up"); if (f > w) d.pop(w, "thermo", [-0.62, 1.72, 1.7], 0.28); },
    // 11: costs energy, can't last: battery drains, you sag
    (d) => { const { f, mid, close, it } = d, fe = at(11, "forever"); if (f < fe - 4) { mid(0, 1.2); Y(d, -0.3, 1.2, "tired", "hug"); it("battery", [0.7, 1.6 - (f - d.a) * 0.002, 1.4], 0.35, 0, "low"); } else { close(0, 1.15); Y(d, 0, 1.2, "overwhelmed", "hug", 0.7); } },
    // 12: warm towel, shaking stops
    (d) => { const { f, S, mid, close, it } = d, t = at(12, "towel"), s = at(12, "stops"); S.room = "pool"; if (f < t) { mid(0, 1.2); crowd(d, "smile"); Y(d, 0, 1.2, "sad", "hug"); } else if (f < s) { mid(0, 1.2); crowd(d, "smile"); P(d, "A", -0.7, 1.2, "smile", "reach", 3); Y(d, 0, 1.2, "awe", "hug", 0.5); it("shiver_towel", [-0.35, lerp(2.4, 0.8, ease((f - t) / 10)), 1.5], 0.55); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "content", "hug"); it("shiver_towel", [0.05, 0.75, 1.45], 0.5); d.pop(s, "heart", [0.55, 2.1, 1.5], 0.25); } },
    // 13: not weak, a tiny wobbly furnace
    (d) => { const { f, S, crane, close } = d, wk = at(13, "weak"), fu = at(13, "furnace"); S.room = "pool"; if (f < wk + 8) { crane(0); crowd(d, "smile"); Y(d, 0, 1.2, "sheepish", "hug"); } else { close(0, 1.15); Y(d, 0, 1.2, f < fu ? "determined" : "smug", "up", 0.8); if (f > fu) { d.pop(fu, "fire", [0.6, 2.0, 1.5], 0.3); d.pop(fu + 4, "star", [-0.6, 2.0, 1.5], 0.22); } } },
  ];
});
export default { ...ep, world };
