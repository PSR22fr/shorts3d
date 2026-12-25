// The puddle on a hot road is really the sky
import data from "./words-roadpuddle.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#f6e2bd", day: "#fbe9c8" }, { road: ["roadq7"], dry: ["dry"], lab: LAB, dream: ["dream"], home: ["bedwall"] }, [
  [["", c => c.room("dry").close().who("YOU", 0, "overwhelmed", { arm: "up" }).pop("rained", "raincloud", "r").pop("weeks", "cross", "l")], ["puddle", c => c.room("road").ins().big("puddleq7", { t: "smile", y: 1.35, s: 1.04 }).pop("road", "q", "r")]],
  [["", c => c.room("road").ins().big("car6", { x: -0.6, to: [-0.15, 1.35], y: 1.35, s: 0.7, from: "no" }).big("puddleq7", { t: "shock", x: 0.33, y: 1.15, s: 0.42, from: "no" })], ["gone", c => c.room("road").close().who("YOU", 0, "confused", { arm: "shrug" }).puff("gone", 0.5, 1.2, 0.7)], ["further", c => c.room("road").ins().big("puddleq7", { t: "run,laugh", x: -0.3, to: [0.05, 1.4], y: 1.3, s: 1.0, from: "no", m: "tilt" })]],
  [["", c => c.room("road").ins().big("puddleq7", { t: "meh", y: 1.35, s: 1.04, from: "no" }).pop("water", "raindrop", "l").pop("water", "cross", "r")], ["piece", c => c.room("road").ins().big("puddleq7", { t: c.after("sky") ? "sky" : "shock", y: 1.35, s: 1.04, from: "no" }).puff("sky", 0, 1.35, 1)]],
  [["", c => c.room("road").close().who("YOU", -0.35, "puzzled", { arm: "point", look: 1 }).big("puddleq7", { t: "sky", x: 0.32, y: 0.75, s: 0.95, from: "no" }).pop("down", "arrowdown", "r").pop("up", "arrowup", "l")]],
  [["", c => c.room("dry").ins().big("chefsunq7", { y: 1.72, s: 0.72, m: "tilt" }).big("panroadq7", { y: 1.08, s: 0.72, z: 1.7, from: "b" })], ["and", c => c.room("dry").ins().big("panroadq7", { t: "air", y: 1.35, s: 1.04, from: "no", m: "shake" })]],
  [["", c => c.room("lab").close().who("SCI", -0.45, "aha", { arm: "point" }).big("layersq7", { x: 0.36, y: 1.5, s: 1.0, m: "still" })], ["bottom", c => c.room("lab").ins().big("layersq7", { y: 1.35, s: 1.04, from: "no", m: "still" })]],
  [["", c => c.room("lab").ins().big("layersq7", { t: "ray", y: 1.35, s: 1.04, from: "no", m: "still" }).hit("curves", 0.4)], ["right", c => c.room("road").close().who("YOU", 0, "shock", { arm: "hips" }).pop("eye", "eye", "t")]],
  [["", c => c.room("lab").ins().big("brainq7", { t: "ruler,smile", y: 1.35, s: 1.04, m: "tilt" })], ["straight", c => c.room("lab").ins().big("layersq7", { t: "line", y: 1.35, s: 1.04, from: "no", m: "still" })], ["puts", c => c.room("road").ins().big("rugq7", { y: 1.3, s: 1.04, from: "t" }).hit("floor", 0.6)]],
  [["", c => c.room("lab").ins().big("brainq7", { t: "meh", x: -0.1, y: 1.25, s: 0.95 }).pop("blue", "rugq7", "r", "", 1.2)], ["must", c => c.room("lab").ins().big("brainq7", { t: "smile", x: -0.1, y: 1.25, s: 0.95, from: "no" }).pop("puddle", "puddleq7", "r", "smile", 1.3)]],
  [["", c => c.room("road").close().who("YOU", 0, "worried", { arm: "chest" }).pop("head", "brainq7", "r", "sad", 1.1).pop("head", "cross", "l")], ["photo", c => c.room("road").ins().big("camq7", { t: c.k < 9 ? "flash" : "", y: 1.35, s: 1.04, m: "still" }).hit("photo", 0.4)]],
  [["", c => c.room("road").ins().big("puddleq7", { t: "run,shock", x: -0.1, to: [0.04, 1.4], y: 1.3, s: 0.95, from: "l", m: "tilt" })], ["trick", c => c.room("road").ins().big("viewq7", { t: "far", y: 1.35, s: 1.04, m: "still" })]],
  [["", c => c.room("road").ins().big("viewq7", { t: "near", y: 1.35, s: 1.04, from: "no", m: "still" })]],
  [["", c => c.room("road").ins().big("car6", { x: -0.55, to: [-0.1, 1.2], y: 1.2, s: 0.75, from: "no", m: "shake" }).big("puddleq7", { t: "run,laugh", x: 0.1, to: [0.32, 1.65], y: 1.6, s: 0.5, from: "no", m: "tilt" })]],
  [["", c => c.room("dream").ins().big("parkq7", { t: c.after("sky") ? "shock" : "smile", y: 1.35, s: 1.04 }).hit("sky", 0.6)]],
]);
