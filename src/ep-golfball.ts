// Why golf balls have dimples
import data from "./words-golfball.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#a8d88a", day: "#cfe6fa" }, { golf: ["golfgreen"], lab: LAB, road: ["carsick_road"] }, [
  [["", c => c.room("golf").ins().big("golfball", {})], ["fly", c => c.room("golf").ins().big("golfball", { x: -0.6, y: 0.9, to: [0.3, 1.55], s: 0.5, m: "spin", from: "no" }).pop("twice", "tag", "t", "ALMOST x2", 1.3)], ["sounds", c => c.room("golf").close().who("YOU", 0, "skeptic").pop("wrong", "q")]],
  [["", c => c.room("lab").ins().big("golfball", { t: "smooth" }).pop("faster", "q")]],
  [["", c => c.room("golf").mid().who("W", 0, "smug", { arm: "hips" }).pop("smooth", "golfball", "r", "smooth")]],
  [["", c => c.room("golf").close().who("W", 0, "shock").pop("noticed", "bang")], ["beat", c => c.room("golf").ins().big("golfball", { x: -0.6, to: [0.3, 1.5], s: 0.6, m: "shake", from: "no" }).pop("better", "tick")]],
  [["", c => c.room("golf").mid().who("W", -0.3, "determined", { arm: "fist", m: "shake" }).big("golfball", { x: 0.6, y: 0.9, s: 0.8, m: "shake" }).hit("scratching", 0.6)]],
  [["", c => c.room("lab").ins().big("golfball", {}).stream("breath", { a: [-1.1, 1.9], b: [1.1, 1.8], s: 0.24, n: 5, w: 0.1, z: 1.8 })]],
  [["", c => c.room("lab").ins().big("golfball", { t: "smooth", x: -0.35, s: 0.6 }).pop("early", "bang")], ["leaves", c => c.room("lab").ins().big("golfball", { t: "smooth", x: -0.35, s: 0.6, m: "shake", from: "no" }).big("tornado", { x: 0.35, s: 0.75, rz: 1.57, m: "shake" }).hit("back", 0.6)]],
  [["", c => c.room("lab").ins().big("golfball", {}).stream("spin5", { a: [-1.0, 2.0], b: [1.0, 1.9], s: 0.2, n: 6, w: 0.1, spin: true, z: 1.8 })], ["sticks", c => c.room("lab").ins().big("golfball", { from: "no" }).pop("sticks", "glue")]],
  [["", c => c.room("lab").ins().big("golfball", { x: -0.3, s: 0.6 }).big("tornado", { x: 0.35, s: 0.3, rz: 1.57 }).pop("less", "arrowdown")]],
  [["", c => c.room("golf").ins().big("golfball", { m: "spin", from: "no" })], ["wing", c => c.room("golf").ins().big("wings", {}).pop("lift", "arrowup")]],
  [["", c => c.room("golf").ins().big("golfball", {}).pop("three", "tag", "t", "300-500", 1.2)]],
  [["", c => c.room("road").ins().big("car5", { m: "shake" }).pop("clay", "golfball").pop("tv", "tv5", "l")], ["less", c => c.room("road").ins().big("drop", {}).pop("gas", "arrowdown")]],
  [["", c => c.room("lab").ins().big("golfball", { t: "smooth" }).pop("best", "cross")]],
  [["", c => c.room("golf").ins().big("golfball", { m: "pulse" }).pop("dents", "heart")]],
]);
