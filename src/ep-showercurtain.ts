// Why the shower curtain attacks you
import data from "./words-showercurtain.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d4eef4" }, { bath: ["shower_bath"], lab: LAB, stage: ["laugh_studio"] }, [
  [["", c => c.room("bath").mid().who("WET", 0.6, "content").big("curtain", { x: -1.0, y: 1.5, s: 2, to: [-0.3, 1.5], from: "no" })], ["hug", c => c.room("bath").ins().big("curtain", { m: "pulse" }).pop("hug", "heart")]],
  [["", c => c.room("bath").close().who("WET", 0, "alarmed").pop("why", "q")]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "yell", { arm: "point" }).who("B", 0.7, "furious", { arm: "fist" }).pop("argued", "curtain", "t")]],
  [["", c => c.room("bath").ins().stream("steam", { a: [0, 0.8], b: [0, 2.3], s: 0.4, n: 6, w: 0.6 }).pop("hot", "fire")], ["cold", c => c.room("bath").ins().big("curtain", { x: 0.2, from: "r" }).stream("flake", { a: [1.0, 0.7], b: [0, 0.8], s: 0.22, n: 4, z: 1.8 })]],
  [["", c => c.room("bath").close().who("COLD", 0, "overwhelmed", { m: "shake" }).pop("cold", "shower")], ["whole", c => c.room("lab").close().who("SCI", 0, "skeptic").pop("whole", "cross")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "determined", { arm: "reach" }).big("laptop5", { x: 0.6, y: 1.2, s: 1.1, t: "SHOWER" })], ["fifty", c => c.room("lab").ins().big("laptop5", {}).hit("fifty", 0.4)]],
  [["", c => c.room("lab").ins().big("clock", { t: "2 WEEKS" })], ["hiding", c => c.room("lab").close().who("SCI", 0, "shock").pop("hiding", "lens")]],
  [["", c => c.room("bath").ins().stream("drop", { a: [0, 2.4], b: [0, 0.6], s: 0.24, n: 8, w: 0.6 })], ["sideways", c => c.room("bath").ins().big("tornado", { rz: 1.57, m: "shake" }).hit("tornado", 0.7)]],
  [["", c => c.room("bath").ins().big("tornado", {}).pop("low", "arrowdown")], ["sucks", c => c.room("bath").ins().big("curtain", { x: 0.9, to: [0, 1.25], from: "no" }).hit("in", 0.6)]],
  [["", c => c.room("stage").close().who("SCI", 0, "joy", { arm: "up" }).pop("award", "medal", "r", "SILLY")]],
  [["", c => c.room("bath").ins().big("curtain", { t: "sad" }).pop("heavier", "weight")], ["magnets", c => c.room("bath").ins().big("magnet", {})]],
  [["", c => c.room("bath").ins().big("bathtub", {}).pop("stick", "tick")]],
  [["", c => c.room("bath").mid().who("WET", 0.35, "relief", { arm: "reach" }).big("curtain", { x: -0.5, y: 1.4, s: 1.8, t: "smile" }).pop("trying", "heart", "t")]],
]);
