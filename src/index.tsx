import React from "react";
import { Composition, registerRoot } from "remotion";
import { Video, Episode } from "./Video";
import { World } from "./world";
import * as coffee from "./story";
import * as memory from "./memory";
import { phrases } from "./anim";

const EPISODES: Record<string, { ep: Episode; frames: number }> = {
  Coffee: { frames: coffee.FRAMES, ep: { world: () => new World(), shotAt: coffee.shotAt, words: coffee.W, phrases: phrases(coffee.W) } },
  Memory: { frames: memory.FRAMES, ep: { world: () => new memory.MemoryWorld(), shotAt: memory.shotAt, words: memory.WORDS, phrases: memory.PHRASES } },
};
const VIDEO = Object.fromEntries(Object.entries(EPISODES).map(([id, { ep }]) => [id, () => <Video ep={ep} />]));

registerRoot(() => <>{Object.entries(EPISODES).map(([id, e]) => <Composition key={id} id={id} component={VIDEO[id]} durationInFrames={e.frames} fps={30} width={1080} height={1920} />)}</>);
