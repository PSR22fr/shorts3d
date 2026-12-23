// Why bananas make other fruit ripen
import data from "./words-bananas.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#fff0b8" }, { home: ["breath_kitchen", T], fruit: ["grey_home", T], shop: ["blush_cafe", T], lab: LAB }, [
  [["", c => c.ins().big("bananas5", { x: -0.26, s: 0.55 }).big("avocado", { x: 0.28, s: 0.5 })], ["overnight", c => c.ins().big("bananas5", { x: -0.26, s: 0.55, from: "no" }).big("avocado", { x: 0.28, s: 0.5, t: "old", from: "no", m: "shake" }).hit("overnight", 0.6).pop("overnight", "clock", "t")]],
  [["", c => c.low().spot().big("bananas5", { s: 1.2, y: 1.35 }).pop("bad", "bang")]],
  [["", c => c.room("lab").ins().big("bananas5", {}).stream("stinky", { a: [0, 1.2], b: [0.2, 2.2], s: 0.22, w: 0.5, t: "nice", n: 6 }).pop("ethylene", "tag", "t", "ETHYLENE", 1)]],
  [["", c => c.room("fruit").ins().big("mail", { s: 0.8 })], ["grow", c => c.room("fruit").ins().big("note5", { t: "GROW UP" }).pop("up", "bang")]],
  [["", c => c.room("fruit").ins().big("apple", { t: "shock", x: -0.27, s: 0.5 }).big("avocado", { x: 0.27, s: 0.5, t: "shock" }).stream("stinky", { a: [-0.8, 1.7], b: [0.6, 1.7], s: 0.18, t: "nice" })], ["soft", c => c.room("fruit").ins().big("apple", { t: "sleep", x: -0.27, s: 0.5, from: "no" }).big("avocado", { x: 0.27, s: 0.5, t: "old", from: "no" }).pop("sweet", "sugar", "t")]],
  [["", c => c.room("fruit").ins().big("avocado", { t: "evil" }).stream("stinky", { a: [0, 1.3], b: [0.5, 2.2], s: 0.2, t: "nice" })], ["tell", c => c.room("fruit").mid().big("tomato", { x: -1, s: 0.9, y: 1.2 }).big("apple", { x: 0, t: "shock", s: 0.9, y: 1.2 }).big("avocado", { x: 1, s: 0.9, y: 1.2, t: "evil" }).pop("everybody", "bubble", "t", "PSST", 1)]],
  [["", c => c.room("fruit").close().crowd(["P2", "T", "P5"], ["shock", "sly"], undefined, "chest", 1.2).pop("gossip", "bubble", "t", "OMG", 1.1)], ["fruit", c => c.room("fruit").ins().big("bananas5", {}).pop("fruit", "bubble", "r", "OMG", 1.1)]],
  [["", c => c.room("fruit").ins().big("apple", { t: "evil", s: 0.9 })], ["spoil", c => c.room("fruit").ins().stream("cutapple", { a: [-0.7, 1.2], b: [0.7, 1.3], s: 0.45, n: 4, t: "brown" }).pop("spoil", "bang")]],
  [["", c => c.room("shop").mid().who("W", -0.7, "smile", { arm: "up" }).big("box", { x: 0.55, y: 1.0, s: 1.2, t: "GREEN" })], ["blast", c => c.room("shop").ins().big("bananas5", { m: "shake" }).stream("steam", { a: [-0.8, 0.9], b: [0.8, 1.6], s: 0.35, n: 7 }).hit("blast", 0.6)]],
  [["", c => c.close().who("YOU", 0, "thinking").pop("slow", "snail")], ["keep", c => c.mid().big("bananas5", { x: -0.9, s: 1, y: 1.2 }).big("apple", { x: 0.9, s: 1, y: 1.2, t: "smile" }).pop("away", "cross", "t")]],
  [["", c => c.ins().big("bananas5", {}).big("blanket", { x: -0.03, y: 1.66, s: 0.22, z: 1.8 }).pop("stems", "tick")]],
  [["", c => c.close().who("YOU", 0, "nervous").pop("avocado", "avocado")], ["paper", c => c.ins().big("bag5", { m: "shake", t: "PARTY" }).pop("banana", "bananas5")]],
  [["", c => c.close().who("YOU", -0.4, "sheepish", { arm: "chest" }).big("avocado", { x: 0.55, t: "shock", s: 0.9 }).pop("sorry", "bubble", "l", "SORRY", 1)]],
]);
