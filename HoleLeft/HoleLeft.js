/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class HoleLeft extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./HoleLeft/costumes/costume1.png", {
        x: 223,
        y: 23,
      }),
    ];

    this.sounds = [new Sound("pop", "./HoleLeft/sounds/pop.wav")];

    this.triggers = [
      new Trigger(
        Trigger.BROADCAST,
        { name: "message 2" },
        this.whenIReceiveMessage2
      ),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
    ];

    this.vars.myVariable = 0;
    this.vars.wentIn = 1;
  }

  *whenbackdropswitchesto() {
    this.visible = true;
    this.goto(40, 15);
  }

  *whenIReceiveMessage2() {}

  *whenbackdropswitchesto2() {
    this.visible = false;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenbackdropswitchesto4() {
    this.visible = false;
  }

  *whenthisspriteclicked() {
    this.stage.costume = "backdrop2";
    this.vars.wentIn = 1;
    this.broadcast("message1");
    this.visible = false;
  }

  *whenGreenFlagClicked() {
    this.vars.myVariable = 0;
    this.visible = true;
    this.stage.costume = "backdrop1";
  }
}
