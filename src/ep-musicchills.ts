// Why music gives you goosebumps
import data from "./words-musicchills.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#e4d4f8" }, { concert: ["ring_concert"], skin: ["sweat_skin"], brain: ["babymem_brain"], lab: LAB, snow: ["lips_snow"], home: ["laugh_room"] }, [
  [["", c => c.room("home").close().who("YOU", 0, "relief").pop("song", "phones")], ["arm", c => c.room("skin").ins().big("hairarm", {}).hit("up", 0.6)]],
  [["", c => c.room("skin").ins().big("hairarm", { from: "no", m: "shake" }).pop("goosebumps", "q")]],
  [["", c => c.room("snow").mid().who("YOU", 0, "overwhelmed", { m: "shake" }).pop("cold", "flake")], ["scared", c => c.room("home").ins().big("monster", {})], ["neither", c => c.room("home").ins().big("record", { m: "spin" }).pop("neither", "q")]],
  [["", c => c.room("brain").ins().big("brain", {}).pop("next", "q")], ["song", c => c.room("brain").ins().big("brain", { from: "no" }).pop("song", "phones")]],
  [["", c => c.room("concert").ins().big("speaker5", { m: "shake" }).hit("drops", 1)], ["voice", c => c.room("concert").ins().big("mic", {}).pop("up", "arrowup")], ["quiet", c => c.room("concert").ins().big("mouthshut", {})]],
  [["", c => c.room("home").ins().big("box", { t: "?" }).pop("surprise", "star")], ["treat", c => c.room("brain").ins().big("dopa", {}).hit("treat", 0.5)]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("dopamine", "dopa", "r", "", 1.3)], ["food", c => c.room("lab").ins().big("pizza", {}).pop("food", "dopa")]],
  [["", c => c.room("concert").close().who("YOU", 0, "awe").pop("before", "clock")], ["because", c => c.room("concert").mid().crowd(["P0", "P1", "P2", "P3", "P4"], ["joy", "delighted"], "jump", "up", 0.8).pop("coming", "bang")]],
  [["", c => c.room("brain").ins().big("smokealarm", { m: "shake" }).alarm().pop("fear", "monster")]],
  [["", c => c.room("skin").ins().big("hairarm", {})], ["smiling", c => c.room("concert").close().who("YOU", 0, "biggrin").pop("smiling", "heart")]],
  [["", c => c.room("home").close().who("P5", 0, "deadpan").pop("everyone", "cross")], ["half", c => c.room("lab").mid().crowd(["P0", "P1", "P2", "P3"], ["joy", "deadpan"], undefined, undefined, 1.0).pop("half", "tag", "t", "ABOUT HALF", 1.3)]],
  [["", c => c.room("brain").ins().big("bigear", { x: -0.28, s: 0.5 }).big("heart", { x: 0.28, s: 0.5 }).pop("stronger", "spark", "t")]],
  [["", c => c.room("concert").mid().who("YOU", 0, "joy", { arm: "up", m: "jump" }).pop("congratulations", "medal", "t", "WIN")]],
  [["", c => c.room("concert").ins().big("speaker5", { m: "pulse" }).pop("speakers", "brain")]],
]);
