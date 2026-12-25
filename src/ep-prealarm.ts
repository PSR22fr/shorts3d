// Why you wake up right before your alarm
import data from "./words-prealarm.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#c8b8e8" }, { bed: ["bedside"], brain: ["babymem_brain"], morn: ["ring_room"], lab: LAB, sleeplab: ["jerk_dorm", [2.8, 0.45, 1, "#7cc9f7", 0, 0.22, 0]], body: ["blush_inside"] }, [
  [["", c => c.ins().big("alarmclock", { t: "7:00" })], ["open", c => c.close().who("YOU", 0, "shock", { m: "sit" })], ["six", c => c.ins().big("alarmclock", { t: "6:59", m: "shake" }).hit("nine", 0.8).pop("nine", "bang")]],
  [["", c => c.close().who("YOU", 0, "confused", { arm: "shrug" }).pop("know", "q")]],
  [["", c => c.room("brain").ins().big("brainclock", { m: "pulse" })], ["twenty", c => c.room("brain").ins().big("brainclock", { from: "no", s: 0.6 }).stream("neuron", { a: [0, 0.8], b: [0, 2.0], s: 0.25, w: 0.55, n: 7 }).pop("thousand", "tag", "t", "20,000", 1)]],
  [["", c => c.room("morn").close().who("YOU", -0.3, "content", { arm: "up" }).big("sun", { x: 0.6, y: 1.8, s: 0.7, from: "b" })], ["time", c => c.room("brain").ins().big("brainclock", {}).pop("time", "sun")]],
  [["", c => c.room("morn").ins().stream("alarmclock", { a: [-0.8, 1.3], b: [0.8, 1.3], s: 0.45, n: 3, w: 0.05, t: "7:00", sp: 0.02 })], ["clock", c => c.room("brain").ins().big("brainclock", {}).pop("pattern", "tick")]],
  [["", c => c.close().who("YOU", 0, "sleepy", { m: "sit" }).pop("warming", "fire")], ["temperature", c => c.room("body").ins().big("thermo", { m: "shake" }).pop("climbs", "sun")], ["hormones", c => c.room("body").ins().stream("lightning", { a: [0, 0.7], b: [0, 2.1], s: 0.25, w: 0.5, n: 7 }).pop("hormones", "tag", "t", "WAKE UP", 1)]],
  [["", c => c.room("sleeplab").mid().who("SCI", 0.9, "smile", { arm: "point" }).who("A", -0.8, "sleepy", { m: "sit" }).who("C", 0, "sleepy", { m: "sit" })], ["woken", c => c.room("sleeplab").ins().big("alarmclock", { t: "6:00" })]],
  [["", c => c.room("sleeplab").ins().big("alarmclock", { t: c.after("five") ? "5:00" : "6:00", m: c.after("five") ? "shake" : "still" })], ["hormones", c => c.room("lab").ins().big("rising", { m: "still" }).pop("climbing", "bang", "l")], ["themselves", c => c.room("sleeplab").close().who("A", 0, "sleepy", { m: "sit" }).pop("themselves", "star")]],
  [["", c => c.room("sleeplab").close().who("C", 0, "shock", { m: "shake" }).pop("surprise", "bell").hit("surprise", 0.6)], ["early", c => c.room("lab").ins().big("rising", { t: "flat", m: "still" }).pop("all", "cross", "l")]],
  [["", c => c.room("brain").ins().big("brain", {}).big("clock", { y: 1.2, s: 0.4, z: 1.8 })], ["asleep", c => c.close().who("YOU", 0, "sleepy", { m: "sit" }).pop("asleep", "brainclock", "r", "", 1.3)]],
  [["", c => c.room("morn").close().who("YOU", 0, "sheepish")], ["forget", c => c.room("morn").close().who("YOU", 0, "terror", { m: "shake" }).pop("mornings", "alarmclock", "r", "9:40", 1.4).pop("didn't", "cross", "l")]],
  [["", c => c.close().who("YOU", 0, "smile").pop("often", "star")], ["bedtime", c => c.ins().big("alarmclock", { t: "10 PM" }).pop("weekends", "tick")]],
  [["", c => c.room("morn").ins().big("alarmclock", { t: "7:00" }).pop("job", "q")], ["being", c => c.room("morn").close().who("YOU", -0.4, "smug", { arm: "fold" }).big("alarmclock", { x: 0.55, t: "LATE", s: 0.9, m: "shake" }).hit("late", 0.5)]],
]);
