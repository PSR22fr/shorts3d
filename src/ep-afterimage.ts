// Stare at this bird and see a ghost
import data from "./words-afterimage.json";
import { make, LAB, C } from "./kit";
import { cam } from "./anim";
/** the real test: the camera and the bird must not move, or there is no ghost */
const hold = (c: C) => { c.room("white").ins(); c.d.S.cam = cam(c.f, 0, 1, [0, 1.36, 4.75], [0, 1.36, 4.75], [0, 1.27, 1.6], [0, 1.27, 1.6], 36); return c; };
const bird = (c: C) => hold(c).big("birdj7", { s: 1.0, y: 1.28, m: "still", from: "no" });
const cage = (c: C, t = "") => hold(c).big("cagej7", { t, s: 1.12, y: 1.32, m: "still", from: "no" });
const trio = (c: C, r: string) => bird(c).big("sensorj7", { t: `red,${r}`, x: -0.4, y: 1.95, s: 0.36, from: "no", m: r === "sleep" ? "still" : "bob" }).big("sensorj7", { t: "green,smile", x: 0, y: 1.95, s: 0.36, from: "no" }).big("sensorj7", { t: "blue,smile", x: 0.4, y: 1.95, s: 0.36, from: "no" });
export default make(data, { disc: "#f4f0ea", day: "#eef4fa" }, { room: ["bedwall"], white: ["whitej7"], lab: LAB, in: ["voicecrack_throat"], park: ["parkbg"] }, [
  [["", c => c.room("room").ins().big("ghostj7", { t: "cyan", s: 0.42, x: 0.6, y: 1.75, from: "r", to: [0, 1.4], z: 1.85 }).big("pupil", { s: 1.25, y: 1.4, m: "still", from: "no" })], ["stare", c => bird(c)], ["eye:1", c => bird(c).big("arrowdown", { x: 0.19, y: 1.93 + 0.04 * Math.sin(c.k * 0.4), s: 0.34, z: 1.8, m: "still", from: "no" })]],
  [["", c => bird(c).big("arrowdown", { x: 0.19, y: 1.93, s: 0.34, z: 1.8, m: "still", from: "no" })], ["second", c => bird(c)]],
  [["", c => bird(c)], ["three", c => trio(c, "smile")]],
  [["", c => trio(c, "sweat,shock")], ["tired", c => trio(c, "sweat,meh")]],
  [["", c => bird(c)], ["three", c => bird(c).big("tag", { t: c.after("one") ? "1" : c.after("two") ? "2" : "3", y: 1.98, s: 0.4, m: "still", from: "no" })]],
  [["", c => cage(c)]],
  [["", c => cage(c)], ["it's", c => cage(c)], ["blue", c => cage(c, "cyan").pop("blue", "tag", "t", "HI!", 0.9)]],
  [["", c => c.room("white").ins().big("cagej7", { s: 1.12, y: 1.36, from: "no", t: c.after("nothing") ? "" : "cyan", m: "shake" })], ["white", c => c.room("lab").ins().big("prism", { s: 1.25, y: 1.38 })], ["but", c => c.room("in").ins().big("eyesidej7", { t: "tired", s: 1.25, y: 1.42, x: -0.03, m: "still" })], ["tired", c => c.room("in").close().big("sensorj7", { t: "red,sleep", x: -0.45, y: 1.2, s: 1.35, m: "tilt" }).big("redwave", { t: "shock", x: 0.5, y: 2.2, s: 1.2, from: "r", to: [0.1, 2.05], m: "shake" }).big("sensorj7", { t: "green,shock", x: 0.5, y: 1.05, s: 1.1 })]],
  [["", c => c.room("in").close().big("sensorj7", { t: "green,smile", x: -0.5, y: 1.35, s: 1.45, from: "l" }).big("sensorj7", { t: "blue,smile", x: 0.5, y: 1.35, s: 1.45, from: "r" })], ["green", c => c.room("in").ins().big("mixj7", { s: 1.2, y: 1.38, m: "still" })]],
  [["", c => c.room("lab").ins().big("surgeonj7", { s: 1.18, y: 1.38 })], ["after", c => c.room("lab").close().big("surgeonj7", { x: -0.3, s: 1.85, y: 1.4, from: "no", m: "still" }).stream("heart", { a: [0.75, 1.1], b: [0.25, 1.6], s: 0.5, n: 3, w: 0.1, z: 1.9 })], ["see", c => c.room("lab").ins().big("surgeonj7", { t: "white", s: 1.18, y: 1.38, m: "shake" }).hit("ghosts", 0.4)]],
  [["", c => c.room("room").mid().who("YOU", -0.8, "awe", { arm: "point", s: 0.8, z: 1.8 }).big("birdj7", { t: "cyan", x: 0.4, y: 1.6, s: 0.8 + 1.5 * c.e, z: 0.6, from: "no", m: "still" })], ["hand", c => c.room("room").ins().big("palmj7", { t: "ghost", s: 1.2, y: 1.4 })]],
  [["", c => c.room("park").mid().who("YOU", -0.4, "alarmed", { m: "walk", to: 0.5 }).big("birdj7", { t: "cyan", x: -1.0, y: 2.05, s: 0.75, to: [-0.15, 2.15], from: "no" })], ["it's:1", c => c.room("park").ins().big("pupil", { s: 1.3, y: 1.4, m: "still" }).big("birdj7", { t: "cyan", s: 0.42, x: 0.0, y: 1.4, z: 1.85 })]],
  [["", c => c.room("in").ins().big("sensorj7", { t: c.after("wake") ? "red,smile" : "red,sleep", s: 1.2, y: 1.38, m: c.after("wake") ? "bob" : "tilt" }).pop("wake", "alarmclock", "l", undefined, 1.4)], ["bird", c => c.room("white").ins().big("cagej7", { s: 1.12, y: 1.32, t: c.after("gone") ? "" : "cyan", m: "still", from: "no" }).puff("gone", 0, 1.3, 0.8)]],
  [["", c => bird(c)], ["again", c => bird(c).pop("again", "spin5", "l", undefined, 1.2)]],
]);
