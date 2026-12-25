// Why sour makes you pull a face
import data from "./words-lemonface.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#fff2a8" }, { home: ["breath_kitchen", T], mouth: ["breath_mouth"], wild: ["parkbg"], lab: LAB, kid: ["laugh_room"] }, [
  [["", c => c.ins().big("lemon", { t: "evil" })], ["face", c => c.close().who("YOU", 0, "pained", { m: "shake" }).hit("leave", 0.7).pop("face", "lemon", "r", "evil", 1.2)]],
  [["", c => c.close().who("YOU", 0, "pained", { m: "shake" }).hit("shut", 0.4).hit("tight", 0.4)], ["shoulders", c => c.mid().who("YOU", 0, "pained", { arm: "chest", m: "shake" })], ["stop", c => c.close().who("YOU", 0, "determined").pop("stop", "cross")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("sour", "lemon").pop("why", "q", "l")]],
  [["", c => c.room("mouth").ins().big("tongue", {}).pop("acid", "acid", "r", "#ffe04a", 1.2)]],
  [["", c => c.room("wild").mid().who("YOU", -0.6, "suspicious", { arm: "reach" }).big("apple", { x: 0.6, y: 1.1, s: 1, t: "evil" })], ["fruit", c => c.room("wild").ins().big("lemon", { t: "evil", s: 0.8 }).pop("ripe", "cross")], ["food", c => c.room("wild").ins().big("cutapple", { t: "brown" }).stream("stinky", { a: [0, 1.4], b: [0, 2.2], s: 0.2, n: 4, w: 0.4 })]],
  [["", c => c.close().who("YOU", 0, "pained").pop("two", "tag", "r", "2 THINGS", 1.1)], ["careful", c => c.close().who("YOU", 0, "alarmed", { arm: "up" }).pop("careful", "bang")], ["also", c => c.room("wild").mid().who("YOU", -0.9, "yell", { arm: "reach" }).crowd(["P1", "P2"], ["shock"], undefined, undefined, 0.6).pop("don't", "bubble", "t", "NOPE!", 1.2)]],
  [["", c => c.room("kid").ins().big("babys7", { t: "sour", m: "shake" }).pop("lemon", "lemon")], ["nobody", c => c.room("kid").ins().big("babys7", { t: "sour", from: "no" }).pop("taught", "book").pop("nobody", "cross", "l")]],
  [["", c => c.room("mouth").ins().stream("drop", { a: [-0.5, 2.2], b: [0.3, 0.7], s: 0.26, n: 9, w: 0.8, sp: 0.05 }).hit("floods", 0.6)], ["water", c => c.room("mouth").ins().big("acid", { t: "#ffe04a", s: 0.8 - 0.35 * c.e, from: "no" }).stream("drop", { a: [0, 2.2], b: [0, 1.4], s: 0.16, n: 6, w: 0.4 })], ["teeth", c => c.room("mouth").ins().big("tooth", {}).pop("protect", "tick").pop("teeth", "tick")]],
  [["", c => c.close().who("YOU", 0, "slygrin", { arm: "point" })], ["drooling", c => c.close().who("P5", 0, "dazed").stream("drop", { a: [0, 1.4], b: [0, 0.7], s: 0.13, n: 4, w: 0.1, z: 1.4 }).pop("drooling", "drop")]],
  [["", c => c.room("wild").ins().big("cat", {}).pop("sour", "lemon").pop("much", "cross", "l")]],
  [["", c => c.room("kid").close().who("YOU", 0, "delighted").pop("humans", "lemon")], ["kids", c => c.room("kid").mid().crowd(["P0", "P1", "P3"], ["joy", "biggrin"], "jump", "up", 0.8).stream("lemon", { a: [0, 2.8], b: [0, 0.6], s: 0.35, n: 7, w: 1.2, t: "smile", spin: true })]],
  [["", c => c.room("lab").mid().who("SCI", -0.6, "aha", { arm: "point" }).big("lemon", { t: "smile", x: 0.55, y: 1.3, s: 1 }).pop("vitamin", "tag", "t", "VITAMIN C", 1.2)], ["bodies", c => c.room("lab").close().who("YOU", 0, "nervous", { arm: "chest" }).pop("make", "cross")]],
  [["", c => c.close().who("YOU", 0, "pained").pop("no", "cross")], ["but", c => c.close().who("YOU", 0, "biggrin", { arm: "reach" }).pop("more", "lemon", "r", "smile", 1.4)]],
]);
