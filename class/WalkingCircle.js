import Circle from "./Circle.js";

export default class WalkingCircle extends Circle {

  constructor({ cell, position, radius, color, speed = 0.1 }) {
    super({ position, radius, color });
    this.cell = cell;
    this.speed = speed;          // pixels par milliseconde
    this.moveTween = false;      // tween de déplacement en cours - ou false
    this.baseRadius = radius;    // rayon normal pour après saut
  }

  isAt({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

  isMoving() {
    return this.moveTween !== false;
  }

  // tour pour arc-en-ciel
  startRainbow(tweens, duration = 4000) {
    tweens.create({
      from: 0,
      to: 360,
      dur: duration,
      loop: true,
      animate: (hue) => {
        this.color = `oklch(70% 0.2 ${hue})`; //clarté, intensité, teinte
      },
    });
  }

  // rayon qui grossit puis revient à la normale - couleurs arcenciel
  jump(tweens) {
    tweens.create({
      from: this.baseRadius,
      to: this.baseRadius * 1.6,
      dur: 250,
      ease: "quadOut", //démarre vite, ralentit à la fin (effet saut)
      yoyo: true, // arrivée au bout et repart dans l'autre sens 
      animate: (radius) => {
        this.radius = radius;
      },
    });
  }

  // Avance d'une case en suivant la flowMap puis recommence
  followPath(terrain, renderer, tweens) {
    const next = terrain.getNextCell(this.cell.row, this.cell.col);
    if (next === false) {
      if (this.isMoving()) this.jump(tweens);   // saut d'arrivée
      this.moveTween = false;
      return;
    }

    const start = this.position.clone();
    const end = renderer.cellToPosition(next);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);

    this.moveTween = tweens.create({
      from: 0,
      to: 1, // ou on est dans le temps (progress)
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