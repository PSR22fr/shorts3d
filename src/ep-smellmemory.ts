// Why smells bring back memories
import data from "./words-smellmemory.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe6c4" }, { home: ["grey_home", T], shop: ["bakery"], brain: ["babymem_brain"], lab: LAB, hall: ["blush_hall"], park: ["babymem_park"] }, [
  [["", c => c.room("shop").close().who("YOU", 0, "awe").stream("stinky", { a: [1.0, 2.1], b: [0.1, 1.5], s: 0.22, t: "nice", n: 4 })], ["six", c => c.room("park").mid().who("YOU", 0, "joy", { s: 0.65, m: "jump" }).pop("six", "tag", "t", "AGE 6", 1.2)], ["how", c => c.room("lab").ins().big("nose", {}).pop("how", "q")]],
  [["", c => c.room("brain").ins().big("eye", { x: -0.26, s: 0.5 }).big("bigear", { x: 0.26, s: 0.45 })], ["front", c => c.room("brain").ins().big("frontdesk", { m: "still" })]],
  [["", c => c.room("brain").ins().big("frontdesk", { m: "still", from: "no" }).pop("sorts", "mail").pop("sends", "arrowup", "l")]],
  [["", c => c.room("brain").ins().big("nose", {}).pop("wait", "cross")], ["back", c => c.room("brain").ins().big("dooropen", {}).stream("stinky", { a: [-1.0, 1.0], b: [0.1, 1.3], s: 0.2, t: "nice", n: 4, z: 1.8 }).hit("door", 0.5)]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("two", "tag", "t", "2 PLACES", 1.1)], ["feelings", c => c.room("brain").ins().big("heart", { x: -0.26, s: 0.5 }).big("photo", { x: 0.26, s: 0.5 })]],
  [["", c => c.room("brain").mid().crowd(["P1", "P4"], ["joy"], undefined, "up", 1.2).pop("neighbors", "heart", "t")]],
  [["", c => c.room("home").close().who("YOU", 0, "overwhelmed", { arm: "chest" }).pop("feeling", "heart").hit("hit", 0.6)], ["know", c => c.room("home").close().who("YOU", 0, "puzzled").pop("is", "q")]],
  [["", c => c.room("park").ins().big("baby", {}).stream("stinky", { a: [1.0, 1.8], b: [0.1, 1.3], s: 0.2, t: "nice", n: 4, z: 1.8 }).pop("saved", "book", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" })], ["before", c => c.room("lab").ins().big("photo", {}).pop("ten", "tag", "t", "BEFORE 10", 1.2)]],
  [["", c => c.room("lab").ins().big("camera5", {}).pop("older", "clock").pop("words", "book", "l")]],
  [["", c => c.room("lab").ins().big("photo", { m: "tilt" }).pop("correct", "q")], ["feel", c => c.room("home").close().who("YOU", 0, "awe").pop("real", "heart")]],
  [["", c => c.room("hall").ins().big("perfume5", {}).stream("stinky", { a: [-0.2, 1.6], b: [0.9, 2.1], s: 0.22, t: "nice", n: 5 }).pop("hotels", "bell", "l")]],
  [["", c => c.room("home").ins().big("pot", {}).stream("steam", { a: [0, 1.6], b: [0, 2.3], s: 0.25, n: 4, w: 0.4 }).pop("careful", "bang")]],
  [["", c => c.room("home").mid().who("TEACH", 0, "relief").pop("eighty", "tag", "t", "80 YEARS", 1.2).pop("remember", "pot")]],
]);
