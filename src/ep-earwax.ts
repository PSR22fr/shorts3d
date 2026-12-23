// What earwax is really for
import data from "./words-earwax.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe6a8" }, { home: ["grey_home", T], ear: ["sweat_skin"], lab: LAB, doc: ["coldhands_doc"], gym: ["sweat_gym"] }, [
  [["", c => c.close().who("YOU", 0, "disgust").pop("gross", "wax")], ["trouble", c => c.ins().big("bigear", { m: "shake" }).alarm().hit("trouble", 0.6)]],
  [["", c => c.room("ear").ins().big("wax", {}).pop("dirt", "cross")], ["makes", c => c.room("ear").ins().big("bigear", { t: "wax" }).pop("purpose", "tick")]],
  [["", c => c.room("ear").ins().big("oil", { x: -0.27, s: 0.5 }).big("drop", { x: 0.27, s: 0.5 })], ["skin", c => c.room("ear").ins().big("wax", {}).pop("skin", "tag", "t", "OLD SKIN", 1)]],
  [["", c => c.room("ear").ins().big("wax", { t: "evil" })], ["dust", c => c.room("ear").ins().big("wax", { t: "evil", from: "no" }).stream("microbe", { a: [1.0, 1.9], b: [0.2, 1.3], s: 0.25, n: 4, z: 1.8, t: "#5cc46a,shock" }).pop("bugs", "fly", "l").pop("stuck", "lock")]],
  [["", c => c.room("ear").ins().big("bigear", { t: "wax" }).pop("dry", "cactus").pop("dry", "cross", "l")]],
  [["", c => c.room("lab").close().who("SCI", 0, "delighted", { arm: "up" }).pop("clean", "sponge")]],
  [["", c => c.room("ear").ins().big("snail", {}).pop("slowly", "clock")], ["moving", c => c.room("ear").ins().big("walkway", { m: "still" }).big("wax", { x: -0.5, y: 1.55, s: 0.32, z: 1.8, to: [0.5, 1.55], from: "no" })]],
  [["", c => c.close().who("YOU", 0, "chew")], ["jaw", c => c.room("ear").ins().big("wax", { t: "shock", to: [0.5, 1.2], from: "no" }).pop("out", "dooropen", "l")]],
  [["", c => c.room("lab").ins().big("swab", { m: "tilt" }).pop("swabs", "q")], ["push", c => c.room("ear").ins().big("plow", { x: 0.7, to: [-0.15, 1.2], from: "no", m: "shake" }).hit("deeper", 0.6)]],
  [["", c => c.room("ear").ins().big("wax", { t: "evil", s: 1.05, m: "pulse" }).pop("plug", "tag", "t", "PLUG", 1)], ["doctors", c => c.room("doc").close().who("SCI", 0, "stern", { arm: "point" }).pop("don't", "swab").pop("inside", "cross", "l")]],
  [["", c => c.room("lab").ins().big("dna", {}).pop("gene", "tag", "t", "1 GENE", 1)], ["wet", c => c.room("lab").ins().big("wax", { x: -0.27, s: 0.55 }).big("wax", { t: "dry", x: 0.27, s: 0.55 })]],
  [["", c => c.room("gym").mid().who("YOU", -0.3, "biggrin", { arm: "up" }).stream("stinky", { a: [0.2, 1.7], b: [1.2, 2.5], s: 0.3, n: 4 }).pop("smell", "dna", "l")]],
  [["", c => c.close().who("YOU", 0, "content").pop("alone", "bigear", "r", "wax", 1.2)], ["before", c => c.ins().big("baby", {}).pop("born", "bigear", "r", "wax")]],
]);
