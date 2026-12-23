// Why your eyes turn red in photos
import data from "./words-redeye.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#e4d8ec" }, { party: ["voice_party"], eye: ["rubeyes_inside"], lab: LAB, night: ["nightyard"], home: ["laugh_room"] }, [
  [["", c => c.room("party").ins().big("camera5", { t: "flash" }).hit("photo", 0.6)], ["demon", c => c.room("party").ins().big("demonphoto", {}).hit("demon", 0.8)], ["why", c => c.room("party").close().who("YOU", 0, "shock").pop("why", "q")]],
  [["", c => c.room("lab").ins().big("monster", {}).pop("evil", "cross")], ["blood", c => c.room("eye").ins().big("redcell", { t: "smile" }).hit("blood", 0.6)]],
  [["", c => c.room("eye").ins().big("tv5", {}).pop("retina", "tag", "t", "RETINA", 1.1)]],
  [["", c => c.room("eye").ins().big("vessel", {}).pop("fed", "redcell")]],
  [["", c => c.room("night").ins().big("pupil", { t: c.k < 10 ? "small" : "", m: "still" }).pop("wide", "bang")]],
  [["", c => c.room("party").ins().big("camera5", { t: "flash", m: "shake" }).hit("flash", 1)], ["fast", c => c.room("eye").ins().big("pupil", { m: "still" }).pop("close", "cross")]],
  [["", c => c.room("eye").ins().stream("bulb", { a: [-1.0, 2.0], b: [0, 1.3], s: 0.2, n: 5 }).big("redcell", { s: 0.5, y: 1.0 })], ["bounces", c => c.room("eye").ins().big("pupil", { t: "red", m: "still" }).pop("camera", "camera5")]],
  [["", c => c.room("eye").ins().big("pupil", { t: "red", from: "no", m: "pulse" })]],
  [["", c => c.room("party").ins().big("camera5", { t: c.k % 24 < 12 ? "flash" : "" })], ["shrink", c => c.room("eye").ins().big("pupil", { t: "small", m: "still" }).pop("shrink", "tick")]],
  [["", c => c.room("night").ins().big("mirrorcat", {})], ["mirror", c => c.room("night").ins().big("pupil", { t: "green", m: "still" }).pop("mirror", "tick")]],
  [["", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("important", "bang")]],
  [["", c => c.room("lab").ins().big("pupil", { t: "red", x: -0.27, s: 0.5, m: "still" }).big("pupil", { t: "white", x: 0.27, s: 0.5, m: "still" })], ["doctor", c => c.room("lab").close().who("SCI", 0, "stern").pop("doctor", "phone", "r", "DOCTOR").pop("serious", "bang", "l")]],
  [["", c => c.room("home").close().who("YOU", 0, "relief").pop("demon", "monster").pop("demon", "cross", "l")]],
  [["", c => c.room("home").ins().big("skull5", { m: "bob" }).pop("lit", "bulb")]],
]);
