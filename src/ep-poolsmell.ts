// What that swimming pool smell really is
import data from "./words-poolsmell.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d8f0fa", day: "#cfeef8" }, { pool: ["shiver_pool"], lab: LAB, water: ["shower_head"], bath: ["shower_bath"], wc: ["grey_bath"] }, [
  [["", c => c.mid().who("YOU", -0.3, "content", { arm: "up" }).stream("steam", { a: [-1.2, 0.9], b: [1.0, 2.0], s: 0.4 }).pop("strong", "nose")], ["doesn't", c => c.ins().big("poolsign", { t: "CLEAN", m: "still" }).pop("doesn't", "cross")]],
  [["", c => c.close().who("YOU", 0, "terror", { m: "shake" }).pop("peed", "peedrop", "r", "evil", 1.6).hit("peed", 1)]],
  [["", c => c.ins().big("poolsign", { m: "still" }).pop("clean", "star")], ["barely", c => c.close().who("YOU", 0, "relief").pop("smells", "nose").pop("all", "tick", "l")]],
  [["", c => c.room("water").low().big("chlorine", { y: 1.4, s: 1.3 }).pop("chlorine", "medal")], ["kills", c => c.room("water").ins().big("chlorine", { t: "angry", x: -0.25, s: 0.6, m: "shake" }).stream("microbe", { a: [0.1, 1.3], b: [0.8, 1.6], s: 0.28, n: 3, t: "#5cc46a,shock", spin: true }).hit("kills", 0.6)]],
  [["", c => c.room("water").ins().big("chlorine", { x: -0.5, s: 0.55, to: [-0.22, 1.25], from: "no" }).big("peedrop", { x: 0.5, s: 0.55, to: [0.22, 1.25], from: "no" })], ["stuck", c => c.room("water").ins().big("chloramine", { m: "shake" }).hit("stuck", 0.6).pop("new", "bang")]],
  [["", c => c.room("lab").mid().who("SCI", -0.7, "disgust", { arm: "point" }).big("chloramine", { x: 0.5, s: 1.2, y: 1.4 }).pop("chloramines", "tag", "t", "CHLORAMINES", 0.95)], ["smell", c => c.room("lab").ins().big("nose", { m: "shake" }).stream("chloramine", { a: [-0.6, 0.7], b: [0, 1.0], s: 0.22 })]],
  [["", c => c.ins().big("redeye", { m: "shake" }).pop("red", "chloramine", "r", "", 1.2)]],
  [["", c => c.close().who("YOU", 0, "disgust").stream("gas", { a: [-0.9, 0.9], b: [0.9, 2.0], s: 0.35, n: 6 })], ["gross", c => c.room("water").ins().stream("peedrop", { a: [-0.7, 1.4], b: [0.7, 1.2], s: 0.3, n: 7, w: 0.6, t: "smile" }).pop("water", "bang")]],
  [["", c => c.close().who("YOU", 0, "nervous").pop("pee", "peedrop", "r", "evil").pop("much", "q", "l")], ["scientists", c => c.mid().who("SCI", -0.6, "shock", { arm: "point" }).who("B", 0.5, "disgust")], ["seventy", c => c.room("lab").ins().big("peedrop", { t: "evil", m: "pulse" }).pop("liters", "tag", "t", "75 LITERS", 1.1).hit("liters", 0.6)]],
  [["", c => c.room("bath").ins().big("bathtub", { m: "tilt" }).stream("peedrop", { a: [0, 2.2], b: [0, 1.4], s: 0.22, w: 0.4, t: "smile" })]],
  [["", c => c.room("water").ins().big("chloramine", { s: 0.75 }).pop("busy", "lock")], ["it's", c => c.room("water").ins().stream("microbe", { a: [-0.7, 1.0], b: [0.7, 1.6], s: 0.38, n: 6, w: 0.5, t: "#5cc46a,evil" }).pop("germs", "bang")]],
  [["", c => c.room("bath").close().who("YOU", 0, "idea").pop("easy", "tick")], ["shower", c => c.room("bath").close().who("YOU", 0, "whistle", { arm: "up" }).stream("drop", { a: [0, 2.5], b: [0, 0.9], s: 0.14, w: 0.5, n: 9, sp: 0.05 }).pop("shower", "clock", "r", "1 MIN", 1.2)], ["actual", c => c.room("wc").ins().big("toilet", { m: "still" }).pop("toilet", "star")]],
  [["", c => c.close().who("YOU", 0, "suspicious").pop("clean", "nose")], ["keep", c => c.mid().crowd(["GRN", "RED", "P1", "P2"], ["joy", "smug"], "jump", undefined, 0.4).who("YOU", 0, "nervous_ring").stream("peedrop", { a: [-1.4, 0.6], b: [1.4, 0.7], s: 0.35, n: 4, t: "smile" })]],
]);
