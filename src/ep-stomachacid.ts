// Why your stomach doesn't digest itself
import data from "./words-stomachacid.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd8d0" }, { gut: ["burp_inside"], lab: LAB, doc: ["coldhands_doc"], home: ["laugh_room"] }, [
  [["", c => c.room("gut").ins().big("acid", { m: "shake" }).pop("metal", "hammer")], ["stomach", c => c.room("gut").ins().big("stomach", {}).pop("itself", "q")]],
  [["", c => c.room("gut").ins().big("stomach", { m: "shake", from: "no" }).pop("trying", "bang").alarm()]],
  [["", c => c.room("lab").ins().big("acid", {}).pop("strong", "medal", "r", "STRONG")], ["car", c => c.room("lab").ins().big("carbattery", {}).hit("battery", 0.5)]],
  [["", c => c.room("gut").ins().big("sandwich", { m: "shake" }).pop("food", "scissors", "r", "evil")], ["kills", c => c.room("gut").ins().stream("microbe", { a: [0, 1.4], b: [0.4, 2.2], s: 0.3, n: 6, w: 0.7, t: "#5cc46a,shock", spin: true }).hit("kills", 0.6)]],
  [["", c => c.room("gut").ins().big("armor", {}).pop("armor", "stomach")], ["slime", c => c.room("gut").ins().big("slime", {}).hit("slime", 0.5)]],
  [["", c => c.room("gut").ins().big("slime", { s: 1.1, m: "bob", from: "no" }).pop("mucus", "tag", "t", "MUCUS", 1.1)]],
  [["", c => c.room("gut").ins().big("box", { t: "SODA" }).pop("baking", "tick")], ["any", c => c.room("gut").ins().big("acid", { m: "shake", s: 0.9 - 0.4 * c.e }).pop("down", "cross")]],
  [["", c => c.room("gut").ins().big("brickwall", { m: "shake" }).pop("beaten", "bang")], ["swapping", c => c.room("gut").ins().big("brickwall", {}).pop("out", "spin5")]],
  [["", c => c.room("gut").ins().big("clock", { t: "FEW DAYS" }).pop("new", "star")]],
  [["", c => c.room("gut").ins().big("armor", { m: "shake" }).pop("hole", "bang")], ["ulcer", c => c.room("gut").ins().big("stomach", { m: "shake" }).pop("ulcer", "tag", "t", "ULCER", 1.1)]],
  [["", c => c.room("home").close().who("YOU", 0, "overwhelmed").pop("stress", "bang").pop("spicy", "chilli", "l")], ["germ", c => c.room("gut").ins().big("microbe", { t: "#5cc46a,evil" }).pop("pills", "pills5")]],
  [["", c => c.room("doc").mid().who("B", -0.2, "determined", { arm: "reach" }).big("glass", { x: 0.6, y: 1.2, s: 0.8 }).pop("germ", "microbe", "t", "#5cc46a,evil")], ["sick", c => c.room("doc").close().who("B", 0, "disgust", { m: "shake" })], ["nobel", c => c.room("doc").close().who("B", 0, "smug").pop("prize", "medal", "r", "NOBEL", 1.3)]],
  [["", c => c.room("gut").ins().big("slime", {}).pop("thank", "heart")]],
  [["", c => c.room("gut").ins().big("slime", { x: 0, s: 0.45, y: 1.3 }).pop("only", "stomach", "l").pop("you", "acid", "r")]],
]);
