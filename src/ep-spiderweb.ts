// Why spiders don't stick to their webs
import data from "./words-spiderweb.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#e0d4f0" }, { yard: ["itch_yard"], lab: LAB, night: ["nightyard"], kitchen: ["breath_kitchen", T] }, [
  [["", c => c.ins().big("web5", { m: "still" }).big("spider5", { y: 1.4, s: 0.35, z: 1.8, from: "t" })], ["why", c => c.close().who("YOU", 0, "puzzled").pop("stuck", "spider5", "r", "shock", 1.2)]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "point" }).pop("first", "tag", "r", "TRICK 1", 1.2)], ["sticky", c => c.ins().big("web5", { m: "still" }).pop("sticky", "glue")]],
  [["", c => c.ins().big("web5", { m: "still", from: "no" }).big("spider5", { x: 0, y: 1.3, s: 0.28, z: 1.8, to: [0.5, 1.3], from: "no" }).pop("roads", "sign", "t", "ROAD", 1.1)]],
  [["", c => c.ins().big("web5", { m: "shake" }).big("fly", { x: 0.2, y: 1.45, s: 0.25, z: 1.8, from: "r" }).hit("trap", 0.6)], ["glue", c => c.ins().big("glue", {}).pop("drops", "drop")]],
  [["", c => c.ins().big("spider5", {}).pop("roads", "tick")]],
  [["", c => c.room("night").ins().big("spider5", { t: "shock" }).pop("glue", "glue")], ["thousands", c => c.room("night").ins().big("web5", { s: 0.4 + 0.6 * c.e, m: "still", from: "no" }).pop("builds", "worker")]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "determined", { arm: "point" }).big("lens", { x: 0.5, y: 1.4, s: 1.1 })], ["second", c => c.room("lab").close().who("SCI", 0, "aha").pop("second", "tag", "r", "TRICK 2", 1.2)]],
  [["", c => c.room("lab").ins().big("spider5", {}).pop("hairs", "broom")]],
  [["", c => c.room("lab").ins().big("spider5", { from: "no", m: "tilt", t: "evil" }).pop("slides", "drop").pop("off", "tick", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "delighted").pop("third", "tag", "r", "TRICK 3", 1.2)], ["non", c => c.room("lab").ins().big("spider5", {}).pop("coating", "oil")], ["washed", c => c.room("lab").ins().big("spider5", { t: "shock", m: "shake" }).stream("drop", { a: [0, 2.3], b: [0, 1.0], s: 0.15, n: 6, w: 0.7, z: 1.8 }).pop("stuck", "lock")]],
  [["", c => c.room("kitchen").mid().big("pan", { x: 0, y: 1.0, s: 1.4 }).big("spider5", { y: 1.7, s: 0.9, z: 1.2 })]],
  [["", c => c.room("night").ins().big("spider5", { t: "smile" }).pop("eat", "web5")], ["new", c => c.room("night").ins().big("web5", { m: "pulse" }).pop("new", "star")]],
  [["", c => c.room("night").ins().big("spider5", { t: "evil" }).pop("rent", "cross").pop("waste", "trash", "l")], ["dinner", c => c.room("night").ins().big("mail", {}).pop("delivered", "fly")]],
]);
