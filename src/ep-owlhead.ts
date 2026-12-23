// How owls turn their heads so far
import data from "./words-owlhead.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d9ccb8", day: "#c4cdec" }, { night: ["nightyard"], lab: LAB, neck: ["blush_inside"], home: ["laugh_room"] }, [
  [["", c => c.ins().big("owl5", { t: c.k < 14 ? "" : "back" }).hit("around", 0.5)], ["you", c => c.close().who("YOU", 0, "shock", { arm: "chest" }).pop("die", "bang")]],
  [["", c => c.ins().big("owl5", {}).pop("need", "q")], ["stuck", c => c.ins().big("owl5", { from: "no" }).pop("eyes", "eye").pop("stuck", "lock", "l")]],
  [["", c => c.room("lab").ins().big("eye", { x: -0.26, s: 0.5 }).big("tube5", { x: 0.26, s: 0.5 }).pop("tubes", "tag", "t", "TUBES", 1)], ["roll", c => c.room("lab").ins().big("tube5", { from: "no" }).pop("roll", "cross")]],
  [["", c => c.ins().big("owl5", { t: "tilt", m: "still" }).pop("face", "face")]],
  [["", c => c.room("lab").ins().big("neckbones", { t: "7", m: "still" }).pop("you", "tag", "l", "YOU", 1)], ["fourteen", c => c.room("lab").ins().big("neckbones", { t: "14", m: "still" }).pop("fourteen", "tag", "l", "OWL", 1)]],
  [["", c => c.room("lab").ins().big("bone", {}).pop("scary", "cross")], ["blood", c => c.room("neck").ins().big("redcell", { t: "shock" }).hit("blood", 0.6).alarm()]],
  [["", c => c.room("neck").ins().big("heatpipes", { m: "shake", s: 0.9 - 0.3 * c.e, from: "no" }).pop("squeeze", "bang")], ["brain", c => c.room("lab").ins().big("brain", { m: "shake" }).pop("brain", "battery")]],
  [["", c => c.ins().big("owl5", {}).pop("fixed", "tick")], ["holes", c => c.room("lab").ins().big("neckbones", { t: "14", m: "still" }).pop("extra", "tag", "l", "BIG HOLES", 1.1)]],
  [["", c => c.room("neck").ins().big("vessel", {}).pop("wider", "tick")], ["tank", c => c.room("neck").ins().big("bathtub", {}).pop("tank", "drop").pop("blood", "redcell", "l")]],
  [["", c => c.room("lab").ins().big("brain", { m: "pulse" }).pop("fed", "tick")], ["twist", c => c.ins().big("owl5", { t: "tilt" }).pop("twist", "spin5")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("seventy", "tag", "r", "270°", 1.3)]],
  [["", c => c.ins().big("record", { m: "spin" }).pop("movie", "cross")]],
  [["", c => c.mid().who("YOU", 0.4, "nervous", { m: "walk" }).big("owl5", { x: -0.8, y: 1.4, s: 1 })], ["back", c => c.low().spot().big("owl5", { s: 1.3, y: 1.4, m: "still" }).pop("feet", "eye")]],
]);
