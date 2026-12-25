// Why helium makes your voice squeaky
import data from "./words-helium.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#fbdce8" }, { party: ["voice_party"], throat: ["voicecrack_throat"], lab: LAB, space: ["space5"], concert: ["ring_concert"] }, [
  [["", c => c.room("party").mid().who("YOU", -0.3, "joy", { arm: "reach" }).big("helballoon", { x: 0.7, y: 1.6, s: 1.2 })], ["cartoon", c => c.room("party").ins().big("mouse", {}).hit("mouse", 0.5)], ["but", c => c.room("party").close().who("YOU", 0, "confused").pop("higher", "arrowup").pop("really", "cross", "l")]],
  [["", c => c.room("throat").ins().big("guitar5", { m: "shake" }).pop("same", "tick")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("changed", "q")], ["room", c => c.room("throat").ins().big("hallpipe", {}).pop("room", "door")]],
  [["", c => c.room("throat").ins().big("hallpipe", { m: "still", from: "no" }).stream("sound5", { a: [-0.6, 1.2], b: [0.7, 1.35], s: 0.26, n: 5, w: 0.25, z: 1.8 })]],
  [["", c => c.room("lab").ins().stream("sound5", { a: [-1.0, 1.6], b: [1.0, 1.6], s: 0.32, n: 4, sp: 0.07, w: 0 }).stream("sound5", { a: [-1.0, 0.95], b: [1.0, 0.95], s: 0.32, n: 4, sp: 0.02, w: 0 }).pop("three", "tag", "t", "ALMOST x3", 1.2)]],
  [["", c => c.room("throat").ins().big("arrowup", {}).pop("high", "mouse")], ["low", c => c.room("throat").ins().big("arrowdown", {}).pop("lost", "cross")]],
  [["", c => c.room("concert").close().who("P1", 0, "yell").pop("singer", "mic")], ["different", c => c.room("concert").ins().big("house5", {}).pop("room", "spin5")]],
  [["", c => c.room("lab").ins().big("weight", {}).pop("heavy", "gas")], ["monster", c => c.room("lab").ins().big("monster", {}).hit("monster", 0.7)]],
  [["", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("serious", "bang")], ["there's", c => c.room("lab").ins().big("lungs", {}).pop("no", "cross")]],
  [["", c => c.room("party").close().who("P5", 0, "dazed").pop("faint", "spin5")], ["tank", c => c.room("lab").ins().big("skull5", {}).pop("kill", "bang").alarm()]],
  [["", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "up" }).pop("breathe", "cross").pop("balloon", "helballoon", "l", "", 1.2)]],
  [["", c => c.room("lab").ins().big("helballoon", {}).pop("easy", "q")], ["light", c => c.room("space").ins().big("helballoon", { y: 0.8, to: [0, 1.6], s: 0.6, from: "no" })]],
  [["", c => c.room("space").ins().big("helballoon", { t: "sad", m: "tilt" }).pop("goodbye", "bubble", "t", "BYE!", 1.2)]],
]);
