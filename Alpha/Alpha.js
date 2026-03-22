/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Alpha extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("alive", "./Alpha/costumes/alive.png", { x: 87, y: 64 }),
      new Costume("dead", "./Alpha/costumes/dead.png", { x: 112, y: 39 }),
    ];

    this.sounds = [new Sound("pop", "./Alpha/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked2),
    ];
  }

  *whenbackdropswitchesto() {
    this.visible = false;
  }

  *whenbackdropswitchesto2() {
    this.visible = false;
  }

  *whenbackdropswitchesto3() {
    this.visible = true;
    if (this.toNumber(this.stage.vars.day) === 2) {
      this.costume = "dead";
    }
  }

  *whenthisspriteclicked() {
    if (
      this.toNumber(this.stage.vars.talkWithAlpha) === 0 &&
      this.toNumber(this.stage.vars.day) === 1
    ) {
      yield* this.sayAndWait("hello " + this.toString(this.stage.vars.name), 4);
      yield* this.sayAndWait(
        "Why do you look so surprised? How do I know your name?",
        10
      );
      yield* this.sayAndWait(
        "The beta told me of course, but enough with that lets start introductions.",
        10
      );
      yield* this.sayAndWait(
        "My name is sunrise I'm the alpha of this pack.",
        8
      );
      yield* this.sayAndWait(
        "This pack is the sunrise pack because I started it.",
        9
      );
      yield* this.sayAndWait("I'm so happy you decided to join the pack!", 5);
      yield* this.sayAndWait(
        "I hope you have had a good first day and are getting all you need.",
        7
      );
      yield* this.sayAndWait(
        "See you later, if you have any questions just ask me or the beta.",
        8
      );
      this.stage.vars.talkWithAlpha = 1;
    }
  }

  *whenGreenFlagClicked() {
    this.stage.vars.talkWithAlpha = 0;
    this.costume = "alive";
    this.visible = false;
  }

  *whenthisspriteclicked2() {
    if (
      this.toNumber(this.stage.vars.talkWithAlpha) === 1 &&
      this.toNumber(this.stage.vars.day) === 1
    ) {
      yield* this.askAndWait("Do you have a question?");
      if (this.stringIncludes(this.answer, "y")) {
        yield* this.askAndWait("what is your question?");
        if (this.stringIncludes(this.answer, "what is your name")) {
          yield* this.sayAndWait(
            "My name sunrise I'm the alpha of the sunrise pack.",
            5
          );
        }
        if (this.stringIncludes(this.answer, "where I'm I ")) {
          yield* this.sayAndWait(
            "This is one of the places were the sunrise pack sleeps.",
            6
          );
        }
        if (this.stringIncludes(this.answer, "what is the camp")) {
          yield* this.sayAndWait(
            "The camp is a safe place were newcomers like you will sleep.",
            8
          );
        }
      }
    }
  }
}
