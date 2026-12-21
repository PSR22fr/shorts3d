// Why doorknobs shock you, v2 style: painted sets, 2-3 cuts a line, inserts, YOU as the lead, punchline at the end.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-static.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, ease, lerp } from "./anim";

const world = () => new Stage({ wall: [[200, 120, 90], [240, 180, 140]], floor: [[180, 70, 90], [226, 98, 122]], disc: "#f2c9d0", night: "#2a1838", day: "#ffd9c0" }, (room, st) => {
  const h = room("home"); st.flat(h, "static_home", 0, 2.55, -2.4, 6.6);
  const w = room("window"); st.flat(w, "coldhands_street", 0, 2.55, -2.4, 6.6);
  const l = room("lab"); st.flat(l, "labwall", 0, 2.55, -2.4, 6.6); add(l, new RoundedBoxGeometry(3.4, 0.9, 1.0, 4, 0.06), std("#5b8fb0"), 0, 0.45, -0.6);
});
const ep = direct(data, "home", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // YOU shuffling: slides left-right along the carpet
  const shuf = (d: D, expr: string) => P(d, "YOU", Math.sin(d.f * 0.18) * 0.9, 1.1, expr, undefined, 2);
  return [
    // 0: you reach for the knob... zap
    (d) => { const { f, mid, insert, it, shake } = d, z = at(0, "zap"); if (f < z - 6) { mid(0.3, 1.2); P(d, "YOU", 0.3, 1.2, "smile", "reach"); } else if (f < at(0, "bites")) { insert(0, 1.25, 1.6); it("static_knob", [0, 1.25, 1.6], 0.95, 0, "spark"); d.pop(z, "bang", [-0.6, 1.7, 1.7], 0.3); } else { d.close(0.3, 1.15); P(d, "YOU", 0.3, 1.2, "pained", "up"); d.puff([0.6, 1.5, 1.4], at(0, "bites"), 0.5); } shake(z, 0.9); },
    // 1: you glare at the door; it's you
    (d) => { const { f, close, mid } = d, y = at(1, "yours"); if (f < y) { mid(0.3, 1.2); P(d, "YOU", 0.3, 1.2, "angry", "point"); d.pop(d.a + 6, "cross", [1.4, 1.6, 0.8], 0.3); } else { close(0.3, 1.15); P(d, "YOU", 0.3, 1.2, "shock"); d.pop(y, "bubble", [0.85, 2.15, 1.4], 0.55, "ME?"); } },
    // 2: the scientist takes over
    (d) => { const { S, mid } = d; S.room = "lab"; mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smile", "point", 2); P(d, "YOU", -0.6, 1.0, "puzzled"); },
    // 3: atoms and electrons
    (d) => { const { f, insert, it } = d, e = at(3, "electrons"); insert(0, 1.25, 1.6); it("static_atom", [0, 1.25, 1.6], 0.9, f * 0.02); if (f > e) d.pop(e, "bubble", [0.6, 1.8, 1.7], 0.32, "e-"); },
    // 4: shuffle on carpet, sock scrapes electrons
    (d) => { const { f, mid, insert, it } = d, s = at(4, "socks"); if (f < s - 2) { mid(0, 1.2); shuf(d, "whistle"); } else { insert(0, 1.25, 1.6); it("static_sock", [Math.sin(f * 0.3) * 0.08, 1.25, 1.6], 0.95); } },
    // 5: charge piles up: you glow, hair stands up
    (d) => { const { f, close, it } = d, c = at(5, "charge"); close(0, 1.15); P(d, "YOU", 0, 1.2, f < c ? "nervous" : "aha"); for (let i = 0; i < 5; i++) if (f > at(5, "pile") + i * 4) it("lightning", [-0.5 + i * 0.25, 1.95 + Math.sin(f * 0.5 + i) * 0.04, 1.5], 0.14); if (f > c) d.pop(c, "battery", [0.6, 1.6, 1.6], 0.3); },
    // 6: dry winter outside vs damp air
    (d) => { const { f, S, mid, close, it } = d, dm = at(6, "damp"); S.room = "window"; if (f < dm) { mid(0, 1.2); P(d, "YOU", 0, 1.2, "worried", "hug"); d.pop(at(6, "winter"), "snowball", [0.9, 1.9, 1.2], 0.3); } else { close(0, 1.15); P(d, "YOU", 0, 1.2, "thinking"); it("drop", [0.6, 1.7 + Math.sin(f * 0.3) * 0.05, 1.5], 0.2); d.pop(at(6, "leak"), "tick", [-0.6, 1.7, 1.5], 0.22); } },
    // 7: your finger creeps toward the knob
    (d) => { const { f, insert, it, mid } = d, k = at(7, "knob"); if (f < at(7, "close")) { mid(0.3, 1.2); P(d, "YOU", 0.3, 1.2, "nervous", "reach"); } else { insert(0, 1.25, 1.6); it("static_knob", [lerp(-0.15, 0, ease((f - k + 10) / 20)), 1.25, 1.6], 0.95); } },
    // 8: electrons all jump at once
    (d) => { const { f, insert, it, shake } = d, j = at(8, "jump"); insert(0, 1.25, 1.6); it("static_knob", [0, 1.25, 1.6], 0.95, 0, f > j ? "spark" : ""); for (let i = 0; i < 4; i++) { const q = cl01((f - j + i * 3) / 10); if (f > j - 10) it("lightning", [lerp(-0.7, 0.1, q), 1.2 + i * 0.07, 1.7], 0.12); } shake(j, 0.5); },
    // 9: tiny spark: thousands of volts, almost no current
    (d) => { const { f, S, mid, close } = d, v = at(9, "volts"); S.room = "lab"; if (f < v - 4) { close(0, 1.15); P(d, "SCI", 0, 1.2, "awe", "up", 2); d.pop(at(9, "spark"), "star", [0.6, 1.8, 1.6], 0.3); } else { mid(0, 1.3); P(d, "SCI", 0.5, 1.0, "smirk", "point", 2); d.pop(v, "bubble", [0.5, 2.4, 1.1], 0.7, "3000 V"); d.pop(at(9, "current"), "bubble", [-0.6, 2.1, 1.1], 0.6, "TINY AMPS"); } },
    // 10: it stings but can't hurt you
    (d) => { const { f, close } = d, h = at(10, "hurt"); close(0.3, 1.15); P(d, "YOU", 0.3, 1.2, f < h ? "pained" : "relief", f < h ? "up" : undefined); if (f > h) d.pop(h, "tick", [0.9, 1.7, 1.5], 0.25); },
    // 11: hold up a key
    (d) => { const { f, mid, close, it } = d, k = at(11, "key"); if (f < k) { mid(0.3, 1.2); P(d, "YOU", 0.3, 1.2, "idea", "up"); d.pop(at(11, "stop"), "q", [0.9, 2.0, 1.2], 0.3); } else { close(0.3, 1.15); P(d, "YOU", 0.3, 1.2, "smug", "reach"); d.pop(k, "key", [0.85, 1.6, 1.5], 0.3); } },
    // 12: spark hits the key
    (d) => { const { f, insert, it, shake } = d, hh = at(12, "hits"); insert(0, 1.25, 1.6); it("static_keyzap", [0, 1.25, 1.6], 0.95); if (f > at(12, "finger")) d.pop(at(12, "finger"), "tick", [-0.65, 1.75, 1.7], 0.25); shake(hh, 0.4); },
    // 13: you open the door like a boss. Walking battery.
    (d) => { const { f, mid, close } = d, b = at(13, "battery"); if (f < at(13, "you're")) { mid(0.3, 1.2); P(d, "YOU", 0.3, 1.2, "cool", "point"); } else { close(0, 1.15); shuf(d, f < b ? "grin" : "smug"); d.pop(b, "battery", [0.7, 2.0, 1.4], 0.35); } },
  ];
});
function cl01(v: number) { return Math.max(0, Math.min(1, v)); }
export default { ...ep, world };
