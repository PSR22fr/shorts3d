// Why dogs spin before lying down
import data from "./words-dogspin.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe6c4" }, { home: ["laugh_room"], wild: ["savanna"], lab: LAB, vet: ["coldhands_doc"], park: ["parkbg"] }, [
  [["", c => c.ins().big("dog5", { x: 0.3 * Math.sin(c.f * 0.25), from: "no" }).pop("once", "spin5")], ["flop", c => c.ins().big("dog5", { t: "sleep", y: 1.0 }).hit("flop", 0.8)]],
  [["", c => c.close().who("YOU", 0, "puzzled").pop("loading", "tag", "r", "LOADING", 1.2)]],
  [["", c => c.room("lab").close().who("SCI", 0, "awkward", { arm: "shrug" }).pop("sure", "q")], ["great", c => c.room("lab").close().who("SCI", 0, "aha").pop("ideas", "bulb")]],
  [["", c => c.room("wild").ins().big("dog5", {}).pop("beds", "catbed").pop("didn't", "cross", "l")], ["grass", c => c.room("wild").ins().stream("grass5", { a: [-0.7, 0.9], b: [0.7, 0.9], s: 0.6, n: 6, w: 0.3 })]],
  [["", c => c.room("wild").ins().big("grass5", { s: 1 }).big("dog5", { x: 0.35 * Math.sin(c.f * 0.2), y: 1.35, s: 0.6, z: 1.8, from: "no" })], ["nest", c => c.room("wild").ins().big("grass5", { s: 0.9, y: 0.8, m: "still" }).big("dog5", { t: "sleep", y: 1.35, s: 0.6, z: 1.8 }).pop("nest", "heart")]],
  [["", c => c.room("wild").ins().big("bug", { m: "shake" })], ["snakes", c => c.room("wild").ins().big("snake5", { m: "shake" }).pop("snakes", "bang")]],
  [["", c => c.room("wild").mid().big("lion", { x: 1.0, y: 1.2, s: 1, from: "r" }).big("dog5", { x: -0.6, y: 1.0, s: 1, t: "shock" }).pop("look", "eye", "t")]],
  [["", c => c.room("lab").mid().who("SCI", -0.9, "smile", { arm: "point" }).big("dog5", { x: 0.5, y: 1.0, s: 1.2 })], ["smooth", c => c.room("lab").ins().big("carpet5", {}).pop("smooth", "tick")], ["messy", c => c.room("lab").ins().big("carpet5", { t: "messy", m: "shake" })]],
  [["", c => c.room("lab").ins().big("carpet5", { t: "messy", y: 0.85, from: "no", m: "still" }).big("dog5", { x: 0.35 * Math.sin(c.f * 0.4), y: 1.4, s: 0.6, z: 1.8, from: "no" }).pop("more", "spin5")]],
  [["", c => c.ins().big("catbed", { y: 0.9 }).big("dog5", { y: 1.4, s: 0.6, z: 1.8 }).pop("perfect", "star")]],
  [["", c => c.ins().big("dog5", { t: "sad", m: "shake" })], ["vet", c => c.room("vet").mid().who("SCI", -0.7, "stern", { arm: "reach" }).big("dog5", { x: 0.5, y: 1.0, s: 1.1, t: "sad" }).pop("sore", "bang", "t")]],
  [["", c => c.room("park").ins().big("dog5", { t: "evil", m: "tilt" })], ["bag", c => c.room("park").close().who("YOU", 0, "alarmed").pop("bag", "bag5", "r", "BAG", 1.2)]],
  [["", c => c.room("park").ins().big("poop", {}).hit("else", 0.6)]],
]);
