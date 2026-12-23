// Why the sky is blue
import data from "./words-skyblue.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#d8ecc8", day: "#cfe6fa" }, { park: ["parkbg"], sea: ["seaside"], lab: LAB, space: ["space5"], brain: ["babymem_brain"] }, [
  [["", c => c.room("park").close().who("YOU", 0, "awe", { arm: "point" }).pop("blue", "q")], ["ocean", c => c.room("sea").ins().big("drop", {}).pop("ocean", "cross")]],
  [["", c => c.room("park").ins().big("sun", {})], ["every", c => c.room("lab").ins().big("prism", {}).hit("every", 0.5)]],
  [["", c => c.room("park").ins().big("cloud", { m: "bob" })], ["tiny", c => c.room("park").ins().stream("bubble5", { a: [-1.0, 1.0], b: [1.0, 1.6], s: 0.16, n: 10, w: 0.6 })]],
  [["", c => c.room("park").ins().big("redwave", { x: -0.3, to: [0.3, 1.25], from: "l" }).pop("past", "tick")]],
  [["", c => c.room("park").ins().big("bluewave", { m: "shake" }).hit("crashes", 0.8)], ["bounces", c => c.room("park").ins().big("bluewave", { x: 0.5 * Math.sin(c.f * 0.4), y: 1.25 + 0.35 * Math.cos(c.f * 0.53), s: 0.6, m: "spin", from: "no" })]],
  [["", c => c.room("park").mid().who("YOU", 0, "awe", { arm: "up" }).stream("bluewave", { a: [-1.8, 2.8], b: [1.8, 2.2], s: 0.45, n: 5, w: 0.3 }).pop("everywhere", "arrowup")]],
  [["", c => c.room("park").ins().big("violetwave", {}).pop("violet", "bang")], ["purple", c => c.room("park").close().who("YOU", 0, "confused").pop("purple", "q")]],
  [["", c => c.room("space").ins().big("sun", {}).pop("less", "arrowdown")], ["eyes", c => c.room("lab").ins().big("eye", {}).pop("bad", "violetwave")]],
  [["", c => c.room("sea").ins().big("sunset", {}).pop("way", "cloud")]],
  [["", c => c.room("sea").ins().big("bluewave", { x: 0, to: [0.85, 1.75], from: "no" })], ["red", c => c.room("sea").ins().big("redwave", {}).pop("make", "tick")]],
  [["", c => c.room("space").ins().big("mars", {}).pop("backwards", "spin5")], ["sunset", c => c.room("space").ins().big("mars", { from: "no" }).pop("blue", "bluewave")]],
  [["", c => c.room("park").ins().big("paint5", {}).pop("painted", "cross")]],
  [["", c => c.room("park").ins().big("bluewave", {}).pop("lost", "q")]],
]);
