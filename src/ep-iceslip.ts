// Why ice is slippery
import data from "./words-iceslip.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#dcecf8", day: "#d0e2f8" }, { ice: ["icefield"], snow: ["snowtown"], class: ["classwall"], lab: LAB }, [
  [["", c => c.room("ice").mid().who("YOU", 0, "terror", { m: "shake", arm: "up" }).hit("slippery", 0.8)], ["two", c => c.room("lab").mid().who("SCI", -0.7, "puzzled", { arm: "shrug" }).who("W", 0.7, "confused", { arm: "shrug" }).pop("hundred", "tag", "t", "200 YEARS", 1.3)]],
  [["", c => c.room("class").close().who("TEACH", 0, "smug", { arm: "point" }).pop("weight", "weight")]],
  [["", c => c.room("ice").mid().who("YOU", 0, "unimpressed", { arm: "hips" }).pop("heavy", "feather").pop("close", "cross", "l")]],
  [["", c => c.room("lab").ins().big("hand", { x: 0.12 * Math.sin(c.f * 0.6), from: "no" }).pop("heat", "fire").pop("water", "drop", "l")]],
  [["", c => c.room("ice").ins().big("skate", { x: -0.4, to: [0.3, 1.25], from: "no" }).pop("helps", "tick")], ["still", c => c.room("ice").mid().who("YOU", 0, "alarmed", { m: "shake" }).hit("still", 0.6)]],
  [["", c => c.room("lab").ins().big("icecube", {}).pop("never", "cross")]],
  [["", c => c.room("lab").ins().big("h2o", { x: -0.3, y: 1.0, s: 0.45 }).big("h2o", { x: 0.3, y: 1.0, s: 0.45 }).big("h2o", { x: 0, y: 1.5, s: 0.45 }).pop("stuck", "lock")]],
  [["", c => c.room("lab").ins().big("h2o", { t: "sad" }).pop("nobody", "q")], ["wobble", c => c.room("lab").ins().big("h2o", { t: "shock", m: "spin" }).hit("roll", 0.4)]],
  [["", c => c.room("lab").ins().big("marbles", {}).hit("marbles", 0.6)]],
  [["", c => c.room("ice").ins().big("thermo", {}).pop("minus", "tag", "t", "-7 C", 1.1)], ["ice", c => c.room("ice").ins().big("skate", { m: "tilt" }).pop("love", "heart")]],
  [["", c => c.room("ice").close().who("COLD", 0, "overwhelmed", { m: "shake" }).pop("stop", "lock")], ["grippy", c => c.room("ice").ins().big("shoe5", {}).pop("grippy", "tick")]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "yell", { arm: "point" }).who("B", 0.7, "furious", { arm: "fist" }).pop("arguing", "icecube", "t")]],
  [["", c => c.room("snow").mid().who("YOU", 0, "dazed", { m: "sit" }).hit("fall", 0.8)], ["tell", c => c.room("snow").close().who("YOU", 0, "smug", { arm: "up" }).pop("hard", "q")]],
]);
