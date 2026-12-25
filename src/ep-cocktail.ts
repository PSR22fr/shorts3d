// Why you always hear your own name
import data from "./words-cocktail.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ecd8f4" }, { party: ["voice_party"], brain: ["babymem_brain"], ear: ["ring_ear"], lab: LAB, bed: ["bedside"] }, [
  [["", c => c.room("party").mid().crowd(["P0", "P1", "P2", "P3", "P4", "GRN"], ["laugh", "yell"], "jump", undefined, 0.6)], ["can't", c => c.room("party").close().who("YOU", 0, "overwhelmed").pop("hear", "sound5").pop("can't", "cross", "l")], ["somebody", c => c.room("party").mid().who("P1", -1.0, "slygrin").who("YOU", 0.8, "shock").pop("name", "bubble", "l", "...YOU...", 1.2).hit("name", 0.5)]],
  [["", c => c.room("lab").ins().big("bigear", {}).pop("on", "tick")], ["hides", c => c.room("brain").ins().big("brain", {}).pop("hides", "blanket")]],
  [["", c => c.room("ear").ins().stream("sound5", { a: [-1.0, 1.0], b: [0.7, 1.6], s: 0.36, n: 8, w: 0.6 })], ["ten", c => c.room("party").mid().crowd(["P0", "P1", "P2", "P3", "P4", "RED", "GRN"], ["yell", "laugh"], "jump", undefined, 0.6)]],
  [["", c => c.room("brain").ins().big("speaker5", {}).pop("one", "tag", "t", "1 VOICE", 1.1)], ["turns", c => c.room("brain").ins().big("knob", {}).pop("down", "arrowdown")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("cocktail", "tag", "t", "COCKTAIL PARTY EFFECT", 1.5)]],
  [["", c => c.room("brain").ins().big("trash", { t: "meh" }).pop("doesn't", "cross")], ["guard", c => c.room("brain").ins().big("guard", {}).hit("guard", 0.5).pop("door", "door")]],
  [["", c => c.room("brain").ins().big("guard", { s: 0.55, x: -0.28, from: "no" }).big("listcard", { x: 0.26, s: 0.55 })], ["fire", c => c.room("brain").ins().big("listcard", { from: "no" }).hit("name", 0.5)]],
  [["", c => c.room("lab").mid().who("P5", 0, "puzzled").pop("one", "bubble", "l", "BLAH", 1.1).pop("ignored", "bubble", "r", "BLAH", 1.1)]],
  [["", c => c.room("lab").close().who("P5", 0, "puzzled", {}).pop("name", "bubble", "r", "...YOU...", 1.2)]],
  [["", c => c.room("lab").mid().who("P0", -1.0, "bored").who("P2", 0, "shock").who("P4", 1.0, "bored").pop("three", "tag", "t", "1 IN 3", 1.2)], ["perfect", c => c.room("brain").ins().big("guard", { t: "" }).pop("perfect", "moon")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" }).pop("asleep", "moon", "t")], ["name", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("name", "bubble", "r", "YOU", 1.1)]],
  [["", c => c.room("bed").ins().big("babys7", { t: "smile" }).pop("five", "tag", "t", "5 MONTHS", 1.1)]],
  [["", c => c.room("party").close().who("YOU", 0, "smug").pop("heard", "bigear")], ["talking", c => c.room("party").close().crowd(["P1", "P3"], ["slygrin", "laugh"], undefined, "chest", 1.1).pop("you", "bubble", "t", "SHHH", 1.2)]],
]);
