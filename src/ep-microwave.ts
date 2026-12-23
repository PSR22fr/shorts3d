// Why microwaves leave the middle cold
import data from "./words-microwave.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#dfe6f4" }, { home: ["grey_home", T], inside: ["twitch_inside"], lab: LAB, snow: ["lips_snow"] }, [
  [["", c => c.close().who("YOU", 0, "delighted").pop("burrito", "burrito", "r", "", 1.2)], ["outside", c => c.ins().big("lava", { m: "shake", from: "b" })], ["middle", c => c.room("snow").ins().big("burrito", { t: "x", m: "shake" }).stream("flake", { a: [0, 2.2], b: [0, 0.7], s: 0.17, w: 0.6, n: 7 })]],
  [["", c => c.close().who("YOU", 0, "confused", { arm: "shrug" }).pop("seasons", "sun", "l").pop("seasons", "flake", "r")]],
  [["", c => c.room("lab").ins().big("oven", { m: "still" })], ["invisible", c => c.room("lab").ins().big("oven", { t: "waves", from: "no", m: "shake" })]],
  [["", c => c.room("inside").ins().stream("molecule", { a: [-0.6, 1.0], b: [0.6, 1.6], s: 0.38, n: 7, w: 0.5 })], ["wiggling", c => c.room("inside").ins().big("molecule", { t: "shock", m: "shake" }).stream("fire", { a: [0, 0.8], b: [0, 2.0], s: 0.18, w: 0.6 }).pop("hot", "thermo")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("deep", "cross")], ["inch", c => c.room("lab").ins().big("burrito", { t: "x" }).pop("inch", "tag", "t", "1 INCH", 1)]],
  [["", c => c.room("snow").ins().big("burrito", { t: "x", from: "no" }).pop("wait", "clock")], ["heat", c => c.room("snow").ins().big("burrito", { t: "x", from: "no" }).stream("fire", { a: [-0.6, 1.3], b: [0, 1.25], s: 0.17, n: 4, w: 0.05, z: 1.8 }).pop("crawl", "snail")]],
  [["", c => c.close().who("YOU", 0, "bored").pop("problem", "bang")], ["waves", c => c.room("lab").ins().big("oven", { t: "waves", m: "still" }).pop("pile", "fire").pop("cancel", "flake", "l")]],
  [["", c => c.room("inside").ins().stream("fire", { a: [-0.5, 1.0], b: [-0.2, 1.8], s: 0.3, n: 3 }).stream("flake", { a: [0.2, 1.8], b: [0.5, 1.0], s: 0.3, n: 3 })], ["plate", c => c.room("lab").ins().big("ringfood", { m: "spin", from: "no" }).pop("spins", "tick")]],
  [["", c => c.room("snow").ins().big("icecube", { t: "sleep" })], ["wiggle", c => c.room("snow").ins().big("icecube", { t: "meh", from: "no", m: "still" }).pop("slowly", "snail")]],
  [["", c => c.close().who("YOU", 0, "idea").pop("fix", "q")], ["ring", c => c.ins().big("ringfood", { from: "t" }).pop("hole", "tick")]],
  [["", c => c.ins().big("spoon", { m: "tilt" }).pop("stir", "pot")], ["sit", c => c.ins().big("clock", { t: "1 MIN" })]],
  [["", c => c.ins().big("burrito", {}).stream("fire", { a: [-0.7, 1.3], b: [0, 1.25], s: 0.2, n: 5, w: 0.1, z: 1.8 }).pop("middle", "heart")]],
  [["", c => c.mid().crowd(["P1", "GRN", "P2"], ["chew", "pained"], undefined, undefined, 0.6).who("YOU", 0, "deadpan").pop("ice", "burrito", "r", "x", 1.1)]],
]);
