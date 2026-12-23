// Why the cold side of the pillow feels so good
import data from "./words-coldpillow.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d4e6fa", day: "#cfdcf5" }, { bed: ["bedside"], lab: LAB, brain: ["babymem_brain"], bath: ["shower_bath"], in: ["blush_inside"] }, [
  [["", c => c.room("bed").ins().big("pillow8", {}).pop("heaven", "star").pop("why", "q", "l")]],
  [["", c => c.room("bed").close().who("YOU", 0, "relief").pop("head", "brain")]],
  [["", c => c.room("lab").ins().big("thermostat", { t: "36" }).pop("cool", "flake")], ["degree", c => c.room("lab").ins().big("thermo", {}).pop("one", "tag", "t", "-1°", 1.2)]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("dump", "trash").pop("heat", "fire", "l")]],
  [["", c => c.room("in").ins().stream("redcell", { a: [-1.0, 1.2], b: [1.0, 1.4], s: 0.36, n: 6, t: "smile" })], ["hands", c => c.room("bed").close().who("YOU", 0, "sleepy", { arm: "up" }).pop("hands", "hand", "l").pop("feet", "foot").pop("face", "fire", "t", "", 0.8)]],
  [["", c => c.room("bed").ins().big("pillow8", {}).stream("fire", { a: [0, 2.3], b: [0, 1.4], s: 0.2, n: 5, w: 0.7, z: 1.8 })], ["can't", c => c.room("bed").ins().big("pillow8", { t: "hot", from: "no" }).pop("rid", "lock")]],
  [["", c => c.room("bed").ins().big("sponge", { m: "bob" }).pop("warm", "fire")]],
  [["", c => c.room("bed").ins().big("pillow8", { t: c.k < 8 ? "hot" : "", rz: Math.PI * 2 * c.e, m: "still", from: "no" }).hit("flip", 0.7)], ["pulling", c => c.room("bed").ins().big("pillow8", { from: "no" }).stream("fire", { a: [0, 2.3], b: [0, 1.4], s: 0.18, n: 5, w: 0.7, z: 1.8 }).pop("face", "flake")]],
  [["", c => c.room("brain").ins().big("brain", { m: "pulse" }).pop("loves", "heart").pop("sleep", "moon", "l")]],
  [["", c => c.room("bed").ins().big("toesout", {}).pop("good", "flake")]],
  [["", c => c.room("bath").mid().who("YOU", 0, "relief", { arm: "up" }).pop("shower", "shower", "t")], ["skin", c => c.room("lab").ins().big("thermo", {}).pop("cool", "flake").pop("fast", "arrowdown", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("room", "moon")], ["eighteen", c => c.room("lab").ins().big("thermostat", { t: "18" }).hit("eighteen", 0.4)]],
  [["", c => c.room("bed").ins().big("pillow8", { m: "tilt" }).pop("science", "tag", "t", "SCIENCE", 1.2)]],
]);
