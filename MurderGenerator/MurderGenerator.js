/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class MurderGenerator extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./MurderGenerator/costumes/costume1.svg", {
        x: 0,
        y: 0,
      }),
    ];

    this.sounds = [new Sound("pop", "./MurderGenerator/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked2),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked3),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked4),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked5),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked6),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked7),
    ];
  }

  *whenGreenFlagClicked() {
    this.stage.vars.murderWolf = "none";
  }

  *whenGreenFlagClicked2() {
    if (this.toString(this.stage.vars.murderWolf) === "none") {
      if (this.random(1, 6) === 3) {
        this.stage.vars.murderWolf = "alaska";
      }
    }
  }

  *whenGreenFlagClicked3() {
    if (this.random(1, 6) === 5) {
      this.stage.vars.murderWolf = "lexi";
    }
  }

  *whenGreenFlagClicked4() {
    if (this.random(1, 6) === 4) {
      this.stage.vars.murderWolf = "loki";
    }
  }

  *whenGreenFlagClicked5() {
    if (this.random(1, 5) === 2) {
      this.stage.vars.murderWolf = "midnight";
    }
  }

  *whenGreenFlagClicked6() {
    if (this.toString(this.stage.vars.murderWolf) === "none") {
      if (this.random(1, 6) === 1) {
        this.stage.vars.murderWolf = "dawn";
      }
    }
  }

  *whenbackdropswitchesto() {
    if (this.toString(this.stage.vars.murderWolf) === "none") {
      this.stage.vars.murderWolf = "dawn";
    }
  }

  *whenGreenFlagClicked7() {
    if (this.toString(this.stage.vars.murderWolf) === "none") {
      if (this.random(1, 6) === 6) {
        this.stage.vars.murderWolf = "dawn";
      }
    }
  }
}
