/* eslint-disable require-yield, eqeqeq */

import {
  Stage as StageBase,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Stage extends StageBase {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("backdrop1", "./Stage/costumes/backdrop1.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop2", "./Stage/costumes/backdrop2.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop4", "./Stage/costumes/backdrop4.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop3", "./Stage/costumes/backdrop3.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop5", "./Stage/costumes/backdrop5.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop6", "./Stage/costumes/backdrop6.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop7", "./Stage/costumes/backdrop7.svg", {
        x: 237,
        y: 176.5,
      }),
      new Costume("backdrop8", "./Stage/costumes/backdrop8.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop9", "./Stage/costumes/backdrop9.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop10", "./Stage/costumes/backdrop10.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop11", "./Stage/costumes/backdrop11.svg", {
        x: 0,
        y: 0,
      }),
      new Costume("backdrop12", "./Stage/costumes/backdrop12.png", {
        x: 480,
        y: 360,
      }),
      new Costume("backdrop13", "./Stage/costumes/backdrop13.png", {
        x: 480,
        y: 360,
      }),
    ];

    this.sounds = [new Sound("pop", "./Stage/sounds/pop.wav")];

    this.triggers = [];

    this.vars.tour = "not done";
    this.vars.name = "no name";
    this.vars.murderWolf = "none";
    this.vars.day = 1;
    this.vars.talkWithDawn = 0;
    this.vars.talkWithMidnight = 0;
    this.vars.talkWithAlaska = 0;
    this.vars.talkWithLoki = 0;
    this.vars.talkWithLexi = 0;
    this.vars.talkWithAlpha = 0;
    this.vars.tallkWithBeta = 0;

    this.watchers.name = new Watcher({
      label: "name",
      style: "large",
      visible: true,
      value: () => this.vars.name,
      x: 240,
      y: 180,
    });
    this.watchers.day = new Watcher({
      label: "day",
      style: "normal",
      visible: true,
      value: () => this.vars.day,
      x: 632,
      y: 179,
    });
  }
}
