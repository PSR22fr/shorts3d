// Why you feel your phone buzz when it did not
import data from "./words-phantom.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d8d0ee" }, { hall: ["blush_hall"], home: ["burp_living"], class: ["classwall"], lab: LAB, brain: ["babymem_brain"], skin: ["itch_inside"], kitchen: ["funnybone_kitchen", [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1]] }, [
  [["", c => c.ins().big("jeans", { t: "buzz", m: "shake" }).hit("buzzes", 0.5)], ["grab", c => c.close().who("YOU", 0, "delighted", { arm: "reach" }).pop("grab", "phone", "r", "...", 1.4)], ["nothing", c => c.close().who("YOU", 0, "deadpan").pop("nothing", "phone", "r", "0", 1.4)]],
  [["", c => c.ins().big("phone", { t: "0 TEXTS" }).pop("text", "cross").pop("call", "cross", "l")], ["phone", c => c.room("kitchen").mid().who("YOU", -0.6, "alarmed", { arm: "point" }).big("phone", { x: 0.7, y: 1.05, s: 0.7, t: "HI" }).hit("table", 0.5)]],
  [["", c => c.room("kitchen").close().who("YOU", 0, "fear").pop("buzzed", "q")]],
  [["", c => { c.room("class").mid(); ["GRN", "RED", "T", "P1", "P2", "W", "DJ", "P3", "P4", "P0"].forEach((k, i) => c.who(k, -1.3 + (i % 5) * 0.65, i < 9 ? "shock" : "unbothered", { z: i < 5 ? 1.1 : 0.2, arm: i < 9 ? "chest" : undefined, m: i < 9 ? "shake" : undefined })); return c.pop("ten", "tag", "t", "9 IN 10", 1.1); }]],
  [["", c => c.room("lab").close().who("SCI", 0, "smile", { arm: "point" }).pop("phantom", "tag", "r", "PHANTOM|BUZZ", 1.3)], ["phone", c => c.room("lab").ins().big("phone", { t: "NOT ME" })], ["brain", c => c.room("brain").ins().big("brain", { m: "shake" }).pop("did", "bang").hit("brain", 0.5)]],
  [["", c => c.room("skin").ins().stream("lightning", { a: [-0.6, 0.8], b: [0.6, 2.0], s: 0.18, n: 8, w: 0.5 }).big("hand", { s: 0.8 })], ["muscle", c => c.room("hall").ins().big("jeans", { t: "twitch", m: "shake" })], ["jeans", c => c.room("hall").ins().big("jeans", { from: "no", m: "tilt" })]],
  [["", c => c.room("brain").ins().big("brain", {}).stream("mail", { a: [0, 1.3], b: [0.7, 2.2], s: 0.22, n: 5, spin: true }).pop("away", "broom", "l")]],
  [["", c => c.room("home").close().who("YOU", 0, "biggrin").pop("buzz", "phone", "r", "HEY", 1.4)], ["matters", c => c.room("brain").ins().big("mail", {}).pop("matters", "star").pop("really", "heart", "l")]],
  [["", c => c.room("brain").low().who("FIRE", 0, "suspicious", { arm: "point" }).pop("guard", "brain")], ["asking", c => c.room("brain").close().who("FIRE", 0, "alarmed", { m: "shake" }).pop("that", "bubble", "r", "WAS THAT|IT?", 1.5)]],
  [["", c => c.room("brain").ins().big("cross", { x: -0.27, s: 0.5 }).big("mail", { x: 0.27, s: 0.5 }).pop("message", "bang")]],
  [["", c => c.room("kitchen").ins().big("smokealarm", { m: "shake" }).alarm().hit("alarm", 0.6)], ["toast", c => c.room("kitchen").ins().big("toast", { from: "b", t: "shock" }).pop("toast", "smokealarm")]],
  [["", c => c.room("home").ins().big("phone", { t: "OFF" }).pop("vibrate", "cross")], ["keep", c => c.room("home").close().who("YOU", 0, "idea").pop("somewhere", "box", "r", "PHONE", 1.5)]],
  [["", c => c.room("hall").close().who("YOU", 0, "sad").pop("nobody", "phone", "r", "0", 1.3)], ["leg", c => c.room("hall").ins().big("jeans", { t: "buzz", m: "shake" }).pop("misses", "heart", "l", "", 1.3)]],
]);
