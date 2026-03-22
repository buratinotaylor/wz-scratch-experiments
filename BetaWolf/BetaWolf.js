/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class BetaWolf extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./BetaWolf/costumes/costume1.png", {
        x: 59,
        y: 39,
      }),
    ];

    this.sounds = [new Sound("pop", "./BetaWolf/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked2),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked3),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked4),
    ];
  }

  *whenthisspriteclicked() {
    if (this.toNumber(this.stage.vars.day) === 2) {
      this.stage.costume = "backdrop6";
      yield* this.sayAndWait("Oh no the alpha!", 4);
    }
  }

  *whenbackdropswitchesto() {
    this.goto(28, -63);
  }

  *whenbackdropswitchesto2() {
    this.goto(37, 15);
  }

  *whenGreenFlagClicked() {
    this.visible = true;
    this.stage.vars.name = "no name";
    this.stage.vars.tour = "not done";
    this.stage.vars.day = 1;
    this.stage.vars.tallkWithBeta = 0;
  }

  *whenbackdropswitchesto3() {
    this.visible = true;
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

  *whenbackdropswitchesto7() {
    this.goto(-71, 43);
  }

  *whenthisspriteclicked2() {
    if (
      this.toNumber(this.stage.vars.day) === 1 &&
      this.toNumber(this.stage.vars.tallkWithBeta) === 0
    ) {
      yield* this.askAndWait("What's your name?");
      this.stage.vars.name = this.answer;
      yield* this.sayAndWait(this.toString(this.stage.vars.name) + "? ", 4);
      yield* this.askAndWait("what a pretty name would you like a tour?");
      this.stage.vars.tallkWithBeta = 1;
      if (
        this.answer === "yes" &&
        this.toString(this.stage.vars.tour) === "not done"
      ) {
        yield* this.sayAndWait(
          "Hello!, this the camp, it is a safe place I'm the beta.",
          5
        );
        yield* this.sayAndWait("To the left is the forest let me show you.", 5);
        this.stage.costume = "backdrop2";
        yield* this.sayAndWait(
          "This is were you can hunt.. and will later solve crimes",
          5
        );
        yield* this.sayAndWait(
          "Click the hole to left me to go to the lake, I will show you!",
          8
        );
        this.stage.costume = "backdrop4";
        yield* this.sayAndWait(
          "This is here you can get water. You can also hunt here for fish.",
          10
        );
        yield* this.sayAndWait(
          "Click the hole on the left of me to go to the water fall.",
          2
        );
        this.stage.costume = "backdrop3";
        this.goto(17, 58);
        yield* this.sayAndWait(
          "This is the waterfall, you can get water here but be careful",
          7
        );
        yield* this.sayAndWait(
          "You can also hunt for fish and other prey here!",
          5
        );
        yield* this.sayAndWait(
          "To go back to camp click the hole on the right.",
          4
        );
        this.stage.costume = "backdrop1";
        yield* this.sayAndWait(
          "Now that we are back at camp click the hole on the right, it will lead to the nests.",
          11
        );
        this.stage.costume = "backdrop5";
        yield* this.sayAndWait(
          "This is where you can sleep and talk to other wolfs .",
          6
        );
        yield* this.sayAndWait(
          "There are more nests to the right but we won't go there today.",
          8
        );
        yield* this.sayAndWait(
          "Now to go back to the camp click the hole on the right.",
          2
        );
        this.stage.costume = "backdrop1";
        yield* this.sayAndWait("Great! we are back.", 4);
        yield* this.sayAndWait("I hope you enjoyed the tour.", 5);
        this.stage.vars.tour = "done";
      } else {
        yield* this.sayAndWait("okay then tell me when you are ready", 5);
      }
    }
  }

  *whenthisspriteclicked3() {
    if (
      this.toString(this.stage.vars.tour) === "done" &&
      this.toNumber(this.stage.vars.day) === 1
    ) {
      yield* this.sayAndWait("It's getting late,", 3);
      yield* this.askAndWait("do you want to go to bed?");
      if (this.stringIncludes(this.answer, "yes")) {
        yield* this.sayAndWait("Goodnight, pleasant dreams.", 5);
        this.broadcast("day one over");
      } else {
        yield* this.sayAndWait("Okay then I will be here when you want to.", 2);
      }
    }
  }

  *whenthisspriteclicked4() {
    if (
      this.toString(this.stage.vars.tour) === "done" &&
      this.toNumber(this.stage.vars.talkWithAlpha) === 1 &&
      this.toNumber(this.stage.vars.day) === 1
    ) {
      yield* this.sayAndWait(" I heard you talked with the alpha.", 4);
      yield* this.askAndWait("Do you have any questions for me?");
      if (this.stringIncludes(this.answer, "yes")) {
        yield* this.askAndWait("Okay, what is your question?");
        if (this.answer === "what is your name") {
          yield* this.sayAndWait("Oh ", 2);
        }
      } else {
        yield* this.askAndWait("Do you want to go to bed?");
        if (this.stringIncludes(this.answer, "yes")) {
          yield* this.sayAndWait("Goodnight, pleasant dreams.", 5);
          this.broadcast("day one over");
        } else {
          yield* this.sayAndWait(
            "Okay then I will be here when you want to.",
            6
          );
        }
      }
    } else {
      if (
        this.toNumber(this.stage.vars.day) === 1 &&
        this.toString(this.stage.vars.tour) === "done"
      ) {
        yield* this.askAndWait("Do you want to go to bed?");
        if (this.stringIncludes(this.answer, "yes")) {
          yield* this.sayAndWait("Goodnight, pleasant dreams.", 5);
          this.broadcast("day one over");
        } else {
          yield* this.sayAndWait(
            "Okay then I will be here when you want to.",
            6
          );
        }
      }
    }
  }
}
