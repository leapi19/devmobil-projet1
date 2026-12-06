import Automaton from "./Automaton.js";

export default class AutomatonWithPathfinding extends Automaton {

  // existe et libre?
  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  // case voisine libre?
  canMoveTo(row, col, nRow, nCol) { // case depart, voisine
    if (!this.isWalkable(nRow, nCol)) return false;
    // en diagonales les 2 coins doivent être libres aussi
    return this.isWalkable(nRow, col) && this.isWalkable(row, nCol);
  }

  getWalkableNeighbors({ row, col }) {
    return this.matrix.getNeighborhoodIndexes(row, col)
      .filter(([nRow, nCol]) => this.canMoveTo(row, col, nRow, nCol))
      .map(([nRow, nCol]) => ({ row: nRow, col: nCol }));
  }

  // case départ
  getRandomWalkableCell() {
    const freeCells = [];
    this.matrix.forEach((row, col) => {
      if (this.isWalkable(row, col)) freeCells.push({ row, col });
    });
    if (freeCells.length === 0) return false;
    return freeCells[Math.floor(Math.random() * freeCells.length)];
  }

  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }
// carte vierge
  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = []; // découverte mais pas explorées
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift(); // - 1ere

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next); // + à la fin
          this.flowMap[next.row][next.col] = cell;
        }
      });
    }
    this.flowMap[row][col] = false;
  }

  // La prochaine case à rejoindre depuis (row, col), ou false
  getNextCell(row, col) {
    return this.flowMap[row][col];
  }

}
