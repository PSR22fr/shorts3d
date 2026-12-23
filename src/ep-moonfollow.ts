// Why the moon follows your car
import data from "./words-moonfollow.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#b8bcd8", day: "#c0c8ec" }, { car: ["carsick_car"], road: ["carsick_road"], space: ["space5"], lab: LAB, brain: ["babymem_brain"], night: ["nightyard"] }, [
  [["", c => c.room("car").close().who("YOU", 0, "bored")], ["moon", c => c.room("night").ins().big("moon5", { t: "evil" }).hit("following", 0.5)], ["want", c => c.room("car").close().who("YOU", 0, "terror").pop("want", "moon5", "r", "evil")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile").pop("stalker", "cross")], ["far", c => c.room("space").ins().big("moon5", { s: 0.95 - 0.6 * c.e, from: "no" }).pop("away", "arrowup")]],
  [["", c => c.room("road").ins().big("window", {})], ["trees", c => c.room("road").ins().stream("tree5", { a: [1.6, 1.2], b: [-1.6, 1.2], s: 0.8, n: 3, sp: 0.07, t: "#5cb84a", w: 0 })], ["houses", c => c.room("road").ins().stream("house5", { a: [1.6, 1.2], b: [-1.6, 1.2], s: 0.6, n: 3, sp: 0.02, w: 0 })], ["hills", c => c.room("road").ins().big("mountain", { x: 0.1, to: [-0.1, 1.25], from: "no" })]],
  [["", c => c.room("road").ins().big("mountain", {}).pop("slower", "snail")]],
  [["", c => c.room("space").ins().big("moon5", {}).pop("three", "tag", "t", "380,000 KM", 1.4)]],
  [["", c => c.room("space").ins().big("car6", { x: -0.6, to: [0.2, 1.4], from: "no" }).pop("five", "tag", "t", "5 MONTHS", 1.3)]],
  [["", c => c.room("night").mid().big("car6", { x: -0.9, y: 0.8, s: 1.4, to: [0.9, 0.8], from: "no" }).big("moon5", { x: 0, y: 2.6, s: 0.8, z: -1, m: "still" }).pop("change", "cross", "l")]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("rule", "book")], ["moving:1", c => c.room("brain").ins().big("moon5", { s: 0.6 }).pop("moving:1", "spin5")]],
  [["", c => c.room("road").ins().big("dog5", {}).pop("rule", "tick")], ["bikes", c => c.room("road").ins().big("bike", {})], ["cars", c => c.room("road").ins().big("angrycar", {})]],
  [["", c => c.room("space").ins().big("rock5", { t: "smile", m: "spin" }).pop("doesn't", "cross")]],
  [["", c => c.room("lab").close().who("YOU", 0, "biggrin")], ["different", c => c.room("night").mid().who("P1", 0, "suspicious", { m: "walk" }).big("moon5", { x: 0.9, y: 2.5, s: 0.8 }).pop("them", "bang", "l")]],
  [["", c => c.room("night").ins().big("moon5", {}).pop("isn't", "cross")]],
  [["", c => c.room("space").ins().big("moon5", { t: "sleep" })], ["notice", c => c.room("night").mid().who("YOU", 0, "sad", { arm: "up" }).pop("left", "car6")]],
]);
