// Why one side of your nose is always blocked
import data from "./words-nostril.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#c8b8e8" }, { bed: ["bedside"], nose: ["runny_inside"], lab: LAB, day: ["happytears_home"], kitchen: ["coldhands_kitchen"] }, [
  [["", c => c.close().who("YOU", 0, "tired", { m: "sit" })], ["nose", c => c.ins().big("nose2", { t: "L", m: "shake" }).pop("blocked", "cross", "l")]],
  [["", c => c.close().who("YOU", 0, "vexed", { m: "sit" }).pop("over", "blanket")], ["now", c => c.ins().big("nose2", { t: "R", m: "shake" }).pop("other", "cross", "r").hit("other", 0.4)]],
  [["", c => c.room("lab").ins().big("nose2", {}).pop("broken", "cross")], ["taking", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("turns", "clock")]],
  [["", c => c.room("nose").ins().big("puffy", { t: "small" })], ["balloons", c => c.room("nose").ins().big("puffy", { from: "no", s: 0.6 + 0.4 * c.e, m: "pulse" }).stream("redcell", { a: [-0.8, 1.25], b: [-0.2, 1.25], s: 0.12, n: 4, w: 0.02 })]],
  [["", c => c.room("nose").ins().big("puffy", { x: -0.27, s: 0.6 * (0.5 + 0.5 * c.e) })], ["other", c => c.room("nose").ins().big("puffy", { x: -0.27, s: 0.6, from: "no" }).big("puffy", { t: "small", x: 0.27, s: 0.5 }).stream("breath", { a: [0.3, 0.6], b: [0.3, 2.2], s: 0.25, n: 4 })]],
  [["", c => c.room("lab").ins().big("clock", { m: "spin" })], ["swap", c => c.room("lab").ins().big("nose2", { t: c.k % 30 < 15 ? "L" : "R", from: "no" }).pop("cycle", "tag", "t", "NASAL CYCLE", 1.1)]],
  [["", c => c.room("day").close().who("YOU", 0, "unbothered")], ["cold", c => c.room("day").close().who("YOU", 0, "gloom", { m: "shake" }).stream("drop", { a: [0.1, 1.2], b: [0.2, 0.6], s: 0.14, n: 3 }).pop("cold", "thermo")], ["everything", c => c.room("nose").ins().big("puffy", { x: -0.25, s: 0.62, m: "pulse" }).big("puffy", { x: 0.27, s: 0.5, m: "pulse" })], ["shuts", c => c.ins().big("nose2", { t: "both", m: "shake" }).hit("completely", 0.7).pop("completely", "lock")]],
  [["", c => c.room("lab").close().who("YOU", 0, "puzzled").pop("why", "q")], ["air", c => c.room("nose").ins().big("nose2", {}).stream("breath", { a: [0, 0.7], b: [0, 2.1], s: 0.3, w: 0.35, n: 5 }).pop("dries", "cactus")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking")], ["rests", c => c.room("nose").ins().big("worker", { t: "sleep", x: -0.27, s: 0.52 }).stream("drop", { a: [-0.3, 2.1], b: [-0.3, 1.6], s: 0.13, n: 3 })], ["works", c => c.room("nose").ins().big("worker", { t: "sleep", x: -0.27, s: 0.52, from: "no" }).big("worker", { t: "smile", x: 0.27, s: 0.52, m: "shake" })]],
  [["", c => c.room("kitchen").close().who("YOU", 0, "content").pop("smell", "pizza", "r", "smile", 1.3)], ["fast", c => c.room("nose").ins().stream("breath", { a: [-0.9, 1.6], b: [0.9, 1.6], s: 0.4, sp: 0.07, n: 4 })], ["slow", c => c.room("nose").ins().stream("breath", { a: [-0.9, 1.2], b: [0.9, 1.2], s: 0.4, sp: 0.012, n: 4 }).pop("slow", "snail")]],
  [["", c => c.close().who("YOU", 0, "awe", { m: "sit" })], ["bottom", c => c.ins().big("nose2", { t: "R", rz: -1.2, m: "still" }).pop("fills", "drop")]],
  [["", c => c.close().who("YOU", 0, "idea", { m: "sit" })], ["top", c => c.ins().big("nose2", { t: "L", rz: -1.2, m: "still" }).pop("top", "tick")]],
  [["", c => c.room("lab").ins().big("nose2", { t: "sad" }).pop("lazy", "cross")], ["it's", c => c.room("nose").ins().big("worker", { x: -0.27, s: 0.55, m: "tilt" }).big("worker", { x: 0.27, s: 0.55, m: "tilt" }).pop("job", "heart", "t")]],
]);
