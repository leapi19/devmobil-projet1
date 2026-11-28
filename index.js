import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import AutomatonRenderer2D from "./class/AutomatonRenderer2D.js";

/* Canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* Terrain */
const cellSize = 20;
const rows = Math.floor(ctx.canvas.height / cellSize);
const cols = Math.floor(ctx.canvas.width / cellSize);

const terrain = new AutomatonWithPathfinding({
  rows,
  cols,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
terrain.randomize(0.55);
terrain.evolve(8);

/* Dessin */
const terrainRenderer = new AutomatonRenderer2D({
  automaton: terrain,
  ctx,
  cellSize,
  colorAlive: "#e9e4d4",   // case libre
  colorDead: "#2b2d42",    // mur
});
terrainRenderer.draw();