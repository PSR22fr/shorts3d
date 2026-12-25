// Why the moon looks huge
import data from "./words-moonbig.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#b8bcd8", day: "#c0c8ec" }, { night: ["nightyard"], space: ["space5"], lab: LAB, brain: ["babymem_brain"], sea: ["seaside"] }, [
  [["", c => c.room("night").ins().big("moon5", { s: 1.15 }).hit("huge", 0.6)], ["shrinks", c => c.room("night").ins().big("moon5", { s: 1 - 0.6 * c.e, y: 1.25, to: [0, 1.6], from: "no" })], ["somebody", c => c.room("night").close().who("YOU", 0, "confused").pop("air", "helballoon")]],
  [["", c => c.room("space").ins().big("moon5", {}).pop("same", "tick")]],
  [["", c => c.room("night").mid().who("YOU", 0, "determined", { arm: "point" }).pop("cover", "moon5")], ["finger", c => c.room("night").ins().big("pinky", { m: "still" }).pop("later", "clock")]],
  [["", c => c.room("night").ins().big("pinky", { m: "still", from: "no" }).pop("same", "tick")], ["brain", c => c.room("brain").ins().big("brain", {}).pop("lying", "liar5")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("moon", "tag", "t", "THE MOON ILLUSION", 1.4)], ["arguing", c => c.room("lab").mid().who("SCI", -0.7, "yell", { arm: "point" }).who("W", 0.7, "furious", { arm: "fist" }).pop("two", "tag", "t", "2,000 YEARS", 1.3)]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking", { arm: "shrug" }).pop("guess", "bulb")]],
  [["", c => c.room("night").ins().big("moon5", {}).pop("low", "arrowdown")], ["trees", c => c.room("night").ins().big("tree5", { t: "#5cb84a" })], ["houses", c => c.room("night").ins().big("house5", {})], ["hills", c => c.room("night").ins().big("mountain", {})]],
  [["", c => c.room("brain").ins().big("mountain", { y: 1.05, z: 1.7 }).big("moon5", { y: 1.8, x: 0.25, s: 0.6, z: 1.4 })], ["huge", c => c.room("brain").ins().big("moon5", { s: 0.6 + 0.6 * c.e, from: "no" }).hit("huge", 0.7)]],
  [["", c => c.room("space").ins().big("moon5", { s: 0.35 }).pop("nothing", "q")]],
  [["", c => c.room("night").ins().big("camera5", {}).pop("picture", "moon5")], ["tiny", c => c.room("night").ins().big("tinyphoto", {}).hit("tiny", 0.4)]],
  [["", c => c.after("look") ? c.room("night").ins().big("bendkids7", { y: 1.3, s: 1, m: "still", from: "no" }).pop("upside", "spin5") : c.room("night").mid().who("YOU", 0, "sheepish", {})], ["shrinks", c => c.room("night").ins().big("moon5", { rz: Math.PI, m: "still", s: 1 - 0.5 * c.e, from: "no" })]],
  [["", c => c.room("night").mid().who("YOU", -0.6, "awkward").who("P1", 0.8, "suspicious").pop("weird", "q")]],
  [["", c => c.room("space").ins().big("moon5", { t: "evil" }).pop("weirder", "ufo")]],
]);
