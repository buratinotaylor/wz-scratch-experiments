/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Player extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("right 1", "./Player/costumes/right 1.png", { x: 74, y: 70 }),
      new Costume("left 1", "./Player/costumes/left 1.svg", { x: 37, y: 35 }),
      new Costume("jump 1", "./Player/costumes/jump 1.png", { x: 73, y: 70 }),
      new Costume("jump 2", "./Player/costumes/jump 2.svg", { x: 37, y: 35 }),
      new Costume("jump 3", "./Player/costumes/jump 3.png", { x: 73, y: 70 }),
      new Costume("jump 4", "./Player/costumes/jump 4.png", { x: 74, y: 70 }),
      new Costume("sit 1r", "./Player/costumes/sit 1r.png", { x: 125, y: 43 }),
      new Costume("sit 1L", "./Player/costumes/sit 1L.png", { x: 125, y: 43 }),
    ];

    this.sounds = [new Sound("pop", "./Player/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.KEY_PRESSED, { key: "w" }, this.whenKeyWPressed),
      new Trigger(
        Trigger.KEY_PRESSED,
        { key: "space" },
        this.whenKeySpacePressed
      ),
      new Trigger(
        Trigger.KEY_PRESSED,
        { key: "right arrow" },
        this.whenKeyRightArrowPressed
      ),
      new Trigger(
        Trigger.KEY_PRESSED,
        { key: "left arrow" },
        this.whenKeyLeftArrowPressed
      ),
      new Trigger(Trigger.KEY_PRESSED, { key: "a" }, this.whenKeyAPressed),
      new Trigger(Trigger.KEY_PRESSED, { key: "d" }, this.whenKeyDPressed),
      new Trigger(
        Trigger.KEY_PRESSED,
        { key: "up arrow" },
        this.whenKeyUpArrowPressed
      ),
      new Trigger(
        Trigger.KEY_PRESSED,
        { key: "down arrow" },
        this.whenKeyDownArrowPressed
      ),
    ];

    this.vars.derection = "right";
  }

  *whenKeyWPressed() {
    if (this.toString(this.vars.derection) === "right") {
      this.costume = "jump 1";
      this.y += 40;
      yield* this.wait(0.2);
      this.y -= 40;
      this.costume = "jump 2";
    } else {
      this.costume = "jump 3";
      this.y += 40;
      yield* this.wait(0.2);
      this.y -= 40;
      this.costume = "jump 4";
    }
  }

  *whenKeySpacePressed() {
    if (this.toString(this.vars.derection) === "right") {
      this.costume = "jump 1";
      this.y += 40;
      yield* this.wait(0.2);
      this.y -= 40;
      this.costume = "jump 2";
    } else {
      this.costume = "jump 3";
      this.y += 40;
      yield* this.wait(0.2);
      this.y -= 40;
      this.costume = "jump 4";
    }
  }

  *whenKeyRightArrowPressed() {
    this.vars.derection = "right";
    this.costume = "right 1";
    this.x += 10;
  }

  *whenKeyLeftArrowPressed() {
    this.vars.derection = "left";
    this.costume = "left 1";
    this.x -= 10;
  }

  *whenKeyAPressed() {
    this.vars.derection = "left";
    this.costume = "left 1";
    this.x -= 10;
  }

  *whenKeyDPressed() {
    this.vars.derection = "right";
    this.costume = "right 1";
    this.x += 10;
  }

  *whenKeyUpArrowPressed() {
    if (this.toString(this.vars.derection) === "right") {
      this.costume = "jump 1";
      this.y += 40;
      yield* this.wait(0.2);
      this.y -= 40;
      this.costume = "jump 2";
    } else {
      this.costume = "jump 3";
      this.y += 40;
      yield* this.wait(0.2);
      this.y -= 40;
      this.costume = "jump 4";
    }
  }

  *whenKeyDownArrowPressed() {
    if (this.toString(this.vars.derection) === "right") {
      this.costume = "sit 1r";
    } else {
      this.costume = "sit 1L";
    }
  }

  *whenbackdropswitchesto() {
    this.goto(-2, -50);
  }

  *whenbackdropswitchesto2() {
    this.goto(-61, -63);
  }

  *whenbackdropswitchesto3() {
    this.goto(-56, -29);
  }

  *whenbackdropswitchesto4() {
    this.goto(-61, -63);
  }

  *whenbackdropswitchesto5() {
    this.goto(-123, -47);
  }

  *whenbackdropswitchesto6() {
    this.goto(-63, -74);
  }
}
