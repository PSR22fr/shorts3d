// How geckos climb glass
import data from "./words-gecko.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#dcf2c8" }, { home: ["laugh_room"], wall: ["shower_head"], lab: LAB, park: ["parkbg"] }, [
  [["", c => c.room("wall").ins().big("gecko5", { y: 0.6, to: [0, 1.8], from: "no" })], ["glue", c => c.room("lab").ins().big("glue", {}).pop("glue", "cross")], ["how", c => c.room("lab").close().who("YOU", 0, "puzzled").pop("how", "q")]],
  [["", c => c.room("lab").ins().big("lens", {})], ["crazy", c => c.room("lab").ins().big("geckofoot", { m: "pulse" }).hit("crazy", 0.6)]],
  [["", c => c.room("lab").ins().big("geckofoot", { from: "no" }).pop("ridges", "tick")], ["hairs", c => c.room("lab").ins().big("geckofoot", { t: "hairs", m: "still" })]],
  [["", c => c.room("lab").ins().big("geckofoot", { t: "hairs", m: "still", from: "no" }).pop("millions", "tag", "t", "MILLIONS", 1.1)], ["splits", c => c.room("wall").ins().big("broom", {}).pop("tips", "tag", "t", "x HUNDREDS", 1.1)]],
  [["", c => c.room("wall").ins().big("geckofoot", { t: "hairs", m: "still", s: 1.05 })], ["pulling", c => c.room("wall").ins().big("geckofoot", { t: "hairs", from: "no", m: "shake" }).pop("pulling", "bang")]],
  [["", c => c.room("lab").ins().big("molecule", { x: -0.6, s: 0.5, to: [-0.24, 1.25], from: "no" }).big("molecule", { x: 0.6, s: 0.5, to: [0.24, 1.25], from: "no", t: "shock" }).pop("touching", "heart", "t")]],
  [["", c => c.room("lab").ins().big("feather", {}).pop("weak", "cross")], ["billion", c => c.room("lab").ins().big("geckofoot", {}).pop("billion", "tag", "t", "1 BILLION", 1.2)]],
  [["", c => c.room("wall").mid().big("gecko5", { t: "evil", y: 2.0, s: 1.2 }).who("P2", 0, "shock", { s: 0.7 }).hit("way", 0.5)]],
  [["", c => c.room("wall").ins().big("gecko5", { t: "shock" }).pop("go", "q")], ["peels", c => c.room("lab").ins().big("tape5", { m: "tilt" }).pop("tape", "geckofoot")]],
  [["", c => c.room("wall").ins().big("gecko5", { y: 0.5, to: [0, 2.0], from: "no", m: "shake" }).pop("second", "clock")]],
  [["", c => c.room("wall").ins().big("geckofoot", {}).pop("clean", "sponge")]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "delighted", { arm: "up" }).big("geckofoot", { x: 0.55, y: 1.3, s: 1 })], ["climb", c => c.room("wall").mid().who("YOU", 0, "nervous", { arm: "up", y: 0.9 }).pop("wall", "hand")]],
  [["", c => c.room("park").mid().who("RED", -0.6, "sheepish", { arm: "shrug" }).big("gecko5", { x: 0.6, y: 1.2, s: 1.1, t: "evil" }).hit("wrong", 0.5).pop("wrong", "spider5", "t")]],
]);
