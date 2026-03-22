/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class HoleToCamp extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./HoleToCamp/costumes/costume1.png", {
        x: 215,
        y: 14,
      }),
    ];

    this.sounds = [new Sound("pop", "./HoleToCamp/sounds/pop.wav")];

    this.triggers = [
      new Trigger(
        Trigger.BROADCAST,
        { name: "message1" },
        this.whenIReceiveMessage1
      ),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
    ];

    this.vars.myVariable = 0;
  }

  *whenbackdropswitchesto() {
    this.goto(301, -44);
  }

  *whenIReceiveMessage1() {
    this.goto(301, -44);
    this.visible = true;
  }

  *whenbackdropswitchesto2() {
    this.visible = true;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenbackdropswitchesto4() {
    this.goto(-86, -26);
    this.visible = true;
  }

  *whenbackdropswitchesto5() {
    this.visible = false;
  }

  *whenbackdropswitchesto6() {
    this.visible = false;
  }

  *whenthisspriteclicked() {
    this.stage.costume = "backdrop1";
    yield* this.wait(0.2);
    this.visible = false;
  }

  *whenGreenFlagClicked() {
    this.vars.myVariable = 0;
  }
}
