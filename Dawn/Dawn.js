/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Dawn extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Dawn/costumes/costume1.svg", {
        x: 65,
        y: 74.28551,
      }),
      new Costume("costume2", "./Dawn/costumes/costume2.svg", {
        x: 65,
        y: 74.2855,
      }),
    ];

    this.sounds = [new Sound("pop", "./Dawn/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked2),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked3),
    ];
  }

  *whenbackdropswitchesto() {
    this.visible = false;
  }

  *whenbackdropswitchesto2() {
    this.goto(-79, -49);
    this.visible = true;
  }

  *whenbackdropswitchesto3() {
    this.visible = false;
  }

  *whenbackdropswitchesto4() {
    this.visible = false;
  }

  *whenbackdropswitchesto5() {
    this.visible = false;
  }

  *whenbackdropswitchesto6() {
    this.visible = false;
  }

  *whenthisspriteclicked() {
    if (this.toNumber(this.stage.vars.day) === 2) {
      if (this.toNumber(this.stage.vars.talkWithDawn) === 0) {
        if (this.toString(this.stage.vars.murderWolf) === "dawn") {
          yield* this.sayAndWait("Hello!, my name is dawn.", 5);
          yield* this.sayAndWait(
            "Did you hear last the alpha was murdered?",
            7
          );
          yield* this.sayAndWait("Oh who I'm I kidding of course you do.", 6);
          yield* this.sayAndWait("The whole pack knows...", 5);
          yield* this.sayAndWait(
            "They all think you did it, because you are the newcomer.",
            9
          );
          yield* this.sayAndWait(
            "Well I heard the wolf that murdered the alpha didn't have blue eyes.",
            10
          );
          yield* this.thinkAndWait(
            "Hmm well  I'm pretty sure you didn't do it.",
            6
          );
          this.stage.vars.talkWithDawn = 1;
        } else {
          yield* this.sayAndWait("Hi murder wolf, my name is dawn!", 4);
          yield* this.sayAndWait(
            "What you don't know what I'm talking about!",
            7
          );
          yield* this.sayAndWait("Last night the alpha was murdered.", 5);
          yield* this.sayAndWait("Everyone thinks you did it.", 4);
          yield* this.sayAndWait(
            "and so do I, it wouldn't be surprising for a newcomer!",
            9
          );
          this.stage.vars.talkWithDawn = 1;
        }
      }
    }
  }

  *whenGreenFlagClicked() {
    this.stage.vars.talkWithDawn = 0;
  }

  *whenthisspriteclicked2() {
    if (this.toNumber(this.stage.vars.talkWithDawn) === 0) {
      if (this.toString(this.stage.vars.murderWolf) === "dawn") {
        yield* this.sayAndWait("H hi, um this is my nest.", 4);
        yield* this.sayAndWait("glaces around nervously.", 4);
        yield* this.sayAndWait("Can you go? please", 3);
      } else {
        yield* this.sayAndWait("Hi, this is my nest.", 4);
        yield* this.sayAndWait("nice to meet you! ", 3);
        yield* this.sayAndWait("Bye!", 2);
      }
    }
    if (this.toNumber(this.stage.vars.talkWithDawn) === 1) {
      if (this.toString(this.stage.vars.murderWolf) === "dawn") {
        yield* this.sayAndWait("I'm not talking to you!", 4);
      } else {
        yield* this.sayAndWait("I don't want to talk.", 3);
      }
    }
  }

  *whenthisspriteclicked3() {}
}
