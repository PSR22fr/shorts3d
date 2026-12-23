// Why wet things look darker
import data from "./words-wetdark.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#ffe4c4" }, { home: ["laugh_room"], kitchen: ["breath_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]], lab: LAB, sea: ["seaside"] }, [
  [["", c => c.room("kitchen").ins().big("glass", { m: "tilt" }).pop("spill", "drop")], ["now", c => c.room("home").mid().crowd(["P0", "P1", "P3", "P4"], ["laugh", "slygrin"], undefined, "point", 0.4).pop("knows", "shirt5", "t")], ["why", c => c.room("home").ins().big("shirt5", {}).pop("darker", "q")]],
  [["", c => c.room("lab").ins().big("glass", {}).pop("dark", "cross")], ["weird", c => c.room("lab").close().who("YOU", 0, "confused").pop("weird", "q")]],
  [["", c => c.room("home").ins().big("shirt5", { t: "dry" }).stream("bulb", { a: [-1.0, 2.2], b: [0, 1.4], s: 0.2, n: 4, z: 1.8 })], ["bounces", c => c.room("lab").ins().big("eye", {}).pop("eye", "shirt5", "l", "dry")]],
  [["", c => c.room("lab").ins().big("threads", { m: "still" }).pop("air", "cloud")]],
  [["", c => c.room("lab").ins().big("threads", { m: "still", from: "no" }).stream("spark", { a: [0, 1.2], b: [0.6, 2.4], s: 0.28, n: 7, w: 0.6, z: 1.8 }).pop("lots", "eye")]],
  [["", c => c.room("lab").ins().big("threads", { t: "wet", m: "still" }).stream("drop", { a: [0, 2.3], b: [0, 1.2], s: 0.22, n: 6, w: 0.7, z: 1.8 }).pop("gaps", "drop")]],
  [["", c => c.room("lab").ins().big("threads", { t: "wet", m: "still", from: "no" }).stream("spark", { a: [0, 2.2], b: [0, 0.8], s: 0.24, n: 4, w: 0.4, z: 1.8 }).pop("lost", "q")]],
  [["", c => c.room("lab").ins().big("bulb", {}).pop("less", "arrowdown")], ["means", c => c.room("home").ins().big("shirt5", {}).hit("darker", 0.4)]],
  [["", c => c.room("sea").ins().big("castle", {}).pop("sand", "drop")], ["roads", c => c.room("sea").ins().big("car6", {}).pop("roads", "raincloud")], ["hair", c => c.room("sea").close().who("WET", 0, "sad").pop("hair", "hair")]],
  [["", c => c.room("sea").close().who("WET", 0, "shock", { arm: "chest" }).pop("white", "bang")], ["light", c => c.room("lab").ins().big("window", {}).pop("through", "spark")]],
  [["", c => c.room("home").ins().big("sun", {}).pop("dries", "drop").pop("air", "cloud", "l")], ["nothing", c => c.room("home").ins().big("shirt5", { t: "dry" }).pop("happened", "tick")]],
  [["", c => c.room("home").ins().big("shirt5", {}).pop("stain", "cross")], ["hiding", c => c.room("home").ins().big("bulb", {}).pop("hiding", "blanket")]],
  [["", c => c.room("home").close().who("YOU", 0, "slygrin", { arm: "point" }).pop("sink", "bubble", "r", "THE SINK!", 1.2)]],
]);
