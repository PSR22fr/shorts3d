// Why you see faces in everything
import data from "./words-faces.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#f4e4c4" }, { home: ["laugh_room"], street: ["coldhands_street"], brain: ["babymem_brain"], wild: ["jungle"], kitchen: ["breath_kitchen", T], lab: LAB }, [
  [["", c => c.ins().big("plug5", { m: "shake" }).pop("scared", "bang")], ["car", c => c.room("street").ins().big("angrycar", { m: "shake" }).hit("angry", 0.6)], ["why", c => c.close().who("YOU", 0, "confused").pop("faces", "face")]],
  [["", c => c.ins().big("plug5", { from: "no" }).pop("no", "cross")], ["brain", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("help", "face")]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("pareidolia", "tag", "t", "PAREIDOLIA", 1.4)]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("faces", "medal", "r", "FACES")], ["excited", c => c.room("brain").mid().who("P5", 0, "joy", { m: "jump", arm: "up" }).pop("job", "face", "t")]],
  [["", c => c.room("lab").ins().big("twodots", { m: "still" }).pop("line", "tick")], ["person", c => c.room("lab").ins().big("twodots", { from: "no", m: "pulse" }).pop("person", "bubble", "t", "A PERSON!", 1.3).hit("person", 0.5)]],
  [["", c => c.room("lab").ins().big("clock", {}).pop("fast", "spark")]],
  [["", c => c.room("lab").close().who("YOU", 0, "thinking").pop("why", "q")], ["mistakes", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("equal", "cross")]],
  [["", c => c.room("wild").ins().big("bushface", {})], ["nothing", c => c.room("wild").close().who("YOU", 0, "sheepish").pop("silly", "bush5")]],
  [["", c => c.room("wild").ins().big("bushface", { from: "no", m: "shake" }).pop("miss", "cross")], ["lunch", c => c.room("wild").ins().big("lion", {}).hit("lunch", 0.9)]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("wrong", "tag", "t", "WRONG x1000", 1.4).pop("one", "tick")]],
  [["", c => c.room("wild").ins().big("monkey5", {}).pop("stare", "plug5")]],
  [["", c => c.room("home").ins().big("baby", {}).pop("face", "face")]],
  [["", c => c.room("kitchen").ins().big("toaster", {}).pop("isn't", "cross")]],
  [["", c => c.room("kitchen").mid().who("YOU", -0.5, "biggrin").big("toaster", { x: 0.55, y: 1.1, s: 1.1 }).pop("smile", "heart", "t")]],
]);
