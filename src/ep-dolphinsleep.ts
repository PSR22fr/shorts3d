// How dolphins sleep without drowning
import data from "./words-dolphinsleep.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#cfe4fa", day: "#bcd8f4" }, { sea: ["sea"], lab: LAB, sky: ["floaters_sky"], bed: ["bedside"], brain: ["babymem_brain"] }, [
  [["", c => c.ins().big("dolphinr7", {})], ["asleep", c => c.ins().big("dolphinr7", { t: "sleep", y: 1.7, to: [0, 1.15], from: "no" }).pop("drown", "bang").alarm()]],
  [["", c => c.room("bed").close().who("YOU", 0, "content").pop("breathe", "breath")], ["dolphin", c => c.ins().big("dolphinr7", {}).pop("breath", "bigbutton").hit("every", 0.4)]],
  [["", c => c.room("lab").close().who("YOU", 0, "puzzled").pop("sleep", "q")], ["half", c => c.room("brain").ins().big("halfbrain", {}).hit("half", 0.6)]],
  [["", c => c.room("brain").ins().big("halfbrain", { from: "no", m: "still" }).pop("sleep", "moon", "l").pop("up", "alarmclock")]],
  [["", c => c.ins().big("dolphinr7", { t: "half", x: -0.6, to: [0.3, 1.5], from: "no" }).pop("air", "foam", "l")]],
  [["", c => c.ins().big("eye", {}).pop("open", "tick")], ["friends", c => c.mid().big("dolphinr7", { x: -0.6, y: 1.8, s: 1.0 }).big("dolphinr7", { x: 0.7, y: 1.1, s: 1.0, t: "half" })], ["sharks", c => c.ins().big("shark5", { from: "r" }).hit("sharks", 0.7)]],
  [["", c => c.room("brain").ins().big("halfbrain", { m: "tilt" }).pop("switch", "spin5", "t")]],
  [["", c => c.ins().big("dolphinr7", {}).pop("time", "clock")]],
  [["", c => c.room("lab").mid().who("SCI", -0.8, "awe", { arm: "reach" }).big("dolphinr7", { x: 0.5, y: 1.4, s: 1.2 })], ["fifteen", c => c.room("lab").ins().big("medal", { t: "15 DAYS" })]],
  [["", c => c.mid().big("dolphinr7", { x: -0.8, y: 1.9, s: 1.3, to: [0.1, 1.8], from: "no" }).big("dolphinr7", { x: -0.9, y: 0.9, s: 0.7, to: [0.2, 0.9], from: "no" }).pop("month", "clock", "t")]],
  [["", c => c.room("sky").ins().big("bird", { t: "" }).pop("half", "moon")]],
  [["", c => c.room("bed").close().who("YOU", 0, "suspicious").pop("night", "moon")], ["lighter", c => c.room("brain").ins().big("halfbrain", {}).pop("lighter", "feather", "t")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "deadpan", { m: "lie" })], ["part", c => c.ins().big("dolphinr7", { t: "half" }).pop("dolphin", "heart")]],
]);
