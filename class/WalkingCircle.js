import Circle from "./Circle.js";

export default class WalkingCircle extends Circle {

  constructor({ cell, position, radius, color, speed = 0.1 }) {
    super({ position, radius, color });
    this.cell = cell;
    this.speed = speed;        // pixels par milliseconde
    this.moveTween = false;    // tween de déplacement en cours, ou false
  }

  isAt({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

  isMoving() {
    return this.moveTween !== false;
  }

  // Avance d'une case en suivant la flowMap, puis recommence
  followPath(terrain, renderer, tweens) {
    const next = terrain.getNextCell(this.cell.row, this.cell.col);
    if (next === false) {
      this.moveTween = false;    // arrivé (ou pas de chemin) : on s'arrête
      return;
    }

    const start = this.position.clone();
    const end = renderer.cellToPosition(next);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);

    this.moveTween = tweens.create({
      from: 0,
      to: 1,
      dur: distance / this.speed,
      ease: "linear",
      animate: (progress) => {
        this.position = start.clone().lerp(end, progress);
      },
      onComplete: () => {
        this.cell = next;
        this.followPath(terrain, renderer, tweens);
      },
    });
  }

}