// Why cats make biscuits
import data from "./words-knead.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.4, 0.45, 0.9, "#e8352b", 0, 0.22, 0.2];
export default make(data, { disc: "#f2dcc0" }, { home: ["laugh_room", T], den: ["bruise_living"], lab: LAB, wild: ["butterflies_jungle"], brain: ["babymem_brain"], paw: ["bruise_skin"] }, [
  [["", c => c.mid().who("YOU", -0.4, "smile", { m: "sit" }).big("kneadcat", { x: 1.6, y: 1.0, s: 1, to: [0.45, 1.0], from: "no" })], ["making", c => c.ins().big("kneadcat", { t: c.k % 16 < 8 ? "a" : "b", from: "no", m: "still" }).pop("biscuits", "biscuit", "r", "", 1.2)]],
  [["", c => c.ins().big("kneadcat", { t: c.k % 12 < 6 ? "a" : "b", from: "no", m: "still" }).stream("biscuit", { a: [0.5, 1.0], b: [0.4, 2.1], s: 0.2, n: 3 })], ["claws", c => c.close().who("YOU", 0, "pained", { m: "shake" }).pop("claws", "paw", "r", "x", 1.2)], ["ouch", c => c.close().who("YOU", 0, "yell", { arm: "up" }).pop("ouch", "bang", "l").hit("ouch", 0.8)]],
  [["", c => c.close().who("YOU", -0.4, "confused").big("kneadcat", { x: 0.55, s: 0.9, y: 1.1, t: c.k % 16 < 8 ? "a" : "b", from: "no" }).pop("going", "q")]],
  [["", c => c.room("den").ins().big("kittens", { from: "l" })], ["push", c => c.room("den").ins().big("kittens", { from: "no", m: "pulse" }).pop("milk", "milk")]],
  [["", c => c.room("brain").ins().big("brain", { m: "pulse" })], ["warm", c => c.room("brain").ins().big("brain", { from: "no" }).pop("warm", "sun", "l").pop("safe", "heart", "t").pop("full", "milk", "r")]],
  [["", c => c.room("den").ins().big("kneadcat", { s: 0.4 + 0.55 * c.e, from: "no" })], ["lap", c => c.close().who("YOU", 0, "awe", { arm: "chest" }).pop("mom", "tag", "r", "MOM", 1.2)]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "smile", { arm: "point" }).big("kneadcat", { x: 0.5, y: 1.3, s: 1.2 })], ["paws", c => c.room("lab").ins().big("paw", { from: "b" }).stream("steam", { a: [0, 1.2], b: [0, 2.1], s: 0.15, w: 0.5 })]],
  [["", c => c.ins().big("blanket", { m: "still" }).big("paw", { y: 1.25 + Math.abs(Math.sin(c.f * 0.2)) * 0.3, s: 0.55, z: 1.8, from: "no" })], ["mine", c => c.close().who("YOU", 0, "unamused").pop("mine", "tag", "r", "MINE", 1.2).pop("mine", "paw", "l").hit("mine", 0.4)]],
  [["", c => c.close().who("YOU", 0, "thinking").pop("can't", "nose")], ["other", c => c.ins().big("cat", { m: "tilt" }).stream("steam", { a: [-0.6, 0.9], b: [0, 1.2], s: 0.2 }).pop("can", "bang")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("wild", "leaf")], ["wild", c => c.room("wild").ins().big("kneadcat", { t: c.k % 14 < 7 ? "a" : "b", from: "no", m: "still" }).stream("leaf", { a: [-0.5, 1.0], b: [0.5, 1.7], s: 0.22, n: 4 })], ["soft", c => c.room("wild").ins().big("cat", { m: "pulse" }).pop("bed", "leaf")]],
  [["", c => c.close().who("YOU", -0.4, "blush").big("kneadcat", { x: 0.55, s: 0.9, y: 1.1 }).pop("love", "heart", "t")], ["safe", c => c.ins().big("kneadcat", { t: c.k % 16 < 8 ? "a" : "b", from: "no", m: "still" }).stream("heart", { a: [0, 1.4], b: [0, 2.2], s: 0.17, w: 0.5 })]],
  [["", c => c.close().who("YOU", 0, "vexed").pop("claws", "paw", "r", "x").pop("mad", "cross", "l")], ["just", c => c.ins().big("blanket", { from: "t" }).pop("lap", "tick")]],
  [["", c => c.close().who("YOU", 0, "biggrin").pop("congratulations", "medal", "r", "#1")], ["mom", c => c.close().who("YOU", 0, "sheepish").pop("mom", "tag", "l", "MOM", 1).pop("bed", "tag", "t", "BED", 1).pop("property", "tag", "r", "MINE", 1).hit("property", 0.5)]],
]);
