/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Loki extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Loki/costumes/costume1.svg", {
        x: -15.5,
        y: -13.5,
      }),
    ];

    this.sounds = [new Sound("pop", "./Loki/sounds/pop.wav")];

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
    this.visible = false;
  }

  *whenbackdropswitchesto3() {
    this.goto(-26, 4);
    this.visible = true;
  }

  *whenthisspriteclicked() {
    if (this.toNumber(this.stage.vars.day) === 2) {
      if (this.toNumber(this.stage.vars.talkWithLoki) === 0) {
        if (this.toString(this.stage.vars.murderWolf) === "loki") {
          yield* this.sayAndWait("My name is loki.", 5);
          yield* this.sayAndWait(
            "Did you hear last the alpha was murdered?",
            7
          );
          yield* this.sayAndWait("Most of the pack thinks you did it!", 6);
          yield* this.sayAndWait("You didn't do it that's okay trust you.", 5);
          yield* this.sayAndWait(
            "Want a bit of information so you can prove your case.",
            8
          );
          yield* this.sayAndWait(
            "I heard that the murderer didn't have spots fur.",
            7
          );
          yield* this.sayAndWait(" That does role you out!", 4);
          yield* this.sayAndWait("goodbye!", 5);
          this.stage.vars.talkWithLoki = 1;
        } else {
          yield* this.sayAndWait(" Hi, my name is loki.", 4);
          yield* this.sayAndWait(
            "You murdered some one. That is what the pack says.",
            8
          );
          yield* this.sayAndWait(
            "I don't want to be supportive of a murderer",
            7
          );
          yield* this.sayAndWait(
            "I don't want to talk you be with a murderer in any way!",
            7
          );
          yield* this.sayAndWait("bye I don't want to see you.", 5);
          this.stage.vars.talkWithLoki = 1;
        }
      }
    }
  }

  *whenthisspriteclicked2() {
    if (this.toNumber(this.stage.vars.talkWithLoki) === 0) {
      if (this.toString(this.stage.vars.murderWolf) === "loki") {
        yield* this.sayAndWait("Hi This is my nest.", 2);
        yield* this.sayAndWait(" I'm busy at the moment.", 4);
        yield* this.sayAndWait("Can you leave?", 3);
      } else {
        yield* this.sayAndWait(
          this.toString(this.stage.vars.name) +
            " hello, this I'm loki this is were I sleep.",
          7
        );
        yield* this.sayAndWait("Have a greet day newcomer!", 4);
        yield* this.sayAndWait("Bye for now. see you soon!", 4);
      }
    }
    if (this.toNumber(this.stage.vars.talkWithLoki) === 1) {
      if (this.toString(this.stage.vars.murderWolf) === "loki") {
        yield* this.sayAndWait("I wish to not talk with you!", 6);
      } else {
        yield* this.sayAndWait(
          "Hi I wish talk more to you but I don't have anything else to say.",
          6
        );
      }
    }
  }

  *whenGreenFlagClicked() {
    this.stage.vars.talkWithLoki = 0;
  }
}
