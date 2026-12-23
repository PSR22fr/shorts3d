// Why penguins' feet don't freeze
import data from "./words-penguinfeet.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#e2f2fa", day: "#cfe8f8" }, { ice: ["icefield"], lab: LAB, leg: ["blush_inside"], lake: ["lake"] }, [
  [["", c => c.mid().big("penguin5", { x: -0.8, s: 1.1, y: 1.0 }).big("penguin5", { x: 0.7, s: 1.1, y: 1.0 })], ["why", c => c.ins().big("foot", {}).pop("freeze", "flake").pop("freeze", "q", "l")]],
  [["", c => c.mid().who("YOU", 0, "overwhelmed", { m: "shake", arm: "chest" }).pop("ten", "clock")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("plumbing", "heatpipes", "r", "", 1.3)]],
  [["", c => c.room("leg").ins().big("heatpipes", { m: "still" }).pop("warm", "fire")], ["cold", c => c.room("leg").ins().big("heatpipes", { m: "still", from: "no" }).pop("cold", "flake", "l").pop("wrapped", "spin5")]],
  [["", c => c.room("leg").ins().big("redcell", { t: "smile", x: -0.26, s: 0.5 }).big("redcell", { t: "shock", x: 0.26, s: 0.5 }).pop("heat", "fire", "t")]],
  [["", c => c.ins().big("penguin5", {}).pop("body", "fire")], ["instead", c => c.ins().big("icecube", { t: "sad" }).pop("ice", "cross")]],
  [["", c => c.ins().big("thermo", {}).pop("cold", "flake")], ["above", c => c.room("lab").ins().big("thermo", { from: "no" }).pop("freezing", "tag", "t", "JUST ABOVE 0", 1.3)]],
  [["", c => c.ins().big("icecube", { t: "evil" }).pop("not", "cross")]],
  [["", c => c.room("leg").ins().big("heatpipes", { s: 1 - 0.35 * c.e, m: "still", from: "no" }).pop("smaller", "tick")]],
  [["", c => c.ins().big("penguin5", { rz: -0.22 * c.e, m: "still" }).pop("lean", "tick")], ["toes", c => c.ins().big("foot", {}).pop("break", "pillow")]],
  [["", c => c.ins().big("penguin5", {}).big("egg", { y: 0.78, s: 0.25, z: 1.8 }).pop("dads", "tag", "t", "DAD", 1)], ["warm", c => c.ins().big("egg", { t: "" }).pop("warm", "blanket")]],
  [["", c => c.room("lake").ins().big("duck", {}).pop("trick", "tick")], ["swim", c => c.room("lake").ins().big("duck", { x: -0.5, to: [0.4, 1.2], from: "no" }).pop("winter", "flake")]],
  [["", c => c.ins().big("penguin5", {}).pop("magic", "star").pop("magic", "cross", "l")], ["pipes", c => c.room("leg").ins().big("heatpipes", { m: "pulse" }).pop("good", "medal")]],
]);
