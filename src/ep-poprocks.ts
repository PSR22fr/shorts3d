// Why popping candy pops
import data from "./words-poprocks.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd8ec" }, { shop: ["blush_cafe", T], mouth: ["breath_mouth"], fact: ["grey_factory"], lab: LAB, home: ["burp_living"] }, [
  [["", c => c.close().who("YOU", 0, "delighted").stream("candyrock", { a: [0.6, 2.2], b: [0, 1.3], s: 0.2, n: 5 })], ["war", c => c.room("mouth").ins().big("candyrock", { t: "pop", m: "shake" }).hit("war", 0.8).alarm()]],
  [["", c => c.room("mouth").ins().stream("candyrock", { a: [-0.5, 1.0], b: [0.5, 1.8], s: 0.4, n: 6, w: 0.5, t: "pop" }).hit("pop", 0.4).hit("crackle", 0.6)], ["what's", c => c.close().who("YOU", 0, "puzzled").pop("what's", "q")], ["air:1", c => c.room("lab").ins().big("foam", { m: "pulse" })]],
  [["", c => c.room("fact").ins().big("sugar", {})], ["melted", c => c.room("fact").ins().big("pot", { m: "shake" }).stream("fire", { a: [0, 0.8], b: [0, 1.0], s: 0.25, w: 0.5 }).pop("hot", "thermo")]],
  [["", c => c.room("fact").ins().big("pump", { m: "shake" })], ["soda", c => c.room("fact").ins().big("soda", { m: "shake" }).pop("fizzy", "foam")]],
  [["", c => c.room("fact").ins().big("pump", { m: "pulse" }).hit("really", 0.4)], ["forty", c => c.room("lab").close().who("SCI", 0, "overwhelmed", { m: "shake" }).pop("forty", "tag", "r", "40x", 1.3)]],
  [["", c => c.room("fact").ins().big("candyrock", { t: "sleep" }).pop("cools", "flake")], ["trapped", c => c.room("fact").ins().big("candyrock", { t: "angry", from: "no", m: "shake" }).pop("bubbles", "lock")]],
  [["", c => c.room("fact").ins().big("pump", { m: "tilt" })], ["cracks", c => c.room("fact").ins().stream("candyrock", { a: [0, 2.2], b: [0, 0.8], s: 0.3, n: 8, w: 0.6, sp: 0.045 }).hit("cracks", 0.8)]],
  [["", c => c.room("lab").ins().big("lens", {}).big("candyrock", { x: -0.09, y: 1.33, s: 0.5, z: 1.75 }).pop("angry", "bang").hit("waiting", 0.3)]],
  [["", c => c.room("mouth").ins().big("candyrock", { t: "shock" }).stream("drop", { a: [0, 2.2], b: [0, 1.5], s: 0.18, w: 0.4 })], ["bursts", c => c.room("mouth").ins().big("candyrock", { t: "pop", from: "no", m: "shake" }).hit("pop", 1).puff("bursts")]],
  [["", c => c.close().who("YOU", 0, "aha").pop("hearing", "phones").pop("candy", "cross", "l")], ["escape", c => c.room("mouth").ins().stream("foam", { a: [0, 0.8], b: [0, 2.2], s: 0.28, n: 8, w: 0.5, sp: 0.05 }).pop("escape", "dooropen")]],
  [["", c => c.room("home").ins().big("soda", { x: -0.27, s: 0.55 }).big("candyrock", { x: 0.27, s: 0.5 }).pop("stomach", "cross", "t")], ["that's", c => c.room("home").close().who("P5", 0, "unimpressed", { arm: "fold" }).pop("rumor", "tag", "r", "RUMOR", 1.2)], ["burp", c => c.room("home").close().who("YOU", 0, "relief_open").pop("burp", "bubble", "r", "BUUURP", 1.5).hit("burp", 0.7)]],
  [["", c => c.room("home").mid().crowd(["ORA", "B", "TEACH", "W"], ["terror", "alarmed"], "shake", undefined, 1)], ["phone", c => c.room("home").ins().big("phone", { t: "HELP", m: "shake" }).pop("candy", "candyrock")]],
  [["", c => c.close().who("YOU", 0, "relief").pop("relax", "heart")], ["exploding", c => c.ins().big("candyrock", { t: "pop", m: "pulse" }).hit("exploding", 0.8)]],
]);
