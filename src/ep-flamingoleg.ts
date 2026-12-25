// Why flamingos stand on one leg
import data from "./words-flamingoleg.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd8e0" }, { lake: ["lake"], lab: LAB, zoo: ["zoo"], night: ["nightyard"] }, [
  [["", c => c.room("night").ins().big("flamingo1", { t: "one", m: "still" })], ["try", c => c.room("lake").mid().who("YOU", 0, "nervous", { arm: "up", m: "shake" }).pop("ten", "clock")]],
  [["", c => c.room("lake").ins().big("flamingo1", { t: "one", m: "tilt" }).pop("fall", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "awkward").pop("creepy", "bang")], ["dead", c => c.room("lab").ins().big("flamingo1", { t: "one", m: "still" }).pop("dead", "tag", "t", "DEAD", 1).alarm()]],
  [["", c => c.room("lab").ins().big("flamingo1", { t: "one", from: "no", m: "still" }).pop("stand", "tick").hit("leg", 0.4)]],
  [["", c => c.room("lab").ins().big("steak", { t: "sleep" }).pop("muscles", "cross")], ["brain", c => c.room("lab").ins().big("brain", {}).pop("brain", "cross")], ["just", c => c.room("lab").ins().big("flamingo1", { t: "one", m: "still" }).pop("up", "lock")]],
  [["", c => c.room("lab").ins().big("flamfoots7", { s: 0.85 }).pop("foot", "arrowdown")], ["straight", c => c.room("lab").ins().big("flamingo1", { t: "one", m: "still", from: "no" }).pop("straight", "tick")]],
  [["", c => c.room("lab").ins().big("flamingo1", { m: "still" })], ["falls", c => c.room("lab").ins().big("flamingo1", { rz: -1.4 * c.e, y: 1.05, m: "still", from: "no" }).hit("falls", 0.9)]],
  [["", c => c.room("lake").ins().big("flamingo1", { t: "one" }).pop("easy", "pillow")]],
  [["", c => c.room("night").ins().big("flamingo1", { t: "one", m: "still", from: "no" }).pop("asleep", "moon")], ["awake", c => c.room("lake").ins().big("flamingo1", { m: "tilt" }).pop("awake", "sun")]],
  [["", c => c.room("lab").ins().big("flamlabs7", { t: c.after("ankle") ? "ankle" : "", m: "still", s: 0.97 })], ["up", c => c.room("lab").ins().big("flamlabs7", { t: "knee", m: "still", s: 0.97, from: "no" })]],
  [["", c => c.room("lake").ins().big("flamingo1", { t: "one" }).pop("energy", "battery")], ["warm", c => c.room("lake").ins().big("flamingo1", { t: "one", from: "no" }).pop("warm", "fire").pop("water", "drop", "l")]],
  [["", c => c.room("zoo").close().who("YOU", 0, "awe").pop("impressed", "cross")]],
  [["", c => c.room("zoo").mid().big("flamingo1", { t: "one", x: 0, y: 1.3, s: 1.7, m: "still" }).pop("parked", "sign", "r", "PARKING", 1.2)]],
]);
