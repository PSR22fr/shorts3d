// Octopuses are basically aliens
import data from "./words-octopus.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#cfe0fa", day: "#bcd8f4" }, { sea: ["sea"], lab: LAB, tank: ["shiver_pool"], brain: ["babymem_brain"] }, [
  [["", c => c.ins().big("heart3", {})], ["blue", c => c.ins().big("bluecell5", {}).pop("blood", "drop")], ["arms", c => c.ins().big("tentacle", { t: "evil" }).pop("think", "brain")]],
  [["", c => c.ins().big("octor7", {}).pop("arms", "tentacle", "r", "smile")]],
  [["", c => c.room("brain").ins().stream("neuron", { a: [-0.8, 1.0], b: [0.8, 1.8], s: 0.3, n: 9, w: 0.6 }).pop("million", "tag", "t", "500 MILLION", 1.3)], ["most", c => c.ins().big("octor7", { t: "meh" }).pop("head", "brain").pop("head", "cross", "l")]],
  [["", c => c.ins().big("tentacle", { t: "smile", m: "tilt" }).pop("arms", "brain").hit("arms", 0.5)]],
  [["", c => c.ins().big("tentacle", { t: "smile" }).pop("taste", "tongue").pop("touch", "hand", "l")], ["asking", c => c.ins().big("tentacle", { t: "evil", from: "no" }).pop("brain", "brain").pop("without", "cross", "l")]],
  [["", c => c.room("lab").ins().big("tentacle", { t: "shock", m: "shake" }).pop("pain", "bang").pop("while", "clock", "l")]],
  [["", c => c.ins().big("heart3", {}).pop("two", "tag", "l", "GILLS x2", 1.1)], ["third", c => c.ins().big("heart3", { from: "no", m: "pulse" }).pop("third", "tag", "r", "BODY x1", 1.1)]],
  [["", c => c.ins().big("heart3", { from: "no", m: "still" }).pop("stops", "cross").hit("stops", 0.6)], ["tired", c => c.ins().big("octor7", { t: "sleep" }).pop("tired", "battery")], ["crawl", c => c.ins().big("octor7", { x: -0.6, y: 0.9, to: [0.4, 0.9], from: "no", s: 0.7 }).pop("crawl", "snail")]],
  [["", c => c.room("lab").ins().big("bluecell5", {}).pop("copper", "tag", "t", "COPPER", 1)], ["yours", c => c.room("lab").ins().big("redcell", {}).pop("iron", "tag", "t", "IRON", 1)]],
  [["", c => c.ins().big("bluecell5", {}).pop("cold", "flake").pop("air", "foam", "l")]],
  [["", c => c.ins().big("octor7", { s: 0.9 - 0.6 * c.e, x: -0.4, to: [0.4, 1.2], from: "no" }).pop("squeeze", "ring5")], ["beak", c => c.ins().big("beak5", {}).pop("hard", "bang")]],
  [["", c => c.room("tank").mid().big("octor7", { t: "evil", x: -0.8, y: 0.9, s: 1.2, to: [0.7, 0.9], from: "no" }).pop("escaped", "dooropen", "t")]],
  [["", c => c.room("lab").ins().big("ufo", { y: 2.2, to: [0, 1.4], from: "no" }).hit("aliens", 0.6)], ["octopus", c => c.ins().big("octor7", { t: "evil" }).pop("octopus", "ufo")]],
]);
