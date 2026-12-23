// Why apples turn brown
import data from "./words-applebrown.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0d0" }, { home: ["grey_home", T], cell: ["sweat_skin"], lab: LAB }, [
  [["", c => c.ins().big("cutapple", {}).big("knife", { x: 0.2, y: 1.8, s: 0.5, z: 1.8, from: "t" })], ["looks", c => c.ins().big("cutapple", { t: "brown", from: "no", m: "shake" }).hit("hundred", 0.7).pop("old", "clock")]],
  [["", c => c.close().who("YOU", 0, "alarmed", { arm: "shrug" }).pop("happened", "q")], ["broke", c => c.room("cell").ins().big("cellwalls", { t: "broken", m: "shake" }).hit("walls", 0.7)]],
  [["", c => c.room("lab").close().who("SCI", -0.4, "smile", { arm: "point" }).big("apple", { x: 0.55, s: 0.9, t: "smile" })], ["rooms", c => c.room("cell").ins().big("cellwalls", { m: "still" }).pop("cells", "tag", "t", "CELLS", 0.9)]],
  [["", c => c.room("cell").ins().big("cellwalls", { m: "still", from: "no" }).pop("enzyme", "tag", "l", "ENZYME", 1)], ["another", c => c.room("cell").ins().big("cellwalls", { m: "still", from: "no" }).pop("phenols", "tag", "r", "PHENOLS", 1)]],
  [["", c => c.room("cell").ins().big("cellwalls", { m: "still", from: "no" }).pop("up", "lock", "r", "#3fb56b").pop("never", "cross", "l")]],
  [["", c => c.room("cell").ins().big("cellwalls", { m: "still", from: "no" }).big("knife", { x: 0.9, y: 1.6, s: 0.8, z: 1.85, to: [0, 1.4], from: "no" })], ["smashes", c => c.room("cell").ins().big("cellwalls", { t: "broken", from: "no", m: "shake" }).hit("smashes", 1).puff("open")]],
  [["", c => c.room("cell").ins().big("cellwalls", { t: "broken", from: "no" }).stream("steam", { a: [0.7, 2.1], b: [0, 1.2], s: 0.25, n: 5 }).pop("oxygen", "tag", "r", "AIR", 1)], ["brown", c => c.ins().big("cutapple", { t: "brown" }).pop("melanin", "tag", "t", "MELANIN", 1)]],
  [["", c => c.close().who("YOU", 0, "awe", { arm: "up" }).pop("skin", "hand").pop("hair", "hair", "l")]],
  [["", c => c.ins().big("cutapple", { t: "brown" }).pop("rot", "cross")], ["protect", c => c.ins().big("cutapple", { t: "brown", s: 0.7, from: "no" }).stream("microbe", { a: [0.4, 1.5], b: [1.1, 2.0], s: 0.25, n: 4, t: "#5cc46a,shock", spin: true }).pop("protect", "lock", "l", "#3fb56b")]],
  [["", c => c.close().who("YOU", 0, "thinking").pop("stop", "q")], ["lemon", c => c.ins().big("lemon", { y: 1.65, s: 0.6, m: "shake" }).stream("drop", { a: [0, 1.5], b: [0, 0.9], s: 0.15, n: 6, w: 0.4 }).big("cutapple", { y: 0.95, s: 0.55 })], ["shuts", c => c.ins().big("cutapple", {}).pop("down", "tick")]],
  [["", c => c.ins().big("glass", {}).big("cutapple", { y: 1.15, s: 0.35, z: 1.8, from: "t" }).pop("air", "cross")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "biggrin", { arm: "up" }).big("cutapple", { x: 0.55, y: 1.3, s: 1.1 }).pop("barely", "star")]],
  [["", c => c.close().who("YOU", -0.4, "sad").big("cutapple", { t: "brown", x: 0.55, s: 0.9 }).pop("gross", "cross", "l")], ["just", c => c.close().who("YOU", 0, "chew").pop("scar", "cutapple", "r", "brown", 1.3).pop("scar", "heart", "l")]],
]);
