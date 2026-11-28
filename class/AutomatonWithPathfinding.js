import Automaton from "./Automaton.js";

export default class AutomatonWithPathfinding extends Automaton {

  // La case existe et elle est libre (vivante = 1)
  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  // Peut-on aller de (row, col) à sa voisine (nRow, nCol) ?
  canMoveTo(row, col, nRow, nCol) {
    if (!this.isWalkable(nRow, nCol)) return false;
    // Les deux cases qui bordent le déplacement doivent être libres
    return this.isWalkable(nRow, col) && this.isWalkable(row, nCol);
  }

  getWalkableNeighbors({ row, col }) {
    return this.matrix.getNeighborhoodIndexes(row, col)
      .filter(([nRow, nCol]) => this.canMoveTo(row, col, nRow, nCol))
      .map(([nRow, nCol]) => ({ row: nRow, col: nCol }));
  }

}