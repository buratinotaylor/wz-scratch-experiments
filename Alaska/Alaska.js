/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Alaska extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Alaska/costumes/costume1.svg", {
        x: -13.300000000000011,
        y: -15.099999999999994,
      }),
      new Costume("costume2", "./Alaska/costumes/costume2.png", {
        x: -27,
        y: -30,
      }),
    ];

    this.sounds = [new Sound("pop", "./Alaska/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked2),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked2),
    ];
  }

  *whenbackdropswitchesto() {
    this.visible = false;
  }

  *whenbackdropswitchesto2() {
    this.goto(129, -12);
    this.visible = true;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenbackdropswitchesto4() {
    if (
      this.toString(this.stage.vars.murderWolf) === "alaska" &&
      this.toNumber(this.stage.vars.day) === 2
    ) {
      this.costume = "costume2";
    }
  }

  *whenGreenFlagClicked() {
    this.visible = false;
  }

  *whenthisspriteclicked() {
    if (this.toNumber(this.stage.vars.day) === 2) {
      if (this.toNumber(this.stage.vars.talkWithAlaska) === 0) {
        if (this.toString(this.stage.vars.murderWolf) === "alaska") {
          yield* this.sayAndWait("My name is alaska.", 5);
          yield* this.sayAndWait(
            "Did you hear last the alpha was murdered?",
            7
          );
          yield* this.sayAndWait(
            "The whole pack thinks you murdered the alpha!",
            6
          );
          yield* this.sayAndWait(
            "What you didn't, well I think it was You!",
            5
          );
          yield* this.sayAndWait(
            "I will give you a bit of information. In case you really were framed.",
            9
          );
          yield* this.sayAndWait(
            "I heard that the murder didn't have dark gray fur.",
            7
          );
          yield* this.sayAndWait("But that does not role you out!", 4);
          yield* this.sayAndWait("goodbye!", 5);
          this.stage.vars.talkWithAlaska = 1;
        } else {
          yield* this.sayAndWait("H hi, my name is alaska.", 4);
          yield* this.sayAndWait(
            "You murdered some one.  Well that is what the whole pack says.",
            8
          );
          yield* this.sayAndWait("I don't want to be seen with a murderer", 7);
          yield* this.sayAndWait("I shouldn't talk with a murderer.", 5);
          yield* this.sayAndWait(
            "bye I don't what to talk with a untrustworthy wolf.",
            8
          );
          this.stage.vars.talkWithAlaska = 1;
        }
      }
    }
  }

  *whenthisspriteclicked2() {
    if (this.toNumber(this.stage.vars.talkWithAlaska) === 0) {
      if (this.toString(this.stage.vars.murderWolf) === "alaska") {
        yield* this.sayAndWait("hey, can you get out of here.", 4);
      } else {
        yield* this.sayAndWait("hello, this is where I rest.", 4);
        yield* this.sayAndWait("have a wonderful day!", 4);
        yield* this.sayAndWait("goodbye", 3);
      }
    }
    if (this.toNumber(this.stage.vars.talkWithAlaska) === 1) {
      if (this.toString(this.stage.vars.murderWolf) === "alaska") {
        yield* this.sayAndWait("I don't talk to you.", 5);
      } else {
        yield* this.sayAndWait("I'm not talking.", 4);
      }
    }
  }

  *whenGreenFlagClicked2() {
    this.stage.vars.talkWithAlaska = 0;
  }
}
