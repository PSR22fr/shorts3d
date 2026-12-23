// Why rain makes you sleepy
import data from "./words-rainsleepy.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d0d8ec", day: "#c4cee8" }, { rain: ["rainywindow"], bed: ["bedside"], brain: ["babymem_brain"], lab: LAB, out: ["rainy"] }, [
  [["", c => c.room("rain").ins().stream("drop", { a: [0, 2.4], b: [0, 0.6], s: 0.2, n: 9, w: 1.0 })], ["bed", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" })], ["thousand", c => c.room("rain").close().who("YOU", 0, "dazed").pop("thousand", "tag", "r", "1000 YEARS", 1.3)]],
  [["", c => c.room("out").ins().big("raincloud", {}).pop("why", "q")]],
  [["", c => c.room("bed").ins().big("bigear", {}).pop("sound", "noise")], ["blanket", c => c.room("bed").ins().big("bigear", { from: "no" }).pop("blanket", "blanket", "r", "", 1.2)]],
  [["", c => c.room("brain").ins().big("guard", {}).pop("listening", "bigear")]],
  [["", c => c.room("brain").ins().big("speaker5", {}).pop("loud", "cross")], ["changes", c => c.room("brain").ins().big("bang", {})], ["door", c => c.room("bed").ins().big("door", { m: "shake" }).hit("door", 0.6)], ["bark", c => c.room("bed").ins().big("dog5", { t: "angry" }).hit("bark", 0.5)]],
  [["", c => c.room("rain").ins().stream("drop", { a: [0, 2.4], b: [0, 0.6], s: 0.22, n: 10, w: 1.0 }).pop("over", "loop")], ["hides", c => c.room("bed").ins().big("blanket", {}).pop("noises", "noise").pop("hides", "mouthshut", "l")]],
  [["", c => c.room("brain").ins().big("guard", { from: "no" }).pop("nothing", "tick")], ["safe", c => c.room("brain").ins().big("brain", { m: "pulse" }).pop("safe", "lock", "r", "#3fb56b")]],
  [["", c => c.room("out").ins().big("raincloud", {}).pop("less", "sun").pop("less", "cross", "l")]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("night", "moon")]],
  [["", c => c.room("bed").ins().big("thermostat", { t: "18" }).pop("cooler", "flake")]],
  [["", c => c.room("rain").mid().who("YOU", 0, "content", { m: "sit" }).pop("nowhere", "pillow")], ["nice", c => c.room("rain").close().who("YOU", 0, "relief").pop("nice", "heart")]],
  [["", c => c.room("bed").ins().big("phone", { t: "RAIN" }).pop("rain", "raindrop")]],
  [["", c => c.room("rain").close().who("YOU", 0, "relief").pop("lazy", "cross")], ["nature's", c => c.room("rain").ins().big("switch5", { t: "off" }).pop("off", "raincloud").hit("off", 0.4)]],
]);
