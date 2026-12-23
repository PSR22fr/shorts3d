// Why zebras have stripes
import data from "./words-zebra.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0a8", day: "#ffe2b8" }, { sav: ["savanna"], lab: LAB, farm: ["parkbg"] }, [
  [["", c => c.ins().big("zebra5", {}).pop("stripes", "q")], ["yellow", c => c.mid().big("zebra5", { t: "meh", y: 1.2, s: 1.5 }).pop("yellow", "eye", "t")]],
  [["", c => c.ins().big("lion", { t: "meh" }).pop("confuses", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "skeptic", { arm: "fold" }).pop("work", "cross")], ["lions", c => c.ins().big("lion", {}).pop("eat", "steak", "r", "")]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "point" }).pop("smaller", "lens")], ["flies", c => c.ins().big("fly", { m: "shake" }).hit("flies", 0.6)]],
  [["", c => c.ins().stream("fly", { a: [-0.8, 1.0], b: [0.8, 1.7], s: 0.35, n: 6, w: 0.5 }).pop("nasty", "microbe", "r", "#5cc46a,evil")]],
  [["", c => c.room("farm").mid().who("SCI", -0.8, "smile", { arm: "reach" }).big("horse5", { x: 0.5, y: 1.1, s: 1.4 })], ["watched", c => c.room("farm").ins().big("coat5", {}).pop("watched", "eye")]],
  [["", c => c.room("farm").ins().big("coat5", { s: 0.9, y: 0.95 }).big("fly", { x: 0.9, y: 2.2, s: 0.25, z: 1.8, to: [0.15, 1.5], from: "no" })], ["couldn't", c => c.room("farm").ins().big("fly", { m: "shake" }).pop("land", "cross")]],
  [["", c => c.room("farm").ins().big("coat5", { from: "no", y: 0.95, s: 0.9 }).big("fly", { x: -1.0, y: 1.6, s: 0.25, z: 1.8, to: [0, 1.1], from: "no" }).hit("bumped", 0.8)], ["kept", c => c.room("farm").ins().big("fly", { x: -0.6, to: [0.4, 1.6], from: "no", s: 0.5 })]],
  [["", c => c.room("lab").ins().big("flyeye", {}).pop("eyes", "q")], ["forget", c => c.room("lab").ins().big("coat5", { from: "no", x: 0.04 * Math.sin(c.f * 0.9), s: 1 + 0.25 * c.e, m: "still" }).pop("slow", "snail")]],
  [["", c => c.room("farm").mid().who("P1", -0.7, "delighted", { arm: "reach" }).big("cow", { t: "striped", x: 0.5, y: 1.2, s: 1.3 })], ["half", c => c.room("farm").ins().big("cow", { t: "striped" }).pop("half", "tag", "t", "HALF THE BITES", 1.4)]],
  [["", c => c.ins().big("zebra5", {}).pop("fingerprint", "finger")]],
  [["", c => c.ins().big("lion", { t: "sad" }).pop("lions", "cross")]],
  [["", c => c.room("lab").ins().big("spray", {}).pop("bug", "fly", "l").pop("buy", "zebra5")]],
]);
