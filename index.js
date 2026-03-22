import {
  Project,
  Sprite,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

import Stage from "./Stage/Stage.js";
import BetaWolf from "./BetaWolf/BetaWolf.js";
import HoleLeft from "./HoleLeft/HoleLeft.js";
import HoleToCamp from "./HoleToCamp/HoleToCamp.js";
import HoleToLake from "./HoleToLake/HoleToLake.js";
import HoleToWaterfall from "./HoleToWaterfall/HoleToWaterfall.js";
import HoleBack from "./HoleBack/HoleBack.js";
import HoleToNests from "./HoleToNests/HoleToNests.js";
import HoleToNests2 from "./HoleToNests2/HoleToNests2.js";
import Dawn from "./Dawn/Dawn.js";
import Midnight from "./Midnight/Midnight.js";
import Alaska from "./Alaska/Alaska.js";
import Loki from "./Loki/Loki.js";
import Lexi from "./Lexi/Lexi.js";
import Alpha from "./Alpha/Alpha.js";
import AlaskaClue from "./AlaskaClue/AlaskaClue.js";
import LexiClue from "./LexiClue/LexiClue.js";
import MidnightClue from "./MidnightClue/MidnightClue.js";
import LokiClueMouse2 from "./LokiClueMouse2/LokiClueMouse2.js";
import DawnClue from "./DawnClue/DawnClue.js";
import AlaskaCluePetals from "./AlaskaCluePetals/AlaskaCluePetals.js";
import MidnightClue2 from "./MidnightClue2/MidnightClue2.js";
import LexiClue2 from "./LexiClue2/LexiClue2.js";
import DawnClue2 from "./DawnClue2/DawnClue2.js";
import LokiClue from "./LokiClue/LokiClue.js";
import AlaskaClue2 from "./AlaskaClue2/AlaskaClue2.js";
import MidnightClue3 from "./MidnightClue3/MidnightClue3.js";
import DawnClue3 from "./DawnClue3/DawnClue3.js";
import LexiClue3 from "./LexiClue3/LexiClue3.js";
import LokiClue3 from "./LokiClue3/LokiClue3.js";
import MurderDawn from "./MurderDawn/MurderDawn.js";
import MurderMidnight from "./MurderMidnight/MurderMidnight.js";
import MurderAlaska from "./MurderAlaska/MurderAlaska.js";
import MurderLoki from "./MurderLoki/MurderLoki.js";
import MurderLexi from "./MurderLexi/MurderLexi.js";
import Sprite7 from "./Sprite7/Sprite7.js";
import Sprite8 from "./Sprite8/Sprite8.js";
import MurderGenerator from "./MurderGenerator/MurderGenerator.js";
import Days from "./Days/Days.js";
import Player from "./Player/Player.js";

const stage = new Stage({ costumeNumber: 1 });

const sprites = {
  BetaWolf: new BetaWolf({
    x: 37,
    y: 15,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 160,
    visible: true,
    layerOrder: 38,
  }),
  HoleLeft: new HoleLeft({
    x: 40,
    y: 15,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 160,
    visible: true,
    layerOrder: 1,
  }),
  HoleToCamp: new HoleToCamp({
    x: -86,
    y: -26,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 150,
    visible: false,
    layerOrder: 4,
  }),
  HoleToLake: new HoleToLake({
    x: -130,
    y: -77,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 6,
  }),
  HoleToWaterfall: new HoleToWaterfall({
    x: -20,
    y: -18,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 130,
    visible: false,
    layerOrder: 5,
  }),
  HoleBack: new HoleBack({
    x: -131,
    y: -46,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 2,
  }),
  HoleToNests: new HoleToNests({
    x: 30,
    y: 12,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 160,
    visible: true,
    layerOrder: 3,
  }),
  HoleToNests2: new HoleToNests2({
    x: 172,
    y: -64,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 120,
    visible: false,
    layerOrder: 30,
  }),
  Dawn: new Dawn({
    x: -79,
    y: -49,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 2,
    size: 67,
    visible: false,
    layerOrder: 32,
  }),
  Midnight: new Midnight({
    x: -35,
    y: -79,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 150,
    visible: false,
    layerOrder: 33,
  }),
  Alaska: new Alaska({
    x: 129,
    y: -12,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 130,
    visible: false,
    layerOrder: 36,
  }),
  Loki: new Loki({
    x: -26,
    y: 4,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 150,
    visible: false,
    layerOrder: 35,
  }),
  Lexi: new Lexi({
    x: 68,
    y: -20,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 80,
    visible: false,
    layerOrder: 34,
  }),
  Alpha: new Alpha({
    x: -102,
    y: 37,
    direction: 87.21159524750347,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 37,
  }),
  AlaskaClue: new AlaskaClue({
    x: -92,
    y: -117,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 18,
  }),
  LexiClue: new LexiClue({
    x: 94,
    y: -185,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 40,
    visible: false,
    layerOrder: 21,
  }),
  MidnightClue: new MidnightClue({
    x: 103,
    y: -150,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 30,
    visible: false,
    layerOrder: 22,
  }),
  LokiClueMouse2: new LokiClueMouse2({
    x: -16,
    y: -66,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 40,
    visible: false,
    layerOrder: 12,
  }),
  DawnClue: new DawnClue({
    x: 189,
    y: -75,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 59,
    visible: false,
    layerOrder: 8,
  }),
  AlaskaCluePetals: new AlaskaCluePetals({
    x: -13,
    y: -122,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 9,
  }),
  MidnightClue2: new MidnightClue2({
    x: -101,
    y: -148,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 30,
    visible: false,
    layerOrder: 10,
  }),
  LexiClue2: new LexiClue2({
    x: 40,
    y: -125,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 30,
    visible: false,
    layerOrder: 19,
  }),
  DawnClue2: new DawnClue2({
    x: 211,
    y: -79,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 30,
    visible: false,
    layerOrder: 11,
  }),
  LokiClue: new LokiClue({
    x: 53.26611328125,
    y: -29.567352294921875,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 17,
  }),
  AlaskaClue2: new AlaskaClue2({
    x: -66,
    y: -133,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 13,
  }),
  MidnightClue3: new MidnightClue3({
    x: -180,
    y: -146,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 14,
  }),
  DawnClue3: new DawnClue3({
    x: 187,
    y: -66,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 15,
  }),
  LexiClue3: new LexiClue3({
    x: 134,
    y: -133,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 20,
  }),
  LokiClue3: new LokiClue3({
    x: -39,
    y: -69,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 16,
  }),
  MurderDawn: new MurderDawn({
    x: 36,
    y: 28,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 23,
  }),
  MurderMidnight: new MurderMidnight({
    x: -142,
    y: 17,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 24,
  }),
  MurderAlaska: new MurderAlaska({
    x: 36,
    y: 28,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 25,
  }),
  MurderLoki: new MurderLoki({
    x: 36,
    y: 28,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 50,
    visible: false,
    layerOrder: 26,
  }),
  MurderLexi: new MurderLexi({
    x: -127,
    y: -59,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 28,
  }),
  Sprite7: new Sprite7({
    x: 23,
    y: 57,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 29,
  }),
  Sprite8: new Sprite8({
    x: 36,
    y: 28,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 27,
  }),
  MurderGenerator: new MurderGenerator({
    x: 36,
    y: 28,
    direction: 3,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: true,
    layerOrder: 7,
  }),
  Days: new Days({
    x: 36,
    y: 28,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: true,
    layerOrder: 31,
  }),
  Player: new Player({
    x: -2,
    y: -50,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 85,
    visible: true,
    layerOrder: 39,
  }),
};

const project = new Project(stage, sprites, {
  frameRate: 30, // Set to 60 to make your project run faster
});
export default project;
