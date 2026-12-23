// Why fresh bread smells so good
import data from "./words-breadsmell.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0b0" }, { shop: ["bakery"], kitchen: ["breath_kitchen", T], in: ["shower_head"], brain: ["babymem_brain"], lab: LAB, granny: ["grey_home", T] }, [
  [["", c => c.room("shop").mid().who("YOU", -0.3, "awe", { m: "walk" }).stream("stinky", { a: [1.2, 2.2], b: [0, 1.7], s: 0.28, t: "nice", n: 5 }).hit("stop", 0.5)], ["nose", c => c.room("shop").close().who("YOU", 0, "dazed").pop("nose", "nose", "r", "", 1.2)]],
  [["", c => c.room("shop").ins().big("loaf", {}).stream("stinky", { a: [0, 1.6], b: [0, 2.3], s: 0.2, w: 0.5, t: "nice" }).pop("good", "heart")]],
  [["", c => c.room("kitchen").ins().big("dough", {}).pop("nothing", "cross")], ["sour", c => c.room("kitchen").ins().big("dough", { t: "meh", from: "no" }).pop("sour", "lemon", "r", "meh")], ["sad", c => c.room("kitchen").ins().big("dough", { t: "sad", from: "no" })]],
  [["", c => c.room("kitchen").ins().big("bakeoven", {}).pop("hot", "thermo")]],
  [["", c => c.room("in").ins().big("sugar", { x: -0.7, s: 0.55, to: [-0.24, 1.25], from: "no" }).big("protein", { x: 0.7, s: 0.55, to: [0.24, 1.25], from: "no" }).hit("crashing", 0.8).pop("crashing", "bang", "t")], ["hundreds", c => c.room("in").ins().stream("stinky", { a: [0, 1.1], b: [0, 2.0], s: 0.25, n: 10, w: 0.8, t: "nice", sp: 0.045 })]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "point" }).pop("maillard", "tag", "r", "MAILLARD", 1.3)], ["steak", c => c.room("lab").ins().big("steak", { x: -0.3, s: 0.42 }).big("mug", { x: 0, y: 1.6, s: 0.4 }).big("slice", { x: 0.3, s: 0.42 })]],
  [["", c => c.room("lab").close().who("SCI", 0, "awe").pop("strong", "nose")], ["tiny", c => c.room("lab").ins().big("glass", {}).big("drop", { y: 2.0, s: 0.2, z: 1.8, to: [0, 1.6], from: "no" })]],
  [["", c => c.room("lab").ins().big("popped", { m: "shake" }).pop("popcorn", "loaf")]],
  [["", c => c.room("kitchen").ins().stream("microbe", { a: [-0.6, 1.0], b: [0.5, 1.6], s: 0.36, n: 5, t: "#ffd23d,smile" }).pop("yeast", "tag", "t", "YEAST", 1)], ["sugar", c => c.room("kitchen").ins().big("sugar", {}).pop("flavor", "star")]],
  [["", c => c.room("brain").ins().big("brain", {})], ["memories", c => c.room("brain").ins().big("brain", { from: "no", m: "pulse" }).pop("memories", "photo").pop("feelings", "heart", "l")]],
  [["", c => c.room("shop").close().who("YOU", 0, "relief").pop("sniff", "loaf")], ["grandma's", c => c.room("granny").mid().who("TEACH", 0.6, "delighted", { arm: "reach" }).who("YOU", -0.6, "joy", { s: 0.8 }).pop("kitchen", "loaf", "t")]],
  [["", c => c.room("shop").mid().who("CHEF", 0, "slygrin", { arm: "reach" }).pop("bread", "loaf").pop("bread", "cross", "l")]],
  [["", c => c.room("granny").close().who("YOU", 0, "awe", { arm: "chest" }).pop("childhood", "photo", "r", "", 1.2)], ["butter", c => c.room("shop").ins().big("slice", {}).pop("butter", "heart")]],
]);
