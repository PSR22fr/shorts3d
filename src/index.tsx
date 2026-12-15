import React from "react";
import { Composition, registerRoot } from "remotion";
import { Video } from "./Video";
import { FRAMES } from "./story";

registerRoot(() => <Composition id="Coffee" component={Video} durationInFrames={FRAMES} fps={30} width={1080} height={1920} />);
