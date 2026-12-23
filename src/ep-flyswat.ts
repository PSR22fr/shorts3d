// Why you can never swat a fly
import data from "./words-flyswat.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#f2e0c0" }, { home: ["funnybone_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], lab: LAB, eye: ["headrush_inside"], room: ["dizzy_room"], out: ["floaters_sky"] }, [
  [["", c => c.mid().who("YOU", -0.4, "angry", { arm: "fist" }).big("swatter", { x: -0.1 + Math.sin(c.f * 0.25) * 0.4, y: 1.9, s: 0.9, m: "tilt", from: "no" }).big("fly", { x: 0.9 + Math.sin(c.f * 0.3) * 0.2, y: 2.2 + Math.cos(c.f * 0.37) * 0.25, s: 0.4, from: "no" })], ["swing", c => c.close().who("YOU", -0.3, "furious", { arm: "up", m: "shake" }).big("fly", { x: 0.5 + Math.sin(c.f * 0.35) * 0.3, y: 1.8, s: 0.35, from: "no" }).hit("swing", 0.7)], ["miss:1", c => c.close().who("YOU", 0, "dazed").stream("fly", { a: [-0.9, 1.7], b: [0.9, 2.0], s: 0.25, n: 2 }).pop("miss:1", "cross")]],
  [["", c => c.close().who("YOU", 0, "pout").pop("slow", "snail")], ["fly", c => c.ins().big("fly", { t: "cool", s: 0.95 }).pop("motion", "snail", "r")]],
  [["", c => c.room("lab").ins().big("bulbon", { t: c.f % 8 < 4 ? "on" : "off", from: "no", m: "still" }).pop("sixty", "tag", "r", "60", 1)], ["eyes", c => c.room("lab").close().who("YOU", 0, "content").pop("steady", "bulbon", "r", "", 1.3)]],
  [["", c => c.room("eye").ins().big("flyeye", { m: "pulse" })], ["every", c => c.room("lab").ins().big("fly", { x: -0.25, s: 0.55 }).big("bulbon", { x: 0.28, s: 0.5, t: c.f % 4 < 2 ? "on" : "off", from: "no" }).pop("hundred", "tag", "t", "200+", 1)]],
  [["", c => c.mid().big("hand", { x: -0.7, y: 1.7, s: 1.6, to: [-0.4, 1.6], from: "no", m: "still" }).big("fly", { t: "cool", x: 0.9, y: 1.3, s: 0.6 })], ["honey", c => c.ins().big("honey", { m: "still" }).big("hand", { y: 1.7, s: 0.5, z: 1.55, to: [0, 1.6], from: "no" })]],
  [["", c => c.ins().big("flyeye", { x: -0.27, s: 0.52, m: "tilt" }).big("flyeye", { x: 0.27, s: 0.52, m: "tilt" })], ["can't", c => c.mid().who("YOU", -1.3, "sly", { m: "walk", to: -0.2 }).big("fly", { x: 0.9, y: 1.4, s: 0.7 }).pop("sneak", "bubble", "r", "HI", 1)]],
  [["", c => c.close().who("YOU", 0, "nervous").pop("worse", "bang")], ["works", c => c.room("lab").ins().big("fly", { s: 0.8 }).pop("where", "paper", "r", "MAP", 1.4).pop("coming", "hand", "l")]],
  [["", c => c.ins().big("fly", { m: "shake" }).pop("position", "leg5")], ["jumps", c => c.ins().big("fly", { x: -0.2, y: 1.1, s: 0.8, to: [0.75, 2.2], from: "no" }).big("hand", { x: -0.9, y: 1.6, s: 0.7, to: [-0.15, 1.2], from: "no", z: 1.8 }).hit("jumps", 0.6)]],
  [["", c => c.room("lab").ins().big("clock", { m: "still" }).pop("tenth", "tag", "t", "0.1 SEC", 1).hit("second", 0.4)]],
  [["", c => c.close().who("YOU", 0, "determined", { arm: "fist" }).pop("win", "medal")], ["don't", c => c.ins().big("fly", { s: 0.7 }).big("cross", { s: 0.6, z: 1.8, m: "pulse" })]],
  [["", c => c.ins().big("fly", { x: -0.3, s: 0.45 }).big("swatter", { x: 0.28, y: 1.5, s: 0.65, m: "tilt" })], ["jump", c => c.ins().big("fly", { x: -0.3, s: 0.45, to: [0.25, 1.45], from: "no" }).big("swatter", { x: 0.28, y: 1.5, s: 0.65, from: "no", z: 1.8 }).hit("jump", 0.8).pop("jump", "bang", "l")]],
  [["", c => c.room("room").close().who("YOU", -0.4, "smile", { arm: "up" }).big("window", { x: 0.5, y: 1.4, s: 0.9, m: "still" })], ["leave", c => c.room("out").ins().big("fly", { x: -0.4, y: 1.0, s: 0.7, to: [0.6, 2.0], from: "no" })]],
  [["", c => c.room("out").ins().big("fly", { t: "cool" }).pop("won", "medal", "r", "WIN", 1.2)]],
]);
