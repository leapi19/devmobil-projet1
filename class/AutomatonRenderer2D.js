export default class AutomatonRenderer2D {

  constructor({ automaton, ctx, cellSize = 10, colorAlive = "white", colorDead = "black" }) {
    this.automaton = automaton;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.colorAlive = colorAlive;
    this.colorDead = colorDead;
  }

  draw() {
    this.automaton.getMatrix2D().forEach((row, col) => {
      const x = col * this.cellSize;
      const y = row * this.cellSize;
      this.ctx.fillStyle = this.automaton.isAlive(row, col) ? this.colorAlive : this.colorDead;
      this.ctx.fillRect(x + 1, y + 1, this.cellSize - 1, this.cellSize - 1);
    });
  }

}