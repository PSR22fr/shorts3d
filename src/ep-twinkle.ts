// Why stars twinkle
import data from "./words-twinkle.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#b0b8dc", day: "#bcc4ec" }, { night: ["nightyard"], space: ["space5"], lab: LAB, pool: ["shiver_pool"] }, [
  [["", c => c.room("space").ins().big("star5", { m: "pulse" }).pop("twinkle", "cross")]],
  [["", c => c.room("night").close().who("YOU", 0, "confused").pop("looking", "q")], ["air", c => c.room("night").ins().big("cloud", { m: "shake" }).pop("messing", "star5", "r", "shock")]],
  [["", c => c.room("space").ins().stream("spark", { a: [-1.2, 1.2], b: [1.2, 1.4], s: 0.24, n: 8, w: 0 }).pop("hundreds", "tag", "t", "100s OF YEARS", 1.4)]],
  [["", c => c.room("night").ins().big("star5", { x: 0, y: 2.0, s: 0.4, to: [0, 1.3], from: "no" }).big("cloud", { y: 0.9, s: 0.8, z: 1.7 }).hit("hits", 0.7)]],
  [["", c => c.room("night").ins().big("arrowup", { x: -0.28, s: 0.5 }).big("arrowdown", { x: 0.28, s: 0.5 })], ["it's", c => c.room("pool").mid().who("WET", 0, "awe", { arm: "up" }).stream("drop", { a: [0, 0.4], b: [0, 3.0], s: 0.2, n: 7, w: 1.4 })]],
  [["", c => c.room("lab").ins().big("prism", {}).pop("bends", "spin5")]],
  [["", c => c.room("night").ins().big("star5", { x: Math.sin(c.f * 0.9) * 0.08, y: 1.25 + Math.cos(c.f * 1.3) * 0.06, s: 0.8 + 0.2 * Math.sin(c.f * 0.7), m: "still", from: "no" }).pop("many", "spark")]],
  [["", c => c.room("space").ins().big("planet5", {}).pop("don't", "cross")], ["tiny", c => c.room("space").ins().big("planet5", { x: -0.27, s: 0.55 }).big("star5", { x: 0.3, s: 0.25 })]],
  [["", c => c.room("lab").close().who("SCI", 0, "slygrin", { arm: "up" }).pop("trick", "bulb")], ["probably", c => c.room("space").ins().big("planet5", {}).pop("planet", "tick")]],
  [["", c => c.room("night").ins().big("star5", { y: 1.0, m: "shake" }).pop("low", "arrowdown").pop("more", "cloud", "l")]],
  [["", c => c.room("space").ins().big("telescope", { m: "bob" }).pop("space", "star5")]],
  [["", c => c.room("night").ins().big("telescope", { t: "laser", m: "still" }).hit("laser", 0.6)]],
  [["", c => c.room("night").close().who("P5", 0, "joy", { arm: "up" }).pop("song", "sound5").pop("wrong", "cross", "l")], ["how", c => c.room("night").ins().big("star5", { m: "tilt" }).pop("works", "tick")]],
]);
