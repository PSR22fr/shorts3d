// Why lightning never goes in a straight line
import data from "./words-lightningzag.json";
import { make, LAB } from "./kit";
const n = (c: { e: number }, m = 6) => Math.min(m, Math.floor(c.e * (m + 0.99)));
export default make(data, { disc: "#d6d8ea", night: "#1c1d4a", day: "#ccd2ea" }, { storm: ["storm"], lab: LAB, city: ["rainy"], park: ["parkbg"], win: ["rainywindow"] }, [
  [["", c => c.room("storm").ins().big("boltrunq7", { x: -0.3, to: [0.02, 1.35], y: 1.35, s: 1.05, from: "l", m: "tilt" })], ["why", c => c.room("storm").close().who("YOU", -0.4, "puzzled", { arm: "point" }).big("lightning", { x: 0.4, y: 1.7, s: 1.1, from: "t" }).pop("crooked", "q", "l")]],
  [["", c => c.room("storm").ins().big("boltrunq7", { t: "meh", x: -0.15, y: 1.35, s: 0.9, from: "no" }).pop("idea", "q", "r")], ["where", c => c.room("storm").ins().big("signpostq7", { y: 1.35, s: 1.08, from: "b", m: "still" })]],
  [["", c => c.room("storm").ins().big("raincloud", { y: 1.75, s: 0.9, m: "still" }).big("leadq7", { t: "tiptoe,evil", y: 1.6, to: [0, 1.05], s: 0.55, z: 1.7, from: "no" })], ["can't", c => c.room("storm").close().who("YOU", 0, "bored", { arm: "hips" }).pop("see", "eye", "r").pop("see", "cross", "l")]],
  [["", c => c.room("storm").ins().big("leadq7", { t: "flag,smile", y: 1.2, s: 0.86 }).pop("leader", "tag", "t", "LEADER", 0.85)], ["terrible", c => c.room("storm").ins().big("leadq7", { t: "map,shock", y: 1.3, s: 1.08, from: "no", m: "tilt" })]],
  [["", c => c.room("lab").ins().big("pathq7", { t: `step,${c.after("jumps") ? 1 : 0}`, y: 1.35, s: 1.04, m: "still" }).hit("jumps", 0.5)], ["then", c => c.room("lab").ins().big("pathq7", { t: `step,${c.after("jumps:1") ? 3 : c.after("new") ? 2 : 1}`, y: 1.35, s: 1.04, from: "no", m: "still" }).hit("jumps:1", 0.5)]],
  [["", c => c.room("storm").ins().big("feelq7", { y: 1.35, s: 1.08, m: "tilt" })]],
  [["", c => c.room("lab").ins().big("pathq7", { t: `step,${3 + n(c, 2)}`, y: 1.35, s: 1.04, from: "no", m: "still" })], ["family", c => c.room("lab").ins().big("mallq7", { y: 1.35, s: 1.04, m: "shake" })]],
  [["", c => c.room("lab").ins().big("pathq7", { t: "step,6", y: 1.35, s: 1.04, from: "no", m: "still" })], ["and", c => c.room("park").ins().big("groundq7", { y: 1.3, s: 1.04, from: "b" }).hit("reaches", 0.4)]],
  [["", c => c.room("storm").ins().big("sparkupq7", { t: "tree", y: 1.35, s: 1.08, from: "no" })], ["tower", c => c.room("storm").ins().big("sparkupq7", { t: c.after("touch") ? "tower,flash" : "tower", y: 1.35, s: 1.08, from: "no" }).hit("touch", 0.6)], ["flash", c => c.room("lab").ins().big("pathq7", { t: "flash,6", y: 1.35, s: 1.04, from: "no", m: "shake" }).hit("flash", 1)]],
  [["", c => c.room("lab").close().who("SCI", 0, "suspicious", { arm: "up" }).pop("strange", "bang", "r")], ["bright", c => c.room("lab").ins().big("pathq7", { t: `flash,${n(c)}`, y: 1.35, s: 1.04, from: "no", m: "still" })]],
  [["", c => c.room("lab").ins().big("pathq7", { t: `flash,${n(c, 4)}`, y: 1.35, s: 1.04, from: "no", m: "still" })], ["leader", c => c.room("storm").ins().big("leadq7", { t: "map,smile", y: 1.3, s: 1.08, from: "no" }).pop("made", "medal", "r")]],
  [["", c => c.room("storm").ins().big("foolq7", { y: 1.3, s: 1.08 }).pop("down", "arrowdown", "l").pop("down", "cross", "r")]],
  [["", c => c.room("city").close().who("YOU", 0, "alarmed", { arm: "up" }).pop("thunder", "boom5", "r", "", 1.2)], ["go", c => c.room("win").ins().big("indoorq7", { y: 1.35, s: 1.04, m: "still" })]],
  [["", c => c.room("storm").ins().big("boltrunq7", { t: "meh", x: -0.15, to: [0.03, 1.35], y: 1.35, s: 0.95, from: "l", m: "tilt" })], ["don't", c => c.room("park").ins().big("spotq7", { t: c.after("ends") ? "boom" : "", y: 1.55, s: 1.04, from: "no", m: "still" }).hit("ends", 1)]],
]);
