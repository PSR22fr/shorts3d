// Why eggs go hard when you heat them
import data from "./words-eggcook.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#fff0b8" }, { home: ["breath_kitchen", T], in: ["shower_head"], lab: LAB }, [
  [["", c => c.ins().big("icecube", { t: "shock" }).stream("drop", { a: [0, 1.0], b: [0, 0.5], s: 0.17, n: 4, w: 0.5 })], ["egg", c => c.ins().big("eggpan", {}).pop("hard", "bang")], ["make", c => c.close().who("YOU", 0, "confused", { arm: "shrug" }).pop("sense", "q")]],
  [["", c => c.room("lab").ins().big("egg", {}).pop("water", "drop")], ["protein", c => c.room("in").ins().stream("protein", { a: [-0.7, 1.0], b: [0.7, 1.8], s: 0.4, n: 6, w: 0.5 })]],
  [["", c => c.room("in").ins().big("protein", { t: "string", m: "still" })], ["rolled", c => c.room("in").ins().big("protein", { m: "spin", from: "no" }).pop("ball", "tick")]],
  [["", c => c.room("in").ins().stream("protein", { a: [-0.8, 1.3], b: [0.8, 1.5], s: 0.42, n: 5, w: 0.6, t: "sleep" })], ["runny", c => c.ins().big("eggpan", { t: "raw" })]],
  [["", c => c.ins().big("fire", { m: "shake" }).pop("heat", "thermo")], ["shaking", c => c.room("in").ins().big("protein", { t: "shock", m: "shake" }).hit("shaking", 0.5)], ["unroll", c => c.room("in").ins().big("protein", { t: "string", from: "no", m: "shake" })]],
  [["", c => c.room("in").ins().stream("protein", { a: [-0.6, 0.9], b: [0.6, 1.9], s: 0.5, n: 6, w: 0.5, t: "string" })], ["grab", c => c.room("in").ins().big("protein", { t: "net", s: 0.7, m: "pulse", from: "no" }).hit("grab", 0.6)]],
  [["", c => c.room("in").ins().big("protein", { t: "net", from: "no", m: "still" }).pop("net", "tick")], ["water", c => c.room("in").ins().big("protein", { t: "net", from: "no", m: "still", s: 1.05 }).big("raindrop", { t: "shock", y: 1.35, s: 0.3, z: 1.8 }).pop("trapped", "lock")]],
  [["", c => c.ins().big("boiledt7", {}).pop("boiled", "egg")]],
  [["", c => c.room("in").ins().big("protein", { t: "net", s: 0.95 - 0.35 * c.e, from: "no", m: "shake" }).stream("drop", { a: [0, 1.3], b: [0, 0.6], s: 0.17, n: 6, w: 0.7 })], ["rubbery", c => c.ins().big("ball5", { m: "bob" }).pop("rubbery", "egg")]],
  [["", c => c.ins().big("eggpan", {}).pop("cool", "flake").pop("raw", "cross", "l")], ["strings", c => c.room("in").ins().big("protein", { t: "net", from: "no", m: "shake" })]],
  [["", c => c.room("lab").mid().crowd(["SCI", "P5"], ["joy", "awe"], undefined, "up", 0.9).pop("fifteen", "tag", "t", "2015", 1.1)], ["pull", c => c.room("lab").ins().big("eggpan", { t: "raw" }).pop("apart", "bang")]],
  [["", c => c.room("lab").ins().big("acid", { t: "#7ee08a" })], ["machine", c => c.room("lab").ins().big("spinner", { m: "shake" }).pop("fast", "spark")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smug", { arm: "point" }).pop("uncook", "tick")], ["just", c => c.close().who("YOU", 0, "disgust", { arm: "chest" }).pop("eat", "eggpan", "r", "raw", 1.2).pop("can't", "cross", "l")]],
]);
