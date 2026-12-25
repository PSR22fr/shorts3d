// Why dogs sniff butts
import data from "./words-dogbutt.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0c8" }, { park: ["parkbg"], lab: LAB, brain: ["babymem_brain"], nose: ["runny_inside"] }, [
  [["", c => c.mid().big("dog5", { x: -0.8, y: 1.0, s: 1.1 }).big("dog5", { x: 0.8, y: 1.0, s: 1.1 })], ["butt", c => c.ins().big("dogrearr7", {}).hit("butt", 0.7)], ["gross", c => c.close().who("YOU", 0, "disgust")], ["genius", c => c.ins().big("dogrearr7", { from: "no" }).pop("genius", "medal", "r", "GENIUS")]],
  [["", c => c.ins().big("dogrearr7", { from: "no" }).pop("butt", "cross")], ["profile", c => c.room("lab").ins().big("profile", {}).hit("page", 0.5)]],
  [["", c => c.room("lab").ins().big("dogrearr7", {}).pop("two", "tag", "t", "2 SACS", 1).stream("stinky", { a: [-0.3, 1.1], b: [0.8, 2.0], s: 0.25, n: 4, z: 1.8 })]],
  [["", c => c.room("lab").mid().big("bag5", { x: -0.9, s: 0.9, y: 1.0, t: "REX" }).big("bag5", { x: 0, s: 0.9, y: 1.0, t: "MAX" }).big("bag5", { x: 0.9, s: 0.9, y: 1.0, t: "BELLA" })]],
  [["", c => c.room("lab").ins().big("profile", {}).pop("who", "q")], ["feels", c => c.room("lab").ins().big("profile", { from: "no", m: "pulse" }).pop("feels", "heart")]],
  [["", c => c.close().crowd(["YOU", "P5"], ["smile"], undefined, "reach", 0.9)], ["read", c => c.ins().big("dog5", {}).pop("file", "book")]],
  [["", c => c.ins().big("nose", {}).pop("nose", "dog5")], ["three", c => c.room("nose").ins().stream("stinky", { a: [-0.8, 0.9], b: [0.8, 2.0], s: 0.25, n: 11, w: 0.7 }).pop("million", "tag", "t", "300 MILLION", 1.3)], ["you", c => c.close().who("YOU", 0, "sad").pop("six", "tag", "r", "6 MILLION", 1.2)]],
  [["", c => c.ins().big("dog5", {}).pop("second", "nose", "r", "", 0.9)], ["mouth", c => c.room("lab").ins().big("dogmouthr7", {}).pop("messages", "mail")]],
  [["", c => c.room("brain").ins().big("brain", {}).stream("stinky", { a: [-1.2, 1.0], b: [0, 1.4], s: 0.25, n: 4, z: 1.8 }).pop("straight", "phone", "r", "HI")]],
  [["", c => c.room("brain").ins().big("brain", { from: "no" }).pop("remember", "dogrearr7")], ["long", c => c.ins().big("clock", {}).pop("time", "dogrearr7")]],
  [["", c => c.mid().who("YOU", 0.8, "determined", { arm: "reach" }).big("dog5", { x: -0.5, y: 1.0, s: 1.1, t: "angry" })], ["phone", c => c.ins().big("phone", { t: "READING" }).hit("grabbing", 0.5)]],
  [["", c => c.mid().big("dog5", { x: -0.5, y: 1.0, s: 1.1 }).big("dogrearr7", { x: 0.7, y: 1.0, s: 1.0 }).pop("hi", "bubble", "t", "HI", 1)]],
  [["", c => c.close().crowd(["YOU", "T"], ["awkward", "sheepish"], undefined, "reach", 0.9).pop("hand", "hand", "t")]],
]);
