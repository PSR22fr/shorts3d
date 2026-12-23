// What's inside a blister
import data from "./words-blister.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#ffe0cc" }, { road: ["stitch_track"], skin: ["sweat_skin"], lab: LAB, home: ["grey_home", T] }, [
  [["", c => c.room("road").ins().big("shoe5", {})], ["foot", c => c.room("skin").ins().big("blister5", { m: "still" }).hit("balloon", 0.5)]],
  [["", c => c.room("home").close().who("YOU", 0, "suspicious").pop("water", "drop")], ["you", c => c.room("home").close().who("YOU", 0, "shock", { arm: "chest" }).pop("purpose", "tick")]],
  [["", c => c.room("lab").ins().big("blankets", {})]],
  [["", c => c.room("lab").ins().big("shoe5", { y: 1.85, s: 0.45, z: 1.8, x: 0.2 * Math.sin(c.f * 0.3), from: "no" }).big("blankets", { y: 0.95, s: 0.65, t: Math.sin(c.f * 0.3) > 0 ? "slide" : "" })]],
  [["", c => c.room("road").ins().big("foot", { m: "shake" }).pop("thousand", "tag", "t", "x 1000s", 1.2)], ["rip", c => c.room("skin").ins().big("tape5", { m: "shake" }).hit("rip", 0.9)]],
  [["", c => c.room("skin").ins().big("blister5", { t: "flat", m: "still" }).pop("gap", "bang")], ["fills", c => c.room("skin").ins().big("blister5", { m: "still", from: "no" }).stream("drop", { a: [0, 0.8], b: [0, 1.4], s: 0.13, n: 5, w: 0.4, z: 1.8 })]],
  [["", c => c.room("skin").ins().big("pillow8", {}).pop("cushion", "tick")], ["new", c => c.room("skin").ins().big("brickwall", {}).pop("new", "star")]],
  [["", c => c.room("skin").ins().big("blister5", { m: "still" }).big("microbe", { x: 0.7, y: 2.2, s: 0.25, z: 1.8, t: "#5cc46a,sad" }).pop("out", "cross", "l")]],
  [["", c => c.room("home").close().who("YOU", 0, "alarmed", { arm: "up" }).pop("don't", "cross").pop("pop", "blister5", "l")], ["ripping", c => c.room("lab").ins().big("house5", { m: "shake" }).pop("roof", "bang", "t").hit("roof", 0.6)]],
  [["", c => c.room("home").ins().big("soapbar", {}).pop("wash", "drop")], ["cover", c => c.room("home").ins().big("knee", { t: "patch" }).pop("cover", "tick")]],
  [["", c => c.room("road").ins().big("sock5", { m: "shake" }).stream("drop", { a: [0, 1.4], b: [0, 0.7], s: 0.14, n: 5, w: 0.6, z: 1.8 }).pop("worse", "bang")]],
  [["", c => c.room("lab").ins().big("bigtoe", { t: "hurt" }).pop("red", "fire")], ["doctor", c => c.room("lab").close().who("SCI", 0, "stern", { arm: "point" }).pop("doctor", "phone", "r", "DOCTOR")]],
  [["", c => c.room("home").close().who("YOU", 0, "content", { arm: "hips" }).pop("alone", "tick")]],
  [["", c => c.room("skin").ins().big("blister5", { m: "bob" }).pop("never", "cross")]],
]);
