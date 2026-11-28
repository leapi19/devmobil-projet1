// constructeur doit recevoir au minimum la largeur et la hauteur de la matrice 2D

// Ajoutez-y un paramètre optionnel pour la taille (en px) des cases et deux paramètres pour les couleurs (vivant / mort)
import { moduloEuclidian } from "../lib/math.js";

export default class Automaton {
    constructor({
    width = 4,
        height =  6,
        sizepx = 80,
        vivant = "hsl(294, 100%, 48%)",
        mort = "hsl(302, 28%, 18%)",
        birth = new Set([3]),
        survival = new Set([2, 3]),
  } = {}) {
    this.width = width;
    this.height = height;
    this.sizepx = sizepx;
    this.vivant = vivant;
    this.mort = mort;
    this.birth = birth;
    this.survival = survival;

    this.matrix = [];

    for (let row = 0; row < this.height; row++) {
        const line = []; // ligne vide à chaque tour
        for (let col = 0; col < this.width; col++){
            line.push(0);
     } // on remplit cette ligne avec des 0
            this.matrix.push(line); // on range dans lamatrice 
    }
    }
    
    randomize(prob) {
  for (let row = 0; row < this.height; row++) {
    for (let col = 0; col < this.width; col++) {
      if (Math.random() < prob) {
        this.matrix[row][col] = 1;   // vivante
      } else {
        this.matrix[row][col] = 0;   // morte
      }
    }
  }
}
draw(ctx)  {
  for (let row = 0; row < this.height; row++) {
    for (let col = 0; col < this.width; col++) {

      // position en pixels de cette case
      const x = col * this.sizepx;
      const y = row * this.sizepx;

      if (this.matrix[row][col] === 1) {
        ctx.fillStyle = this.vivant;
      } else {
        ctx.fillStyle = this.mort;
      }

      // -1 pour voir la grille
      ctx.fillRect(x, y, this.sizepx - 1, this.sizepx - 1);
    }
  }
}
countNeighbors(row, col) {
  let count = 0;

  for (let dr = -1; dr <= 1; dr++) {        // décalage ligne
    for (let dc = -1; dc <= 1; dc++) {      // décalage colonne

      if (dr === 0 && dc === 0) continue;   // cellule même alors on saute

      const r = moduloEuclidian(row + dr, this.height);
      const c = moduloEuclidian(col + dc, this.width);

      count += this.matrix[r][c];           // +1 si vivante, +0 si morte
    }
  }
  return count;
}

// set(row, col, val) {
// if (!this.isIndexValid(row,col)) throw new Erorr('Invalid row col');
// this.matrix[row][col] = val;}

nextGeneration() {
  const toSwitch = [];   // listes cases à inverser

  // on regarde toute la grille sans rien modif
  for (let row = 0; row < this.height; row++) {
    for (let col = 0; col < this.width; col++) {
      const n = this.countNeighbors(row, col);
      const alive = this.matrix[row][col] === 1;

      if (alive && !this.survival.has(n)) {
        toSwitch.push([row, col]);   // vivante qui ne survit pas alors elle meurt
      }
      if (!alive && this.survival.has(n)) {
        toSwitch.push([row, col]);   // morte qui naît
      }
    }
  }

  // 2. on applique tous les changements d'un coup
  for (const [row, col] of toSwitch) {
    this.matrix[row][col] = 1 - this.matrix[row][col];   // 0 devient 1, 1 devient 0
  }
}
toggle(row, col){
  this.matrix[row][col] = 1 - this.matrix[row][col];
}
    }