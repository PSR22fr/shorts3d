// One renderer for every episode: an Episode supplies a world, a shot function and its words.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Card } from "./card";
import { CARD_K } from "./lib/cardshade";
import { CHAR } from "./lib/shade";
import { BaseShot, FPS, lerp, Phrase, Word } from "./anim";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Episode = { world: () => { root: THREE.Object3D; update: (f: number, S: any) => void }; shotAt: (f: number) => BaseShot; words: Word[]; phrases: Phrase[]; lift?: number; capTop?: number };

const Scene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame(), { camera } = useThree();
  const { world, cards } = useMemo(() => { const world = ep.world(); return { world, cards: Array.from({ length: 20 }, (_, i) => new Card(world.root, i < 4 ? 1.15 : 0.8)) }; }, [ep]);
  const S = ep.shotAt(f), k = Math.min(1, S.awake), cam = camera as THREE.PerspectiveCamera, sh = S.shake * 0.05;
  world.update(f, S);
  cam.position.set(S.cam.p[0] + Math.sin(f * 2.9) * sh, S.cam.p[1] + Math.cos(f * 3.7) * sh, S.cam.p[2]);
  cam.lookAt(S.cam.l[0], S.cam.l[1], S.cam.l[2]); cam.rotateZ(Math.sin(f * 2.3) * sh * 0.12); cam.fov = S.cam.fov;
  cam.setViewOffset(1080, 1920, 0, ep.lift ?? 215, 1080, 1920); cam.updateProjectionMatrix(); // the subject sits above the captions
  CHAR.uCharTint.value.set(lerp(0.74, 1, k), lerp(0.74, 0.97, k), lerp(1.08, 0.94, k)); CHAR.uCharShade.value = 0.84; CARD_K.uGain.value = S.gain ?? lerp(0.72, 1.02, k);
  // drawings change on twos, like paper animation; the nearest actors get the sharpest cards
  const two = f - (f % 2), T = two === f ? S : ep.shotAt(two), same = T.actors.length === S.actors.length;
  const order = S.actors.map((a, i) => [i, (a.x - S.cam.p[0]) ** 2 + (a.z - S.cam.p[2]) ** 2]).sort((p, q) => p[1] - q[1]).map((q) => q[0]);
  cards.forEach((c, n) => {
    const i = order[n], a = S.actors[i]; c.mesh.visible = !!a; if (!a) return;
    c.draw(a.kind, (same ? T.actors[i] : a).o);
    const s = a.s ?? 1, q = a.sq ?? 0;
    c.mesh.position.set(a.x, a.y, a.z); c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z), a.roll ?? 0, "YXZ"); c.mesh.scale.set(s * (1 + q * 0.6), s * (1 - q), s);
  });
  return <primitive object={world.root} dispose={null} />;
};

const OUTLINE = "0 0 10px #1c1320, 0 4px 0 #1c1320, 3px 0 0 #1c1320, -3px 0 0 #1c1320, 0 -3px 0 #1c1320, 0 6px 18px #000a";
const Captions: React.FC<{ ep: Episode }> = ({ ep }) => {
  const W = ep.words, t = useCurrentFrame() / FPS, p = ep.phrases.find((q) => t >= q.s && t < q.e);
  if (!p) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 130, top: ep.capTop ?? 1310, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 62, lineHeight: 1.32, opacity: Math.min(1, (t - p.s) / 0.1 + 0.35) }}>
      {W.slice(p.i0, p.i1 + 1).map((w, j) => {
        const i = p.i0 + j, on = t >= w.s && (i === p.i1 || t < W[i + 1].s);
        return <span key={i} style={{ display: "inline-block", margin: "0 5px", padding: "0 11px", borderRadius: 16, background: on ? "#ffd23d" : "transparent", color: on ? "#1c1320" : "#fff", textShadow: on ? "none" : OUTLINE }}>{w.w}</span>;
      })}
    </div>
  );
};

export const Video: React.FC<{ ep: Episode }> = ({ ep }) => {
  const [ready, set] = useState(false), [h] = useState(() => delayRender("font"));
  useEffect(() => { new FontFace("Inter", `url(${staticFile("inter.woff2")})`, { weight: "800" }).load().then((x) => { document.fonts.add(x); set(true); continueRender(h); }); }, [h]);
  if (!ready) return null;
  return (
    <AbsoluteFill style={{ background: "#d67a88" }}>
      <ThreeCanvas width={1080} height={1920} shadows="soft" flat gl={{ antialias: true }} camera={{ fov: 40, near: 0.15, far: 80 }}><Scene ep={ep} /></ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, transparent 55%, rgba(40,10,50,.42) 115%)" }} />
      <Captions ep={ep} />
    </AbsoluteFill>
  );
};
