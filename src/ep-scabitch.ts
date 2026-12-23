// Why healing cuts itch
import data from "./words-scabitch.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffdccc" }, { home: ["itch_yard"], skin: ["sweat_skin"], lab: LAB, room: ["laugh_room"] }, [
  [["", c => c.ins().big("knee", { t: "smile" })], ["itch", c => c.close().who("YOU", 0, "determined", { m: "shake" }).pop("itch", "knee", "r", "evil", 1.2).hit("crazy", 0.5)]],
  [["", c => c.room("room").low().spot().big("knee", { t: "evil", s: 1.2, y: 1.3 }).pop("ruin", "bang")]],
  [["", c => c.ins().big("knee", { t: "raw", m: "shake" }).alarm()], ["repair", c => c.room("skin").mid().who("FIRE", -0.7, "determined", { arm: "hips" }).who("GRN", 0.7, "determined", { arm: "hips" }).pop("crew", "tag", "t", "REPAIR CREW", 1.3)]],
  [["", c => c.room("skin").ins().stream("microbe", { a: [-0.3, 1.2], b: [1.3, 1.8], s: 0.32, n: 5, t: "#5cc46a,shock", spin: true })], ["build", c => c.room("skin").ins().big("brickwall", {}).pop("skin", "tick")]],
  [["", c => c.room("skin").close().who("FIRE", 0, "yell", { arm: "up" }).pop("help", "phone", "r", "HELP", 1.2)], ["histamine", c => c.room("skin").ins().stream("acid", { a: [-0.6, 1.0], b: [0.6, 1.8], s: 0.35, n: 5, t: "#ff8fc7" }).pop("histamine", "tag", "t", "HISTAMINE", 1.1)]],
  [["", c => c.ins().big("mosquito", { m: "shake" }).pop("itch", "bang")]],
  [["", c => c.room("skin").ins().big("nerve", {}).pop("difference", "q")], ["yell", c => c.room("skin").ins().big("nerve", { from: "no", m: "shake" }).pop("scratch", "bubble", "t", "SCRATCH!", 1.2).hit("scratch", 0.7)]],
  [["", c => c.room("skin").ins().stream("cell5", { a: [-1.1, 1.3], b: [-0.2, 1.3], s: 0.4, n: 4 }).stream("cell5", { a: [1.1, 1.3], b: [0.2, 1.3], s: 0.4, n: 4 })], ["tug", c => c.room("skin").ins().big("nerve", { from: "no", m: "shake" }).pop("tug", "bang")]],
  [["", c => c.ins().big("knee", { t: "evil", m: "pulse" }).pop("dry", "cactus")], ["worse", c => c.close().who("YOU", 0, "determined", { m: "shake" }).pop("worse", "bang")]],
  [["", c => c.ins().big("knee", { t: "shock" }).big("hand", { x: 0.45, y: 1.6, s: 0.5, z: 1.8, from: "r" })], ["rip", c => c.ins().big("knee", { t: "raw", from: "no", m: "shake" }).hit("rip", 0.9)], ["crew", c => c.room("skin").mid().who("FIRE", -0.7, "furious", { arm: "hips" }).who("GRN", 0.7, "gloom").pop("over", "clock", "t")]],
  [["", c => c.close().who("YOU", 0, "sad").pop("scar", "tag", "r", "SCAR", 1.2)]],
  [["", c => c.ins().big("knee", { t: "patch" }).pop("moist", "drop")], ["press", c => c.close().who("YOU", 0, "relief").pop("press", "hand").pop("cool", "flake", "l")]],
  [["", c => c.close().who("YOU", 0, "aha").pop("working", "tick")], ["let", c => c.room("skin").mid().who("CHEF", 0, "smug", { arm: "fold" }).pop("cook", "fire", "r", "", 1.3)]],
]);
