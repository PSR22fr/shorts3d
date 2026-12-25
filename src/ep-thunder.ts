// Why thunder is so loud
import data from "./words-thunder.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#a8b4a8", day: "#c0c8e4" }, { storm: ["storm"], lab: LAB, home: ["laugh_room"], space: ["space5"] }, [
  [["", c => c.room("storm").ins().big("bolt", { from: "t" }).hit("lightning", 1).pop("sun", "sun")], ["loud", c => c.room("storm").close().who("YOU", 0, "terror", { arm: "up" }).pop("loud", "sound5").hit("loud", 0.8)]],
  [["", c => c.room("storm").ins().big("bolt", {}).pop("thick", "cross")], ["thumb", c => c.room("lab").ins().big("finger", {}).pop("thumb", "bolt")]],
  [["", c => c.room("storm").ins().big("thermo", { m: "shake" }).pop("thirty", "tag", "t", "30,000 C", 1.3)]],
  [["", c => c.room("lab").ins().big("cloud", { m: "pulse", s: 0.5 + 0.5 * c.e, from: "no" })], ["blows", c => c.room("storm").ins().big("boom5", { m: "shake" }).hit("blows", 1)]],
  [["", c => c.room("storm").ins().big("boom5", { m: "pulse" }).pop("thunder", "sound5")], ["exploding", c => c.room("storm").low().who("YOU", 0, "shock", { m: "shake" }).hit("exploding", 1)]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("rumble", "sound5").pop("bang", "bang", "l")]],
  [["", c => c.room("storm").ins().big("bolt", { s: 1.1 }).pop("miles", "tag", "t", "MILES LONG", 1.3)], ["bottom", c => c.room("storm").ins().big("bolt", { from: "no", s: 1.1 }).stream("sound5", { a: [0.1, 0.98], b: [0.4, 1.12], s: 0.2, w: 0.05, n: 3, z: 1.8 }).pop("later", "snail")]],
  [["", c => c.room("storm").ins().big("bolt", { from: "l" }).pop("sound", "snail")], ["see", c => c.room("storm").ins().big("eye", { x: -0.27, s: 0.5 }).big("bigear", { x: 0.27, s: 0.42 })]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "up" })], ["flash", c => c.room("storm").ins().big("bolt", {}).hit("flash", 0.7).pop("counting", "clock")]],
  [["", c => c.room("lab").ins().big("clock", { t: "3 SEC" }).pop("kilometer", "tag", "t", "1 KM", 1)], ["five", c => c.room("lab").ins().big("clock", { t: "5 SEC" }).pop("mile", "tag", "t", "1 MILE", 1)]],
  [["", c => c.room("storm").close().who("YOU", 0, "alarmed").pop("hit", "bolt").hit("hit", 0.8)], ["inside", c => c.room("home").ins().big("house5", {}).pop("inside", "tick")]],
  [["", c => c.room("storm").ins().big("tree5", { t: "#5cb84a" }).pop("tree", "cross")], ["worst", c => c.room("storm").ins().big("tree5", { t: "#5cb84a", from: "no", m: "shake" }).big("bolt", { y: 1.9, s: 0.5, z: 1.8, from: "t" }).hit("worst", 1)]],
  [["", c => c.room("storm").ins().big("bolt", {}).pop("silent", "hush5")], ["you're", c => c.room("storm").close().who("YOU", 0, "relief").pop("far", "tick")]],
]);
