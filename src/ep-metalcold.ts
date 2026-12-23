// Why metal feels colder than wood
import data from "./words-metalcold.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#dce8f0" }, { snow: ["snowtown"], lab: LAB, brain: ["babymem_brain"], kitchen: ["breath_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], skin: ["sweat_skin"] }, [
  [["", c => c.room("snow").mid().who("YOU", -0.4, "shock", { arm: "reach" }).big("pole6", { x: 0.5, y: 1.4, s: 1.8 }).hit("freezing", 0.6)], ["bench", c => c.room("snow").ins().big("woodface", {}).pop("fine", "tick")], ["exact", c => c.room("lab").ins().big("thermo", {}).pop("same", "tag", "t", "SAME TEMP", 1.3)]],
  [["", c => c.room("snow").ins().big("pole6", {}).pop("feeling", "cross")], ["yourself", c => c.room("snow").ins().big("hand", {}).stream("fire", { a: [0, 1.3], b: [0.9, 2.2], s: 0.22, n: 5, z: 1.8 })]],
  [["", c => c.room("skin").ins().big("thermo", {}).pop("can't", "cross")]],
  [["", c => c.room("skin").ins().stream("fire", { a: [-0.8, 1.0], b: [0.9, 1.8], s: 0.36, n: 7, sp: 0.05 }).pop("fast", "clock")]],
  [["", c => c.room("lab").ins().big("thief", {}).hit("thief", 0.6)], ["grabs", c => c.room("lab").ins().big("thief", { x: -0.2, from: "no" }).stream("fire", { a: [-0.2, 1.0], b: [1.1, 1.6], s: 0.26, n: 6, sp: 0.06, z: 1.8 })]],
  [["", c => c.room("snow").ins().big("finger", {}).pop("cools", "flake")], ["brain", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("cold", "bubble", "r", "COLD!", 1.2)]],
  [["", c => c.room("lab").ins().big("woodface", {}).pop("lazy", "snail")], ["warms", c => c.room("lab").ins().big("woodface", { from: "no" }).pop("warms", "fire")]],
  [["", c => c.room("snow").close().who("YOU", 0, "relief").pop("warm", "heart")], ["same", c => c.room("lab").ins().big("woodface", { x: -0.27, s: 0.5 }).big("thief", { x: 0.27, s: 0.5 }).pop("speed", "clock", "t")]],
  [["", c => c.room("kitchen").ins().big("icepan", {})], ["wooden", c => c.room("kitchen").ins().big("icepan", { t: "wood" })]],
  [["", c => c.room("kitchen").ins().big("icepan", { m: "shake" }).pop("first", "medal", "r", "#1")], ["feeding", c => c.room("kitchen").ins().big("icepan", { from: "no" }).stream("fire", { a: [0, 0.6], b: [-0.2, 1.1], s: 0.2, n: 4, w: 0.4, z: 1.8 })]],
  [["", c => c.room("lab").close().who("WET", 0, "overwhelmed").pop("hot", "fire")], ["burns", c => c.room("lab").ins().big("thief", { m: "shake" }).pop("burns", "fire").hit("burns", 0.6)], ["wood", c => c.room("lab").ins().big("woodface", {}).pop("okay", "tick")]],
  [["", c => c.room("snow").ins().big("tongue", {}).pop("never", "cross")], ["freeze", c => c.room("snow").ins().big("tongue", { m: "shake", from: "no" }).pop("freeze", "lock").hit("freeze", 0.7)]],
  [["", c => c.room("snow").mid().who("P5", -0.4, "terror", { m: "shake" }).big("pole6", { x: 0.4, y: 1.4, s: 1.8 }).pop("trap", "bang", "l")]],
]);
