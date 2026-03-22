/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Days extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Days/costumes/costume1.svg", { x: 0, y: 0 }),
    ];

    this.sounds = [new Sound("pop", "./Days/sounds/pop.wav")];

    this.triggers = [
      new Trigger(
        Trigger.BROADCAST,
        { name: "day one over" },
        this.whenIReceiveDayOneOver
      ),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked2),
    ];
  }

  *whenIReceiveDayOneOver() {
    this.stage.costume = "backdrop8";
    yield* this.wait(4);
    this.stage.costume = "backdrop9";
    yield* this.wait(10);
    this.stage.costume = "backdrop1";
    this.stage.vars.day = 2;
  }

  *whenGreenFlagClicked() {
    this.stage.vars.day = 1;
  }

  *whenGreenFlagClicked2() {
    while (true) {
      if (
        this.toNumber(this.stage.vars.talkWithMidnight) === 1 &&
        this.toNumber(this.stage.vars.talkWithLexi) === 1 &&
        this.toNumber(this.stage.vars.talkWithLoki) === 1 &&
        this.toNumber(this.stage.vars.talkWithAlaska) === 1 &&
        this.toNumber(this.stage.vars.talkWithDawn) === 1
      ) {
        this.stage.costume = "backdrop12";
      }
      yield;
    }
  }
}
