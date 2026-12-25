// What eye crust is made of
import data from "./words-eyebooger.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe9b0", day: "#cfdcf5" }, { bed: ["bedside"], eye: ["rubeyes_inside"], lab: LAB, road: ["carsick_road"], bath: ["grey_bath"] }, [
  [["", c => c.room("bed").ins().big("sleepeye", {})], ["who", c => c.room("bed").close().who("YOU", 0, "suspicious").pop("who", "q")]],
  [["", c => c.room("bed").close().who("YOU", 0, "shock", { arm: "chest" }).pop("you", "bang")], ["night", c => c.room("bed").ins().big("sleepeye", { from: "no" }).pop("night", "moon")]],
  [["", c => c.room("lab").ins().big("eye", {}).pop("tears", "raindrop")], ["water", c => c.room("lab").ins().big("raindrop", { x: -0.3, s: 0.42 }).big("oil", { x: 0, y: 1.6, s: 0.4 }).big("slime", { x: 0.3, s: 0.42 })]],
  [["", c => c.room("eye").ins().big("slime", { t: "evil" }).stream("dust", { a: [1.0, 1.9], b: [0.1, 1.3], s: 0.2, n: 6, z: 1.8 }).pop("junk", "tick", "l")]],
  [["", c => c.room("lab").ins().big("eye", {})], ["wipe", c => c.room("road").ins().big("wiper", { t: String(Math.round((0.5 + 0.5 * Math.sin(c.f * 0.35)) * 8) / 8), m: "still", from: "no" }).pop("windshield", "tick")]],
  [["", c => c.room("lab").close().who("YOU", 0, "smile", { arm: "point" }).pop("thousands", "tag", "r", "1000s", 1.2)]],
  [["", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" }).pop("asleep", "moon")], ["wipers", c => c.room("road").ins().big("wiper", { t: "0", m: "still", from: "no" }).pop("off", "cross")]],
  [["", c => c.room("eye").ins().stream("dust", { a: [0.7, 2.0], b: [-0.5, 0.9], s: 0.24, n: 8, w: 0.3 })], ["nose", c => c.room("lab").ins().big("nose", {}).pop("drain", "tag", "t", "DRAIN", 1)]],
  [["", c => c.room("bed").ins().big("sleepeye", {}).pop("dries", "cactus")], ["boogers", c => c.room("bed").close().who("YOU", 0, "slygrin").pop("boogers", "tag", "r", "BOOGERS", 1.3)]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile").pop("normal", "tick")], ["cleaning", c => c.room("eye").mid().who("P5", -0.6, "determined", { arm: "hips" }).who("W", 0.6, "determined", { arm: "hips" }).pop("crew", "sponge", "t", "", 1.2)]],
  [["", c => c.room("lab").ins().big("sleepeye", { m: "shake" }).pop("green", "slime").pop("glued", "lock", "l")], ["doctor", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("infection", "microbe", "r", "#5cc46a,evil")]],
  [["", c => c.room("bath").ins().big("finger", {}).pop("dirty", "microbe", "r", "#5cc46a,evil").pop("don't", "cross", "l")], ["warm", c => c.room("bath").ins().big("cloths7", {}).pop("wet", "drop")]],
  [["", c => c.room("lab").ins().big("eye", {}).pop("trash", "trash")], ["looking", c => c.room("bath").ins().big("trash", { t: "smile", m: "bob" }).hit("trash", 0.4)]],
]);
