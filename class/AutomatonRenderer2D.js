import Vector2D from "./Vector2D.js";
// dessine grile + cadre dest
export default class AutomatonRenderer2D {

  constructor({ automaton, ctx, cellSize = 10, colorAlive = "white", colorDead = "black" }) {
    this.automaton = automaton;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.colorAlive = colorAlive;
    this.colorDead = colorDead;
  }
// on voit alors la grille qui est le fond 
  draw() {
    this.automaton.getMatrix2D().forEach((row, col) => {
      const x = col * this.cellSize;
      const y = row * this.cellSize;
      this.ctx.fillStyle = this.automaton.isAlive(row, col) ? this.colorAlive : this.colorDead;
      this.ctx.fillRect(x + 1, y + 1, this.cellSize - 1, this.cellSize - 1);
    });
  }

  // Centre case en px (dessiner et déplacer le cercle)
  cellToPosition({ row, col }) {
    return new Vector2D({
      x: col * this.cellSize + this.cellSize / 2,
      y: row * this.cellSize + this.cellSize / 2,
    });
  }

  // inverse -> sur quelle case on a cliqué
  positionToCell(x, y) {
    return {
      row: Math.floor(y / this.cellSize),
      col: Math.floor(x / this.cellSize),
    };
  }

  // cadre pour destination
  drawCellOutline({ row, col }, color) {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(
      col * this.cellSize + 2,
      row * this.cellSize + 2,
      this.cellSize - 3,
      this.cellSize - 3
    );
  }

}