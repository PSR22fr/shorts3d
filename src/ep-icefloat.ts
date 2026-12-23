// Why ice floats
import data from "./words-icefloat.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d8eefa", day: "#cfe8f8" }, { home: ["breath_kitchen", T], lab: LAB, party: ["voice_party"], lake: ["lips_snow"], water: ["shower_head"] }, [
  [["", c => c.ins().big("glass", {})], ["weird", c => c.ins().big("icecube", { t: "evil", from: "b" }).hit("weird", 0.4).pop("weird", "bang")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("freezes", "flake")], ["sinks", c => c.room("water").ins().big("steak", { y: 1.9, s: 0.7, to: [0, 0.8], from: "no", t: "" }).stream("foam", { a: [0, 1.0], b: [0, 2.0], s: 0.13, w: 0.4 })]],
  [["", c => c.room("water").ins().big("icecube", { y: 0.85, s: 0.8, to: [0, 1.5], from: "no" }).pop("opposite", "bang")]],
  [["", c => c.room("party").mid().crowd(["P0", "P1", "P2", "P3", "P4", "GRN"], ["joy", "laugh"], "jump", "up", 0.6)], ["squished", c => { c.room("water").ins(); for (let i = 0; i < 9; i++) c.big("molecule", { x: -0.28 + (i % 3) * 0.28, y: 1.0 + Math.floor(i / 3) * 0.26, s: 0.32, m: "shake", z: 1.6 + i * 0.01 }); return c; }]],
  [["", c => c.room("party").mid().crowd(["P0", "P1", "P2", "P3"], ["awkward", "content"], undefined, "reach", 1)], ["perfect", c => c.room("water").ins().big("icering", { from: "no" }).pop("rings", "flake")]],
  [["", c => c.room("water").ins().big("icering", { from: "no", m: "pulse" }).pop("holes", "q", "t")]],
  [["", c => c.room("lab").ins().big("icecube", { s: 0.7 + 0.25 * c.e, from: "no" }).pop("nine", "tag", "t", "+9%", 1.1)], ["floats", c => c.room("water").ins().big("icecube", { y: 1.0, to: [0, 1.5], from: "no" }).pop("floats", "tick")]],
  [["", c => c.ins().big("crackbottle", { m: "shake" }).hit("break", 0.8).pop("break", "flake")]],
  [["", c => c.close().who("YOU", 0, "awe", { arm: "chest" }).pop("alive", "heart")]],
  [["", c => c.room("lake").ins().big("icecube", { y: 0.9, t: "evil", s: 0.7, from: "b" })], ["freeze", c => c.room("lake").ins().big("fish", { m: "shake" }).pop("bottom", "flake").pop("up", "flake", "l")]],
  [["", c => c.room("lake").ins().big("icelake", { m: "still" }).pop("blanket", "blanket", "t")], ["fish", c => c.room("lake").ins().big("icelake", { m: "still", from: "no", s: 1.05 }).pop("winter", "heart")]],
  [["", c => c.ins().big("glass", {}).pop("rules", "icecube", "r", "evil", 1.2)]],
  [["", c => c.close().who("YOU", 0, "sheepish").pop("thank", "bubble", "l", "THANKS", 1).pop("chew", "icecube", "r", "shock", 1.3)]],
]);
