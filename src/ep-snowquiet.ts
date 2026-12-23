// Why snow makes the world quiet
import data from "./words-snowquiet.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#f4f8fc", day: "#d4e4f8" }, { snow: ["snowtown"], lab: LAB, studio: ["voice_studio"] }, [
  [["", c => c.room("snow").mid().who("YOU", 0, "awe").stream("flake5", { a: [0, 3.2], b: [0, 0.4], s: 0.3, n: 9, w: 1.8 }).pop("quiet", "mouthshut")], ["it's", c => c.room("snow").close().who("YOU", 0, "aha").pop("real", "tick")]],
  [["", c => c.room("snow").ins().big("knob", {}).pop("down", "arrowdown")], ["snow", c => c.room("snow").ins().big("snowpile", {}).hit("snow", 0.4)]],
  [["", c => c.room("lab").ins().big("snowpile", {}).pop("solid", "cross")], ["mostly", c => c.room("lab").ins().big("cloud", {}).pop("air", "tick")]],
  [["", c => c.room("snow").ins().stream("flake5", { a: [0, 2.4], b: [0, 0.7], s: 0.4, n: 9, w: 0.8 })], ["tiny", c => c.room("lab").ins().big("flake5", { x: -0.3, y: 1.05, s: 0.55 }).big("flake5", { x: 0.28, y: 1.5, s: 0.55, m: "tilt" })]],
  [["", c => c.room("snow").ins().big("snowpile", {}).stream("noise", { a: [-1.0, 2.0], b: [0, 1.3], s: 0.26, n: 5, z: 1.8 })], ["stuck", c => c.room("snow").ins().big("noise", { t: "", m: "shake" }).pop("stuck", "lock")]],
  [["", c => c.room("studio").mid().who("P1", 0, "joy", { arm: "up" }).pop("foam", "sponge").pop("studio", "mic", "l")]],
  [["", c => c.room("snow").ins().big("boot5", {}).pop("centimeters", "tag", "t", "A FEW CM", 1.2)], ["soak", c => c.room("snow").ins().big("sponge", { m: "pulse" }).pop("sound", "noise")]],
  [["", c => c.room("snow").ins().big("house5", {}).pop("outside", "cross")], ["cars", c => c.room("snow").ins().big("car5", {}).pop("fewer", "arrowdown")], ["birds", c => c.room("snow").ins().big("birdsit", {}).pop("hiding", "blanket")]],
  [["", c => c.room("snow").ins().big("snowpile", { m: "shake" }).pop("melts", "drop")], ["freezes", c => c.room("snow").ins().big("icecube", {}).pop("smooth", "star").hit("hard", 0.4)]],
  [["", c => c.room("snow").ins().big("icecube", { y: 0.95, s: 0.7 }).stream("noise", { a: [0, 1.4], b: [0.9, 2.2], s: 0.28, n: 5, z: 1.8 }).pop("further", "bang", "l")]],
  [["", c => c.room("snow").close().who("YOU", 0, "smug", { arm: "point" }).pop("fresh", "flake5")]],
  [["", c => c.room("snow").ins().big("boot5", { m: "still", y: 1.25 + 0.15 * Math.abs(Math.sin(c.f * 0.2)) }).hit("crunch", 0.7)], ["thousands", c => c.room("snow").ins().big("flake5", { t: "shock", m: "shake" }).hit("breaking", 0.8).pop("breaking", "bang")]],
  [["", c => c.room("snow").close().who("YOU", 0, "relief")], ["blanket", c => c.room("snow").ins().big("city5", { m: "still" }).pop("city", "blanket")]],
]);
