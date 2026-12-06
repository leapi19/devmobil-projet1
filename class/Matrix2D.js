import { moduloEuclidian } from "../lib/math.js";
// dit comment la matrice fonctionne
export default class Matrix2D {

  constructor(rows, cols) {
    this.rows = rows;
    this.cols = cols;
    this.matrix = [];
    for (let row = 0; row < rows; row++) {
      const line = [];
      for (let col = 0; col < cols; col++) {
        line.push(0);
      }
      this.matrix.push(line);
    }
  }

  get(row, col) {
    return this.matrix[row][col];
  }

  set(row, col, val) {
    this.matrix[row][col] = val;
  }

  isValidIndex(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }
// sans tore -> déplacement du cerlce, pas pacman
  getNeighborhoodIndexes(row, col) {
    const indexes = [];
    for (let dRow = -1; dRow <= 1; dRow++) {
      for (let dCol = -1; dCol <= 1; dCol++) {
        if (dRow === 0 && dCol === 0) continue;
        indexes.push([row + dRow, col + dCol]);
      }
    }
    return indexes.filter(([row, col]) => this.isValidIndex(row, col));
  }
// avec tore -> terrain, 8voisines quand même
  getNeighborhoodFlatTorusIndexes(row, col) {
    const indexes = [];
    for (let dRow = -1; dRow <= 1; dRow++) {
      for (let dCol = -1; dCol <= 1; dCol++) {
        if (dRow === 0 && dCol === 0) continue;
        indexes.push([
          moduloEuclidian(row + dRow, this.rows),
          moduloEuclidian(col + dCol, this.cols),
        ]);
      }
    }
    return indexes;
  }

  forEach(callback) {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        callback(row, col, this.get(row, col));
      }
    }
  }

}