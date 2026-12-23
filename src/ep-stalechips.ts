// Why bread goes hard but chips go soft
import data from "./words-stalechips.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe6b8" }, { home: ["breath_kitchen", T], in: ["shower_head"], lab: LAB, cold: ["lips_snow"], hot: ["pizzeria"] }, [
  [["", c => c.ins().big("loaf", { t: "sad" }).pop("hard", "brickwall")], ["chips", c => c.ins().big("chip", { t: "soft", m: "bob" }).pop("soft", "pillow")], ["pick", c => c.close().who("YOU", 0, "vexed", { arm: "hips" }).pop("side", "bang")]],
  [["", c => c.mid().big("loaf", { x: -0.6, s: 1.1, y: 1.1 }).big("chips", { x: 0.65, s: 1.1, y: 1.1 })], ["what's", c => c.close().who("YOU", 0, "puzzled").pop("what's", "q")]],
  [["", c => c.room("in").ins().big("raindrop", { t: "evil" }).hit("water", 0.5)]],
  [["", c => c.ins().big("pot", { m: "shake" }).stream("steam", { a: [0, 1.6], b: [0, 2.3], s: 0.28, n: 5, w: 0.4 })], ["crunch", c => c.close().who("YOU", 0, "chew").pop("crunch", "bubble", "r", "CRUNCH", 1.4).hit("crunch", 0.8)]],
  [["", c => c.mid().stream("drop", { a: [-1.4, 1.4], b: [1.4, 1.8], s: 0.22, n: 9, w: 1.0 }).who("YOU", 0, "awe")]],
  [["", c => c.ins().big("chip", { t: "shock" }).stream("drop", { a: [0.9, 1.9], b: [0, 1.3], s: 0.15, n: 7, w: 0.3, z: 1.8 }).pop("sponge", "sponge", "l")], ["gone", c => c.ins().big("chip", { t: "soft", from: "no" }).pop("gone", "cross")]],
  [["", c => c.ins().big("loaf", {}).pop("opposite", "bang")], ["soft", c => c.ins().big("loaf", { from: "no", m: "pulse" }).pop("water", "raindrop").pop("soft", "pillow", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "slygrin", { arm: "up" }).pop("twist", "bang")], ["bread", c => c.room("lab").ins().big("loaf", { t: "sad" }).pop("dries", "cross")]],
  [["", c => c.room("in").ins().stream("protein", { a: [-0.6, 1.0], b: [0.6, 1.7], s: 0.4, n: 4, t: "string" })], ["crystals", c => c.room("in").ins().big("crystal", { m: "still" }).hit("crystals", 0.5).pop("locks", "lock").pop("water", "drop", "l")]],
  [["", c => c.room("cold").ins().big("fridge", {}).pop("fastest", "spark")], ["worst", c => c.room("cold").ins().big("loaf", { t: "shock", m: "shake" }).pop("worst", "cross").hit("worst", 0.5)]],
  [["", c => c.room("hot").ins().big("bakeoven", {}).pop("heat", "fire")], ["crystals", c => c.room("in").ins().big("crystal", { s: 1 - 0.6 * c.e, from: "no", m: "shake" })], ["soft", c => c.ins().big("loaf", { t: "smile" }).pop("while", "clock")]],
  [["", c => c.ins().big("chip", { t: "soft" })], ["hot", c => c.room("hot").ins().big("chip", { t: "smile" }).stream("steam", { a: [0, 1.4], b: [0, 2.3], s: 0.25, n: 5, w: 0.5 }).pop("dries", "tick")]],
  [["", c => c.ins().big("chips", { t: "shock" }).pop("close", "lock", "r", "#3fb56b")], ["both", c => c.mid().big("loaf", { x: -0.6, s: 1.1, y: 1.1, t: "sad" }).big("chips", { x: 0.65, s: 1.1, y: 1.1, t: "sad" }).pop("begging", "bubble", "t", "PLEASE", 1.2)]],
]);
