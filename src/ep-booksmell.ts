// Why old books smell so good
import data from "./words-booksmell.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#ecd8b8" }, { lib: ["library5"], lab: LAB, home: ["grey_home", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], wood: ["autumn"] }, [
  [["", c => c.room("lib").close().who("YOU", 0, "relief").pop("amazing", "oldbook")], ["dying", c => c.room("lib").ins().big("oldbook", { t: "sad" }).hit("dying", 0.6)]],
  [["", c => c.room("lib").close().who("SCI", 0, "sheepish", { arm: "shrug" }).pop("beautiful", "heart")]],
  [["", c => c.room("wood").ins().big("tree5", {}).pop("paper", "paper", "r", "PAPER")], ["cellulose", c => c.room("lab").ins().big("woodface", {}).pop("lignin", "molecule")]],
  [["", c => c.room("lib").ins().big("oldbook", { m: "shake" }).pop("slowly", "snail")], ["tiny", c => c.room("lib").ins().big("nose", {}).stream("stinky", { a: [-1.0, 0.6], b: [0.1, 1.2], s: 0.2, t: "nice", n: 5, z: 1.8 })]],
  [["", c => c.room("lib").ins().big("almond5", {}).pop("almonds", "tag", "t", "ALMONDS", 1.1)], ["sweet", c => c.room("lib").ins().big("cupcakes7", {})], ["vanilla", c => c.room("lib").ins().big("vanilla", {}).hit("vanilla", 0.3)]],
  [["", c => c.room("lab").ins().big("woodface", { x: -0.27, s: 0.5 }).big("vanilla", { x: 0.27, s: 0.5 }).pop("cousin", "heart", "t")]],
  [["", c => c.room("lib").ins().big("glue", {}).pop("ink", "paint5")], ["house", c => c.room("lib").ins().big("house5", { t: "" })]],
  [["", c => c.room("lib").mid().crowd(["P0", "P1", "P2", "P3"], ["thinking", "awe"], undefined, undefined, 0.8).pop("smell", "oldbook", "t")], ["chocolate", c => c.room("lib").ins().big("choco", {}).hit("chocolate", 0.5)]],
  [["", c => c.room("lib").ins().big("mug", {}).pop("coffee", "heart")]],
  [["", c => c.room("lab").ins().big("robot", {}).pop("sniffing", "nose").pop("old", "oldbook", "l")], ["trouble", c => c.room("lab").ins().big("oldbook", { t: "shock", m: "shake" }).pop("trouble", "bang")]],
  [["", c => c.room("lib").ins().big("book", {}).pop("new", "star").pop("glue", "glue", "l")]],
  [["", c => c.room("lib").close().who("YOU", 0, "sheepish", { arm: "chest" }).pop("weird", "cross").pop("sniff", "book", "l")]],
  [["", c => c.room("lib").close().who("YOU", 0, "relief").stream("stinky", { a: [1.0, 1.0], b: [0.1, 1.5], s: 0.2, t: "nice", n: 5 }).pop("story", "book", "l")]],
]);
