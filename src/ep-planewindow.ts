// Why plane windows have a tiny hole
import data from "./words-planewindow.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#dce6f4" }, { cabin: ["earpop_cabin"], sky: ["floaters_sky"], lab: LAB }, [
  [["", c => c.room("cabin").ins().big("planewin", { m: "still" }).pop("hole", "bang")], ["purpose", c => c.room("cabin").close().who("YOU", 0, "terror").pop("panic", "cross")]],
  [["", c => c.room("sky").ins().big("plane", {}).pop("ten", "tag", "t", "10 KM UP", 1.2)], ["thin", c => c.room("sky").close().who("P1", 0, "dazed").pop("minute", "clock")]],
  [["", c => c.room("sky").ins().big("plane", { m: "pulse", from: "no" }).pop("balloon", "helballoon")], ["pushes", c => c.room("cabin").ins().big("planewin", { t: "plain", m: "shake" }).hit("hard", 0.7)]],
  [["", c => c.room("lab").ins().big("panes", { m: "still" }).pop("three", "tag", "t", "3 WINDOWS", 1.3)]],
  [["", c => c.room("lab").ins().big("armor", {}).pop("strong", "medal", "r", "STRONG")], ["holds", c => c.room("cabin").mid().who("FIRE", 0, "determined", { arm: "up", m: "shake" }).pop("back", "planewin", "t", "plain", 1.7)]],
  [["", c => c.room("lab").ins().big("planewin", { m: "bob" }).pop("backup", "tag", "t", "BACKUP", 1.1)]],
  [["", c => c.room("lab").ins().big("panes", { m: "still" }).pop("middle", "arrowdown", "t")], ["lets", c => c.room("lab").ins().big("panes", { m: "still", from: "no" }).stream("breath", { a: [0.9, 1.0], b: [-0.4, 1.0], s: 0.2, n: 4, w: 0.05, z: 1.8 })]],
  [["", c => c.room("lab").ins().big("planewin", { m: "bob" }).pop("fresh", "star")]],
  [["", c => c.room("cabin").ins().big("planewin", { m: "still" }).stream("drop", { a: [0, 0.95], b: [0.9, 1.6], s: 0.16, n: 5, z: 1.8 })], ["fog", c => c.room("cabin").ins().big("cloud", {}).pop("fog", "cross")]],
  [["", c => c.room("cabin").ins().big("planewin", { m: "still", from: "no" }).pop("ice", "flake5").pop("flowers", "flake5", "l")]],
  [["", c => c.room("cabin").ins().big("planewin", { t: "plain" }).pop("inside", "q")], ["stop", c => c.room("cabin").close().who("P5", 0, "sheepish", { arm: "reach" }).pop("touching", "hand").pop("touching", "cross", "l")]],
  [["", c => c.room("cabin").ins().big("planewin", { m: "still" }).pop("isn't", "cross")]],
  [["", c => c.room("cabin").close().who("YOU", 0, "awe").pop("clouds", "cloud")]],
]);
