// Why cats really purr
import data from "./words-catpurr.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#e0e4f0" }, { home: ["laugh_room"], vet: ["coldhands_doc"], throat: ["snore_throat"], lab: LAB, kitchen: ["breath_kitchen", T] }, [
  [["", c => c.ins().big("purrcat", {}).pop("happy", "heart")], ["hurt", c => c.room("vet").ins().big("purrcat", { t: "sad", m: "shake" }).hit("hurt", 0.6).pop("hurt", "bang")]],
  [["", c => c.ins().big("purrcat", {}).pop("cozy", "blanket")], ["vet", c => c.room("vet").mid().who("SCI", -0.7, "smile", { arm: "reach" }).big("purrcat", { x: 0.5, y: 1.1, s: 1.1, t: "shock" }).pop("pain", "bang", "t")]],
  [["", c => c.room("lab").close().who("YOU", 0, "puzzled").pop("for", "q")]],
  [["", c => c.room("throat").ins().stream("sound5", { a: [-0.6, 1.2], b: [0.7, 1.5], s: 0.4, n: 5 })], ["shakes", c => c.room("throat").ins().big("purrcat", { m: "shake" }).pop("twenty", "tag", "t", "25x / SEC", 1.1)]],
  [["", c => c.ins().big("purrcat", {}).big("breath", { x: -0.8, y: 1.3, s: 0.4, z: 1.8, to: [-0.3, 1.3], from: "no" })], ["out", c => c.ins().big("purrcat", { from: "no" }).big("breath", { x: 0.2, y: 1.3, s: 0.4, z: 1.8, to: [0.8, 1.3], from: "no" }).pop("stops", "spin5", "l")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "aha", { arm: "point" }).big("purrcat", { x: 0.55, y: 1.2, s: 1 })], ["pads", c => c.room("throat").ins().big("pillow", { x: -0.25, s: 0.5 }).big("pillow", { x: 0.25, s: 0.5 }).pop("low", "sound5", "t")]],
  [["", c => c.ins().big("kittens", {}).pop("days", "clock")], ["mom", c => c.ins().big("kittens", { from: "no" }).pop("mom", "bubble", "t", "I'M OK", 1.1)]],
  [["", c => c.mid().who("YOU", -0.6, "joy").big("purrcat", { x: 0.55, y: 1.1, s: 1.2, t: "evil" }).hit("you", 0.4)]],
  [["", c => c.room("kitchen").ins().big("purrcat", { t: "sad" }).pop("food", "fish")], ["cry", c => c.room("kitchen").ins().big("baby", { m: "shake" }).pop("cry", "purrcat", "r", "sad")]],
  [["", c => c.room("kitchen").close().who("YOU", 0, "overwhelmed", { m: "shake" }).pop("ignore", "cross").pop("harder", "bubble", "l", "MEOW", 1.1)]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("heal", "heart")], ["bones", c => c.room("lab").ins().big("bone", { m: "shake" }).pop("good", "tick")]],
  [["", c => c.room("lab").close().who("SCI", 0, "awkward", { arm: "shrug" }).pop("proved", "q")]],
  [["", c => c.ins().big("purrcat", {}).pop("love", "heart")], ["breakfast", c => c.room("kitchen").ins().big("purrcat", { t: "evil" }).pop("breakfast", "bowl")]],
]);
