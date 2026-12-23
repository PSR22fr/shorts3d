// Why rain smells so good
import data from "./words-petrichor.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d8c8a8" }, { dry: ["dry"], rain: ["rainy"], soil: ["bruise_skin"], lab: LAB, pool: ["shiver_pool"], cave: ["jerk_tree"] }, [
  [["", c => c.mid().who("YOU", 0, "tired", { arm: "up" }).big("cactus", { x: 1.0, y: 0.8, s: 0.9, m: "still" }).pop("weeks", "sun")], ["then", c => c.room("rain").mid().who("YOU", 0, "delighted", { arm: "up" }).big("raincloud", { y: 2.5, s: 1.2, from: "t" })], ["smells", c => c.room("rain").close().who("YOU", 0, "content").stream("steam", { a: [-0.8, 0.8], b: [0.4, 1.8], s: 0.3 }).pop("amazing", "heart")]],
  [["", c => c.room("lab").ins().big("glass", {}).pop("doesn't", "nose").pop("anything", "cross", "l")], ["what", c => c.room("lab").close().who("YOU", 0, "puzzled", { arm: "shrug" }).pop("what", "q")]],
  [["", c => c.ins().big("soil", { m: "shake" }).pop("burps", "bubble", "t", "BUUURP", 1.1).hit("burps", 0.8)], ["seriously", c => c.room("lab").close().who("SCI", 0, "deadpan")]],
  [["", c => c.ins().big("soil", { t: "crack", m: "still" })], ["plants", c => c.ins().big("plant", { s: 0.85 }).stream("drop", { a: [0, 1.3], b: [0, 0.7], s: 0.13, w: 0.4, n: 6 })], ["tiny", c => c.ins().big("soil", { m: "still" }).stream("microbe", { a: [-0.6, 1.0], b: [0.6, 1.15], s: 0.28, n: 5, w: 0.15 })], ["geosmin", c => c.ins().big("microbe", { t: "#b07a4a,smile" }).pop("geosmin", "tag", "t", "GEOSMIN", 1.1)]],
  [["", c => c.room("rain").ins().big("raindrop", { t: "shock", y: 2.3, s: 0.6, to: [0, 1.1], from: "no" })], ["traps", c => c.ins().big("soil", { t: "drop", from: "no", m: "still" }).hit("lands", 0.5).pop("bubbles", "bang")]],
  [["", c => c.ins().big("raindrop", { t: "bubbles", from: "b" }).stream("foam", { a: [0, 0.9], b: [0, 1.7], s: 0.12, w: 0.35, n: 7, sp: 0.05 })], ["pop", c => c.ins().big("raindrop", { t: "bubbles", from: "no", m: "shake" }).puff("pop", 0, 1.8, 0.6).hit("pop", 0.4)], ["soda", c => c.ins().big("soda", { m: "shake" })]],
  [["", c => c.ins().big("soil", { t: "drop", from: "no", m: "still" }).stream("stinky", { a: [0, 1.4], b: [0, 2.2], s: 0.16, w: 0.55, n: 8, t: "nice", sp: 0.045 })]],
  [["", c => c.mid().stream("breath", { a: [-1.6, 1.6], b: [1.6, 1.8], s: 0.9, n: 4 }).stream("stinky", { a: [-1.6, 1.4], b: [1.2, 1.7], s: 0.3, n: 5, t: "nice" }).who("YOU", 0.5, "content")], ["before", c => c.close().who("YOU", 0, "aha").pop("before", "nose").pop("you", "raincloud", "l")]],
  [["", c => c.room("lab").ins().big("nose", { m: "pulse" }).pop("good", "medal", "r", "#1", 1.2)]],
  [["", c => c.room("lab").ins().big("teaspoon", {}).pop("geosmin", "tag", "t", "1 SPOON", 1)], ["two", c => c.room("pool").ins().big("poolsign", { m: "still", t: "200 POOLS" })], ["olympic", c => c.room("pool").mid().who("YOU", 0, "shock", { arm: "point" }).pop("pools", "nose")]],
  [["", c => c.room("cave").mid().who("P4", -0.5, "thinking").who("P1", 0.5, "awe", { arm: "point" })], ["smell", c => c.room("cave").close().who("P4", 0, "delighted").pop("water", "raindrop", "r", "", 1.4).pop("rain", "stinky", "l", "nice")]],
  [["", c => c.room("rain").close().who("SCI", 0, "smile", { arm: "point" })], ["petrichor", c => c.room("rain").ins().big("sign", { t: "PETRICHOR", s: 1.05 }).pop("petrichor", "star")]],
  [["", c => c.room("rain").close().who("YOU", 0, "relief", { arm: "chest" })], ["dirt", c => c.ins().big("soil", { t: "drop", m: "shake", from: "no" }).pop("burps", "bubble", "t", "BURP", 1).hit("burps", 0.6)]],
]);
