// Why moths circle lights
import data from "./words-moth.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d8d0b8", day: "#c4cdec" }, { night: ["nightyard"], lab: LAB, sky: ["parkbg"] }, [
  [["", c => c.ins().big("moth5", {}).pop("love", "heart")], ["wrong", c => c.ins().big("moth5", { t: "angry", from: "no" }).pop("wrong", "cross").hit("hate", 0.5)]],
  [["", c => c.ins().big("bulb", { s: 0.55 }).big("moth5", { x: 0.55 * Math.sin(c.f * 0.14), y: 1.3 + 0.45 * Math.cos(c.f * 0.14), s: 0.33, z: 1.8, m: "still", from: "no" })]],
  [["", c => c.ins().big("moon", {}).pop("moon", "moth5")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "determined", { arm: "point" }).big("moth5", { x: 0.55, y: 1.5, s: 1.0 }).pop("four", "tag", "t", "2024", 1.1)]],
  [["", c => c.room("lab").close().who("SCI", 0, "awe").pop("weird", "bang")], ["backs", c => c.ins().big("bulb", { y: 1.85, s: 0.45 }).big("moth5", { y: 1.0, s: 0.5, rz: 0.25 * Math.sin(c.f * 0.1) }).pop("backs", "arrowup")]],
  [["", c => c.room("sky").ins().big("sun", {}).pop("sky", "cloud")]],
  [["", c => c.room("sky").ins().big("moth5", {}).pop("rule", "book")], ["back", c => c.room("sky").ins().big("sun", { y: 1.9, s: 0.4 }).big("moth5", { y: 1.05, s: 0.55 }).pop("up", "tick")]],
  [["", c => c.ins().big("bulb", { t: "evil", m: "pulse" }).hit("bulb", 0.8)]],
  [["", c => c.ins().big("bulb", { x: -0.3, s: 0.45 }).big("moth5", { x: 0.28, s: 0.45, rz: -1.2 * c.e, t: "shock" })], ["loop", c => c.ins().big("bulb", { s: 0.5, from: "no" }).big("moth5", { x: 0.55 * Math.sin(c.f * 0.2), y: 1.3 + 0.45 * Math.cos(c.f * 0.2), s: 0.33, z: 1.8, rz: -c.f * 0.2, m: "still", from: "no", t: "shock" }).pop("loop", "spin5", "t")]],
  [["", c => c.ins().big("bulb", { y: 0.75, s: 0.4 }).big("moth5", { y: 1.7, s: 0.5, rz: Math.PI * c.e, t: "shock" })], ["crash", c => c.ins().big("moth5", { t: "sad", y: 2.0, s: 0.6, rz: Math.PI, to: [0, 0.8], from: "no", m: "still" }).hit("crash", 1)]],
  [["", c => c.ins().big("moth5", {}).pop("love", "heart").pop("love", "cross", "l")], ["lost", c => c.ins().big("moth5", { t: "sad", from: "no" }).pop("lost", "q")]],
  [["", c => c.ins().big("porch", {}).pop("sky", "cloud")]],
  [["", c => c.ins().big("bulb", { t: "off" }).hit("off", 0.4)], ["free", c => c.ins().big("moth5", { x: -0.3, to: [0.6, 2.2], from: "no", s: 0.6 }).pop("free", "heart", "l")]],
]);
