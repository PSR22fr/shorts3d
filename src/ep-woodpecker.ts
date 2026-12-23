// Why woodpeckers don't get brain damage
import data from "./words-woodpecker.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#dcebc8" }, { wood: ["jungle"], lab: LAB, museum: ["blush_hall"], skull: ["headrush_inside"] }, [
  [["", c => c.ins().big("woody", { x: 0.05 * Math.sin(c.f * 1.2), m: "still" }).hit("slams", 0.7)], ["brain", c => c.ins().big("brain", { m: "shake" }).pop("damage", "bang").pop("why", "q", "l")]],
  [["", c => c.room("lab").ins().big("helmet", {})], ["padding", c => c.room("lab").ins().big("helmet", { from: "no" }).pop("padding", "pillow")]],
  [["", c => c.room("museum").mid().who("TEACH", -0.6, "smug", { arm: "point" }).big("woody", { x: 0.55, y: 1.3, s: 1.1 })], ["wrong", c => c.room("lab").ins().big("helmet", { m: "shake" }).pop("wrong", "cross").hit("wrong", 0.6)]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "determined", { arm: "point" }).big("woody", { x: 0.55, y: 1.3, s: 1.1 }).pop("two", "tag", "t", "2022", 1.1)]],
  [["", c => c.room("skull").ins().big("brain", { s: 0.6 }).pop("soft", "pillow").pop("gently", "feather", "l")]],
  [["", c => c.ins().big("woody", { t: "shock", m: "shake" }).pop("didn't", "cross", "l")], ["hammer", c => c.ins().big("hammer", { m: "tilt" }).hit("hammer", 0.9)]],
  [["", c => c.room("lab").ins().big("hammer", {}).pop("squishy", "sponge")], ["terrible", c => c.room("lab").close().who("SCI", 0, "unimpressed").pop("terrible", "cross")]],
  [["", c => c.room("skull").ins().big("woody", { t: "smile" }).pop("saves", "q")], ["tiny", c => c.room("skull").ins().big("brain", { s: 0.3 }).pop("tiny", "tag", "t", "TINY", 1)]],
  [["", c => c.ins().big("ant", { t: "shock", y: 2.4, s: 0.5, to: [0, 0.9], from: "no" })], ["walks", c => c.ins().big("ant", { x: -0.4, to: [0.8, 1.2], from: "no", s: 0.6 }).pop("away", "tick")]],
  [["", c => c.room("lab").mid().big("brain", { x: -0.6, y: 1.4, s: 1.6 }).big("brain", { x: 0.9, y: 0.8, s: 0.3 })], ["hurt", c => c.room("lab").close().who("YOU", 0, "pained", { arm: "chest" }).pop("hurt", "bang")]],
  [["", c => c.room("lab").ins().big("tongue", {}).pop("long", "bang")], ["wraps", c => c.room("lab").ins().big("woody", { t: "smile" }).pop("wraps", "spin5")]],
  [["", c => c.room("lab").ins().big("helmet", {}).pop("helmet", "cross")], ["grabbing", c => c.ins().big("bug", { t: "" }).pop("bugs", "tongue")]],
  [["", c => c.ins().big("woody", { t: "sleep" }).pop("tough", "medal", "l", "TOUGH")], ["small", c => c.ins().big("woody", { t: "evil", x: 0.05 * Math.sin(c.f * 1.2), m: "still", from: "no" }).hit("care", 0.5)]],
]);
