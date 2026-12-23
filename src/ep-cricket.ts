// Why you can never find the cricket
import data from "./words-cricket.json";
import { make, LAB } from "./kit";
const T: [number, number, number, string, number, number, number] = [2.6, 0.75, 0.8, "#c98a4a", 0, 0.37, 0.1];
export default make(data, { disc: "#d6d2b0", day: "#c4cdec" }, { bed: ["bedside"], night: ["nightyard"], lab: LAB, room: ["twitch_room"] }, [
  [["", c => c.room("bed").ins().big("cricket5", { t: "evil" })], ["three", c => c.room("bed").ins().big("alarmclock", { t: "3:00" })], ["never", c => c.room("bed").close().who("YOU", 0, "furious", { m: "shake" }).pop("find", "q")]],
  [["", c => c.room("night").ins().big("cricket5", {}).pop("voice", "mic").pop("voice", "cross", "l")], ["wings", c => c.room("night").ins().big("cricket5", { from: "no", m: "shake" }).pop("wings", "violin5")]],
  [["", c => c.room("lab").ins().big("sawedge", {}).pop("teeth", "tooth")], ["scraper", c => c.room("lab").ins().big("knife", { m: "tilt" }).pop("scraper", "tick")]],
  [["", c => c.room("night").ins().big("cricket5", { m: "shake" }).stream("sound5", { a: [0.2, 1.4], b: [1.0, 2.1], s: 0.25, n: 4, z: 1.8 })]],
  [["", c => c.room("night").ins().big("cricket5", {}).pop("love", "heart").pop("song", "sound5", "l")], ["everyone", c => c.room("bed").close().who("YOU", 0, "unamused").pop("you", "cross")]],
  [["", c => c.room("lab").ins().big("cricket5", {}).pop("heads", "cross")], ["ears", c => c.room("lab").ins().big("cricket5", { from: "no" }).pop("ears", "bigear", "r", "", 1.1).pop("legs", "leg5", "l")]],
  [["", c => c.room("bed").mid().who("YOU", 0, "determined", { m: "walk" })], ["feels", c => c.room("night").ins().big("cricket5", { t: "shock" }).pop("coming", "bang")]],
  [["", c => c.room("night").ins().big("cricket5", { t: "shock", from: "no" }).stream("breath", { a: [1.2, 1.5], b: [0.2, 1.3], s: 0.25, n: 4, z: 1.8 })], ["quiet", c => c.room("bed").close().who("YOU", 0, "confused").pop("quiet", "hush5")]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "up" })], ["thermometer", c => c.room("lab").ins().big("thermo", {}).pop("thermometer", "cricket5")]],
  [["", c => c.room("night").ins().big("cricket5", { m: "shake", t: "shock" }).pop("hot", "fire").pop("faster", "sound5", "l")]],
  [["", c => c.room("lab").ins().big("clock", { t: "14 SEC" })], ["forty", c => c.room("lab").close().who("SCI", 0, "smug").pop("forty", "tag", "r", "+ 40", 1.3)], ["close", c => c.room("lab").ins().big("thermo", {}).pop("temperature", "tag", "t", "= °F", 1.1)]],
  [["", c => c.room("night").ins().big("cricket5", { t: "smile" }).pop("snowy", "flake").pop("tree", "leaf", "l")]],
  [["", c => c.room("bed").ins().big("phone", { t: "72°F" }).pop("weather", "cloud")], ["can't", c => c.room("bed").close().who("YOU", 0, "deadpan").pop("delete", "trash").pop("can't", "cross", "l")]],
]);
