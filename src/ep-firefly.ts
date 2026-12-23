// How fireflies glow
import data from "./words-firefly.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#cfd6a8", day: "#b8c4e8" }, { night: ["nightyard"], lab: LAB, belly: ["foodcoma_inside"], home: ["laugh_room"] }, [
  [["", c => c.ins().big("firefly5", {}).hit("butt", 0.5)], ["better", c => c.close().who("YOU", 0, "deadpan").pop("yours", "bulb", "r", "off", 1.2)]],
  [["", c => c.room("lab").ins().big("bulb", { t: "sad" }).stream("fire", { a: [0, 1.4], b: [0, 2.3], s: 0.2, n: 6, w: 0.6 }).pop("heat", "thermo")]],
  [["", c => c.room("lab").ins().big("firefly5", {}).pop("none", "flake")], ["cook", c => c.room("lab").ins().big("firefly5", { t: "shock", m: "shake" }).pop("cook", "fire")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("work", "q")], ["mixes", c => c.room("belly").ins().big("acid", { x: -0.26, s: 0.5, t: "#ffe04a" }).big("acid", { x: 0.26, s: 0.5, t: "#7ee08a" }).pop("luciferin", "tag", "t", "LUCIFERIN", 1.2)]],
  [["", c => c.room("belly").ins().stream("foam", { a: [-0.9, 1.0], b: [0.2, 1.4], s: 0.2, n: 5 }).big("acid", { t: "#ffe04a" })], ["glows", c => c.ins().big("firefly5", { m: "pulse" }).hit("glows", 0.7).pop("cold", "flake")]],
  [["", c => c.close().who("YOU", 0, "puzzled").pop("why", "q")], ["flirting", c => c.ins().big("firefly5", {}).pop("flirting", "heart")]],
  [["", c => c.ins().big("firefly5", { x: -0.7, to: [0.5, 1.6], from: "no", s: 0.6, t: Math.floor(c.k / 9) % 2 ? "off" : "smile" })], ["own", c => c.ins().big("firefly5", { x: -0.26, s: 0.5, t: Math.floor(c.f / 7) % 2 ? "off" : "smile" }).big("firefly5", { x: 0.26, s: 0.5, t: Math.floor(c.f / 15) % 2 ? "off" : "smile" }).pop("own", "tag", "t", "OWN CODE", 1.1)]],
  [["", c => c.ins().big("firefly5", { s: 0.6, y: 0.9, t: Math.floor(c.f / 9) % 2 ? "off" : "smile" }).pop("blinks", "heart")]],
  [["", c => c.low().spot().big("firefly5", { t: "evil", s: 1.2, y: 1.4 }).pop("evil", "bang")], ["copy", c => c.ins().big("firefly5", { t: "evil", from: "no" }).pop("copy", "eye")]],
  [["", c => c.ins().big("firefly5", { x: -0.8, to: [-0.2, 1.3], s: 0.5, from: "no" }).big("cake", { x: 0.4, s: 0.4 }).pop("date", "heart", "t")], ["eats", c => c.ins().big("firefly5", { t: "evil", m: "pulse" }).hit("eats", 1).pop("eats", "bang")]],
  [["", c => c.ins().big("larva", {}).pop("glow", "star")], ["awful", c => c.ins().big("larva", { from: "no" }).pop("awful", "bubble", "t", "I TASTE BAD", 1.3)]],
  [["", c => c.ins().big("porch", {}).pop("lights", "bulb")], ["can't", c => c.ins().big("firefly5", { t: "off" }).pop("find", "q")]],
  [["", c => c.ins().big("bulb", { t: "off" }).hit("off", 0.4)], ["somebody", c => c.ins().big("firefly5", {}).pop("text", "phone", "r", "HEY ;)")]],
]);
