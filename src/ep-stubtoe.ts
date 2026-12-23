// Why stubbing your toe hurts so much
import data from "./words-stubtoe.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffd6cc" }, { home: ["grey_home", T], nerve: ["twitch_inside"], brain: ["babymem_brain"], lab: LAB, road: ["carsick_road"], swear: ["shower_desk"] }, [
  [["", c => c.room("road").mid().who("YOU", 0, "content", { m: "walk" })], ["tiny", c => c.room("home").ins().big("bigtoe", { t: "", x: -0.35, s: 0.6 }).big("tableleg", { x: 0.4, s: 0.7 })], ["see", c => c.room("home").close().who("YOU", 0, "terror", { m: "shake" }).hit("whole", 1).alarm()]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("hurt", "bigtoe", "r", "hurt", 1.2)]],
  [["", c => c.room("nerve").ins().big("bigtoe", { m: "still" }).stream("spark", { a: [-0.4, 1.0], b: [0.3, 1.9], s: 0.2, n: 8, w: 0.6, z: 1.8 })]],
  [["", c => c.room("lab").close().who("YOU", 0, "awe").pop("ground", "foot")], ["balance", c => c.room("home").mid().who("YOU", 0, "nervous", { arm: "up", m: "shake" }).pop("balance", "tick")]],
  [["", c => c.room("lab").ins().big("bigtoe", {}).pop("padding", "pillow").pop("no", "cross", "l")], ["bone", c => c.room("lab").ins().big("bone", {}).hit("bone", 0.6)]],
  [["", c => c.room("road").mid().who("YOU", 0, "determined", { m: "walk" }).pop("speed", "spark")], ["foot", c => c.room("road").ins().big("foot", { x: -0.8, to: [0.5, 1.25], from: "no" }).hit("faster", 0.5)]],
  [["", c => c.room("home").ins().big("tableleg", { x: 0.35, s: 0.75, from: "no" }).big("bigtoe", { t: "hurt", x: -0.3, s: 0.65, m: "shake" }).hit("force", 0.9).pop("spot", "bang", "t")]],
  [["", c => c.room("nerve").ins().big("nerve", {}).pop("two", "tag", "t", "2 PAINS", 1.1)], ["first", c => c.room("nerve").ins().big("spark", { from: "l", m: "shake" }).hit("sharp", 0.8)]],
  [["", c => c.room("nerve").ins().big("snail", {}).pop("slow", "clock")], ["throbs", c => c.room("home").ins().big("bigtoe", { t: "hurt", m: "pulse" }).hit("throbs", 0.6)]],
  [["", c => c.room("home").close().who("YOU", 0, "deadpan")], ["know", c => c.room("home").close().who("YOU", 0, "terror", { m: "shake" }).pop("coming", "bang")]],
  [["", c => c.room("home").ins().big("bigtoe", { t: "hurt" }).big("hand", { x: 0.35, y: 1.6, s: 0.5, z: 1.8, from: "r" }).pop("help", "tick", "l")], ["gives", c => c.room("nerve").ins().big("nerve", {}).pop("talk", "bubble", "r", "OH, HI", 1.1)]],
  [["", c => c.room("swear").close().who("YOU", 0, "yell", { m: "shake" }).pop("swearing", "bubble", "r", "#@$%!", 1.4)], ["tests", c => c.room("lab").mid().who("SCI", -0.8, "smile", { arm: "reach" }).who("P5", 0.6, "yell", { arm: "fist" }).pop("more", "medal", "t", "TOUGH")]],
  [["", c => c.room("home").close().who("YOU", 0, "smug", { arm: "fold" }).pop("medicine", "tag", "r", "RX: #@$%", 1.4)]],
]);
