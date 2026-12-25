// Why the moon never shows you its back
import data from "./words-moonside.json";
import { make, LAB } from "./kit";
const lap = (c: { e: number }, k: string) => `${k},${Math.min(16, Math.round(c.e * 16)) % 16}`;
export default make(data, { disc: "#cfd2ee", night: "#1c1d4a", day: "#c9cdf0" }, { yard: ["nightyard"], cave: ["cavebgq7"], lab: LAB, space: ["space5"], home: ["bedwall"] }, [
  [["", c => c.room("yard").ins().big("moonq7", { t: "hide,shock", y: 1.35, s: 1.08 })], ["your", c => c.room("yard").close().who("YOU", 0, "suspicious", { arm: "fold" }).pop("whole", "moonq7", "r", "hide,meh", 1.3)]],
  [["", c => c.room("yard").close().who("YOU", -0.3, "awe", { arm: "point" }).pop("tonight", "moonq7", "r", "smile", 1.4)], ["same", c => c.room("cave").ins().big("cavemanq7", { t: c.after("saw") ? "wow" : "", x: -0.16, y: 1.2, s: 0.95, from: "b", m: "still" }).pop("face", "moonq7", "r", "smile", 1.2)]],
  [["", c => c.room("space").ins().big("moonq7", { t: "sleep", x: -0.08, y: 1.25, s: 0.9, m: "still" }).pop("right", "q", "r")], ["wrong", c => c.room("lab").close().who("SCI", 0, "smirk", { arm: "up" }).pop("wrong", "cross", "r").hit("wrong", 0.5)]],
  [["", c => c.room("home").close().who("YOU", -0.4, "determined", { arm: "hips" }).big("chairq7", { x: 0.4, y: 1.0, s: 0.95, m: "still" })], ["walk", c => c.room("home").ins().big("orbitq7", { t: lap(c, "chair"), y: 1.35, s: 1.04, m: "still" })]],
  [["", c => c.room("home").close().who("YOU", 0, "dazed", { arm: "hips" }).pop("around", "spin5", "r").pop("once", "tag", "l", "1 TURN", 0.9)], ["but", c => c.room("home").ins().big("chairq7", { t: "meh", x: -0.12, y: 1.25, s: 0.95 }).pop("face", "freckbubq7", "r", "", 1.4)]],
  [["", c => c.room("space").ins().big("orbitq7", { t: lap(c, "earth"), y: 1.35, s: 1.04, m: "still" })], ["about", c => c.room("space").ins().big("monthq7", { t: String(Math.floor(c.e * 27)), y: 1.35, s: 1.1, m: "still" })]],
  [["", c => c.room("lab").close().who("SCI", 0, "suspicious", { arm: "point" }).pop("luck", "star5", "r").pop("luck", "cross", "l")], ["used", c => c.room("space").ins().big("spinq7", { t: "fast", y: 1.35, s: 1.1, m: "spin", from: "no" })]],
  [["", c => c.room("space").ins().big("tugq7", { t: "sphere", y: 1.35, s: 1.04, m: "still" })], ["stretched", c => c.room("space").ins().big("tugq7", { t: "shock", y: 1.35, s: 1.04, from: "no", m: "shake" }).hit("stretched", 0.7)], ["egg", c => c.room("space").ins().big("eggq7", { y: 1.35, s: 1.05, m: "tilt" }).pop("egg", "egg", "r")]],
  [["", c => c.room("space").ins().big("tugq7", { t: "turn,shock", y: 1.35, s: 1.04, from: "no", m: "still" })], ["pulled", c => c.room("space").ins().big("tugq7", { t: "back,angry", y: 1.35, s: 1.04, from: "no", m: "shake" }).hit("pulled", 0.8)]],
  [["", c => c.room("space").ins().big("spinq7", { t: "slow", y: 1.35, s: 1.1, m: "tilt" })], ["stuck", c => c.room("space").ins().big("spinq7", { t: "stop", y: 1.35, s: 1.1, from: "no", m: "still" }).hit("stuck", 0.7)]],
  [["", c => c.room("yard").close().who("YOU", -0.35, "thinking", { arm: "reach" }).big("moonq7", { t: "hide,meh", x: 0.4, y: 1.7, s: 0.85 })], ["when", c => c.room("space").ins().big("moonq7", { t: "shock", x: -0.3, y: 1.0, s: 0.6, from: "no" }).big("probeq7", { t: c.after("photos") ? "flash" : "smile", x: 0.7, to: [0.14, 1.62], y: 1.9, s: 0.75, from: "no" }).hit("photos", 0.6)]],
  [["", c => c.room("lab").ins().big("snapq7", { y: 1.35, s: 1.04 })], ["missing", c => c.room("lab").ins().big("sidesq7", { y: 1.35, s: 1.04, m: "still" })]],
  [["", c => c.room("yard").ins().big("moonq7", { t: "back", x: -0.08, y: 1.25, s: 0.92, from: "no" }).pop("anything", "cross", "r")]],
  [["", c => c.room("yard").close().who("YOU", -0.35, "nervous", { arm: "chest" }).big("moonq7", { t: "stare", x: 0.42, y: 1.8, s: 0.85, from: "no" })], ["staring", c => c.room("yard").ins().big("moonq7", { t: "stare", y: 1.35, s: 1.04, from: "no", m: "pulse" })]],
]);
