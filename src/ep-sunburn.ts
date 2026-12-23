// What a sunburn really is
import data from "./words-sunburn.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd0a8" }, { beach: ["lake"], skin: ["sweat_skin"], lab: LAB, home: ["grey_home", T] }, [
  [["", c => c.room("beach").mid().who("YOU", -0.4, "relief", { arm: "up" }).big("sunevil", { x: 0.9, y: 2.3, s: 1.1 })], ["tomato", c => c.room("beach").ins().big("tomato", { m: "shake" }).hit("tomato", 0.6)]],
  [["", c => c.room("beach").low().big("sunevil", { s: 1.2, y: 1.6 }).pop("cook", "cross")], ["creepier", c => c.room("skin").low().spot().big("cell5", { t: "evil", s: 1, y: 1.4 })]],
  [["", c => c.room("beach").ins().stream("uvray", { a: [-0.9, 2.3], b: [0.6, 0.8], s: 0.4, n: 6, w: 0.4 })], ["dna", c => c.room("skin").ins().big("dna", { m: "shake" }).hit("break", 0.8).pop("dna", "bang")]],
  [["", c => c.room("skin").ins().big("cell5", {}).pop("check", "lens")], ["bad", c => c.room("skin").ins().big("cell5", { t: "sad", from: "no" }).pop("bad", "dna").pop("brave", "medal", "l", "BRAVE")]],
  [["", c => c.room("skin").ins().big("cell5", { t: "sad", s: 0.95 - 0.5 * c.e, from: "no", m: "shake" }).puff("destroy").hit("destroy", 0.7)], ["dangerous", c => c.room("skin").ins().big("cell5", { t: "evil" }).pop("dangerous", "cross")]],
  [["", c => c.room("skin").ins().stream("redcell", { a: [-1.2, 1.2], b: [1.1, 1.4], s: 0.4, n: 8, w: 0.5, sp: 0.045 })], ["red", c => c.room("home").close().who("YOU", 0, "pained", { m: "shake" }).pop("red", "tomato").pop("heat", "fire", "l")]],
  [["", c => c.room("home").ins().big("clock", {})], ["dinner", c => c.room("home").close().who("YOU", 0, "shock").pop("dinner", "burrito").pop("dinner", "tomato", "l")]],
  [["", c => c.room("skin").ins().stream("cell5", { a: [0, 1.0], b: [0.4, 2.2], s: 0.35, n: 7, w: 0.7, t: "dry" })], ["peeling", c => c.room("home").close().who("YOU", 0, "disgust", { arm: "chest" }).pop("peeling", "bang")]],
  [["", c => c.room("beach").close().who("YOU", 0, "smug").pop("warning", "bang")], ["umbrellas", c => c.room("skin").ins().big("dna", { y: 0.95, s: 0.55 }).big("brolly", { y: 1.65, s: 0.6, z: 1.8, from: "t" })]],
  [["", c => c.room("beach").ins().big("cloud", {}).pop("save", "cross")], ["right", c => c.room("beach").ins().big("cloud", { y: 1.7, s: 0.6, from: "no" }).stream("uvray", { a: [-0.5, 2.3], b: [0.4, 0.7], s: 0.32, n: 5, w: 0.3, z: 1.8 })]],
  [["", c => c.room("beach").ins().big("sunscreen", {})], ["two", c => c.room("beach").ins().big("clock", { t: "2 HRS" }).pop("hours", "sunscreen")]],
  [["", c => c.room("home").close().who("YOU", 0, "awkward", { arm: "chest" }).pop("peel", "cross")], ["skin", c => c.room("skin").ins().big("cell5", { t: "shock" }).pop("ready", "clock")]],
  [["", c => c.room("home").ins().big("slice", {}).pop("toast", "cross")], ["crime", c => c.room("home").mid().who("YOU", 0, "deadpan").who("W", 1.0, "stern", { arm: "point" }).big("tape", { y: 1.0, s: 1.3, z: 1.7 }).hit("scene", 0.6)]],
]);
