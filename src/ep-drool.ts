// Why you drool when you sleep
import data from "./words-drool.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d4e4f8", day: "#cfdcf5" }, { bed: ["bedside"], mouth: ["breath_mouth"], lab: LAB }, [
  [["", c => c.room("bed").ins().big("puddle", {}).hit("puddle", 0.5)], ["came", c => c.room("bed").close().who("YOU", 0, "disgust").pop("face", "drop")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" }).pop("drool", "drop", "t")]],
  [["", c => c.room("mouth").ins().stream("drop", { a: [-0.5, 2.0], b: [0.4, 0.8], s: 0.25, n: 7, w: 0.8 })], ["about", c => c.room("lab").ins().big("waterbottle", {}).hit("bottle's", 0.5)]],
  [["", c => c.room("lab").close().who("YOU", 0, "content").pop("swallowing", "tick")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" }).pop("hardly", "cross", "t")]],
  [["", c => c.room("bed").close().who("YOU", 0, "dazed").pop("floppy", "pillow")]],
  [["", c => c.room("lab").ins().big("arrowdown", {}).pop("gravity", "apple")], ["side", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" })], ["out", c => c.room("mouth").ins().stream("drop", { a: [0, 1.9], b: [0.3, 0.6], s: 0.35, n: 6, sp: 0.045 }).hit("out", 0.5)]],
  [["", c => c.room("lab").ins().big("nose", { m: "shake" }).pop("blocked", "lock")], ["breathe", c => c.room("mouth").ins().big("breath", { x: -0.5, to: [0.5, 1.3], from: "no" })]],
  [["", c => c.room("lab").ins().big("drop", { s: 0.7 }).pop("less", "arrowdown")], ["escape", c => c.room("mouth").ins().big("dooropen", {}).pop("escape", "drop")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile").pop("not", "tick")], ["relaxed", c => c.room("bed").close().who("YOU", 0, "relief").pop("relaxed", "heart")]],
  [["", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("suddenly", "bang").pop("doctor", "phone", "l", "DOCTOR")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "content", { m: "lie" }).pop("back", "tick", "t")]],
  [["", c => c.room("bed").ins().big("pillow8", { rz: Math.PI * c.e, m: "still", from: "no" }).hit("flip", 0.6)], ["like", c => c.room("bed").close().crowd(["YOU", "P1", "P4"], ["sheepish", "slygrin"], undefined, undefined, 1.0).pop("everyone", "puddle", "t", "", 1.1)]],
]);
