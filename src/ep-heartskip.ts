// Why your heart skips a beat
import data from "./words-heartskip.json";
import { make, LAB } from "./kit";
const CH = JSON.stringify(data).includes("help") ? "chest" : "right"; // works with the old and the new recording
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd4d8" }, { home: ["laugh_room"], chest: ["blush_inside"], lab: LAB, gym: ["sweat_gym"] }, [
  [["", c => c.room("home").mid().who("YOU", 0, "content", { m: "sit" })], ["thump", c => c.room("chest").ins().big("heart", { m: "pulse" }).hit("thump", 0.6)], ["nothing", c => c.room("chest").ins().big("heart", { m: "still", from: "no" })], ["thump:1", c => c.room("chest").ins().big("heart", { m: "shake", s: 1.1, from: "no" }).hit("thump:1", 1)], ["what", c => c.room("home").close().who("YOU", 0, "shock", { arm: "chest" }).pop("that", "q")]],
  [["", c => c.room("lab").ins().big("ecg", { t: "skip", m: "still" }).pop("skipped", "q")], ["opposite", c => c.room("lab").close().who("SCI", 0, "aha").pop("opposite", "bang")]],
  [["", c => c.room("lab").ins().big("ecg", { t: "skip", m: "still" }).pop("extra", "tag", "t", "+1 BEAT", 1.2)]],
  [["", c => c.room("chest").ins().big("drum", { t: Math.floor(c.f / 10) % 2 ? "hit" : "", m: "still" }).pop("time", "clock")]],
  [["", c => c.room("chest").mid().big("drum", { x: 0, y: 1.0, s: 1.4, t: c.k > 40 ? "hit" : "" }).who("P0", 1.1, "slygrin", { m: "walk" }).hit("hits", 0.7)]],
  [["", c => c.room("chest").ins().big("heart", { s: 0.5 }).pop("weak", "feather")], ["filled", c => c.room("chest").ins().big("bathtub", {}).pop("up", "cross")]],
  [["", c => c.room("chest").ins().big("clock", { t: "PAUSE" })], ["drummer", c => c.room("chest").ins().big("drum", { m: "still" }).pop("time", "tick")]],
  [["", c => c.room("chest").ins().big("heart", { s: 0.6 + 0.45 * c.e, m: "still", from: "no" }).stream("redcell", { a: [-1.2, 1.5], b: [0, 1.3], s: 0.2, n: 5, t: "smile", z: 1.8 })]],
  [["", c => c.room("chest").ins().big("heart", { m: "shake", s: 1.1 }).hit("thump", 1)]],
  [["", c => c.room("home").mid().crowd(["P0", "P1", "P2", "P3", "P4"], ["content", "smile"], undefined, undefined, 0.8).pop("everybody", "heart", "t")]],
  [["", c => c.room("home").ins().big("mug", {})], ["stress", c => c.room("home").close().who("YOU", 0, "overwhelmed", { m: "shake" }).pop("stress", "bang").pop("sleep", "moon", "l")]],
  [["", c => c.room("lab").close().who("P5", 0, "dazed").pop("dizzy", "spin5")], ["see", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("doctor", "phone", "r", "DOCTOR")], [CH, c => c.room("lab").close().who("P5", 0, "terror").pop("hurts", "heart", "l").pop("help", "phone", "r", "HELP")]],
  [["", c => c.room("lab").ins().big("ecg", { m: "still" }).pop("didn't", "tick")]],
  [["", c => c.room("chest").mid().big("drum", { x: 0, y: 0.9, s: 1.3, t: Math.floor(c.f / 4) % 2 ? "hit" : "" }).big("heart", { y: 1.9, s: 0.9, z: 0.4 }).hit("solo", 0.8)]],
]);
