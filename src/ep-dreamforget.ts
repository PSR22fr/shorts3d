// Why you forget your dreams
import data from "./words-dreamforget.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ddd4f8", day: "#d0d4f4" }, { bed: ["bedside"], dream: ["dream"], brain: ["babymem_brain"], lab: LAB }, [
  [["", c => c.room("dream").mid().who("YOU", 0, "joy", { m: "jump", arm: "up" }).stream("star", { a: [-1.2, 1.0], b: [1.2, 2.4], s: 0.3, n: 6 })], ["gone", c => c.room("bed").close().who("YOU", 0, "shock").puff("gone").pop("gone", "dreamcloud", "r", "POOF", 1.3)]],
  [["", c => c.room("bed").close().who("YOU", 0, "suspicious").pop("stole", "q")], ["your", c => c.room("brain").low().spot().big("brain", { s: 1.1, y: 1.4 }).hit("brain", 0.6)]],
  [["", c => c.room("dream").ins().big("brain", { m: "shake" }).pop("busy", "spark")]],
  [["", c => c.room("lab").ins().big("acid", { t: "#ffb52e", s: 0.9 - 0.4 * c.e, from: "no" }).pop("quiet", "mouthshut")], ["called", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("norepinephrine", "tag", "t", "NOREPINEPHRINE", 1.3)]],
  [["", c => c.room("brain").ins().big("photo", {}).pop("save", "book")]],
  [["", c => c.room("dream").ins().big("filmreel", { m: "spin" })], ["nobody", c => c.room("dream").ins().big("camera5", { t: "off" }).pop("record", "cross")]],
  [["", c => c.room("lab").ins().big("mouse", {}).pop("mice", "moon")], ["cells", c => c.room("brain").ins().big("eraser", { m: "shake" }).pop("erase", "photo").hit("erase", 0.6)]],
  [["", c => c.room("bed").ins().big("bootpc", {}).pop("minutes", "clock")]],
  [["", c => c.room("bed").ins().big("phone", { t: "99+" }).hit("phone", 0.5)], ["dream", c => c.room("dream").ins().big("dreamcloud", { t: "", x: 0, to: [1.8, 1.6], from: "no" }).pop("out", "dooropen", "l")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "relief", { m: "lie" }).pop("move", "lock")], ["play", c => c.room("dream").ins().big("filmreel", { m: "spin", from: "no" }).pop("back", "loop")]],
  [["", c => c.room("bed").ins().big("note5", { t: "FLYING CHEESE" }).pop("sense", "q")]],
  [["", c => c.room("bed").ins().big("alarmclock", { t: "3:00" }).pop("more", "dreamcloud")]],
  [["", c => c.room("bed").close().who("YOU", 0, "bored").pop("boring", "cross")]],
  [["", c => c.room("dream").ins().big("popped", {}).pop("movie", "filmreel")], ["just", c => c.room("bed").close().who("YOU", 0, "sad", { arm: "shrug" }).pop("tape", "filmreel").pop("tape", "cross", "l")]],
]);
