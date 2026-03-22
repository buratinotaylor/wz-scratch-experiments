/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class HoleToWaterfall extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./HoleToWaterfall/costumes/costume1.png", {
        x: 209,
        y: 22,
      }),
    ];

    this.sounds = [new Sound("pop", "./HoleToWaterfall/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
    ];
  }

  *whenGreenFlagClicked() {
    this.visible = false;
  }

  *whenbackdropswitchesto() {
    this.goto(-20, -18);
  }

  *whenthisspriteclicked() {
    this.stage.costume = "backdrop3";
  }

  *whenbackdropswitchesto2() {
    this.visible = true;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenbackdropswitchesto4() {
    this.visible = false;
  }
}
