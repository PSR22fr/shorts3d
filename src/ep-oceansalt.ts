// Why the sea is salty
import data from "./words-oceansalt.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#ffe6b0", day: "#cfe6fa" }, { sea: ["seaside"], rain: ["rainy"], lab: LAB, deep: ["sea"], city: ["blush_hall"] }, [
  [["", c => c.room("sea").ins().stream("drop", { a: [-1.0, 1.9], b: [0.9, 0.8], s: 0.3, n: 8, w: 0.2 })], ["salty", c => c.room("sea").close().who("WET", 0, "disgust").pop("salty", "saltpile")]],
  [["", c => c.room("sea").close().who("YOU", 0, "suspicious").pop("there", "saltpile")], ["rain", c => c.room("rain").ins().big("raincloud", {}).hit("rain", 0.4)]],
  [["", c => c.room("rain").ins().big("raindrop", {}).pop("sour", "lemon")], ["rocks", c => c.room("rain").ins().big("rock5", { m: "shake" }).pop("salt", "saltpile").hit("breaks", 0.6)]],
  [["", c => c.room("sea").ins().stream("saltpile", { a: [-1.0, 1.8], b: [0.8, 0.9], s: 0.2, n: 6 })], ["little", c => c.room("sea").close().who("P1", 0, "content").pop("taste", "tongue")]],
  [["", c => c.room("sea").ins().big("sun", {}).pop("floats", "arrowup")], ["salt", c => c.room("sea").ins().big("saltpile", {}).pop("fly", "wings").pop("fly", "cross", "l")]],
  [["", c => c.room("sea").ins().stream("drop", { a: [0, 0.8], b: [0, 2.3], s: 0.24, n: 6, w: 0.6 })], ["salt", c => c.room("sea").ins().big("saltpile", { m: "still" }).pop("stays", "lock")], ["over", c => c.room("sea").ins().big("clock", { m: "spin" }).pop("billions", "tag", "t", "BILLIONS OF YEARS", 1.4)]],
  [["", c => c.room("deep").ins().big("volcano", { m: "shake" }).hit("hot", 0.5).pop("more", "saltpile")]],
  [["", c => c.room("sea").ins().big("saltpile", { s: 0.4 + 0.7 * c.e, from: "no" })], ["forty", c => c.room("lab").ins().big("city5", { m: "still" }).pop("forty", "tag", "t", "40 FLOORS", 1.3).hit("building", 0.6)]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("saltier", "q")], ["because", c => c.room("deep").ins().big("rock5", { t: "sleep" }).pop("rock", "saltpile")], ["stays", c => c.room("sea").ins().big("seabowl", {}).pop("same", "tick")]],
  [["", c => c.room("sea").ins().big("glass", {}).pop("can't", "cross")], ["body", c => c.room("lab").ins().big("kidneys", { m: "shake" }).pop("more", "drop")]],
  [["", c => c.room("sea").mid().who("YOU", 0, "overwhelmed", { m: "sit" }).pop("thirst", "drop").pop("thirst", "cross", "l")]],
  [["", c => c.room("sea").ins().big("seabowl", {}).hit("biggest", 0.4)]],
  [["", c => c.room("sea").close().who("YOU", 0, "sad", { arm: "reach" }).pop("any", "cross")]],
]);
