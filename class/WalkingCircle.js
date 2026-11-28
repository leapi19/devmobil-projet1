import Circle from "./Circle.js";

export default class WalkingCircle extends Circle {

  constructor({ cell, position, radius, color }) {
    super({ position, radius, color });
    this.cell = cell;
  }

}