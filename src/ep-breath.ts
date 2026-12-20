// Morning breath, v2 style: bedroom, inside the mouth, kitchen; germ crowds, 2-3 cuts per line, YOU as the lead.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "./words-breath.json";
import { std, add } from "./world";
import { Stage, direct, D } from "./stage";
import { g, idle, sit, ease, lerp, cl } from "./anim";

const world = () => new Stage({ wall: [[70, 80, 160], [130, 140, 220]], floor: [[150, 120, 90], [200, 165, 120]], disc: "#e8d2b0", night: "#1c1d4a", day: "#b9b4f0" }, (room, st) => {
  const b = room("bed"); st.flat(b, "bedwall", 0, 2.55, -2.4, 6.6); add(b, new RoundedBoxGeometry(3.4, 0.55, 2.0, 4, 0.12), std("#7b4527"), 0, 0.3, 0.0); add(b, new RoundedBoxGeometry(3.3, 0.35, 1.9, 4, 0.15), std("#fff3dc"), 0, 0.7, 0.0); add(b, new RoundedBoxGeometry(2.2, 0.2, 1.7, 4, 0.08), std("#6c8fe0"), 0.5, 0.92, 0.15);
  const m = room("mouth"); st.flat(m, "breath_mouth", 0, 2.55, -2.4, 6.6);
  const k = room("kitchen"); st.flat(k, "breath_kitchen", 0, 2.55, -2.4, 6.6); add(k, new RoundedBoxGeometry(2.6, 0.1, 1.0, 2, 0.04), std("#c98a4a"), 0, 0.75, 0.6); for (const x of [-1.1, 1.1]) add(k, new RoundedBoxGeometry(0.1, 0.75, 0.9, 2, 0.03), std("#7b4527"), x, 0.37, 0.6);
});
const ep = direct(data, "bed", 1, (at) => {
  const P = (d: D, kind: string, x: number, z: number, expr: string, arm?: string, seed = 1) => d.put(kind, g(x, z), idle(d.f, seed, { expr: expr as never, arm: arm as never }));
  // a crowd of germs in the mouth set; t = look, dx = drift
  const germs = (d: D, t = "", dx = 0, dy = 0, n = 9) => { for (let i = 0; i < n; i++) { const x = -1.6 + (i % 5) * 0.8 + dx + (i > 4 ? 0.4 : 0), y = (i > 4 ? 0.9 : 1.5) + dy + (t === "party" ? Math.abs(Math.sin(d.f * 0.3 + i)) * 0.2 : Math.sin(d.f * 0.08 + i) * 0.05); d.it("breath_germ", [x, y, 1.4 + (i > 4 ? 0.3 : 0)], 0.45, Math.sin(d.f * 0.1 + i) * 0.15, t); } };
  return [
    // 0: wake up, good morning... partner leaves
    (d) => { const { f, S, mid, close } = d, m = at(0, "morning"), l = at(0, "leaves"); S.room = "bed"; if (f < l) { close(-0.3, 1.3); P(d, "YOU", -0.6, 1.2, f < m ? "sleepy" : "smile"); P(d, "W", 0.6, 1.2, f < m + 10 ? "smile" : "disgust", undefined, 4); } else { mid(0, 1.3); P(d, "YOU", -0.6, 1.2, "confused"); P(d, "W", lerp(0.6, 3.2, cl((f - l) / 25)), 1.2, "disgust", undefined, 4); } },
    // 1: who to blame: zoom on your mouth, stink cloud
    (d) => { const { f, S, close, it, pop } = d, b = at(1, "blame"); S.room = "bed"; close(-0.4, 1.3); P(d, "YOU", -0.6, 1.2, f < b ? "sheepish" : "suspicious"); pop(at(1, "breath"), "breath_cloud", [0.3, 1.9, 1.8], 0.4); },
    // 2: inside your mouth: millions of bacteria
    (d) => { const { f, S, crane, insert, it } = d, b = at(2, "bacteria"); S.room = "mouth"; if (f < b) { crane(0); germs(d, "", 0, 0, 4); } else { crane(0); germs(d); } },
    // 3: by day, spit washes them away
    (d) => { const { f, S, mid, it } = d, s = at(3, "spit"); S.room = "mouth"; mid(0, 1.3); const k = cl((f - s) / 40); germs(d, "", k * 3, 0, 6); if (f > s) it("breath_spit", [lerp(-3, 1.5, k), 1.0, 1.9], 1.4); },
    // 4: every swallow flushes them down
    (d) => { const { f, S, mid, close, it } = d, s = at(4, "swallow"), fl = at(4, "flush"); if (f < fl) { S.room = "bed"; close(0, 1.3); P(d, "YOU", 0, 1.2, f < s ? "neutral" : "chew"); } else { S.room = "mouth"; mid(0, 1.3); germs(d, "", 0, -cl((f - fl) / 25) * 1.6, 5); } },
    // 5: at night spit almost stops: YOU asleep, then a dried-out trickle
    (d) => { const { f, S, mid, insert, it } = d, s = at(5, "stops"); if (f < s) { S.room = "bed"; mid(0, 1.3); P(d, "YOU", 0, 1.2, "sleepy"); it("bubble", [0.6, 2.4, 1.4], 0.4, 0, "zzz"); } else { S.room = "mouth"; insert(0, 1.3, 1.8); it("breath_spit", [0, 1.3, 1.8], lerp(1, 0.25, cl((f - s) / 20))); } },
    // 6: the bacteria throw a party
    (d) => { const { f, S, crane, it, shake } = d, p = at(6, "party"); S.room = "mouth"; crane(0); germs(d, f < p ? "" : "party"); if (f > p) it("note", [1.6, 2.2, 1.5], 0.4, Math.sin(f * 0.3) * 0.3); shake(p, 0.3); },
    // 7: munching leftover food
    (d) => { const { f, S, insert, mid, it } = d, m = at(7, "munch"); S.room = "mouth"; if (f < m + 20) { insert(0, 1.3, 1.8); it("breath_crumb", [0.25, 1.2, 1.8], 0.5); it("breath_germ", [-0.3, 1.35 + Math.abs(Math.sin(f * 0.4)) * 0.06, 1.85], 0.55, 0, "eat"); } else { mid(0, 1.3); germs(d, "eat"); } },
    // 8: and burp out gases, smelly ones
    (d) => { const { f, S, insert, close, it, pop } = d, b = at(8, "burp"), s = at(8, "smelly"); if (f < s) { S.room = "mouth"; insert(0, 1.3, 1.8); it("breath_germ", [0, 1.2, 1.8], 0.6, 0, "eat"); pop(b, "breath_cloud", [0.35, 1.7, 1.85], 0.45); } else { S.room = "bed"; close(0, 1.3); P(d, "YOU", 0, 1.2, "disgust"); it("breath_cloud", [0.4, 1.9, 1.8], 0.45); } },
    // 9: rotten eggs. Lovely.
    (d) => { const { f, S, insert, close, it, pop } = d, e = at(9, "eggs"), l = at(9, "lovely"); if (f < l) { insert(0, 1.3, 1.8); it("breath_egg", [0, 1.25, 1.8], 0.8); pop(e, "breath_cloud", [0.3, 1.7, 1.85], 0.45, "egg"); } else { S.room = "bed"; close(0, 1.3); P(d, "YOU", 0, 1.2, "fake_smile"); } },
    // 10: mouth open in sleep dries out more
    (d) => { const { f, S, mid, close, it } = d, dr = at(10, "dries"); S.room = "bed"; if (f < dr) { mid(0, 1.3); P(d, "YOU", 0, 1.2, "dazed"); it("bubble", [0.6, 2.4, 1.4], 0.4, 0, "zzz"); } else { close(0, 1.3); P(d, "YOU", 0, 1.2, "dead"); it("sun", [0.8, 2.1, 1.6], 0.3, f * 0.02); } },
    // 11: brush your tongue, most of them live there
    (d) => { const { f, S, insert, it } = d, t = at(11, "tongue"), l = at(11, "live"); insert(0, 1.3, 1.8); it("breath_tongue", [0, 1.25, 1.8], 0.95); if (f > t) it("breath_brush", [lerp(0.9, 0.3, cl((f - t) / 10)) + Math.sin(f * 0.6) * 0.08, 1.35, 1.9], 0.6, 0.3); },
    // 12: drink water when you wake up
    (d) => { const { f, S, mid, insert, it } = d, w = at(12, "water"); S.room = "kitchen"; if (f < w) { mid(0, 1.3); P(d, "YOU", 0, 1.2, "sleepy"); } else { insert(0, 1.2, 1.6); it("glass", [0, 1.2, 1.6], 0.6); it("drop", [0.3, 1.6 - ((f - w) * 0.03) % 0.4, 1.65], 0.15); } },
    // 13: or don't talk before breakfast: family chats, YOU sealed lips. It works.
    (d) => { const { f, S, mid, close, it } = d, b = at(13, "breakfast"), w = at(13, "works"); S.room = "kitchen"; if (f < w) { mid(0, 1.3); P(d, "W", -1.0, 1.2, "smile", undefined, 4); P(d, "YOU", 0, 1.2, "smile_closed"); P(d, "T", 1.0, 1.2, "laugh", undefined, 2); if (f > b) it("sandwich", [0, 1.0, 1.6], 0.35); } else { close(0, 1.3); P(d, "YOU", 0, 1.2, "smug"); } },
  ];
});
export default { ...ep, world };
