// Why birds on power lines do not get shocked
import data from "./words-birdwire.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#cfe0a8", day: "#ffe2b8" }, { wires: ["wires"], lab: LAB, sky: ["floaters_sky"], park: ["parkbg"] }, [
  [["", c => c.crane().big("pole", { y: 1.6, s: 2.6, m: "still" }).pop("kill", "bang").stream("lightning", { a: [-1, 2.4], b: [1, 2.4], s: 0.3, n: 4 })], ["bird", c => c.ins().big("birdsit", { t: "sleep", from: "no" })]],
  [["", c => c.ins().big("birdsit", {}).pop("magic", "star")], ["rubber", c => c.ins().big("birdsit", { from: "no" }).pop("feet", "birdfootr7", "l").pop("nope", "cross")]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "smile", { arm: "point" }).big("spark", { x: 0.5, y: 1.3, s: 1.2 })], ["somewhere", c => c.room("lab").ins().big("spark", { t: "shock", m: "tilt" }).pop("go", "q")]],
  [["", c => c.room("lab").ins().big("spark", { x: -0.35, y: 1.6, s: 0.55, to: [0.3, 1.0] }).pop("big", "tag", "l", "BIG", 1)], ["small", c => c.room("lab").ins().big("spark", { x: 0.3, y: 1.0, s: 0.45, from: "no" }).pop("small", "tag", "r", "small", 1).pop("push:1", "tick", "l")]],
  [["", c => c.ins().big("birdsit", {}).stream("lightning", { a: [-0.7, 0.92], b: [0.7, 0.92], s: 0.14, n: 6, w: 0 })], ["same:1", c => c.ins().big("birdfeetr7", {}).pop("push", "tag", "t", "SAME", 1)]],
  [["", c => c.ins().big("birdsit", { from: "no" }).big("spark", { x: -0.35, y: 1.0, s: 0.32, z: 1.8, t: "meh" }).pop("pointless", "cross")], ["metal", c => c.ins().stream("spark", { a: [-0.8, 1.3], b: [0.8, 1.3], s: 0.4, n: 4, w: 0.05 }).pop("easier", "tick")]],
  [["", c => c.ins().big("birdsit", { t: "sleep", from: "no", m: "still" }).stream("spark", { a: [-0.8, 0.95], b: [0.8, 0.95], s: 0.24, n: 5, w: 0.02, sp: 0.02 })]],
  [["", c => c.ins().big("birdsit", { t: "two", from: "no" }).hit("touches", 0.4)], ["everything", c => c.ins().big("birdsit", { t: "two", from: "no", m: "shake" }).pop("changes", "bang").alarm()]],
  [["", c => c.ins().big("birdsit", { t: "two", from: "no" }).stream("spark", { a: [0, 0.9], b: [-0.05, 1.7], s: 0.22, n: 4, w: 0.05, sp: 0.05 })], ["zap", c => c.ins().big("birdsit", { t: "zap", from: "no", m: "shake" }).hit("zap", 1).puff("zap")]],
  [["", c => c.room("sky").mid().big("eagle", { s: 1.9, y: 1.6 })], ["wings", c => c.ins().big("eagle", { t: "zap", s: 1.05, m: "shake" }).pop("wires", "bang", "t")]],
  [["", c => c.mid().who("W", -0.7, "determined", { arm: "up" }).big("pole", { x: 0.55, y: 1.6, s: 1.9, m: "still" }).pop("covers", "lock", "r", "#3fb56b")], ["apart", c => c.ins().big("pole", { m: "still" }).pop("apart", "tick")]],
  [["", c => c.room("park").close().who("YOU", 0, "smile", { arm: "point" }).pop("ground", "foot")], ["bridge", c => c.room("park").close().who("YOU", 0, "alarmed").stream("spark", { a: [0, 2.3], b: [0, 0.4], s: 0.25, n: 4, w: 0.15 })], ["never", c => c.room("park").close().who("YOU", 0, "terror", { arm: "up" }).pop("never", "cross").pop("line", "lightning", "l").hit("never", 0.6)]],
  [["", c => c.ins().big("birdsit", { from: "no" }).pop("special", "star")], ["minding", c => c.crane().big("tallwirer7", { y: 1.85, s: 3.7, z: -0.5, m: "still", from: "no" }).big("birdsit", { t: "sleep", y: 3.7, s: 1.3, z: -0.4, m: "still", from: "no" }).who("YOU", -0.6, "unbothered", { arm: "fold" })]],
]);
