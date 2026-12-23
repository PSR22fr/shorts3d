// Why cereal sticks together
import data from "./words-cereal.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#cfe6fa" }, { home: ["breath_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], lab: LAB, milk: ["shower_head"], pond: ["babymem_park"] }, [
  [["", c => c.mid().who("YOU", -0.4, "sleepy").big("bowl", { x: 0.65, y: 1.1, s: 1.1 })], ["loops", c => c.ins().big("bowl", { t: "", m: "still", s: 1.05 })], ["hugging", c => c.ins().big("spin5", { t: "smile", x: -0.5, s: 0.5, to: [-0.2, 1.25] }).big("spin5", { t: "smile", x: 0.5, s: 0.5, to: [0.2, 1.25] }).pop("hugging", "heart", "t")]],
  [["", c => c.close().who("YOU", 0, "confused", { arm: "shrug" }).pop("pushed", "cross")], ["find", c => c.ins().big("bowl", { t: "stuck", s: 1.05 }).pop("other", "heart")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "determined", { arm: "point" }).who("B", 0.2, "thinking").big("bowl", { x: 1.0, y: 1.2, s: 0.8 })], ["cheerios", c => c.room("lab").ins().big("paper", { t: "CEREAL", m: "tilt" }).pop("effect", "tick")]],
  [["", c => c.ins().big("milk", { from: "l" })], ["stretchy", c => c.room("milk").ins().big("hills", { m: "still" }).pop("skin", "tag", "t", "SKIN", 0.9)]],
  [["", c => c.room("milk").ins().big("spin5", { t: "meh", s: 0.7 })], ["hill", c => c.room("milk").ins().big("hills", { m: "still", from: "no" }).pop("hill", "bang", "r")]],
  [["", c => c.room("milk").ins().big("spin5", { t: "smile", s: 0.7 }).pop("light", "feather")], ["float", c => c.room("milk").ins().big("spin5", { t: "smile", s: 0.6, y: 1.0, from: "no", to: [0, 1.6] }).stream("raindrop", { a: [0, 0.7], b: [0, 1.2], s: 0.15, w: 0.5, t: "bubbles" })]],
  [["", c => c.room("milk").ins().big("hills", { m: "still" })], ["climbs", c => c.room("milk").ins().big("hills", { t: c.k > 12 ? "near" : "", m: "still", from: "no" }).pop("hill", "star")]],
  [["", c => c.room("milk").ins().big("spin5", { t: "smile", x: -0.5, s: 0.52, to: [-0.21, 1.25], from: "no" }).big("spin5", { t: "smile", x: 0.5, s: 0.52, to: [0.21, 1.25], from: "no" })], ["stick", c => c.room("milk").ins().big("hills", { t: "near", m: "pulse" }).hit("stick", 0.5).pop("stick", "heart")]],
  [["", c => c.ins().big("bowl", { m: "tilt", s: 1.05 })], ["stuck", c => c.ins().big("bowl", { t: "stuck", s: 1.05, from: "no" }).pop("edge", "spin5", "r", "sad", 1.2)]],
  [["", c => c.room("pond").mid().who("YOU", -0.6, "awe", { m: "sit" }).big("larva", { x: 0.5, y: 1.2, s: 1.3, m: "still" })], ["bend", c => c.room("pond").ins().big("larva", { m: "still", s: 1.05 }).pop("land", "bang", "l")]],
  [["", c => c.ins().big("spin5", { t: "sad", s: 0.8 }).pop("lonely", "cross")]],
  [["", c => c.room("milk").ins().big("hills", { t: "near", m: "pulse", s: 1.0 })], ["together", c => c.mid().who("YOU", -0.4, "delighted").big("bowl", { t: "stuck", x: 0.65, y: 1.1, s: 1.1 }).pop("together", "heart")]],
]);
