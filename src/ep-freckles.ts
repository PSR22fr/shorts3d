// What freckles really are
import data from "./words-freckles.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0b4" }, { beach: ["timefly_beach"], skin: ["sweat_skin"], lab: LAB, home: ["laugh_room"], snow: ["lips_snow"] }, [
  [["", c => c.room("home").ins().big("frecklef", {}).pop("dirt", "cross")], ["umbrellas", c => c.room("skin").ins().stream("brolly", { a: [-0.7, 1.0], b: [0.7, 1.7], s: 0.4, n: 6, w: 0.6 })]],
  [["", c => c.room("beach").ins().big("sunevil", {}).pop("drawing", "paint5")]],
  [["", c => c.room("skin").ins().big("pigment", {}).pop("color", "paint5")], ["melanin", c => c.room("skin").ins().big("brolly", {}).pop("sun", "sun").pop("blocks", "cross", "l")]],
  [["", c => c.room("skin").ins().big("pigment", {}).pop("evenly", "tick")], ["tan", c => c.room("beach").close().who("YOU", 0, "smug").pop("tan", "tag", "r", "TAN", 1.2)]],
  [["", c => c.room("skin").ins().big("pigment", { t: "evil", m: "shake" }).hit("hard", 0.7)], ["rest", c => c.room("skin").ins().big("pigment", { t: "sleep" }).pop("anything", "moon")]],
  [["", c => c.room("home").ins().big("frecklef", {}).hit("dots", 0.4)]],
  [["", c => c.room("home").ins().big("baby", {}).pop("freckles", "cross")], ["sunlight", c => c.room("beach").ins().big("sun", {}).pop("first", "tick")]],
  [["", c => c.room("beach").ins().big("frecklef", { m: "pulse" }).pop("summer", "sun")], ["fade", c => c.room("snow").ins().big("frecklef", { t: "faint" }).pop("winter", "flake")]],
  [["", c => c.room("lab").ins().big("dna", {}).pop("one", "tag", "t", "1 GENE", 1.1)], ["red", c => c.room("lab").ins().big("frecklef", { t: "none" }).pop("red", "dna")]],
  [["", c => c.room("beach").ins().big("tomato", { m: "shake" }).pop("burns", "fire")], ["warning", c => c.room("beach").ins().big("frecklef", {}).pop("warning", "bang")]],
  [["", c => c.room("beach").ins().big("sunscreen", {}).pop("sunscreen", "bubble", "t", "USE ME", 1.2)]],
  [["", c => c.room("lab").ins().big("frecklef", {}).pop("harmless", "tick")], ["shape", c => c.room("lab").ins().big("lenst7", { t: c.after("size") ? "size" : c.after("color") ? "color" : c.k > 12 ? "shape" : "" }).pop("size", "bang")], ["doctor", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("doctor", "phone", "r", "DOCTOR")]],
  [["", c => c.room("home").ins().big("map5", {})]],
  [["", c => c.room("beach").mid().crowd(["P0", "P1", "P2", "P3"], ["joy", "laugh"], "jump", "up", 1.0).pop("summer", "sun", "t")]],
]);
