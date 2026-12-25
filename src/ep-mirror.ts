// Why mirrors flip left and right
import data from "./words-mirror.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#e4e0f4" }, { bath: ["shower_bath"], lab: LAB, brain: ["babymem_brain"] }, [
  [["", c => c.room("bath").ins().big("mirror5", {}).pop("flip", "spin5")], ["upside", c => c.room("bath").ins().big("mirror5", { rz: Math.PI, m: "still", from: "no" }).pop("down", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "slygrin", { arm: "point" }).pop("trick", "bang").pop("either", "cross", "l")]],
  [["", c => c.room("bath").mid().who("YOU", -0.7, "determined").big("mirror5", { x: 0.7, y: 1.4, s: 1.5 })], ["point", c => c.room("bath").mid().who("YOU", -0.7, "smile", { arm: "point" }).who("YOU", 0.7, "smile", { arm: "point" }).pop("same", "tick", "t")]],
  [["", c => c.room("bath").mid().who("YOU", -0.7, "smile", { arm: "up" }).who("YOU", 0.7, "smile", { arm: "up" }).pop("points", "arrowup", "t")]],
  [["", c => c.room("bath").ins().big("finger", {}).pop("mirror", "mirror5")], ["back", c => c.room("bath").ins().big("finger", { rz: Math.PI, m: "still", from: "t" }).hit("back", 0.6)]],
  [["", c => c.room("lab").ins().big("mirror5", { t: "shock" }).pop("front", "tag", "t", "FRONT / BACK", 1.3)]],
  [["", c => c.room("lab").ins().big("face", { m: "pulse" }).pop("through", "bang")], ["rubber", c => c.room("lab").ins().big("glove", {})], ["inside", c => c.room("lab").ins().big("glove", { t: "in" }).hit("inside", 0.5)]],
  [["", c => c.room("lab").close().who("YOU", 0, "puzzled", { arm: "shrug" }).pop("left", "q")]],
  [["", c => c.room("brain").mid().who("YOU", -0.9, "thinking", { m: "walk" }).big("mirror5", { x: 0, y: 1.3, s: 1.2, z: 0.2 })], ["turn", c => c.room("brain").mid().who("YOU", 0, "aha").pop("turn", "spin5")]],
  [["", c => c.room("brain").ins().big("brain", { m: "spin" }).pop("head", "spin5")]],
  [["", c => c.room("bath").ins().big("mirrortext", {}).hit("backwards", 0.4)], ["turned", c => c.room("lab").ins().big("paper", { m: "tilt" }).pop("turned", "spin5")]],
  [["", c => c.room("lab").ins().big("panet7", { t: c.after("hold") ? "ok" : String(Math.min(5, Math.floor(c.k / 7))), m: "still" })], ["reads", c => c.room("lab").ins().big("panet7", { t: "ok" }).pop("fine", "tick")]],
  [["", c => c.room("bath").ins().big("mirror5", {}).pop("honest", "medal", "r", "HONEST")]],
  [["", c => c.room("bath").close().who("YOU", 0, "shock").pop("backwards", "spin5")]],
]);
