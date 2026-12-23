// Why time slows down when you're scared
import data from "./words-slowtime.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d6e4f4" }, { street: ["coldhands_street"], sky: ["parkbg"], lab: LAB, brain: ["babymem_brain"], beach: ["timefly_beach"] }, [
  [["", c => c.room("street").mid().who("YOU", 0, "terror", { m: "shake", arm: "up" }).hit("trip", 0.7)], ["slow", c => c.room("street").ins().big("snail", {}).pop("motion", "clock")]],
  [["", c => c.room("lab").ins().big("clock", {}).pop("slow", "q")], ["dropped", c => c.room("sky").mid().big("tower", { x: -0.7, y: 1.6, s: 2.6, m: "still" }).who("P1", 0.6, "terror", { y: 1.2, arm: "up", m: "shake" }).hit("tower", 0.7)]],
  [["", c => c.room("sky").mid().who("P1", 0, "terror", { y: 1.0, arm: "up", m: "shake" })], ["net", c => c.room("sky").ins().big("net5", {}).hit("net", 0.8)], ["fine", c => c.room("sky").close().who("P1", 0, "dazed").pop("fine", "tick")]],
  [["", c => c.room("lab").ins().big("wristwatch", { t: String(10 + ((c.f * 37) % 89)), m: "still" }).pop("fast", "bang")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("slower", "snail")], ["read", c => c.room("lab").ins().big("wristwatch", { t: "88" }).pop("read", "eye")]],
  [["", c => c.room("lab").ins().big("wristwatch", { t: "??", m: "shake" }).pop("couldn't", "cross").hit("couldn't", 0.6)]],
  [["", c => c.room("lab").close().who("P1", 0, "awe").pop("long", "clock")], ["third", c => c.room("lab").ins().big("clock", {}).pop("third", "tag", "t", "+ 1/3", 1.2)]],
  [["", c => c.room("lab").ins().big("snail", {}).pop("isn't", "cross")], ["remember", c => c.room("brain").ins().big("filmreel", { m: "spin" }).pop("remember", "brain")]],
  [["", c => c.room("brain").ins().big("camera5", { t: "flash", m: "shake" }).pop("everything", "bang")], ["sound", c => c.room("brain").ins().stream("photo", { a: [0, 2.3], b: [0, 0.8], s: 0.35, n: 8, w: 0.8, sp: 0.05 })]],
  [["", c => c.room("brain").ins().stream("photo", { a: [0, 0.9], b: [0, 1.7], s: 0.4, n: 9, w: 0.7 })], ["wow", c => c.room("lab").close().who("YOU", 0, "awe").pop("wow", "bubble", "r", "SO LONG", 1.2)]],
  [["", c => c.room("beach").mid().crowd(["P0", "P2", "P3"], ["joy", "laugh"], "jump", "up", 1.0).pop("summers", "sun", "t")]],
  [["", c => c.room("beach").close().who("YOU", 0, "determined").pop("new", "star")]],
  [["", c => c.room("sky").mid().big("tower", { x: -0.6, y: 1.6, s: 2.6, m: "still" }).who("YOU", 0.6, "nervous").pop("not", "cross")]],
]);
