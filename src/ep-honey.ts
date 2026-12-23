// Why honey never goes bad
import data from "./words-honey.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe2a8", day: "#ffe2b8" }, { egypt: ["egypt"], lab: LAB, park: ["parkbg"], home: ["breath_kitchen", T], hive: ["headrush_inside"] }, [
  [["", c => c.mid().who("YOU", -0.5, "awe").big("honey", { x: 0.55, y: 1.1, s: 1.2 })], ["that", c => c.close().who("SCI", 0, "skeptic", { arm: "fold" }).pop("myth", "tag", "r", "MYTH", 1.2)]],
  [["", c => c.close().who("SCI", 0, "awkward", { arm: "shrug" }).pop("tasted", "tongue").pop("nobody", "cross", "l")]],
  [["", c => c.room("lab").close().who("YOU", 0, "alarmed").pop("crazy", "bang")], ["lid", c => c.room("lab").ins().big("honey", { m: "pulse" }).pop("lid", "lock", "r", "#3fb56b")], ["never", c => c.room("lab").ins().big("honey", { from: "no" }).pop("never", "clock").pop("why", "q", "l")]],
  [["", c => c.room("lab").ins().stream("microbe", { a: [-0.8, 0.9], b: [0.3, 1.4], s: 0.32, n: 5, t: "#5cc46a,evil" }).big("bread", { x: 0.1, s: 0.7 })], ["eating", c => c.room("lab").ins().big("microbe", { t: "#5cc46a,evil", m: "pulse" }).pop("eating", "sandwich")]],
  [["", c => c.room("lab").ins().big("microbe", { t: "#5cc46a,smile", x: -0.25, s: 0.55 }).big("raindrop", { x: 0.28, s: 0.5 })], ["honey", c => c.room("lab").ins().big("honey", {}).pop("none", "drop").pop("none", "cross", "l")]],
  [["", c => c.room("hive").ins().stream("sugar", { a: [0, 0.8], b: [0, 1.8], s: 0.4, n: 7, w: 0.6 })], ["sucks", c => c.room("hive").ins().big("microbe", { t: "#5cc46a,shock", s: 0.9 - 0.45 * c.e, m: "shake", from: "no" }).stream("drop", { a: [0, 1.3], b: [0.7, 1.9], s: 0.15, n: 6, sp: 0.05 })], ["dry", c => c.room("hive").ins().big("raisin", { s: 0.6 }).hit("dry", 0.5).pop("dry", "cactus")]],
  [["", c => c.room("lab").ins().big("acid", { t: "#ffb52e" })], ["orange", c => c.room("lab").ins().big("oj", { x: 0.27, s: 0.5, t: "evil" }).big("honey", { x: -0.27, s: 0.5 })], ["germs", c => c.room("lab").ins().big("microbe", { t: "#5cc46a,sad", m: "shake" }).pop("hate", "cross")]],
  [["", c => c.room("park").mid().big("bee", { x: -1.4, y: 1.7, s: 1.2, to: [0.3, 1.5], from: "no", t: "evil" })], ["enzyme", c => c.room("park").ins().big("bee", { t: "evil", s: 0.6, y: 1.55 }).pop("stomach", "stomach", "l")], ["hydrogen", c => c.room("lab").ins().big("peroxide", { m: "tilt" }).hit("peroxide", 0.5)]],
  [["", c => c.room("lab").close().who("YOU", 0, "pained", { arm: "up" }).pop("cuts", "peroxide").pop("cuts", "finger", "l", "cut")]],
  [["", c => c.room("hive").ins().big("bee", { s: 0.6, y: 1.6, m: "shake" }).big("honey", { y: 0.95, s: 0.5 }).stream("breath", { a: [-0.6, 1.3], b: [0.6, 1.2], s: 0.3, n: 4, sp: 0.05 })]],
  [["", c => c.room("home").ins().big("honey", { from: "no" }).stream("drop", { a: [0, 2.2], b: [0, 1.6], s: 0.17, n: 5, w: 0.4 }).pop("lid", "cross", "l")], ["spoil", c => c.room("home").ins().stream("microbe", { a: [-0.7, 1.7], b: [0.4, 1.2], s: 0.3, n: 6, w: 0.4, t: "#5cc46a,evil" }).pop("spoil", "bang")]],
  [["", c => c.room("home").ins().big("baby", {}).pop("never", "honey").pop("never", "cross", "l")], ["carry", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("sick", "bang").hit("sick", 0.5)]],
  [["", c => c.close().who("SCI", 0, "smile").pop("magic", "star")], ["worst", c => c.room("lab").ins().big("honey", { s: 1 }).big("microbe", { x: -0.35, y: 0.95, s: 0.35, z: 1.8, t: "#5cc46a,sad", from: "l" }).pop("rent", "sign", "t", "NO GERMS", 0.9)]],
]);
