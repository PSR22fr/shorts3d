import React from "react";
import { Composition, registerRoot } from "remotion";
import { Video, Episode } from "./Video";
import { World } from "./world";
import * as coffee from "./story";
import * as memory from "./memory";
import { phrases } from "./anim";
import tickle from "./ep-tickle";
import earworm from "./ep-earworm";
import doorway from "./ep-doorway";
import tongue from "./ep-tongue";
import spicy from "./ep-spicy";
import onion from "./ep-onion";
import mint from "./ep-mint";
import popcorn from "./ep-popcorn";
import mosquito from "./ep-mosquito";
import plane from "./ep-plane";
import yawn from "./ep-yawn";
import hiccup from "./ep-hiccup";
import freeze from "./ep-freeze";
import goosebump from "./ep-goosebump";
import sneeze from "./ep-sneeze";
import prune from "./ep-prune";
import growl from "./ep-growl";
import numbfoot from "./ep-numbfoot";
import hangry from "./ep-hangry";
import deja from "./ep-deja";
import yawn2 from "./ep-yawn2";
import sore from "./ep-sore";
import grey from "./ep-grey";
import voice from "./ep-voice";
import coldhands from "./ep-coldhands";
import butterflies from "./ep-butterflies";
import blush from "./ep-blush";
import carsick from "./ep-carsick";
import voicecrack from "./ep-voicecrack";
import ring from "./ep-ring";
import lips from "./ep-lips";
import shower from "./ep-shower";
import lint from "./ep-lint";
import legbounce from "./ep-legbounce";
import sleeptalk from "./ep-sleeptalk";
import babymem from "./ep-babymem";
import happytears from "./ep-happytears";
import chalkboard from "./ep-chalkboard";
import cramp from "./ep-cramp";
import rubeyes from "./ep-rubeyes";
import timefly from "./ep-timefly";
import laugh from "./ep-laugh";
import sweat from "./ep-sweat";
import runny from "./ep-runny";
import burp from "./ep-burp";
import dizzy from "./ep-dizzy";
import foodcoma from "./ep-foodcoma";
import staticEp from "./ep-static";
import twitch from "./ep-twitch";
import snore from "./ep-snore";
import shiver from "./ep-shiver";
import itch from "./ep-itch";
import bruise from "./ep-bruise";
import breath from "./ep-breath";
import floaters from "./ep-floaters";
import stitch from "./ep-stitch";
import funnybone from "./ep-funnybone";
import headrush from "./ep-headrush";
import jerk from "./ep-jerk";
import knuckles from "./ep-knuckles";
import earpop from "./ep-earpop";
import { BATCH } from "./batch";

const staged = (e: { world: Episode["world"]; shotAt: Episode["shotAt"]; words: Episode["words"]; phrases: Episode["phrases"]; frames: number }) => ({ frames: e.frames, ep: { ...e, lift: 120, capTop: 1390 } });

const EPISODES: Record<string, { ep: Episode; frames: number }> = {
  Coffee: { frames: coffee.FRAMES, ep: { world: () => new World(), shotAt: coffee.shotAt, words: coffee.W, phrases: phrases(coffee.W) } },
  Memory: { frames: memory.FRAMES, ep: { world: () => new memory.MemoryWorld(), shotAt: memory.shotAt, words: memory.WORDS, phrases: memory.PHRASES } },
  Tickle: staged(tickle),
  Earworm: staged(earworm),
  Doorway: staged(doorway),
  Tongue: staged(tongue),
  Spicy: staged(spicy),
  Onion: staged(onion),
  Mint: staged(mint),
  Popcorn: staged(popcorn),
  Mosquito: staged(mosquito),
  Plane: staged(plane),
  Yawn: staged(yawn),
  Hiccup: staged(hiccup),
  Freeze: staged(freeze),
  Goosebump: staged(goosebump),
  Sneeze: staged(sneeze),
  Prune: staged(prune),
  Growl: staged(growl),
  Numbfoot: staged(numbfoot),
  Hangry: staged(hangry),
  Deja: staged(deja),
  Yawn2: staged(yawn2),
  Sore: staged(sore),
  Grey: staged(grey),
  Voice: staged(voice),
  Coldhands: staged(coldhands),
  Butterflies: staged(butterflies),
  Blush: staged(blush),
  Carsick: staged(carsick),
  Voicecrack: staged(voicecrack),
  Ring: staged(ring),
  Lips: staged(lips),
  Shower: staged(shower),
  Lint: staged(lint),
  Legbounce: staged(legbounce),
  Sleeptalk: staged(sleeptalk),
  Babymem: staged(babymem),
  Happytears: staged(happytears),
  Chalkboard: staged(chalkboard),
  Cramp: staged(cramp),
  Rubeyes: staged(rubeyes),
  Timefly: staged(timefly),
  Laugh: staged(laugh),
  Sweat: staged(sweat),
  Runny: staged(runny),
  Burp: staged(burp),
  Dizzy: staged(dizzy),
  Foodcoma: staged(foodcoma),
  Static: staged(staticEp),
  Twitch: staged(twitch),
  Snore: staged(snore),
  Shiver: staged(shiver),
  Itch: staged(itch),
  Bruise: staged(bruise),
  Breath: staged(breath),
  Floaters: staged(floaters),
  Stitch: staged(stitch),
  Funnybone: staged(funnybone),
  Headrush: staged(headrush),
  Jerk: staged(jerk),
  Knuckles: staged(knuckles),
  Earpop: staged(earpop),
  ...Object.fromEntries(Object.entries(BATCH).map(([k, e]) => [k, staged(e)])),
};
const VIDEO = Object.fromEntries(Object.entries(EPISODES).map(([id, { ep }]) => [id, () => <Video ep={ep} />]));

registerRoot(() => <>{Object.entries(EPISODES).map(([id, e]) => <Composition key={id} id={id} component={VIDEO[id]} durationInFrames={e.frames} fps={30} width={1080} height={1920} />)}</>);
