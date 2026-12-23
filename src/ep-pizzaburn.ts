// Why pizza always burns the roof of your mouth
import data from "./words-pizzaburn.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffdcae" }, { shop: ["pizzeria", T], mouth: ["breath_mouth"], lab: LAB, home: ["laugh_room"] }, [
  [["", c => c.mid().who("CHEF", 0.8, "grin", { arm: "up" }).who("YOU", -0.6, "delighted").big("pizza", { x: 0.1, y: 1.5, s: 0.8, t: "smile" }).stream("steam", { a: [0.1, 1.9], b: [0.1, 2.7], s: 0.25, n: 4 })], ["know", c => c.ins().big("pizza", { t: "evil", m: "shake" }).pop("hot", "thermo")], ["bite", c => c.close().who("YOU", 0, "chew").pop("anyway", "pizza", "r", "evil", 1.5)]],
  [["", c => c.room("mouth").ins().big("palate", { t: "x", m: "shake" }).pop("goes", "fire").hit("roof", 0.8)], ["mouth", c => c.close().who("YOU", 0, "terror", { m: "shake" }).stream("steam", { a: [0, 1.4], b: [0.3, 2.3], s: 0.3 })]],
  [["", c => c.close().who("YOU", 0, "cry", { arm: "up" }).pop("spot", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" })], ["skin", c => c.room("mouth").ins().big("palate", { m: "still" }).pop("thin", "tag", "r", "THIN", 1)], ["bone", c => c.room("mouth").ins().big("palate", { m: "pulse", from: "no" }).hit("bone", 0.5).pop("bone", "bang", "l")]],
  [["", c => c.ins().big("pizza", { t: "smile" })], ["crust", c => c.ins().big("crust", { from: "l" }).stream("steam", { a: [0, 1.2], b: [0, 2.1], s: 0.22, w: 0.4 })], ["cools", c => c.ins().big("crust", { from: "no" }).pop("cools", "fan")]],
  [["", c => c.close().who("YOU", 0, "content", { arm: "reach" }).pop("safe", "crust")], ["trap", c => c.ins().big("pizza", { t: "evil", m: "shake" }).pop("trap", "tag", "t", "TRAP!", 1.1).hit("trap", 0.8)]],
  [["", c => c.room("lab").ins().big("tomato", { x: -0.27, s: 0.5 }).big("cheese", { x: 0.27, s: 0.5 })], ["full", c => c.room("lab").ins().big("raindrop", { t: "smile" }).pop("water", "tomato")], ["holds", c => c.room("lab").ins().big("raindrop", { t: "evil", from: "no", m: "shake" }).stream("fire", { a: [0, 0.8], b: [0, 2.0], s: 0.22, w: 0.5, n: 6 })]],
  [["", c => c.ins().big("pizza", { t: "smile" }).pop("same", "clock")], ["lava", c => c.ins().big("lava", { m: "shake", from: "b" }).hit("lava", 0.8)]],
  [["", c => c.room("mouth").ins().big("pizza", { t: "evil", y: 0.9, s: 0.8, to: [0, 1.35], from: "no" })], ["sticks", c => c.room("mouth").ins().big("palate", { t: "x", from: "no", m: "shake" }).hit("sticks", 0.6)], ["cooking", c => c.room("mouth").ins().big("palate", { t: "x", from: "no" }).stream("fire", { a: [0, 0.9], b: [0, 1.5], s: 0.22, w: 0.5, n: 5 })]],
  [["", c => c.room("mouth").ins().big("tongue", { x: 0, s: 0.8, to: [0.8, 0.8], from: "no", m: "shake" })], ["roof", c => c.room("mouth").ins().big("palate", { t: "x", from: "no", m: "shake" }).pop("can't", "lock")]],
  [["", c => c.room("home").close().who("YOU", 0, "relief").pop("fast", "tick")], ["week", c => c.room("home").ins().big("sign", { t: "7 DAYS" }).pop("week", "heart")]],
  [["", c => c.ins().big("clock", { t: "5 MIN", m: "tilt" })], ["five", c => c.close().who("YOU", -0.4, "determined", { arm: "fold" }).big("pizza", { t: "evil", x: 0.55, s: 0.85, y: 1.3, from: "no" })]],
  [["", c => c.close().who("YOU", -0.4, "sly").big("pizza", { t: "evil", x: 0.55, s: 0.85, y: 1.3, from: "no" }).pop("won't", "cross", "l")], ["nobody", c => c.close().who("YOU", 0, "terror", { m: "shake" }).pop("nobody", "pizza", "r", "evil", 1.4).pop("does", "fire", "l").hit("does", 0.8)]],
]);
