// Why your brain can't feel pain
import data from "./words-brainpain.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffdce0" }, { lab: LAB, doc: ["coldhands_doc"], brain: ["babymem_brain"], home: ["grey_home", T] }, [
  [["", c => c.room("doc").ins().big("scalpel", {}).pop("awake", "eye")], ["won't", c => c.room("doc").close().who("P5", 0, "content").pop("won't", "cross")]],
  [["", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("pain", "bang")], ["can't", c => c.room("brain").ins().big("brain", { from: "no" }).pop("own", "cross")]],
  [["", c => c.room("lab").ins().big("nerve", { m: "shake" }).pop("shout", "bubble", "t", "OUCH!", 1.2)]],
  [["", c => c.room("lab").ins().big("hand", { x: -0.3, s: 0.42 }).big("tooth", { x: 0, y: 1.65, s: 0.4 }).big("stomach", { x: 0.3, s: 0.42 })]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("any", "nerve").pop("aren't", "cross", "l")]],
  [["", c => c.room("doc").mid().who("SCI", -0.6, "smile", { arm: "reach" }).who("P5", 0.6, c.after("wake") ? "awe" : "sleepy", { m: "sit" }).pop("numb", "flake", "t")], ["talk", c => c.room("doc").close().who("P5", 0, "smile").pop("talk", "bubble", "r", "HELLO", 1.2)]],
  [["", c => c.room("doc").close().who("SCI", 0, "stern").pop("need", "bang")]],
  [["", c => c.room("brain").ins().big("brain", {}).big("finger", { x: 0.5, y: 1.7, s: 0.35, z: 1.8, from: "r" })], ["count", c => c.room("doc").close().who("P5", 0, "smile").pop("count", "bubble", "r", "1, 2, 3...", 1.3)], ["stop", c => c.room("doc").close().who("P5", 0, "dazed").pop("talking", "hush5")], ["don't", c => c.room("doc").ins().big("scalpel", {}).pop("don't", "cross").hit("don't", 0.6)]],
  [["", c => c.room("doc").mid().who("P1", -0.2, "biggrin", { m: "sit" }).big("guitar5", { x: 0.5, y: 0.9, s: 0.9 }).pop("guitar", "sound5", "t")]],
  [["", c => c.room("home").close().who("YOU", 0, "pained", { arm: "chest" }).pop("headache", "bang")], ["isn't", c => c.room("brain").ins().big("brain", { t: "" }).pop("hurts", "cross")]],
  [["", c => c.room("brain").ins().big("vessel", {}).pop("vessels", "redcell")], ["wrapping", c => c.room("brain").ins().big("mail", {}).pop("wrapping", "brain")]],
  [["", c => c.room("brain").ins().stream("nerve", { a: [-0.7, 1.0], b: [0.7, 1.7], s: 0.4, n: 5, w: 0.4 })]],
  [["", c => c.room("home").close().who("YOU", 0, "pained").pop("blame", "brain").pop("blame", "cross", "l")]],
  [["", c => c.room("brain").ins().big("mail", {}).pop("messenger", "brain")]],
]);
