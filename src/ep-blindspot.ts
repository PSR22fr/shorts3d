// There's a hole in your vision (and you can find it)
import data from "./words-blindspot.json";
import { make, LAB } from "./kit";
export default make(data, { disc: "#ffe0d0" }, { park: ["parkbg"], eye: ["eyewallf7"], lab: LAB, bed: ["bedwall"], space: ["space5"], sea: ["sea"] }, [
  [["", c => c.ins().big("viewf7", { t: c.after("hole") ? "hole" : "", m: "still", s: 1.25 }).hit("hole", 0.8)], ["each", c => c.room("park").close().who("YOU", 0, "shock").pop("each", "eye", "l").pop("eye", "eye", "r")], ["brain", c => c.room("eye").ins().big("brainf7", { t: "whistle", m: "tilt", s: 1.05 }).pop("told", "hush5", "r")]],
  [["", c => c.room("space").ins().big("moon5", { t: "shock", x: 0.55, y: 1.7, s: 0.5 }).big("sensorsf7", { t: "hole", x: -0.2, y: 1.15, s: 0.85, m: "still" })], ["nine", c => c.room("space").ins().big("moonsf7", { s: 1.15, m: "shake" }).pop("nine", "tag", "t", "ALMOST 9", 0.8)]],
  [["", c => c.room("eye").ins().big("eyecutf7", { m: "still", s: 1.1 })], ["wall", c => c.room("eye").ins().big("sensorsf7", { s: 1.2, m: "still" }).stream("spark", { a: [-0.7, 2.1], b: [0.5, 0.9], n: 4, s: 0.18, w: 0.3, z: 1.9 })]],
  [["", c => c.room("eye").ins().big("plug5", { x: -0.45, s: 0.6 }).big("brainf7", { x: 0.35, s: 0.8, t: "shrug" })], ["brain", c => c.room("eye").ins().big("brainf7", { x: 0.4, s: 0.75, from: "no" }).big("eyecutf7", { t: "octo", x: -0.35, s: 0.75, m: "still" }).pop("brain", "spark", "t")]],
  [["", c => c.room("eye").ins().big("sensorsf7", { m: "still", s: 1.2, from: "no", t: c.after("straight") ? "hole" : "" }).hit("straight", 1).puff("straight", 0, 1.25, 0.9)], ["right", c => c.room("eye").ins().big("eyecutf7", { t: "cable", m: "still", s: 1.12 }).pop("no", "cross", "r")]],
  [["", c => c.room("bed").close().who("YOU", 0, "determined", { arm: "point" }).pop("yours", "lens")], ["close", c => c.room("bed").close().who("YOU", 0, "wink", { arm: "point" }).pop("left", "tag", "t", "LEFT EYE SHUT", 1.1)], ["stare", c => test(c)]],
  [["", c => test(c, c.after("closer"))]],
  [["", c => test(c, true).pop("vanish", "q", "t")], ["didn't", c => c.room("eye").ins().big("sensorsf7", { t: "hole", m: "still", s: 1.2 }).big("catf7", { x: 0.75, y: 0.95, to: [0, 1.22], s: 0.42, from: "no", z: 1.75 })], ["sitting", c => c.room("eye").ins().big("sensorsf7", { t: "cat", m: "still", s: 1.2, from: "no" }).hit("hole", 0.5)]],
  [["", c => c.ins().big("viewf7", { t: "cat", m: "still", s: 1.25 }).pop("black", "cross", "l")], ["just", c => c.ins().big("viewf7", { m: "still", from: "no", s: 1.25 }).pop("wall", "tick", "l")]],
  [["", c => c.room("eye").ins().big("brainf7", { t: "paint", s: 1.1 })], ["copies", c => c.room("eye").ins().big("sensorsf7", { t: "hole", m: "still", x: 0.12, s: 1.1 }).big("brainf7", { t: "paint", x: -0.5, y: 1.0, s: 0.6, z: 1.85, from: "l" })], ["paints", c => c.room("eye").ins().big("sensorsf7", { t: "paint", m: "still", x: 0.12, s: 1.1, from: "no" }).big("brainf7", { t: "paint", x: -0.4 + 0.2 * Math.sin(c.f * 0.3), y: 1.05 + 0.12 * Math.sin(c.f * 0.5), s: 0.6, z: 1.85, from: "no" })], ["lazy", c => c.room("eye").ins().big("brainf7", { t: "shrug", x: 0.05, s: 0.95 }).pop("builder", "paint5", "r").pop("builder", "helmet", "l")]],
  [["", c => c.room("lab").ins().big("twoviewsf7", { t: c.after("other") ? "" : "one", m: "still", s: 1.15 }).hit("other", 0.3)], ["never", c => c.room("park").close().who("YOU", 0, "smile_closed").pop("notice", "brainf7", "r", "whistle", 1.3)]],
  [["", c => c.room("sea").ins().big("octor7", { t: "evil", s: 1.05 }).pop("hole", "cross", "l")], ["cable", c => c.room("sea").ins().big("eyecutf7", { t: "octo", m: "still", s: 1.1 }).pop("behind", "tick", "r")], ["like", c => c.room("sea").mid().who("SCI", -0.75, "awkward", { arm: "shrug" }).big("octor7", { x: 0.5, y: 1.25, s: 1.4, t: "smile" }).pop("should", "medal", "l")]],
  [["", c => c.ins().big("viewf7", { t: "paint", m: "still", s: 1.25 }).big("paint5", { x: 0.3 + 0.12 * Math.sin(c.f * 0.4), y: 1.35, s: 0.4, z: 1.9, from: "r" })]],
  [["", c => c.ins().big("viewf7", { t: "paint", m: "still", s: 1.25, from: "no" }).big("catf7", { x: 0.32, y: 0.9, to: [0.32, 1.4], s: 0.45, z: 1.75, from: "no" })]],
]);
/** the real blind-spot test: right eye on the cross, the cat about 15 degrees to the right when the phone is close */
function test(c: import("./kit").C, near = false) {
  c.room("bed").ins(0, 1.25); c.big("blankf7", { y: 1.3, s: 2.1, z: 1.5, m: "still", from: "no" }).big("plusf7", { x: -0.37, y: 1.3, s: 0.28, m: "still", from: "no" }).big("catf7", { x: 0.37, y: 1.27, s: 0.24, m: "still", from: "no", t: "sleep" });
  if (near) c.big("arrowdown", { x: 0, y: 0.95, s: 0.24 + 0.05 * Math.sin(c.f * 0.3), m: "still", from: "no" }).big("phone", { x: 0, y: 1.75, s: 0.24 + 0.05 * Math.sin(c.f * 0.3), m: "still", from: "no" });
  return c;
}
