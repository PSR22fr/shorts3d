// Why mints make cola explode
import data from "./words-mentos.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d8f0d0" }, { yard: ["itch_yard"], lab: LAB, soda: ["foodcoma_inside"], park: ["parkbg"], road: ["carsick_road"], bus: ["shower_head"] }, [
  [["", c => c.room("park").ins().big("cola", {}).big("mintcandy", { y: 1.95, s: 0.3, z: 1.8, to: [0, 1.65], from: "no" })], ["volcano", c => c.room("park").mid().who("YOU", -1.0, "shock", { arm: "up" }).big("cola", { t: "boom", x: 0.3, y: 1.3, s: 1.7, m: "shake" }).hit("volcano", 1).pop("volcano", "volcano", "r")]],
  [["", c => c.room("lab").close().who("SCI", 0, "unimpressed", { arm: "fold" }).pop("chemical", "acid").pop("fight", "cross", "l")], ["bubbles", c => c.room("soda").ins().stream("foam", { a: [-0.6, 0.9], b: [0.6, 1.8], s: 0.3, n: 8, w: 0.5 }).pop("seat", "q")]],
  [["", c => c.room("lab").ins().big("cola", { m: "shake" }).stream("foam", { a: [0, 0.9], b: [0, 1.6], s: 0.1, n: 8, w: 0.2, z: 1.8 }).pop("leave", "dooropen")]],
  [["", c => c.room("soda").ins().big("foam", { s: 0.6 }).pop("anywhere", "cross")], ["rough", c => c.room("soda").ins().big("sawedge", { y: 1.0 }).stream("foam", { a: [0, 1.2], b: [0, 1.9], s: 0.2, n: 5, w: 0.5 })]],
  [["", c => c.room("lab").ins().big("cola", {}).pop("smooth", "star")], ["stuck", c => c.room("lab").ins().big("cola", { from: "no", m: "shake" }).pop("stuck", "lock")]],
  [["", c => c.room("lab").ins().big("mintcandy", {})], ["zoom", c => c.room("lab").ins().big("mintcandy", { t: "holes", from: "no", s: 0.8 + 0.3 * c.e }).pop("holes", "bang")]],
  [["", c => c.room("bus").mid().stream("foam", { a: [-1.4, 1.2], b: [1.4, 1.2], s: 0.55, n: 7, w: 0.6 }).pop("seats", "sign", "t", "FREE SEATS", 1.3)]],
  [["", c => c.room("soda").ins().big("mintcandy", { t: "evil", y: 2.1, s: 0.6, to: [0, 0.95], from: "no" }).stream("foam", { a: [0, 1.2], b: [0, 2.2], s: 0.17, n: 9, w: 0.4, sp: 0.05 })]],
  [["", c => c.room("soda").ins().stream("foam", { a: [0, 0.7], b: [0, 2.2], s: 0.35, n: 11, w: 0.6, sp: 0.06 })], ["push", c => c.room("park").ins().big("cola", { t: "boom", m: "shake" }).hit("top", 0.9)]],
  [["", c => c.room("yard").ins().big("cola", {}).pop("great", "tick")], ["sticky", c => c.room("yard").close().who("YOU", 0, "unamused").stream("drop", { a: [0, 2.0], b: [0, 0.8], s: 0.14, w: 0.6 }).pop("clean", "sponge")]],
  [["", c => c.room("yard").close().who("YOU", 0, "chew").pop("mint", "mintcandy").pop("cola", "cola", "l")], ["much", c => c.room("yard").close().who("YOU", 0, "deadpan")], ["burp", c => c.room("yard").close().who("YOU", 0, "relief_open").pop("burp", "bubble", "r", "BURP", 1.4).hit("burp", 0.5)]],
  [["", c => c.room("park").crane().who("YOU", -0.8, "joy", { m: "jump", arm: "up" }).who("P1", 0.9, "joy", { m: "jump", arm: "up" }).big("cola", { t: "boom", y: 1.4, s: 1.6, m: "shake" })]],
  [["", c => c.room("road").ins().big("car5", {})], ["car", c => c.room("road").mid().who("ORA", 0.8, "furious", { arm: "hips" }).who("YOU", -0.7, "awkward").pop("car", "car5", "t", "", 1.2).hit("car", 0.5)]],
]);
