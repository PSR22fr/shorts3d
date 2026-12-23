// Why bubbles are always round
import data from "./words-bubbles.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#cfe8c0", day: "#d4ecfa" }, { park: ["parkbg"], lab: LAB, snow: ["snowtown"], bath: ["shower_bath"] }, [
  [["", c => c.room("park").ins().big("wand", {})], ["star", c => c.room("park").ins().big("wand", { t: "star" })], ["still", c => c.room("park").ins().big("bubble5", { from: "b" }).hit("round", 0.4)]],
  [["", c => c.room("lab").ins().big("bubble5", { t: "sleep" }).pop("lazy", "pillow")]],
  [["", c => c.room("lab").ins().big("bubble5", {}).pop("soapy", "soapbar").pop("air", "cloud", "l")]],
  [["", c => c.room("lab").ins().big("bubble5", { m: "pulse", t: "evil", from: "no" }).pop("tight", "lock")]],
  [["", c => c.room("lab").ins().big("bubble5", { s: 0.95 - 0.35 * c.e, from: "no" }).pop("small", "arrowdown")], ["squash", c => c.room("lab").ins().big("cloud", { m: "shake" }).pop("can't", "cross")]],
  [["", c => c.room("lab").ins().big("box", {}).pop("shape", "q")], ["least", c => c.room("lab").ins().big("scale5", {}).pop("least", "bubble5")]],
  [["", c => c.room("park").ins().big("bubble5", {}).pop("wins", "medal", "r", "#1")]],
  [["", c => c.room("lab").close().who("B", 0, "smug", { arm: "up" }).pop("prove", "chart")], ["bubbles", c => c.room("lab").ins().big("bubble5", { t: "smile" }).pop("math", "cross")]],
  [["", c => c.room("lab").ins().big("prism", {}).pop("colors", "bubble5")], ["bounces", c => c.room("park").ins().big("bubble5", { m: "tilt" }).stream("spark", { a: [-1.0, 2.0], b: [-0.2, 1.4], s: 0.22, n: 4, z: 1.8 })]],
  [["", c => c.room("park").ins().big("bubble5", { t: "shock", m: "shake" })], ["pop", c => c.room("park").ins().big("burst5", {}).hit("pop", 0.8)]],
  [["", c => c.room("snow").ins().big("bubble5", { t: "ice" }).pop("freeze", "flake5").hit("freeze", 0.5)]],
  [["", c => c.room("bath").ins().big("foam5", { m: "still" }).pop("flat", "tick")]],
  [["", c => c.room("park").close().who("YOU", 0, "overwhelmed", { arm: "fist", m: "shake" }).pop("hard", "cross")]],
  [["", c => c.room("park").ins().big("bubble5", { t: "sleep" }).pop("doesn't", "heart")]],
]);
