// Why sloths risk their lives to poop
import data from "./words-sloth.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d4e8c0" }, { jungle: ["jungle"], lab: LAB, gut: ["burp_inside"], bath: ["grey_bath"] }, [
  [["", c => c.ins().big("sloth5", {}).pop("poops", "poop")], ["risks", c => c.ins().big("sloth5", { t: "ground", m: "shake" }).alarm().hit("risks", 0.6)]],
  [["", c => c.mid().big("sloth5", { y: 2.0, s: 1.4 }).pop("safe", "tick")]],
  [["", c => c.mid().big("sloth5", { t: "ground", y: 2.4, s: 1.3, to: [0, 0.95], from: "no" }).pop("slowly", "snail")]],
  [["", c => c.mid().big("sloth5", { t: "ground", x: -0.6, y: 0.95, s: 1.1 }).big("jaguar5", { x: 0.9, y: 1.1, s: 1.2, from: "r" }).hit("anything", 0.7)], ["killed", c => c.low().spot().big("jaguar5", { s: 1.2, y: 1.3 })]],
  [["", c => c.close().who("YOU", 0, "puzzled").pop("there", "arrowup")], ["nobody", c => c.room("lab").close().who("SCI", 0, "awkward", { arm: "shrug" }).pop("nobody", "q")]],
  [["", c => c.ins().big("moth5", {}).pop("idea", "bulb")], ["fur", c => c.ins().big("sloth5", {}).stream("moth5", { a: [-0.5, 1.0], b: [0.6, 1.8], s: 0.18, n: 5, z: 1.8 })], ["eggs", c => c.ins().big("poop", {}).pop("eggs", "egg", "r", "", 0.9)]],
  [["", c => c.ins().big("sloth5", { t: "green" }).pop("green", "leaf")], ["harder", c => c.mid().big("bush5", { x: 0, y: 1.0, s: 1.6 }).big("sloth5", { t: "green", y: 2.1, s: 1.1 }).pop("see", "eye")]],
  [["", c => c.ins().big("sloth5", { t: "green", from: "no" }).pop("disguise", "tag", "t", "DISGUISE", 1.2)]],
  [["", c => c.ins().big("poop", {}).pop("dating", "heart")], ["here", c => c.ins().big("poop", { from: "no", t: "" }).pop("here", "bubble", "t", "SINGLE ;)", 1.2)]],
  [["", c => c.ins().big("clock", { t: "7 DAYS" })], ["leaves", c => c.room("gut").ins().big("leaf", {}).pop("awful", "cross").pop("days", "snail", "l")]],
  [["", c => c.ins().big("sloth5", { t: "ground", m: "shake" }).hit("really", 0.7)], ["third", c => c.room("lab").ins().big("scale5", {}).pop("third", "tag", "t", "-1/3", 1.2)]],
  [["", c => c.ins().big("sloth5", { t: "ground", s: 0.95 - 0.25 * c.e, from: "no", m: "still" }).pop("shrink", "tick")]],
  [["", c => c.room("bath").close().who("YOU", 0, "nervous", { m: "shake" }).pop("hurry", "toilet")], ["somebody", c => c.ins().big("sloth5", { t: "sad" }).pop("worse", "poop")]],
]);
