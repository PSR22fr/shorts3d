// Why chocolate is poison for dogs
import data from "./words-dogchocolate.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ecd2bc" }, { home: ["laugh_room"], in: ["foodcoma_inside"], lab: LAB, vet: ["coldhands_doc"], kitchen: ["breath_kitchen", T] }, [
  [["", c => c.close().who("YOU", 0, "delighted").pop("great", "choco", "r", "milk", 1.2)], ["dog", c => c.ins().big("dog5", { t: "shock" }).pop("die", "bang").alarm()], ["same", c => c.ins().big("choco", {}).pop("why", "q")]],
  [["", c => c.room("lab").ins().big("choco", {}).pop("theobromine", "tag", "t", "THEOBROMINE", 1.3)], ["caffeine", c => c.room("lab").ins().big("mug", {}).pop("cousin", "choco")]],
  [["", c => c.close().who("YOU", 0, "smile").pop("buzz", "spark")]],
  [["", c => c.room("in").ins().big("liver", { t: "smile" }).pop("grabs", "choco", "r", "evil")], ["throws", c => c.room("in").ins().big("liver", { from: "no", t: "smile" }).pop("out", "dooropen").pop("fast", "tick", "l")]],
  [["", c => c.room("in").ins().big("liver", { t: "sleep" }).pop("slow", "snail")]],
  [["", c => c.room("in").ins().big("clock", { t: "17 HRS" }).pop("half", "choco")]],
  [["", c => c.room("in").ins().stream("choco", { a: [0, 2.3], b: [0, 0.8], s: 0.35, n: 8, w: 0.7, sp: 0.045 }).hit("piles", 0.5).pop("buzz", "spark")]],
  [["", c => c.room("in").ins().big("heart", { m: "shake" }).pop("fast", "bang")], ["shake", c => c.ins().big("dog5", { t: "shock", m: "shake" }).alarm()]],
  [["", c => c.room("lab").ins().big("choco", {}).pop("darker", "bang")], ["milk", c => c.room("lab").ins().big("choco", { x: -0.26, s: 0.6 }).big("choco", { t: "milk", x: 0.26, s: 0.45 })]],
  [["", c => c.mid().big("dog5", { x: -0.6, y: 0.8, s: 0.7, t: "shock" }).big("choco", { x: 0.5, y: 1.3, s: 1.5 }).hit("bad", 0.6)]],
  [["", c => c.room("lab").ins().big("choco", { t: "white" }).pop("fatty", "oil")]],
  [["", c => c.close().who("YOU", 0, "alarmed").pop("wait", "cross")], ["call", c => c.room("vet").mid().who("SCI", -0.6, "determined", { arm: "reach" }).big("dog5", { x: 0.55, y: 1.0, s: 1.1, t: "sad" }).pop("vet", "phone", "t", "VET")]],
  [["", c => c.room("kitchen").close().who("YOU", 0, "nervous", { arm: "chest" }).pop("hide", "lock").pop("chocolate", "choco", "l", "milk")], ["sister", c => c.room("kitchen").mid().who("YOU", -0.6, "sheepish").who("P1", 0.6, "furious", { arm: "hips" })]],
]);
