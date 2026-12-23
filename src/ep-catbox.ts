// Why cats love boxes
import data from "./words-catbox.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe2c0" }, { home: ["laugh_room"], wild: ["savanna"], lab: LAB, shelter: ["blush_hall"] }, [
  [["", c => c.mid().who("YOU", -0.6, "delighted", { arm: "reach" }).big("catbed", { x: 0.55, y: 0.9, s: 1.2 })], ["sleeps", c => c.ins().big("catinbox", { t: "sleep" }).hit("box", 0.6)]],
  [["", c => c.close().who("YOU", 0, "vexed", { arm: "hips" }).pop("broken", "cat")], ["hiding", c => c.low().spot().big("catinbox", { t: "evil", s: 1.2, y: 1.3 })]],
  [["", c => c.room("wild").ins().big("mouse", { x: 0.35, s: 0.4 }).big("cat", { x: -0.8, s: 0.7, to: [-0.15, 1.2], from: "no" })], ["bigger", c => c.room("wild").ins().big("lion", {}).pop("hunted", "bang")]],
  [["", c => c.ins().big("catinbox", {}).pop("perfect", "tick")], ["everything", c => c.ins().big("catinbox", { t: "evil", from: "no" }).pop("everything", "eye")]],
  [["", c => c.ins().big("castle", { from: "b" }).pop("castle", "cat")]],
  [["", c => c.room("shelter").mid().who("SCI", -0.7, "smile", { arm: "reach" }).big("catinbox", { x: 0.5, y: 1.0, s: 1.1 })], ["didn't", c => c.room("shelter").ins().big("cat", { m: "shake" }).pop("didn't", "box", "r", "NO BOX")]],
  [["", c => c.room("shelter").ins().big("catinbox", { t: "sleep" }).pop("calmed", "heart")]],
  [["", c => c.ins().big("catinbox", { t: "sleep", from: "no" }).pop("warm", "fire")], ["hotter", c => c.close().who("YOU", 0, "overwhelmed").pop("hotter", "thermo")]],
  [["", c => c.ins().big("catinbox", { t: "smile" }).stream("fire", { a: [-0.5, 0.8], b: [0.5, 1.9], s: 0.2, n: 5, w: 0.5, z: 1.8 })]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "point" }).pop("weird", "bang")], ["isn't", c => c.room("lab").ins().big("fakebox", { m: "still" })]],
  [["", c => c.room("lab").ins().big("fakebox", { m: "still", from: "no", s: 1.05 }).pop("fake", "q", "t")]],
  [["", c => c.room("lab").ins().big("brain", {}).pop("box", "box", "r", "?")], ["good", c => c.room("lab").ins().big("fakebox", { m: "pulse" }).pop("enough", "tick", "t")]],
  [["", c => c.ins().big("catbed", {}).pop("stop", "cross")], ["keep", c => c.mid().who("YOU", -0.6, "content").big("catinbox", { x: 0.55, y: 1.0, s: 1.2 }).pop("box", "heart", "t")]],
]);
