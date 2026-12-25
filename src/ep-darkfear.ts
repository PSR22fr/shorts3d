// Why you're still scared of the dark
import data from "./words-darkfear.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#c8c6dc", day: "#b8c0e4" }, { hall: ["darkhall"], wild: ["nightyard"], brain: ["babymem_brain"], lab: LAB, kitchen: ["breath_kitchen", T] }, [
  [["", c => c.room("hall").ins().big("switch5", { t: "off" }).hit("off", 0.6)], ["run", c => c.room("hall").mid().big("stairs5", { x: 0.3, y: 1.0, s: 2, m: "still" }).who("YOU", -0.6, "terror", { m: "walk", z: 1.0 }).hit("behind", 0.5)]],
  [["", c => c.room("hall").close().who("YOU", 0, "nervous", { arm: "chest" }).pop("dark", "moon")]],
  [["", c => c.room("hall").ins().big("shadowman", { t: "" }).pop("see", "eye").pop("can't", "cross", "l")]],
  [["", c => c.room("wild").close().who("YOU", 0, "confused", { arm: "reach" }).pop("terrible", "eye").pop("terrible", "cross", "l")], ["great", c => c.room("wild").ins().big("mirrorcat", {}).hit("eating", 0.7)]],
  [["", c => c.room("lab").ins().big("book", {}).pop("hundreds", "lion")], ["after", c => c.room("wild").ins().big("lion", {}).pop("dark", "moon")]],
  [["", c => c.room("wild").mid().who("GRN", -0.4, "suspicious", { arm: "chest" }).big("fire", { x: 0.7, y: 0.8, s: 0.9 }).pop("alive", "tick", "t")]],
  [["", c => c.room("lab").close().who("YOU", 0, "awe", { arm: "chest" }).pop("grandkid", "photo")]],
  [["", c => c.room("kitchen").ins().big("fridge", {}).pop("lion", "lion", "r", "sad").pop("no", "cross", "l")], ["brain", c => c.room("brain").ins().big("mail", {}).pop("message", "cross")]],
  [["", c => c.room("brain").ins().big("eye", {}).pop("answers", "q")], ["guessing", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("guessing", "q").pop("guessing", "q", "l")]],
  [["", c => c.room("hall").ins().big("monster", { m: "pulse" }).hit("monster", 0.8)], ["never", c => c.room("lab").ins().big("puppy", {}).pop("never", "cross")]],
  [["", c => c.room("hall").mid().who("P5", 0, "terror", { m: "jump", arm: "up" }).pop("loud", "speaker5", "t")]],
  [["", c => c.room("brain").ins().big("bulb", {}).pop("calm", "heart").pop("fear", "monster", "l", "sleep")]],
  [["", c => c.room("lab").close().who("YOU", 0, "relief").pop("baby", "babys7").pop("baby", "cross", "l")], ["survivor", c => c.room("lab").close().who("YOU", 0, "smug", { arm: "fist" }).pop("survivor", "medal", "r", "ALIVE")]],
  [["", c => c.room("hall").mid().who("YOU", 0.4, "alarmed").big("shadowman", { x: -0.8, y: 1.5, s: 1.6, z: -1 }).hit("around", 0.8)], ["kidding", c => c.room("lab").close().who("SCI", 0, "slygrin")], ["don't", c => c.room("hall").low().spot().big("shadowman", { s: 1.4, y: 1.5 }).hit("don't", 1).alarm()]],
]);
