// Why toast lands butter side down
import data from "./words-toastfall.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe6c0" }, { home: ["breath_kitchen", T], lab: LAB, floor: ["funnybone_kitchen"], zoo: ["zoo"], gym: ["sweat_gym"] }, [
  [["", c => c.mid().who("YOU", -0.5, "shock", { arm: "reach" }).big("slice", { x: 0.1, y: 2.2, s: 0.7, to: [0.6, 0.6], from: "no", m: "spin" })], ["butter", c => c.room("floor").ins().big("slice", { t: "down", from: "t", y: 1.1 }).hit("butter", 0.8).pop("butter", "bang")], ["every", c => c.close().who("YOU", 0, "furious", { m: "shake", arm: "fist" }).pop("time", "slice", "r", "down", 1.3)]],
  [["", c => c.close().who("YOU", 0, "suspicious").pop("cursed", "cat")], ["math", c => c.room("lab").close().who("SCI", 0, "smug", { arm: "point" }).pop("math", "paper", "r", "MATH", 1.4)]],
  [["", c => c.room("lab").ins().big("slice", {}).pop("matter", "feather").pop("heavy", "cross", "l")]],
  [["", c => c.room("floor").mid().big("tableside", { x: -0.2, y: 1.1, s: 2, m: "still" }).big("slice", { x: 0.2, y: 1.95, s: 0.7 })], ["plate", c => c.room("floor").close().who("YOU", 0, "thinking").pop("table", "slice")]],
  [["", c => c.room("floor").mid().big("tableside", { x: -0.6, y: 1.1, s: 2, m: "still", from: "no" }).big("slice", { x: 0.1, y: 1.95, s: 0.7, to: [0.55, 1.75], rz: -0.7 * c.e, m: "still", from: "no" })], ["spin", c => c.room("lab").ins().big("slice", { m: "spin", from: "no", s: 0.8 }).pop("spin", "halfturn")]],
  [["", c => c.room("lab").ins().big("snail", {}).big("slice", { y: 1.65, s: 0.4, z: 1.8 })], ["table", c => c.room("floor").mid().big("tableside", { x: 0, y: 1.1, s: 2, m: "still" }).pop("tall", "cross")]],
  [["", c => c.room("floor").mid().big("slice", { y: 2.5, s: 0.9, to: [0, 0.6], rz: -Math.PI * 0.95 * c.e, m: "still", from: "no" })], ["half", c => c.room("lab").ins().big("halfturn", { from: "no" }).hit("half", 0.4)]],
  [["", c => c.room("lab").ins().big("slice", { y: 1.6, s: 0.6 }).pop("butter", "tick")], ["is", c => c.room("lab").ins().big("slice", { y: 1.7, s: 0.55, from: "no" }).big("slice", { t: "down", y: 1.0, s: 0.6 }).pop("down", "bang", "l")]],
  [["", c => c.room("gym").mid().crowd(["P0", "P1", "P2", "P3", "P4", "P5"], ["joy", "laugh"], "jump", "up", 0.8).who("SCI", 0, "determined", { arm: "point", z: 0 }).stream("slice", { a: [0, 2.9], b: [0, 0.6], s: 0.4, n: 8, w: 1.2, sp: 0.035, spin: true })]],
  [["", c => c.room("lab").ins().big("slice", { t: "down" })], ["six", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("ten", "tag", "r", "6 IN 10", 1.2)]],
  [["", c => c.room("zoo").crane().big("tableside", { x: 0, y: 1.7, s: 3.2, m: "still" }).big("giraffe", { x: 0, y: 1.5, s: 1.9, z: 1.2, from: "b" })], ["spin", c => c.room("zoo").mid().big("slice", { y: 2.9, s: 0.8, to: [0, 0.7], rz: -TAU * c.e, m: "still", from: "no" })], ["safe", c => c.room("zoo").ins().big("slice", {}).pop("safe", "tick")]],
  [["", c => c.close().who("YOU", -0.4, "determined", { arm: "reach" }).big("slice", { x: 0.2, y: 1.5, s: 0.6, to: [2.2, 1.4], from: "no" }).hit("fast", 0.6)], ["less", c => c.ins().big("clock", {}).pop("spin", "halfturn")]],
  [["", c => c.close().who("YOU", 0, "nervous").pop("plate", "slice", "r", "", 1.3)], ["like", c => c.room("zoo").mid().who("YOU", -0.4, "sheepish").big("chicken", { x: 0.7, y: 0.9, s: 1.1 }).hit("coward", 0.5)]],
]);
const TAU = Math.PI * 2;
