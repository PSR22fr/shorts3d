// What your fingerprints are really for
import data from "./words-fingerprint.json";
import { make, LAB, C } from "./kit";
const skin = (c: C, t: string, from: "pop" | "no" = "no") => c.room("in").ins().big("ridgej7", { t, s: 1.16, y: 1.4, m: "still", from });
const rub = (c: C) => c.room("lab").ins().big("buzzj7", { t: String(Math.round(3 * Math.sin(c.k * 0.13))), s: 1.2, y: 1.38, m: "still", from: "no" });
export default make(data, { disc: "#cfe0ee", day: "#e6f0f8" }, { room: ["bedwall"], lab: LAB, in: ["voicecrack_throat"], wild: ["jungle"], cops: ["lineupj7"], diner: ["dinerj7"] }, [
  [["", c => c.room("room").ins().big("fingerj7", { s: 1.18, y: 1.4 }).big("zoomj7", { x: 0.62, y: 1.95, s: 0.82, z: 1.9, from: "r", to: [0.1, 1.62] })], ["nobody", c => c.room("lab").mid().crowd(["SCI", "TEACH", "CHEF"], ["puzzled", "thinking", "skeptic"], undefined, "shrug", 1)]],
  [["", c => c.room("room").close().who("YOU", 0.35, "smug", { arm: "hips" }).big("jarj7", { x: -0.5, y: 1.35, s: 1.0 })], ["lines", c => c.room("room").close().big("fingerj7", { x: -0.5, y: 1.4, s: 1.6, from: "l" }).big("tyre", { x: 0.52, y: 1.4, s: 1.2, m: "spin", from: "r" })]],
  [["", c => c.room("lab").ins().big("dragj7", { s: 1.08, x: -0.03, y: 1.4 })], ["didn't", c => c.room("lab").ins().big("dragj7", { t: "slip", s: 1.08, x: -0.03, y: 1.4, m: "shake", from: "no" }).hit("didn't", 0.5)]],
  [["", c => skin(c, "", "pop")], ["flat", c => skin(c, "flat")], ["third", c => skin(c, "").pop("third", "tag", "t", "A THIRD LESS", 1.05)]],
  [["", c => c.room("lab").close().who("SCI", -0.4, "unamused", { arm: "fold" }).big("tyre", { x: 0.55, y: 1.0, s: 1.05, rz: 0.3, m: "tilt" })], ["wrong", c => c.room("lab").ins().big("fingerj7", { t: "sad", s: 1.18, y: 1.4 }).pop("wrong", "cross", "r")]],
  [["", c => c.room("lab").ins().big("fingerj7", { t: "shock", s: 1.18, y: 1.4 }).big("zoomj7", { t: "holes", x: -0.5, y: 1.95, s: 0.9, z: 1.9, from: "l", to: [0.05, 1.62] })], ["row", c => skin(c, "just", "pop")]],
  [["", c => c.room("in").ins().big("fingerj7", { t: "dry,sad", s: 1.18, y: 1.4 })], ["they", c => skin(c, "sweat")], ["too:1", c => c.room("in").ins().big("fingerj7", { t: "wet,shock", s: 1.18, y: 1.4, m: "shake" })], ["grooves", c => skin(c, "wet")]],
  [["", c => c.room("room").ins().big("fingerj7", { t: "just", s: 1.18, y: 1.4 })], ["dusty", c => c.room("room").close().big("fingerj7", { t: "dry,sad", x: -0.52, y: 1.3, s: 1.4 }).big("fingerj7", { t: "wet,shock", x: 0.52, y: 1.3, s: 1.4 }).pop("dusty", "cross", "l", undefined, 0.9).pop("dripping", "cross", "r", undefined, 0.9)], ["when", c => c.room("lab").ins().big("dragj7", { s: 1.08, x: -0.03, y: 1.4, from: "no" }).pop("grips", "tick", "r")]],
  [["", c => rub(c)], ["buzz", c => rub(c).hit("buzz", 0.7)], ["feel", c => c.room("room").close().who("YOU", 0.4, "awe", { arm: "reach" }).big("golfball", { x: -0.35, y: 1.2, s: 1.2, z: 1.7 })]],
  [["", c => c.room("room").close().big("baby", { x: -0.38, s: 1.35, y: 1.25, m: "tilt" }).big("printj7", { t: "DONE", x: 0.52, y: 1.95, s: 1.05, from: "t" })], ["identical", c => c.room("room").ins().big("twinsj7", { s: 1.18, y: 1.4 })]],
  [["", c => c.room("cops").close().who("P5", 0, "suspicious", { arm: "chest" }).pop("who", "q", "t")], ["koalas", c => c.room("wild").ins().big("koalaj7", { t: "paw", s: 1.14, y: 1.38 }).hit("koalas", 0.5)]],
  [["", c => c.room("lab").close().who("SCI", 0.35, "puzzled", { arm: "point" }).big("printj7", { t: "?", x: -0.5, y: 1.5, s: 1.15 })], ["hard", c => c.room("lab").close().big("printj7", { t: "KOALA", x: -0.5, y: 1.45, s: 1.12, from: "l" }).big("printj7", { t: "YOU", x: 0.5, y: 1.45, s: 1.12, from: "r" })]],
  [["", c => c.room("cops").close().big("koalaj7", { t: "smile", y: 1.35, s: 1.7 })], ["blamed", c => c.room("cops").ins().big("koalaj7", { t: "mask,shock", s: 1.14, y: 1.38, m: "shake" }).alarm()]],
  [["", c => c.room("diner").ins().big("jarj7", { s: 1.14, y: 1.38, from: "no", t: c.after("missing") ? "empty" : "" }).puff("missing", 0, 1.2, 0.5)], ["look", c => c.room("diner").close().big("koalaj7", { t: "mask,evil,paw", x: 0.35, y: 1.3, s: 1.4, from: "r" }).big("jarj7", { t: "empty", x: -0.55, y: 1.1, s: 1.0, from: "no" })]],
]);
