// Why leaves change color
import data from "./words-leaves.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d8b860", day: "#f0dcc4" }, { wood: ["autumn"], park: ["parkbg"], lab: LAB, snow: ["snowtown"], kitchen: ["breath_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]] }, [
  [["", c => c.room("wood").ins().big("leaf5", { t: "yellow" }).pop("don't", "cross")], ["whole", c => c.room("wood").close().who("YOU", 0, "shock").pop("whole", "leaf5", "r", "yellow")]],
  [["", c => c.room("wood").ins().big("leaf5", { t: "yellow", m: "tilt" }).pop("hiding", "blanket")]],
  [["", c => c.room("park").ins().big("leaf5", {}).pop("chlorophyll", "tag", "t", "CHLOROPHYLL", 1.4)], ["catches", c => c.room("park").ins().big("sun", {}).pop("food", "sandwich")]],
  [["", c => c.room("park").ins().big("leaf5", { m: "pulse", from: "no" }).pop("covers", "paint5")]],
  [["", c => c.room("wood").ins().big("sun", { t: "", s: 0.9 - 0.5 * c.e, from: "no" }).pop("shorter", "clock")], ["cold", c => c.room("wood").ins().big("thermo", {}).pop("cold", "flake")], ["tree", c => c.room("wood").ins().big("tree5", { t: "#5cb84a" }).pop("math", "chart")]],
  [["", c => c.room("lab").ins().big("leaf5", {}).pop("costs", "bang")], ["breaks", c => c.room("wood").ins().big("tree5", { t: "#a8b84a", m: "shake" })], ["saves", c => c.room("wood").ins().big("box", { t: "NEXT YEAR" }).pop("year", "tick")]],
  [["", c => c.room("wood").ins().big("leaf5", { x: 0, to: [-0.85, 1.75], from: "no" })], ["yellow", c => c.room("wood").ins().big("leaf5", { t: "yellow", m: "pulse" }).hit("finally", 0.4).pop("show", "star")]],
  [["", c => c.room("wood").ins().big("leaf5", { t: "red" }).hit("red", 0.6).pop("fresh", "star")]],
  [["", c => c.room("wood").ins().big("sunscreen", {}).pop("protect", "leaf5", "r", "red")]],
  [["", c => c.room("wood").ins().big("brickwall", {}).pop("wall", "leaf5", "r", "yellow")], ["cuts", c => c.room("wood").ins().big("scissors", { m: "shake" }).hit("cuts", 0.8)]],
  [["", c => c.room("wood").ins().big("leaf5", { t: "brown", y: 2.1, to: [0.2, 0.9], m: "tilt", from: "no" })], ["fired", c => c.room("wood").ins().big("leaf5", { t: "brown", m: "shake" }).pop("fired", "sign", "t", "FIRED", 1.3).hit("fired", 0.7)]],
  [["", c => c.room("snow").ins().big("tree5", { t: "bare" }).pop("water", "drop")], ["catch", c => c.room("snow").ins().big("snowpile", {}).pop("snow", "weight")]],
  [["", c => c.room("wood").mid().crowd(["P0", "P1", "P3"], ["awe", "joy"], undefined, "up", 0.8).pop("pretty", "heart", "t")], ["fridge", c => c.room("kitchen").ins().big("fridge", {}).pop("fridge", "leaf5", "r", "brown")]],
]);
