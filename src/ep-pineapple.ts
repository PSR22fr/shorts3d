// Why pineapple bites back
import data from "./words-pineapple.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#ffe9a8", day: "#cfeef4" }, { beach: ["timefly_beach"], mouth: ["breath_mouth"], lab: LAB, kitchen: ["funnybone_kitchen", [2.8, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], belly: ["foodcoma_inside"] }, [
  [["", c => c.mid().who("YOU", -0.4, "delighted", { m: "sit" }).big("pineapple", { x: 0.65, y: 1.2, s: 1.2 }).stream("pineslice", { a: [0.6, 1.3], b: [-0.4, 1.2], s: 0.25, n: 3 })], ["tongue", c => c.room("mouth").ins().big("tongue", { t: "sore", m: "shake" }).hit("sting", 0.7).pop("sting", "lightning")]],
  [["", c => c.close().who("YOU", -0.2, "chew").pop("eating", "pineslice")], ["pineapple:1", c => c.ins().big("pineapple", { t: "bite", m: "shake" }).hit("you", 0.9).pop("you", "bang")]],
  [["", c => c.close().who("YOU", -0.4, "terror", { m: "shake" }).big("pineapple", { t: "bite", x: 0.55, s: 1, from: "no" })]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "smile", { arm: "point" }).big("pineapple", { x: 0.6, s: 1.3, y: 1.4 }).pop("bromelain", "tag", "r", "BROMELAIN", 1.1)], ["cut", c => c.room("lab").ins().big("steak", { m: "shake" }).stream("snipper", { a: [-0.6, 1.9], b: [0.4, 1.0], s: 0.25, n: 4 })]],
  [["", c => c.room("lab").ins().big("snipper", { m: "tilt" }).pop("scissors", "snipper", "l").pop("scissors", "snipper", "r")]],
  [["", c => c.room("mouth").ins().big("tongue", { from: "b" })], ["cheeks", c => c.room("mouth").ins().big("mouthshut", { m: "pulse" })], ["protein", c => c.room("mouth").ins().big("steak", { s: 0.7 }).pop("protein", "bang", "r")]],
  [["", c => c.room("mouth").ins().big("mouthshut", {}).big("pineslice", { x: -0.35, y: 1.7, s: 0.4, z: 1.8, to: [0, 1.25] })], ["scissors", c => c.room("mouth").ins().big("tongue", { from: "no" }).stream("snipper", { a: [-0.6, 1.8], b: [0.6, 1.0], s: 0.28, n: 5, sp: 0.04 }).pop("slimy", "crack", "r")]],
  [["", c => c.room("mouth").ins().big("tongue", { t: "sore", from: "no" }).stream("drop", { a: [0, 2.1], b: [0, 1.1], s: 0.2, w: 0.5, n: 6 })], ["burns", c => c.close().who("YOU", 0, "pained", { m: "shake" }).pop("burns", "fire").hit("burns", 0.7)]],
  [["", c => c.room("kitchen").mid().who("CHEF", -0.5, "grin", { arm: "up" }).big("pineapple", { x: 0.6, y: 1.35, s: 0.9 })], ["tough", c => c.room("kitchen").ins().big("steak", { m: "shake" })], ["soft", c => c.room("kitchen").ins().big("steak", { t: "soft", from: "no" }).pop("soft", "heart")]],
  [["", c => c.close().who("YOU", 0, "alarmed").pop("melt", "drop").pop("don't", "q", "l")], ["because", c => c.low().spot().who("YOU", 0, "determined", { arm: "fist" }).pop("win", "medal", "r", "WIN").hit("win", 0.4)]],
  [["", c => c.room("belly").ins().big("acid", { m: "pulse", s: 0.8 }).stream("snipper", { a: [-0.5, 2.0], b: [0, 1.2], s: 0.22, n: 3, spin: true }).pop("wrecks", "cross")], ["mouth", c => c.room("mouth").ins().big("tongue", { t: "sore" })], ["new", c => c.room("mouth").ins().big("tongue", { from: "no", m: "pulse" }).pop("fast", "tick").pop("skin", "star", "l")]],
  [["", c => c.close().who("YOU", 0, "thinking").pop("stop", "q")], ["grill", c => c.ins().big("grill", { y: 1.1, m: "still" }).big("pineslice", { y: 1.45, s: 0.45, z: 1.75 })], ["breaks", c => c.ins().big("snipper", { t: "sad", m: "shake" }).pop("breaks", "crack").hit("breaks", 0.5)]],
  [["", c => c.room("kitchen").ins().big("tin", { from: "r" })], ["barely", c => c.room("kitchen").close().who("YOU", 0, "chew").pop("stings", "tick")]],
  [["", c => c.close().who("YOU", -0.4, "sad").big("pineapple", { t: "sad", x: 0.55, s: 1 })], ["bit", c => c.close().who("YOU", -0.4, "vexed", { arm: "point" }).big("pineapple", { t: "bite", x: 0.55, s: 1, from: "no", m: "shake" }).hit("bit", 0.7)]],
]);
