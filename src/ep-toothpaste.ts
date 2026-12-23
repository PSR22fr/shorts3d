// Why orange juice tastes awful after brushing
import data from "./words-toothpaste.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#dff3ff" }, { bath: ["grey_bath"], home: ["breath_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], mouth: ["breath_mouth"], lab: LAB }, [
  [["", c => c.close().who("YOU", 0, "biggrin").pop("teeth", "brush")], ["grab", c => c.room("home").close().who("YOU", -0.3, "smile").big("oj", { x: 0.6, y: 1.3, s: 0.9 })], ["tastes", c => c.room("home").close().who("YOU", 0, "disgust", { m: "shake" }).pop("betrayal", "oj", "r", "evil").hit("betrayal", 0.8)]],
  [["", c => c.room("home").ins().big("oj", { t: "sad" }).pop("fine", "tick")], ["hacked", c => c.room("mouth").ins().big("tongue", { m: "shake" }).pop("hacked", "tag", "t", "HACKED", 1).alarm()]],
  [["", c => c.room("bath").ins().big("tubepaste", { from: "l" }).pop("sls", "tag", "r", "SLS")], ["foam", c => c.room("bath").close().who("YOU", 0, "grin").stream("foam", { a: [0, 1.2], b: [0, 2.3], s: 0.32, n: 7, w: 0.7 })]],
  [["", c => c.room("mouth").ins().big("tongue", { from: "b" })], ["sweet", c => c.room("mouth").ins().big("bud", { t: "sweet,smile", x: -0.27, s: 0.52 })], ["bitter", c => c.room("mouth").ins().big("bud", { t: "sweet,smile", x: -0.27, s: 0.52, from: "no" }).big("bud", { t: "bitter,meh", x: 0.27, s: 0.52 })]],
  [["", c => c.room("mouth").ins().big("foam", { m: "pulse" }).pop("rude", "bang")]],
  [["", c => c.room("mouth").ins().big("bud", { t: "sweet,smile" }).stream("foam", { a: [-0.5, 2.0], b: [0, 1.3], s: 0.25 })], ["down", c => c.room("mouth").ins().big("bud", { t: "sweet,sleep", from: "no" })], ["sugar", c => c.room("mouth").ins().big("sugar", { t: "sad" }).pop("missing", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking", { arm: "point" })], ["washes", c => c.room("mouth").ins().big("bud", { t: "bitter,sleep" }).big("blanket", { y: 1.0, s: 0.5, z: 1.8, m: "still", from: "no", to: [0.7, 0.6] }).stream("foam", { a: [-0.5, 1.8], b: [0.5, 1.0], s: 0.25 })], ["quiet", c => c.room("mouth").ins().big("bud", { t: "bitter,evil", from: "no" })]],
  [["", c => c.room("mouth").ins().big("bud", { t: "sweet,sleep" })], ["bitter", c => c.room("mouth").ins().big("bud", { t: "bitter,shock", m: "shake" }).hit("screaming", 0.9).pop("screaming", "bubble", "r", "AAAH!", 1.2)]],
  [["", c => c.room("home").ins().big("oj", {}).pop("bitter", "bud", "r", "bitter,meh", 1.2)], ["you", c => c.room("home").close().who("YOU", 0, "awkward", { arm: "shrug" })]],
  [["", c => c.room("bath").close().who("YOU", 0, "relief").pop("off", "tick")], ["give", c => c.room("bath").ins().big("clock", { m: "tilt" }).pop("minutes", "bud", "r", "sweet,smile")]],
  [["", c => c.room("bath").close().who("YOU", 0, "idea").pop("flip", "cross")], ["juice", c => c.room("lab").ins().big("tooth", { t: "soft" }).stream("drop", { a: [0, 2.1], b: [0, 1.5], s: 0.16, w: 0.45 })], ["brushing", c => c.room("lab").ins().big("tooth", { t: "soft", from: "no", m: "shake" }).big("brush", { x: 0.2, y: 1.5, s: 0.55, z: 1.8, m: "shake" }).pop("hurt", "bang", "l").hit("hurt", 0.5)]],
  [["", c => c.room("bath").close().who("YOU", 0, "thinking").pop("morning", "sun", "t").pop("pick", "brush", "l").pop("one", "oj", "r")]],
  [["", c => c.room("bath").ins().big("tooth", { m: "tilt" }).pop("teeth", "star")], ["happy", c => c.room("home").close().who("YOU", -0.3, "joy", { m: "jump" }).big("oj", { x: 0.6, y: 1.3, s: 0.9 }).pop("breakfast", "heart", "l")]],
]);
