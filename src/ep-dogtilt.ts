// Why dogs tilt their heads
import data from "./words-dogtilt.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0b8" }, { home: ["laugh_room"], lab: LAB, brain: ["babymem_brain"] }, [
  [["", c => c.close().who("YOU", 0, "furious", { arm: "point" })], ["dog", c => c.ins().big("tiltdog", {}).hit("this", 0.6)], ["forget", c => c.close().who("YOU", 0, "awe", { arm: "chest" }).pop("mad", "heart")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("tilt", "tiltdog", "r", "", 1.2)]],
  [["", c => c.ins().big("tiltdog", {}).pop("sound", "sound5")], ["where", c => c.ins().big("tiltdog", { from: "no" }).pop("where", "q").pop("noise", "bell", "l")]],
  [["", c => c.close().who("YOU", 0, "smile").pop("face", "face")], ["nose", c => c.ins().big("tiltdog", { t: "meh" }).pop("nose", "bang").pop("mouth", "tongue", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "delighted", { arm: "up" }).pop("cooler", "star")]],
  [["", c => c.room("lab").mid().who("SCI", -0.8, "smile", { arm: "point" }).big("dog5", { x: 0.5, y: 0.95, s: 1.2 }).pop("name", "bubble", "t", "GET BALL", 1.2)]],
  [["", c => c.ins().big("dog5", { t: "meh" }).pop("bad", "q")], ["geniuses", c => c.room("lab").ins().big("tiltdog", {}).pop("geniuses", "medal", "r", "GENIUS").pop("names", "book", "l")]],
  [["", c => c.room("lab").ins().big("tiltdog", { from: "no", m: "pulse" }).hit("more", 0.5).pop("more", "star")]],
  [["", c => c.ins().big("tiltdog", { t: "meh" }).pop("hold", "bubble", "t", "HOLD ON...", 1.2)]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("word", "tag", "l", "BALL", 1).pop("picture", "ball5")]],
  [["", c => c.close().who("YOU", 0, "awe").pop("aww", "bubble", "r", "AWWW", 1.3)], ["treat", c => c.ins().big("tiltdog", {}).pop("treat", "biscuit")]],
  [["", c => c.ins().big("dog5", { t: "evil" }).pop("fast", "spark")]],
  [["", c => c.mid().who("YOU", -0.6, "joy", { m: "sit" }).big("dog5", { x: 0.55, y: 1.0, s: 1.2, t: "evil" })], ["might", c => c.close().who("YOU", 0, "suspicious").pop("dog", "dog5", "r", "evil", 1.2)]],
]);
