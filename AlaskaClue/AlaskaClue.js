/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class AlaskaClue extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./AlaskaClue/costumes/costume1.svg", {
        x: -46.25,
        y: -12.75,
      }),
    ];

    this.sounds = [new Sound("pop", "./AlaskaClue/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
    ];
  }

  *whenGreenFlagClicked() {
    this.visible = false;
  }

  *whenbackdropswitchesto() {
    if (this.toString(this.stage.vars.murderWolf) === "alaska") {
      if (null) {
        null;
      }
    }
  }
}
