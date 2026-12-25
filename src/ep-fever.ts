// Why you feel cold when you have a fever
import data from "./words-fever.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd8c4", day: "#dcd8f0" }, { bed: ["bedside"], brain: ["babymem_brain"], blood: ["blush_inside"], lab: LAB }, [
  [["", c => c.room("bed").close().who("YOU", 0, "overwhelmed", { m: "shake" }).pop("burning", "fire")], ["blanket", c => c.room("bed").ins().big("blanket", {}).pop("blanket", "flake")], ["sense", c => c.room("bed").close().who("YOU", 0, "confused").pop("sense", "q")]],
  [["", c => c.room("lab").ins().big("thermo", { m: "shake" }).pop("breaking", "cross")], ["plan", c => c.room("lab").close().who("SCI", 0, "smug", { arm: "point" }).pop("plan", "chart")]],
  [["", c => c.room("brain").ins().big("thermostat", {}).pop("brain", "brain")]],
  [["", c => c.room("blood").ins().stream("microbe", { a: [-1.1, 1.8], b: [0.7, 1.1], s: 0.35, n: 6, t: "#5cc46a,evil" })], ["alarm", c => c.room("blood").ins().big("smokealarm", { m: "shake" }).alarm()]],
  [["", c => c.room("brain").ins().big("thermostat", { t: c.k < 14 ? "37" : c.k < 24 ? "38" : "39" }).hit("purpose", 0.6)]],
  [["", c => c.room("brain").ins().big("thermostat", { t: "39", from: "no" }).pop("thirty", "tag", "l", "YOU: 37", 1.2)], ["freezing", c => c.room("bed").close().who("YOU", 0, "overwhelmed", { m: "shake" }).pop("freezing", "flake")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "overwhelmed", { m: "shake", arm: "chest" }).pop("shiver", "flake")], ["blanket", c => c.room("bed").ins().big("blankets", {}).pop("house", "blanket")]],
  [["", c => c.room("blood").ins().big("microbe", { t: "#5cc46a,sad", m: "shake" }).pop("hot", "fire").pop("slower", "snail", "l")], ["fighter", c => c.room("blood").ins().big("tcell", { m: "pulse" }).hit("better", 0.5)]],
  [["", c => c.room("blood").mid().big("tcell", { x: -0.6, y: 1.4, s: 1.3 }).big("microbe", { x: 0.8, y: 1.1, s: 0.6, t: "#5cc46a,shock", m: "shake" })], ["down", c => c.room("brain").ins().big("thermostat", { t: "37" }).pop("down", "arrowdown")]],
  [["", c => c.room("bed").close().who("YOU", 0, "overwhelmed").pop("hot", "fire")], ["throw", c => c.room("bed").ins().big("blanket", { x: 0, to: [0.55, 1.6], from: "no", rz: c.e }).hit("throw", 0.7)], ["sweat", c => c.room("bed").close().who("YOU", 0, "relief").stream("drop", { a: [0, 1.9], b: [0, 0.8], s: 0.13, n: 6, w: 0.6 })]],
  [["", c => c.room("lab").ins().big("thermo", {}).pop("breaks", "tick")]],
  [["", c => c.room("lab").ins().big("thermostat", { t: "41", m: "shake" }).pop("dangerous", "bang").alarm()], ["baby", c => c.room("bed").ins().big("babys7", { t: "sad" }).pop("doctor", "phone", "r", "DOCTOR")]],
  [["", c => c.room("bed").ins().big("glass", {}).pop("water", "drop").pop("rest", "pillow", "l")]],
  [["", c => c.room("bed").close().who("YOU", 0, "smug").pop("sick", "cross")], ["driving", c => c.room("blood").mid().big("car6", { x: -0.8, y: 0.9, s: 1.5, to: [0.3, 0.9], from: "no" }).big("tcell", { x: -0.8, y: 1.7, s: 0.6, z: 0.8, to: [0.3, 1.7], from: "no", t: "smile" })]],
]);
