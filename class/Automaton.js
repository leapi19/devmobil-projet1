import Matrix2D from "./Matrix2D.js";
// crée l'objet et le garde
export default class Automaton {

  constructor({ rows, cols, birth = [3], survival = [2, 3] }) {
    this.rows = rows;
    this.cols = cols;
    this.birth = new Set(birth);
    this.survival = new Set(survival);
    this.matrix = new Matrix2D(rows, cols);
  }

  getMatrix2D() {
    return this.matrix;
  }

  randomize(prob) {
    this.matrix.forEach((row, col) => {
      this.matrix.set(row, col, Math.random() < prob ? 1 : 0);
    });
  }
// dit si c'est libre ou pas
  isAlive(row, col) {
    return this.matrix.get(row, col) === 1;
  }

  switchState(row, col) {
    this.matrix.set(row, col, this.isAlive(row, col) ? 0 : 1);
  }

  applyRule() {
    const toSwitch = [];
    this.matrix.forEach((row, col) => {
      const neighbors = this.matrix.getNeighborhoodFlatTorusIndexes(row, col);
      const nbAlives = neighbors.filter(([nRow, nCol]) => this.isAlive(nRow, nCol)).length;
      const isAlive = this.isAlive(row, col);
      if ((isAlive && !this.survival.has(nbAlives)) || (!isAlive && this.birth.has(nbAlives))) {
        toSwitch.push([row, col]);
      }
    });
    for (const [row, col] of toSwitch) this.switchState(row, col);
  }

  evolve(generations) {
    for (let i = 0; i < generations; i++) this.applyRule();
  }

}