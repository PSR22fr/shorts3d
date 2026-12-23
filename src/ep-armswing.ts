// Why your arms swing when you walk
import data from "./words-armswing.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d8e8c4", day: "#d4e6f4" }, { park: ["parkbg"], street: ["coldhands_street"], lab: LAB, wild: ["savanna"], track: ["stitch_track"] }, [
  [["", c => c.room("street").mid().who("YOU", 0, "awkward", { m: "walk" }).pop("arms", "lock", "t")], ["hiding", c => c.room("street").close().who("P1", 0, "suspicious").pop("body", "q")]],
  [["", c => c.room("lab").close().who("SCI", 0, "thinking").pop("swing", "pendulum")], ["arms", c => c.room("lab").ins().big("hand", {}).pop("walking", "cross")]],
  [["", c => c.room("lab").mid().who("SCI", -1.0, "smile", { arm: "point" }).who("P3", 0.4, "content", { m: "walk" }).pop("tested", "clock", "t")], ["still", c => c.room("lab").mid().who("P3", 0, "awkward", { arm: "fold" }).pop("still", "lock", "t")]],
  [["", c => c.room("lab").mid().who("P3", 0, "confused", { m: "walk", arm: "up" }).pop("wrong", "spin5", "t")]],
  [["", c => c.room("lab").ins().big("chart", {}).pop("twelve", "tag", "t", "+12%", 1.1)]],
  [["", c => c.room("lab").close().who("P3", 0, "overwhelmed").pop("quarter", "tag", "t", "+26%", 1.1).hit("worse", 0.6)]],
  [["", c => c.room("lab").close().who("SCI", 0, "aha", { arm: "up" })], ["stopping", c => c.room("lab").ins().big("spin5", { m: "spin" }).pop("spinning", "cross")]],
  [["", c => c.room("track").ins().big("leg5", {}).pop("twists", "spin5")]],
  [["", c => c.room("track").ins().big("hand", {}).pop("back", "spin5")]],
  [["", c => c.room("park").mid().who("YOU", 0, "smug", { m: "walk" }).pop("straight", "tick", "t")], ["wobbling", c => c.room("street").ins().big("cart", { m: "shake" }).hit("wobbling", 0.5)]],
  [["", c => c.room("lab").ins().big("pendulum", { m: "tilt" }).pop("free", "star")]],
  [["", c => c.room("wild").ins().big("monkey5", {}).pop("four", "tag", "t", "4 LEGS", 1.1)]],
  [["", c => c.room("park").close().who("YOU", 0, "relief").pop("hanging", "cross")]],
  [["", c => c.room("park").ins().big("steer", { rz: Math.sin(c.f * 0.15) * 0.5, m: "still" }).hit("steering", 0.4)]],
]);
