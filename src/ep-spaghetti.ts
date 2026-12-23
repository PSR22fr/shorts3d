// Why you can't snap spaghetti in two
import data from "./words-spaghetti.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe2b8" }, { home: ["coldhands_kitchen", T], lab: LAB, study: ["knuckles_exam", T], inside: ["sweat_skin"] }, [
  [["", c => c.close().who("YOU", 0, "determined", { arm: "fist" }).big("spag", { y: 1.0, s: 1, z: 1.9 })], ["snap", c => c.ins().big("spag", { t: "bent", m: "shake" })], ["two", c => c.ins().big("spag", { t: "bent", from: "no", m: "shake" }).pop("two", "tag", "t", "2 PIECES?", 1)]],
  [["", c => c.ins().big("spag", { t: "snap", from: "no" }).hit("can't", 0.9)], ["three", c => c.close().who("YOU", 0, "shock").pop("three", "tag", "l", "3", 0.9).pop("four", "tag", "t", "4", 0.9).pop("ten", "tag", "r", "10!", 1.1)]],
  [["", c => c.room("study").close().who("B", 0, "vexed").pop("crazy", "brain")], ["richard", c => c.room("home").mid().who("B", 0, "determined", { arm: "fist" }).stream("spag", { a: [0, 2.8], b: [0, 0.5], s: 0.7, n: 6, w: 1.1, spin: true, t: "two" }).pop("hours", "clock")]],
  [["", c => c.room("home").close().who("B", 0, "gloom").pop("why", "q", "r")]],
  [["", c => c.room("lab").mid().crowd(["SCI", "P5"], ["joy", "delighted"], "jump", "up", 1).pop("five", "tag", "t", "2005", 1.1)]],
  [["", c => c.room("inside").ins().big("spag", { t: "bent", m: "still" }).pop("curved", "bang", "t")], ["break", c => c.room("inside").ins().big("spag", { t: "two" }).hit("break", 0.7).pop("one", "tag", "t", "#1", 1)]],
  [["", c => c.room("inside").ins().big("spag", { t: "two", from: "no", m: "shake", s: 1.05 }).hit("whip", 0.5)]],
  [["", c => c.room("inside").ins().big("spag", { t: "wave", x: 0.06 * Math.sin(c.f * 0.8), from: "no", m: "still" }).pop("wave", "bang")]],
  [["", c => c.room("inside").ins().big("spag", { t: "wave", from: "no", m: "shake" })], ["snap", c => c.room("inside").ins().big("spag", { t: "snap", from: "no", m: "shake" }).hit("snap", 1)]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "point" }).pop("causes", "spag", "r", "snap", 1.3)]],
  [["", c => c.room("lab").mid().who("P5", -0.6, "biggrin", { arm: "up" }).big("spag", { t: "two", x: 0.4, y: 1.7, s: 1.2 }).pop("two", "tick")], ["twist", c => c.room("lab").ins().big("twister", { m: "shake" })]],
  [["", c => c.room("lab").mid().who("SCI", -0.8, "smug", { arm: "point" }).big("twister", { x: 0.5, y: 1.1, s: 1.4, m: "still" })]],
  [["", c => c.room("lab").ins().big("medal", { t: "50 YR" }).pop("fifty", "clock")]],
  [["", c => c.close().who("YOU", 0, "idea").pop("bigger", "pot", "r", "", 1.2)], ["pot", c => c.ins().big("pot", { s: 1.05 }).pop("pot", "heart")]],
]);
