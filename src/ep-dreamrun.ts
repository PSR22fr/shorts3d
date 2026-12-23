// Why you can't run in dreams
import data from "./words-dreamrun.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ddd4f8", day: "#d0d4f4" }, { bed: ["bedside"], dream: ["dream"], hall: ["darkhall"], brain: ["babymem_brain"], lab: LAB, park: ["parkbg"] }, [
  [["", c => c.room("hall").mid().big("monster", { x: -1.1, y: 1.4, s: 1.8, to: [-0.6, 1.4], from: "no" }).who("YOU", 0.7, "terror", { m: "walk" })], ["legs", c => c.room("dream").ins().big("soupleg", {}).hit("soup", 0.6)]],
  [["", c => c.room("dream").close().who("YOU", 0, "vexed").pop("run", "q")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" })], ["switched", c => c.room("bed").ins().big("switch5", { t: "off" }).pop("off", "leg5").hit("off", 0.6)]],
  [["", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("orders", "phone", "r", "RUN!")], ["kick", c => c.room("brain").ins().stream("mail", { a: [-0.9, 1.8], b: [0.8, 0.8], s: 0.32, n: 6 })]],
  [["", c => c.room("brain").ins().big("gate", { m: "still" }).stream("mail", { a: [-0.9, 1.6], b: [-0.2, 1.3], s: 0.2, n: 4, z: 1.8 }).hit("blocks", 0.7)]],
  [["", c => c.room("bed").mid().who("YOU", 0, "shock", { m: "lie" }).pop("paralyzed", "lock", "t")], ["good", c => c.room("bed").ins().big("lock", { t: "#3fb56b" }).pop("good", "tick")]],
  [["", c => c.room("bed").mid().who("YOU", -0.3, "furious", { arm: "fist", m: "shake" }).big("brickwall", { x: 0.8, y: 1.2, s: 1.2 }).hit("punch", 0.9)], ["some", c => c.room("lab").close().who("SCI", 0, "awkward").pop("do", "tick")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("idea", "bulb")], ["your", c => c.room("brain").ins().big("brain", {}).pop("run", "bubble", "l", "RUN", 1).pop("feet", "foot")]],
  [["", c => c.room("dream").ins().big("foot", {}).pop("nothing", "q").pop("floor", "cross", "l")]],
  [["", c => c.room("dream").mid().who("YOU", 0, "determined", { m: "walk" }).big("weight", { x: -0.6, y: 0.5, s: 0.6 }).big("weight", { x: 0.6, y: 0.5, s: 0.6 }).pop("slow", "snail")]],
  [["", c => c.room("lab").close().who("SCI", 0, "awkward", { arm: "shrug" }).pop("proved", "q")], ["lots", c => c.room("dream").mid().crowd(["P0", "P1", "P2", "P3", "P4"], ["terror", "alarmed"], "walk", undefined, 0.8)]],
  [["", c => c.room("lab").ins().big("eye", { x: -0.26, s: 0.5 }).big("lungs", { x: 0.26, s: 0.5 }).pop("free", "tick", "t")]],
  [["", c => c.room("park").close().who("YOU", 0, "relief").pop("slow", "snail").pop("slow", "cross", "l")], ["parked", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" }).pop("parked", "sign", "t", "PARKED", 1.2)]],
]);
