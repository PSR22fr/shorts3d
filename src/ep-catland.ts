// How cats land on their feet
import data from "./words-catland.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d6e6ff", day: "#cfe4fa" }, { sky: ["parkbg"], lab: LAB, home: ["laugh_room"], old: ["knuckles_exam", T] }, [
  [["", c => c.room("sky").mid().big("fallcat", { y: 3.0, s: 1.6, to: [0, 1.9], from: "no" })], ["lands", c => c.room("sky").ins().big("fallcat", { t: "2" }).hit("feet", 0.8)], ["nothing", c => c.room("sky").close().who("YOU", 0, "confused", { arm: "shrug" }).pop("push", "q")]],
  [["", c => c.room("home").close().who("YOU", 0, "awkward", { arm: "up" }).pop("don't", "cross")], ["scientists", c => c.room("lab").close().who("SCI", 0, "sheepish").pop("did", "cat")]],
  [["", c => c.room("old").mid().who("B", -0.7, "determined", { arm: "reach" }).big("fallcat", { x: 0.5, y: 1.8, s: 1.1 }).pop("nineties", "tag", "t", "1890s", 1.1)], ["confused", c => c.room("old").close().crowd(["B", "SCI"], ["confused", "shock"], undefined, "chest", 0.9).pop("smart", "q", "t")]],
  [["", c => c.room("lab").ins().big("ball", {}).pop("spinning", "spin5").pop("spinning", "cross", "l")]],
  [["", c => c.room("lab").ins().big("cat", {}).pop("cheats", "bang")], ["bends", c => c.room("lab").ins().big("fallcat", { t: "1" }).pop("two", "tag", "t", "2 HALVES", 1.1)]],
  [["", c => c.room("sky").ins().big("fallcat", { m: "still" }).pop("front", "tag", "t", "TUCK", 1)], ["turns", c => c.room("sky").ins().big("fallcat", { t: "1", from: "no" }).hit("fast", 0.5).pop("fast", "spin5", "l")]],
  [["", c => c.room("sky").ins().big("fallcat", { t: "1", from: "no" }).pop("swaps", "tag", "t", "SWAP", 1)], ["catches", c => c.room("sky").ins().big("fallcat", { t: "2", from: "no" }).hit("catches", 0.6).pop("up", "tick")]],
  [["", c => c.room("lab").ins().big("spring5", {}).pop("bendy", "tick")], ["collarbone", c => c.room("lab").ins().big("bone", {}).pop("no", "cross")]],
  [["", c => c.room("lab").ins().big("bigear", {}).pop("down", "arrowdown")]],
  [["", c => c.room("lab").ins().big("clock", { t: "< 1 SEC" }).hit("second", 0.5)]],
  [["", c => c.room("home").ins().big("kittens", {}).pop("weeks", "clock")]],
  [["", c => c.room("home").ins().big("fallcat", { t: "2", m: "shake" }).pop("hurt", "bang")], ["close", c => c.room("home").ins().big("window", {}).pop("close", "lock")]],
  [["", c => c.room("sky").ins().big("fallcat", { t: "2" }).pop("moves", "medal", "r", "10/10")], ["wings", c => c.room("sky").ins().big("wings", { y: 1.45, s: 0.8 }).big("fallcat", { y: 1.2, s: 0.7, z: 1.75 }).pop("wings", "cross", "t")]],
]);
