// What happens to swallowed gum
import data from "./words-gumswallow.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd8ec" }, { home: ["laugh_room"], gut: ["burp_inside"], tube: ["foodcoma_inside"], lab: LAB, doc: ["coldhands_doc"] }, [
  [["", c => c.close().who("YOU", 0, "shock", { arm: "chest" }).pop("gum", "gumwad")], ["live", c => c.room("gut").ins().big("gumwad", { t: "evil" }).pop("seven", "tag", "t", "7 YEARS", 1.1)]],
  [["", c => c.room("lab").close().who("SCI", 0, "smug", { arm: "fold" }).pop("nope", "cross")], ["gone", c => c.room("tube").ins().big("gumwad", { t: "shock", to: [0.55, 1.2], from: "no" }).pop("days", "clock", "l")]],
  [["", c => c.room("lab").close().who("YOU", 0, "thinking").pop("story", "book")], ["tiny", c => c.room("lab").ins().big("lens", {}).pop("true", "tag", "t", "A BIT TRUE", 1)]],
  [["", c => c.room("gut").ins().big("sandwich", { m: "shake" })], ["stomach", c => c.room("gut").ins().big("stomach", { m: "pulse" }).pop("energy", "spark")]],
  [["", c => c.room("gut").ins().big("gumwad", { t: "smile" }).pop("rubber", "tag", "t", "RUBBER", 1)], ["break", c => c.room("gut").ins().big("gumwad", { t: "evil", from: "no", m: "shake" }).pop("down", "cross").hit("can't", 0.4)]],
  [["", c => c.room("gut").ins().big("stomach", { x: -0.2, s: 0.6 }).pop("sugar", "sugar").pop("mint", "mintcandy", "t")], ["gives", c => c.room("gut").ins().big("gumwad", { t: "smile" }).pop("up", "cross", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("keeping", "lock").pop("keeping", "cross", "l")]],
  [["", c => c.room("tube").ins().big("walkway", { m: "still" }).big("gumwad", { x: -0.5, y: 1.55, s: 0.32, z: 1.8, to: [0.5, 1.55], from: "no" }).pop("slow", "snail", "t")]],
  [["", c => c.room("tube").ins().big("walkway", { m: "still", from: "no" }).big("gumwad", { x: -0.2, y: 1.55, s: 0.32, z: 1.8, to: [0.5, 1.55], from: "no", t: "smile" })], ["comes", c => c.room("tube").ins().big("dooropen", {}).pop("gum", "gumwad")]],
  [["", c => c.room("tube").ins().big("corn", {}).pop("corn", "tick")]],
  [["", c => c.room("home").mid().who("P1", 0, "chew").stream("gumwad", { a: [0, 2.8], b: [0, 1.4], s: 0.26, n: 7, w: 0.6 })], ["clump", c => c.room("gut").ins().big("gumwad", { t: "evil", s: 0.6 + 0.4 * c.e, m: "shake", from: "no" }).pop("stuck", "bang").hit("stuck", 0.7)]],
  [["", c => c.room("doc").mid().who("SCI", -0.5, "stern", { arm: "point" }).who("P1", 0.7, "awkward", { s: 0.75 }).pop("seen", "eye", "t")]],
  [["", c => c.close().who("YOU", 0, "relief").pop("fine", "tick")], ["just", c => c.ins().big("ringfood", { s: 0.7 }).big("gumwad", { y: 1.4, s: 0.35, z: 1.8 }).pop("meal", "cross")]],
]);
