// Why you want to squish cute things
import data from "./words-cuteaggression.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffdce8" }, { home: ["laugh_room"], lab: LAB, brain: ["babymem_brain"], park: ["parkbg"] }, [
  [["", c => c.ins().big("puppy", { m: "bob" }).pop("puppy", "heart")], ["squish", c => c.close().who("YOU", 0, "slygrin", { m: "shake", arm: "chest" }).hit("squish", 0.7)], ["wrong", c => c.close().who("YOU", 0, "shock").pop("wrong", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile").pop("nothing", "tick")], ["cute", c => c.room("lab").close().who("SCI", 0, "smug", { arm: "point" }).pop("cute", "tag", "t", "CUTE AGGRESSION", 1.4)]],
  [["", c => c.room("lab").ins().big("bubblewrap", {})], ["pictures", c => c.room("lab").mid().who("SCI", -0.7, "smile", { arm: "reach" }).big("puppy", { x: 0.55, y: 1.3, s: 1 })]],
  [["", c => c.room("lab").ins().big("puppy", { t: "tongue", m: "pulse" })], ["bubbles", c => c.room("lab").ins().big("bubblewrap", { m: "shake" }).hit("bubbles", 0.6).hit("popped", 0.8).pop("popped", "bang")]],
  [["", c => c.room("lab").close().who("P5", 0, "awkward", { arm: "up" }).pop("hurt", "cross")], ["going", c => c.room("lab").close().who("SCI", 0, "thinking").pop("on", "q")]],
  [["", c => c.room("brain").ins().big("puppy", { s: 0.6 }).pop("two", "spark").pop("brain", "spark", "l")]],
  [["", c => c.room("brain").ins().big("heart", {}).pop("feelings", "tag", "t", "FEELINGS", 1.1)], ["wanting", c => c.room("brain").ins().big("dopa", {}).pop("wanting", "hand")]],
  [["", c => c.room("brain").ins().big("brain", { m: "shake" }).alarm().pop("stuck", "lock")]],
  [["", c => c.room("brain").ins().big("heart", { x: -0.26, s: 0.5 }).big("monster", { x: 0.26, s: 0.5 }).pop("balance", "tick", "t")]],
  [["", c => c.close().who("YOU", 0, "joy").stream("drop", { a: [0, 1.6], b: [0, 0.9], s: 0.12, n: 4, w: 0.4 }).pop("happy", "heart")], ["laughing", c => c.close().who("P5", 0, "laugh").pop("nervous", "bang")]],
  [["", c => c.ins().big("baby", {}).pop("useful", "tick")], ["melt", c => c.ins().big("puddle", {}).pop("floor", "heart")]],
  [["", c => c.mid().who("YOU", -0.4, "determined", { arm: "hips" }).big("baby", { x: 0.6, y: 0.9, s: 0.9 }).pop("charge", "medal", "t", "BOSS")]],
  [["", c => c.ins().big("baby", { m: "pulse" }).pop("feet", "foot").pop("eat", "sandwich", "l")]],
  [["", c => c.close().who("YOU", 0, "sheepish", { arm: "up" }).pop("don't", "cross")]],
]);
