// Why you always have room for dessert
import data from "./words-dessert.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [3, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.2];
export default make(data, { disc: "#ffe0ea" }, { dine: ["burp_dining", T], belly: ["burp_inside"], brain: ["babymem_brain"], lab: LAB, cafe: ["blush_cafe", T], cave: ["jerk_tree"] }, [
  [["", c => c.mid().who("YOU", -0.3, "overwhelmed", { arm: "chest" }).big("pasta", { x: 0.7, y: 1.1, s: 0.8 })], ["somebody", c => c.mid().who("YOU", -0.6, "awe").who("CHEF", 0.75, "grin", { arm: "up" }).pop("cake", "cake", "r", "", 1.6)]],
  [["", c => c.close().who("YOU", 0, "delighted", { arm: "up" }).pop("room", "cake")], ["how", c => c.close().who("YOU", 0, "puzzled", { arm: "shrug" }).pop("how", "q")]],
  [["", c => c.room("belly").ins().big("belly", { t: "0.5", x: -0.27, s: 0.55 }).big("belly", { t: "0.1", x: 0.27, s: 0.55 }).pop("stomach", "cross", "r")], ["brain", c => c.room("brain").ins().big("brain", { m: "tilt" }).pop("acts", "cake")]],
  [["", c => c.close().who("YOU", 0, "chew").pop("bite", "pasta")], ["little", c => c.close().who("YOU", 0, "bored").pop("little", "greypasta")]],
  [["", c => c.room("brain").ins().big("brain", {}).big("pasta", { x: 0.3, y: 1.0, s: 0.45, z: 1.8 })], ["done", c => c.room("brain").ins().big("greypasta", { m: "still" })], ["full", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("full", "bubble", "r", "FULL!", 1.3)]],
  [["", c => c.room("belly").ins().big("belly", { t: "0.55" }).pop("not", "cross")], ["just", c => c.close().who("YOU", 0, "unamused", { arm: "fold" }).pop("pasta", "greypasta", "r", "", 1.3)]],
  [["", c => c.room("cafe").ins().big("cake", { from: "t" }).pop("sweet", "star").pop("new", "star", "l")], ["brain", c => c.room("brain").ins().big("bigbutton", { from: "b" }).big("hand", { y: 1.95, s: 0.55, z: 1.85, rz: Math.PI, from: "t", to: [0, 1.7] }).hit("reset", 0.6)]],
  [["", c => c.room("belly").ins().big("belly", { t: "0.9", m: "shake" })], ["relax", c => c.room("belly").ins().big("belly", { t: "dessert", from: "no", m: "pulse", s: 1.05 }).pop("relax", "cake")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "thinking", { arm: "point" }).big("mouse", { x: 0.55, y: 0.9, s: 1 })], ["cells", c => c.room("brain").ins().big("neuron", {}).pop("full", "bubble", "r", "FULL", 1.2)], ["also", c => c.room("brain").ins().big("neuron", { t: "sugar", from: "no", m: "pulse" }).pop("sugar", "sugar", "r", "", 1.3).hit("give", 0.4)]],
  [["", c => c.room("cave").mid().crowd(["P1", "P4", "P0"], ["chew", "smile"], undefined, undefined, 0.9).pop("healthy", "heart")], ["different", c => c.room("cave").ins().big("carrot", { x: -0.3, s: 0.45 }).big("apple", { x: 0.28, s: 0.45, t: "smile" }).big("fish", { y: 1.75, s: 0.4 }).pop("vitamins", "tag", "t", "VITAMINS", 0.9)]],
  [["", c => c.room("cafe").mid().big("buffet", { x: 0.3, y: 1.0, s: 1.7, m: "still" }).who("YOU", -0.9, "delighted", { m: "walk", to: 0.4, z: 1.6 }).pop("lose", "bang")]],
  [["", c => c.close().who("YOU", 0, "sheepish").pop("greedy", "cross")], ["your", c => c.room("belly").ins().big("belly", { t: "dessert" }).pop("real", "tick").pop("dessert", "cake", "l")]],
  [["", c => c.room("brain").ins().big("brain", { m: "pulse" }).big("cake", { y: 1.25, s: 0.4, z: 1.8, m: "tilt" })], ["head", c => c.room("cafe").close().who("YOU", 0, "smug_content", { arm: "chest" }).pop("head", "cake", "t", "", 1.2)]],
]);
