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

    // Une case libre au hasard, ou false s'il n'y en a aucune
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

  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = [];
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift();

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next);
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


