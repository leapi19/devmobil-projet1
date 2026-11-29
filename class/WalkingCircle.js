import Circle from "./Circle.js";

export default class WalkingCircle extends Circle {

  constructor({ cell, position, radius, color }) {
    super({ position, radius, color });
    this.cell = cell;
  }

    // Le cercle est-il sur cette case ?
  isAt({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

}