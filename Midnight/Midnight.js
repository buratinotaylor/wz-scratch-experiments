/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Midnight extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Midnight/costumes/costume1.svg", {
        x: -15.5,
        y: -13.5,
      }),
    ];

    this.sounds = [new Sound("pop", "./Midnight/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked2),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
    ];
  }

  *whenbackdropswitchesto() {
    this.visible = false;
  }

  *whenbackdropswitchesto2() {
    this.goto(-35, -79);
    this.visible = true;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenthisspriteclicked() {
    if (this.toNumber(this.stage.vars.talkWithMidnight) === 0) {
      if (this.toString(this.stage.vars.murderWolf) === "midnight") {
        yield* this.sayAndWait("Hi uh this is where I sleep.", 4);
        yield* this.sayAndWait("Can you go? ", 3);
      } else {
        yield* this.sayAndWait("Hi, this is where I sleep.", 4);
        yield* this.sayAndWait("It was good to meet you! ", 4);
        yield* this.sayAndWait("Bye, have a nice day.", 3);
      }
    }
    if (this.toNumber(this.stage.vars.talkWithMidnight) === 1) {
      if (this.toString(this.stage.vars.murderWolf) === "midnight") {
        yield* this.sayAndWait("Can we please not talk right now?", 5);
      } else {
        yield* this.sayAndWait("I don't want to talk to you.", 4);
      }
    }
  }

  *whenthisspriteclicked2() {
    if (this.toNumber(this.stage.vars.day) === 2) {
      if (this.toNumber(this.stage.vars.talkWithMidnight) === 0) {
        if (this.toString(this.stage.vars.murderWolf) === "midnight") {
          yield* this.sayAndWait("Hi, my name is midnight.", 5);
          yield* this.sayAndWait(
            "Did you hear last the alpha was murdered?",
            7
          );
          yield* this.sayAndWait("I'm really scared", 6);
          yield* this.sayAndWait("They think it was you.", 5);
          yield* this.sayAndWait("I don't think it was you.", 10);
          yield* this.sayAndWait(
            "I heard that the murder didn't have a scar.",
            6
          );
          yield* this.sayAndWait("but it could just be stories.", 5);
          yield* this.sayAndWait("bye", 2);
          this.stage.vars.talkWithMidnight = 1;
        } else {
          yield* this.sayAndWait("H hi, my name is midnight.", 4);
          yield* this.sayAndWait(
            "The whole pack says you murdered someone.",
            7
          );
          yield* this.sayAndWait(
            "what you didn't, you probably just playing dumb.",
            7
          );
          yield* this.sayAndWait("I probably shouldn't be talking to you", 4);
          yield* this.sayAndWait(
            "You might murder me it wouldn't be surprising for you.",
            6
          );
          this.stage.vars.talkWithMidnight = 1;
        }
      }
    }
  }

  *whenGreenFlagClicked() {
    this.stage.vars.talkWithMidnight = 0;
  }
}
