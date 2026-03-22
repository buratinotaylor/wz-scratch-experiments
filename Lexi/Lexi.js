/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Lexi extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Lexi/costumes/costume1.png", { x: 87, y: 99 }),
      new Costume("costume2", "./Lexi/costumes/costume2.svg", {
        x: 45.91515217262199,
        y: 49.5,
      }),
      new Costume("costume3", "./Lexi/costumes/costume3.svg", {
        x: 45.51124685141326,
        y: 49.5,
      }),
      new Costume("costume4", "./Lexi/costumes/costume4.svg", {
        x: 43.5,
        y: 49.5,
      }),
    ];

    this.sounds = [new Sound("pop", "./Lexi/sounds/pop.wav")];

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
    this.goto(68, -20);
    this.visible = true;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenthisspriteclicked() {
    if (this.toNumber(this.stage.vars.day) === 2) {
      if (this.toNumber(this.stage.vars.talkWithLexi) === 0) {
        if (this.toString(this.stage.vars.murderWolf) === "lexi") {
          yield* this.sayAndWait("hello, my name is lexi.", 5);
          yield* this.sayAndWait("haven't you heard,", 4);
          yield* this.sayAndWait(" The alpha was murdered last night!", 6);
          yield* this.sayAndWait(
            "The pack thinks it was you, because you're the newcomer.",
            8
          );
          yield* this.sayAndWait("But I don't really think it was you.", 5);
          yield* this.sayAndWait("So here's some information to help, ", 6);
          yield* this.sayAndWait(
            "the murder doesn't have stripes on their body.",
            7
          );
          yield* this.sayAndWait("Or at least that's what I heard.", 4);
          yield* this.sayAndWait("Goodbye see you later!", 3);
          this.stage.vars.talkWithLexi = 1;
        } else {
          yield* this.sayAndWait("My name is lexi.", 4);
          yield* this.sayAndWait("The pack says you killed the alpha.", 5);
          yield* this.sayAndWait(
            "Oh you say you didn't well I don't believe you.",
            7
          );
          yield* this.sayAndWait(
            "I probably shouldn't be talking to a murder.",
            4
          );
          yield* this.sayAndWait("You might murder someone else.", 6);
          this.stage.vars.talkWithLexi = 1;
        }
      }
    }
  }

  *whenthisspriteclicked2() {
    if (this.toNumber(this.stage.vars.talkWithLexi) === 0) {
      if (this.toString(this.stage.vars.murderWolf) === "lexi") {
        yield* this.sayAndWait("This is my nest.", 2);
        yield* this.sayAndWait(" I'm quiet busy at the moment.", 4);
        yield* this.sayAndWait("would you please leave?", 3);
      } else {
        yield* this.sayAndWait("hello, this I'm leki this is were I sleep.", 5);
        yield* this.sayAndWait("I hope you have had a great day so far.", 5);
        yield* this.sayAndWait("See you soon!", 4);
      }
    }
    if (this.toNumber(this.stage.vars.talkWithLexi) === 1) {
      if (this.toString(this.stage.vars.murderWolf) === "lexi") {
        yield* this.sayAndWait("Leave me be!", 3);
      } else {
        yield* this.sayAndWait("I don't have anything to say.", 6);
      }
    }
  }

  *whenGreenFlagClicked() {
    this.stage.vars.talkWithLexi = 0;
  }
}
