// Why your phone dies in the cold
import data from "./words-coldbattery.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#dce8f4", day: "#d0e2f8" }, { snow: ["snowtown"], lab: LAB, home: ["laugh_room"], road: ["coldhands_street"], office: ["shower_desk"] }, [
  [["", c => c.room("snow").ins().big("phonebat", {})], ["dies", c => c.room("snow").ins().big("phonebat", { t: "DEAD", m: "shake" }).hit("dies", 0.8)], ["lied", c => c.room("snow").close().who("COLD", 0, "furious", { arm: "fist" }).pop("lied", "liar5")]],
  [["", c => c.room("lab").ins().big("battery", {}).pop("leave", "cross")], ["frozen", c => c.room("snow").ins().big("icecube", {}).pop("frozen", "battery")]],
  [["", c => c.room("lab").ins().big("battery", { x: 0, s: 0.95 }).stream("spark", { a: [-0.9, 1.9], b: [0.9, 1.9], s: 0.24, n: 6, w: 0.08, z: 1.8 }).pop("power", "bulb", "l")]],
  [["", c => c.room("lab").ins().big("juices7", {}).pop("juice", "spark")]],
  [["", c => c.room("lab").ins().big("jelly", { m: "still" }).pop("thick", "flake")], ["everything", c => c.room("lab").ins().big("snail", {}).pop("down", "arrowdown")]],
  [["", c => c.room("snow").ins().big("phonebat", { t: "NOW!", m: "shake" }).hit("now", 0.6)], ["battery", c => c.room("lab").ins().big("battery", { m: "shake" }).pop("fast", "snail")]],
  [["", c => c.room("snow").ins().big("phonebats7", { t: "0%" }).pop("empty", "q")], ["shuts", c => c.room("snow").ins().big("switch5", { t: "off" }).pop("safe", "lock")]],
  [["", c => c.room("home").ins().big("blanket", {}).pop("warm", "fire")], ["twenty", c => c.room("home").ins().big("phonebat", { t: "20%" }).hit("twenty", 0.4).pop("there", "tick")]],
  [["", c => c.room("snow").ins().big("pocket", {}).pop("body", "heart")]],
  [["", c => c.room("home").ins().big("fire", {}).pop("don't", "cross")], ["batteries", c => c.room("home").ins().big("battery", { m: "shake" }).pop("hate", "bang")]],
  [["", c => c.room("snow").ins().big("plug5", { m: "shake" }).pop("never", "cross")], ["break", c => c.room("snow").ins().big("battery", { m: "shake" }).pop("break", "bang").hit("break", 0.7)]],
  [["", c => c.room("road").ins().big("car6", {}).pop("electric", "plug5")], ["don't", c => c.room("snow").ins().big("car6", { m: "shake" }).pop("winter", "flake")]],
  [["", c => c.room("snow").ins().big("phonebat", { t: "20%" }).pop("dead", "cross")]],
  [["", c => c.room("office").close().who("YOU", 0, "sleepy").pop("monday", "sign", "t", "MONDAY", 1.2)]],
]);
