import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import AutomatonRenderer2D from "./class/AutomatonRenderer2D.js";
import WalkingCircle from "./class/WalkingCircle.js";

/* Canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* Terrain */
const cellSize = 20;
const terrain = new AutomatonWithPathfinding({
  rows: Math.floor(ctx.canvas.height / cellSize),
  cols: Math.floor(ctx.canvas.width / cellSize),
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});

const terrainRenderer = new AutomatonRenderer2D({
  automaton: terrain,
  ctx,
  cellSize,
  colorAlive: "#e9e4d4",   // case libre
  colorDead: "#2b2d42",    // mur
});

// Génère un terrain qui contient au moins une case libre, et renvoie cette case
function generateTerrain() {
  let startCell;
  do {
    terrain.randomize(0.55);
    terrain.evolve(8);
    startCell = terrain.getRandomWalkableCell();
  } while (!startCell);
  return startCell;
}

/* Cercle */
const startCell = generateTerrain();
const circle = new WalkingCircle({
  cell: startCell,
  position: terrainRenderer.cellToPosition(startCell),
  radius: cellSize * 0.35,
  color: "tomato",
});

/* Dessin */
terrainRenderer.draw();
circle.draw(ctx);