// What sleep paralysis really is
import data from "./words-sleepparalysis.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ccc8e4", day: "#bcc4e8" }, { bed: ["bedside"], hall: ["darkhall"], brain: ["babymem_brain"], lab: LAB, dream: ["dream"] }, [
  [["", c => c.room("bed").mid().who("YOU", 0, "shock", { m: "lie" }).pop("can't", "lock", "t")], ["somebody", c => c.room("hall").low().spot().big("shadowman", { s: 1.3, y: 1.4 }).hit("standing", 0.6).alarm()]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "up" }).pop("panic", "cross")], ["called", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("paralysis", "tag", "t", "SLEEP PARALYSIS", 1.4)]],
  [["", c => c.room("dream").ins().big("brain", {})], ["switches", c => c.room("brain").ins().big("switch5", { t: "off" }).pop("muscles", "leg5").hit("off", 0.4)]],
  [["", c => c.room("brain").ins().big("switch5", {}).pop("on", "tick")]],
  [["", c => c.room("bed").ins().big("eye", {}).pop("first", "alarmclock")], ["body", c => c.room("bed").ins().big("lock", { m: "shake" }).hit("locked", 0.6)]],
  [["", c => c.room("bed").close().who("YOU", 0, "terror")], ["dream", c => c.room("bed").ins().big("dreamcloud", { m: "pulse" }).pop("leaking", "drop")]],
  [["", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("reason", "q")], ["makes", c => c.room("brain").ins().big("monster", {}).hit("makes", 0.4)]],
  [["", c => c.room("hall").ins().big("shadowman", {})], ["weight", c => c.room("bed").ins().big("weight", { from: "t" }).hit("weight", 0.8)], ["footsteps", c => c.room("hall").ins().stream("foot", { a: [-0.5, 2.0], b: [0.3, 0.9], s: 0.3, n: 4 })]],
  [["", c => c.room("lab").mid().crowd(["P0", "GRN", "P2", "RED", "P4"], ["alarmed", "shock"], undefined, "chest", 0.8)], ["witch", c => c.room("hall").ins().big("witch", {})], ["demon", c => c.room("hall").ins().big("monster", {}).hit("demon", 0.5)]],
  [["", c => c.room("bed").ins().big("clock", {}).pop("minute", "tag", "t", "1-2 MIN", 1.2)]],
  [["", c => c.room("lab").close().who("YOU", 0, "overwhelmed").pop("stressed", "bang")], ["back", c => c.room("bed").mid().who("YOU", 0, "sleepy", { m: "lie" }).pop("back", "arrowup", "t")]],
  [["", c => c.room("bed").close().who("YOU", 0, "relief").pop("breathe", "breath")], ["wiggle", c => c.room("bed").ins().big("bigtoe", { m: "tilt" }).pop("toe", "tick", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("doctor", "phone", "r", "DOCTOR")]],
  [["", c => c.room("bed").ins().big("lamp5", {}).pop("nobody", "cross")], ["just", c => c.room("bed").ins().big("bootpc", { t: "OOPS" }).pop("wrong", "brain")]],
]);
