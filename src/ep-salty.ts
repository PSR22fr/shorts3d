// Why chips make you thirsty
import data from "./words-salty.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe2b8" }, { couch: ["laugh_room"], blood: ["blush_inside"], brain: ["babymem_brain"], lab: LAB, bar: ["stitch_diner", T], lake: ["lake"] }, [
  [["", c => c.close().who("YOU", -0.3, "chew").big("chips", { x: 0.6, y: 1.2, s: 0.95 })], ["lake", c => c.room("lake").mid().who("YOU", 0, "overwhelmed", { m: "shake" }).pop("lake", "glass", "r", "", 1.3)]],
  [["", c => c.close().who("YOU", 0, "thinking").pop("mouth", "mouthshut").pop("dry", "cross", "l")], ["fight", c => c.room("blood").ins().big("saltman", { m: "shake" }).hit("fight", 0.7).pop("blood", "redcell", "l", "shock")]],
  [["", c => c.room("blood").ins().big("raindrop", {}).pop("salty", "saltman", "r", "smile")], ["right", c => c.room("blood").ins().big("raindrop", { from: "no" }).pop("right", "tick")]],
  [["", c => c.room("blood").ins().stream("saltman", { a: [-0.9, 1.2], b: [0.9, 1.4], s: 0.45, n: 5, w: 0.3 }).hit("salt", 0.5).pop("much", "bang")]],
  [["", c => c.room("blood").ins().big("saltman", { x: 0.28, s: 0.55 }).stream("drop", { a: [-0.6, 1.3], b: [0.2, 1.3], s: 0.18, n: 6, sp: 0.045 })], ["cells", c => c.room("blood").ins().big("cell5", { t: "smile", x: -0.2, s: 0.65 }).stream("drop", { a: [-0.1, 1.3], b: [0.7, 1.6], s: 0.17, n: 5 })]],
  [["", c => c.room("blood").ins().big("cell5", { t: "dry", from: "no", m: "shake", s: 0.95 - 0.2 * c.e })], ["brain", c => c.room("brain").ins().big("brain", { m: "shake" }).hit("freaks", 0.6).pop("freaks", "bang").alarm()]],
  [["", c => c.room("brain").low().who("FIRE", 0, "suspicious", { arm: "point" })], ["check", c => c.room("lab").ins().big("thermo", {}).pop("salty", "saltman", "r", "smile")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("percent", "tag", "r", "1-2%", 1.2)], ["set", c => c.room("brain").close().who("FIRE", 0, "yell", { m: "shake" }).pop("off", "bell")]],
  [["", c => c.room("brain").ins().big("smokealarm", { m: "shake" }).alarm()], ["thirsty", c => c.close().who("YOU", 0, "dazed", { arm: "chest" }).pop("thirsty", "glass")]],
  [["", c => c.room("blood").ins().big("kidneys", {})], ["stop", c => c.room("blood").ins().big("kidneys", { from: "no", m: "shake" }).pop("pee", "peedrop", "r", "sad").pop("stop", "cross", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha")], ["drink", c => c.close().who("YOU", 0, "relief").pop("drink", "glass").pop("minutes", "clock", "l")], ["before", c => c.room("blood").ins().big("raindrop", { t: "sleep", s: 0.6 }).pop("blood", "snail")]],
  [["", c => c.room("brain").ins().big("brain", { m: "tilt" }).pop("guessing", "ball")]],
  [["", c => c.room("bar").mid().who("P3", 0.7, "slygrin", { arm: "reach" }).who("YOU", -0.6, "delighted").big("peanuts", { x: 0.1, y: 1.0, s: 0.6 })], ["never", c => c.room("bar").close().who("YOU", 0, "deadpan").pop("gift", "peanuts", "r").pop("never", "cross", "l")]],
]);
